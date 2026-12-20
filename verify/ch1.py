"""Kiểm chứng độc lập đáp án Chương 1 (sự kiện, đếm, xác suất, Bayes) bằng phân số chính xác + liệt kê/mô phỏng.

Chạy:  python verify/ch1.py   ->  ghi verify/results/ch1.json
Quy tắc: mỗi đáp án tính bằng công thức (Fraction), rồi đối chiếu bằng liệt kê toàn bộ hoặc mô phỏng Monte Carlo.
Dấu gạch ngang (bù) bị mất khi trích chữ từ PDF; các biểu thức ở 1.2, 1.4, 1.5, 1.24–1.26 đọc lại từ ảnh trang.
"""
import itertools
import math
import random
from fractions import Fraction as Fr
from math import comb, factorial, perm

from common import save_results

R = {}


def B(n, k, p):
    return comb(n, k) * p ** k * (1 - p) ** (n - k)


def sig(v, n=6):
    return float(f"{float(v):.{n}g}")


def rec(ex_id, **kw):
    assert ex_id not in R, f"trùng {ex_id}"
    R[ex_id] = {k: (v if isinstance(v, (str, int)) and not isinstance(v, bool) else sig(v)) for k, v in kw.items()}


def close(a, b, tol=1e-9):
    assert abs(float(a) - float(b)) <= tol, f"{float(a)} != {float(b)}"


# ---------------------------------------------------------------- đại số sự kiện (bảng chân trị)
def truth(f, n):
    return [f(*v) for v in itertools.product([0, 1], repeat=n)]


def subset(f, g, n):
    """f ⊂ g khi mọi bộ giá trị làm f đúng đều làm g đúng."""
    return all((not a) or b for a, b in zip(truth(f, n), truth(g, n)))


def equal(f, g, n):
    return truth(f, n) == truth(g, n)


def Z(x):  # phần bù
    return 1 - x


def OR(*xs):
    return int(any(xs))


def AND(*xs):
    return int(all(xs))


def events():
    # 1.1: hộp 6 xanh 2 đỏ, lấy 3
    pA = Fr(comb(6, 3), comb(8, 3)); pB = Fr(comb(2, 3), comb(8, 3)); pC = Fr(1)
    assert pB == 0
    rec("1.1", pA=pA, pB=pB, pC=pC)

    # 1.2: A,B,C = sinh viên A,B,C thi qua. A2 = đúng hai người qua.
    n = 3
    A2 = lambda a, b, c: int(a + b + c == 2)
    ev_a = lambda a, b, c: AND(A2(a, b, c), Z(b))                  # A2 · B̄
    opts_a = {
        "A": lambda a, b, c: Z(b),                                   # B không qua
        "B": lambda a, b, c: AND(Z(a), b, Z(c)),                     # chỉ B qua
        "C": lambda a, b, c: int(a + b + c == 2),                    # có hai người qua
        "D": lambda a, b, c: AND(a, Z(b), c),                        # chỉ B không qua
    }
    good = [k for k, g in opts_a.items() if equal(ev_a, g, n)]
    assert good == ["D"], good
    rec("1.2a", choice="D. Chỉ có sinh viên B thi không qua môn")
    H = lambda a, b, c: int(a + b + c == 2)                          # đúng một người KHÔNG qua = đúng hai người qua
    opts_b = {
        "A": (lambda a, b, c: AND(a, b, Z(c)), "eq"),                # A B C̄ = H
        "B": (lambda a, b, c: Z(c), "eq"),                           # C̄ = H
        "C": (lambda a, b, c: AND(Z(a), b, c), "sub"),               # Ā B C ⊂ H
        "D": (lambda a, b, c: AND(Z(b), c), "sub"),                  # B̄ C ⊂ H
    }
    good = [k for k, (g, t) in opts_b.items() if (equal(g, H, n) if t == "eq" else subset(g, H, n))]
    assert good == ["C"], good
    rec("1.2b", choice="C. Ā·B·C ⊂ H")

    # 1.3: ba sinh viên, A_i = đạt loại A
    f = {
        "a": lambda a1, a2, a3: Z(a1),
        "b": lambda a1, a2, a3: AND(a1, a2, a3),
        "c": lambda a1, a2, a3: OR(a1, a2, a3),
        "d": lambda a1, a2, a3: OR(AND(a1, Z(a2), Z(a3)), AND(Z(a1), a2, Z(a3)), AND(Z(a1), Z(a2), a3)),
    }
    cnt = {k: sum(truth(g, 3)) for k, g in f.items()}
    assert cnt == {"a": 4, "b": 1, "c": 7, "d": 3}
    assert equal(f["c"], lambda a1, a2, a3: Z(AND(Z(a1), Z(a2), Z(a3))), 3)
    rec("1.3", n_a=cnt["a"], n_b=cnt["b"], n_c=cnt["c"], n_d=cnt["d"])

    # 1.4: biểu thức nào SAI (đọc từ ảnh). A·\overline{B+C} ; \overline{ABC} ; (A+B)(Ā+B̄) ; \overline{A+B+C} ; A(B+C)
    n = 3
    e14 = {
        "A": equal(lambda a, b, c: AND(a, Z(OR(b, c))),
                   lambda a, b, c: OR(AND(a, Z(b)), AND(a, Z(c))), 3),   # vế phải: AB̄ + AC̄ − AB̄C̄ = AB̄ ∪ AC̄
        "B": equal(lambda a, b, c: Z(AND(a, b, c)), lambda a, b, c: OR(Z(a), Z(b), Z(c)), 3),
        "C": equal(lambda a, b, c: AND(OR(a, b), OR(Z(a), Z(b))), lambda a, b, c: OR(AND(a, Z(b)), AND(Z(a), b)), 3),
        "D": equal(lambda a, b, c: Z(OR(a, b, c)), lambda a, b, c: AND(Z(a), Z(b), Z(c)), 3),
        "E": equal(lambda a, b, c: AND(a, OR(b, c)),
                   lambda a, b, c: OR(AND(a, b, Z(c)), AND(a, Z(b), c), AND(Z(a), b, c)), 3),
    }
    assert e14 == {"A": False, "B": True, "C": True, "D": True, "E": False}, e14
    rec("1.4", **{k: int(v) for k, v in e14.items()})
    # kiểm tra lại: nếu đề in là \overline{BC} thì A đúng; nếu ba số hạng cuối của E là ABC thì E đúng
    assert equal(lambda a, b, c: AND(a, Z(AND(b, c))), lambda a, b, c: OR(AND(a, Z(b)), AND(a, Z(c))), 3)
    assert equal(lambda a, b, c: AND(a, OR(b, c)), lambda a, b, c: OR(AND(a, b, Z(c)), AND(a, Z(b), c), AND(a, b, c)), 3)

    # 1.5: biểu thức nào SAI
    e15 = {
        "A": subset(lambda a, b, c: AND(OR(a, Z(b)), OR(Z(a), b)), lambda a, b, c: OR(a, b), 3),
        "B": subset(lambda a, b, c: AND(a, Z(b), c), lambda a, b, c: AND(OR(a, b), c), 3),
        "C": subset(lambda a, b, c: AND(a, b, Z(c)), lambda a, b, c: OR(AND(a, b), Z(c)), 3),
        "D": subset(lambda a, b, c: AND(a, OR(b, c)), lambda a, b, c: a, 3),
        "E": subset(lambda a, b, c: OR(a, AND(Z(b), Z(c))), lambda a, b, c: OR(a, Z(b), Z(c)), 3),
        "F": subset(lambda a, b, c: OR(AND(Z(a), b), AND(Z(b), c)), lambda a, b, c: b, 3),
    }
    assert e15 == {"A": False, "B": True, "C": True, "D": True, "E": True, "F": False}, e15
    rec("1.5", **{k: int(v) for k, v in e15.items()})


# ---------------------------------------------------------------- đếm
def counting():
    rec("1.6a", value=10 ** 5)
    rec("1.6b", value=perm(10, 5))
    assert perm(10, 5) == sum(1 for t in itertools.product(range(10), repeat=5) if len(set(t)) == 5)

    # 1.7: Trang(1) và Vân(2) không ngồi cạnh nhau, 6 người quanh bàn tròn
    people = range(6)
    def adjacent(order):
        pos = {p: i for i, p in enumerate(order)}
        d = abs(pos[1] - pos[2])
        return d in (1, 5)
    cnt_b = sum(1 for o in itertools.permutations(people) if not adjacent(o))           # ghế phân biệt
    seen = set(); cnt_a = 0
    for o in itertools.permutations(people):
        k = o.index(0); canon = o[k:] + o[:k]                                           # xoay: đặt người 0 đầu tiên
        if canon in seen: continue
        seen.add(canon)
        if not adjacent(o): cnt_a += 1
    assert (cnt_a, cnt_b) == (72, 432)
    rec("1.7a", value=cnt_a); rec("1.7b", value=cnt_b)

    # 1.8: 4 cây từ 52
    deck = [(r, s) for r in range(13) for s in range(4)]
    tot = 0; ace4 = 0; ace1 = 0; ace0 = 0; suits = 0
    for h in itertools.combinations(deck, 4):
        k = sum(1 for r, s in h if r == 0)
        tot += 1; ace4 += (k == 4); ace1 += (k == 1); ace0 += (k == 0); suits += (len({s for r, s in h}) == 4)
    assert tot == comb(52, 4)
    rec("1.8", a=ace4, b=ace1, c=tot - ace0, d=suits)
    assert (ace4, ace1, tot - ace0, suits) == (1, 4 * comb(48, 3), comb(52, 4) - comb(48, 4), 13 ** 4)

    rec("1.9", a=comb(20, 4) * comb(16, 4), b=comb(20, 4) ** 2)
    # 1.10: số nghiệm nguyên dương / không âm của x+y+z=100
    pos = sum(1 for x in range(1, 100) for y in range(1, 100) if 100 - x - y >= 1)
    non = sum(1 for x in range(0, 101) for y in range(0, 101) if 100 - x - y >= 0)
    assert (pos, non) == (comb(99, 2), comb(102, 2))
    rec("1.10", a=pos, b=non)

    # 1.11: hai xúc xắc
    W = [(x, y) for x in range(1, 7) for y in range(1, 7)]
    A = {w for w in W if sum(w) > 8}; B = {w for w in W if 2 in w}; C = {w for w in W if w[0] > 4}
    rec("1.11", nA=len(A), nB=len(B), nC=len(C), nAuB=len(A | B), nAuC=len(A | C), nBuC=len(B | C), nAuBuC=len(A | B | C),
        nAB=len(A & B), nAC=len(A & C), nBC=len(B & C), nABC=len(A & B & C))


# ---------------------------------------------------------------- xác suất cổ điển / hình học
def classical():
    # 1.12
    tot = 120 + 170 + 260 + 420 + 400 + 230
    assert tot == 1600
    rec("1.12", a=Fr(260 + 420, tot), b=Fr(400, tot), c=Fr(170 + 420, tot))   # (c) nữ dưới 30 + nữ 30–40

    # 1.13: 14 loại I, 8 loại II, 2 loại III, chọn 4
    T = comb(24, 4)
    a = Fr(comb(14, 3) * comb(8, 1), T)
    b = Fr(comb(14, 3) * comb(10, 1) + comb(14, 4), T)
    c = 1 - Fr(comb(22, 4), T)
    rec("1.13", a=a, b=b, c=c)
    # kiểm tra bằng liệt kê
    items = ["I"] * 14 + ["II"] * 8 + ["III"] * 2
    ca = cb = cc = 0
    for h in itertools.combinations(range(24), 4):
        t = [items[i] for i in h]
        ca += (t.count("I") == 3 and t.count("II") == 1); cb += (t.count("I") >= 3); cc += (t.count("III") >= 1)
    assert (Fr(ca, T), Fr(cb, T), Fr(cc, T)) == (a, b, c)

    # 1.14: 30 thẻ, chọn 10
    T = comb(30, 10)
    a = Fr(comb(15, 10), T)
    b = Fr(comb(10, 5) * comb(20, 5), T)
    c = Fr(comb(15, 5) * comb(3, 1) * comb(12, 4), T)
    rec("1.14", a=a, b=b, c=c)
    random.seed(1); N = 300000; cb = cc = 0
    for _ in range(N):
        h = random.sample(range(1, 31), 10)
        cb += (sum(1 for x in h if x % 3 == 0) == 5)
        odd = sum(1 for x in h if x % 2); ev10 = sum(1 for x in h if x % 10 == 0)
        cc += (odd == 5 and ev10 == 1)
    assert abs(cb / N - float(b)) < 0.004 and abs(cc / N - float(c)) < 0.004

    # 1.15: 6 hành khách, 4 toa
    assigns = list(itertools.product(range(4), repeat=6))
    cA = sum(1 for t in assigns if t.count(0) == 3 and t.count(1) == 2 and t.count(2) == 1)
    cB = sum(1 for t in assigns if sorted(t.count(k) for k in range(4)) == [0, 1, 2, 3])
    cC = sum(1 for t in assigns if all(t.count(k) >= 1 for k in range(4)))
    rec("1.15", a=Fr(cA, 4096), b=Fr(cB, 4096), c=Fr(cC, 4096))
    assert (cA, cB, cC) == (60, 1440, 1560)

    # 1.16: hai xúc xắc không đều
    d1 = [1, 2, 3, 4, 5, 6]; d2 = [2, 3, 4, 5, 6, 6]
    pr = list(itertools.product(d1, d2))
    ex1 = Fr(sum(1 for x, y in pr if (x == 6) != (y == 6)), 36)
    al1 = Fr(sum(1 for x, y in pr if x == 6 or y == 6), 36)
    s7 = Fr(sum(1 for x, y in pr if x + y == 7), 36)
    rec("1.16", a=ex1, b=al1, c=s7)

    # 1.17
    assigns = list(itertools.product(range(5), repeat=3))
    rec("1.17", a=Fr(sum(1 for t in assigns if len(set(t)) == 3), 125), b=Fr(sum(1 for t in assigns if len(set(t)) == 2), 125))
    # 1.18: 4 chén khác nhau, 3 người
    assigns = list(itertools.product(range(3), repeat=4))
    rec("1.18", a=Fr(sum(1 for t in assigns if t.count(0) == 3 and t.count(1) == 1), 81),
        b=Fr(sum(1 for t in assigns if max(t.count(k) for k in range(3)) == 3), 81),
        c=Fr(sum(1 for t in assigns if max(t.count(k) for k in range(3)) == 4), 81))
    # 1.19: 3 người đội A về nhất, nhì, ba
    p = sum(1 for o in itertools.permutations(range(6)) if all(x < 3 for x in o[:3]))
    assert Fr(p, 720) == Fr(1, 20)
    rec("1.19", value=Fr(1, 20))

    # 1.20: n bi vào n hộp
    def probs(n):
        cs = list(itertools.product(range(n), repeat=n))
        every = sum(1 for t in cs if len(set(t)) == n)
        one_empty = sum(1 for t in cs if len(set(t)) == n - 1)
        return Fr(every, n ** n), Fr(one_empty, n ** n)
    out = {}
    for n in (3, 4, 5):
        a_, b_ = probs(n)
        assert a_ == Fr(factorial(n), n ** n) and b_ == Fr(comb(n, 2) * factorial(n), n ** n)
        out[f"a_n{n}"] = a_; out[f"b_n{n}"] = b_
    rec("1.20", **out)

    # 1.21: hẹn gặp, 10/60
    rec("1.21", value=Fr(11, 36))
    random.seed(2); N = 400000
    m = sum(1 for _ in range(N) if abs(random.random() - random.random()) <= 10 / 60) / N
    assert abs(m - 11 / 36) < 0.004
    # 1.22: |AC-CB|<=4 trên đoạn 10
    rec("1.22", value=Fr(4, 10))
    m = sum(1 for _ in range(N) if abs(2 * random.uniform(0, 10) - 10) <= 4) / N
    assert abs(m - 0.4) < 0.004
    # 1.23: ba đoạn tạo tam giác = 1/4
    m = 0
    for _ in range(N):
        u, v = sorted((random.uniform(0, 10), random.uniform(0, 10)))
        a_, b_, c_ = u, v - u, 10 - v
        m += (a_ + b_ > c_ and a_ + c_ > b_ and b_ + c_ > a_)
    assert abs(m / N - 0.25) < 0.004
    rec("1.23", value=Fr(1, 4))


# ---------------------------------------------------------------- công thức cộng, nhân, Bernoulli
def rules():
    # 1.24: P(A)=P(B)=1/2, P(A B̄)=1/8
    PA = PB = Fr(1, 2); PAnB = PA - Fr(1, 8)
    rec("1.24", a=1 - PAnB, b1=PB - PAnB, b2=1 - (PB - PAnB))
    # 1.25: độc lập đôi một, P(ABC)=0
    def f(p):
        return dict(ABnC=p * p - 0, AnBnC=p - 2 * p * p, nAnBnC=1 - 3 * p + 3 * p * p)
    v = f(Fr(2, 5))
    # kiểm chứng bằng bảng 8 ô: xác suất các ô là p_ijk, ràng buộc cặp độc lập, P(111)=0
    import sympy as sp
    p = sp.symbols("p")
    x = {k: sp.symbols("x" + "".join(map(str, k))) for k in itertools.product([0, 1], repeat=3)}
    eqs = [x[(1, 1, 1)]]
    for i, j in ((0, 1), (0, 2), (1, 2)):
        eqs.append(sum(v_ for k, v_ in x.items() if k[i] == 1 and k[j] == 1) - p ** 2)
    for i in range(3):
        eqs.append(sum(v_ for k, v_ in x.items() if k[i] == 1) - p)
    eqs.append(sum(x.values()) - 1)
    sol = sp.solve(eqs, list(x.values()), dict=True)[0]
    assert sp.simplify(sol[x[(1, 1, 0)]] - p ** 2) == 0
    assert sp.simplify(sol[x[(1, 0, 0)]] - (p - 2 * p ** 2)) == 0
    assert sp.simplify(sol[x[(0, 0, 0)]] - (1 - 3 * p + 3 * p ** 2)) == 0
    pmax = max(sp.solve(sp.Eq(p - 2 * p ** 2, 0), p))
    assert pmax == sp.Rational(1, 2)
    rec("1.25", ABnC_p04=v["ABnC"], AnBnC_p04=v["AnBnC"], nAnBnC_p04=v["nAnBnC"], pmax=Fr(1, 2))
    # 1.26
    rec("1.26", a=Fr(1, 2), b=Fr(1, 4), c=Fr(3, 8))
    # 1.27: P(A)=0.4, P(B)=0.7
    pa, pb = Fr(4, 10), Fr(7, 10)
    rec("1.27", ABmax=min(pa, pb), ABmin=max(0, pa + pb - 1), ABorMax=min(1, pa + pb), ABorMin=max(pa, pb))
    # 1.28: 12+10+15 = 37 sinh viên, chọn 4
    T = comb(37, 4)
    one1 = Fr(12 * comb(25, 3), T)
    both = Fr(12 * 15 * comb(10, 2), T)
    rec("1.28", a=one1, b=both / one1)
    # 1.29: A, B, C lần lượt tung, ai ngửa trước thắng
    q = Fr(1, 2)
    pA_ = q / (1 - q ** 3); pB_ = q * q / (1 - q ** 3); pC_ = q ** 3 / (1 - q ** 3)
    assert pA_ + pB_ + pC_ == 1
    random.seed(3); N = 200000; w = [0, 0, 0]
    for _ in range(N):
        i = 0
        while random.random() >= 0.5: i += 1
        w[i % 3] += 1
    assert abs(w[0] / N - 4 / 7) < 0.005
    rec("1.29", A=pA_, B=pB_, C=pC_)
    # 1.30: 6 đỏ, 5 trắng, 4 vàng; rút không hoàn lại đến khi được đỏ
    pa_ = 3 * Fr(5 * 4 * 4 * 6, 15 * 14 * 13 * 12)
    pb_ = Fr(6, 11)
    random.seed(4); N = 300000; ca = cb = 0
    balls = ["R"] * 6 + ["W"] * 5 + ["Y"] * 4
    for _ in range(N):
        random.shuffle(balls); k = balls.index("R"); seq = balls[:k]
        ca += (seq.count("W") == 2 and seq.count("Y") == 1 and len(seq) == 3); cb += ("W" not in seq)
    assert abs(ca / N - float(pa_)) < 0.003 and abs(cb / N - float(pb_)) < 0.004
    rec("1.30", a=pa_, b=pb_)
    # 1.31: ba xạ thủ
    ps = [Fr(7, 10), Fr(6, 10), Fr(9, 10)]
    out = {k: Fr(0) for k in range(4)}; pA_hit_two = Fr(0)
    for h in itertools.product([0, 1], repeat=3):
        pr = math.prod(p_ if x else 1 - p_ for x, p_ in zip(h, ps))
        out[sum(h)] += pr
        if sum(h) == 2 and h[0] == 1: pA_hit_two += pr
    rec("1.31", a=out[1], b=out[2], c=1 - out[0], d=pA_hit_two / out[2])
    # 1.32: 4 bóng nối tiếp, 3 bóng song song, mỗi bóng hỏng 0.1
    f1 = 1 - Fr(9, 10) ** 4; f2 = Fr(1, 10) ** 3
    rec("1.32", a=f1 * f2, b=f1 * (1 - f2) + (1 - f1) * f2)
    # 1.33: 6 súng cũ (0.8), 4 súng mới (0.95)
    pn = Fr(4, 10) * Fr(95, 100); po = Fr(6, 10) * Fr(8, 10)
    rec("1.33", pNew=pn / (pn + po), pOld=po / (pn + po))
    # 1.34: mưa-mưa 0.5, khô-khô 0.3, hai kiểu còn lại bằng nhau (0.1)
    pmx = (1 - Fr(5, 10) - Fr(3, 10)) / 2
    rec("1.34", value=pmx / (pmx + Fr(3, 10)))
    # 1.35: urn Pólya a=3,b=2,k=1: P(R R R B) = a(a+k)(a+2k) b / ((a+b)(a+b+k)(a+b+2k)(a+b+3k))
    a_, b_, k_ = 3, 2, 1
    v = Fr(a_ * (a_ + k_) * (a_ + 2 * k_) * b_, (a_ + b_) * (a_ + b_ + k_) * (a_ + b_ + 2 * k_) * (a_ + b_ + 3 * k_))
    random.seed(5); N = 300000; ok = 0
    for _ in range(N):
        r, b = a_, b_; seq = []
        for _ in range(4):
            red = random.random() < r / (r + b); seq.append(red)
            if red: r += k_
            else: b += k_
        ok += (seq == [True, True, True, False])
    assert abs(ok / N - float(v)) < 0.003
    rec("1.35", value_a3b2k1=v)
    # 1.36
    rec("1.36", a=1 - (Fr(30, 100) + Fr(20, 100) - Fr(15, 100)), b=(Fr(30, 100) - Fr(15, 100)) / Fr(30, 100))
    # 1.37
    both_ = Fr(8, 10) + Fr(6, 10) - 1
    rec("1.37", value=(Fr(6, 10) - both_) / Fr(6, 10))
    # 1.38
    r1, r2, r3 = Fr(8, 10), Fr(7, 10), Fr(45, 100)
    team = r1 * r2 * r3; out3 = r1 * r2 * (1 - r3); out2 = r1 * (1 - r2); out1 = 1 - r1
    assert out1 + out2 + out3 + team == 1
    rec("1.38", a=team, b=out3, c=out2 / (1 - team))
    # 1.39
    rec("1.39", value=Fr(25, 100) / (Fr(25, 100) + Fr(23, 100)))
    # 1.40 và 1.41
    pa = Fr(1)
    for m in range(5, 0, -1):
        pa *= Fr(m * comb(2 * m, 2), comb(3 * m, 3))
    assert pa == Fr(81, 1001)
    rec("1.40", value=pa)
    out = {}
    for n in (2, 3, 5):
        v = Fr(factorial(n) * factorial(2 * n) * 3 ** n, factorial(3 * n))
        pv = Fr(1)
        for m in range(n, 0, -1): pv *= Fr(m * comb(2 * m, 2), comb(3 * m, 3))
        assert v == pv
        out[f"n{n}"] = v
    rec("1.41", **out)
    # 1.42: tối đa 5 ván, ai thắng trước 3 ván; A thắng ván p=0.7
    p, q = Fr(7, 10), Fr(3, 10)
    a3 = p ** 3; a4 = comb(3, 2) * p ** 3 * q; a5 = comb(4, 2) * p ** 3 * q ** 2
    five = comb(4, 2) * p ** 2 * q ** 2
    random.seed(6); N = 300000; c3 = c4 = c5 = ce5 = 0
    for _ in range(N):
        wa = wb = 0; g = 0
        while wa < 3 and wb < 3:
            g += 1
            if random.random() < 0.7: wa += 1
            else: wb += 1
        if wa == 3: c3 += (g == 3); c4 += (g == 4); c5 += (g == 5)
        ce5 += (g == 5)
    assert abs(c3 / N - float(a3)) < 0.004 and abs(c4 / N - float(a4)) < 0.004 and abs(c5 / N - float(a5)) < 0.004
    assert abs(ce5 / N - float(five)) < 0.004
    rec("1.42", a3=a3, a4=a4, a5=a5, b=five)
    # 1.43
    def B(n, k, p): return comb(n, k) * p ** k * (1 - p) ** (n - k)
    p = Fr(1, 5)
    rec("1.43", a=B(12, 5, p), b=sum(B(12, k, p) for k in range(0, 3)))
    assert all(5 * k - 12 < 0 for k in range(0, 3)) and 5 * 3 - 12 > 0 and 5 * 5 - 12 == 13
    # 1.44, 1.45
    rec("1.44", a=B(10, 2, Fr(1, 5)), b=1 - Fr(4, 5) ** 10)
    nmin = next(n for n in range(1, 50) if 1 - 0.6 ** n > 0.95)
    rec("1.45", value=nmin)
    # 1.46
    d1 = [B(2, k, Fr(6, 10)) for k in range(3)]; d2 = [B(2, k, Fr(7, 10)) for k in range(3)]
    rec("1.46", a=sum(d1[k] * d2[k] for k in range(3)), b=sum(d1[i] * d2[j] for i in range(3) for j in range(3) if i > j))
    # 1.47: B(800; 0.005), đúng 3 phế phẩm (Poisson λ=4)
    ex = B(800, 3, Fr(5, 1000)); po = math.exp(-4) * 4 ** 3 / 6
    assert abs(float(ex) - po) < 0.001
    rec("1.47", value=float(ex), poisson=po)


# ---------------------------------------------------------------- xác suất đầy đủ, Bayes
def bayes():
    # 1.48
    w = [Fr(25, 100), Fr(30, 100), Fr(45, 100)]; d = [Fr(1, 1000), Fr(2, 1000), Fr(3, 1000)]
    pd_ = sum(a * b for a, b in zip(w, d))
    rec("1.48", a=pd_, b=w[0] * d[0] / pd_)
    # 1.49: hộp 1: 3Đ 2T; hộp 2: 2Đ 2T; chuyển mỗi hộp 1 viên sang hộp 3, rút 1 viên từ hộp 3
    r1, r2 = Fr(3, 5), Fr(2, 4)
    both = r1 * r2; one = r1 * (1 - r2) + (1 - r1) * r2
    pred = both + one * Fr(1, 2)
    rec("1.49", a=pred, b=r1 * (r2 * 1 + (1 - r2) * Fr(1, 2)) / pred)
    # 1.50: hộp I 4Đ 2X, hộp II 3Đ 3X
    def step():
        res = {}  # (đỏ I, tổng I) → xác suất, ghi nhớ viên chuyển đầu
        out = Fr(0); joint = Fr(0)
        for c1 in ("D", "X"):
            p1 = Fr(4, 6) if c1 == "D" else Fr(2, 6)
            I = {"D": 4, "X": 2}; II = {"D": 3, "X": 3}
            I[c1] -= 1; II[c1] += 1
            for c2 in ("D", "X"):
                p2 = Fr(II[c2], 7)
                I2 = dict(I); II2 = dict(II)
                II2[c2] -= 1; I2[c2] += 1
                p3 = Fr(I2["D"], 6)
                out += p1 * p2 * p3
                if c1 == "D": joint += p1 * p2 * p3
        return out, joint
    o, j = step()
    rec("1.50", a=o, b=j / o)
    # 1.51: hai loại rượu như nhau, 5 người nếm đúng 0.8, 3 người nói A, 2 người nói B
    la = Fr(4, 5) ** 3 * Fr(1, 5) ** 2; lb = Fr(1, 5) ** 3 * Fr(4, 5) ** 2
    rec("1.51", value=la / (la + lb))
    # 1.52 (Ví dụ 34): lô I 7 tốt 3 xấu; lô II 6 tốt 2 xấu. Chuyển 2 từ I sang II, rút 2 từ II.
    I = ["g"] * 7 + ["b"] * 3; II = ["g"] * 6 + ["b"] * 2
    tot = Fr(0); fromI = Fr(0)
    for mv in itertools.combinations(range(10), 2):
        pm = Fr(1, comb(10, 2))
        pool = [("I", I[i]) for i in mv] + [("II", x) for x in II]
        for dr in itertools.combinations(range(10), 2):
            pdr = Fr(1, comb(10, 2))
            pick = [pool[i] for i in dr]
            if all(c == "g" for _, c in pick):
                tot += pm * pdr
                if all(o == "I" for o, _ in pick): fromI += pm * pdr
    assert tot == Fr(358, 675), tot
    rec("1.52", a=tot, b=fromI / tot)
    # 1.53: lô I 7 tốt 3 xấu (lấy 2); lô II 8 tốt 2 xấu (lấy 3); từ 5 sản phẩm lấy 2, ít nhất 1 chính phẩm
    I = ["g"] * 7 + ["b"] * 3; II = ["g"] * 8 + ["b"] * 2
    p_atleast = Fr(0)
    for m1 in itertools.combinations(range(10), 2):
        for m2 in itertools.combinations(range(10), 3):
            pm = Fr(1, comb(10, 2) * comb(10, 3))
            pool = [I[i] for i in m1] + [II[i] for i in m2]
            nb = pool.count("b")
            p_atleast += pm * (1 - Fr(comb(nb, 2), comb(5, 2)))
    rec("1.53", value=p_atleast)
    # 1.54: ba kiện 18, 16, 12 tốt/20; lấy có hoàn lại 2 lần đều tốt
    gs = [Fr(18, 20), Fr(16, 20), Fr(12, 20)]
    rec("1.54", value=gs[0] ** 2 / sum(g ** 2 for g in gs))
    # 1.55
    pc = Fr(3, 10)
    rec("1.55", a=pc * Fr(6, 10) / (pc * Fr(6, 10) + (1 - pc) * Fr(4, 10)), b=pc * Fr(4, 10) / (pc * Fr(4, 10) + (1 - pc) * Fr(6, 10)))
    # 1.56
    pt = Fr(1, 3)
    rec("1.56", value=(1 - pt) * Fr(3, 10) / ((1 - pt) * Fr(3, 10) + pt * Fr(1, 4)))
    # 1.57: bán 52 ghế, mỗi người bỏ chuyến w.p. 0.05; P(bán ≤50)=0.8, P(51)=P(52)=0.1
    def show(n, k): return B(n, k, Fr(95, 100))
    ok51 = sum(show(51, k) for k in range(0, 51)); ok52 = sum(show(52, k) for k in range(0, 51))
    v = Fr(8, 10) + Fr(1, 10) * ok51 + Fr(1, 10) * ok52
    random.seed(7); N = 400000; ok = 0
    for _ in range(N):
        u = random.random(); n = 50 if u < 0.8 else (51 if u < 0.9 else 52)
        ok += (sum(random.random() < 0.95 for _ in range(n)) <= 50)
    assert abs(ok / N - float(v)) < 0.003
    rec("1.57", value=v, ok51=ok51, ok52=ok52)
    # 1.58
    pa_, pb_ = Fr(84, 100), Fr(16, 100)
    recA = pa_ * Fr(5, 6) + pb_ * Fr(1, 8)
    rec("1.58", a=recA, b=pa_ * Fr(5, 6) / recA)
    # 1.59: ba chỗ câu, 3 lần thả, đúng 1 con cá
    L = [comb(3, 1) * p * (1 - p) ** 2 for p in (Fr(6, 10), Fr(7, 10), Fr(8, 10))]
    rec("1.59", value=L[0] / sum(L), L1=L[0], L2=L[1], L3=L[2])
    # 1.60: bốn học phần, mỗi học phần đạt trong tối đa 2 lần thi
    rec("1.60", value=(1 - Fr(1, 5) ** 2) ** 4)

    # ---- bài thêm từ slide
    # k1.11: ba lá bài từ 52
    T = comb(52, 3)
    rec("k1.11", a=Fr(comb(4, 3), T), b=Fr(4 * 4 * 4, T), c=Fr(4 * comb(13, 3), T))
    rec("k1.12", value=Fr(100, 1000))
    # k1.25: P(A)+P(B+C+D)=1 → P(A)=0.2 ; P(B)=P(A+B)-P(A)
    pA = 1 - Fr(8, 10)
    rec("k1.25", value=Fr(5, 10) - pA, choice="A. 0,3")
    # k1.28: ba hộp 5, 6, 9 sản phẩm loại I trên 10; chọn 1 từ mỗi hộp, khách lấy ngẫu nhiên 1 trong 3
    ps = [Fr(5, 10), Fr(6, 10), Fr(9, 10)]
    tot = sum(ps) / 3
    rec("k1.28", a=tot, b=ps[0] / 3 / tot)
    # k1.30: ba thợ 0.9, 0.9, 0.8; may 8 áo được 6 áo tốt; P(8 áo nữa được 6 tốt)
    ps = [Fr(9, 10), Fr(9, 10), Fr(8, 10)]
    lik = [comb(8, 6) * p ** 6 * (1 - p) ** 2 for p in ps]
    post = [l / sum(lik) for l in lik]
    rec("k1.30", value=sum(w * l for w, l in zip(post, lik)), post1=post[0], post3=post[2])


events(); counting(); classical(); rules(); bayes()
print(len(R), "kết quả")
print(save_results(1, R))
