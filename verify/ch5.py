"""Kiểm chứng độc lập đáp án Chương 5 (SciPy/NumPy), không dùng mã JavaScript của web.

Chạy:  python verify/ch5.py   ->  ghi verify/results/ch5.json
Mỗi bài: R[id] = {khóa: số}.  Bài số: khóa "value". Bài mở: các khóa trong answer.checks.
Bài trắc nghiệm khái niệm: khóa "choice" (chuỗi) — đối chiếu với slide, kèm kiểm tra số khi có thể.
"""
import math
import sys

from scipy import stats

from common import save_results

R = {}


def rec(ex_id, **kw):
    assert ex_id not in R, f"trùng {ex_id}"
    R[ex_id] = kw


# ---------------------------------------------------------------- bài 5.1: khái niệm
def concept():
    # k5.1, k5.3, k5.4, k5.5: định nghĩa trong slide 5.1 (trang 14, 17-18, 21).
    rec("k5.1", choice="Bác bỏ $H_0$ trong khi thực tế $H_0$ đúng")
    rec("k5.3", choice="Số liệu hiện có chưa đủ chứng cứ để bác bỏ $H_0$; vẫn có thể mắc sai lầm loại II")
    rec("k5.4", choice=r"$H_0:\mu=100;\ H_1:\mu>100$")
    rec("k5.5", choice="Xác suất mắc sai lầm loại I")

    # k5.2: kiểm tra bằng số — H0: mu=3, H1: mu=5, sigma=2, n=4; beta tăng khi alpha giảm.
    mu0, mu1, sigma, n = 3.0, 5.0, 2.0, 4
    shift = (mu1 - mu0) * math.sqrt(n) / sigma

    def beta(alpha):
        return stats.norm.cdf(stats.norm.ppf(1 - alpha) - shift)

    trade_off = beta(0.01) > beta(0.05)
    assert trade_off, "beta phải tăng khi alpha giảm"
    rec("k5.2", choice="Khi xác suất sai lầm loại I giảm thì xác suất sai lầm loại II tăng")


# ---------------------------------------------------------------- công cụ tính độc lập (SciPy)
def grouped(classes):
    """classes: [(lo, hi, freq)] hoặc [(giá_trị, giá_trị, freq)] -> (n, xbar, s) với s chia n-1."""
    n = sum(f for _, _, f in classes)
    mids = [(lo + hi) / 2 for lo, hi, _ in classes]
    xbar = sum(m * f for m, (_, _, f) in zip(mids, classes)) / n
    ss = sum(f * (m - xbar) ** 2 for m, (_, _, f) in zip(mids, classes))
    return n, xbar, math.sqrt(ss / (n - 1))


def raw(values):
    n = len(values)
    xbar = sum(values) / n
    return n, xbar, math.sqrt(sum((v - xbar) ** 2 for v in values) / (n - 1))


def decide(stat, dist, df, alt, alpha):
    d = stats.norm if dist == "z" else stats.t(df)
    if alt == "two":
        crit = float(d.ppf(1 - alpha / 2))
        reject = abs(stat) > crit
    elif alt == "greater":
        crit = float(d.ppf(1 - alpha))
        reject = stat > crit
    else:
        crit = float(d.ppf(1 - alpha))  # độ lớn giá trị tới hạn; miền bác bỏ là (-inf; -crit)
        reject = stat < -crit
    return dict(stat=stat, crit=crit, reject=int(reject))


def test_mean(xbar, mu0, s, n, alt, alpha, sigma_known=False):
    dist = "z" if sigma_known or n >= 30 else "t"
    df = None if dist == "z" else n - 1
    r = decide((xbar - mu0) / (s / math.sqrt(n)), dist, df, alt, alpha)
    r["df"] = n - 1 if dist == "t" else 0
    return r


def test_prop(x, n, p0, alt, alpha):
    assert n * p0 >= 5 and n * (1 - p0) >= 5, "không đủ điều kiện mẫu lớn"
    return decide((x / n - p0) / math.sqrt(p0 * (1 - p0) / n), "z", None, alt, alpha)


def put(ex_id, r, **extra):
    rec(ex_id, **{k: (round(v, 4) if isinstance(v, float) else v) for k, v in {**r, **extra}.items()})


def close(a, b, tol=1e-3):
    assert abs(a - b) <= tol, f"{a} != {b}"


# ---------------------------------------------------------------- ví dụ trong slide 5.2 (đối chiếu số in sẵn)
def slide_examples():
    close(test_mean(17.8, 17, 5.2, 25, "two", .05, True)["stat"], 0.7692, 1e-4)            # Ví dụ 5
    close(test_mean(100.4, 100, 2, 100, "greater", .05, True)["stat"], 2.0)                 # Ví dụ 6
    r7 = test_mean(1580, 1500, 215, 40, "greater", .05); close(r7["stat"], 2.3533, 1e-4)     # Ví dụ 7
    close(r7["crit"], 1.645, 1e-3)
    data = [19.2, 18.7, 22.4, 20.3, 16.8, 25.1, 17.0, 15.8, 21.0, 18.6, 23.7, 24.1, 23.4, 19.8, 21.7, 18.9]
    # Ví dụ 8: slide in s = 3,038 và t0 = -1,4404, nhưng với đúng 16 số liệu đã liệt kê thì s = 2,7999
    # và t0 = -1,5629 (x̄ = 20,406 và t_{0,025;15} = 2,131 khớp). Kết luận không đổi: không bác bỏ H0.
    n, xbar, s = raw(data); close(xbar, 20.406, 1e-3); close(s, 2.7999, 1e-3)
    r8 = test_mean(xbar, 21.5, s, n, "two", .05); close(r8["stat"], -1.5629, 1e-3); close(r8["crit"], 2.131, 1e-3)
    assert r8["reject"] == 0
    chi = 11 * 0.3 ** 2 / 0.04; close(chi, 24.75); close(stats.chi2.ppf(.95, 11), 19.68, 1e-2)  # Ví dụ 9
    close(test_prop(47, 100, .5, "two", .05)["stat"], -0.6)                                  # Ví dụ 10


# ---------------------------------------------------------------- bài tập 5.1 .. 5.11 (kỳ vọng)
def means():
    put("5.1", test_mean(98, 99, 2, 9, "two", .05, True))
    d52 = [20.5, 20.9, 20.3, 20.2, 20.6, 20.6, 20.5, 21.0, 21.1, 21.2, 20.8, 20.7, 20.6, 20.9, 20.3, 20.2]
    n, xb, s = raw(d52); put("5.2", test_mean(xb, 20.1, s, n, "greater", .05), xbar=xb, s=s, n=n)
    put("5.3", test_mean(25.2, 24, 2.6, 22, "two", .05))
    d54 = [21.4, 19.7, 19.9, 20.6, 20.8, 20.1, 19.7, 20.3, 20.9, 20.8]
    n, xb, s = raw(d54); put("5.4", test_mean(xb, 20, s, n, "two", .05), xbar=xb, s=s, n=n)
    n, xb, s = grouped([(24.6, 24.8, 3), (24.8, 25.0, 7), (25.0, 25.2, 8), (25.2, 25.4, 5), (25.4, 25.6, 2)])
    put("5.5", test_mean(xb, 25, s, n, "two", .05), xbar=xb, s=s, n=n)
    # 5.6: đề ghi khoảng cuối "20-22" (thiếu 18-20). Giả định chính: 18-20. Phương án theo chữ: 20-22.
    n, xb, s = grouped([(10, 12, 3), (12, 14, 6), (14, 16, 10), (16, 18, 4), (18, 20, 2)])
    put("5.6", test_mean(xb, 14, s, n, "two", .05), xbar=xb, s=s, n=n)
    n2, xb2, s2 = grouped([(10, 12, 3), (12, 14, 6), (14, 16, 10), (16, 18, 4), (20, 22, 2)])
    rec("alt-5.6-literal", **{k: round(v, 4) for k, v in test_mean(xb2, 14, s2, n2, "two", .05).items()})
    # 5.7: giá trị rời rạc, "2544" -> 254
    n, xb, s = grouped([(245, 245, 8), (247, 247, 12), (248, 248, 20), (250, 250, 32), (252, 252, 16), (253, 253, 8), (254, 254, 4)])
    put("5.7", test_mean(xb, 250, s, n, "two", .05), xbar=xb, s=s, n=n)
    put("5.8", test_mean(5.04, 5, 0.064, 100, "two", .05))
    # 5.9: "10-20" -> 19-20, H1: mu < 20
    n, xb, s = grouped([(16, 17, 6), (17, 18, 10), (18, 19, 24), (19, 20, 30), (20, 21, 18), (21, 22, 12)])
    put("5.9", test_mean(xb, 20, s, n, "less", .05), xbar=xb, s=s, n=n)
    # 5.10: "37-41" -> 33-37; H1: mu > 5 (chăm bón để tăng hàm lượng đường)
    n, xb, s = grouped([(1, 5, 51), (5, 9, 47), (9, 13, 39), (13, 17, 36), (17, 21, 32), (21, 25, 8), (25, 29, 7), (29, 33, 3), (33, 37, 2)])
    put("5.10", test_mean(xb, 5, s, n, "greater", .05), xbar=xb, s=s, n=n)
    n, xb, s = grouped([(1, 5, 51), (5, 9, 47), (9, 13, 39), (13, 17, 36), (17, 21, 32), (21, 25, 8), (25, 29, 7), (29, 33, 3), (37, 41, 2)])
    rec("alt-5.10-literal", **{k: round(v, 4) for k, v in test_mean(xb, 5, s, n, "greater", .05).items()})
    put("5.11", test_mean(16.4, 20, 7.2, 40, "two", .05))


# ---------------------------------------------------------------- bài tập 5.12 .. 5.16 (tỷ lệ)
def props():
    put("5.12", test_prop(17, 200, 0.08, "greater", .05))
    put("5.13", test_prop(58, 100, 0.64, "two", .01))
    put("5.14", test_prop(24, 300, 0.05, "greater", .05))
    put("5.15", test_prop(5, 100, 0.06, "less", .05))
    put("5.16", test_prop(810, 900, 0.85, "greater", .05))


# ---------------------------------------------------------------- bài tổng hợp 5.29, 5.30 (phần kiểm định một mẫu)
def mixed():
    n, xb, s = grouped([(40, 45, 2), (45, 50, 5), (50, 55, 15), (55, 60, 30), (60, 65, 8), (65, 70, 4)])
    put("5.29a", test_mean(xb, 55, s, n, "greater", .01), xbar=xb, s=s, n=n)
    put("5.29b", test_prop(8 + 4, 64, 0.15, "two", .05), phat=12 / 64)
    rev = [(20, 20, 5), (24, 24, 10), (28, 28, 17), (32, 32, 25), (36, 36, 20), (40, 40, 10), (44, 44, 8), (48, 48, 3), (52, 52, 2)]
    n, xb, s = grouped(rev)
    put("5.30b", test_prop(5 + 10, 100, 0.20, "less", .01), phat=0.15)
    put("5.30d", test_mean(xb, 30, s, n, "greater", .05), xbar=xb, s=s, n=n)
    put("5.30e", test_mean(xb, 30, s, n, "two", .05), xbar=xb, s=s, n=n)


# ---------------------------------------------------------------- hai mẫu (bài 5.3)
def test_2mean_z(x1, s1, n1, x2, s2, n2, alt, alpha):
    return decide((x1 - x2) / math.sqrt(s1 ** 2 / n1 + s2 ** 2 / n2), "z", None, alt, alpha)


def test_2mean_t(x1, s1, n1, x2, s2, n2, alt, alpha):
    df = n1 + n2 - 2
    sp2 = ((n1 - 1) * s1 ** 2 + (n2 - 1) * s2 ** 2) / df
    r = decide((x1 - x2) / math.sqrt(sp2 * (1 / n1 + 1 / n2)), "t", df, alt, alpha)
    r["df"] = df
    r["sp2"] = sp2
    return r


def f_equal_var(s1, n1, s2, n2, alpha):
    """H0: σ1²=σ2², H1: ≠. Bác bỏ nếu f0 > F_{α/2;n1-1;n2-1} hoặc f0 < F_{1-α/2;n1-1;n2-1}."""
    f0 = s1 ** 2 / s2 ** 2
    upper = float(stats.f.ppf(1 - alpha / 2, n1 - 1, n2 - 1))
    lower = float(stats.f.ppf(alpha / 2, n1 - 1, n2 - 1))
    return dict(f0=f0, fU=upper, fL=lower, f_reject=int(f0 > upper or f0 < lower))


def test_paired(d, alt, alpha):
    n, dbar, sd = raw(d)
    r = test_mean(dbar, 0, sd, n, alt, alpha)
    r.update(dbar=dbar, sd=sd, n=n)
    return r


def test_2prop(x1, n1, x2, n2, alt, alpha):
    p1, p2, p = x1 / n1, x2 / n2, (x1 + x2) / (n1 + n2)
    for np_ in (n1 * p1, n1 * (1 - p1), n2 * p2, n2 * (1 - p2)):
        assert np_ >= 5, "không đủ điều kiện mẫu lớn"
    return decide((p1 - p2) / math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)), "z", None, alt, alpha)


def slide_examples_two():
    close(test_2mean_z(121, 8, 10, 112, 8, 10, "greater", .05)["stat"], 2.5156, 1e-4)         # Ví dụ 11
    close(test_2mean_z(12, 1.2, 31, 12.3, 1.4, 31, "two", .01)["stat"], -0.9059, 1e-4)          # Ví dụ 12
    a = [91.50, 94.18, 92.18, 95.39, 91.79, 89.07, 94.72, 89.21]
    b = [89.19, 90.95, 90.46, 93.21, 97.19, 97.04, 91.07, 92.75]
    n1, x1, s1 = raw(a); n2, x2, s2 = raw(b)
    r = test_2mean_t(x1, s1, n1, x2, s2, n2, "two", .05)                                         # Ví dụ 13
    close(x1, 92.255, 1e-3); close(x2, 92.733, 1e-3); close(r["crit"], 2.145, 1e-3)
    print(f"[Ví dụ 13] s1={s1:.4f} s2={s2:.4f} sp2={r['sp2']:.4f} t0={r['stat']:.4f} (slide: s1=2,385 s2=2,983 t0=-0,354)")
    z = [5 - 15, 20 - 22, 16 - 14, 22 - 25, 24 - 29, 14 - 16, 18 - 20, 20 - 24]               # Ví dụ 15
    rp = test_paired(z, "two", .01)
    close(rp["dbar"], -3.25); close(rp["crit"], 3.499, 1e-3)
    print(f"[Ví dụ 15] sd={rp['sd']:.4f} t0={rp['stat']:.4f} (slide: sd=3,412 t0=-2,694)")
    close(test_2prop(20, 1000, 30, 900, "two", .05)["stat"], -1.8129, 1e-4)                    # Ví dụ 17
    close(test_2prop(82, 102, 69, 98, "greater", .05)["stat"], 1.6411, 1e-4)                   # Ví dụ 18


def two_samples():
    put("5.17", test_2mean_z(89.7, 1.5, 15, 91.5, 1.3, 18, "less", .05))  # σ biết: s1, s2 ở đây là σ1, σ2
    put("5.18", test_2mean_z(1658, 123, 100, 1717, 107, 110, "less", .01))
    put("5.19", test_2mean_z(11.7, .12, 35, 11.6, .14, 35, "two", .05))
    alt = test_2mean_t(11.7, .12, 35, 11.6, .14, 35, "two", .05)
    rec("alt-5.19-pooled-t", **{k: round(v, 4) for k, v in alt.items()})
    put("5.20", test_2mean_t(237, 23, 11, 247, 27, 18, "less", .01))
    v1 = [2.0, 2.0, 1.8, 1.9, 1.7, 1.5, 1.9, 2.0, 1.8, 1.6, 1.8, 1.7, 1.6, 1.7, 2.1, 1.5, 1.7, 2.0, 1.8, 1.7, 1.5, 1.6, 1.6, 1.7, 1.7]
    v2 = [1.5, 1.4, 1.5, 1.6, 1.1, 1.7, 1.4, 1.7, 1.4, 1.4, 1.7, 1.1, 1.5, 1.2, 2.0, 1.6, 1.2, 1.3, 1.5, 1.7, 1.9, 1.0]
    assert len(v1) == 25 and len(v2) == 22
    n1, x1, s1 = raw(v1); n2, x2, s2 = raw(v2)
    fr = f_equal_var(s1, n1, s2, n2, .05)
    put("5.21", test_2mean_t(x1, s1, n1, x2, s2, n2, "two", .05), x1=x1, s1=s1, x2=x2, s2=s2, **fr)
    A = [18, 15, 24, 23, 30, 12, 15, 24, 35, 30, 18, 20]
    B = [19, 18, 24, 25, 30, 36, 28, 25, 30, 12, 14, 28, 22, 28, 20]
    n1, x1, s1 = raw(A); n2, x2, s2 = raw(B)
    fr = f_equal_var(s1, n1, s2, n2, .05)
    put("5.22", test_2mean_t(x1, s1, n1, x2, s2, n2, "two", .05), x1=x1, s1=s1, x2=x2, s2=s2, **fr)
    I = [24, 14, 18, 20, 21, 19, 16, 18, 20, 23]
    II = [16, 20, 24, 23, 25, 15, 22, 24, 25, 29]
    put("5.23", test_paired([a - b for a, b in zip(I, II)], "two", .01))
    c1 = [0.5, 1, 2.5, 3, 4, 5, 0.7, 0.9, 1.5, 2.3, 3.4, 4.5]
    c2 = [1, 1.5, 2, 2, 2.5, 3, 1.8, 1.7, 2.2, 2.4, 4.5, 3.1]
    put("5.24", test_paired([a - b for a, b in zip(c1, c2)], "two", .05))
    # 5.25: mẫu 1 = công thức mới (400 người, 91 thích), mẫu 2 = công thức cũ (600 người, 132 thích); H1: p1 > p2
    put("5.25", test_2prop(91, 400, 132, 600, "greater", .01))
    put("5.26", test_2prop(20, 1000, 30, 900, "two", .05))
    put("5.27", test_2prop(82, 102, 69, 98, "greater", .05))
    put("5.28", test_2prop(10, 1000, 8, 1000, "two", .05))
    # 5.30f: địa phương B (số liệu bảng, n=100) và C (n=200, x̄=37, s=1,1); H1: ≠
    rev = [(20, 20, 5), (24, 24, 10), (28, 28, 17), (32, 32, 25), (36, 36, 20), (40, 40, 10), (44, 44, 8), (48, 48, 3), (52, 52, 2)]
    nB, xB, sB = grouped(rev)
    put("5.30f", test_2mean_z(xB, sB, nB, 37, 1.1, 200, "two", .05))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    concept()
    slide_examples()
    means()
    props()
    mixed()
    slide_examples_two()
    two_samples()
    path = save_results(5, R)
    print(f"đã ghi {len(R)} bài vào {path}")


if __name__ == "__main__":
    main()
