/* Bài 2.4 — Một số phân phối thông dụng (slide 2.4). File này: bài học + các bài RỜI RẠC (nhị thức, Poisson, hình học).
   Bài tập: 2.5, 2.33–2.40, 2.44, 2.47; slide: k2.20–k2.25, k2.28, k2.29. Bài liên tục (mũ, đều, chuẩn) nằm ở 2.4-cont.js.
   Số liệu kiểm chứng: verify/ch2.py → verify/results/ch2.json (SciPy). 2.33 đọc lại từ ảnh trang (căn bậc hai bị mất khi trích chữ). */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.4', tag: 'dist-binom', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO_DIST = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> nếu máy có chế độ <strong>Phân phối</strong> (MENU → ...) chọn Nhị thức PD / CD hoặc Poisson PD / CD và nhập $n,p$ (hoặc $\lambda$), $x$. Nếu không, bấm tay: $\binom nx p^x(1-p)^{n-x}$ với nCr (SHIFT ÷) hoặc $e^{-\lambda}\lambda^x/x!$ (phím $e^x$ và $x!$). Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '2.4', chapter: 2, title: 'Một số phân phối xác suất thông dụng',
    summary: String.raw`
<h3>Cách nhận dạng phân phối</h3>
${tbl(['Đề nói…', 'Phân phối', 'Tham số'], [
  ['Đếm số lần thành công trong $n$ lần thử độc lập, cùng xác suất', 'Nhị thức $B(n;p)$', '$n,\\ p$'],
  ['Đếm số sự kiện trong một khoảng thời gian/không gian, cho tốc độ trung bình', 'Poisson $\\mathcal P(\\lambda)$', '$\\lambda=$ trung bình trong khoảng đang xét'],
  ['Số lần thử cho tới khi thành công lần đầu (chọn trung bình $1/p$)', 'Hình học (không tên trong slide)', '$p$'],
  ['Điểm/thời điểm "ngẫu nhiên trong $[a;b]$"', 'Đều $U[a;b]$', '$a,\\ b$'],
  ['Thời gian chờ/tuổi thọ "không nhớ", cho tốc độ $\\lambda$ hoặc trung bình $1/\\lambda$', 'Mũ $\\text{Exp}(\\lambda)$', '$\\lambda$'],
  ['Cân nặng, chiều cao, sai số đo, điểm thi', 'Chuẩn $N(\\mu;\\sigma^2)$', '$\\mu,\\ \\sigma^2$ (ô thứ hai là <b>phương sai</b>)'],
])}
<h3>1. Phân phối rời rạc</h3>
<ul>
<li><strong>Bernoulli</strong> $X\in\{0,1\}$, $P(X=1)=p$: $E=p$, $V=p(1-p)$.</li>
<li><strong>Nhị thức</strong> $X\sim B(n;p)$: $P(X=x)=\binom nxp^x(1-p)^{n-x}$, $x=0..n$; $E=np$, $V=np(1-p)$. <strong>Mốt</strong>: $(n+1)p-1\le\operatorname{mod}\le(n+1)p$ — thường $\operatorname{mod}=\lfloor(n+1)p\rfloor$; nếu $(n+1)p$ nguyên thì có hai mốt.</li>
<li><strong>Poisson</strong> $X\sim\mathcal P(\lambda)$: $P(X=x)=\dfrac{e^{-\lambda}\lambda^x}{x!}$; $E=V=\lambda$. <strong>Đổi khoảng thời gian</strong>: tốc độ $r$ mỗi giờ ⇒ trong $t$ giờ $\lambda=rt$; các khoảng không giao nhau độc lập. Xấp xỉ: $B(n;p)\approx\mathcal P(np)$ khi $n$ lớn, $p$ nhỏ.</li>
<li><strong>Hình học</strong> (số lần thử đến lần thành công đầu): $P(X=k)=(1-p)^{k-1}p$, $E=\dfrac1p$, $V=\dfrac{1-p}{p^2}$ (slide Ví dụ 9: $p=0{,}001\Rightarrow E=1000$).</li>
<li><strong>Đều rời rạc</strong> $\{a,\dots,b\}$: $E=\frac{a+b}2$, $V=\frac{(b-a+1)^2-1}{12}$.</li>
</ul>
<h3>2. Phân phối liên tục</h3>
<ul>
<li><strong>Đều</strong> $U[a;b]$: $f=\frac1{b-a}$ trên $[a,b]$; $P(\alpha<X<\beta)=\frac{\beta-\alpha}{b-a}$; $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$.</li>
<li><strong>Mũ</strong> $\text{Exp}(\lambda)$: $f=\lambda e^{-\lambda x}$ $(x\ge0)$; $F=1-e^{-\lambda x}$; $P(X>x)=e^{-\lambda x}$; $E=\frac1\lambda$, $V=\frac1{\lambda^2}$. <strong>Không nhớ</strong>: $P(X>s+t\mid X>t)=P(X>s)=e^{-\lambda s}$.</li>
<li><strong>Chuẩn</strong> $X\sim N(\mu;\sigma^2)$: chuẩn hóa $Z=\frac{X-\mu}\sigma\sim N(0;1)$. $P(\alpha<X<\beta)=\Phi\left(\frac{\beta-\mu}\sigma\right)-\Phi\left(\frac{\alpha-\mu}\sigma\right)$; $\Phi(-z)=1-\Phi(z)$; $P(|X-\mu|<\varepsilon)=2\Phi\left(\frac\varepsilon\sigma\right)-1$; quy tắc $1\sigma,2\sigma,3\sigma$: $0{,}6827;\ 0{,}9545;\ 0{,}9973$.</li>
<li><strong>Tìm tham số/phân vị</strong>: từ $P(X>a)=p$ ⇒ $\Phi\left(\frac{a-\mu}\sigma\right)=1-p$ ⇒ tra bảng ngược ra $z$ ⇒ $a=\mu+\sigma z$. Hai điều kiện ⇒ hai phương trình cho $\mu,\sigma$.</li>
</ul>
<h3>3. Xấp xỉ nhị thức bằng chuẩn (hiệu chỉnh liên tục)</h3>
<p>Nếu $np\ge5$ và $n(1-p)\ge5$: $B(n;p)\approx N(np;\,np(1-p))$ và $P(k_1\le X\le k_2)\approx\Phi\left(\dfrac{k_2+0{,}5-np}{\sqrt{np(1-p)}}\right)-\Phi\left(\dfrac{k_1-0{,}5-np}{\sqrt{np(1-p)}}\right)$. Dưới điều kiện này không dùng được (ví dụ $np=2$): dùng Poisson hoặc tính trực tiếp.</p>
<h3>4. Ba phân phối của thống kê (dùng ở chương 4–5)</h3>
<ul>
<li>$\chi^2(\nu)$: $E=\nu$, $V=2\nu$, lệch phải; giá trị tới hạn $P(X>\chi^2_{\alpha;\nu})=\alpha$ (ví dụ $\chi^2_{0{,}025;9}=19{,}023$, $\chi^2_{0{,}975;9}=2{,}700$).</li>
<li>Student $t(\nu)$: đối xứng quanh 0, $E=0$, $V=\frac\nu{\nu-2}$ ($\nu>2$); $t_{1-\alpha;\nu}=-t_{\alpha;\nu}$; $\nu\ge30$ có thể dùng chuẩn.</li>
<li>Fisher $F(\nu_1;\nu_2)$: $F=\frac{U/\nu_1}{V/\nu_2}$; $F_{1-\alpha;\nu_1;\nu_2}=\dfrac1{F_{\alpha;\nu_2;\nu_1}}$ (ví dụ $F_{0{,}95;6;10}=\frac1{4{,}06}=0{,}2463$).</li>
</ul>`,
    formulas: [
      { name: 'Nhị thức', tex: String.raw`P(X=x)=\binom nxp^x(1-p)^{n-x},\quad E=np,\quad V=np(1-p),\quad\operatorname{mod}=\lfloor(n+1)p\rfloor`, when: '$n$ lần thử độc lập cùng $p$; "đúng $x$", "ít nhất", "nhiều nhất".' },
      { name: 'Poisson', tex: String.raw`P(X=x)=\dfrac{e^{-\lambda}\lambda^x}{x!},\quad E=V=\lambda`, when: 'Đếm sự cố/khách/cuộc gọi theo thời gian; hoặc $B(n;p)$ với $n$ lớn, $p$ nhỏ ($\\lambda=np$).' },
      { name: 'Hình học', tex: String.raw`P(X=k)=(1-p)^{k-1}p,\quad E(X)=\dfrac1p`, when: '"Trung bình bao nhiêu sản phẩm đến khi gặp phế phẩm đầu tiên", "đến lần ngửa đầu tiên".' },
      { name: 'Đều liên tục', tex: String.raw`P(\alpha<X<\beta)=\dfrac{\beta-\alpha}{b-a},\quad E=\dfrac{a+b}2,\quad V=\dfrac{(b-a)^2}{12}`, when: '"Ngẫu nhiên trong khoảng", "đến bến ngẫu nhiên".' },
      { name: 'Mũ', tex: String.raw`F(x)=1-e^{-\lambda x},\ P(X>x)=e^{-\lambda x},\ E=\dfrac1\lambda,\ V=\dfrac1{\lambda^2}`, when: 'Tuổi thọ, thời gian chờ; "biết đã sống được $t$ giờ…" ⇒ không nhớ.' },
      { name: 'Chuẩn', tex: String.raw`P(\alpha<X<\beta)=\Phi\!\left(\dfrac{\beta-\mu}\sigma\right)-\Phi\!\left(\dfrac{\alpha-\mu}\sigma\right),\quad\Phi(-z)=1-\Phi(z)`, when: 'Mọi bài $X\\sim N(\\mu;\\sigma^2)$; nhớ $\\sigma^2$ là phương sai.' },
      { name: 'Xấp xỉ chuẩn của nhị thức', tex: String.raw`P(k_1\le X\le k_2)\approx\Phi\!\left(\dfrac{k_2+0{,}5-\mu}\sigma\right)-\Phi\!\left(\dfrac{k_1-0{,}5-\mu}\sigma\right),\ \mu=np,\ \sigma^2=np(1-p)`, when: '$n$ lớn, $np\\ge5$ và $n(1-p)\\ge5$.' },
    ],
    examples: [
      { title: 'Ví dụ 34 (slide): Poisson — đổi đơn vị thời gian',
        problem: String.raw`<p>Số cuộc gọi đến tổng đài là Poisson, trung bình 5 cuộc/giờ. Xác suất có đúng 6 cuộc trong 1 giờ? Có ít nhất 1 cuộc trong 20 phút?</p>`,
        solution: String.raw`<p>1 giờ: $\lambda=5$: $P(X=6)=e^{-5}\frac{5^6}{6!}\approx0{,}1462$. 20 phút $=\frac13$ giờ: $\lambda=\frac53$, $P(X\ge1)=1-e^{-5/3}\approx0{,}8111$.</p>` },
      { title: 'Ví dụ 43 (slide) = bài 2.43: tìm tham số chuẩn',
        problem: String.raw`<p>Lãi suất (%) là biến chuẩn. $P(X>20)=0{,}15866$ và $P(X>25)=0{,}02275$. Xác suất không bị lỗ?</p>`,
        solution: String.raw`<p>$\Phi\left(\frac{20-\mu}\sigma\right)=0{,}84134\Rightarrow\frac{20-\mu}\sigma=1$; $\Phi\left(\frac{25-\mu}\sigma\right)=0{,}97725\Rightarrow\frac{25-\mu}\sigma=2$. Trừ: $\sigma=5$, $\mu=15$. $P(X\ge0)=1-\Phi(-3)=\Phi(3)=0{,}99865$.</p>` },
      { title: 'Ví dụ 44 (slide): xấp xỉ nhị thức bằng chuẩn',
        problem: String.raw`<p>$X\sim B(25;0{,}5)$. Xấp xỉ $P(8\le X\le10)$.</p>`,
        solution: String.raw`<p>$\mu=12{,}5$, $\sigma=\sqrt{6{,}25}=2{,}5$. $P\approx\Phi\left(\frac{10{,}5-12{,}5}{2{,}5}\right)-\Phi\left(\frac{7{,}5-12{,}5}{2{,}5}\right)=\Phi(-0{,}8)-\Phi(-2)=0{,}1891$. Đúng $=0{,}1905$.</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '2.5', source: { ref: 'Bài tập 2.5' }, difficulty: 2, casio: CASIO_DIST,
      prompt: P('Tỉ lệ cử tri ủng hộ ứng cử viên A là 40%. Hỏi ý kiến 20 cử tri chọn ngẫu nhiên; $X$ là số người bỏ phiếu cho ông A. (a) Tìm giá trị trung bình, độ lệch chuẩn của $X$ và $\\operatorname{mod}X$. (b) Tìm $P(X=10)$.'),
      answer: { final: P(String.raw`$X\sim B(20;0{,}4)$. (a) $E(X)=8$; $\sigma=\sqrt{20\cdot0{,}4\cdot0{,}6}=\sqrt{4{,}8}\approx2{,}191$; $(n+1)p=8{,}4\Rightarrow\operatorname{mod}X=8$. (b) $P(X=10)=\binom{20}{10}(0{,}4)^{10}(0{,}6)^{10}\approx0{,}1171$.`),
        checks: ck([['mean', 8], ['sd', 2.191], ['mod', 8, 0], ['p10', 0.1171]]) },
      steps: [P(String.raw`Mốt: $(n+1)p-1=7{,}4\le\operatorname{mod}\le8{,}4=(n+1)p$ ⇒ $\operatorname{mod}=8$ (số nguyên duy nhất trong đoạn $[7{,}4;8{,}4]$).`)] }),

    ex({ id: '2.33', source: { ref: 'Bài tập 2.33 (= slide Bài 18; đọc từ ảnh trang)' }, difficulty: 1, kind: 'choice',
      prompt: P('$X\\sim B(n;p)$. Khẳng định nào sau đây ĐÚNG?'),
      choices: ['A. E(X) = np(1−p).', 'B. V(X) = np.', 'C. mod(X) = [np + 1 − p].', 'D. σ(X) = √(np(1−p))'],
      answer: { choice: 'D. σ(X) = √(np(1−p))' },
      steps: [P(String.raw`$E(X)=np$ (A sai), $V(X)=np(1-p)$ (B sai), nên $\sigma(X)=\sqrt{np(1-p)}$ (D đúng).`),
        P(String.raw`C: mốt là $\lfloor(n+1)p\rfloor=\lfloor np+p\rfloor$, <em>không phải</em> $\lfloor np+1-p\rfloor$ (chỉ trùng khi $p=\frac12$).`)],
      pitfalls: [P('Bản trích chữ của PDF làm mất dấu căn $\\sqrt{\\ }$ ở D, khiến D trông giống "np(1−p)". Đề gốc có căn.')] }),

    ex({ id: '2.34', source: { ref: 'Bài tập 2.34 (= slide Bài 19)' }, difficulty: 1, kind: 'choice',
      prompt: P('Tỉ lệ sản phẩm lỗi trong một dây chuyền là $0{,}03$. Chọn 500 sản phẩm kiểm tra và ký hiệu $X$ là số sản phẩm <em>đạt yêu cầu</em> trong 500 sản phẩm đó. Khẳng định nào SAI?'),
      choices: ['A. X ~ B(500; 0,03)', 'B. X ~ B(500; 0,97)', 'C. E(X) = 485', 'D. V(X) = 14,55'],
      answer: { choice: 'A. X ~ B(500; 0,03)' },
      steps: [P(String.raw`$X$ đếm sản phẩm <em>đạt</em> nên xác suất thành công mỗi lần là $0{,}97$ ⇒ $X\sim B(500;0{,}97)$ (B đúng, A sai). $E=500\cdot0{,}97=485$ ✓; $V=500\cdot0{,}97\cdot0{,}03=14{,}55$ ✓.`)],
      pitfalls: [P('Đọc đề vội, lấy $p=$ tỉ lệ lỗi dù đại lượng đếm là sản phẩm đạt.')] }),

    ex(Object.assign({ id: '2.35', source: { ref: 'Bài tập 2.35' }, difficulty: 1, casio: CASIO_DIST,
      prompt: P('Bắn 5 viên đạn vào một mục tiêu; xác suất trúng của mỗi lần bắn như nhau và bằng $0{,}2$. Muốn phá hủy mục tiêu phải có ít nhất 3 viên trúng. Tìm xác suất mục tiêu bị phá hủy.'),
      steps: [P(String.raw`$X\sim B(5;0{,}2)$; $P(X\ge3)=\binom53(0{,}2)^3(0{,}8)^2+\binom54(0{,}2)^4(0{,}8)+(0{,}2)^5=0{,}0512+0{,}0064+0{,}00032=0{,}05792$.`)] }, num(0.0579, 0.0005))),

    ex(Object.assign({ id: '2.36', source: { ref: 'Bài tập 2.36' }, difficulty: 2,
      prompt: P('Xác suất để một sinh viên chậm giờ thi là $0{,}02$. Tìm số sinh viên chậm giờ thi có khả năng xảy ra nhiều nhất trong 855 sinh viên dự thi.'),
      steps: [P(String.raw`$X\sim B(855;0{,}02)$. "Có khả năng xảy ra nhiều nhất" = <strong>mốt</strong>. $(n+1)p=856\cdot0{,}02=17{,}12$ ⇒ $16{,}12\le\operatorname{mod}\le17{,}12$ ⇒ $\operatorname{mod}=17$.`)],
      pitfalls: [P('Lấy $np=17{,}1$ làm tròn (cũng ra 17 ở đây) — nhưng công thức đúng là $\\lfloor(n+1)p\\rfloor$ nên có thể khác ở bài khác.')] }, num(17, 0.5))),

    ex({ id: '2.37', flag: 'ambiguous', source: { ref: 'Bài tập 2.37' }, difficulty: 2,
      note: 'Ý (b) hỏi "trung bình có bao nhiêu sản phẩm được sản xuất <em>trước khi</em> nó tạo ra phế phẩm đầu tiên". Mình theo cách slide (ví dụ 9, bài 2.47): $E(X)=1/p=50$ với $X$ là thứ tự của phế phẩm đầu tiên (tính cả sản phẩm phế phẩm). Nếu chỉ đếm các sản phẩm tốt đứng trước thì là $49$.',
      prompt: P('Có 10 máy sản xuất sản phẩm (độc lập nhau), mỗi máy sản xuất ra 2% phế phẩm. (a) Từ mỗi máy lấy ngẫu nhiên một sản phẩm. Xác suất lấy được nhiều nhất 2 phế phẩm trong 10 sản phẩm này? (b) Trung bình có bao nhiêu sản phẩm được sản xuất bởi máy đầu tiên trước khi nó tạo ra phế phẩm đầu tiên (các sản phẩm độc lập)?'),
      answer: { final: P(String.raw`(a) $X\sim B(10;0{,}02)$: $P(X\le2)=0{,}98^{10}+10(0{,}02)(0{,}98)^9+45(0{,}02)^2(0{,}98)^8\approx0{,}9991$. (b) Số sản phẩm đến phế phẩm đầu tiên $\sim$ hình học: $E=\dfrac1{0{,}02}=50$ (nếu không tính chính sản phẩm phế phẩm: 49).`),
        checks: ck([['a', 0.9991], ['b', 50, 0.001]]) },
      steps: [P(String.raw`(a) Mười sản phẩm (mỗi sản phẩm một máy) độc lập, mỗi sản phẩm là phế phẩm w.p. $0{,}02$ ⇒ nhị thức. $0{,}8171+0{,}1667+0{,}0153=0{,}9991$.`),
        P(String.raw`(b) $P(X=k)=(0{,}98)^{k-1}(0{,}02)$ (thứ $k$ là phế phẩm đầu tiên) ⇒ $E(X)=\frac1p=50$.`)],
      pitfalls: [P('Dùng nhị thức cho (b): không có số lần thử cố định.')] }),

    ex({ id: '2.38', tag: 'dist-poisson', flag: 'ambiguous', source: { ref: 'Bài tập 2.38' }, difficulty: 3, casio: CASIO_DIST,
      note: 'Ý (a) "tất cả 4 ôtô đều được thuê": mình hiểu là có <strong>ít nhất 4</strong> người đến thuê, $P(X\\ge4)=0{,}1429$. Nếu đề muốn đúng 4 người đến ($X=4$) thì $P=0{,}0902$ (nhưng khi đó "tất cả 4 xe đều được thuê" vẫn đúng cho $X\\ge4$ nên cách hiểu $\\ge4$ hợp lý hơn).',
      prompt: P('Số người đến thuê ôtô vào thứ bảy cuối tuần là biến Poisson với $\\lambda=2$. Gara có 4 chiếc ôtô. (a) Tìm xác suất để tất cả 4 ôtô đều được thuê vào thứ 7. (b) Tìm xác suất gara không đáp ứng được yêu cầu (thiếu xe cho thuê). (c) Trung bình có bao nhiêu ôtô được thuê vào ngày thứ 7?'),
      answer: { final: P(String.raw`(a) $P(X\ge4)=1-P(X\le3)=1-e^{-2}\left(1+2+2+\frac43\right)=0{,}1429$. (b) Thiếu xe khi có hơn 4 người đến: $P(X\ge5)=1-P(X\le4)=0{,}0527$. (c) Số xe được thuê $=\min(X,4)$: $E=\sum_{k=1}^4P(X\ge k)=0{,}8647+0{,}5940+0{,}3233+0{,}1429\approx1{,}9249$.`),
        checks: ck([['a_ge4', 0.1429], ['b', 0.0527], ['c', 1.9249, 0.001]]) },
      steps: [P(String.raw`$P(0..4)=0{,}1353;\ 0{,}2707;\ 0{,}2707;\ 0{,}1804;\ 0{,}0902$. $P(X\le3)=0{,}8571$ ⇒ (a); $P(X\le4)=0{,}9473$ ⇒ (b).`),
        P(String.raw`(c) $E[\min(X,4)]$ khác $E(X)=2$ vì khi $X>4$ chỉ thuê được 4 xe: $E=0\cdot P_0+1\cdot P_1+2P_2+3P_3+4P(X\ge4)=0{,}2707+0{,}5413+0{,}5413+0{,}5715=1{,}9249$.`)],
      pitfalls: [P('Trả lời (c) là $\\lambda=2$: quên giới hạn 4 xe.')] }),

    ex({ id: '2.39', tag: 'dist-poisson', source: { ref: 'Bài tập 2.39' }, difficulty: 3, casio: CASIO_DIST,
      note: 'Kết quả (b) rất nhỏ ($\\approx2{,}05\\cdot10^{-8}$) vì với 2 giờ ($\\lambda=12$) hầu như ngày nào cũng có lãi. Đây là kết quả đúng của đề như in.',
      prompt: P('Số khách hàng đến cửa hàng bán lẻ là biến Poisson với trung bình 6 khách trong một giờ. (a) Nếu có đúng 5 khách đến trong khoảng 10:00–11:00 thì xác suất có ít nhất 8 khách đến trong khoảng 10:00–11:30 là bao nhiêu? (b) Nếu có ít hơn 6 khách đến trong khoảng 10:00–12:00 thì cửa hàng được xem là không có lợi nhuận. Tìm xác suất để cửa hàng có đúng 1 ngày có lãi trong một tuần (cửa hàng mở 6 ngày/tuần).'),
      answer: { final: P(String.raw`(a) Số khách trong 30 phút tiếp theo độc lập với giờ đầu: $\lambda=3$. Cần thêm ít nhất 3 khách: $1-e^{-3}\left(1+3+\frac92\right)\approx0{,}5768$. (b) Hai giờ: $\lambda=12$; $P(\text{không lãi})=P(X\le5)=0{,}02034$, $P(\text{có lãi})=0{,}97966$. Đúng 1 ngày có lãi trong 6 ngày: $6\cdot0{,}97966\cdot0{,}02034^5\approx2{,}05\cdot10^{-8}$.`),
        checks: ck([['a', 0.5768], ['ploss', 0.0203, 0.0002], ['b', 0.0000000205, 0.000000001]]) },
      steps: [P(String.raw`(a) Tính chất Poisson: số sự kiện trong các khoảng <em>không giao nhau</em> độc lập; do đó thông tin "đúng 5 khách trong giờ đầu" không ảnh hưởng nửa giờ sau.`),
        P(String.raw`(b) Mỗi ngày độc lập, $p=P(\text{có lãi})=P(X\ge6)$ với $X\sim\mathcal P(12)$. Dùng Bernoulli $n=6$: $P_6(1)=6p(1-p)^5$.`)],
      pitfalls: [P('Dùng $\\lambda=6$ cho hai giờ thay vì $\\lambda=12$ (phải nhân theo độ dài khoảng).')] }),

    ex({ id: '2.40', source: { ref: 'Bài tập 2.40' }, difficulty: 2,
      prompt: P('Gọi $Y$ là <em>tỷ lệ</em> người trong 1000 người Mỹ xác nhận rằng uống nhiều hơn 5 cốc bia mỗi ngày. Giả sử tỷ lệ đúng trên toàn dân số Mỹ là 10%. Tính $E(Y)$, $V(Y)$.'),
      answer: { final: P(String.raw`Số người trong 1000 là $X\sim B(1000;0{,}1)$ và $Y=\dfrac X{1000}$. $E(Y)=\dfrac{np}{n}=0{,}1$; $V(Y)=\dfrac{np(1-p)}{n^2}=\dfrac{0{,}1\cdot0{,}9}{1000}=9\cdot10^{-5}$.`), checks: ck([['E', 0.1], ['V', 0.00009, 0.000001]]) },
      steps: [P(String.raw`$Y$ là tỉ lệ, không phải số người: dùng $E(aX)=aE(X)$, $V(aX)=a^2V(X)$ với $a=\frac1{1000}$.`)],
      pitfalls: [P('Lấy $V(Y)=np(1-p)=90$ (phương sai của số người) thay vì của tỉ lệ.')] }),

    ex({ id: '2.44', tag: 'dist-geom', source: { ref: 'Bài tập 2.44' }, difficulty: 3,
      prompt: P('Tung một đồng xu vô hạn lần, xác suất thu được mặt ngửa mỗi lần là $p$. (a) Gọi $X$ là số lần tung đến khi xuất hiện mặt ngửa lần đầu tiên (tại lần tung thứ $X$). Tính $E(X)$. (b) Tính xác suất xuất hiện đúng 6 lần ngửa trong 10 lần tung. (c) Tính xác suất để lần xuất hiện mặt ngửa thứ 6 rơi vào lần tung thứ 10.'),
      answer: { final: P(String.raw`(a) $P(X=k)=(1-p)^{k-1}p$ ⇒ $E(X)=\dfrac1p$. (b) $\binom{10}6p^6(1-p)^4=210p^6(1-p)^4$. (c) Lần tung thứ 10 là ngửa và trong 9 lần đầu có đúng 5 ngửa: $\binom95p^5(1-p)^4\cdot p=126p^6(1-p)^4$. (Kiểm tra $p=0{,}5$: (b) $0{,}2051$; (c) $0{,}1230$.)`),
        checks: ck([['E_p02', 5, 0.001], ['b_p05', 0.2051], ['c_p05', 0.1230]]) },
      steps: [P(String.raw`(a) $E(X)=\sum_{k\ge1}k(1-p)^{k-1}p=\dfrac1p$ (chuỗi hình học đạo hàm). (b) Nhị thức. (c) <strong>Khác (b)</strong>: có ràng buộc lần tung thứ 10 là lần ngửa thứ 6 ⇒ chỉ chọn vị trí 5 ngửa trong 9 lần đầu: $\binom95$ (phân phối nhị thức âm).`)],
      pitfalls: [P('Dùng $\\binom{10}6$ cho (c): sẽ tính cả trường hợp lần tung thứ 10 là sấp.')] }),

    ex(Object.assign({ id: '2.47', tag: 'dist-geom', source: { ref: 'Bài tập 2.47 (= slide Ví dụ 9)' }, difficulty: 1,
      prompt: P('Một dây chuyền tự động khi hoạt động bình thường có thể sản xuất ra phế phẩm với xác suất $p=0{,}001$ và được điều chỉnh ngay lập tức khi phát hiện có phế phẩm. Tính số trung bình các sản phẩm được sản xuất giữa 2 lần điều chỉnh.'),
      steps: [P(String.raw`$X$ = số sản phẩm sản xuất giữa hai lần điều chỉnh $\sim$ hình học: $P(X=n)=(0{,}999)^{n-1}\cdot0{,}001$. $E(X)=\dfrac1p=1000$ (slide Ví dụ 18(b)).`)] }, num(1000, 0.5))),

    ex(Object.assign({ id: 'k2.20', source: { ref: 'Slide 2.4, Bài 20' }, difficulty: 2,
      prompt: P('Tỷ lệ người có nhóm máu O tại một địa phương là $0{,}3$. Hỏi phải chọn ít nhất bao nhiêu người để với xác suất không nhỏ hơn $0{,}95$ có thể tin rằng có ít nhất một người có nhóm máu O?'),
      steps: [P(String.raw`$1-0{,}7^n\ge0{,}95\iff0{,}7^n\le0{,}05\iff n\ge\dfrac{\ln0{,}05}{\ln0{,}7}\approx8{,}40$ (đổi chiều vì chia cho $\ln0{,}7<0$). Vậy $n=9$.`)] }, num(9, 0.5))),

    ex({ id: 'k2.21', tag: 'dist-poisson', source: { ref: 'Slide 2.4, Bài 21' }, difficulty: 2, casio: CASIO_DIST,
      prompt: P('Số khách hàng đến mua hàng tại một siêu thị là biến Poisson; trung bình mỗi giờ có 300 khách. (a) Xác suất có đúng 2 khách trong một phút. (b) Xác suất có đúng 5 khách trong ba phút. (c) Xác suất trong 3 phút liên tiếp mỗi phút có ít nhất một khách.'),
      answer: { final: P(String.raw`300 khách/giờ $=5$ khách/phút. (a) $\lambda=5$: $\dfrac{e^{-5}5^2}{2!}\approx0{,}0842$. (b) 3 phút: $\lambda=15$: $\dfrac{e^{-15}15^5}{5!}\approx0{,}00194$. (c) Mỗi phút: $P(X\ge1)=1-e^{-5}$; ba phút độc lập: $(1-e^{-5})^3\approx0{,}9799$.`),
        checks: ck([['a', 0.0842], ['b', 0.00194, 0.00002], ['c', 0.9799]]) },
      steps: [P(String.raw`Nhớ đổi đơn vị: $\lambda=rt$ với $t$ tính theo đơn vị của tốc độ $r$. (c) các phút liên tiếp không giao nhau ⇒ độc lập.`)],
      pitfalls: [P('(c) Dùng $\\lambda=15$ cho "ít nhất 1 khách trong 3 phút": đó là bài khác. Đề hỏi <em>mỗi phút</em> đều có khách.')] }),

    ex(Object.assign({ id: 'k2.22', tag: 'dist-poisson', source: { ref: 'Slide 2.4, Bài 22' }, difficulty: 2,
      prompt: P('Số cuộc gọi bảo hành đến trung tâm là biến Poisson; trung bình cứ mỗi giờ có 20 cuộc gọi. Trong một ngày làm việc, nếu trong 5 phút đầu tiên không có cuộc gọi nào thì xác suất để có cuộc gọi trong 5 phút tiếp theo là bao nhiêu?'),
      steps: [P(String.raw`Hai khoảng 5 phút không giao nhau ⇒ độc lập; điều kiện "5 phút đầu không có cuộc gọi" không ảnh hưởng. 5 phút: $\lambda=\dfrac{20}{12}=1{,}667$. $P(X\ge1)=1-e^{-1{,}667}\approx0{,}8111$.`)] }, num(0.8111, 0.0005))),

    ex(Object.assign({ id: 'k2.23', tag: 'dist-poisson', source: { ref: 'Slide 2.4, Bài 23' }, difficulty: 2,
      note: 'Làm tròn theo Poisson $\\lambda=np=0{,}9$: $0{,}5934$; nhị thức đúng cho $0{,}5935$.',
      prompt: P('Thiết bị điện tử gồm 3000 bóng bán dẫn hoạt động độc lập; xác suất mỗi bóng hỏng là $0{,}0003$. Thiết bị chỉ hoạt động khi không có bóng nào hỏng. Tính xác suất thiết bị ngừng hoạt động.'),
      steps: [P(String.raw`$X$ = số bóng hỏng $\sim B(3000;0{,}0003)\approx\mathcal P(0{,}9)$ ($n$ lớn, $p$ nhỏ). Ngừng hoạt động $=P(X\ge1)=1-e^{-0{,}9}\approx0{,}5934$.`)] }, num(0.5934, 0.0005))),

    ex(Object.assign({ id: 'k2.24', tag: 'dist-poisson', source: { ref: 'Slide 2.4, Bài 24' }, difficulty: 3,
      note: 'Xấp xỉ Poisson $\\lambda=2$ cho $0{,}8647$; tích trực tiếp $1-(1-0{,}0005)^{1000}(1-0{,}0003)^{3000}(1-0{,}0001)^{6000}=0{,}8647$.',
      prompt: P('Thiết bị gồm 10000 bóng bán dẫn hoạt động độc lập: 1000 bóng loại I, 3000 bóng loại II, 6000 bóng loại III. Xác suất bóng loại I, II, III bị hỏng lần lượt là $0{,}0005;\\ 0{,}0003;\\ 0{,}0001$. Thiết bị ngừng hoạt động nếu có ít nhất một bóng hỏng. Tính xác suất thiết bị ngừng hoạt động.'),
      steps: [P(String.raw`Số bóng hỏng tổng cộng là tổng ba nhị thức độc lập, xấp xỉ Poisson với $\lambda=1000\cdot0{,}0005+3000\cdot0{,}0003+6000\cdot0{,}0001=0{,}5+0{,}9+0{,}6=2$.`),
        P(String.raw`$P(\text{ngừng})=1-e^{-2}\approx0{,}8647$.`)] }, num(0.8647, 0.0005))),

    ex(Object.assign({ id: 'k2.25', source: { ref: 'Slide 2.4, Bài 25' }, difficulty: 2,
      prompt: P('$X$ có phân phối đều trên $[0;1]$. Tính xác suất để trong 10 lần quan sát thấy có 8 lần $X$ nhận giá trị trong khoảng $(0{,}2;\\ 0{,}8)$.'),
      steps: [P(String.raw`$p=P(0{,}2<X<0{,}8)=\dfrac{0{,}8-0{,}2}{1-0}=0{,}6$. Bernoulli $n=10$: $\binom{10}8(0{,}6)^8(0{,}4)^2=45\cdot0{,}016796\cdot0{,}16\approx0{,}1209$.`)] }, num(0.1209, 0.0005))),

    ex(Object.assign({ id: 'k2.28', tag: 'dist-normal-approx', source: { ref: 'Slide 2.4, Bài 28' }, difficulty: 3,
      note: 'Xấp xỉ chuẩn (cách trong slide) cho $\\approx0{,}0062$ còn giá trị nhị thức chính xác là $0{,}0035$: sai số tương đối lớn vì ở <em>đuôi</em> của phân phối. Mình nhận đáp án trong khoảng $0{,}0005$–$0{,}0065$.',
      prompt: P('Tính xác suất để trong 1000 sản phẩm có không quá 16 sản phẩm bị lỗi, biết tỉ lệ sản phẩm lỗi của dây chuyền là $0{,}03$.'),
      steps: [P(String.raw`$X\sim B(1000;0{,}03)$, $np=30\ge5$, $n(1-p)=970\ge5$ ⇒ xấp xỉ chuẩn $N(30;\,29{,}1)$, $\sigma=5{,}394$. Hiệu chỉnh liên tục: $P(X\le16)\approx\Phi\left(\dfrac{16+0{,}5-30}{5{,}394}\right)=\Phi(-2{,}50)\approx0{,}0062$.`),
        P(String.raw`Giá trị chính xác (nhị thức): $0{,}0035$. Ở đuôi, xấp xỉ chuẩn kém chính xác (lệch phải của nhị thức khi $p$ nhỏ); Poisson $\mathcal P(30)$ cho $0{,}0039$ gần hơn.`)],
      pitfalls: [P('Quên hiệu chỉnh liên tục (dùng 16 thay vì 16,5): $\\Phi(-2{,}60)=0{,}0047$.')] }, num(0.0035, 0.003))),

    ex(Object.assign({ id: 'k2.29', tag: 'dist-normal-approx', source: { ref: 'Slide 2.4, Bài 29' }, difficulty: 3,
      prompt: P('Trọng lượng tịnh của hộp sữa là 1 kg với sai số cho phép $0{,}05$ kg; hộp dưới $0{,}95$ kg là không đạt. Tỉ lệ hộp không đạt là $0{,}03$. Kiểm tra ngẫu nhiên 1000 hộp. Tính xác suất có trên 950 hộp đạt tiêu chuẩn.'),
      steps: [P(String.raw`$X$ = số hộp đạt $\sim B(1000;0{,}97)$, $\mu=970$, $\sigma^2=29{,}1$, $\sigma=5{,}394$.`),
        P(String.raw`"Trên 950" $=X\ge951$: $P\approx1-\Phi\left(\dfrac{951-0{,}5-970}{5{,}394}\right)=1-\Phi(-3{,}615)=\Phi(3{,}615)\approx0{,}9998$. (Chính xác $0{,}9996$.)`)],
      pitfalls: [P('"Trên 950" nghĩa là $X\\ge951$ (hiệu chỉnh: $950{,}5$); dùng 949,5 hoặc 950,5 sai đối xứng.')] }, num(0.9996, 0.0005))),
  ]);
})();
