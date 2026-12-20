/* Bài 2.2 — Phân phối xác suất của biến ngẫu nhiên: bảng, hàm phân phối, hàm mật độ, hàm của biến ngẫu nhiên (slide 2.2).
   File này: bài học + các bài RỜI RẠC (2.3, 2.4, 2.9–2.16, 2.19, 2.20; slide k2.6, k2.7). Các bài liên tục của bài này nằm ở 2.2-cont.js.
   Quy ước của slide: F_X(x) = P(X < x) (bất đẳng thức NGẶT). Số liệu kiểm chứng: verify/ch2.py → verify/results/ch2.json. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.2', tag: 'disc-table', kind: 'open', verified: true, pitfalls: [] }, o);
  const CASIO_STAT = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> bật cột tần số (SHIFT → SETUP → Thống kê → Tần số: Bật); MENU → Thống kê → 1 biến; nhập giá trị $x$ vào cột $x$ và xác suất vào cột FREQ (nhận số thập phân); đọc $\bar x=E(X)$; $V(X)=\sigma_x^2$ (dùng $\sigma_x$ chia $n$, không dùng $s_x$) — vì tổng xác suất bằng 1. Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '2.2', chapter: 2, title: 'Phân phối xác suất của biến ngẫu nhiên',
    summary: String.raw`
<h3>1. Biến ngẫu nhiên rời rạc: bảng và hàm phân phối</h3>
<ul>
<li><strong>Bảng phân phối</strong>: các giá trị $x_1<x_2<\dots$ và $p_i=P(X=x_i)\ge0$, $\sum p_i=1$ (dùng để tìm tham số/kiểm tra sau khi lập).</li>
<li><strong>Hàm phân phối (quy ước của slide)</strong>: $F_X(x)=P(X<x)$. Là hàm <em>bậc thang</em>: $F=0$ khi $x\le x_1$; $F=p_1$ khi $x_1<x\le x_2$; $F=p_1+p_2$ khi $x_2<x\le x_3$; …; $F=1$ khi $x>x_n$. <strong>Khoảng bên trái đóng ở đầu mút phải</strong> ($x_1<x\le x_2$).</li>
<li>$P(a\le X<b)=F_X(b)-F_X(a)$.</li>
</ul>
<h3>2. Biến ngẫu nhiên liên tục: hàm mật độ</h3>
<ul>
<li>$f_X(x)\ge0$, $\int_{-\infty}^{+\infty}f_X=1$, $P(a<X<b)=\int_a^bf_X$; $P(X=a)=0$ nên đầu mút không quan trọng.</li>
<li>$F_X(x)=\int_{-\infty}^xf_X(t)\,dt$, $f_X=F_X'$. $F_X$ liên tục, không giảm, $F(-\infty)=0$, $F(+\infty)=1$.</li>
</ul>
<h3>3. Tìm hằng số chưa biết</h3>
<ul>
<li>Cho <em>mật độ</em> $f$ có tham số: dùng $\int f=1$ (và $f\ge0$ — luôn kiểm tra dấu!).</li>
<li>Cho <em>hàm phân phối</em> có tham số: dùng <strong>tính liên tục</strong> tại các điểm gãy (giá trị hai nhánh bằng nhau) và $F(+\infty)=1$, $F(-\infty)=0$. Sau đó thử lại $F$ không giảm.</li>
</ul>
<h3>4. Phân phối của $Y=g(X)$</h3>
<ul>
<li>$X$ rời rạc: giữ nguyên xác suất, đổi giá trị; nếu hai giá trị $x$ cho cùng $y$ thì cộng xác suất.</li>
<li>$X$ liên tục, hai bước: (1) $F_Y(y)=P(g(X)<y)$ <em>đưa về $F_X$</em> (nếu $g$ giảm thì bất đẳng thức đổi chiều); (2) $f_Y=F_Y'$. Chú ý đổi miền: $Y=5X+3$ với $X\in[0,3]$ ⇒ $Y\in[3,18]$.</li>
<li>$Y=\lfloor X\rfloor$ (phần nguyên) là BNN <em>rời rạc</em>: $P(Y=k)=P(k\le X<k+1)$.</li>
</ul>
<h3>5. Lập bảng cho bài nhiều giai đoạn</h3>
<ol>
<li>Viết miền giá trị. 2. Tính $P(X=x_i)$ bằng tổ hợp (hypergeometric) hoặc Bernoulli.</li>
<li>Nếu có <em>chuyển sản phẩm/bi giữa các hộp</em>: phân hệ theo cái được chuyển $B_g$ rồi dùng xác suất đầy đủ $P(Y=y)=\sum_gP(B_g)P(Y=y\mid B_g)$ (như chương 1.4).</li>
<li>Kiểm tra tổng bằng 1 (bắt lỗi tính sai ngay).</li>
</ol>`,
    formulas: [
      { name: 'Hàm phân phối (slide)', tex: String.raw`F_X(x)=P(X<x),\qquad P(a\le X<b)=F_X(b)-F_X(a)`, when: 'Luôn dùng bất đẳng thức NGẶT $X<x$ (khác nhiều sách khác dùng $\\le$).' },
      { name: 'Hàm phân phối rời rạc', tex: String.raw`F_X(x)=\sum_{x_k<x}p_k=\begin{cases}0&x\le x_1\\ p_1&x_1<x\le x_2\\ p_1+p_2&x_2<x\le x_3\\ \vdots\\ 1&x>x_n\end{cases}`, when: 'Đề bảo "viết hàm phân phối của $X$" (liệt kê các khoảng).' },
      { name: 'Mật độ ↔ phân phối', tex: String.raw`F_X(x)=\int_{-\infty}^xf_X(t)\,dt,\qquad f_X(x)=F_X'(x),\qquad \int_{-\infty}^{+\infty}f_X=1`, when: 'Tìm hằng số $k$, tìm $f$ từ $F$ hoặc ngược lại.' },
      { name: 'Hàm của BNN liên tục', tex: String.raw`F_Y(y)=P(g(X)<y),\quad f_Y(y)=F_Y'(y)`, when: 'Đề cho $Y=aX+b$, $Y=X^2$, $Y=\\lfloor X\\rfloor$… và hỏi hàm phân phối / mật độ của $Y$.' },
      { name: 'Siêu bội (lấy không hoàn lại)', tex: String.raw`P(X=k)=\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}`, when: 'Lấy $n$ trong $N$ sản phẩm có $K$ tốt, không hoàn lại.' },
    ],
    examples: [
      { title: 'Ví dụ 7 (slide): máy tính lỗi',
        problem: String.raw`<p>Lô 30 máy tính có 5 máy lỗi. Chọn 3 máy. Lập bảng phân phối của số máy lỗi và hàm phân phối.</p>`,
        solution: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '115/203', '75/203', '25/406', '1/406']]) +
          String.raw`<p>$F_X(x)=0\ (x\le0);\ \dfrac{115}{203}\ (0<x\le1);\ \dfrac{190}{203}\ (1<x\le2);\ \dfrac{405}{406}\ (2<x\le3);\ 1\ (x>3)$. Chú ý $F_X(1)=P(X<1)=P(X=0)$ (đầu mút trái không tính).</p>` },
      { title: 'Ví dụ 12 (slide): tìm $A,B$ từ hàm phân phối',
        problem: String.raw`<p>$F_X(x)=0\ (x\le0)$; $A+3x^2-Bx^3\ (0<x\le1)$; $1\ (x>1)$. Tìm $A,B$ và $P(0{,}5<X<1)$.</p>`,
        solution: String.raw`<p>Liên tục tại $0$: $A=0$. Liên tục tại $1$: $A+3-B=1\Rightarrow B=2$. $F=3x^2-2x^3$. $P(0{,}5<X<1)=F(1)-F(0{,}5)=1-0{,}5=0{,}5$. (Slide có dòng viết nhầm "$A=2,B=0$" khi thử lại; đúng là $A=0,B=2$.)</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '2.3', source: { ref: 'Bài tập 2.3' }, difficulty: 2,
      prompt: P('Chùm chìa khóa gồm 4 chiếc giống nhau, chỉ có một chiếc mở được cửa. Người ta thử ngẫu nhiên từng chiếc (chiếc đã thử không thử lại) cho đến khi mở được cửa. Gọi $X$ là số lần thử. (a) Tìm phân phối xác suất của $X$. (b) Viết hàm phân phối của $X$. (c) Tìm kỳ vọng và phương sai của $X$.'),
      answer: { final: P(String.raw`(a) $P(X=k)=\dfrac14$, $k=1,2,3,4$. (b) $F_X(x)=0\ (x\le1);\ \dfrac14\ (1<x\le2);\ \dfrac12\ (2<x\le3);\ \dfrac34\ (3<x\le4);\ 1\ (x>4)$. (c) $E(X)=2{,}5$, $V(X)=E(X^2)-6{,}25=7{,}5-6{,}25=1{,}25$.`),
        checks: ck([['p1', 0.25], ['p2', 0.25], ['p3', 0.25], ['p4', 0.25], ['E', 2.5], ['V', 1.25], ['F2', 0.25], ['F4', 0.75], ['F5', 1]]) },
      casio: CASIO_STAT,
      steps: [P(String.raw`Chiếc mở được có thể nằm ở vị trí $1,2,3,4$ trong thứ tự thử, đồng khả năng ⇒ $P(X=k)=\frac14$ (hoặc $P(X=2)=\frac34\cdot\frac13$, …).`),
        P(String.raw`(b) Đầu mút phải thuộc khoảng: ví dụ $F(2)=P(X<2)=P(X=1)=\frac14$, $F(4)=P(X<4)=\frac34$, $F(5)=1$.`),
        P(String.raw`(c) $E(X)=\frac{1+2+3+4}4=2{,}5$; $E(X^2)=\frac{1+4+9+16}4=7{,}5$ ⇒ $V=1{,}25$.`)],
      pitfalls: [P('Viết $F(2)=\\frac12$ (theo quy ước $P(X\\le2)$ của sách khác). Slide MI2020 dùng $P(X<x)$ nên $F(2)=\\frac14$.')] }),

    ex({ id: '2.4', source: { ref: 'Bài tập 2.4' }, difficulty: 3,
      prompt: P('Một xạ thủ có 5 viên đạn, bắn vào bia và dừng khi có 2 viên trúng bia hoặc hết đạn. Xác suất trúng ở mỗi lần bắn là $0{,}4$. Gọi $X$ là số đạn cần bắn. (a) Tìm phân phối xác suất của $X$. (b) Tìm kỳ vọng, phương sai và viết hàm phân phối của $X$.'),
      answer: { final: P(String.raw`(a) $X\in\{2,3,4,5\}$: $P(2)=0{,}16$; $P(3)=0{,}192$; $P(4)=0{,}1728$; $P(5)=0{,}4752$. (b) $E(X)=3{,}9632$; $V(X)\approx1{,}3059$. $F(x)=0\ (x\le2);\ 0{,}16\ (2<x\le3);\ 0{,}352\ (3<x\le4);\ 0{,}5248\ (4<x\le5);\ 1\ (x>5)$.`),
        checks: ck([['p2', 0.16], ['p3', 0.192], ['p4', 0.1728], ['p5', 0.4752], ['E', 3.9632], ['V', 1.3059], ['F3', 0.16], ['F5', 0.5248], ['F6', 1]]) },
      steps: [P(String.raw`$X=2$: hai lần đầu đều trúng: $0{,}4^2=0{,}16$. $X=3$: trong 2 lần đầu có đúng 1 trúng, lần 3 trúng: $2\cdot0{,}4\cdot0{,}6\cdot0{,}4=0{,}192$. $X=4$: trong 3 lần đầu đúng 1 trúng, lần 4 trúng: $3\cdot0{,}4\cdot0{,}6^2\cdot0{,}4=0{,}1728$.`),
        P(String.raw`$X=5$: <em>không</em> cần lần thứ năm trúng: nó xảy ra khi sau 4 lần bắn có <em>chưa đủ 2</em> viên trúng (hết đạn thì dừng). $P(X=5)=0{,}6^4+4\cdot0{,}4\cdot0{,}6^3=0{,}1296+0{,}3456=0{,}4752$. Kiểm tra: $1-0{,}16-0{,}192-0{,}1728=0{,}4752$ ✓.`),
        P(String.raw`$E(X)=2(0{,}16)+3(0{,}192)+4(0{,}1728)+5(0{,}4752)=3{,}9632$. $E(X^2)=4(0{,}16)+9(0{,}192)+16(0{,}1728)+25(0{,}4752)=17{,}0128$ ⇒ $V=17{,}0128-3{,}9632^2\approx1{,}3059$.`)],
      pitfalls: [P('Đặt $P(X=5)=\\binom41 0{,}4\\cdot0{,}6^3\\cdot0{,}4$ (đòi viên thứ 5 phải trúng): sai vì hết đạn là dừng, không cần trúng.')] }),

    ex({ id: '2.9', source: { ref: 'Bài tập 2.9' }, difficulty: 2,
      prompt: P('Có 5 sản phẩm gồm 4 chính phẩm và 1 phế phẩm. Lấy ra lần lượt hai sản phẩm (không hoàn lại). (a) Gọi $X$ là "số chính phẩm gặp phải". Lập bảng phân phối xác suất của $X$, tính $E(X)$ và $V(X)$. (b) Gọi $Y$ là "số phế phẩm gặp phải". Lập hệ thức giữa $X$ và $Y$.'),
      answer: { final: P(String.raw`(a) $X\in\{1,2\}$: $P(X=1)=\dfrac{\binom11\binom41}{\binom52}=0{,}4$, $P(X=2)=\dfrac{\binom42}{\binom52}=0{,}6$; $E(X)=1{,}6$; $V(X)=0{,}24$. (b) $X+Y=2$, tức $Y=2-X$.`),
        checks: ck([['p1', 0.4], ['p2', 0.6], ['E', 1.6], ['V', 0.24]]) },
      steps: [P(String.raw`Lấy 2 trong 5 sản phẩm nên $X\ge1$ (chỉ có 1 phế phẩm). $E(X^2)=1(0{,}4)+4(0{,}6)=2{,}8$; $V=2{,}8-1{,}6^2=0{,}24$.`),
        P(String.raw`(b) Hai sản phẩm lấy ra gồm chính phẩm và phế phẩm ⇒ $X+Y=2$. Suy ra $E(Y)=0{,}4$, $V(Y)=V(X)=0{,}24$.`)] }),

    ex({ id: '2.10', tag: 'disc-moments', source: { ref: 'Bài tập 2.10' }, difficulty: 3,
      prompt: P('Đặt ngẫu nhiên 10 thẻ (5 đỏ, 5 xanh) vào 10 phong bì (5 đỏ, 5 xanh), mỗi phong bì một thẻ. Gọi $X$ là số phong bì chứa một thẻ cùng màu. Tính: (a) $P(X=1)$; (b) $E(X)$.'),
      answer: { final: P(String.raw`(a) $P(X=1)=0$. (b) $E(X)=5$.`), checks: ck([['p1', 0, 0], ['E', 5, 0.0005]]) },
      steps: [P(String.raw`Gọi $k$ là số thẻ đỏ nằm trong phong bì đỏ. Phong bì đỏ có 5 chỗ nên $5-k$ chỗ còn lại của chúng chứa thẻ xanh; $5-k$ thẻ đỏ còn lại phải nằm trong phong bì xanh, và $5-(5-k)=k$ chỗ còn lại của phong bì xanh chứa thẻ xanh.`),
        P(String.raw`Số phong bì "cùng màu" $=k+k=2k$ — luôn là số <em>chẵn</em> ⇒ $P(X=1)=0$.`),
        P(String.raw`(b) <strong>Cách nhanh</strong> (tuyến tính kỳ vọng): $X=\sum_{i=1}^{10}I_i$ với $I_i=1$ nếu phong bì $i$ chứa thẻ cùng màu; $P(I_i=1)=\dfrac12$ (mỗi phong bì nhận một thẻ ngẫu nhiên, 5 đỏ/5 xanh) ⇒ $E(X)=10\cdot\dfrac12=5$.`)],
      pitfalls: [P('Tính $E(X)$ qua bảng phân phối dài dòng; dùng chỉ số $I_i$ và tính chất cộng của kỳ vọng sẽ gọn (không cần độc lập).')] }),

    ex({ id: '2.11', source: { ref: 'Bài tập 2.11' }, difficulty: 3,
      prompt: P('Kiện I có 3 sản phẩm tốt và 2 xấu; kiện II có 2 sản phẩm tốt và 3 xấu. Lấy ngẫu nhiên 2 sản phẩm từ kiện I và 1 sản phẩm từ kiện II. Lập bảng phân phối xác suất cho biến ngẫu nhiên chỉ số sản phẩm tốt trong 3 sản phẩm lấy ra.'),
      answer: { final: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '0,06', '0,40', '0,42', '0,12']]) + P(String.raw`$E(X)=1{,}6$, $V(X)=0{,}6$ (kiểm tra: $E=E_I+E_{II}=1{,}2+0{,}4$).`),
        checks: ck([['p0', 0.06], ['p1', 0.4], ['p2', 0.42], ['p3', 0.12], ['E', 1.6], ['V', 0.6]]) },
      steps: [P(String.raw`$G_1$ (số tốt lấy từ kiện I): $P(0)=\dfrac{\binom22}{\binom52}=0{,}1$, $P(1)=\dfrac{3\cdot2}{10}=0{,}6$, $P(2)=\dfrac{\binom32}{10}=0{,}3$. $G_2$ (từ kiện II): tốt $0{,}4$, xấu $0{,}6$. Hai việc lấy độc lập, $X=G_1+G_2$.`),
        P(String.raw`$P(X=0)=0{,}1\cdot0{,}6=0{,}06$; $P(X=1)=0{,}1\cdot0{,}4+0{,}6\cdot0{,}6=0{,}40$; $P(X=2)=0{,}6\cdot0{,}4+0{,}3\cdot0{,}6=0{,}42$; $P(X=3)=0{,}3\cdot0{,}4=0{,}12$. Tổng $=1$ ✓.`)] }),

    ex({ id: '2.12', tag: 'disc-multistage', source: { ref: 'Bài tập 2.12' }, difficulty: 3,
      prompt: P('Kiện thứ nhất có 8 sản phẩm tốt và 2 sản phẩm xấu; kiện thứ hai có 5 sản phẩm tốt và 3 sản phẩm xấu. Lấy ngẫu nhiên 2 sản phẩm từ kiện I bỏ sang kiện II, sau đó từ kiện II lấy ngẫu nhiên ra 2 sản phẩm. Lập bảng phân phối xác suất của số sản phẩm tốt trong 2 sản phẩm lấy ra từ kiện II.'),
      answer: { final: tbl(['$Y$', '0', '1', '2'], [['$P$', '190/2025 ≈ 0,0938', '997/2025 ≈ 0,4923', '838/2025 ≈ 0,4138']]) + P(String.raw`$E(Y)=1{,}32$.`),
        checks: ck([['p0', 0.0938], ['p1', 0.4923], ['p2', 0.4138], ['E', 1.32]]) },
      steps: [P(String.raw`Hệ đầy đủ theo số sản phẩm tốt $g$ chuyển sang kiện II: $P(g=0)=\dfrac{\binom22}{45}=\dfrac1{45}$, $P(g=1)=\dfrac{8\cdot2}{45}=\dfrac{16}{45}$, $P(g=2)=\dfrac{\binom82}{45}=\dfrac{28}{45}$.`),
        P(String.raw`Kiện II lúc này có 10 sản phẩm, trong đó $5+g$ sản phẩm tốt. $P(Y=y\mid g)=\dfrac{\binom{5+g}y\binom{5-g}{2-y}}{45}$.`),
        tbl(['$g$', '$P(g)$', '$P(Y=0\\mid g)$', '$P(Y=1\\mid g)$', '$P(Y=2\\mid g)$'], [['0', '1/45', '10/45', '25/45', '10/45'], ['1', '16/45', '6/45', '24/45', '15/45'], ['2', '28/45', '3/45', '21/45', '21/45']]),
        P(String.raw`$P(Y=0)=\dfrac{1\cdot10+16\cdot6+28\cdot3}{45^2}=\dfrac{190}{2025}$; $P(Y=1)=\dfrac{25+384+588}{2025}=\dfrac{997}{2025}$; $P(Y=2)=\dfrac{10+240+588}{2025}=\dfrac{838}{2025}$. Tổng $=\dfrac{2025}{2025}$ ✓.`)],
      pitfalls: [P('Quên rằng kiện II sau khi nhận thêm 2 sản phẩm có 10 sản phẩm (mẫu số $\\binom{10}2$), không phải $\\binom82$.')] }),

    ex({ id: '2.13', source: { ref: 'Bài tập 2.13' }, difficulty: 2,
      prompt: P('Gieo hai con xúc xắc đồng chất 5 lần; $X$ là số lần xuất hiện hai mặt 6. (a) Tính xác suất của sự kiện số lần xuất hiện hai mặt 6 ít nhất là 2. (b) Tính $E(X)$, $V(X)$. (c) Viết hàm phân phối $F_X(x)$.'),
      answer: { final: P(String.raw`$X\sim B(5;\tfrac1{36})$. (a) $1-\left(\tfrac{35}{36}\right)^5-5\cdot\tfrac1{36}\left(\tfrac{35}{36}\right)^4\approx0{,}00730$. (b) $E(X)=\dfrac5{36}\approx0{,}1389$, $V(X)=5\cdot\dfrac1{36}\cdot\dfrac{35}{36}\approx0{,}1350$. (c) $F(x)=0\ (x\le0);\ 0{,}8686\ (0<x\le1);\ 0{,}9927\ (1<x\le2);\ 0{,}99979\ (2<x\le3);\ 0{,}999997\ (3<x\le4);\ \approx1\ (4<x\le5);\ 1\ (x>5)$.`),
        checks: ck([['pge2', 0.0073, 0.0001], ['E', 0.1389], ['V', 0.1350], ['F2', 0.9927, 0.0001], ['F3', 0.99979, 0.00001], ['F6', 1, 0.0000001]]) },
      steps: [P(String.raw`Hai mặt 6 trong một lần gieo: $p=\frac16\cdot\frac16=\frac1{36}$. 5 lần độc lập ⇒ $X\sim B(5;\frac1{36})$.`),
        P(String.raw`(a) Phần bù: $P(X\ge2)=1-P(X=0)-P(X=1)=1-0{,}8686-0{,}1241$. (c) $F(x)=P(X<x)$: ví dụ $F(1)=P(X=0)=0{,}8686$, $F(2)=P(X\le1)=0{,}9927$.`)],
      pitfalls: [P('Lấy $p=\\frac16$ (chỉ một con ra 6) hoặc $p=\\frac2{36}$.')] }),

    ex({ id: '2.14', source: { ref: 'Bài tập 2.14' }, difficulty: 2,
      prompt: P('Một thanh niên vào cửa hàng thấy 5 máy thu thanh giống nhau và đề nghị thử lần lượt các máy đến khi chọn được máy tốt thì mua; nếu cả 5 lần đều xấu thì thôi. Xác suất một máy xấu là $0{,}6$, các máy xấu/tốt độc lập. Gọi $X$ là số lần thử. Lập bảng phân phối xác suất của $X$.'),
      answer: { final: tbl(['$X$', '1', '2', '3', '4', '5'], [['$P$', '0,4', '0,24', '0,144', '0,0864', '0,1296']]), checks: ck([['p1', 0.4], ['p2', 0.24], ['p3', 0.144], ['p4', 0.0864], ['p5', 0.1296], ['E', 2.3056]]) },
      steps: [P(String.raw`$P(X=k)=0{,}6^{k-1}\cdot0{,}4$ với $k=1,\dots,4$ (xấu $k-1$ lần rồi tốt). Với $k=5$: dừng sau 5 lần thử dù máy thứ 5 tốt hay xấu: $P(X=5)=0{,}6^4=0{,}1296$.`),
        P(String.raw`Kiểm tra: $0{,}4+0{,}24+0{,}144+0{,}0864+0{,}1296=1$ ✓.`)],
      pitfalls: [P('Viết $P(X=5)=0{,}6^4\\cdot0{,}4$ như quy luật các giá trị trước: sai, $X=5$ gộp cả hai kết quả của lần thử cuối.')] }),

    ex({ id: '2.15', tag: 'disc-multistage', source: { ref: 'Bài tập 2.15' }, difficulty: 3,
      prompt: P('Hộp I có 2 bi trắng, 3 bi đỏ; hộp II có 2 bi trắng, 2 bi đỏ. Lấy ngẫu nhiên 2 bi từ hộp I bỏ sang hộp II, sau đó lại lấy ngẫu nhiên 3 bi từ hộp II bỏ vào hộp I. Lập bảng phân phối xác suất của biến ngẫu nhiên chỉ số bi trắng có mặt ở hộp I, hộp II sau khi đã chuyển xong.'),
      answer: { final: tbl(['Bi trắng ở hộp I ($W_I$)', '1', '2', '3', '4'], [['$P$', '0,05', '0,39', '0,47', '0,09']]) + tbl(['Bi trắng ở hộp II ($W_{II}=4-W_I$)', '0', '1', '2', '3'], [['$P$', '0,09', '0,47', '0,39', '0,05']]) + P(String.raw`$E(W_I)=2{,}6$, $E(W_{II})=1{,}4$.`),
        checks: ck([['pI1', 0.05], ['pI2', 0.39], ['pI3', 0.47], ['pI4', 0.09], ['EI', 2.6], ['EII', 1.4]]) },
      steps: [P(String.raw`Tổng số bi trắng là 4 và không đổi ⇒ $W_I+W_{II}=4$. Chỉ cần phân phối của $W_I$.`),
        P(String.raw`Hệ đầy đủ theo số bi trắng $w$ chuyển ở lần 1: $P(w=0,1,2)=\dfrac{\binom32}{10},\dfrac{2\cdot3}{10},\dfrac{\binom22}{10}=0{,}3;\ 0{,}6;\ 0{,}1$. Khi đó hộp I giữ $2-w$ bi trắng, hộp II có 6 bi với $2+w$ trắng. Lần 2 rút $j$ bi trắng ($j$ siêu bội $(6,\,2+w,\,3)$) về hộp I: $W_I=(2-w)+j$.`),
        tbl(['$w$', '$P(w)$', 'phân phối của $W_I$'], [['0', '0,3', '$W_I=2,3,4$ với $0{,}2;\\ 0{,}6;\\ 0{,}2$'], ['1', '0,6', '$W_I=1,2,3,4$ với $0{,}05;\\ 0{,}45;\\ 0{,}45;\\ 0{,}05$'], ['2', '0,1', '$W_I=1,2,3$ với $0{,}2;\\ 0{,}6;\\ 0{,}2$']]),
        P(String.raw`Cộng: $P(W_I=1)=0{,}6\cdot0{,}05+0{,}1\cdot0{,}2=0{,}05$; $P(W_I=2)=0{,}06+0{,}27+0{,}06=0{,}39$; $P(W_I=3)=0{,}18+0{,}27+0{,}02=0{,}47$; $P(W_I=4)=0{,}06+0{,}03=0{,}09$ (tổng $=1$ ✓).`)],
      pitfalls: [P('Đề đã cho tổng bi trắng bằng 4 không đổi — dùng hệ thức $W_{II}=4-W_I$ để khỏi lập hai bảng.')] }),

    ex({ id: '2.16', tag: 'disc-table', source: { ref: 'Bài tập 2.16' }, difficulty: 2, casio: CASIO_STAT,
      prompt: P('Một người đi làm từ nhà đến cơ quan phải qua 3 ngã tư; xác suất gặp đèn đỏ ở các ngã tư tương ứng là $0{,}2;\\ 0{,}4;\\ 0{,}5$ (độc lập). Gọi $X$ là số đèn đỏ gặp phải. (a) Lập bảng phân phối xác suất của $X$, tính kỳ vọng, phương sai và hàm phân phối của $X$. (b) Mỗi lần gặp đèn đỏ phải đợi khoảng 3 phút: thời gian ngừng trung bình trên đường là bao nhiêu?'),
      answer: { final: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '0,24', '0,46', '0,26', '0,04']]) + P(String.raw`(a) $E(X)=1{,}1$, $V(X)=1{,}86-1{,}21=0{,}65$. $F(x)=0\ (x\le0);\ 0{,}24\ (0<x\le1);\ 0{,}70\ (1<x\le2);\ 0{,}96\ (2<x\le3);\ 1\ (x>3)$. (b) $3E(X)=3{,}3$ phút.`),
        checks: ck([['p0', 0.24], ['p1', 0.46], ['p2', 0.26], ['p3', 0.04], ['E', 1.1], ['V', 0.65], ['F2', 0.7], ['F3', 0.96], ['wait', 3.3]]) },
      steps: [P(String.raw`$P(X=0)=0{,}8\cdot0{,}6\cdot0{,}5=0{,}24$; $P(X=3)=0{,}2\cdot0{,}4\cdot0{,}5=0{,}04$.`),
        P(String.raw`$P(X=1)=0{,}2\cdot0{,}6\cdot0{,}5+0{,}8\cdot0{,}4\cdot0{,}5+0{,}8\cdot0{,}6\cdot0{,}5=0{,}06+0{,}16+0{,}24=0{,}46$; $P(X=2)=1-0{,}24-0{,}46-0{,}04=0{,}26$ (kiểm tra bằng cách cộng 3 trường hợp: $0{,}04+0{,}06+0{,}16$).`),
        P(String.raw`(b) Thời gian chờ $T=3X$ ⇒ $E(T)=3E(X)=3{,}3$ phút (tính chất tuyến tính).`)],
      pitfalls: [P('$X$ không có phân phối nhị thức vì ba ngã tư có xác suất khác nhau — phải liệt kê ba trường hợp cho $X=1$ và $X=2$.')] }),

    ex({ id: '2.19', tag: 'disc-multistage', source: { ref: 'Bài tập 2.19' }, difficulty: 3,
      prompt: P('Hộp có 15 quả bóng bàn, trong đó 10 quả còn mới. Lần đầu lấy ra 3 quả để thi đấu rồi trả lại vào hộp (quả đã dùng không còn mới). Lần thứ hai lại lấy ra 3 quả. Gọi $X$ là số quả bóng mới trong 3 quả lấy ra lần thứ hai. Lập bảng phân phối, tính kỳ vọng, phương sai của $X$.'),
      answer: { final: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '0,0806', '0,3662', '0,4256', '0,1275']]) + P(String.raw`$E(X)=1{,}6$, $V(X)\approx0{,}6563$.`),
        checks: ck([['p0', 0.0806], ['p1', 0.3662], ['p2', 0.4256], ['p3', 0.1275], ['E', 1.6], ['V', 0.6563]]) },
      steps: [P(String.raw`Hệ đầy đủ theo số bóng mới $n_1$ bị dùng ở lần 1: $P(n_1=0,1,2,3)=\dfrac{10}{455},\dfrac{100}{455},\dfrac{225}{455},\dfrac{120}{455}$ ($\binom{15}3=455$).`),
        P(String.raw`Sau lần 1 còn $10-n_1$ quả mới trong 15 quả: $P(X=x\mid n_1)=\dfrac{\binom{10-n_1}x\binom{5+n_1}{3-x}}{\binom{15}3}$.`),
        P(String.raw`Cộng theo xác suất đầy đủ: $P(X=0)=0{,}0806$; $P(1)=0{,}3662$; $P(2)=0{,}4256$; $P(3)=0{,}1275$. $E(X)=1{,}6$ (kiểm tra: $E(X)=3\cdot\dfrac{E[10-n_1]}{15}=3\cdot\dfrac{8}{15}$ vì $E(n_1)=2$).`)],
      pitfalls: [P('Cho rằng $X\\sim$ siêu bội $(15,10,3)$ như lần đầu: sai (sẽ ra $E=2$), vì lần 1 đã làm "cũ" một số quả.')] }),

    ex({ id: '2.20', tag: 'disc-multistage', source: { ref: 'Bài tập 2.20' }, difficulty: 3,
      prompt: P('Cơ sở thí nghiệm có 3 phòng như nhau; xác suất thực hiện thành công một thí nghiệm ở các phòng lần lượt là $0{,}6;\\ 0{,}7;\\ 0{,}8$. Một sinh viên chọn một phòng bất kỳ và làm 3 thí nghiệm độc lập. Gọi $X$ là số thí nghiệm thành công. (a) Lập bảng phân phối của $X$, tính $E(X)$, $V(X)$. (b) Theo anh (chị), khả năng chắc chắn nhất là thành công mấy thí nghiệm?'),
      answer: { final: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '0,033', '0,191', '0,419', '0,357']]) + P(String.raw`(a) $E(X)=2{,}1$, $V(X)=5{,}08-4{,}41=0{,}67$. (b) Mốt $\operatorname{mod}(X)=2$ (xác suất lớn nhất $0{,}419$).`),
        checks: ck([['p0', 0.033], ['p1', 0.191], ['p2', 0.419], ['p3', 0.357], ['E', 2.1], ['V', 0.67], ['mod', 2, 0]]) },
      steps: [P(String.raw`Hệ đầy đủ: phòng $i$ ($P=\frac13$). Cho phòng $i$: $X\sim B(3;p_i)$. $P(X=k)=\frac13\sum_i\binom3kp_i^k(1-p_i)^{3-k}$.`),
        P(String.raw`Ví dụ $P(X=3)=\frac13(0{,}216+0{,}343+0{,}512)=0{,}357$; $P(X=0)=\frac13(0{,}064+0{,}027+0{,}008)=0{,}033$.`),
        P(String.raw`(b) "Khả năng chắc chắn nhất" = <strong>mốt</strong> (giá trị có xác suất lớn nhất) $=2$.`)],
      pitfalls: [P('Tính như một phòng duy nhất với $p$ trung bình $0{,}7$: cho $E(X)$ đúng nhưng sai phân phối và phương sai (vì $X$ không phải nhị thức).')] }),

    ex({ id: 'k2.6', source: { ref: 'Slide 2.2, Bài 6' }, difficulty: 1,
      prompt: P('$Z$ có bảng phân phối: $Z=1,2,3,4$ với $P=0{,}2;\\ 0{,}3;\\ p;\\ 0{,}15$. (a) Tìm $p$. (b) Tính $P(Z\\ge2)$. (c) Lập bảng phân phối của $Y=5Z+2$. (d) Tìm hàm phân phối của $Y$.'),
      answer: { final: P(String.raw`(a) $p=1-0{,}65=0{,}35$. (b) $P(Z\ge2)=0{,}3+0{,}35+0{,}15=0{,}8$. (c) $Y=7,12,17,22$ với $P=0{,}2;\ 0{,}3;\ 0{,}35;\ 0{,}15$. (d) $F_Y(y)=0\ (y\le7);\ 0{,}2\ (7<y\le12);\ 0{,}5\ (12<y\le17);\ 0{,}85\ (17<y\le22);\ 1\ (y>22)$.`),
        checks: ck([['p', 0.35], ['pge2', 0.8], ['F_Y12', 0.5]]) },
      steps: [P(String.raw`(a) Tổng xác suất bằng 1. (c) $Y=g(Z)$ tăng nghiêm ngặt nên mỗi giá trị $z$ cho một giá trị $y$ khác nhau, xác suất giữ nguyên. (d) Ví dụ $F_Y(12{,}5)=P(Y<12{,}5)=0{,}2+0{,}3=0{,}5$.`)] }),

    ex({ id: 'k2.7', source: { ref: 'Slide 2.2, Bài 7' }, difficulty: 2,
      prompt: P('Từ kiện hàng có 15 sản phẩm loại I và 10 sản phẩm loại II, lấy ngẫu nhiên ba sản phẩm; $X$ là số sản phẩm loại I lấy được. Lập bảng phân phối xác suất và tìm hàm phân phối của $X$.'),
      answer: { final: tbl(['$X$', '0', '1', '2', '3'], [['$P$', '120/2300', '675/2300', '1050/2300', '455/2300']]) + P(String.raw`$F(x)=0\ (x\le0);\ 0{,}0522\ (0<x\le1);\ 0{,}3457\ (1<x\le2);\ 0{,}8022\ (2<x\le3);\ 1\ (x>3)$.`),
        checks: ck([['p0', 0.0522], ['p1', 0.2935], ['p2', 0.4565], ['p3', 0.1978], ['F2', 0.3457], ['F3', 0.8022]]) },
      steps: [P(String.raw`Siêu bội $N=25,K=15,n=3$: $P(X=k)=\dfrac{\binom{15}k\binom{10}{3-k}}{\binom{25}3}$, mẫu số $2300$. $P(0)=\dfrac{120}{2300}$, $P(1)=\dfrac{15\cdot45}{2300}$, $P(2)=\dfrac{105\cdot10}{2300}$, $P(3)=\dfrac{455}{2300}$.`)] }),
  ]);
})();
