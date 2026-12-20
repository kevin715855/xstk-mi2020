"""Sinh fixture tham chiếu từ SciPy cho site/tests/stats.test.js."""
import json
from pathlib import Path

from scipy import stats

OUT = Path(__file__).resolve().parent.parent / "site" / "tests" / "fixtures" / "stats.json"

DFS = [1, 2, 3, 5, 9, 15, 29, 100]
PS = [0.001, 0.025, 0.05, 0.5, 0.95, 0.975, 0.999]
ZS = [-3, -1.96, -1, -0.5, 0, 0.5, 1, 1.645, 1.96, 2.5, 3]
TS = [-3, -2, -0.5, 0, 0.7, 2, 2.5, 4]
XS = [0.5, 1, 2, 5, 10, 20, 40]


def main():
    fx = {
        "normCdf": [[z, float(stats.norm.cdf(z))] for z in ZS],
        "normInv": [[p, float(stats.norm.ppf(p))] for p in PS],
        "tCdf": [[t, df, float(stats.t.cdf(t, df))] for df in DFS for t in TS],
        "tInv": [[p, df, float(stats.t.ppf(p, df))] for df in DFS for p in PS],
        "chi2Cdf": [[x, df, float(stats.chi2.cdf(x, df))] for df in DFS for x in XS],
        "chi2Inv": [[p, df, float(stats.chi2.ppf(p, df))] for df in DFS for p in PS],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(fx), encoding="utf-8")
    print("wrote", OUT, {k: len(v) for k, v in fx.items()})


if __name__ == "__main__":
    main()
