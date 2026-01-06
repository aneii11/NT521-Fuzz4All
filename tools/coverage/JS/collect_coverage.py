"""
Collect coverage and validity for JavaScript fuzz outputs using a ccov-enabled d8.

Requirements
- A V8 ccov build of d8 (compiled with clang coverage), e.g. /path/to/x64.ccov/d8
- llvm-profdata and llvm-cov on PATH to extract line coverage (optional but recommended)

Outputs in the fuzzing folder
- coverage.csv with rows: iteration,line_cov,func_cov,region_cov,branch_cov,elapsed_seconds
- valid.txt with two lines: total_valid, valid_ratio

Notes
- If llvm tools are not available, coverage.csv will still be produced with 0s
  while validity is computed from d8 exit codes.
"""
import argparse
import glob
import os
import shutil
import subprocess
import time
from typing import Tuple
import re

from rich.progress import (
    BarColumn,
    MofNCompleteColumn,
    Progress,
    TextColumn,
    TimeElapsedColumn,
)

from Fuzz4All.util.util import natural_sort_key


CURRENT_TIME = time.time()


def has_tool(name: str) -> bool:
    return shutil.which(name) is not None


def run_d8(d8: str, js_file: str, flags: str, profdir: str, timeout: int = 5) -> int:
    env = os.environ.copy()
    # In an LLVM ccov build, setting LLVM_PROFILE_FILE enables .profraw emission
    env["LLVM_PROFILE_FILE"] = os.path.join(profdir, f"%p-%m.profraw")
    try:
        proc = subprocess.run(
            f"{d8} {flags} {js_file}",
            shell=True,
            capture_output=True,
            encoding="utf-8",
            timeout=timeout,
            env=env,
            text=True,
        )
    except subprocess.TimeoutExpired:
        return -1
    except UnicodeDecodeError:
        return 1
    return proc.returncode


def get_coverage(d8: str, profdir: str) -> Tuple[int, int, int, int]:
    """Return (covered_lines, covered_functions, covered_regions, covered_branches).

    Expected llvm-cov-19 report header columns:
    Filename  Regions  Missed Regions  Cover  Functions  Missed Functions  Executed  Lines  Missed Lines  Cover  Branches  Missed Branches  Cover

    The last line is TOTAL. We compute:
      covered_lines     = Lines - Missed Lines
      covered_functions = Functions - Missed Functions
      covered_regions   = Regions - Missed Regions
      covered_branches  = Branches - Missed Branches

    If tools are missing or parsing fails, return (0, 0, 0, 0).
    """
    if not (has_tool("llvm-profdata-19") and has_tool("llvm-cov-19")):
        return 0, 0, 0, 0

    # Merge current .profraw into a temporary .profdata, then merge with existing cumulative .profdata.
    # After a successful merge, delete the merged .profraw to save space.
    profdata = os.path.join(profdir, "coverage.profdata")
    batch_profdata = os.path.join(profdir, "batch.profdata")
    profraw_glob = os.path.join(profdir, "*.profraw")
    profraw_files = glob.glob(profraw_glob)

    if profraw_files:
        try:
            # 1) Merge current batch of .profraw into a temporary batch .profdata
            subprocess.run(
                f"llvm-profdata-19 merge -sparse {profraw_glob} -o {batch_profdata}",
                shell=True,
                check=True,
                capture_output=True,
                text=True,
            )

            # 2) Merge existing cumulative profdata with batch into a new cumulative
            if os.path.exists(profdata):
                new_profdata = profdata + ".new"
                subprocess.run(
                    f"llvm-profdata-19 merge -sparse {profdata} {batch_profdata} -o {new_profdata}",
                    shell=True,
                    check=True,
                    capture_output=True,
                    text=True,
                )
                # Atomic replace
                os.replace(new_profdata, profdata)
                # Remove temporary batch file
                try:
                    os.remove(batch_profdata)
                except OSError:
                    pass
            else:
                # First batch becomes the cumulative profile
                os.replace(batch_profdata, profdata)

            # 3) On successful merge, delete the merged .profraw files
            for pf in profraw_files:
                try:
                    os.remove(pf)
                except OSError:
                    pass
        except Exception:
            return 0, 0, 0, 0
    else:
        # No new raw profiles and no existing profdata means no coverage
        if not os.path.exists(profdata):
            return 0, 0, 0, 0

    # get a summary report
    try:
        rep = subprocess.run(
            f"llvm-cov-19 report {d8} -instr-profile={profdata}",
            shell=True,
            check=True,
            capture_output=True,
            text=True,
        )
    except Exception:
        return 0, 0, 0, 0

    line_cov = 0
    func_cov = 0
    region_cov = 0
    branch_cov = 0

    lines = [ln.strip() for ln in rep.stdout.splitlines() if ln.strip()]
    # Find the last line that starts with TOTAL (case-insensitive)
    total_line = None
    for ln in reversed(lines):
        if ln.upper().startswith("TOTAL"):
            total_line = ln
            break

    if not total_line:
        return 0, 0, 0, 0

    # Split on runs of whitespace
    parts = re.split(r"\s+", total_line)
    # Expected layout for TOTAL row (13 tokens):
    # 0:TOTAL 1:Regions 2:MissedRegions 3:Regions% 4:Functions 5:MissedFunctions 6:Functions%
    # 7:Lines 8:MissedLines 9:Lines% 10:Branches 11:MissedBranches 12:Branches%
    try:
        def to_int(x: str) -> int:
            return int(x.replace(",", ""))

        if len(parts) >= 13:
            # Lines
            lines_total = to_int(parts[7])
            missed_lines = to_int(parts[8])
            line_cov = max(0, lines_total - missed_lines)

            # Functions
            funcs_total = to_int(parts[4])
            missed_funcs = to_int(parts[5])
            func_cov = max(0, funcs_total - missed_funcs)

            # Regions
            regions_total = to_int(parts[1])
            missed_regions = to_int(parts[2])
            region_cov = max(0, regions_total - missed_regions)

            # Branches
            branches_total = to_int(parts[10])
            missed_branches = to_int(parts[11])
            branch_cov = max(0, branches_total - missed_branches)
        else:
            # Not enough columns parsed
            return 0, 0, 0, 0
    except Exception:
        return 0, 0, 0, 0

    return line_cov, func_cov, region_cov, branch_cov


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--folder", type=str, required=True, help="Folder with .fuzz files")
    parser.add_argument("--d8", type=str, required=True, help="Path to ccov-enabled d8")
    parser.add_argument("--flags", type=str, default="", help="Extra d8 flags, quoted")
    parser.add_argument("--interval", type=int, default=50, help="Coverage sampling interval")
    parser.add_argument("--start", type=int, default=0)
    parser.add_argument("--end", type=int, default=10**9)

    args = parser.parse_args()

    os.makedirs(args.folder, exist_ok=True)
    profdir = f"/tmp/js_coverage{CURRENT_TIME}"
    os.makedirs(profdir, exist_ok=True)

    files = glob.glob(os.path.join(args.folder, "*.fuzz"))
    files.sort(key=natural_sort_key)
    if not files:
        print("No .fuzz files found")
        return

    # For elapsed time
    start_time = os.path.getmtime(files[0])

    num_valid = 0
    index = 0

    with Progress(
        TextColumn("JS Coverage • [progress.percentage]{task.percentage:>3.0f}%"),
        BarColumn(),
        MofNCompleteColumn(),
        TextColumn("•"),
        TimeElapsedColumn(),
    ) as p:
        task = p.add_task("Collecting", total=len(files))
        for file in files:
            if index + 1 < args.start:
                index += 1
                p.update(task, advance=1)
                continue

            ret = run_d8(args.d8, file, args.flags, profdir)
            if ret == 0:
                num_valid += 1

            if (index + 1) % args.interval == 0 and (index + 1) >= args.start:
                line_cov, func_cov, region_cov, branch_cov = get_coverage(args.d8, profdir)
                elapsed = os.path.getmtime(file) - start_time
                with open(os.path.join(args.folder, "coverage.csv"), "a") as f:
                    f.write(f"{index + 1},{line_cov},{func_cov},{region_cov},{branch_cov},{elapsed}\n")
                start_time = os.path.getmtime(file)

            if index + 1 >= args.end:
                break

            index += 1
            p.update(task, advance=1)

    # final coverage snapshot
    try:
        last = files[min(index, len(files) - 1)]
        line_cov, func_cov, region_cov, branch_cov = get_coverage(args.d8, profdir)
        elapsed = os.path.getmtime(last) - start_time
        with open(os.path.join(args.folder, "coverage.csv"), "a") as f:
            f.write(f"{index + 1},{line_cov},{func_cov},{region_cov},{branch_cov},{elapsed}\n")
    except Exception:
        pass

    # write validity summary
    with open(os.path.join(args.folder, "valid.txt"), "w") as f:
        f.write(str(num_valid) + "\n")
        denom = max(1, index)
        f.write(str(num_valid / denom))


if __name__ == "__main__":
    main()
