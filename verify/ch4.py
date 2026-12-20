"""Kiểm chứng độc lập đáp án Chương 4 (SciPy), không dùng mã JavaScript của web.

Chạy:  python verify/ch4.py   ->  ghi verify/results/ch4.json
Quy ước slide 4.3: σ biết hoặc n >= 30 -> z (thay σ bằng s); σ chưa biết, n < 30, chuẩn -> t.
"""
import math
import sys

from scipy import stats

from ch5 import grouped, raw  # dùng lại hàm tính x̄, s (s chia n-1) từ dữ liệu
from common import save_results

R = {}


def rec(ex_id, **kw):
    assert ex_id not in R, f"trùng {ex_id}"
    R[ex_id] = {k: (round(v, 4) if isinstance(v, float) else v) for k, v in kw.items()}


def close(a, b, tol=1e-3):
    assert abs(a - b) <= tol, f"{a} != {b}"


def zq(conf):  # z_{α/2}
    return float(stats.norm.ppf(1 - (1 - conf) / 2))


def zq1(conf):  # z_α (một phía)
    return float(stats.norm.ppf(conf))


def ci_mean(xbar, s, n, conf, sigma_known=False, side="two"):
    use_z = sigma_known or n >= 30
    a = 1 - conf
    if side == "two":
        q = float(stats.norm.ppf(1 - a / 2)) if use_z else float(stats.t.ppf(1 - a / 2, n - 1))
    else:
        q = float(stats.norm.ppf(1 - a)) if use_z else float(stats.t.ppf(1 - a, n - 1))
    m = q * s / math.sqrt(n)
    return dict(lower=xbar - m, upper=xbar + m, margin=m, q=q, df=0 if use_z else n - 1)


def ci_prop(x, n, conf, side="two"):
    p = x / n
    assert n * p >= 5 and n * (1 - p) >= 5
    q = zq(conf) if side == "two" else zq1(conf)
    m = q * math.sqrt(p * (1 - p) / n)
    return dict(lower=p - m, upper=p + m, margin=m, phat=p, q=q)


def ceil_safe(x):
    return math.ceil(round(x, 9))


def size_mean(s, eps, conf):
    return ceil_safe((zq(conf) * s / eps) ** 2)


def size_prop(p, eps, conf):
    return ceil_safe(zq(conf) ** 2 * p * (1 - p) / eps ** 2)


def width_t(s, n, conf):
    return 2 * float(stats.t.ppf(1 - (1 - conf) / 2, n - 1)) * s / math.sqrt(n)


# ------------------------------------------------------------ ví dụ trong slide (đối chiếu số in sẵn)
def slide_examples():
    # 4.1 Ví dụ 10, 12, 16
    cnt = [(0, 8), (1, 20), (2, 12), (3, 40), (4, 30), (5, 25), (6, 15)]
    n = sum(f for _, f in cnt); xb = sum(v * f for v, f in cnt) / n
    s2n = sum(f * v * v for v, f in cnt) / n - xb ** 2
    close(xb, 3.3267, 1e-4); close(s2n, 2.7533, 1e-3); close(math.sqrt(s2n), 1.6593, 1e-3)
    close(raw([12, 15, 17, 20])[2] ** 2, 34 / 3, 1e-9)
    d16 = [13.8, 10.4, 9.7, 12.6, 14.1, 10.8, 15.1, 9.5, 13.1, 11.3]
    n16, x16, s16 = raw(d16)
    # Ví dụ 16, 19, 20 của slide 4.2 ghi s² = 4,8783 và SE = 1,5427, nhưng với đúng 10 số liệu đã liệt kê
    # thì s² = 3,8716 và SE = 0,6222 (x̄ = 12,04 khớp). Web dùng số đúng.
    close(x16, 12.04, 1e-9); close(s16 ** 2, 3.8716, 1e-3); close(s16 / math.sqrt(n16), 0.6222, 1e-3)
    print(f"[Ví dụ 16/20] s2={s16**2:.4f} SE={s16/math.sqrt(n16):.4f} (slide: 4,8783 và 1,5427)")
    close(float(stats.norm.cdf((95 - 100) / 2)), 0.00621, 1e-4)  # Ví dụ 14
    # Ví dụ 22: slide ghi x̄ = 21,747 và λ ≈ 0,0460; tổng 10 số liệu là 216,47 nên x̄ = 21,647 và λ ≈ 0,0462.
    d22 = [11.96, 5.03, 67.40, 16.07, 31.50, 7.73, 11.10, 22.38, 20.10, 23.20]
    close(sum(d22) / 10, 21.647, 1e-9); close(1 / (sum(d22) / 10), 0.0462, 1e-4)
    # 4.3 Ví dụ 25: dữ liệu 36 sản phẩm
    d25 = [177, 165, 152, 174, 159, 166, 160, 152, 162, 175, 158, 169, 166, 162, 181, 168, 170, 150, 173, 164,
           167, 177, 167, 175, 165, 182, 166, 158, 166, 170, 168, 165, 160, 160, 169, 166]
    n25, x25, _ = raw(d25)
    close(x25, 166.22, 1e-2)
    r = ci_mean(x25, 6, n25, 0.95, True); close(r["lower"], 164.26, 1e-2); close(r["upper"], 168.18, 1e-2)
    close(size_mean(6, 1, 0.95), 139)                                              # Ví dụ 27
    close(166.22 - 2.33 * 6 / 6, 163.89, 1e-2)                                      # Ví dụ 28 (z = 2,33 làm tròn bảng)
    n29, x29, s29 = grouped([(40, 42, 7), (42, 44, 13), (44, 46, 25), (46, 48, 35), (48, 50, 15), (50, 52, 5)])
    close(x29, 46.06, 1e-2); close(s29, 2.48, 1e-2)                                 # Ví dụ 29
    r = ci_mean(46.06, 2.48, 100, 0.95); close(r["lower"], 45.573, 1e-2); close(r["upper"], 46.546, 1e-2)
    close(math.ceil(round((zq(0.95) * 9 / 2) ** 2, 6)), 78)                         # Ví dụ 30
    close(49.75 + 1.75 * 0.5 / 4, 49.97, 1e-2)                                      # Ví dụ 32 (t0,05;15 = 1,75 làm tròn)
    d33 = [46.4, 46.1, 45.8, 47.0, 46.1, 45.9, 45.8, 46.9, 45.2, 46.0]
    n33, x33, s33 = raw(d33)
    print(f"[Ví dụ 33] s^2={s33**2:.4f} (slide: 0,2862)")
    lo = (n33 - 1) * s33 ** 2 / stats.chi2.ppf(0.975, n33 - 1); hi = (n33 - 1) * s33 ** 2 / stats.chi2.ppf(0.025, n33 - 1)
    print(f"[Ví dụ 33] CI sigma^2 = [{lo:.4f}; {hi:.4f}] (slide: 0,1354; 0,9540)")
    r = ci_prop(60, 100, 0.95); close(r["lower"], 0.504, 1e-3); close(r["upper"], 0.696, 1e-3)  # Ví dụ 34
    close(math.ceil(round(1.645 ** 2 * 0.64 * 0.36 / 0.02 ** 2, 6)), 1559)             # Ví dụ 35 (z = 1,645 làm tròn)
    close(math.ceil(round(1.96 ** 2 / (4 * 0.03 ** 2), 6)), 1068)                    # Ví dụ 36


# ------------------------------------------------------------ bài khái niệm / ước lượng điểm (slide 4.1, 4.2)
def concept():
    rec("k4.1", choice="1065")                                  # E(X̄) = μ
    rec("k4.2", choice="500²/100")                              # V(X̄) = σ²/n
    rec("k4.3", choice="32000"); close(20 / 1250 * 2_000_000, 32000)
    rec("k4.4", choice="2500"); close(100 * 500 / 20, 2500)
    n, xb, s = raw([18.2, 13.7, 15.9, 17.4, 21.8, 16.6, 12.3, 18.8, 16.2])
    rec("k4.5a", value=xb); rec("k4.5b", value=s ** 2); rec("k4.5c", value=s / math.sqrt(n))
    n, xb, s = grouped([(6, 10, 6), (10, 14, 9), (14, 18, 9)])
    rec("k4.6a", value=xb); rec("k4.6b", value=s); rec("k4.6c", value=s / math.sqrt(n))
    rec("k4.7", value=1 / (sum([11.96, 5.03, 67.40, 16.07, 31.50, 7.73, 11.10, 22.38, 20.10, 23.20]) / 10))
    # k4.8: S̃² = (1/n)Σ(Xi - X̄)² chệch: E = (n-1)/n σ² — kiểm tra bằng mô phỏng nhỏ
    import random
    random.seed(1)
    sims = 40000; n8 = 5
    acc = 0.0
    for _ in range(sims):
        xs = [random.gauss(0, 1) for _ in range(n8)]
        m = sum(xs) / n8
        acc += sum((v - m) ** 2 for v in xs) / n8
    assert abs(acc / sims - (n8 - 1) / n8) < 0.02, acc / sims
    rec("k4.8", choice="Chệch (kỳ vọng bằng (n−1)σ²/n)")


# ------------------------------------------------------------ bài tập sách 4.1 .. 4.30
def means():
    # 4.1: xấp xỉ chuẩn P(|X/n - p| < 0.01), n=500, p=0.2
    sd = math.sqrt(0.2 * 0.8 / 500)
    approx = 2 * float(stats.norm.cdf(0.01 / sd)) - 1
    exact = float(stats.binom.cdf(math.ceil(500 * 0.21) - 1, 500, 0.2) - stats.binom.cdf(math.floor(500 * 0.19), 500, 0.2))
    print(f"[4.1] chuẩn: {approx:.4f}; nhị thức chính xác: {exact:.4f}")
    rec("4.1", value=approx)
    rec("4.2", **ci_mean(2150, 305, 45, 0.95, True))
    n, xb, s = raw([18.2, 13.7, 15.9, 17.4, 21.8, 16.6, 12.3, 18.8, 16.2])
    rec("4.3a", **ci_mean(xb, 3.8, n, 0.99, True), xbar=xb)
    assert ci_mean(xb, 3.8, n, 0.95, True)["margin"] < ci_mean(xb, 3.8, n, 0.99, True)["margin"]
    rec("4.3b", choice="Hẹp hơn")
    rec("4.4", **ci_mean(25, 0.2, 35, 0.95, True))
    rec("4.5", **ci_mean(49.2, 1.8, 20, 0.99))
    rec("4.6", **ci_mean(4, 1.8, 16, 0.99))
    d47 = [18.6, 18.4, 19.2, 19.8, 19.4, 19.5, 18.9, 19.4, 19.7, 20.1, 20.2, 20.1, 18.6, 18.4, 19.2, 19.8]
    n, xb, s = raw(d47); rec("4.7", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s)
    n, xb, s = grouped([(16, 17, 3), (17, 18, 4), (18, 19, 10), (19, 20, 9), (20, 21, 5), (21, 22, 4)])
    rec("4.8", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s, n=n)
    vals = [(19.6, 1), (19.5, 2), (19.9, 2), (20.0, 4), (19.8, 2), (20.5, 3), (21.0, 2), (18.5, 1), (19.7, 1)]
    n, xb, s = grouped([(v, v, f) for v, f in vals]); assert n == 18
    rec("4.9", **ci_mean(xb, s, n, 0.99), xbar=xb, s=s, n=n)
    d410 = [2.94, 3.00, 2.90, 2.90, 2.75, 2.95, 2.75, 3.00, 2.95, 2.82, 2.81, 3.05]
    n, xb, s = raw(d410); rec("4.10", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s)
    rec("4.11a", **ci_mean(2.45, 0.15, 25, 0.99))
    w99_25 = width_t(0.15, 25, 0.99)
    assert width_t(0.15, 25, 0.95) < w99_25
    rec("4.11b", choice="Hẹp hơn")
    assert width_t(0.15, 20, 0.99) > w99_25
    rec("4.11c", choice="Rộng hơn")
    assert width_t(0.10, 20, 0.99) < w99_25
    rec("4.11d", choice="Hẹp hơn")
    rec("4.12a", **ci_mean(15.26, 6.43, 16, 0.95))
    w = width_t(6.43, 16, 0.95)
    assert width_t(6.43, 30, 0.95) < w
    rec("4.12b1", choice="Hẹp hơn")
    assert width_t(4.15, 16, 0.95) < w
    rec("4.12b2", choice="Hẹp hơn")
    assert width_t(6.43, 16, 0.99) > w
    rec("4.12b3", choice="Rộng hơn")
    d413 = [2216, 2234, 2225, 2301, 2278, 2255, 2249, 2204, 2286, 2263, 2275, 2295]
    n, xb, s = raw(d413)
    rec("4.13a", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s)
    r = ci_mean(xb, s, n, 0.99, side="right"); rec("4.13b", lower=r["lower"], q=r["q"], df=r["df"])
    rec("4.14", **ci_mean(163, 12, 49, 0.99))
    rec("4.15", **ci_mean(95, 36, 60, 0.95))
    d416 = [31, 37, 48, 40, 59, 97, 98, 87, 80, 68, 64, 45, 48, 62, 74, 76, 79, 85, 83, 81, 93, 82, 85, 79,
            34, 57, 95, 49, 59, 63, 48, 79, 50, 55, 63]
    assert len(d416) == 35
    n, xb, s = raw(d416); rec("4.16", **ci_mean(xb, s, n, 0.99), xbar=xb, s=s)
    d417 = [39, 2, 43, 35, 15, 54, 23, 21, 25, 7, 24, 33, 17, 23, 24, 43, 11, 15, 17, 15, 19, 6, 43, 35, 25, 37,
            15, 14, 8, 11, 29, 12, 13, 25, 15, 28, 24, 6, 16, 7]
    assert len(d417) == 40
    n, xb, s = raw(d417); rec("4.17", **ci_mean(xb, s, n, 0.99), xbar=xb, s=s)
    n, xb, s = grouped([(80, 180, 14), (180, 280, 25), (280, 380, 43), (380, 480, 46), (480, 580, 39), (580, 680, 23), (680, 780, 10)])
    assert n == 200; rec("4.18", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s)
    n, xb, s = grouped([(10.5, 11, 5), (11, 11.5, 12), (11.5, 12, 15), (12, 12.5, 13), (12.5, 13, 6), (13, 13.5, 4)])
    print(f"[4.19] n={n} (cần 55 nếu số liệu 5,12,15,13,6,4)")
    rec("4.19", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s, n=n)
    n, xb, s = grouped([(v, v, f) for v, f in zip(range(83, 103, 2), [5, 8, 13, 14, 30, 11, 8, 6, 4, 1])])
    assert n == 100; rec("4.20", **ci_mean(xb, s, n, 0.95), xbar=xb, s=s)


def props():
    rec("4.21", **ci_prop(36, 135, 0.95))
    r = ci_prop(32, 300, 0.99)                       # tỷ lệ cá đánh dấu
    rec("4.22", lower=100 / r["upper"], upper=100 / r["lower"], p_lower=r["lower"], p_upper=r["upper"], phat=r["phat"])
    rec("4.23", **ci_prop(275, 450, 0.95))
    r = ci_prop(387, 400, 0.95, side="one"); rec("4.24", lower=r["lower"], q=r["q"], phat=r["phat"])
    r = ci_prop(10, 560, 0.95, side="one"); rec("4.25", upper=r["upper"], q=r["q"], phat=r["phat"])
    r = ci_prop(10, 200, 0.95, side="one"); rec("4.26", upper=r["upper"], q=r["q"], phat=r["phat"])
    rec("4.27a", **ci_prop(823, 1000, 0.99))
    rec("4.27b", n_prelim=size_prop(0.823, 0.03, 0.95), n_worst=size_prop(0.5, 0.03, 0.95))
    rec("4.28", value=size_prop(0.2, 0.025, 0.95))  # độ dài khoảng 0,05 => sai số ε = 0,025


def mixed():
    n, xb, s = grouped([(40, 45, 2), (45, 50, 5), (50, 55, 15), (55, 60, 30), (60, 65, 8), (65, 70, 4)])
    r = ci_mean(xb, s, n, 0.95)
    eps = r["margin"]
    n_half = ceil_safe((zq(0.95) * s / (eps / 2)) ** 2)
    rec("4.30a", lower=r["lower"], upper=r["upper"], margin=eps, n_half=n_half, xbar=xb, s=s)
    r = ci_prop(12, 64, 0.99)
    rec("4.30b", lower=r["lower"], upper=r["upper"], N_lower=10000 * r["lower"], N_upper=10000 * r["upper"], phat=r["phat"])
    r = ci_prop(12, 64, 0.95, side="one"); rec("4.30c", lower=r["lower"], q=r["q"])
    rev = [(v, v, f) for v, f in zip(range(20, 56, 4), [5, 10, 17, 25, 20, 10, 8, 3, 2])]
    n, xb, s = grouped(rev)
    r = ci_mean(xb, s, n, 0.95)
    rec("5.30a", lower=r["lower"], upper=r["upper"], margin=r["margin"], n_min=ceil_safe((zq(0.95) * s / 2) ** 2), xbar=xb, s=s)
    r = ci_prop(8 + 3 + 2, 100, 0.99)
    rec("5.30c", lower=r["lower"], upper=r["upper"], phat=r["phat"],
        n_prelim=size_prop(0.13, 0.02, 0.95), n_worst=size_prop(0.5, 0.02, 0.95))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    slide_examples()
    concept()
    means()
    props()
    mixed()
    path = save_results(4, R)
    print(f"đã ghi {len(R)} bài vào {path}")


if __name__ == "__main__":
    main()
