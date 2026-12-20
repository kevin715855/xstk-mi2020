"""Kiểm chứng độc lập đáp án Chương 3 (biến ngẫu nhiên nhiều chiều) bằng SymPy + SciPy.

Chạy:  python verify/ch3.py   ->  ghi verify/results/ch3.json
Quy tắc: tính chính xác bằng phân số/SymPy, rồi đối chiếu bằng tích phân số (SciPy) hoặc mô phỏng.
Bảng đồng thời dựng lại từ ảnh trang PDF (bản trích chữ bị vỡ bảng).
"""
import math
import sys
from fractions import Fraction as Fr

import sympy as sp
from scipy import integrate, stats

from common import save_results

R = {}


def rec(ex_id, **kw):
    assert ex_id not in R, f"trùng {ex_id}"
    R[ex_id] = {k: (round(float(v), 4) if not isinstance(v, (str, int)) or isinstance(v, bool) else v) for k, v in kw.items()}


def close(a, b, tol=1e-6):
    assert abs(float(a) - float(b)) <= tol, f"{float(a)} != {float(b)}"


# ------------------------------------------------------------------ công cụ cho bảng rời rạc
def table(rows):
    """rows: {x: {y: p}} với p là Fraction. Trả về dict {(x,y): p}."""
    P = {(x, y): p for x, r in rows.items() for y, p in r.items()}
    assert sum(P.values()) == 1, f"tổng {sum(P.values())}"
    return P


def margins(P):
    px, py = {}, {}
    for (x, y), p in P.items():
        px[x] = px.get(x, 0) + p
        py[y] = py.get(y, 0) + p
    return px, py


def moments(P):
    px, py = margins(P)
    ex = sum(x * p for x, p in px.items()); ey = sum(y * p for y, p in py.items())
    vx = sum(x * x * p for x, p in px.items()) - ex ** 2; vy = sum(y * y * p for y, p in py.items()) - ey ** 2
    exy = sum(x * y * p for (x, y), p in P.items())
    cov = exy - ex * ey
    rho = float(cov) / math.sqrt(float(vx) * float(vy)) if vx and vy else 0.0
    indep = all(P.get((x, y), 0) == px[x] * py[y] for x in px for y in py)
    return dict(px=px, py=py, ex=ex, ey=ey, vx=vx, vy=vy, exy=exy, cov=cov, rho=rho, indep=indep)


def D(s):
    return Fr(s)


# ------------------------------------------------------------------ 3.1 .. 3.7 (rời rạc)
def discrete():
    P = table({1: {1: D('0.12'), 2: D('0.15'), 3: D('0.03')}, 2: {1: D('0.28'), 2: D('0.35'), 3: D('0.07')}})
    m = moments(P)
    assert m['indep']
    pz = {}
    for (x, y), p in P.items():
        pz[x * y] = pz.get(x * y, 0) + p
    ez = sum(z * p for z, p in pz.items())
    close(ez, m['ex'] * m['ey'])
    rec("3.1", indep=1, pX1=m['px'][1], pX2=m['px'][2], pY1=m['py'][1], pY2=m['py'][2], pY3=m['py'][3], pZ1=pz[1], pZ2=pz[2], pZ3=pz[3], pZ4=pz[4], pZ6=pz[6], EZ=ez, EX=m['ex'], EY=m['ey'])

    P = table({-1: {-1: Fr(4, 15), 0: Fr(1, 15), 1: Fr(4, 15)}, 0: {-1: Fr(1, 15), 0: Fr(2, 15), 1: Fr(1, 15)}, 1: {-1: Fr(0), 0: Fr(2, 15), 1: Fr(0)}})
    m = moments(P)
    assert not m['indep'] and m['cov'] == 0 and m['ex'] == Fr(-7, 15) and m['ey'] == 0
    rec("3.2", EX=m['ex'], EY=m['ey'], cov=m['cov'], indep=0, pXm1=m['px'][-1], pX0=m['px'][0], pX1=m['px'][1], pYm1=m['py'][-1], pY0=m['py'][0], pY1=m['py'][1])

    P = table({1: {1: D('0.17'), 2: D('0.13'), 3: D('0.25')}, 2: {1: D('0.10'), 2: D('0.30'), 3: D('0.05')}})
    m = moments(P)
    rec("3.3", pX1=m['px'][1], pX2=m['px'][2], pY1=m['py'][1], pY2=m['py'][2], pY3=m['py'][3], EX=m['ex'], EY=m['ey'], VX=m['vx'], VY=m['vy'], cov=m['cov'], rho=m['rho'], indep=int(m['indep']))
    assert not m['indep']

    rows = {6: [D('0.05'), D('0.06'), D('0.08'), D('0.11')], 7: [D('0.06'), D('0.15'), D('0.04'), D('0.08')], 8: [D('0.07'), D('0.09'), D('0.10'), D('0.11')]}
    ys = [30, 50, 80, 100]
    P = table({x: dict(zip(ys, r)) for x, r in rows.items()})
    m = moments(P)
    # (b) đề ghi "khi giá thành bằng 8" nhưng Y chỉ nhận 30, 50, 80, 100 -> giả định 80
    py80 = m['py'][80]
    ex_given = sum(x * P[(x, 80)] for x in (6, 7, 8)) / py80
    rec("3.4", EY=m['ey'], VY=m['vy'], sdY=math.sqrt(float(m['vy'])), EX_given80=ex_given, indep=int(m['indep']), cov=m['cov'], rho=m['rho'], EX=m['ex'])

    # 3.5: Poisson độc lập lambda = 1, 2, 3
    lam = [1, 2, 3]
    e = math.exp
    p_all0 = e(-6)
    pa = 1 - p_all0
    pb = (2 * e(-1)) * (3 * e(-2)) * (4 * e(-3)) - p_all0
    pc = math.prod(1 - e(-l) for l in lam)
    ge2 = [1 - (1 + l) * e(-l) for l in lam]
    pd = pc - math.prod(ge2)
    # kiểm tra bằng mô phỏng chính xác theo phân phối
    def pmf(l, k): return stats.poisson.pmf(k, l)
    mx1 = sum(pmf(1, a) * pmf(2, b) * pmf(3, c) for a in range(40) for b in range(40) for c in range(40) if max(a, b, c) == 1)
    mn1 = sum(pmf(1, a) * pmf(2, b) * pmf(3, c) for a in range(40) for b in range(40) for c in range(40) if min(a, b, c) == 1)
    close(mx1, pb, 1e-9); close(mn1, pd, 1e-9)
    rec("3.5", a=pa, b=pb, c=pc, d=pd)

    X = dict(zip(range(6), [D('0.15'), D('0.3'), D('0.25'), D('0.2'), D('0.08'), D('0.02')]))
    Y = dict(zip(range(6), [D('0.3'), D('0.2'), D('0.2'), D('0.15'), D('0.1'), D('0.05')]))
    ex_ = sum(k * p for k, p in X.items()); ey_ = sum(k * p for k, p in Y.items())
    vx_ = sum(k * k * p for k, p in X.items()) - ex_ ** 2; vy_ = sum(k * k * p for k, p in Y.items()) - ey_ ** 2
    S = {}
    for a, pa_ in X.items():
        for b, pb_ in Y.items():
            S[a + b] = S.get(a + b, 0) + pa_ * pb_
    rec("3.6", EX=ex_, EY=ey_, VX=vx_, VY=vy_, p_le2=S[0] + S[1] + S[2], **{f"pS{k}": S.get(k, 0) for k in range(11)})

    from math import comb
    p37 = {(x, y): Fr(comb(5, x) * comb(4, y) * comb(3, 3 - x - y), comb(12, 3)) for x in range(4) for y in range(4) if x + y <= 3}
    assert sum(p37.values()) == 1
    rec("3.7", **{f"p{a}{b}": v for (a, b), v in p37.items()})


# ------------------------------------------------------------------ 3.8 .. 3.18 (liên tục)
x, y = sp.symbols('x y', real=True)


def continuous():
    # 3.8
    k = sp.symbols('k', positive=True)
    ksol = sp.solve(sp.Eq(sp.integrate(sp.integrate(k * x, (y, 0, x)), (x, 0, 1)), 1), k)[0]
    assert ksol == 3
    rec("3.8", k=ksol, indep=0)

    # 3.9
    f = sp.Rational(6, 7) * (x ** 2 + x * y / 2)
    assert sp.integrate(sp.integrate(f, (y, 0, 2)), (x, 0, 1)) == 1
    u, v = sp.symbols('u v')
    Fxy = sp.integrate(sp.integrate(f.subs({x: u, y: v}), (v, 0, y)), (u, 0, x))
    FY = Fxy.subs(x, 1); FX = Fxy.subs(y, 2)
    num = integrate.dblquad(lambda yy, xx: float(f.subs({x: xx, y: yy})), 0, 0.5, 0, 1)[0]
    close(Fxy.subs({x: 0.5, y: 1}), num, 1e-7)
    rec("3.9", k=sp.Rational(6, 7), F_half_1=Fxy.subs({x: sp.Rational(1, 2), y: 1}), F_1_1=FY.subs(y, 1), F_half_3=FX.subs(x, sp.Rational(1, 2)), F_1_2=1)

    # 3.10: elip x²/9 + y²/4 < 1, f = 1/(6π)
    fx = lambda xx: 4 * math.sqrt(1 - xx ** 2 / 9) / (6 * math.pi)
    fy = lambda yy: 6 * math.sqrt(1 - yy ** 2 / 4) / (6 * math.pi)
    close(integrate.quad(fx, -3, 3)[0], 1, 1e-9); close(integrate.quad(fy, -2, 2)[0], 1, 1e-9)
    # hình chữ nhật giả định O(0,0), A(0,1), B(2,1), D(2,0) = [0,2]x[0,1]: nằm trọn trong elip
    assert 4 / 9 + 1 / 4 < 1
    p_rect = integrate.dblquad(lambda yy, xx: 1 / (6 * math.pi), 0, 2, 0, 1)[0]
    rec("3.10", fX0=fx(0), fX1=fx(1), fY0=fy(0), fY1=fy(1), p_rect=p_rect)

    # 3.11
    kk = sp.Rational(5, 2)
    assert sp.integrate(sp.integrate(kk * x ** 2, (y, 0, x ** 2)), (x, -1, 1)) == 1
    fX = kk * x ** 4
    fY = sp.Rational(5, 3) * (1 - y ** sp.Rational(3, 2))
    assert sp.simplify(sp.integrate(fY, (y, 0, 1)) - 1) == 0
    pc = sp.integrate(fY, (y, 0, sp.Rational(1, 4)))
    num = integrate.dblquad(lambda yy, xx: 2.5 * xx ** 2, -1, 1, 0, lambda xx: min(xx ** 2, 0.25))[0]
    close(pc, num, 1e-9)
    rec("3.11", k=kk, fX_half=fX.subs(x, sp.Rational(1, 2)), fY_quarter=fY.subs(y, sp.Rational(1, 4)), p_le_quarter=pc)

    # 3.12
    fy12 = -sp.log(y)
    f1 = (1 / x) / fy12; f2 = 1 / x
    close(integrate.quad(lambda t: -math.log(t), 0, 1)[0], 1, 1e-9)
    rec("3.12", fX_any=1, fY_half=fy12.subs(y, sp.Rational(1, 2)), f1_08_05=f1.subs({x: sp.Rational(4, 5), y: sp.Rational(1, 2)}), f2_03_08=f2.subs(x, sp.Rational(4, 5)))

    # 3.13 (λ = 1): mạng song song = max, nối tiếp = min
    t = sp.symbols('t', positive=True)
    Fs = 1 - sp.exp(-2 * t); Fp = (1 - sp.exp(-t)) ** 2
    def mom(F):
        f_ = sp.diff(F, t)
        e1 = sp.integrate(t * f_, (t, 0, sp.oo)); e2 = sp.integrate(t ** 2 * f_, (t, 0, sp.oo))
        return e1, sp.simplify(e2 - e1 ** 2)
    es, vs = mom(Fs); ep, vp = mom(Fp)
    assert (es, vs, ep, vp) == (sp.Rational(1, 2), sp.Rational(1, 4), sp.Rational(3, 2), sp.Rational(5, 4))
    rec("3.13", Fs1=Fs.subs(t, 1), Fp1=Fp.subs(t, 1), Es=es, Vs=vs, Ep=ep, Vp=vp)

    # 3.14: X, Y độc lập U[0,2]
    def Fz(z): return integrate.dblquad(lambda yy, xx: 0.25, 0, 2, 0, lambda xx: min(2, max(0, z - xx)))[0]
    def FtT(tt): return integrate.dblquad(lambda yy, xx: 0.25, 0, 2, 0, lambda xx: min(2, tt / xx if xx > 0 else 2))[0]
    # F_U(u) = P(X - Y < u) = P(Y > X - u)
    def Fu(uu): return integrate.dblquad(lambda yy, xx: 0.25, 0, 2, lambda xx: min(2, max(0, xx - uu)), 2)[0]
    close(Fz(1), 1 / 8, 1e-7); close(Fz(3), 7 / 8, 1e-7)
    close(FtT(1), (1 + math.log(4)) / 4, 1e-6); close(FtT(2), 0.5 * (1 + math.log(2)), 1e-6)
    close(Fu(-1), 1 / 8, 1e-7); close(Fu(1), 7 / 8, 1e-7)
    p_diff = integrate.dblquad(lambda yy, xx: 0.25, 0, 2, lambda xx: max(0, xx - 1), lambda xx: min(2, xx + 1))[0]
    close(p_diff, 0.75, 1e-7)
    rec("3.14", Fz1=1 / 8, Fz3=7 / 8, Ft1=(1 + math.log(4)) / 4, Ft2=0.5 * (1 + math.log(2)), Fu_m1=1 / 8, Fu_1=7 / 8, p_diff=0.75)

    # 3.15: đến trong 7h–8h, chờ tối đa 10 phút = 1/6 giờ
    p_meet = integrate.dblquad(lambda yy, xx: 1.0, 0, 1, lambda xx: max(0, xx - 1 / 6), lambda xx: min(1, xx + 1 / 6))[0]
    close(p_meet, 11 / 36, 1e-9)
    rec("3.15", F_half_half=0.25, p_meet=p_meet)

    # 3.16
    s = math.sqrt(1.04)
    a = float(stats.norm.cdf((5.5 - 8) / s))
    b1 = float(stats.norm.cdf((0 - 2) / s))
    b2 = float(stats.norm.sf((0 + 1) / math.sqrt(1.16)))
    c_log = math.log10(float(stats.norm.cdf((1 - 5) / 1)) * float(stats.norm.cdf((1 - 3) / 0.2)))
    rec("3.16", a=a, b1=b1, b2=b2, c_log10=c_log)

    # 3.17
    f17 = sp.Rational(2, 5) * (2 * x + 3 * y)
    assert sp.integrate(sp.integrate(f17, (x, 0, 1)), (y, 0, 1)) == 1
    fX17 = sp.integrate(f17, (y, 0, 1)); fY17 = sp.integrate(f17, (x, 0, 1))
    pa17 = sp.integrate(fX17, (x, sp.Rational(4, 5), 1))
    pb17 = sp.integrate(f17.subs(y, sp.Rational(3, 10)), (x, sp.Rational(4, 5), 1)) / fY17.subs(y, sp.Rational(3, 10))
    pc17 = sp.integrate(f17.subs(x, sp.Rational(3, 10)), (y, sp.Rational(4, 5), 1)) / fX17.subs(x, sp.Rational(3, 10))
    num = integrate.dblquad(lambda yy, xx: 0.4 * (2 * xx + 3 * yy), 0.8, 1, 0, 1)[0]
    close(pa17, num, 1e-9)
    rec("3.17", a=pa17, b=pb17, c=pc17)

    # 3.18: tam giác vuông (0,0), (200,0), (200,100): 0 < y < x/2, 0 < x < 200
    area = 200 * 100 / 2
    c = 1 / area
    fX18 = lambda xx: c * xx / 2
    fY18 = lambda yy: c * (200 - 2 * yy)
    close(integrate.quad(fX18, 0, 200)[0], 1, 1e-9); close(integrate.quad(fY18, 0, 100)[0], 1, 1e-9)
    p18 = (0.25 - 0.1) / 0.25   # f(y|x=0.5) = 2/x = 4 trên (0; 0,25)
    rec("3.18", c=c, fX_100=fX18(100), fY_50=fY18(50), f_cond_x05=2 / 0.5, p_cond=p18)


# ------------------------------------------------------------------ bài khái niệm từ slide 3.3, 3.4
def slide():
    rec("k3.1", value=1 - 1 / 16)       # Chebyshev: P(-4 < X < 20) >= 1 - 1/k^2, k = 4
    rec("k3.2", value=1 / 4)             # P(|X-8| >= 6) <= 1/k^2, k = 2
    rec("k3.3", value=1 / (4 * 100 * 0.1 ** 2))  # Bernoulli: P(|K-p| >= 0.1) <= 1/(4 n eps^2)
    f = sp.Rational(1, 16) * x * y
    assert sp.integrate(sp.integrate(f, (y, 0, 4)), (x, 0, 2)) == 1
    ex_ = sp.integrate(sp.integrate(x * f, (y, 0, 4)), (x, 0, 2)); ey_ = sp.integrate(sp.integrate(y * f, (y, 0, 4)), (x, 0, 2))
    exy = sp.integrate(sp.integrate(x * y * f, (y, 0, 4)), (x, 0, 2))
    assert ex_ == sp.Rational(4, 3) and ey_ == sp.Rational(8, 3) and exy - ex_ * ey_ == 0
    rec("k3.4", value=float(exy - ex_ * ey_))
    rec("k3.5", value=math.ceil(round(1 / (4 * 0.05 * 0.01 ** 2), 9)))  # Bernoulli: 1 - 1/(4 n eps^2) >= 0.95


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    discrete()
    continuous()
    slide()
    path = save_results(3, R)
    print(f"đã ghi {len(R)} bài vào {path}")
    for k, v in R.items():
        print(k, v)


if __name__ == "__main__":
    main()
