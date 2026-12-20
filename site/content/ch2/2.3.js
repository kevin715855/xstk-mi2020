/* Bài 2.3 — Các số đặc trưng: kỳ vọng, phương sai, độ lệch chuẩn, mốt, trung vị (slide 2.3).
   Bài tập: 2.6, 2.7, 2.8, 2.17, 2.18, 2.24, 2.25; slide: k2.14–k2.17. Số liệu kiểm chứng: verify/ch2.py → verify/results/ch2.json. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.3', tag: 'disc-moments', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO_STAT = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> bật cột tần số (SHIFT → SETUP → Thống kê → Tần số: Bật); MENU → Thống kê → 1 biến; nhập $x_i$ vào cột $x$, $p_i$ vào cột FREQ (nhận số thập phân); AC → OPTN → Tính toán 1 biến: $\bar x=E(X)$ và $\sigma_x$ (độ lệch chuẩn <em>tổng thể</em>, chia $n$) cho $\sqrt{V(X)}$ vì $\sum p_i=1$. Không dùng $s_x$. Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '2.3', chapter: 2, title: 'Kỳ vọng, phương sai và các số đặc trưng',
    summary: String.raw`
<h3>Kỳ vọng $E(X)=\mu$ — "trung bình có trọng số"</h3>
<ul>
<li>Rời rạc: $E(X)=\sum x_ip_i$. Liên tục: $E(X)=\int_{-\infty}^{+\infty}xf_X(x)\,dx$ (nếu hội tụ).</li>
<li>Hàm của $X$: $E[g(X)]=\sum g(x_i)p_i$ hoặc $\int g(x)f(x)\,dx$ — <strong>không cần</strong> tìm phân phối của $g(X)$. Nhớ: $E[g(X)]\ne g(E(X))$ nói chung (ví dụ $E(X^2)\ne E(X)^2$).</li>
<li>Tính chất: $E(aX+b)=aE(X)+b$; $E(X\pm Y)=E(X)\pm E(Y)$ (<em>luôn đúng</em>, kể cả không độc lập).</li>
<li>Ứng dụng: trò chơi <em>công bằng</em> khi lợi nhuận kỳ vọng $=0$; chọn phương án có kỳ vọng lợi nhuận lớn hơn; tiền "chênh" $=E(\text{thu})-\text{phí}$.</li>
</ul>
<h3>Phương sai và độ lệch chuẩn — "độ phân tán / rủi ro"</h3>
<ul>
<li>$V(X)=E[(X-\mu)^2]=E(X^2)-[E(X)]^2\ge0$; $\sigma_X=\sqrt{V(X)}$ (cùng đơn vị với $X$).</li>
<li>$V(aX+b)=a^2V(X)$ (hằng số cộng không đổi phương sai, hệ số nhân bình phương). $V(X\pm Y)=V(X)+V(Y)$ <em>chỉ khi $X,Y$ độc lập</em>.</li>
<li>Phương sai nhỏ ⇒ ổn định, rủi ro thấp.</li>
</ul>
<h3>Mốt và trung vị</h3>
<ul>
<li><strong>Mốt</strong> $\operatorname{mod}(X)$: rời rạc — giá trị có xác suất lớn nhất; liên tục — điểm cực đại của $f_X$ (giải $f'=0$, xét dấu).</li>
<li><strong>Trung vị</strong> $\operatorname{med}(X)$: nghiệm của $F_X(x)=\frac12$. Phân vị mức $\alpha$: $F_X(x_\alpha)=\alpha$.</li>
</ul>
<h3>Quy trình tính nhanh</h3>
<ol>
<li>Bảng $\to$ cột $x\cdot p$ (cộng ra $E$) $\to$ cột $x^2\cdot p$ (cộng ra $E(X^2)$) $\to V=E(X^2)-E^2$.</li>
<li>Bài có tham số chưa biết (xác suất $k$, hệ số $A,B$): dùng $\sum p=1$ hoặc $\int f=1$ <em>trước</em>, rồi mới tính $E$.</li>
<li>Biến mới $Y=aX+b$: dùng tính chất tuyến tính, đừng lập lại bảng.</li>
</ol>`,
    formulas: [
      { name: 'Kỳ vọng', tex: String.raw`E(X)=\sum_ix_ip_i\qquad\text{hoặc}\qquad E(X)=\int_{-\infty}^{\infty}xf_X(x)\,dx`, when: 'Hỏi "trung bình", "kỳ vọng", "số tiền trung bình".' },
      { name: 'Kỳ vọng của hàm', tex: String.raw`E[g(X)]=\sum_ig(x_i)p_i\quad\text{hoặc}\quad\int g(x)f_X(x)\,dx`, when: 'Cần $E(X^2)$, chi phí $=g(X)$, lợi nhuận phụ thuộc $X$.' },
      { name: 'Phương sai', tex: String.raw`V(X)=E(X^2)-[E(X)]^2,\qquad\sigma_X=\sqrt{V(X)}`, when: 'Mọi bài hỏi độ phân tán, rủi ro, độ lệch chuẩn.' },
      { name: 'Biến đổi tuyến tính', tex: String.raw`E(aX+b)=aE(X)+b,\qquad V(aX+b)=a^2V(X)`, when: 'Đơn vị tiền/thời gian: phí cố định + hệ số × đại lượng ngẫu nhiên.' },
      { name: 'Mốt, trung vị', tex: String.raw`\operatorname{mod}(X):\ \max p_i\ \text{hoặc}\ f_X'=0;\qquad F_X(\operatorname{med})=\tfrac12`, when: '"Giá trị có khả năng nhất", "chắc chắn nhất", "trung vị".' },
    ],
    examples: [
      { title: 'Ví dụ 25 (slide): bảo hiểm',
        problem: String.raw`<p>Người 25 tuổi sống thêm trên một năm với xác suất $0{,}992$; chết với xác suất $0{,}008$. Bảo hiểm chi trả $1000$ USD, phí $10$ USD. Lợi nhuận trung bình của công ty và phương sai của lợi nhuận?</p>`,
        solution: tbl(['Lợi nhuận $X$', '−990', '10'], [['$P$', '0,008', '0,992']]) + String.raw`<p>$E(X)=-990(0{,}008)+10(0{,}992)=2$ USD (có lãi). $E(X^2)=990^2(0{,}008)+100(0{,}992)=7940$ ⇒ $V(X)=7940-4=7936$: lãi trung bình nhỏ nhưng <em>rủi ro lớn</em>.</p>` },
      { title: 'Ví dụ 28 (slide): mốt và trung vị',
        problem: String.raw`<p>$f_X(x)=\frac34x(2-x)$ với $0\le x\le2$. Tìm $\operatorname{mod}$ và $\operatorname{med}$.</p>`,
        solution: String.raw`<p>$F(x)=\dfrac34x^2-\dfrac{x^3}4$. $F(x)=\frac12\iff x^3-3x^2+2=0\iff(x-1)(x^2-2x-2)=0$ ⇒ $\operatorname{med}=1$ (nghiệm trong $(0,2]$). $f'(x)=\frac32(1-x)$ đổi dấu từ $+$ sang $-$ tại $x=1$ ⇒ $\operatorname{mod}=1$. (Phân phối đối xứng quanh 1 nên trùng.)</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '2.6', source: { ref: 'Bài tập 2.6' }, difficulty: 3,
      prompt: P('Biến ngẫu nhiên rời rạc $X$ chỉ có hai giá trị $x_1<x_2$. Xác suất để $X$ nhận $x_1$ là $0{,}2$. Tìm luật phân phối xác suất của $X$, biết $E(X)=2{,}6$ và độ lệch tiêu chuẩn $\\sigma(X)=0{,}8$.'),
      answer: { final: tbl(['$X$', '1', '3'], [['$P$', '0,2', '0,8']]), checks: ck([['x1', 1, 0.001], ['x2', 3, 0.001]]) },
      steps: [P(String.raw`$P(x_2)=0{,}8$. Hai phương trình: $0{,}2x_1+0{,}8x_2=2{,}6$ và $V=0{,}2x_1^2+0{,}8x_2^2-2{,}6^2=0{,}64$.`),
        P(String.raw`<strong>Mẹo:</strong> với biến hai điểm, $V=p_1p_2(x_2-x_1)^2=0{,}16(x_2-x_1)^2=0{,}64\Rightarrow x_2-x_1=2$ (vì $x_2>x_1$). Thay vào kỳ vọng: $x_1+0{,}8\cdot2=2{,}6\Rightarrow x_1=1$, $x_2=3$.`)],
      pitfalls: [P('Giải ra hai nghiệm rồi quên điều kiện $x_1<x_2$ (nghiệm còn lại có $x_1>x_2$).')] }),

    ex({ id: '2.7', source: { ref: 'Bài tập 2.7' }, difficulty: 3,
      prompt: P('Mỗi khách uống cà phê tại quán mỗi ngày được phát ngẫu nhiên một vé bốc thăm, xác suất trúng thăm là $0{,}1$. Nếu trúng thăm liên tục trong 5 ngày (từ thứ hai đến thứ sáu) sẽ nhận 100 đô la, nếu không thì không được gì. An uống cà phê liên tục tại quán 4 tuần liên tiếp. Gọi $X$ là số tiền (đô la) An được thưởng trong 4 tuần đó. Xác định kỳ vọng và phương sai của $X$.'),
      answer: { final: P(String.raw`Mỗi tuần thắng thưởng w.p. $q=0{,}1^5=10^{-5}$; số tuần được thưởng $N\sim B(4;10^{-5})$ và $X=100N$. $E(X)=100\cdot4\cdot10^{-5}=0{,}004$; $V(X)=100^2\cdot4\cdot10^{-5}(1-10^{-5})\approx0{,}399996$.`), checks: ck([['E', 0.004, 0.00001], ['V', 0.399996, 0.00001]]) },
      steps: [P(String.raw`Tuần $i$ được thưởng khi trúng cả 5 ngày: xác suất $q=(0{,}1)^5=10^{-5}$. 4 tuần độc lập ⇒ $N\sim B(4;q)$, $X=100N$.`),
        P(String.raw`$E(N)=4q$, $V(N)=4q(1-q)$; $E(X)=100E(N)$, $V(X)=100^2V(N)$ (tính chất $V(aN)=a^2V(N)$).`)],
      pitfalls: [P('Dùng $V(X)=100V(N)$ (quên bình phương hệ số).')] }),

    ex({ id: '2.8', source: { ref: 'Bài tập 2.8' }, difficulty: 2,
      prompt: P('Tung đồng xu 10 lần. Biến ngẫu nhiên $X$ được định nghĩa: $X=1$ nếu sự kiện "đúng 3 lần ra mặt sấp" xảy ra và $X=0$ trong trường hợp còn lại. Tính kỳ vọng $E(X)$ và phương sai $V(X)$.'),
      answer: { final: P(String.raw`$p=P(X=1)=\dfrac{\binom{10}3}{2^{10}}=\dfrac{120}{1024}\approx0{,}1172$. $X$ là biến Bernoulli: $E(X)=p\approx0{,}1172$; $V(X)=p(1-p)\approx0{,}1035$.`), checks: ck([['E', 0.1172], ['V', 0.1035]]) },
      steps: [P(String.raw`$X$ chỉ nhận 0 hoặc 1 ⇒ $X\sim\text{Bernoulli}(p)$ với $p=P_{10}(3)=\binom{10}3(0{,}5)^{10}$. $E(X)=p$, $V(X)=p(1-p)$ (vì $X^2=X$).`)],
      pitfalls: [P('Cố coi $X$ là số lần sấp (nhị thức $B(10;0{,}5)$): đề định nghĩa $X$ là chỉ báo của một sự kiện.')] }),

    ex({ id: '2.17', source: { ref: 'Bài tập 2.17' }, difficulty: 2,
      prompt: P('Một người chơi tung con xúc xắc cân đối ba lần. Nếu cả ba lần đều ra mặt 6 thì thu về 36 đô la, nếu hai lần ra mặt 6 thì thu về 2,8 đô la, nếu một lần ra mặt 6 thì thu về 0,4 đô la (không có mặt 6 thì thu về 0). Khi chơi người đó phải nộp $x$ đô la. (a) Tìm $x$ để trò chơi là vô thưởng vô phạt. (b) $x$ bằng bao nhiêu thì trung bình mỗi lần chơi người chơi mất 1 đô la?'),
      answer: { final: P(String.raw`Số mặt 6 $\sim B(3;\tfrac16)$: $P(0,1,2,3)=\dfrac{125}{216},\dfrac{75}{216},\dfrac{15}{216},\dfrac1{216}$. Thu về kỳ vọng $=\dfrac{36\cdot1+2{,}8\cdot15+0{,}4\cdot75}{216}=\dfrac{108}{216}=0{,}5$. (a) $x=0{,}5$ đô la. (b) $x-0{,}5=1\Rightarrow x=1{,}5$ đô la.`),
        checks: ck([['a', 0.5], ['b', 1.5]]) },
      steps: [P(String.raw`Gọi $T$ là số tiền thu về. $E(T)=36\cdot\dfrac1{216}+2{,}8\cdot\dfrac{15}{216}+0{,}4\cdot\dfrac{75}{216}=\dfrac{36+42+30}{216}=0{,}5$.`),
        P(String.raw`Lợi nhuận người chơi $=T-x$; vô thưởng vô phạt $\iff E(T-x)=0\iff x=E(T)$. Mất trung bình 1 đô la $\iff E(T)-x=-1\iff x=E(T)+1$.`)],
      pitfalls: [P('Lấy $x=$ tiền thưởng lớn nhất (36 đô la) hoặc tổng các mức thưởng: "công bằng" chỉ xét <em>kỳ vọng</em>.')] }),

    ex({ id: '2.18', source: { ref: 'Bài tập 2.18' }, difficulty: 3, casio: CASIO_STAT,
      prompt: P('Kiện hàng có 12 sản phẩm: 7 loại I và 5 loại II. Bán một sản phẩm loại I lãi 50 nghìn đồng; một sản phẩm loại II lãi 20 nghìn đồng. Lấy ngẫu nhiên 3 sản phẩm. (a) Tìm quy luật phân phối xác suất của số tiền lãi thu được do bán 3 sản phẩm đó; tính kỳ vọng, phương sai. (b) Viết hàm phân phối và mô tả đồ thị.'),
      answer: { final: tbl(['Lãi $T$ (nghìn)', '60', '90', '120', '150'], [['$P$', '10/220', '70/220', '105/220', '35/220']]) +
        P(String.raw`(a) $T=60+30a$ với $a$ = số loại I; $E(T)=112{,}5$ nghìn; $V(T)\approx536{,}93$. (b) $F(x)=0\ (x\le60);\ 0{,}0455\ (60<x\le90);\ 0{,}3636\ (90<x\le120);\ 0{,}8409\ (120<x\le150);\ 1\ (x>150)$; đồ thị bậc thang, nhảy lên tại $60,90,120,150$.`),
        checks: ck([['p60', 0.0455], ['p90', 0.3182], ['p120', 0.4773], ['p150', 0.1591], ['E', 112.5, 0.01], ['V', 536.93, 0.05], ['F90', 0.0455], ['F120', 0.3636], ['F150', 0.8409], ['F151', 1]]) },
      steps: [P(String.raw`$a$ (số loại I trong 3 sản phẩm) có phân phối siêu bội $\dfrac{\binom7a\binom5{3-a}}{\binom{12}3}$, mẫu số $220$: $a=0,1,2,3$ ⇒ $10,70,105,35$.`),
        P(String.raw`Lãi: $T=50a+20(3-a)=60+30a$. Dùng tuyến tính: $E(a)=3\cdot\dfrac7{12}=1{,}75\Rightarrow E(T)=60+30\cdot1{,}75=112{,}5$.`),
        P(String.raw`$V(T)=30^2V(a)=900\cdot0{,}5966=536{,}93$ ($V(a)=3\cdot\frac7{12}\cdot\frac5{12}\cdot\frac{9}{11}$, hệ số hiệu chỉnh hữu hạn). Hoặc tính trực tiếp từ bảng: $E(T^2)=13\,193{,}18$ ⇒ $V=13\,193{,}18-112{,}5^2$.`)],
      pitfalls: [P('Quên rằng $F(x)=P(X<x)$: đầu mút phải của khoảng thuộc khoảng đó (ví dụ $F(90)=0{,}0455$, chưa gồm $P(T=90)$).')] }),

    ex({ id: '2.24', tag: 'cont-moments', source: { ref: 'Bài tập 2.24' }, difficulty: 2,
      prompt: P(String.raw`Nhu cầu hàng năm về loại hàng A là biến ngẫu nhiên liên tục $X$ (ngàn sản phẩm) có mật độ $f_X(x)=k(30-x)$ với $x\in(0,30)$ và $0$ nếu $x\notin(0,30)$. (a) Tìm $k$. (b) Tìm hàm phân phối $F_X(x)$. (c) Tính nhu cầu trung bình hàng năm về loại hàng đó.`),
      answer: { final: P(String.raw`(a) $k\int_0^{30}(30-x)dx=450k=1\Rightarrow k=\dfrac1{450}$. (b) $F(x)=0\ (x\le0);\ \dfrac{60x-x^2}{900}\ (0<x\le30);\ 1\ (x>30)$. (c) $E(X)=\dfrac1{450}\int_0^{30}x(30-x)dx=\dfrac{4500}{450}=10$ (ngàn sản phẩm).`),
        checks: ck([['k', 0.002222, 0.00001], ['F15', 0.75], ['E', 10, 0.001]]) },
      steps: [P(String.raw`$F(x)=\dfrac1{450}\int_0^x(30-t)dt=\dfrac{30x-x^2/2}{450}$ ⇒ $F(15)=\dfrac{450-112{,}5}{450}=0{,}75$.`),
        P(String.raw`$\int_0^{30}x(30-x)dx=15\cdot900-9000=4500$ ($30\cdot\frac{900}2-\frac{27000}3$).`)] }),

    ex({ id: '2.25', tag: 'cont-moments', source: { ref: 'Bài tập 2.25' }, difficulty: 3,
      prompt: P(String.raw`Hàm phân phối của $X$ liên tục là $F_X(x)=0\ (x\le0)$; $\dfrac12-k\cos x\ (0<x\le\pi)$; $1\ (x>\pi)$. (a) Tìm $k$. (b) Tính $P\left(0<X<\dfrac\pi2\right)$. (c) Tính $E(X)$.`),
      answer: { final: P(String.raw`(a) Liên tục tại $0$: $\frac12-k=0\Rightarrow k=\dfrac12$ (và $F(\pi)=\frac12+k=1$ ✓). (b) $F(\frac\pi2)-F(0)=\dfrac12-0=\dfrac12$. (c) $f(x)=F'(x)=\dfrac12\sin x$ trên $(0,\pi)$; $E(X)=\dfrac12\int_0^\pi x\sin x\,dx=\dfrac12\cdot\pi=\dfrac\pi2\approx1{,}5708$.`),
        checks: ck([['k', 0.5], ['p', 0.5], ['E', 1.5708, 0.0001]]) },
      steps: [P(String.raw`$\int_0^\pi x\sin x\,dx=[-x\cos x+\sin x]_0^\pi=\pi$ (tích phân từng phần). Cũng có thể dùng đối xứng: mật độ $\frac12\sin x$ đối xứng quanh $\frac\pi2$ ⇒ $E(X)=\frac\pi2$.`)] }),

    ex({ id: 'k2.14', source: { ref: 'Slide 2.3, Bài 14' }, difficulty: 1, casio: CASIO_STAT,
      prompt: P('$X$ rời rạc có bảng: $X=0,1,2,3,4$ với $P=0{,}41;\\ 0{,}37;\\ k;\\ 0{,}05;\\ 0{,}01$. (a) Xác định $k$. (b) Tính $E(X)$, $V(X)$ và $\\sigma_X$.'),
      answer: { final: P(String.raw`(a) $k=1-0{,}84=0{,}16$. (b) $E(X)=0{,}88$; $E(X^2)=1{,}62$; $V(X)=1{,}62-0{,}7744=0{,}8456$; $\sigma_X\approx0{,}9196$.`), checks: ck([['k', 0.16], ['E', 0.88], ['V', 0.8456], ['sd', 0.9196]]) },
      steps: [P(String.raw`$E(X)=0+0{,}37+2(0{,}16)+3(0{,}05)+4(0{,}01)=0{,}88$; $E(X^2)=0{,}37+4(0{,}16)+9(0{,}05)+16(0{,}01)=1{,}62$.`)] }),

    ex(Object.assign({ id: 'k2.15', source: { ref: 'Slide 2.3, Bài 15' }, difficulty: 2,
      prompt: P('$X$ là số máy tính cần mua mỗi năm để thay máy cũ hỏng, với $X=0,1,2,3$ có $P=0{,}1;\\ 0{,}3;\\ 0{,}4;\\ 0{,}2$. Chi phí mua một máy là 1200 đô la, công ty được chiết khấu $50X^2$ đô la. Xác định số tiền trung bình công ty bỏ ra để mua máy tính mỗi năm.'),
      steps: [P(String.raw`Số tiền $=g(X)=1200X-50X^2$. $E(X)=1{,}7$; $E(X^2)=0{,}3+4(0{,}4)+9(0{,}2)=3{,}7$.`),
        P(String.raw`$E[g(X)]=1200(1{,}7)-50(3{,}7)=2040-185=1855$ đô la. (Chú ý: không phải $1200E(X)-50[E(X)]^2$.)`)],
      pitfalls: [P('Dùng $E(X^2)=[E(X)]^2=2{,}89$: sai, sai số phương sai $V(X)=E(X^2)-[E(X)]^2$.')] }, num(1855, 0.01))),

    ex({ id: 'k2.16', tag: 'cont-moments', flag: 'ambiguous', source: { ref: 'Slide 2.3, Bài 16' }, difficulty: 3,
      note: 'Như đề in ($x>4$), hàm $\\dfrac{32}{(x+4)^3}$ có $\\int_4^\\infty=\\dfrac14\\ne1$ nên <strong>không là hàm mật độ</strong>. Với miền $x>0$ thì $\\int_0^\\infty=1$ (hợp lý với "thời gian nằm viện") và $E(X)=4$ ngày. Mình giải theo miền $x>0$.',
      prompt: P(String.raw`Thời gian nằm viện sau phẫu thuật (ngày) là biến liên tục $X$ có mật độ $f_X(x)=\dfrac{32}{(x+4)^3}$ khi $x>4$ (đề in), $0$ khi $x\le4$. Tính thời gian nằm viện trung bình. (Xem ghi chú về đề.)`),
      answer: { final: P(String.raw`Đề in $x>4$ cho $\int f=\frac14$ (không phải mật độ). Với $x>0$: $\int_0^\infty\frac{32}{(x+4)^3}dx=1$ và $E(X)=\int_0^\infty\frac{32x}{(x+4)^3}dx=32\left[\dfrac14-\dfrac4{2\cdot16}\right]=4$ ngày.`),
        checks: ck([['total_x_gt4', 0.25], ['total_x_gt0', 1], ['E_x_gt0', 4, 0.001]]) },
      steps: [P(String.raw`<strong>Luôn kiểm tra $\int f=1$ trước khi tính kỳ vọng.</strong> $\int_4^\infty32(x+4)^{-3}dx=\left[-16(x+4)^{-2}\right]_4^\infty=\frac{16}{64}=\frac14$.`),
        P(String.raw`Với $x>0$: $\int_0^\infty32(x+4)^{-3}dx=\frac{16}{16}=1$. $E(X)=\int_0^\infty\dfrac{32x}{(x+4)^3}dx=32\int_0^\infty\left[\dfrac1{(x+4)^2}-\dfrac4{(x+4)^3}\right]dx=32\left(\dfrac14-\dfrac4{32}\right)=4$.`)],
      pitfalls: [P('Tính kỳ vọng mà không thử kiểm tra mật độ: đề (hoặc bản chép đề) có thể in sai.')] }),

    ex({ id: 'k2.17', tag: 'cont-density', flag: 'ambiguous', source: { ref: 'Slide 2.3, Bài 17' }, difficulty: 3,
      note: 'Từ $\\int f=1$ và $E(X)=\\frac14$ giải ra $A=2$, $B=-3$ nhưng khi đó $f(x)=2-3x^2<0$ với $x>\\sqrt{2/3}\\approx0{,}816$ (ví dụ $f(1)=-1$): <strong>không là hàm mật độ</strong>. Có vẻ đề muốn $E(X)=\\frac34$: khi đó $A=0$, $B=3$, $f=3x^2$.',
      prompt: P(String.raw`Mật độ của biến ngẫu nhiên liên tục $X$ có dạng $f_X(x)=A+Bx^2$ với $x\in[0;1]$, $0$ ngoài đoạn đó. Tìm $A$ và $B$ biết rằng $E(X)=\frac14$ (xem ghi chú).`),
      answer: { final: P(String.raw`$\int_0^1(A+Bx^2)dx=A+\dfrac B3=1$, $E(X)=\dfrac A2+\dfrac B4=\dfrac14\Rightarrow A=2$, $B=-3$. Nhưng $f(1)=-1<0$ ⇒ <strong>không tồn tại</strong> mật độ thỏa đề. (Nếu $E(X)=\frac34$ thì $A=0$, $B=3$.)`),
        checks: ck([['A', 2, 0], ['B', -3, 0], ['f_at_1', -1, 0], ['A34', 0, 0], ['B34', 3, 0]]) },
      steps: [P(String.raw`Hai phương trình tuyến tính trong $A,B$: $A+\frac B3=1$ và $\frac A2+\frac B4=\frac14$ (nhân 4: $2A+B=1$). Từ phương trình đầu $A=1-\frac B3$ ⇒ $2-\frac{2B}3+B=1\Rightarrow\frac B3=-1\Rightarrow B=-3$, $A=2$.`),
        P(String.raw`<strong>Kiểm tra điều kiện $f\ge0$ trên $[0,1]$</strong>: $f(1)=2-3=-1<0$ ⇒ vi phạm. Bài học: tìm tham số xong phải thử lại tính không âm.`)] }),
  ]);
})();
