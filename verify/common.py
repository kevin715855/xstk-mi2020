"""Tiện ích dùng chung cho các script kiểm chứng đáp án (verify/ch*.py)."""
import json
from pathlib import Path

RESULTS = Path(__file__).resolve().parent / "results"


def load_results(chapter):
    f = RESULTS / f"ch{chapter}.json"
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}


def save_results(chapter, data):
    RESULTS.mkdir(parents=True, exist_ok=True)
    f = RESULTS / f"ch{chapter}.json"
    f.write_text(json.dumps(data, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    return f


def close(a, b, tol):
    return abs(a - b) <= tol
