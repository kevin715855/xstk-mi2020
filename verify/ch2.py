"""Kiểm chứng độc lập đáp án Chương 2 (biến ngẫu nhiên, phân phối, đặc trưng, phân phối thông dụng).

Chạy:  python verify/ch2.py   ->  ghi verify/results/ch2.json
Quy tắc: bảng phân phối rời rạc tính bằng liệt kê/phân số; liên tục bằng SymPy (tích phân chính xác) rồi đối chiếu SciPy/mô phỏng.
Quy ước của slide (HUST): hàm phân phối F_X(x) = P(X < x) (bất đẳng thức NGẶT), chuẩn Phi(z) = P(Z < z).
Sqrt và căn bị mất khi trích chữ từ PDF (2.33), nên đề đọc lại từ ảnh trang.
"""
import itertools
import math
import random
from fractions import Fraction as Fr
from math import comb, factorial

import numpy as np
import sympy as sp
from scipy import integrate, stats

from common import save_results

R = {}


def sig(v, n=6):
    return float(f"{float(v):.{n}g}")


def rec(ex_id, **kw):
    assert ex_id not in R, f"trùng {ex_id}"
    R[ex_id] = {k: (v if isinstance(v, str) or (isinstance(v, int) and not isinstance(v, bool)) else sig(v)) for k, v in kw.items()}


def close(a, b, tol=1e-9):
    assert abs(float(a) - float(b)) <= tol, f"{float(a)} != {float(b)}"


def B(n, k, p):
    return comb(n, k) * p ** k * (1 - p) ** (n - k)


def mk(d):
    """d: {giá trị: xác suất Fraction}; trả về (E, V) chính xác."""
    assert sum(d.values()) == 1, sum(d.values())
    e = sum(x * p for x, p in d.items())
    v = sum(x * x * p for x, p in d.items()) - e * e
    return e, v


def Fcdf(d, x):
    """F(x)=P(X<x) (quy ước slide)."""
    return sum(p for k, p in d.items() if k < x)


def hyper(N, K, n):
    return {k: Fr(comb(K, k) * comb(N - K, n - k), comb(N, n)) for k in range(max(0, n - (N - K)), min(n, K) + 1)}


def rdist(ex_id, d, F_at=(), **extra):
    e, v = mk(d)
    row = {f"p{k}".replace("-", "m"): p for k, p in d.items()}
    row.update(E=e, V=v)
    for x in F_at:
        row[f"F{x}".replace(".", "_").replace("-", "m")] = Fcdf(d, x)
    row.update(extra)
    rec(ex_id, **row)
    return e, v


# ================================================================== 2.1  biến ngẫu nhiên rời rạc
def discrete():
    # 2.3: bốn chìa giống nhau, thử đến khi mở được (không thử lại chìa đã thử)
    cnt = {k: 0 for k in range(1, 5)}
    for perm in itertools.permutations(range(4)):
        cnt[perm.index(0) + 1] += 1
    d = {k: Fr(c, 24) for k, c in cnt.items()}
    assert all(p == Fr(1, 4) for p in d.values())
    rdist("2.3", d, F_at=(2, 4, 5))
    assert R["2.3"]["E"] == 2.5 and R["2.3"]["V"] == 1.25

    # 2.4: tối đa 5 viên, dừng khi 2 viên trúng hoặc hết đạn, p=0.4
    p = Fr(2, 5); d = {}
    def go(shots, hits, pr):
        if hits == 2 or shots == 5:
            d[shots] = d.get(shots, 0) + pr; return
        go(shots + 1, hits + 1, pr * p); go(shots + 1, hits, pr * (1 - p))
    go(0, 0, Fr(1))
    assert set(d) == {2, 3, 4, 5}
    rdist("2.4", d, F_at=(2, 3, 5, 6))

    # 2.5: B(20; 0.4)
    b = stats.binom(20, 0.4)
    mode = max(range(21), key=lambda k: b.pmf(k))
    rec("2.5", mean=b.mean(), sd=b.std(), mod=mode, p10=b.pmf(10))
    assert mode == 8 and abs(b.std() - math.sqrt(4.8)) < 1e-12

    # 2.6: x1<x2, P(x1)=0.2, E=2.6, sigma=0.8
    x1, x2 = sp.symbols("x1 x2")
    sol = sp.solve([sp.Rational(1, 5) * x1 + sp.Rational(4, 5) * x2 - sp.Rational(13, 5),
                    sp.Rational(1, 5) * x1 ** 2 + sp.Rational(4, 5) * x2 ** 2 - sp.Rational(13, 5) ** 2 - sp.Rational(16, 25)], [x1, x2], dict=True)
    sol = [s for s in sol if s[x1] < s[x2]]
    assert len(sol) == 1 and sol[0][x1] == 1 and sol[0][x2] == 3, sol
    rec("2.6", x1=1, x2=3)

    # 2.7: tuần thắng 5 ngày liên tiếp w.p. 1e-5; 4 tuần; thưởng 100$
    q = Fr(1, 10) ** 5
    d = {100 * k: Fr(comb(4, k)) * q ** k * (1 - q) ** (4 - k) for k in range(5)}
    e, v = mk(d)
    assert e == 400 * q and v == 10000 * 4 * q * (1 - q)
    rec("2.7", E=e, V=v)

    # 2.8: đúng 3 lần sấp trong 10 lần tung
    pp = Fr(comb(10, 3), 2 ** 10)
    rec("2.8", p=pp, E=pp, V=pp * (1 - pp))

    # 2.9: 5 sản phẩm (4 tốt 1 xấu), lấy không hoàn lại 2
    cnt = {}
    for c in itertools.combinations(range(5), 2):
        g = sum(1 for i in c if i < 4); cnt[g] = cnt.get(g, 0) + 1
    d = {k: Fr(c, 10) for k, c in cnt.items()}
    e, v = rdist("2.9", d)
    assert (e, v) == (Fr(8, 5), Fr(6, 25))

    # 2.10: 10 thẻ (5 đỏ, 5 xanh) vào 10 phong bì (5 đỏ, 5 xanh)
    env = [0] * 5 + [1] * 5
    cnt = {}
    for red_pos in itertools.combinations(range(10), 5):          # vị trí phong bì chứa thẻ đỏ
        card = [1] * 10
        for i in red_pos: card[i] = 0
        x = sum(1 for c, e_ in zip(card, env) if c == e_)
        cnt[x] = cnt.get(x, 0) + 1
    d = {k: Fr(c, 252) for k, c in cnt.items()}
    e, v = mk(d)
    assert d.get(1, 0) == 0 and e == 5
    rec("2.10", p1=d.get(1, 0), E=e)

    # 2.11: kiện I 3 tốt 2 xấu (lấy 2), kiện II 2 tốt 3 xấu (lấy 1)
    d1 = hyper(5, 3, 2); d2 = hyper(5, 2, 1)
    d = {}
    for a, pa in d1.items():
        for b_, pb in d2.items(): d[a + b_] = d.get(a + b_, 0) + pa * pb
    rdist("2.11", d)

    # 2.12: kiện I 8 tốt 2 xấu → chuyển 2 sang kiện II (5 tốt 3 xấu), rồi rút 2 từ kiện II
    d = {}
    for g, pg in hyper(10, 8, 2).items():
        for y, py in hyper(10, 5 + g, 2).items(): d[y] = d.get(y, 0) + pg * py
    rdist("2.12", d)

    # 2.13: hai xúc xắc tung 5 lần, X = số lần hai mặt 6
    p = Fr(1, 36)
    d = {k: Fr(comb(5, k)) * p ** k * (1 - p) ** (5 - k) for k in range(6)}
    e, v = mk(d)
    rec("2.13", pge2=1 - d[0] - d[1], E=e, V=v, F2=Fcdf(d, 2), F3=Fcdf(d, 3), F6=Fcdf(d, 6))

    # 2.14: 5 máy thu thanh, mỗi máy xấu w.p. 0.6, thử đến khi được máy tốt (tối đa 5)
    q = Fr(3, 5); d = {k: q ** (k - 1) * (1 - q) for k in range(1, 5)}; d[5] = q ** 4
    rdist("2.14", d)

    # 2.15: hộp I (2 trắng, 3 đỏ) → chuyển 2 sang hộp II (2 trắng 2 đỏ) → lấy 3 từ hộp II (6 viên) sang hộp I
    d1 = {}
    I0 = ["W"] * 2 + ["R"] * 3; II0 = ["W"] * 2 + ["R"] * 2
    for m in itertools.combinations(range(5), 2):
        pm = Fr(1, 10)
        moved = [I0[i] for i in m]; restI = [I0[i] for i in range(5) if i not in m]
        II = II0 + moved
        for t in itertools.combinations(range(6), 3):
            pt = Fr(1, 20)
            back = [II[i] for i in t]
            wI = (restI + back).count("W")
            d1[wI] = d1.get(wI, 0) + pm * pt
    e, v = mk(d1)
    row = {f"pI{k}": p for k, p in d1.items()}
    # hộp II: trắng II = 4 − trắng I (tổng 4 bi trắng)
    row.update(EI=e, VI=v, EII=4 - e)
    rec("2.15", **row)

    # 2.16: ba đèn đỏ độc lập 0.2, 0.4, 0.5
    ps = [Fr(2, 10), Fr(4, 10), Fr(5, 10)]; d = {}
    for h in itertools.product([0, 1], repeat=3):
        pr = math.prod(p if x else 1 - p for x, p in zip(h, ps)); d[sum(h)] = d.get(sum(h), 0) + pr
    e, v = rdist("2.16", d, F_at=(1, 2, 3, 4))
    R["2.16"]["wait"] = sig(3 * e)

    # 2.17: ba lần tung, 36$ / 2.8$ / 0.4$ ; số 6 ~ B(3;1/6)
    d = {k: Fr(comb(3, k)) * Fr(1, 6) ** k * Fr(5, 6) ** (3 - k) for k in range(4)}
    win = {3: Fr(36), 2: Fr(14, 5), 1: Fr(2, 5), 0: Fr(0)}
    ew = sum(d[k] * win[k] for k in d)
    assert ew == Fr(1, 2)
    rec("2.17", a=ew, b=ew + 1)

    # 2.18: 12 sản phẩm (7 loại I, 5 loại II) lấy 3; lãi 50 / 20 (nghìn)
    h = hyper(12, 7, 3)
    d = {50 * a + 20 * (3 - a): p for a, p in h.items()}
    e, v = rdist("2.18", d, F_at=(60, 90, 120, 150, 151))

    # 2.19: 15 bóng (10 mới); lần 1 lấy 3 (dùng rồi trả lại → thành cũ); lần 2 lấy 3
    d = {}
    for n1, p1 in hyper(15, 10, 3).items():
        for x, px in hyper(15, 10 - n1, 3).items(): d[x] = d.get(x, 0) + p1 * px
    e, v = rdist("2.19", d)
    assert e == Fr(8, 5)

    # 2.20: 3 phòng thí nghiệm (0.6, 0.7, 0.8), chọn 1 phòng ngẫu nhiên, 3 thí nghiệm độc lập
    d = {k: sum(Fr(1, 3) * B(3, k, p) for p in (Fr(6, 10), Fr(7, 10), Fr(8, 10))) for k in range(4)}
    e, v = rdist("2.20", d)
    R["2.20"]["mod"] = max(d, key=lambda k: d[k])
    # mô phỏng
    random.seed(11); N = 300000; c = [0] * 4
    for _ in range(N):
        p = random.choice((0.6, 0.7, 0.8)); c[sum(random.random() < p for _ in range(3))] += 1
    assert all(abs(c[k] / N - float(d[k])) < 0.004 for k in range(4))


# ================================================================== 2.2  biến ngẫu nhiên liên tục
x = sp.symbols("x", real=True)
t = sp.symbols("t", real=True)


def cont():
    pi = sp.pi
    # 2.21
    k = sp.symbols("k", positive=True)
    ks = sp.solve(sp.integrate(k * sp.sin(3 * x), (x, 0, pi / 3)) - 1, k)[0]
    assert ks == sp.Rational(3, 2)
    F = sp.integrate(ks * sp.sin(3 * t), (t, 0, x))
    assert sp.simplify(F - (1 - sp.cos(3 * x)) / 2) == 0
    p = float(sp.integrate(ks * sp.sin(3 * x), (x, pi / 6, pi / 3)))
    rec("2.21", k=ks, p=p, F_pi_6=float(F.subs(x, pi / 6)))

    # 2.22
    f = 1 / (sp.exp(x) + sp.exp(-x))
    c = 1 / sp.integrate(f, (x, -sp.oo, sp.oo))
    assert sp.simplify(c - 2 / pi) == 0
    ex_ = integrate.quad(lambda v: v * (2 / math.pi) / (math.exp(v) + math.exp(-v)), -50, 50)[0]
    assert abs(ex_) < 1e-9
    rec("2.22", c=float(c), E=0)

    # 2.23
    a = 1 / sp.integrate(sp.exp(-sp.Abs(x)), (x, -sp.oo, sp.oo))
    assert a == sp.Rational(1, 2)
    fx = lambda v: 0.5 * math.exp(-abs(v))
    VX = integrate.quad(lambda v: v * v * fx(v), -60, 60)[0]
    pd_ = integrate.quad(fx, 0, math.log(3))[0]
    FY4 = integrate.quad(fx, -2, 2)[0]                                # P(X² < 4) = P(|X| < 2)
    assert abs(VX - 2) < 1e-6 and abs(pd_ - 1 / 3) < 1e-9 and abs(FY4 - (1 - math.exp(-2))) < 1e-9
    rec("2.23", a=a, E=0, V=VX, pd=3 * pd_ ** 2 * (1 - pd_), FY4=FY4, FX1=1 - 0.5 * math.exp(-1))

    # 2.24
    k = sp.symbols("k", positive=True)
    ks = sp.solve(sp.integrate(k * (30 - x), (x, 0, 30)) - 1, k)[0]
    assert ks == sp.Rational(1, 450)
    F = sp.integrate(ks * (30 - t), (t, 0, x))
    E = sp.integrate(x * ks * (30 - x), (x, 0, 30))
    assert E == 10
    rec("2.24", k=ks, E=E, F15=float(F.subs(x, 15)))

    # 2.25: F = 1/2 - k cos x trên (0, π]
    k = sp.symbols("k")
    ks = sp.solve(sp.Rational(1, 2) - k * sp.cos(0), k)       # F(0+) = 0
    assert ks == [sp.Rational(1, 2)] and (sp.Rational(1, 2) - ks[0] * sp.cos(pi)) == 1
    f = sp.diff(sp.Rational(1, 2) - ks[0] * sp.cos(x), x)
    E = sp.integrate(x * f, (x, 0, pi))
    assert sp.simplify(E - pi / 2) == 0
    rec("2.25", k=ks[0], p=0.5, E=float(E))

    # 2.26: F = A + B arcsin(x/a)
    A, Bc, a = sp.symbols("A B a", positive=True)
    sol = sp.solve([A - Bc * pi / 2, A + Bc * pi / 2 - 1], [A, Bc], dict=True)[0]
    assert sol[A] == sp.Rational(1, 2) and sol[Bc] == 1 / pi
    f = sp.diff(sol[A] + sol[Bc] * sp.asin(x / a), x)
    assert sp.simplify(f - 1 / (pi * sp.sqrt(a ** 2 - x ** 2))) == 0
    rec("2.26", A=0.5, B=1 / math.pi, f0_a2=1 / (2 * math.pi))

    # 2.27 Cauchy
    A, Bc = sp.symbols("A B")
    sol = sp.solve([A + Bc * (-pi / 2), A + Bc * pi / 2 - 1], [A, Bc], dict=True)[0]
    assert sol[A] == sp.Rational(1, 2) and sol[Bc] == 1 / pi
    pm = float(sp.integrate(1 / (pi * (1 + x ** 2)), (x, -1, 1)))
    assert abs(pm - 0.5) < 1e-12
    rec("2.27", a=0.5, b=1 / math.pi, p=pm, p3=3 * pm ** 2 * (1 - pm))

    # 2.28: F = 1/2 + (1/π) arctan(x/2); P(X>x1)=1/4
    x1 = sp.symbols("x1")
    sol = sp.solve(sp.Eq(sp.Rational(1, 2) + sp.atan(x1 / 2) / pi, sp.Rational(3, 4)), x1)
    assert sol == [2]
    rec("2.28", x1=2, value=2)

    # 2.29: F = 1 - (x0/x)^α, P(X>m)=0.5  → m = x0 2^{1/α}
    x0, al, m = sp.symbols("x0 alpha m", positive=True)
    sol = sp.solve(sp.Eq((x0 / m) ** al, sp.Rational(1, 2)), m)
    assert sp.simplify(sol[0] - x0 * 2 ** (1 / al)) == 0
    rec("2.29", m_x0_1000_a2=1000 * 2 ** 0.5, value=1000 * 2 ** 0.5)

    # 2.30
    dist = stats.expon(scale=1 / 5)
    rec("2.30", p=dist.cdf(1) - dist.cdf(0.4), E=dist.mean())
    # 2.31
    rec("2.31", pX5=math.exp(-5), FY3=math.exp(-(5 - 3) / 2))
    N = 400000; random.seed(5)
    xs = np.random.default_rng(5).exponential(1, N); y = -2 * xs + 5
    assert abs((y < 3).mean() - math.exp(-1)) < 0.003
    # 2.32
    pY0 = 1 - math.exp(-3)
    EY = sum(math.exp(-3 * kk) for kk in range(1, 200))
    xs = np.random.default_rng(6).exponential(1 / 3, N)
    assert abs(np.floor(xs).mean() - EY) < 0.003
    rec("2.32", p0=pY0, E=EY)


# ================================================================== 2.3  phân phối thông dụng
def common():
    # 2.33: nhị thức – kiểm tra các mệnh đề với nhiều (n, p)
    ok = {"A": True, "B": True, "C": True, "D": True}
    for n in (5, 10, 20, 37):
        for p in (0.1, 0.3, 0.45, 0.8):
            b = stats.binom(n, p)
            mode = max(range(n + 1), key=lambda k: b.pmf(k))
            ok["A"] &= abs(b.mean() - n * p * (1 - p)) < 1e-9
            ok["B"] &= abs(b.var() - n * p) < 1e-9
            ok["C"] &= (mode == math.floor(n * p + 1 - p))
            ok["D"] &= abs(b.std() - math.sqrt(n * p * (1 - p))) < 1e-9
    assert ok == {"A": False, "B": False, "C": False, "D": True}, ok
    rec("2.33", choice="D. σ(X) = √(np(1−p))")

    # 2.34: X = số sản phẩm đạt ~ B(500; 0.97)
    b = stats.binom(500, 0.97)
    assert abs(b.mean() - 485) < 1e-9 and abs(b.var() - 14.55) < 1e-9
    rec("2.34", choice="A. X ~ B(500; 0,03)")

    rec("2.35", value=stats.binom(5, 0.2).sf(2))
    mode = max(range(856), key=lambda k: stats.binom(855, 0.02).pmf(k))
    assert mode == 17
    rec("2.36", value=mode)

    rec("2.37", a=stats.binom(10, 0.02).cdf(2), b=1 / 0.02, b_alt=1 / 0.02 - 1)

    # 2.38: Poisson λ=2, 4 xe
    P_ = stats.poisson(2)
    rec("2.38", a_ge4=P_.sf(3), a_eq4=P_.pmf(4), b=P_.sf(4), c=sum(P_.sf(k - 1) for k in range(1, 5)))
    c = sum(min(k, 4) * P_.pmf(k) for k in range(0, 200))
    assert abs(c - R["2.38"]["c"]) < 1e-5

    # 2.39
    a = stats.poisson(3).sf(2)                       # ≥3 khách trong 30 phút tiếp theo
    pl = stats.poisson(12).cdf(5)                    # ít hơn 6 khách trong 2 giờ → không lãi
    pp = 1 - pl
    rec("2.39", a=a, ploss=pl, pprofit=pp, b=6 * pp * pl ** 5)

    # 2.40: Y = X/1000, X~B(1000;0.1)
    rec("2.40", E=0.1, V=0.1 * 0.9 / 1000)
    # 2.41
    Z = stats.norm
    rec("2.41", pgt3=0.5, pgt3784=Z.sf((3.784 - 3) / 0.4), c=0.4 * Z.ppf(0.95), c_table=0.4 * 1.645)
    # 2.42: Rayleigh
    s = sp.symbols("s", positive=True)
    fx = sp.diff(1 - sp.exp(-x ** 2 / (2 * s ** 2)), x)
    mean = sp.integrate(x * fx, (x, 0, sp.oo))
    assert sp.simplify(mean - s * sp.sqrt(sp.pi / 2)) == 0
    rec("2.42", value=math.exp(-math.pi / 4))
    # 2.43
    rec("2.43", mu=15, sigma=5, value=Z.sf((0 - 15) / 5))
    assert abs(Z.sf(1) - 0.1587) < 1e-4 and abs(Z.sf(2) - 0.0228) < 1e-4
    # 2.44
    rec("2.44", E_p02=5, b_p05=comb(10, 6) * 0.5 ** 10, c_p05=comb(9, 5) * 0.5 ** 10)
    # 2.45
    rec("2.45", r1=Z.cdf((80 - 140) / 50), r2=Z.cdf((80 - 200) / 60))
    # 2.46
    p = Z.sf((260 - 250) / 5)
    b = stats.binom(100, p)
    rec("2.46", a=p, b=b.pmf(6), b_poisson=stats.poisson(100 * p).pmf(6))
    # 2.47
    rec("2.47", value=1 / 0.001)
    # 2.48
    a = Z.ppf(0.75)
    rec("2.48", a=80 + 10 * Z.ppf(0.75), z=Z.ppf(0.75), b=stats.binom(50, 0.25).sf(10), b_approx=Z.sf((10.5 - 12.5) / math.sqrt(50 * 0.25 * 0.75)))
    # 2.49, 2.50
    rec("2.49", value=Z.cdf((20.3 - 20) / 0.2) - Z.cdf((19.9 - 20) / 0.2))
    pp = Z.cdf((162 - 160) / 6) - Z.cdf((158 - 160) / 6)
    rec("2.50", p=pp, p4=1 - (1 - pp) ** 4)
    # 2.51
    rec("2.51", V1=4 * 25, V2=25 + 25, sd1=10, sd2=math.sqrt(50))


# ================================================================== bài thêm từ slide
def extras():
    # k2.3: tổng ba xúc xắc
    cnt = {}
    for t_ in itertools.product(range(1, 7), repeat=3): cnt[sum(t_)] = cnt.get(sum(t_), 0) + 1
    rec("k2.3", lo=min(cnt), hi=max(cnt), p25=Fr(cnt.get(25, 0), 216), p3=Fr(cnt[3], 216), p5=Fr(cnt[5], 216))
    # k2.6: p=1-0.65, Y=5Z+2
    p = 1 - (Fr(2, 10) + Fr(3, 10) + Fr(15, 100))
    rec("k2.6", p=p, pge2=Fr(3, 10) + p + Fr(15, 100), F_Y12=Fcdf({7: Fr(2, 10), 12: Fr(3, 10), 17: p, 22: Fr(15, 100)}, 12.5))
    # k2.7: 15 loại I, 10 loại II lấy 3
    d = hyper(25, 15, 3)
    rdist("k2.7", d, F_at=(1, 2, 3, 4))
    # k2.8: F = 1 − e^{−0.15(x−k)}, x>200 → k = 200
    rec("k2.8", k=200, value=1 - math.exp(-0.15 * 20))
    # k2.9: F = 1/2 + k arcsin(x/2)
    pm = 2 * (1 / math.pi) * math.asin(0.5)
    rec("k2.9", k=1 / math.pi, a=pm, b=1 - (1 - pm) ** 5)
    # k2.10: A sin 5x trên (0, π/5)
    A = sp.symbols("A", positive=True)
    sol = sp.solve(sp.integrate(A * sp.sin(5 * x), (x, 0, sp.pi / 5)) - 1, A)[0]
    assert sol == sp.Rational(5, 2)
    rec("k2.10", A=sol, value=sol)
    # k2.11: k y²(16−y) trên [0,16]
    kk = sp.symbols("k", positive=True)
    ks = sp.solve(sp.integrate(kk * x ** 2 * (16 - x), (x, 0, 16)) - 1, kk)[0]
    assert ks == sp.Rational(12, 16 ** 4)
    rec("k2.11", k=ks, value=float(sp.integrate(ks * x ** 2 * (16 - x), (x, 0, 8))))
    # k2.12: f=200/x³, x≥10; P(X< 10+t) ≤ 0.1
    assert sp.integrate(200 / x ** 3, (x, 10, sp.oo)) == 1
    xm = math.sqrt(1000); extra_months = (xm - 10) * 12
    rec("k2.12", xmax=xm, extra_years=xm - 10, months=extra_months, value=extra_months)
    # k2.13: f=kx² trên [0,3], Y=5X+3
    kk = sp.symbols("k", positive=True)
    ks = sp.solve(sp.integrate(kk * x ** 2, (x, 0, 3)) - 1, kk)[0]
    assert ks == sp.Rational(1, 9)
    y = sp.symbols("y")
    fy = sp.simplify(ks * ((y - 3) / 5) ** 2 / 5)
    assert sp.simplify(fy - (y - 3) ** 2 / 1125) == 0
    assert sp.integrate(fy, (y, 3, 18)) == 1
    rec("k2.13", k=ks, fy_at_10=float(fy.subs(y, 10)))
    # k2.14
    k_ = 1 - (Fr(41, 100) + Fr(37, 100) + Fr(5, 100) + Fr(1, 100))
    d = {0: Fr(41, 100), 1: Fr(37, 100), 2: k_, 3: Fr(5, 100), 4: Fr(1, 100)}
    e, v = mk(d)
    rec("k2.14", k=k_, E=e, V=v, sd=math.sqrt(v))
    # k2.15: chi phí 1200X − 50X²
    d = {0: Fr(1, 10), 1: Fr(3, 10), 2: Fr(4, 10), 3: Fr(2, 10)}
    rec("k2.15", value=sum(p * (1200 * k - 50 * k * k) for k, p in d.items()))
    # k2.16: f = 32/(x+4)^3, x>4 KHÔNG chuẩn hóa; nếu x>0 thì E=4
    tot4 = sp.integrate(32 / (x + 4) ** 3, (x, 4, sp.oo)); tot0 = sp.integrate(32 / (x + 4) ** 3, (x, 0, sp.oo))
    E0 = sp.integrate(x * 32 / (x + 4) ** 3, (x, 0, sp.oo))
    assert tot4 == sp.Rational(1, 4) and tot0 == 1 and E0 == 4
    rec("k2.16", total_x_gt4=tot4, total_x_gt0=tot0, E_x_gt0=E0)
    # k2.17: f = A + B x² trên [0,1], E=1/4 → A=2, B=−3 (không là mật độ), E=3/4 → A=0, B=3
    A, Bc = sp.symbols("A B")
    sol = sp.solve([sp.integrate(A + Bc * x ** 2, (x, 0, 1)) - 1, sp.integrate(x * (A + Bc * x ** 2), (x, 0, 1)) - sp.Rational(1, 4)], [A, Bc], dict=True)[0]
    assert sol[A] == 2 and sol[Bc] == -3
    f1 = 2 - 3 * x ** 2
    assert f1.subs(x, 1) == -1
    sol34 = sp.solve([sp.integrate(A + Bc * x ** 2, (x, 0, 1)) - 1, sp.integrate(x * (A + Bc * x ** 2), (x, 0, 1)) - sp.Rational(3, 4)], [A, Bc], dict=True)[0]
    assert sol34[A] == 0 and sol34[Bc] == 3
    rec("k2.17", A=2, B=-3, f_at_1=-1, A34=0, B34=3)
    # k2.20: 1 − 0.7^n ≥ 0.95
    n = next(n for n in range(1, 50) if 1 - 0.7 ** n >= 0.95)
    rec("k2.20", value=n)
    # k2.21: 300 khách/giờ = 5/phút
    rec("k2.21", a=stats.poisson(5).pmf(2), b=stats.poisson(15).pmf(5), c=(1 - math.exp(-5)) ** 3)
    # k2.22: 20 cuộc/giờ; 5 phút tiếp theo λ=20/12
    rec("k2.22", value=1 - math.exp(-20 / 12))
    # k2.23: 3000 bóng p=0.0003; k2.24: ba loại bóng
    rec("k2.23", value=1 - math.exp(-0.9), exact=1 - (1 - 0.0003) ** 3000)
    ex = 1 - (1 - 0.0005) ** 1000 * (1 - 0.0003) ** 3000 * (1 - 0.0001) ** 6000
    rec("k2.24", value=1 - math.exp(-2), exact=ex)
    # k2.25
    rec("k2.25", value=comb(10, 8) * 0.6 ** 8 * 0.4 ** 2)
    # k2.26: chuyến 7:00, 7:30, 8:00; chờ >15 phút
    rec("k2.26", value=0.5)
    # k2.27: N(15; 0.2²)
    p = stats.norm.cdf(2) - stats.norm.cdf(-2)
    mode = max(range(101), key=lambda k: stats.binom(100, p).pmf(k))
    rec("k2.27", a=p, b=stats.norm.sf(2), mod=mode)
    # k2.28, k2.29
    b = stats.binom(1000, 0.03)
    rec("k2.28", value=b.cdf(16), exact=b.cdf(16), approx=stats.norm.cdf((16.5 - 30) / math.sqrt(29.1)))
    b = stats.binom(1000, 0.97)
    rec("k2.29", value=b.sf(950), exact=b.sf(950), approx=stats.norm.cdf((970 - 950.5) / math.sqrt(29.1)))
    # k2.30
    rec("k2.30", a=1 / 0.0005, b=math.exp(-0.5), c=math.exp(-0.25))


discrete(); cont(); common(); extras()
print(len(R), "kết quả")
print(save_results(2, R))
