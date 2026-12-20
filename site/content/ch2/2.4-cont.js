/* Bài 2.4 (tiếp) — phân phối LIÊN TỤC thông dụng: mũ, đều, chuẩn; so sánh phương án. Bài học nằm ở 2.4.js.
   Bài tập: 2.30, 2.41–2.43, 2.45, 2.46, 2.48–2.51; slide: k2.26, k2.27, k2.30.
   Số liệu kiểm chứng: verify/ch2.py → verify/results/ch2.json (SciPy). Slide dùng bảng Φ(z) = P(Z < z); web dùng giá trị chính xác. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.4', tag: 'dist-normal', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO_NORM = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> nếu có chế độ <strong>Phân phối</strong> chọn Chuẩn (Normal CD) nhập cận dưới/trên, $\sigma$, $\mu$; tìm $z$ ngược từ xác suất bằng Inverse Normal. Nếu không, dùng bảng $\Phi(z)$ trong slide (làm tròn $z$ đến 2 chữ số thập phân). Chưa thử trên máy.</p>` };

  XSTK.registry.addExercises([
    ex({ id: '2.30', tag: 'dist-exp', source: { ref: 'Bài tập 2.30' }, difficulty: 1,
      prompt: P(String.raw`Thời gian phục vụ mỗi khách hàng tại cửa hàng ăn nhanh là biến ngẫu nhiên $X$ (phút/khách) có mật độ $f_X(x)=5e^{-5x}$ khi $x>0$, $0$ khi $x\le0$. (a) Tìm xác suất thời gian phục vụ một khách nằm trong khoảng $(0{,}4;\ 1)$ phút. (b) Tính thời gian trung bình để phục vụ một khách hàng.`),
      answer: { final: P(String.raw`$X\sim\text{Exp}(5)$. (a) $P(0{,}4<X<1)=e^{-5\cdot0{,}4}-e^{-5\cdot1}=e^{-2}-e^{-5}\approx0{,}1286$. (b) $E(X)=\dfrac15=0{,}2$ phút $=12$ giây.`), checks: ck([['p', 0.1286], ['E', 0.2, 0.001]]) },
      steps: [P(String.raw`$P(a<X<b)=e^{-\lambda a}-e^{-\lambda b}$ (từ $P(X>x)=e^{-\lambda x}$). Nhận dạng: $f=\lambda e^{-\lambda x}$ với $\lambda=5$.`)] }),

    ex({ id: '2.41', source: { ref: 'Bài tập 2.41' }, difficulty: 2, casio: CASIO_NORM,
      prompt: P('$X$ có phân phối chuẩn với trung bình là 3 và phương sai là $0{,}16$. (a) Tính $P(X>3)$, $P(X>3{,}784)$. (b) Tìm $c$ sao cho $P(3-c<X<3+c)=0{,}9$.'),
      answer: { final: P(String.raw`$\sigma=\sqrt{0{,}16}=0{,}4$. (a) $P(X>3)=0{,}5$; $P(X>3{,}784)=1-\Phi\left(\dfrac{0{,}784}{0{,}4}\right)=1-\Phi(1{,}96)=0{,}025$. (b) $2\Phi\left(\dfrac c{0{,}4}\right)-1=0{,}9\Rightarrow\Phi\left(\dfrac c{0{,}4}\right)=0{,}95\Rightarrow\dfrac c{0{,}4}=1{,}645\Rightarrow c\approx0{,}658$.`),
        checks: ck([['pgt3', 0.5], ['pgt3784', 0.025], ['c', 0.658, 0.001]]) },
      steps: [P(String.raw`Chú ý $N(3;0{,}16)$ có <strong>phương sai</strong> $0{,}16$ nên $\sigma=0{,}4$ (không phải $0{,}16$).`),
        P(String.raw`(b) $P(|X-\mu|<c)=2\Phi(c/\sigma)-1$ (hệ quả 4(c)). Phân vị $\Phi^{-1}(0{,}95)=1{,}645$.`)],
      pitfalls: [P('Lấy $\\sigma=0{,}16$: sai ở mọi giá trị chuẩn hóa $z$.')] }),

    ex(Object.assign({ id: '2.42', tag: 'cont-moments', source: { ref: 'Bài tập 2.42' }, difficulty: 3,
      prompt: P(String.raw`Biên độ dao động của một vật là biến ngẫu nhiên liên tục có hàm phân phối $F_X(x)=1-e^{-x^2/(2\sigma^2)}$ khi $x\ge0$ và $0$ khi $x<0$, trong đó $\sigma$ là tham số đã biết. Tính xác suất để biên độ dao động đó lớn hơn trị trung bình của nó.`),
      steps: [P(String.raw`$f(x)=F'(x)=\dfrac x{\sigma^2}e^{-x^2/(2\sigma^2)}$, $x\ge0$. $E(X)=\int_0^\infty\dfrac{x^2}{\sigma^2}e^{-x^2/(2\sigma^2)}dx=\sigma\sqrt{\dfrac\pi2}$ (tích phân từng phần, tích phân Gauss).`),
        P(String.raw`$P(X>E(X))=1-F(E)=\exp\left(-\dfrac{E^2}{2\sigma^2}\right)=\exp\left(-\dfrac{\sigma^2\pi/2}{2\sigma^2}\right)=e^{-\pi/4}\approx0{,}4559$ — <strong>không phụ thuộc $\sigma$</strong>.`)],
      pitfalls: [P('Cho rằng "xác suất vượt trung bình" luôn $=0{,}5$: chỉ đúng với phân phối đối xứng. Phân phối này lệch phải.')] }, num(0.4559, 0.0005))),

    ex(Object.assign({ id: '2.43', source: { ref: 'Bài tập 2.43 (= slide Ví dụ 43)' }, difficulty: 3, casio: CASIO_NORM,
      prompt: P('Lãi suất (%) đầu tư vào một dự án trong năm 2019 được coi là biến ngẫu nhiên có phân phối chuẩn. Theo đánh giá, với xác suất $0{,}1587$ cho lãi suất lớn hơn 20% và với xác suất $0{,}0228$ cho lãi suất lớn hơn 25%. Vậy khả năng đầu tư mà không bị lỗ là bao nhiêu?'),
      steps: [P(String.raw`$P(X>20)=0{,}1587\Rightarrow\Phi\left(\frac{20-\mu}\sigma\right)=0{,}8413\Rightarrow\frac{20-\mu}\sigma=1$. $P(X>25)=0{,}0228\Rightarrow\Phi\left(\frac{25-\mu}\sigma\right)=0{,}9772\Rightarrow\frac{25-\mu}\sigma=2$.`),
        P(String.raw`Trừ hai phương trình: $\dfrac5\sigma=1\Rightarrow\sigma=5$, $\mu=15$. Không lỗ: $X\ge0$: $P=1-\Phi\left(\dfrac{0-15}5\right)=1-\Phi(-3)=\Phi(3)=0{,}99865$.`)],
      pitfalls: [P('Dùng $\\Phi(z)=0{,}1587$ thay vì $1-0{,}1587$ (phải chuyển $P(X>a)$ sang $\\Phi$ bằng phần bù).')] }, num(0.99865, 0.0005))),

    ex({ id: '2.45', tag: 'dist-compare', source: { ref: 'Bài tập 2.45' }, difficulty: 3, casio: CASIO_NORM,
      prompt: P('Công ty dự định áp dụng một trong hai phương án kinh doanh. Phương án 1: lợi nhuận $X_1$ (triệu đồng/tháng) có phân phối chuẩn $N(140;\\ 2500)$. Phương án 2: $X_2\\sim N(200;\\ 3600)$. Công ty tồn tại và phát triển thì lợi nhuận phải đạt ít nhất 80 triệu đồng/tháng. Hỏi nên áp dụng phương án nào để rủi ro thấp hơn?'),
      answer: { final: P(String.raw`Rủi ro $=P(X<80)$. PA1: $\sigma=50$: $\Phi\left(\frac{80-140}{50}\right)=\Phi(-1{,}2)\approx0{,}1151$. PA2: $\sigma=60$: $\Phi\left(\frac{80-200}{60}\right)=\Phi(-2)\approx0{,}0228$. ⇒ chọn <strong>phương án 2</strong> (rủi ro thấp hơn).`), checks: ck([['r1', 0.1151], ['r2', 0.0228]]) },
      steps: [P(String.raw`Phương sai $2500$ và $3600$ ⇒ độ lệch chuẩn $50$ và $60$. Phương án 2 có phương sai lớn hơn nhưng kỳ vọng lớn hơn nhiều nên khả năng dưới 80 lại nhỏ hơn.`)],
      pitfalls: [P('Chọn phương án có phương sai nhỏ hơn: "rủi ro" ở đây được đo bằng xác suất không đạt ngưỡng, không phải phương sai.')] }),

    ex({ id: '2.46', tag: 'dist-normal-approx', source: { ref: 'Bài tập 2.46' }, difficulty: 3, casio: CASIO_NORM,
      note: 'Ý (b): $np=100\\cdot0{,}02275=2{,}275<5$ nên <strong>không</strong> được xấp xỉ chuẩn. Tính nhị thức trực tiếp ($0{,}0190$) hoặc xấp xỉ Poisson $\\lambda=2{,}275$ ($0{,}0198$); mình nhận cả hai.',
      prompt: P('Trọng lượng của một loại trái cây có phân phối chuẩn, trung bình 250 g, độ lệch chuẩn 5 g. Trái loại I là trái có trọng lượng không nhỏ hơn 260 g. (a) Một người lấy 1 trái từ sọt; tính xác suất lấy được trái loại I. (b) Nếu lấy được trái loại I thì người này sẽ mua sọt đó. Người này kiểm tra 100 sọt. Tính xác suất người này mua được 6 sọt.'),
      answer: { final: P(String.raw`(a) $P(X\ge260)=1-\Phi(2)\approx0{,}02275$. (b) Số sọt mua $Y\sim B(100;\,0{,}02275)$: $P(Y=6)=\binom{100}6(0{,}02275)^6(0{,}97725)^{94}\approx0{,}0190$ (Poisson $\lambda=2{,}275$: $0{,}0198$).`),
        checks: ck([['a', 0.02275, 0.0001], ['b', 0.019, 0.001]]) },
      steps: [P(String.raw`(b) Mỗi sọt độc lập: $Y\sim B(100;p)$ với $p$ từ (a). Vì $np<5$, dùng công thức nhị thức (hoặc Poisson $\lambda=np$) chứ không dùng chuẩn.`)],
      pitfalls: [P('Dùng chuẩn xấp xỉ khi $np<5$: sai số lớn (xác suất ở đuôi trái).')] }),

    ex({ id: '2.48', tag: 'dist-normal-approx', source: { ref: 'Bài tập 2.48' }, difficulty: 3, casio: CASIO_NORM,
      prompt: P('Trong một kỳ thi điểm trung bình là 80 và độ lệch chuẩn là 10; điểm có phân phối chuẩn. (a) Nếu giáo viên muốn 25% số sinh viên đạt điểm A (nhóm cao nhất) thì điểm thấp nhất để đạt điểm A là bao nhiêu? (b) Chọn ngẫu nhiên 50 sinh viên, tính xác suất trong đó có nhiều hơn 10 sinh viên đạt điểm A.'),
      answer: { final: P(String.raw`(a) $P(X>a)=0{,}25\Rightarrow\Phi\left(\frac{a-80}{10}\right)=0{,}75\Rightarrow\frac{a-80}{10}=0{,}6745\Rightarrow a\approx86{,}74$. (b) Số SV đạt A: $Y\sim B(50;0{,}25)$, $np=12{,}5\ge5$, $n(1-p)=37{,}5\ge5$. $P(Y>10)=P(Y\ge11)$: chính xác $0{,}7378$; xấp xỉ chuẩn có hiệu chỉnh $1-\Phi\left(\frac{10{,}5-12{,}5}{3{,}062}\right)=\Phi(0{,}653)\approx0{,}743$.`),
        checks: ck([['a', 86.74, 0.05], ['b', 0.7378, 0.007]]) },
      steps: [P(String.raw`(a) Phân vị 75%: $z_{0{,}25}=0{,}6745$ (tra bảng ngược, $\Phi(0{,}67)=0{,}7486$, $\Phi(0{,}68)=0{,}7517$ ⇒ khoảng $0{,}675$). $a=80+10(0{,}6745)$.`),
        P(String.raw`(b) "Nhiều hơn 10" $=Y\ge11$; với hiệu chỉnh liên tục dùng $10{,}5$: $\sigma=\sqrt{50\cdot0{,}25\cdot0{,}75}=3{,}062$.`)],
      pitfalls: [P('Dùng $10$ hoặc $11$ thay vì $10{,}5$ (hiệu chỉnh liên tục). "Nhiều hơn 10" $\\ne$ "ít nhất 10".')] }),

    ex(Object.assign({ id: '2.49', source: { ref: 'Bài tập 2.49' }, difficulty: 1, casio: CASIO_NORM,
      prompt: P('Đường kính của một loại chi tiết do một máy sản xuất có phân phối chuẩn với kỳ vọng 20 mm và độ lệch chuẩn $0{,}2$ mm. Tính xác suất để lấy ngẫu nhiên một chi tiết có đường kính trong khoảng $19{,}9$ mm đến $20{,}3$ mm.'),
      steps: [P(String.raw`$P=\Phi\left(\frac{20{,}3-20}{0{,}2}\right)-\Phi\left(\frac{19{,}9-20}{0{,}2}\right)=\Phi(1{,}5)-\Phi(-0{,}5)=0{,}93319-0{,}30854=0{,}6247$.`)],
      pitfalls: [P('Dùng $\\Phi(1{,}5)-\\Phi(0{,}5)$: bỏ quên dấu âm của cận dưới.')] }, num(0.6247, 0.0005))),

    ex({ id: '2.50', source: { ref: 'Bài tập 2.50' }, difficulty: 3, casio: CASIO_NORM,
      prompt: P('Chiều cao của nam giới trưởng thành là biến ngẫu nhiên chuẩn với trung bình 160 cm và độ lệch chuẩn 6 cm. Tìm xác suất để đo ngẫu nhiên 4 người thì có ít nhất một người có chiều cao nằm trong khoảng (158–162) cm.'),
      answer: { final: P(String.raw`$p=P(158<X<162)=2\Phi\left(\dfrac26\right)-1=2\Phi(0{,}333)-1\approx0{,}2611$. Ít nhất một trong 4 người (độc lập): $1-(1-p)^4=1-0{,}7389^4\approx0{,}7019$.`), checks: ck([['p', 0.2611], ['p4', 0.7019]]) },
      steps: [P(String.raw`Hai bước: (1) xác suất một người nằm trong khoảng ($p$); (2) Bernoulli/phần bù cho 4 người độc lập: "ít nhất một" $=1-(1-p)^4$.`)],
      pitfalls: [P('Quên bước (2): trả lời $0{,}2611$.')] }),

    ex({ id: '2.51', tag: 'dist-compare', source: { ref: 'Bài tập 2.51' }, difficulty: 3,
      note: 'Mình đọc $N(0;25)$ theo quy ước của slide: $N(\\mu;\\sigma^2)$, tức phương sai $25$ ($\\sigma=5$). Nếu đề có ý $\\sigma=25$ thì kết luận vẫn là phương pháp 2 nhưng chênh lệch lớn hơn.',
      prompt: P('Dùng hai phương pháp để tính sai số của một biến ngẫu nhiên. Phương pháp 1: sai số bằng $2X$ với $X\\sim N(0;\\ 25)$. Phương pháp 2: sai số bằng tổng hai biến ngẫu nhiên độc lập $Y=Y_1+Y_2$ trong đó $E(Y_1)=E(Y_2)=0$ và $\\sigma(Y_1)=\\sigma(Y_2)=5$. Hỏi phương pháp nào được ưa dùng hơn?'),
      answer: { final: P(String.raw`PP1: $V(2X)=4\cdot25=100$ ($\sigma=10$). PP2: $V(Y_1+Y_2)=25+25=50$ ($\sigma\approx7{,}07$) vì độc lập. Cả hai có kỳ vọng $0$; <strong>phương pháp 2</strong> có phương sai nhỏ hơn nên sai số ổn định hơn ⇒ nên dùng PP2.`), checks: ck([['V1', 100, 0.001], ['V2', 50, 0.001]]) },
      steps: [P(String.raw`$V(aX)=a^2V(X)$ (hệ số bình phương) — còn $V(Y_1+Y_2)=V(Y_1)+V(Y_2)$ chỉ vì độc lập (nếu không có thêm số hạng hiệp phương sai).`)],
      pitfalls: [P('Hiểu $2X$ như $X+X$ rồi viết $V=V(X)+V(X)=50$: $X$ và $X$ <em>không</em> độc lập; $V(X+X)=4V(X)$.')] }),

    ex(Object.assign({ id: 'k2.26', tag: 'dist-uniform', source: { ref: 'Slide 2.4, Bài 26' }, difficulty: 2,
      prompt: P('Tuyến xe bus Hà Nội – Hưng Yên khởi hành từ bến xe Giáp Bát lúc 6 giờ sáng và cứ 30 phút lại có một chuyến xuất bến. Một khách hàng đến bến trong khoảng từ 7 giờ đến 8 giờ (thời điểm đến ngẫu nhiên đều). Tính xác suất để người đó phải chờ trên 15 phút.'),
      steps: [P(String.raw`Các chuyến: 7:00, 7:30, 8:00. Gọi $T$ là thời điểm đến (phút sau 7:00), $T\sim U[0;60]$. Chờ trên 15 phút ⇔ $T\in(0;15)$ (chuyến kế tiếp 7:30) hoặc $T\in(30;45)$ (chuyến kế tiếp 8:00).`),
        P(String.raw`$P=\dfrac{15+15}{60}=0{,}5$.`)] }, num(0.5, 0.0005))),

    ex({ id: 'k2.27', source: { ref: 'Slide 2.4, Bài 27' }, difficulty: 3, casio: CASIO_NORM,
      prompt: P('$X$ (kg) là trọng lượng một bao bột mì từ dây chuyền tự động, $X\\sim N(15;\\ 0{,}2^2)$. (a) Tính tỷ lệ các bao có trọng lượng sai lệch so với tiêu chuẩn 15 kg không quá 400 g. (b) Chọn ngẫu nhiên một bao: xác suất bao có trọng lượng trên 15,4 kg. (c) Khi chọn 100 bao thì số bao có khả năng nhất có trọng lượng sai lệch không quá 400 g là bao nhiêu?'),
      answer: { final: P(String.raw`$\sigma=0{,}2$. (a) $P(|X-15|\le0{,}4)=2\Phi(2)-1=0{,}9545$. (b) $P(X>15{,}4)=1-\Phi(2)=0{,}0228$. (c) Số bao thỏa $\sim B(100;\,0{,}9545)$; mốt $=\lfloor(n+1)p\rfloor=\lfloor101\cdot0{,}9545\rfloor=\lfloor96{,}4\rfloor=96$.`), checks: ck([['a', 0.9545], ['b', 0.0228, 0.0001], ['mod', 96, 0]]) },
      steps: [P(String.raw`Chú ý "$N(15;0{,}2^2)$": phương sai là $0{,}2^2=0{,}04$ nên $\sigma=0{,}2$ (trong slide chữ "$0{,}2^2$" bị in thành "0,22" khi trích văn bản). Đổi 400 g $=0{,}4$ kg.`),
        P(String.raw`(c) Số bao đạt $Y\sim B(100;0{,}9545)$; mốt thỏa $(n+1)p-1\le\operatorname{mod}\le(n+1)p$, tức $95{,}4\le\operatorname{mod}\le96{,}4$ ⇒ $96$.`)],
      pitfalls: [P('Đọc "$0{,}2^2$" thành $0{,}22$ (sai).')] }),

    ex({ id: 'k2.30', tag: 'dist-exp', source: { ref: 'Slide 2.4, Bài 30' }, difficulty: 2,
      prompt: P('Tuổi thọ $X$ (giờ) của một loại đèn compact là biến ngẫu nhiên có phân phối mũ với tham số $\\lambda=0{,}0005$. (a) Tuổi thọ trung bình? (b) Xác suất bóng chiếu sáng được ít nhất 1000 giờ? (c) Biết bóng đã chiếu sáng được 500 giờ, xác suất chiếu sáng thêm 500 giờ nữa?'),
      answer: { final: P(String.raw`(a) $E(X)=\dfrac1\lambda=2000$ giờ. (b) $P(X\ge1000)=e^{-0{,}0005\cdot1000}=e^{-0{,}5}\approx0{,}6065$. (c) Tính chất không nhớ $P(X>s+t\mid X>t)=P(X>s)$ với $s=t=500$ ⇒ $e^{-0{,}0005\cdot500}=e^{-0{,}25}\approx0{,}7788$.`),
        checks: ck([['a', 2000, 0.5], ['b', 0.6065], ['c', 0.7788]]) },
      steps: [P(String.raw`(c) "chiếu sáng thêm 500 giờ nữa" tức tổng $\ge1000$ giờ, biết đã qua 500: $P(X>1000\mid X>500)=\dfrac{e^{-0{,}5}}{e^{-0{,}25}}=e^{-0{,}25}=0{,}7788$ — bằng $P(X>500)$: <strong>không nhớ</strong>.`)],
      pitfalls: [P('Chia nhầm: tính $P(X>1000)$ như không có điều kiện (ra $0{,}6065$).')] }),
  ]);
})();
