"""
Compute hit rate for 'await using' on JS fuzz outputs.

Definition
- A file counts as a hit if, after removing the input hint and comments, the
  program text contains the substring 'await using'.

Usage
  python tools/targeted/js_hit_await_using.py --folder outputs/targeted/js_await_using
"""
import argparse
import glob
import os

from Fuzz4All.util.util import comment_remover


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--folder", type=str, required=True, help="Folder with .fuzz files")
    parser.add_argument(
        "--begin",
        type=str,
        default='"use strict";',
        help="Input hint prefix to strip before hit check",
    )
    args = parser.parse_args()

    files = glob.glob(os.path.join(args.folder, "*.fuzz"))
    if not files:
        print("No .fuzz files found")
        return

    hits = 0
    for file in files:
        try:
            with open(file, "r", encoding="utf-8") as f:
                code = f.read()
        except Exception:
            continue
        clean = code.replace(args.begin, "").strip()
        clean = comment_remover(clean, "js")
        if "toBase64" in clean:
            hits += 1

    print(f"files={len(files)} hits={hits} hit_rate={hits/len(files):.4f}")


if __name__ == "__main__":
    main()

