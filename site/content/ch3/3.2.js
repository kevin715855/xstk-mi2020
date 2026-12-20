/* Bài 3.2 — Phân phối xác suất của biến ngẫu nhiên hai chiều (slide 3.2).
   Bài tập 2025: 3.1, 3.5–3.18 (3.2–3.4 nằm ở bài 3.3 vì cần hiệp phương sai). Số liệu kiểm chứng: verify/ch3.py → verify/results/ch3.json.
   Các bảng đồng thời được dựng lại từ ảnh trang PDF; hình học bài 3.10, 3.18 đọc từ ảnh. */
(function () {
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const P = (s) => '<p>' + s + '</p>';
  const T = 0.0005;
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? T : tol }));
  const ex = (o) => Object.assign({ chapter: 3, lesson: '3.2', kind: 'open', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '3.2', chapter: 3, title: 'Phân phối xác suất của biến ngẫu nhiên hai chiều',
    note: 'Slide dùng hàm phân phối $F(x,y)=P(X<x,Y<y)$ (dấu <); với biến liên tục không khác gì dấu ≤. Bảng đồng thời của các bài 3.1, 3.2, 3.3, 3.4 trong bản in bị vỡ khi trích chữ nên được dựng lại từ ảnh trang; mọi tổng xác suất đều bằng 1.',
    summary: String.raw`
<p>Đây là bài trung tâm của chương 3. Gặp đề về $(X,Y)$ hãy hỏi: <strong>(1)</strong> rời rạc (có bảng) hay liên tục (có mật độ $f$)? <strong>(2)</strong> đề cần gì: hằng số $k$, phân phối biên, có điều kiện, độc lập, xác suất trên một miền, hay phân phối của $X+Y$, $XY$, $\max$, $\min$?</p>
<h3>1. Phân phối đồng thời</h3>
<ul>
<li><strong>Rời rạc:</strong> $p_{X,Y}(x,y)=P(X=x,Y=y)\ge0$ và $\sum\sum p=1$ (tổng cả bảng bằng 1). $P[(X,Y)\in A]=\sum_{(x,y)\in A}p(x,y)$.</li>
<li><strong>Liên tục:</strong> $f_{X,Y}\ge0$, $\iint f\,dx\,dy=1$ (dùng để tìm $k$). $P[(X,Y)\in A]=\iint_A f\,dx\,dy$. Quan trọng nhất là <em>vẽ miền lấy tích phân</em> và chọn thứ tự cận.</li>
<li>Hàm phân phối đồng thời $F(x,y)=P(X<x,Y<y)=\int_{-\infty}^x\int_{-\infty}^y f$, và $f=\dfrac{\partial^2F}{\partial x\,\partial y}$. Khi miền không phải hình chữ nhật, $F$ có <em>nhiều trường hợp</em> theo vị trí của $(x,y)$ so với miền.</li>
</ul>
<h3>2. Phân phối biên</h3>
<p>Rời rạc: cộng theo hàng/cột: $p_X(x)=\sum_yp(x,y)$, $p_Y(y)=\sum_xp(x,y)$. Liên tục: tích phân theo biến còn lại: $f_X(x)=\int f(x,y)\,dy$, $f_Y(y)=\int f(x,y)\,dx$ (cận của biến tích phân phụ thuộc $x$ hoặc $y$ nếu miền không phải hình chữ nhật).</p>
<h3>3. Phân phối có điều kiện và độc lập</h3>
<ul>
<li>$p_{X|Y=y}(x)=\dfrac{p(x,y)}{p_Y(y)}$; $f_{X|y}(x)=\dfrac{f(x,y)}{f_Y(y)}$ (với $p_Y(y)>0$, $f_Y(y)>0$). Kỳ vọng có điều kiện $E(X|Y=y)=\sum xp_{X|y}(x)$ hoặc $\int xf_{X|y}(x)dx$.</li>
<li><strong>Độc lập</strong> $\Leftrightarrow$ $p(x,y)=p_X(x)p_Y(y)$ với <em>mọi</em> ô (hoặc $f=f_Xf_Y$). Chỉ cần <em>một</em> ô không thỏa là không độc lập. Với biến liên tục: miền giá trị không phải hình chữ nhật thì <strong>không độc lập</strong>.</li>
</ul>
<h3>4. Kỳ vọng và phân phối của hàm $W=g(X,Y)$</h3>
<ul>
<li>$E[g(X,Y)]=\sum\sum g\,p$ hoặc $\iint g\,f\,dx\,dy$. $E(X\pm Y)=E(X)\pm E(Y)$; nếu độc lập thì $E(XY)=E(X)E(Y)$.</li>
<li><strong>Hàm phân phối của $W$:</strong> $F_W(w)=P(g(X,Y)<w)=\iint_{g<w}f$; muốn có mật độ thì đạo hàm $f_W=F_W'$. Dạng thường gặp: $\max$ ($P(X<w,Y<w)$), $\min$, tổng, tích.</li>
<li>Rời rạc: lập bảng phân phối của $W$ bằng cách cộng xác suất các ô cho cùng giá trị $w$.</li>
<li>$X,Y$ độc lập chuẩn: $aX+bY\sim N\bigl(a\mu_1+b\mu_2;\ a^2\sigma_1^2+b^2\sigma_2^2\bigr)$.</li>
</ul>`,
    formulas: [
      { name: 'Điều kiện chuẩn hóa', tex: String.raw`\sum_x\sum_yp(x,y)=1,\qquad \iint f_{X,Y}(x,y)\,dx\,dy=1`, when: 'Đề hỏi "tìm hằng số $k$".' },
      { name: 'Phân phối biên', tex: String.raw`p_X(x)=\sum_yp(x,y),\quad f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,dy`, when: 'Cộng hàng/cột hoặc tích phân theo biến kia (chú ý cận phụ thuộc $x$).' },
      { name: 'Phân phối có điều kiện', tex: String.raw`p_{X|y}(x)=\dfrac{p(x,y)}{p_Y(y)},\qquad f_{X|y}(x)=\dfrac{f(x,y)}{f_Y(y)}`, when: 'Đề cho "biết $Y=y$" hoặc hỏi $P(\\cdot\\mid X=x)$.' },
      { name: 'Độc lập', tex: String.raw`X,Y\ \text{độc lập}\iff p(x,y)=p_X(x)\,p_Y(y)\ \ (\text{hoặc } f=f_Xf_Y)\ \text{với mọi }(x,y)`, when: 'Một ô lệch là không độc lập; miền không phải hình chữ nhật ⇒ không độc lập.' },
      { name: 'Kỳ vọng của hàm', tex: String.raw`E[g(X,Y)]=\sum_{x,y}g(x,y)\,p(x,y)\quad\text{hoặc}\quad\iint g(x,y)\,f(x,y)\,dx\,dy`, when: 'Tính $E(XY)$, $E(X^2+Y)$… không cần bảng của $W$.' },
      { name: 'Phân phối của max, min (độc lập)', tex: String.raw`F_{\max}(w)=F_X(w)F_Y(w),\qquad F_{\min}(w)=1-[1-F_X(w)][1-F_Y(w)]`, when: 'Mạng song song (max) / nối tiếp (min); độc lập.' },
      { name: 'Tổng, hiệu hai chuẩn độc lập', tex: String.raw`aX+bY\sim N\bigl(a\mu_1+b\mu_2;\ a^2\sigma_1^2+b^2\sigma_2^2\bigr)`, when: 'Tính $P(X+Y<c)$, $P(X<Y)$ bằng cách đưa về một biến chuẩn.' },
    ],
    examples: [
      { title: 'Ví dụ 11 (slide): tìm k, mật độ biên, kỳ vọng — miền tam giác',
        problem: String.raw`<p>$f_{X,Y}(x,y)=kx$ nếu $0<y<x<1$, bằng 0 nếu trái lại. Tìm $k$, các mật độ biên và $E(X)$, $V(X)$.</p>`,
        solution: String.raw`<ol><li>Miền $D=\{0<y<x<1\}$ (tam giác). $1=\int_0^1\!dx\int_0^x kx\,dy=k\int_0^1x^2dx=\dfrac k3$ ⇒ $k=3$.</li>
<li>$f_X(x)=\int_0^x3x\,dy=3x^2$ $(0<x<1)$. $f_Y(y)=\int_y^13x\,dx=\dfrac32(1-y^2)$ $(0<y<1)$.</li>
<li>$E(X)=\int_0^1x\cdot3x^2dx=\dfrac34$; $V(X)=\int_0^1x^2\cdot3x^2dx-\dfrac9{16}=\dfrac35-\dfrac9{16}=\dfrac3{80}$.</li></ol>` },
      { title: 'Ví dụ 8 (slide): hàm phân phối của max(X, Y)',
        problem: String.raw`<p>$f_{X,Y}=\dfrac1{18}$ trên $0\le x\le6$, $0\le y\le3$. Tìm hàm phân phối của $W=\max(X,Y)$.</p>`,
        solution: String.raw`<ol><li>$F_W(w)=P(X<w,Y<w)=\dfrac1{18}\cdot\text{diện tích}\bigl([0,6]\times[0,3]\cap\{x<w,y<w\}\bigr)$.</li>
<li>$w\le0$: 0. $0<w\le3$: diện tích $w^2$ ⇒ $F_W=\dfrac{w^2}{18}$. $3<w\le6$: diện tích $3w$ ⇒ $F_W=\dfrac w6$. $w>6$: 1.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    // ---------------------------------------------------------------- rời rạc
    ex({ id: '3.1', source: { ref: 'Bài tập 3.1' }, tag: 'bivar-discrete', difficulty: 2,
      prompt: P('Bảng phân phối xác suất đồng thời của $X$ và $Y$:') + tbl(['X \\ Y', '1', '2', '3'], [['1', '0,12', '0,15', '0,03'], ['2', '0,28', '0,35', '0,07']]) +
        P('(a) Chứng minh $X,Y$ độc lập. (b) Lập bảng phân phối của $X$ và $Y$. (c) Tìm phân phối của $Z=XY$. (d) Tính $E(Z)$ bằng 2 cách và kiểm tra $E(Z)=E(X)E(Y)$.'),
      answer: { final: P(String.raw`(b) $X$: $P(1)=0{,}3$, $P(2)=0{,}7$; $Y$: $P(1)=0{,}4$, $P(2)=0{,}5$, $P(3)=0{,}1$. (c) $Z=XY$: $1\,(0{,}12)$, $2\,(0{,}43)$, $3\,(0{,}03)$, $4\,(0{,}35)$, $6\,(0{,}07)$. (d) $E(Z)=2{,}89=E(X)E(Y)=1{,}7\cdot1{,}7$.`),
        checks: ck([['indep', 1, 0], ['pX1', 0.3], ['pX2', 0.7], ['pY1', 0.4], ['pY2', 0.5], ['pY3', 0.1], ['pZ1', 0.12], ['pZ2', 0.43], ['pZ3', 0.03], ['pZ4', 0.35], ['pZ6', 0.07], ['EZ', 2.89], ['EX', 1.7], ['EY', 1.7]]) },
      steps: [P(String.raw`<strong>(b) Biên:</strong> cộng hàng: $P(X=1)=0{,}12+0{,}15+0{,}03=0{,}3$, $P(X=2)=0{,}7$. Cộng cột: $P(Y=1)=0{,}12+0{,}28=0{,}4$, $P(Y=2)=0{,}15+0{,}35=0{,}5$, $P(Y=3)=0{,}03+0{,}07=0{,}1$.`),
        P(String.raw`<strong>(a) Độc lập:</strong> kiểm tra <em>mọi</em> ô $p_{ij}=p_ip_j$: $0{,}3\cdot0{,}4=0{,}12$ ✓, $0{,}3\cdot0{,}5=0{,}15$ ✓, $0{,}3\cdot0{,}1=0{,}03$ ✓, $0{,}7\cdot0{,}4=0{,}28$ ✓, $0{,}7\cdot0{,}5=0{,}35$ ✓, $0{,}7\cdot0{,}1=0{,}07$ ✓ ⇒ độc lập.`),
        P(String.raw`<strong>(c)</strong> $(x,y)\mapsto xy$: $(1,1)\to1$; $(1,2),(2,1)\to2$; $(1,3)\to3$; $(2,2)\to4$; $(2,3)\to6$. Cộng xác suất các ô cùng giá trị: $P(Z=2)=0{,}15+0{,}28=0{,}43$.`),
        P(String.raw`<strong>(d)</strong> Cách 1 (theo bảng của $Z$): $1(0{,}12)+2(0{,}43)+3(0{,}03)+4(0{,}35)+6(0{,}07)=2{,}89$. Cách 2: $E(X)E(Y)=(1\cdot0{,}3+2\cdot0{,}7)(0{,}4+1+0{,}3)=1{,}7\cdot1{,}7=2{,}89$ ✓ (vì độc lập).`)] }),

    ex({ id: '3.5', source: { ref: 'Bài tập 3.5' }, tag: 'bivar-func', difficulty: 3,
      prompt: P('$X_1,X_2,X_3$ độc lập, phân phối Poisson với $\\lambda_1=1$, $\\lambda_2=2$, $\\lambda_3=3$. Tính xác suất: (a) số lớn nhất trong $X_1,X_2,X_3$ không nhỏ hơn 1; (b) số lớn nhất bằng 1; (c) số nhỏ nhất không nhỏ hơn 1; (d) số nhỏ nhất bằng 1.'),
      answer: { final: P(String.raw`(a) $1-e^{-6}\approx0{,}9975$. (b) $24e^{-6}-e^{-6}=23e^{-6}\approx0{,}0570$. (c) $(1-e^{-1})(1-e^{-2})(1-e^{-3})\approx0{,}5194$. (d) $0{,}5194-(1-2e^{-1})(1-3e^{-2})(1-4e^{-3})\approx0{,}3937$.`),
        checks: ck([['a', 0.9975], ['b', 0.057], ['c', 0.5194], ['d', 0.3937]]) },
      steps: [P(String.raw`Dùng $P(X=0)=e^{-\lambda}$, $P(X\le1)=e^{-\lambda}(1+\lambda)$, $P(X\ge1)=1-e^{-\lambda}$, $P(X\ge2)=1-e^{-\lambda}(1+\lambda)$ và tính độc lập.`),
        P(String.raw`<strong>(a)</strong> $P(\max\ge1)=1-P(\text{cả ba bằng }0)=1-e^{-1}e^{-2}e^{-3}=1-e^{-6}$.`),
        P(String.raw`<strong>(b)</strong> $\max=1\iff$ cả ba $\le1$ và không phải cả ba bằng 0: $P(\text{cả ba}\le1)-P(\text{cả ba}=0)=(2e^{-1})(3e^{-2})(4e^{-3})-e^{-6}=23e^{-6}$.`),
        P(String.raw`<strong>(c)</strong> $\min\ge1\iff$ cả ba $\ge1$: $(1-e^{-1})(1-e^{-2})(1-e^{-3})$.`),
        P(String.raw`<strong>(d)</strong> $\min=1=P(\min\ge1)-P(\min\ge2)$, với $P(\min\ge2)=\prod\bigl[1-e^{-\lambda_i}(1+\lambda_i)\bigr]=(1-2e^{-1})(1-3e^{-2})(1-4e^{-3})$.`)],
      pitfalls: [P('Phân biệt "$\\max\\ge1$" (ít nhất một biến $\\ge1$, dùng phần bù) với "$\\min\\ge1$" (cả ba biến đều $\\ge1$, dùng tích).')] }),

    ex({ id: '3.6', source: { ref: 'Bài tập 3.6' }, tag: 'bivar-func', difficulty: 2,
      prompt: P('$X$ và $Y$ có bảng phân phối:') + tbl(['X', '0', '1', '2', '3', '4', '5'], [['P', '0,15', '0,3', '0,25', '0,2', '0,08', '0,02']]) + tbl(['Y', '0', '1', '2', '3', '4', '5'], [['P', '0,3', '0,2', '0,2', '0,15', '0,1', '0,05']]) +
        P('(a) Tính $E(X),E(Y),V(X),V(Y)$. (b) Nếu $X,Y$ độc lập, tính $P(X+Y\\le2)$ và lập bảng phân phối của $X+Y$.'),
      answer: { final: P(String.raw`(a) $E(X)=1{,}82$, $E(Y)=1{,}7$, $V(X)=4{,}88-1{,}82^2=1{,}5676$, $V(Y)=5{,}2-1{,}7^2=2{,}31$. (b) $P(X+Y\le2)=0{,}045+0{,}12+0{,}165=0{,}33$. Bảng $S=X+Y$ ($S=0..10$): $0{,}045;\ 0{,}12;\ 0{,}165;\ 0{,}1925;\ 0{,}174;\ 0{,}137;\ 0{,}09;\ 0{,}0485;\ 0{,}021;\ 0{,}006;\ 0{,}001$.`),
        checks: ck([['EX', 1.82], ['EY', 1.7], ['VX', 1.5676], ['VY', 2.31], ['p_le2', 0.33], ['pS0', 0.045], ['pS1', 0.12], ['pS2', 0.165], ['pS3', 0.1925], ['pS4', 0.174], ['pS5', 0.137], ['pS6', 0.09], ['pS7', 0.0485], ['pS8', 0.021], ['pS9', 0.006], ['pS10', 0.001]]) },
      steps: [P(String.raw`$E(X)=0(0{,}15)+1(0{,}3)+2(0{,}25)+3(0{,}2)+4(0{,}08)+5(0{,}02)=1{,}82$; $E(X^2)=0{,}3+1+1{,}8+1{,}28+0{,}5=4{,}88\Rightarrow V(X)=4{,}88-1{,}82^2=1{,}5676$.`),
        P(String.raw`$E(Y)=0{,}2+0{,}4+0{,}45+0{,}4+0{,}25=1{,}7$; $E(Y^2)=0{,}2+0{,}8+1{,}35+1{,}6+1{,}25=5{,}2\Rightarrow V(Y)=5{,}2-2{,}89=2{,}31$.`),
        P(String.raw`Độc lập nên $P(X=a,Y=b)=P(X=a)P(Y=b)$. $P(S=s)=\sum_{a+b=s}P(X=a)P(Y=b)$. Ví dụ $P(S=0)=0{,}15\cdot0{,}3=0{,}045$; $P(S=1)=0{,}15\cdot0{,}2+0{,}3\cdot0{,}3=0{,}12$; $P(S=2)=0{,}15\cdot0{,}2+0{,}3\cdot0{,}2+0{,}25\cdot0{,}3=0{,}165$.`),
        P(String.raw`$P(X+Y\le2)=0{,}045+0{,}12+0{,}165=0{,}33$. Kiểm tra: tổng các $P(S=s)$ bằng 1; $E(S)=E(X)+E(Y)=3{,}52$.`)] }),

    ex({ id: '3.7', source: { ref: 'Bài tập 3.7' }, tag: 'bivar-discrete', difficulty: 2,
      prompt: P('Lấy ngẫu nhiên 3 viên bi từ hộp gồm 3 bi đỏ, 5 bi xanh và 4 bi vàng. $X$, $Y$ lần lượt là số bi xanh, bi vàng trong 3 bi lấy ra. Lập bảng phân phối xác suất đồng thời của $(X,Y)$.'),
      answer: { final: P(String.raw`$P(X=x,Y=y)=\dfrac{C_5^xC_4^yC_3^{3-x-y}}{C_{12}^3}$ với $C_{12}^3=220$. Các giá trị (nhân 220): $(0,0){:}1$; $(0,1){:}12$; $(0,2){:}18$; $(0,3){:}4$; $(1,0){:}15$; $(1,1){:}60$; $(1,2){:}30$; $(2,0){:}30$; $(2,1){:}40$; $(3,0){:}10$ (tổng 220).`),
        checks: ck([['p00', 0.0045], ['p01', 0.0545], ['p02', 0.0818], ['p03', 0.0182], ['p10', 0.0682], ['p11', 0.2727], ['p12', 0.1364], ['p20', 0.1364], ['p21', 0.1818], ['p30', 0.0455]]) },
      steps: [P(String.raw`Cặp $(x,y)$ có thể có: $x,y\ge0$, $x+y\le3$ (số bi đỏ còn lại là $3-x-y$). Tổng số cách lấy 3 bi: $C_{12}^3=220$.`),
        P(String.raw`$P(X=x,Y=y)=\dfrac{C_5^x\,C_4^y\,C_3^{3-x-y}}{220}$. Ví dụ $P(1,1)=\dfrac{5\cdot4\cdot3}{220}=\dfrac{60}{220}$; $P(0,0)=\dfrac{C_3^3}{220}=\dfrac1{220}$; $P(3,0)=\dfrac{C_5^3}{220}=\dfrac{10}{220}$.`),
        P('Lập đủ 10 ô như trên rồi kiểm tra tổng bằng 1: $1+12+18+4+15+60+30+30+40+10=220$ ✓.')],
      pitfalls: [P('Ô $(x,y)$ với $x+y>3$ có xác suất 0; đừng quên số bi đỏ $C_3^{3-x-y}$.')] }),

    // ---------------------------------------------------------------- liên tục
    ex({ id: '3.8', source: { ref: 'Bài tập 3.8' }, tag: 'bivar-cont', difficulty: 1,
      prompt: P('$f_{X,Y}(x,y)=kx$ nếu $0<y<x<1$, bằng 0 nếu trái lại. (a) Tìm $k$. (b) $X$ và $Y$ có độc lập không?'),
      answer: { final: P(String.raw`(a) $k=3$. (b) Không độc lập: $f_X(x)=3x^2$, $f_Y(y)=\tfrac32(1-y^2)$ và $f_X(x)f_Y(y)\ne f_{X,Y}(x,y)$; miền $\{0<y<x<1\}$ cũng không phải hình chữ nhật.`),
        checks: ck([['k', 3], ['indep', 0, 0]]) },
      steps: [P(String.raw`$1=\int_0^1\!\!\int_0^xkx\,dy\,dx=k\int_0^1x^2dx=\dfrac k3\Rightarrow k=3$.`),
        P(String.raw`Mật độ biên (như Ví dụ 11 của slide): $f_X(x)=3x^2$ $(0<x<1)$; $f_Y(y)=\int_y^13x\,dx=\dfrac32(1-y^2)$ $(0<y<1)$.`),
        P(String.raw`Ví dụ tại $(x,y)=(0{,}5;0{,}8)$: $f_{X,Y}=0$ (vì $y>x$) nhưng $f_X(0{,}5)f_Y(0{,}8)>0$ ⇒ không độc lập.`)] }),

    ex({ id: '3.9', source: { ref: 'Bài tập 3.9' }, tag: 'bivar-cont', difficulty: 3,
      prompt: P(String.raw`$f_{X,Y}(x,y)=k\Bigl(x^2+\dfrac{xy}2\Bigr)$ nếu $0<x<1$, $0<y<2$; bằng 0 nếu trái lại. (a) Tìm $k$. (b) Tìm hàm phân phối đồng thời của $X$ và $Y$.`),
      answer: { final: P(String.raw`(a) $k=\dfrac67$. (b) $F(x,y)=0$ nếu $x\le0$ hoặc $y\le0$; $F=\dfrac{2x^3y}7+\dfrac{3x^2y^2}{28}$ nếu $0<x<1$, $0<y<2$; $F=\dfrac{2y}7+\dfrac{3y^2}{28}$ nếu $x\ge1$, $0<y<2$; $F=\dfrac{4x^3}7+\dfrac{3x^2}7$ nếu $0<x<1$, $y\ge2$; $F=1$ nếu $x\ge1$, $y\ge2$.`),
        checks: ck([['k', 0.8571], ['F_half_1', 0.0625], ['F_1_1', 0.3929], ['F_half_3', 0.1786], ['F_1_2', 1]]) },
      steps: [P(String.raw`$1=k\int_0^1\!\!\int_0^2\Bigl(x^2+\dfrac{xy}2\Bigr)dy\,dx=k\int_0^1(2x^2+x)dx=k\Bigl(\dfrac23+\dfrac12\Bigr)=\dfrac{7k}6\Rightarrow k=\dfrac67$.`),
        P(String.raw`Với $0<x<1,\ 0<y<2$: $F(x,y)=\dfrac67\int_0^x\!\!\int_0^y\Bigl(u^2+\dfrac{uv}2\Bigr)dv\,du=\dfrac67\Bigl(\dfrac{x^3y}3+\dfrac{x^2y^2}8\Bigr)=\dfrac{2x^3y}7+\dfrac{3x^2y^2}{28}$.`),
        P(String.raw`Các miền còn lại: lấy $x\to1$ (khi $x\ge1$) và/hoặc $y\to2$ (khi $y\ge2$) trong công thức trên; $F=1$ khi $x\ge1$ và $y\ge2$; $F=0$ khi $x\le0$ hoặc $y\le0$.`),
        P('Kiểm tra: $F(0{,}5;1)=\\dfrac{2(0{,}125)}7+\\dfrac{3(0{,}25)}{28}=0{,}0625$; $F(1;1)=\\dfrac27+\\dfrac3{28}=0{,}3929$.')],
      pitfalls: [P('Quên các trường hợp "tràn miền" ($x\\ge1$ hoặc $y\\ge2$) là lỗi hay gặp: $F$ phải liên tục và tiến tới 1.')] }),

    ex({ id: '3.10', source: { ref: 'Bài tập 3.10' }, tag: 'bivar-cont', difficulty: 3, flag: 'ambiguous',
      note: 'Đề ghi "hình chữ nhật O(0,0); A(0,1); B(1,2); D(2,0)" nhưng bốn điểm này không tạo thành hình chữ nhật. Mình đọc là O(0,0), A(0,1), B(2,1), D(2,0), tức hình chữ nhật [0,2]×[0,1] (khả năng đổi chỗ tọa độ của B). Nếu đề thật là hình khác thì cần tích phân lại trên miền đó.',
      prompt: P(String.raw`$f_{X,Y}(x,y)=\dfrac1{6\pi}$ nếu $\dfrac{x^2}9+\dfrac{y^2}4<1$, bằng 0 nếu trái lại. (a) Tìm mật độ biên của $X$ và của $Y$. (b) Tìm xác suất để $(X,Y)$ nằm trong hình chữ nhật $O(0,0)$; $A(0,1)$; $B(1,2)$; $D(2,0)$ (xem ghi chú).`),
      answer: { final: P(String.raw`(a) $f_X(x)=\dfrac{2}{3\pi}\sqrt{1-\dfrac{x^2}9}$ với $|x|<3$; $f_Y(y)=\dfrac1\pi\sqrt{1-\dfrac{y^2}4}$ với $|y|<2$. (b) Hình chữ nhật $[0,2]\times[0,1]$ nằm trọn trong elip (đỉnh $(2;1)$: $\tfrac49+\tfrac14<1$) nên $P=\dfrac{2\cdot1}{6\pi}=\dfrac1{3\pi}\approx0{,}1061$.`),
        checks: ck([['fX0', 0.2122], ['fX1', 0.2001], ['fY0', 0.3183], ['fY1', 0.2757], ['p_rect', 0.1061]]) },
      steps: [P(String.raw`Elip có bán trục 3 và 2, diện tích $\pi\cdot3\cdot2=6\pi$ nên mật độ hằng $\dfrac1{6\pi}$ đã chuẩn hóa (đúng là phân phối đều trên elip).`),
        P(String.raw`<strong>(a)</strong> Với $|x|<3$: $y$ chạy từ $-2\sqrt{1-x^2/9}$ đến $2\sqrt{1-x^2/9}$ (độ dài $4\sqrt{1-x^2/9}$) ⇒ $f_X(x)=\dfrac{4\sqrt{1-x^2/9}}{6\pi}=\dfrac2{3\pi}\sqrt{1-\dfrac{x^2}9}$. Với $|y|<2$: $x$ dài $6\sqrt{1-y^2/4}$ ⇒ $f_Y(y)=\dfrac1\pi\sqrt{1-\dfrac{y^2}4}$.`),
        P(String.raw`<strong>(b)</strong> Trong vùng mật độ hằng, $P=\dfrac{\text{diện tích phần giao}}{6\pi}$. Với $[0,2]\times[0,1]$ phần giao là cả hình chữ nhật (diện tích 2) ⇒ $P=\dfrac2{6\pi}=\dfrac1{3\pi}\approx0{,}1061$.`)] }),

    ex({ id: '3.11', source: { ref: 'Bài tập 3.11' }, tag: 'bivar-cont', difficulty: 3,
      prompt: P(String.raw`$f_{X,Y}(x,y)=kx^2$ nếu $-1\le x\le1$, $0\le y\le x^2$; bằng 0 nếu trái lại. (a) Tìm $k$. (b) Tìm $f_X(x)$, $f_Y(y)$. (c) Tính $P\bigl(Y\le\tfrac14\bigr)$.`),
      answer: { final: P(String.raw`(a) $k=\dfrac52$. (b) $f_X(x)=\dfrac52x^4$ $(-1\le x\le1)$; $f_Y(y)=\dfrac53\bigl(1-y^{3/2}\bigr)$ $(0\le y\le1)$. (c) $P(Y\le\tfrac14)=\dfrac53\Bigl(\dfrac14-\dfrac25\cdot\dfrac1{32}\Bigr)=\dfrac{19}{48}\approx0{,}3958$.`),
        checks: ck([['k', 2.5], ['fX_half', 0.1562], ['fY_quarter', 1.4583], ['p_le_quarter', 0.3958]]) },
      steps: [P(String.raw`<strong>(a)</strong> $1=\int_{-1}^1\!\!\int_0^{x^2}kx^2\,dy\,dx=k\int_{-1}^1x^4dx=\dfrac{2k}5\Rightarrow k=\dfrac52$.`),
        P(String.raw`<strong>(b)</strong> $f_X(x)=\int_0^{x^2}\dfrac52x^2dy=\dfrac52x^4$. Với $0\le y\le1$: điều kiện $y\le x^2\iff|x|\ge\sqrt y$, nên $f_Y(y)=\int_{|x|\ge\sqrt y}\dfrac52x^2dx=2\cdot\dfrac52\cdot\dfrac{1-y^{3/2}}3=\dfrac53(1-y^{3/2})$.`),
        P(String.raw`<strong>(c)</strong> $P(Y\le\tfrac14)=\int_0^{1/4}\dfrac53(1-y^{3/2})dy=\dfrac53\Bigl[y-\dfrac25y^{5/2}\Bigr]_0^{1/4}=\dfrac53\Bigl(\dfrac14-\dfrac25\cdot\dfrac1{32}\Bigr)=\dfrac{19}{48}$.`)],
      pitfalls: [P('Khi tìm $f_Y$ phải đổi biến miền: từ $0\\le y\\le x^2$ sang $|x|\\ge\\sqrt y$ (hai nhánh $x$ âm và dương), không chỉ lấy $x\\ge\\sqrt y$.')] }),

    ex({ id: '3.12', source: { ref: 'Bài tập 3.12' }, tag: 'bivar-cond', difficulty: 3,
      prompt: P(String.raw`$f_{X,Y}(x,y)=\dfrac1x$ nếu $0<y<x<1$, bằng 0 nếu trái lại. (a) Tìm mật độ biên của $X$ và của $Y$. (b) Tìm mật độ có điều kiện $f_1(x|y)$ và $f_2(y|x)$.`),
      answer: { final: P(String.raw`(a) $f_X(x)=1$ $(0<x<1)$ — $X$ phân phối đều; $f_Y(y)=-\ln y$ $(0<y<1)$. (b) $f_1(x|y)=\dfrac{1}{-x\ln y}$ với $y<x<1$; $f_2(y|x)=\dfrac1x$ với $0<y<x$ ($Y$ đều trên $(0;x)$ khi biết $X=x$).`),
        checks: ck([['fX_any', 1], ['fY_half', 0.6931], ['f1_08_05', 1.8034], ['f2_03_08', 1.25]]) },
      steps: [P(String.raw`$f_X(x)=\int_0^x\dfrac1x\,dy=1$ với $0<x<1$. $f_Y(y)=\int_y^1\dfrac1x\,dx=-\ln y$ với $0<y<1$ (kiểm tra: $\int_0^1(-\ln y)dy=1$).`),
        P(String.raw`$f_1(x|y)=\dfrac{f(x,y)}{f_Y(y)}=\dfrac{1/x}{-\ln y}$ với $y<x<1$. $f_2(y|x)=\dfrac{f(x,y)}{f_X(x)}=\dfrac1x$ với $0<y<x$.`),
        P(String.raw`Kiểm tra giá trị: $f_Y(0{,}5)=\ln2\approx0{,}6931$; $f_1(0{,}8|0{,}5)=\dfrac1{0{,}8\cdot0{,}6931}\approx1{,}8034$; $f_2(0{,}3|0{,}8)=1{,}25$.`)] }),

    ex({ id: '3.13', source: { ref: 'Bài tập 3.13' }, tag: 'bivar-func', difficulty: 3,
      prompt: P(String.raw`Thời gian hoạt động $X$ của một linh kiện có phân phối mũ: $f_X(x)=\lambda e^{-\lambda x}$, $x>0$. (a) Tìm hàm phân phối của thời gian hoạt động của mạng gồm 2 linh kiện loại trên (độc lập) mắc song song / mắc nối tiếp. (b) Tính kỳ vọng và phương sai của thời gian hoạt động của mạng đó.`),
      answer: { final: P(String.raw`Nối tiếp: mạng hỏng khi một linh kiện hỏng ⇒ $T=\min$: $F(x)=1-e^{-2\lambda x}$ (mũ tham số $2\lambda$), $E=\dfrac1{2\lambda}$, $V=\dfrac1{4\lambda^2}$. Song song: mạng hỏng khi cả hai hỏng ⇒ $T=\max$: $F(x)=(1-e^{-\lambda x})^2$, $E=\dfrac3{2\lambda}$, $V=\dfrac5{4\lambda^2}$. (Kiểm tra với $\lambda=1$: $F_{nt}(1)=0{,}8647$, $F_{ss}(1)=0{,}3996$.)`),
        checks: ck([['Fs1', 0.8647], ['Fp1', 0.3996], ['Es', 0.5], ['Vs', 0.25], ['Ep', 1.5], ['Vp', 1.25]]) },
      steps: [P(String.raw`Hàm phân phối của một linh kiện: $F_X(x)=1-e^{-\lambda x}$ $(x>0)$. Hai linh kiện độc lập, cùng phân phối.`),
        P(String.raw`<strong>Nối tiếp:</strong> $P(\min>x)=P(X_1>x)P(X_2>x)=e^{-2\lambda x}$ ⇒ $F_{\min}(x)=1-e^{-2\lambda x}$, tức $\min\sim Exp(2\lambda)$ ⇒ $E=\dfrac1{2\lambda}$, $V=\dfrac1{4\lambda^2}$.`),
        P(String.raw`<strong>Song song:</strong> $F_{\max}(x)=P(X_1<x)P(X_2<x)=(1-e^{-\lambda x})^2=1-2e^{-\lambda x}+e^{-2\lambda x}$, mật độ $f=2\lambda e^{-\lambda x}-2\lambda e^{-2\lambda x}$. $E=\int xf=\dfrac2\lambda-\dfrac1{2\lambda}=\dfrac3{2\lambda}$; $E(\max^2)=\dfrac4{\lambda^2}-\dfrac1{2\lambda^2}=\dfrac7{2\lambda^2}$ ⇒ $V=\dfrac7{2\lambda^2}-\dfrac9{4\lambda^2}=\dfrac5{4\lambda^2}$.`)],
      pitfalls: [P('Nhớ: mắc nối tiếp ↔ min (hỏng khi một cái hỏng); mắc song song ↔ max (hỏng khi cả hai hỏng).')] }),

    ex({ id: '3.14', source: { ref: 'Bài tập 3.14' }, tag: 'bivar-func', difficulty: 3,
      prompt: P(String.raw`$X$ và $Y$ độc lập, cùng phân phối đều trên $[0,2]$. (a) Tìm hàm phân phối của $Z=X+Y$, $T=XY$, $U=X-Y$. (b) Tính $P(-1\le Y-X\le1)$.`),
      answer: { final: P(String.raw`(a) $F_Z(z)=\dfrac{z^2}8$ $(0\le z<2)$, $1-\dfrac{(4-z)^2}8$ $(2\le z<4)$. $F_T(t)=\dfrac t4\Bigl(1+\ln\dfrac4t\Bigr)$ $(0<t\le4)$. $F_U(u)=\dfrac{(u+2)^2}8$ $(-2\le u<0)$, $1-\dfrac{(2-u)^2}8$ $(0\le u<2)$ (và 0 / 1 ngoài các miền). (b) $P=F_U(1)-F_U(-1)=\dfrac78-\dfrac18=\dfrac34$.`),
        checks: ck([['Fz1', 0.125], ['Fz3', 0.875], ['Ft1', 0.5966], ['Ft2', 0.8466], ['Fu_m1', 0.125], ['Fu_1', 0.875], ['p_diff', 0.75]]) },
      steps: [P(String.raw`Mật độ đồng thời $f=\dfrac14$ trên hình vuông $[0,2]^2$ (diện tích 4). $F_W(w)=\dfrac{\text{diện tích phần của hình vuông thỏa }g<w}4$.`),
        P(String.raw`<strong>$Z=X+Y$:</strong> $0\le z<2$: phần $x+y<z$ là tam giác diện tích $\dfrac{z^2}2$ ⇒ $F_Z=\dfrac{z^2}8$. $2\le z<4$: phần bù là tam giác diện tích $\dfrac{(4-z)^2}2$ ⇒ $F_Z=1-\dfrac{(4-z)^2}8$.`),
        P(String.raw`<strong>$T=XY$:</strong> với $0<t\le4$: $P(XY<t)=1-P(XY\ge t)$; diện tích $\{xy<t\}=\dfrac t2\cdot2\,$ cho $x\le\dfrac t2$ cộng $\int_{t/2}^2\dfrac tx\,dx=t\ln\dfrac4t$, tổng $=t+t\ln\dfrac4t$ ⇒ $F_T(t)=\dfrac t4\Bigl(1+\ln\dfrac4t\Bigr)$.`),
        P(String.raw`<strong>$U=X-Y$:</strong> đối xứng, $F_U(u)=\dfrac{(u+2)^2}8$ với $-2\le u<0$ (tam giác góc) và $1-\dfrac{(2-u)^2}8$ với $0\le u<2$.`),
        P(String.raw`<strong>(b)</strong> $P(-1\le Y-X\le1)=P(|U|\le1)=F_U(1)-F_U(-1)=\dfrac78-\dfrac18=\dfrac34$ (hoặc: hình vuông trừ hai tam giác góc mỗi cái diện tích $\dfrac12$: $\dfrac{4-1}4=\dfrac34$).`)],
      pitfalls: [P('$F_T$ không phải đa thức: có $\\ln$; hãy kiểm tra $F_T(4)=1$ và $F_T(1)=\\dfrac14(1+\\ln4)\\approx0{,}5966$.')] }),

    ex({ id: '3.15', source: { ref: 'Bài tập 3.15' }, tag: 'bivar-uniform', difficulty: 2,
      prompt: P(String.raw`A và B hẹn gặp nhau tại cổng trường trong khoảng 7h00–8h00. $X$, $Y$ là thời điểm đến của A và B, độc lập, cùng phân phối đều trên $[7;8]$. (a) Tìm hàm phân phối đồng thời của $X,Y$. (b) Chỉ đợi nhau tối đa 10 phút: tìm xác suất hai người gặp nhau.`),
      answer: { final: P(String.raw`(a) $F(x,y)=(x-7)(y-7)$ với $7\le x,y\le8$ (và $F_X(x)F_Y(y)$ với các miền tràn: $F=1$ khi $x\ge8,y\ge8$; $F=0$ khi $x\le7$ hoặc $y\le7$). (b) $P(|X-Y|\le\tfrac16)=1-\Bigl(\dfrac56\Bigr)^2=\dfrac{11}{36}\approx0{,}3056$.`),
        checks: ck([['F_half_half', 0.25], ['p_meet', 0.3056]]) },
      steps: [P(String.raw`Độc lập nên $F(x,y)=F_X(x)F_Y(y)$, với $F_X(x)=x-7$ trên $[7,8]$.`),
        P(String.raw`Gặp nhau $\iff|X-Y|\le10\text{ phút}=\dfrac16\text{ giờ}$.`),
        P(String.raw`Điểm $(X,Y)$ phân phối đều trên hình vuông cạnh 1. Phần $|X-Y|>\dfrac16$ gồm hai tam giác vuông cạnh $\dfrac56$, tổng diện tích $2\cdot\dfrac12\Bigl(\dfrac56\Bigr)^2=\dfrac{25}{36}$.`),
        P(String.raw`$P=1-\dfrac{25}{36}=\dfrac{11}{36}\approx0{,}3056$.`)],
      pitfalls: [P('Đổi đơn vị: miền là $[7;8]$ <em>giờ</em> nên 10 phút là $\\dfrac16$, không phải $10$.')] }),

    ex({ id: '3.16', source: { ref: 'Bài tập 3.16' }, tag: 'bivar-func', difficulty: 3,
      prompt: P(String.raw`$X,Y$ độc lập, $X\sim N(5;1^2)$, $Y\sim N(3;(0{,}2)^2)$. Tính (a) $P(X+Y<5{,}5)$; (b) $P(X<Y)$ và $P(X>2Y)$; (c) $P(X<1;\,Y<1)$.`),
      answer: { final: P(String.raw`(a) $X+Y\sim N(8;1{,}04)$ ⇒ $P=\Phi\Bigl(\dfrac{5{,}5-8}{\sqrt{1{,}04}}\Bigr)\approx0{,}0071$. (b) $X-Y\sim N(2;1{,}04)$ ⇒ $P(X<Y)=\Phi(-1{,}961)\approx0{,}0249$; $X-2Y\sim N(-1;1{,}16)$ ⇒ $P(X>2Y)=1-\Phi(0{,}9285)\approx0{,}1766$. (c) $P=\Phi(-4)\Phi(-10)\approx2{,}4\cdot10^{-28}$ (gần như bằng 0; $\log_{10}P\approx-27{,}62$).`),
        checks: ck([['a', 0.0071], ['b1', 0.0249], ['b2', 0.1766], ['c_log10', -27.6174, 0.01]]) },
      steps: [P(String.raw`Tổ hợp tuyến tính của hai chuẩn độc lập là chuẩn: $aX+bY\sim N(a\mu_1+b\mu_2;\ a^2\sigma_1^2+b^2\sigma_2^2)$.`),
        P(String.raw`<strong>(a)</strong> $X+Y\sim N(8;\ 1+0{,}04)$; $z=\dfrac{5{,}5-8}{1{,}0198}=-2{,}4515$ ⇒ $\Phi(-2{,}4515)\approx0{,}0071$.`),
        P(String.raw`<strong>(b)</strong> $X<Y\iff X-Y<0$, $X-Y\sim N(2;1{,}04)$: $\Phi\Bigl(\dfrac{0-2}{1{,}0198}\Bigr)=\Phi(-1{,}961)\approx0{,}0249$. $X>2Y\iff X-2Y>0$, $X-2Y\sim N(5-6;\ 1+4(0{,}04))=N(-1;1{,}16)$: $P=1-\Phi\Bigl(\dfrac{0+1}{1{,}0770}\Bigr)=1-\Phi(0{,}9285)\approx0{,}1766$.`),
        P(String.raw`<strong>(c)</strong> Độc lập: $P(X<1)P(Y<1)=\Phi\Bigl(\dfrac{1-5}1\Bigr)\Phi\Bigl(\dfrac{1-3}{0{,}2}\Bigr)=\Phi(-4)\Phi(-10)\approx3{,}2\cdot10^{-5}\times7{,}6\cdot10^{-24}$: có thể coi bằng 0.`)],
      pitfalls: [P('Phương sai của $X-2Y$ là $\\sigma_X^2+4\\sigma_Y^2$ (hệ số bình phương, luôn <em>cộng</em>), không phải $\\sigma_X^2-4\\sigma_Y^2$.')] }),

    ex({ id: '3.17', source: { ref: 'Bài tập 3.17' }, tag: 'bivar-cond', difficulty: 3,
      prompt: P(String.raw`Điểm toán $X$ và điểm âm nhạc $Y$ (trong $[0,1]$) có mật độ $f_{X,Y}(x,y)=\dfrac25(2x+3y)$ với $0<x,y<1$, bằng 0 nếu ngược lại. (a) Tỷ lệ sinh viên có điểm toán cao hơn 0,8. (b) Biết điểm âm nhạc là 0,3, tính xác suất điểm toán lớn hơn 0,8. (c) Biết điểm toán là 0,3, tính xác suất điểm âm nhạc lớn hơn 0,8.`),
      answer: { final: P(String.raw`(a) $f_X(x)=\dfrac{4x+3}5$ ⇒ $P(X>0{,}8)=0{,}264$. (b) $f_Y(y)=\dfrac{2+6y}5$; $P(X>0{,}8\mid Y=0{,}3)=\dfrac{\int_{0{,}8}^1\frac25(2x+0{,}9)dx}{0{,}76}=\dfrac{0{,}216}{0{,}76}\approx0{,}2842$. (c) $P(Y>0{,}8\mid X=0{,}3)=\dfrac{\int_{0{,}8}^1\frac25(0{,}6+3y)dy}{0{,}84}=\dfrac{0{,}264}{0{,}84}\approx0{,}3143$.`),
        checks: ck([['a', 0.264], ['b', 0.2842], ['c', 0.3143]]) },
      steps: [P(String.raw`Mật độ biên: $f_X(x)=\int_0^1\dfrac25(2x+3y)dy=\dfrac25\Bigl(2x+\dfrac32\Bigr)=\dfrac{4x+3}5$; $f_Y(y)=\int_0^1\dfrac25(2x+3y)dx=\dfrac{2(1+3y)}5=\dfrac{2+6y}5$.`),
        P(String.raw`<strong>(a)</strong> $P(X>0{,}8)=\int_{0{,}8}^1\dfrac{4x+3}5dx=\dfrac{[2x^2+3x]_{0{,}8}^1}5=\dfrac{5-3{,}68}5=0{,}264$.`),
        P(String.raw`<strong>(b)</strong> $f_Y(0{,}3)=\dfrac{2+1{,}8}5=0{,}76$. $f_{X|Y=0{,}3}(x)=\dfrac{\frac25(2x+0{,}9)}{0{,}76}$. $\int_{0{,}8}^1\dfrac25(2x+0{,}9)dx=\dfrac25[x^2+0{,}9x]_{0{,}8}^1=\dfrac25\cdot0{,}54=0{,}216$ ⇒ $P=\dfrac{0{,}216}{0{,}76}\approx0{,}2842$.`),
        P(String.raw`<strong>(c)</strong> $f_X(0{,}3)=\dfrac{1{,}2+3}5=0{,}84$. $\int_{0{,}8}^1\dfrac25(0{,}6+3y)dy=\dfrac25[0{,}6y+1{,}5y^2]_{0{,}8}^1=\dfrac25\cdot0{,}66=0{,}264$ ⇒ $P=\dfrac{0{,}264}{0{,}84}\approx0{,}3143$.`)],
      pitfalls: [P('Xác suất có điều kiện phải <strong>chia cho mật độ biên</strong> tại điều kiện ($0{,}76$ hoặc $0{,}84$); (a) không có điều kiện nên không chia.')] }),

    ex({ id: '3.18', source: { ref: 'Bài tập 3.18' }, tag: 'bivar-uniform', difficulty: 3, flag: 'ambiguous',
      note: 'Đề không vẽ hình. Mình đặt hệ tọa độ có gốc ở góc tây-nam, trục $x$ chạy về phía đông, trục $y$ chạy về phía bắc, góc vuông ở góc đông-nam: tam giác có đỉnh $(0,0)$, $(200,0)$, $(200,100)$ (bờ nam dài 200 m, bờ đông dài 100 m), miền $0<y<x/2$, $0<x<200$. Nếu đặt hình theo hướng khác thì mật độ biên/điều kiện đổi theo (xác suất ở ý (c) sẽ khác).',
      prompt: P(String.raw`Mảnh đất phẳng hình tam giác vuông, bờ phía nam dài 200 m, bờ phía đông dài 100 m. Hạt giống rơi trên mảnh đất với tọa độ $(X,Y)$ phân bố đều trên tam giác. (a) Tìm $c$ là giá trị của mật độ trong ranh giới mảnh đất. (b) Tìm mật độ biên của $X$ và $Y$. (c) Tìm mật độ của $Y$ biết $X=x$ và tính $P(0{,}1\le Y\le0{,}7\mid X=0{,}5)$.`),
      answer: { final: P(String.raw`(Giả thiết miền $0<y<x/2$, $0<x<200$.) (a) $c=\dfrac1{10000}$. (b) $f_X(x)=\dfrac x{20000}$ $(0<x<200)$; $f_Y(y)=\dfrac{100-y}{5000}$ $(0<y<100)$. (c) $f_{Y|x}(y)=\dfrac2x$ với $0<y<\dfrac x2$ (đều trên $(0;x/2)$); $P(0{,}1\le Y\le0{,}7\mid X=0{,}5)=\dfrac{0{,}25-0{,}1}{0{,}25}=0{,}6$.`),
        checks: ck([['c', 0.0001, 0.00005], ['fX_100', 0.005], ['fY_50', 0.01], ['f_cond_x05', 4], ['p_cond', 0.6]]) },
      steps: [P(String.raw`Diện tích tam giác $=\dfrac12\cdot200\cdot100=10000$ m². Phân phối đều ⇒ $c=\dfrac1{10000}$ trên tam giác.`),
        P(String.raw`$f_X(x)=\int_0^{x/2}c\,dy=\dfrac{cx}2=\dfrac x{20000}$ $(0<x<200)$. $f_Y(y)=\int_{2y}^{200}c\,dx=c(200-2y)=\dfrac{100-y}{5000}$ $(0<y<100)$.`),
        P(String.raw`$f_{Y|x}(y)=\dfrac{c}{cx/2}=\dfrac2x$ với $0<y<\dfrac x2$. Với $x=0{,}5$: mật độ bằng $\dfrac2{0{,}5}=4$ trên $(0;0{,}25)$, $y$ chỉ chạy trong khoảng đó nên $P(0{,}1\le Y\le0{,}7)=P(0{,}1\le Y\le0{,}25)=\dfrac{0{,}15}{0{,}25}=0{,}6$ (cận $0{,}7$ vượt ra ngoài miền nên chỉ lấy đến $0{,}25$).`)],
      pitfalls: [P('Cận trên của $y$ ở ý (c) là $x/2=0{,}25$, không phải $0{,}7$: luôn cắt khoảng đề cho theo miền có mật độ.')] }),
  ]);
})();
