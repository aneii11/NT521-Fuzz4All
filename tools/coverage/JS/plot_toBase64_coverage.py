import argparse
import os
from typing import List, Tuple

import matplotlib as mpl
from matplotlib import pyplot as plt


plt.rcParams["font.family"] = "monospace"
plt.rcParams["font.weight"] = "bold"
plt.rcParams.update({"font.size": 13})
mpl.rcParams["grid.color"] = "#cad4e5"
mpl.rcParams["grid.linewidth"] = 1.0
mpl.rcParams["axes.edgecolor"] = "#0b2457"
mpl.rcParams["axes.linewidth"] = 1.0


def read_coverage_csv(path: str) -> Tuple[List[float], List[float]]:
    """Return (times_hours, line_cov_k) from a coverage.csv path.

    Assumes rows: iteration,line_cov,func_cov,elapsed_seconds
    We accumulate elapsed_seconds to a time axis in hours.
    """
    times = []
    lines = []
    cum_t = 0.0
    with open(path, "r") as f:
        for raw in f:
            raw = raw.strip()
            if not raw:
                continue
            parts = raw.split(",")
            if len(parts) < 4:
                continue
            line_cov = float(parts[1])
            elapsed = float(parts[3])
            cum_t += max(0.0, elapsed)
            times.append(cum_t / 3600.0)
            lines.append(line_cov / 1000.0)
    return times, lines


def plot_runs(paths: List[str], out: str):
    # collect per-run curves
    curves = []
    max_time = 0.0
    for p in paths:
        cov_path = os.path.join(p, "coverage.csv")
        if not os.path.exists(cov_path):
            print(f"skip (no coverage.csv): {p}")
            continue
        t, l = read_coverage_csv(cov_path)
        if not t:
            continue
        curves.append((t, l))
        max_time = max(max_time, t[-1])

    if not curves:
        print("No curves to plot")
        return

    # normalize to common time grid (0..max_time) hourly steps
    grid = [i for i in range(int(max_time) + 1)]

    def interp(ts: List[float], vs: List[float], xs: List[float]) -> List[float]:
        res = []
        for x in xs:
            # clamp to last known value if beyond range
            if x <= ts[0]:
                res.append(vs[0])
                continue
            if x >= ts[-1]:
                res.append(vs[-1])
                continue
            # find segment
            i = 1
            while i < len(ts) and ts[i] < x:
                i += 1
            # linear interp between (i-1) and i
            t0, t1 = ts[i - 1], ts[i]
            v0, v1 = vs[i - 1], vs[i]
            if t1 == t0:
                res.append(v1)
            else:
                alpha = (x - t0) / (t1 - t0)
                res.append(v0 + alpha * (v1 - v0))
        return res

    interp_curves = [interp(t, l, grid) for (t, l) in curves]
    # compute avg/min/max
    avg = [sum(vals) / len(vals) for vals in zip(*interp_curves)]
    mn = [min(vals) for vals in zip(*interp_curves)]
    mx = [max(vals) for vals in zip(*interp_curves)]

    plt.figure(figsize=(6.4, 4.0))
    plt.plot(grid, avg, label="JS Uint8Array.toBase64", linewidth=2, marker="o", markersize=3)
    plt.fill_between(grid, mn, mx, alpha=0.2, color="steelblue")
    plt.grid(True, axis="both", linestyle=":")
    plt.xlabel("Hours")
    plt.ylabel("Coverage (#K lines)")
    plt.tight_layout()
    os.makedirs(os.path.dirname(out), exist_ok=True)
    plt.savefig(out)
    print(f"Saved plot to {out}")


def main():
    ap = argparse.ArgumentParser(description="Plot coverage for JS Uint8Array.toBase64 runs")
    ap.add_argument("--folders", nargs="+", required=True, help="Run folder(s) with coverage.csv")
    ap.add_argument("--out", default="fig/js_toBase64_coverage.pdf", help="Output figure path")
    args = ap.parse_args()
    plot_runs(args.folders, args.out)


if __name__ == "__main__":
    main()

