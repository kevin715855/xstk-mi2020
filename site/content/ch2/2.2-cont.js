/* Bài 2.2 (tiếp) — các bài LIÊN TỤC: hàm mật độ, hàm phân phối, hàm của biến ngẫu nhiên.
   Bài tập: 2.21, 2.22, 2.23, 2.26–2.29, 2.31, 2.32; slide: k2.8–k2.13. Bài học nằm ở 2.2.js.
   Số liệu kiểm chứng: verify/ch2.py → verify/results/ch2.json (SymPy tích phân chính xác + SciPy/mô phỏng). */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.2', tag: 'cont-density', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });

  XSTK.registry.addExercises([
    ex({ id: '2.21', source: { ref: 'Bài tập 2.21' }, difficulty: 2,
      prompt: P(String.raw`$X$ liên tục có mật độ $f_X(x)=k\sin3x$ với $x\in\left(0,\dfrac\pi3\right)$ và $0$ nếu $x\notin\left(0,\dfrac\pi3\right)$. (a) Xác định $k$ và hàm phân phối $F_X(x)$. (b) Tính $P\left(\dfrac\pi6\le X<\dfrac\pi3\right)$.`),
      answer: { final: P(String.raw`(a) $\int_0^{\pi/3}k\sin3x\,dx=\dfrac{2k}3=1\Rightarrow k=\dfrac32$. $F_X(x)=0\ (x\le0);\ \dfrac12(1-\cos3x)\ (0<x\le\tfrac\pi3);\ 1\ (x>\tfrac\pi3)$. (b) $F(\tfrac\pi3)-F(\tfrac\pi6)=1-\dfrac12=\dfrac12$.`),
        checks: ck([['k', 1.5], ['p', 0.5], ['F_pi_6', 0.5]]) },
      steps: [P(String.raw`$\int_0^{\pi/3}\sin3x\,dx=\left[-\dfrac{\cos3x}3\right]_0^{\pi/3}=\dfrac13(1-\cos\pi)=\dfrac23$ ⇒ $k=\dfrac32$.`),
        P(String.raw`Với $0<x\le\pi/3$: $F(x)=\int_0^x\frac32\sin3t\,dt=\dfrac12(1-\cos3x)$. Kiểm tra $F(\pi/3)=\frac12(1+1)=1$ ✓ (liên tục).`),
        P(String.raw`(b) $F(\pi/6)=\frac12(1-\cos\frac\pi2)=\frac12$.`)] }),

    ex({ id: '2.22', tag: 'cont-moments', source: { ref: 'Bài tập 2.22' }, difficulty: 3,
      prompt: P(String.raw`$X$ liên tục có mật độ $f_X(x)=\dfrac{c}{e^x+e^{-x}}$. Xác định hằng số $c$ rồi tính kỳ vọng của $X$.`),
      answer: { final: P(String.raw`$c=\dfrac2\pi$; $E(X)=0$.`), checks: ck([['c', 0.6366], ['E', 0, 0.0001]]) },
      steps: [P(String.raw`$\int_{-\infty}^{\infty}\dfrac{dx}{e^x+e^{-x}}=\int\dfrac{e^x\,dx}{e^{2x}+1}=\left[\arctan e^x\right]_{-\infty}^{\infty}=\dfrac\pi2-0$ (đặt $u=e^x$). Do đó $c\cdot\frac\pi2=1\Rightarrow c=\frac2\pi$.`),
        P(String.raw`$f$ là hàm <em>chẵn</em> (đổi $x\to-x$ giữ nguyên) và $xf(x)$ là hàm lẻ, tích phân hội tụ tuyệt đối (do $f\sim e^{-|x|}$) ⇒ $E(X)=0$. Không cần tính tích phân.`)],
      pitfalls: [P('Quên kiểm tra tích phân hội tụ trước khi kết luận $E(X)=0$ bằng đối xứng (ví dụ mật độ Cauchy là hàm chẵn nhưng không có kỳ vọng).')] }),

    ex({ id: '2.23', source: { ref: 'Bài tập 2.23' }, difficulty: 3,
      prompt: P(String.raw`$X$ liên tục có mật độ $f_X(x)=ae^{-|x|}$, $-\infty<x<+\infty$. (a) Xác định $a$. (b) Tìm hàm phân phối của $X$ và của $Y=X^2$. (c) Tính $E(X)$, $V(X)$. (d) Tính xác suất để sau ba lần lặp lại phép thử một cách độc lập có 2 lần $X$ nhận giá trị trong khoảng $(0;\ln3)$.`),
      answer: { final: P(String.raw`(a) $a=\dfrac12$. (b) $F_X(x)=\dfrac12e^x\ (x\le0);\ 1-\dfrac12e^{-x}\ (x>0)$. $F_Y(y)=0\ (y\le0);\ 1-e^{-\sqrt y}\ (y>0)$. (c) $E(X)=0$; $V(X)=E(X^2)=2$. (d) $p=P(0<X<\ln3)=\dfrac12\left(1-\dfrac13\right)=\dfrac13$; $P=3p^2(1-p)=\dfrac29\approx0{,}2222$.`),
        checks: ck([['a', 0.5], ['FX1', 0.8161], ['FY4', 0.8647], ['E', 0, 0.0001], ['V', 2, 0.001], ['pd', 0.2222]]) },
      steps: [P(String.raw`(a) $1=2a\int_0^\infty e^{-x}dx=2a$ ⇒ $a=\frac12$ (xem ví dụ Laplace trong slide).`),
        P(String.raw`(b) Với $y>0$: $F_Y(y)=P(X^2<y)=P(-\sqrt y<X<\sqrt y)=F_X(\sqrt y)-F_X(-\sqrt y)=\left(1-\tfrac12e^{-\sqrt y}\right)-\tfrac12e^{-\sqrt y}=1-e^{-\sqrt y}$. Với $y\le0$: $F_Y=0$.`),
        P(String.raw`(c) $E(X)=0$ (mật độ chẵn, tích phân hội tụ). $E(X^2)=2\cdot\frac12\int_0^\infty x^2e^{-x}dx=\Gamma(3)=2$ ⇒ $V(X)=2-0=2$.`),
        P(String.raw`(d) Gọi $p=P(0<X<\ln3)=\int_0^{\ln3}\frac12e^{-x}dx=\frac12(1-e^{-\ln3})=\frac13$. Ba phép thử độc lập: $\binom32p^2(1-p)=3\cdot\frac19\cdot\frac23=\frac29$.`)],
      pitfalls: [P('(b) Viết $F_Y(y)=F_X(y)^2$ hay $F_X(\\sqrt y)$: phải dùng cả hai phía $-\\sqrt y<X<\\sqrt y$ vì $X$ nhận giá trị âm.')] }),

    ex({ id: '2.26', source: { ref: 'Bài tập 2.26' }, difficulty: 3,
      prompt: P(String.raw`$X$ liên tục có hàm phân phối $F_X(x)=0\ (x\le-a)$; $A+B\arcsin\dfrac xa\ (x\in(-a,a))$; $1\ (x\ge a)$. (a) Tìm $A$ và $B$. (b) Tìm hàm mật độ $f_X(x)$.`),
      answer: { final: P(String.raw`(a) $A=\dfrac12$, $B=\dfrac1\pi$. (b) $f_X(x)=\dfrac1{\pi\sqrt{a^2-x^2}}$ với $|x|<a$, bằng 0 nếu $|x|\ge a$.`), checks: ck([['A', 0.5], ['B', 0.3183], ['f0_a2', 0.15915]]) },
      steps: [P(String.raw`Liên tục tại $-a$: $A+B\arcsin(-1)=A-B\frac\pi2=0$. Liên tục tại $a$: $A+B\frac\pi2=1$. Cộng: $2A=1\Rightarrow A=\frac12$; trừ: $B\pi=1\Rightarrow B=\frac1\pi$.`),
        P(String.raw`(b) $f=F'=B\cdot\dfrac{1/a}{\sqrt{1-x^2/a^2}}=\dfrac{1}{\pi\sqrt{a^2-x^2}}$ (phân phối "arcsin"). Kiểm tra $f>0$ ✓.`)] }),

    ex({ id: '2.27', source: { ref: 'Bài tập 2.27 (= slide Ví dụ 13, hàm phân phối Cauchy)' }, difficulty: 2,
      prompt: P(String.raw`$X$ liên tục có hàm phân phối $F_X(x)=a+b\arctan x$, $-\infty<x<+\infty$. (a) Tìm $a,b$. (b) Tìm hàm mật độ. (c) Tìm xác suất để khi tiến hành 3 phép thử độc lập có 2 lần $X$ nhận giá trị trong khoảng $(-1;1)$.`),
      answer: { final: P(String.raw`(a) $a=\dfrac12$, $b=\dfrac1\pi$. (b) $f_X(x)=\dfrac1{\pi(1+x^2)}$. (c) $P(-1<X<1)=\dfrac12$; $P=\binom32\left(\dfrac12\right)^2\dfrac12=\dfrac38=0{,}375$.`), checks: ck([['a', 0.5], ['b', 0.3183], ['p', 0.5], ['p3', 0.375]]) },
      steps: [P(String.raw`$F(-\infty)=a-b\frac\pi2=0$, $F(+\infty)=a+b\frac\pi2=1$ ⇒ $a=\frac12$, $b=\frac1\pi$.`),
        P(String.raw`(c) $P(-1<X<1)=F(1)-F(-1)=\frac1\pi\left(\frac\pi4+\frac\pi4\right)=\frac12$. Bernoulli $n=3$, $p=\frac12$: $P_3(2)=3\cdot\frac14\cdot\frac12=\frac38$.`)] }),

    ex(Object.assign({ id: '2.28', source: { ref: 'Bài tập 2.28' }, difficulty: 2,
      prompt: P(String.raw`$X$ liên tục trên toàn trục số có hàm phân phối $F_X(x)=\dfrac12+\dfrac1\pi\arctan\dfrac x2$. Tìm giá trị $x_1$ thỏa mãn $P(X>x_1)=\dfrac14$.`),
      steps: [P(String.raw`$P(X>x_1)=1-F(x_1)=\frac14\Rightarrow F(x_1)=\frac34\Rightarrow\dfrac1\pi\arctan\dfrac{x_1}2=\dfrac14\Rightarrow\arctan\dfrac{x_1}2=\dfrac\pi4\Rightarrow\dfrac{x_1}2=1$ ⇒ $x_1=2$.`)] }, num(2, 0.001))),

    ex(Object.assign({ id: '2.29', tag: 'cont-moments', source: { ref: 'Bài tập 2.29' }, difficulty: 2,
      prompt: P(String.raw`Thu nhập của dân cư một vùng là biến ngẫu nhiên liên tục có hàm phân phối $F_X(x)=1-\left(\dfrac{x_0}x\right)^\alpha$ khi $x\ge x_0$ ($\alpha>0$), $0$ khi $x<x_0$. Xác định mức thu nhập sao cho lấy ngẫu nhiên một người thì thu nhập của người này vượt quá mức đó với xác suất $0{,}5$. (Điền: giá trị khi $x_0=1000$, $\alpha=2$.)`),
      note: 'Đáp số tổng quát là trung vị $x_0\\,2^{1/\\alpha}$. Ô số điền là giá trị khi $x_0=1000$, $\\alpha=2$ (mình thêm số cụ thể để kiểm chứng).',
      steps: [P(String.raw`Cần $m$ sao cho $P(X>m)=0{,}5\iff1-F(m)=\left(\dfrac{x_0}m\right)^\alpha=\dfrac12\iff m=x_0\,2^{1/\alpha}$ (đây là <strong>trung vị</strong>).`),
        P(String.raw`Với $x_0=1000$, $\alpha=2$: $m=1000\sqrt2\approx1414{,}21$.`)] }, num(1414.21, 0.01))),

    ex({ id: '2.31', tag: 'cont-func', source: { ref: 'Bài tập 2.31' }, difficulty: 3,
      prompt: P(String.raw`$X$ liên tục có mật độ $f_X(x)=e^{-x}$ khi $x>0$, $0$ khi $x\le0$. (a) Tính $P(X\ge5)$. (b) Xác định hàm phân phối xác suất của biến ngẫu nhiên $Y=-2X+5$.`),
      answer: { final: P(String.raw`(a) $P(X\ge5)=e^{-5}\approx0{,}006738$. (b) $F_Y(y)=e^{-(5-y)/2}\ (y<5);\ 1\ (y\ge5)$ (và $f_Y(y)=\frac12e^{-(5-y)/2}$ khi $y<5$).`), checks: ck([['pX5', 0.006738, 0.00001], ['FY3', 0.3679]]) },
      steps: [P(String.raw`(b) $Y=-2X+5$ là hàm <em>giảm</em> của $X$ nên bất đẳng thức <strong>đổi chiều</strong>: $F_Y(y)=P(-2X+5<y)=P\left(X>\dfrac{5-y}2\right)$.`),
        P(String.raw`Nếu $\frac{5-y}2>0$ tức $y<5$: $P(X>\frac{5-y}2)=e^{-(5-y)/2}$. Nếu $y\ge5$: $\frac{5-y}2\le0$ nên $P(X>\cdot)=1$. Kiểm tra liên tục tại $y=5$: $e^0=1$ ✓; $Y\in(-\infty,5)$.`)],
      pitfalls: [P('Quên đổi chiều bất đẳng thức khi nhân với số âm → được $F_Y$ giảm (vô lý).')] }),

    ex({ id: '2.32', tag: 'cont-func', source: { ref: 'Bài tập 2.32' }, difficulty: 3,
      prompt: P(String.raw`$X$ có mật độ $f_X(x)=3e^{-3x}$ khi $x\ge0$, $0$ khi $x<0$; $Y=[X]$ là số nguyên lớn nhất không vượt quá $X$ ($[x]=0$ nếu $0\le x<1$, $[x]=1$ nếu $1\le x<2$, …). (a) Tính $P(Y=0)$. (b) Tính $E(Y)$.`),
      answer: { final: P(String.raw`(a) $P(Y=0)=P(0\le X<1)=1-e^{-3}\approx0{,}9502$. (b) $P(Y=k)=e^{-3k}(1-e^{-3})$; $E(Y)=\sum_{k\ge1}e^{-3k}=\dfrac{e^{-3}}{1-e^{-3}}\approx0{,}0524$.`), checks: ck([['p0', 0.9502], ['E', 0.0524, 0.0001]]) },
      steps: [P(String.raw`$Y$ là BNN <em>rời rạc</em> với $P(Y=k)=P(k\le X<k+1)=e^{-3k}-e^{-3(k+1)}=e^{-3k}(1-e^{-3})$ (phân phối hình học).`),
        P(String.raw`$E(Y)=\sum_{k\ge0}kP(Y=k)=\sum_{k\ge1}P(Y\ge k)=\sum_{k\ge1}P(X\ge k)=\sum_{k\ge1}e^{-3k}=\dfrac{e^{-3}}{1-e^{-3}}$ (cấp số nhân công bội $e^{-3}$).`)] }),

    ex(Object.assign({ id: 'k2.8', source: { ref: 'Slide 2.2, Bài 8' }, difficulty: 2,
      prompt: P(String.raw`$X$ (gam) là trọng lượng tiêu chuẩn của một chiếc điện thoại. Hàm phân phối $F_X(x)=0$ khi $x\le200$; $1-e^{-0{,}15(x-k)}$ khi $x>200$. Điện thoại nặng trên 220 g là không đạt. Tính xác suất một chiếc điện thoại mới sản xuất là đạt tiêu chuẩn về khối lượng.`),
      steps: [P(String.raw`$F$ liên tục tại $200$: $1-e^{-0{,}15(200-k)}=0\Rightarrow k=200$.`),
        P(String.raw`Đạt tiêu chuẩn: $X\le220$: $P=F(220)=1-e^{-0{,}15\cdot20}=1-e^{-3}\approx0{,}9502$.`)] }, num(0.9502, 0.0005))),

    ex({ id: 'k2.9', source: { ref: 'Slide 2.2, Bài 9' }, difficulty: 2,
      prompt: P(String.raw`$X$ liên tục có hàm phân phối $F_X(x)=0\ (x\le-2)$; $\dfrac12+k\arcsin\dfrac x2\ (-2\le x\le2)$; $1\ (x>2)$. (a) Tìm $P(-1<X<1)$. (b) Tìm xác suất để khi quan sát $X$ năm lần độc lập thì có ít nhất một lần $X$ nhận giá trị trong $(-1;1)$.`),
      answer: { final: P(String.raw`$F(2)=1\Rightarrow\frac12+k\frac\pi2=1\Rightarrow k=\dfrac1\pi$. (a) $F(1)-F(-1)=\dfrac2\pi\arcsin\dfrac12=\dfrac13$. (b) $1-\left(\dfrac23\right)^5\approx0{,}8683$.`), checks: ck([['k', 0.3183], ['a', 0.3333], ['b', 0.8683]]) },
      steps: [P(String.raw`Tìm $k$ từ tính liên tục (hoặc $F(+\infty)=1$): $k=\frac1\pi$. (b) Phần bù: "không lần nào trong khoảng" $=(1-\frac13)^5$.`)] }),

    ex(Object.assign({ id: 'k2.10', source: { ref: 'Slide 2.2, Bài 10' }, difficulty: 1,
      prompt: P(String.raw`Xác định tham số $A$ để $f(x)=A\sin5x$ với $x\in\left(0,\dfrac\pi5\right)$, $f(x)=0$ ngoài khoảng đó, là một hàm mật độ xác suất. (Đề slide viết "tìm $k$" nhưng tham số là $A$.)`),
      steps: [P(String.raw`$\int_0^{\pi/5}A\sin5x\,dx=\dfrac A5\left[-\cos5x\right]_0^{\pi/5}=\dfrac{2A}5=1\Rightarrow A=\dfrac52=2{,}5$. ($f\ge0$ trên $(0,\frac\pi5)$ ✓.)`)] }, num(2.5, 0.001))),

    ex(Object.assign({ id: 'k2.11', source: { ref: 'Slide 2.2, Bài 11' }, difficulty: 2,
      prompt: P(String.raw`Tuổi thọ $Y$ (năm) của một loài động vật hoang dã có mật độ $f_Y(y)=ky^2(16-y)$ với $y\in[0;16]$ và $0$ ngoài đoạn đó. Tính xác suất một cá thể có tuổi thọ dưới 8 tuổi.`),
      steps: [P(String.raw`$\int_0^{16}ky^2(16-y)dy=k\left(\dfrac{16\cdot16^3}3-\dfrac{16^4}4\right)=k\dfrac{16^4}{12}=1\Rightarrow k=\dfrac{12}{16^4}$.`),
        P(String.raw`$P(Y<8)=k\left(\dfrac{16\cdot8^3}3-\dfrac{8^4}4\right)=\dfrac{12}{65536}\cdot1706{,}67=0{,}3125=\dfrac5{16}$.`)] }, num(0.3125, 0.0005))),

    ex(Object.assign({ id: 'k2.12', tag: 'cont-moments', source: { ref: 'Slide 2.2, Bài 12' }, difficulty: 3,
      prompt: P(String.raw`Tuổi thọ $X$ (năm) của động cơ máy giặt có mật độ $f_X(x)=0$ khi $x<10$; $\dfrac{200}{x^3}$ khi $x\ge10$. Bảo hành hiện nay là 10 năm. Công ty muốn tăng thời gian bảo hành sao cho tỉ lệ sản phẩm cần bảo hành không quá 10%. Hỏi nên khuyến mại thêm nhiều nhất bao nhiêu tháng?`),
      steps: [P(String.raw`$F(x)=\int_{10}^x\dfrac{200}{t^3}dt=1-\dfrac{100}{x^2}$ ($x\ge10$) (và $\int_{10}^\infty f=1$ ✓).`),
        P(String.raw`Bảo hành $w$ năm: tỉ lệ cần bảo hành $=P(X<w)=F(w)=1-\dfrac{100}{w^2}\le0{,}1\iff w\le\sqrt{1000}\approx31{,}62$ năm.`),
        P(String.raw`Thêm tối đa $31{,}62-10=21{,}62$ năm $=259{,}47$ tháng ⇒ nhiều nhất <strong>259 tháng</strong> (làm tròn xuống).`)],
      pitfalls: [P('Làm tròn lên 260 tháng sẽ vượt quá chỉ tiêu 10%.')] }, num(259, 1))),

    ex({ id: 'k2.13', tag: 'cont-func', source: { ref: 'Slide 2.2, Bài 13' }, difficulty: 3,
      prompt: P(String.raw`$X$ có mật độ $f_X(x)=kx^2$ với $x\in[0;3]$ và $0$ nếu $x\notin[0;3]$. Tìm hàm mật độ của $Y=5X+3$.`),
      answer: { final: P(String.raw`$k=\dfrac19$; $f_Y(y)=\dfrac{(y-3)^2}{1125}$ với $3\le y\le18$, $0$ nếu trái lại.`), checks: ck([['k', 0.1111], ['fy_at_10', 0.04356, 0.0001]]) },
      steps: [P(String.raw`$\int_0^3kx^2dx=9k=1\Rightarrow k=\frac19$.`),
        P(String.raw`$Y=5X+3$ tăng: $F_Y(y)=P(5X+3<y)=F_X\left(\dfrac{y-3}5\right)=\dfrac1{27}\left(\dfrac{y-3}5\right)^3$ với $3<y\le18$. Đạo hàm: $f_Y(y)=\dfrac1{27}\cdot3\left(\dfrac{y-3}5\right)^2\cdot\dfrac15=\dfrac{(y-3)^2}{1125}$.`),
        P(String.raw`Hoặc dùng $f_Y(y)=\dfrac1{|a|}f_X\left(\dfrac{y-b}a\right)$ cho $Y=aX+b$. Miền mới: $x\in[0,3]\Rightarrow y\in[3,18]$. Kiểm tra $\int_3^{18}\frac{(y-3)^2}{1125}dy=\frac{15^3}{3\cdot1125}=1$ ✓.`)] }),
  ]);
})();
