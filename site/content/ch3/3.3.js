/* Bài 3.3 — Hiệp phương sai và hệ số tương quan (slide 3.3).
   Bài tập 2025: 3.2, 3.3, 3.4; slide: k3.4 (Ví dụ 22). Số liệu kiểm chứng: verify/ch3.py → verify/results/ch3.json. */
(function () {
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const P = (s) => '<p>' + s + '</p>';
  const T = 0.0005;
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? T : tol }));
  const ex = (o) => Object.assign({ chapter: 3, lesson: '3.3', tag: 'bivar-cov', kind: 'open', verified: true, pitfalls: [] }, o);
  const CASIO = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> MENU → Thống kê → 1 biến, nhập giá trị của $X$ (hoặc $Y$) và xác suất vào cột tần số (cột FREQ nhận cả số thập phân); đọc $\bar x$ chính là $E(X)$. Với $E(XY)$, $\operatorname{Cov}$ thường tính tay từ bảng.</p>` };

  XSTK.registry.addLesson({
    id: '3.3', chapter: 3, title: 'Hiệp phương sai và hệ số tương quan',
    summary: String.raw`
<p>Hiệp phương sai đo <strong>mức độ phụ thuộc tuyến tính</strong> giữa $X$ và $Y$; hệ số tương quan là phiên bản chuẩn hóa trong $[-1;1]$.</p>
<ul>
<li>$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$. Dấu dương: $Y$ có xu hướng tăng khi $X$ tăng; dấu âm: ngược lại. $\operatorname{Cov}(X,X)=V(X)$.</li>
<li><strong>Độc lập ⇒ $\operatorname{Cov}=0$, nhưng ngược lại sai.</strong> Ví dụ bài 3.2: $\operatorname{Cov}=0$ mà vẫn không độc lập. Muốn chứng minh <em>không độc lập</em> chỉ cần chỉ ra một ô $p_{ij}\ne p_ip_j$.</li>
<li>$\operatorname{Cov}(aX,Y)=a\operatorname{Cov}(X,Y)$; $\operatorname{Cov}(X+Z,Y)=\operatorname{Cov}(X,Y)+\operatorname{Cov}(Z,Y)$.</li>
<li>$V(aX+bY+c)=a^2V(X)+b^2V(Y)+2ab\operatorname{Cov}(X,Y)$. Độc lập: $V(aX\pm bY)=a^2V(X)+b^2V(Y)$.</li>
<li>$\rho_{X,Y}=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1;1]$; $\rho=\pm1$ khi $Y=aX+b$ tuyến tính; độc lập ⇒ $\rho=0$. "Có tương quan" nghĩa là $\rho\ne0$.</li>
<li><strong>Ma trận hiệp phương sai</strong> $\Sigma=\begin{pmatrix}V(X)&\operatorname{Cov}\\\operatorname{Cov}&V(Y)\end{pmatrix}$: đối xứng, xác định không âm.</li>
</ul>
<h3>Quy trình với bảng đồng thời</h3>
<ol><li>Cộng hàng/cột lấy bảng biên của $X$, $Y$.</li><li>Tính $E(X),E(Y),E(X^2),E(Y^2)\Rightarrow V$.</li><li>Tính $E(XY)=\sum xy\,p(x,y)$ <em>trên bảng đồng thời</em>.</li><li>$\operatorname{Cov}=E(XY)-E(X)E(Y)$, rồi $\rho$.</li></ol>`,
    formulas: [
      { name: 'Hiệp phương sai', tex: String.raw`\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y),\qquad E(XY)=\sum_{x,y}xy\,p(x,y)\ \ \text{hoặc}\ \ \iint xy\,f\,dx\,dy`, when: 'Mọi bài hỏi hiệp phương sai, tương quan.' },
      { name: 'Hệ số tương quan', tex: String.raw`\rho_{X,Y}=\dfrac{\operatorname{Cov}(X,Y)}{\sqrt{V(X)V(Y)}}\in[-1;1]`, when: 'Hỏi "có tương quan không": $\\rho\\ne0$ ⇒ có tương quan.' },
      { name: 'Phương sai của tổ hợp tuyến tính', tex: String.raw`V(aX+bY+c)=a^2V(X)+b^2V(Y)+2ab\operatorname{Cov}(X,Y)`, when: 'Độc lập thì bỏ số hạng $2ab\\operatorname{Cov}$.' },
      { name: 'Ma trận hiệp phương sai', tex: String.raw`\Sigma=\begin{pmatrix}V(X)&\operatorname{Cov}(X,Y)\\\operatorname{Cov}(X,Y)&V(Y)\end{pmatrix}`, when: 'Đề hỏi "lập ma trận hiệp phương sai".' },
    ],
    examples: [
      { title: 'Ví dụ 20 (slide) = bài 3.2: Cov = 0 nhưng không độc lập',
        problem: String.raw`<p>Xem đề bài 3.2 bên dưới: tính $\operatorname{Cov}(X,Y)$ và xét tính độc lập.</p>`,
        solution: String.raw`<ol><li>$E(X)=-\dfrac7{15}$, $E(Y)=0$, $E(XY)=\dfrac4{15}-\dfrac4{15}=0$ nên $\operatorname{Cov}=0$.</li>
<li>$P(X=-1,Y=-1)=\dfrac4{15}\ne P(X=-1)P(Y=-1)=\dfrac9{15}\cdot\dfrac5{15}=\dfrac15$ ⇒ không độc lập.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '3.2', source: { ref: 'Bài tập 3.2' }, difficulty: 2,
      prompt: P('Bảng phân phối đồng thời của $X,Y$:') + tbl(['X \\ Y', '−1', '0', '1'], [['−1', '4/15', '1/15', '4/15'], ['0', '1/15', '2/15', '1/15'], ['1', '0', '2/15', '0']]) +
        P('(a) Tính $E(X)$, $E(Y)$, $\\operatorname{cov}(X,Y)$. (b) $X$ và $Y$ có độc lập không? (c) Tìm bảng phân phối xác suất của $X$ và của $Y$.'),
      answer: { final: P(String.raw`(a) $E(X)=-\dfrac7{15}$, $E(Y)=0$, $E(XY)=0\Rightarrow\operatorname{cov}=0$. (b) Không độc lập ($P(-1,-1)=\dfrac4{15}\ne\dfrac9{15}\cdot\dfrac5{15}$). (c) $X$: $P(-1)=\dfrac9{15}$, $P(0)=\dfrac4{15}$, $P(1)=\dfrac2{15}$; $Y$: mỗi giá trị $-1,0,1$ có xác suất $\dfrac13$.`),
        checks: ck([['EX', -0.4667], ['EY', 0], ['cov', 0], ['indep', 0, 0], ['pXm1', 0.6], ['pX0', 0.2667], ['pX1', 0.1333], ['pYm1', 0.3333], ['pY0', 0.3333], ['pY1', 0.3333]]) },
      steps: [P(String.raw`<strong>(c)</strong> Cộng hàng: $P(X=-1)=\dfrac{4+1+4}{15}=\dfrac9{15}$, $P(X=0)=\dfrac4{15}$, $P(X=1)=\dfrac2{15}$. Cộng cột: $P(Y=-1)=\dfrac{4+1+0}{15}=\dfrac5{15}$, $P(Y=0)=\dfrac{1+2+2}{15}=\dfrac5{15}$, $P(Y=1)=\dfrac{4+1+0}{15}=\dfrac5{15}$.`),
        P(String.raw`<strong>(a)</strong> $E(X)=(-1)\dfrac9{15}+0+1\cdot\dfrac2{15}=-\dfrac7{15}$; $E(Y)=\dfrac{-5+0+5}{15}=0$. $E(XY)=\sum xy\,p$: chỉ các ô có $x\ne0$ và $y\ne0$ đóng góp: $(-1)(-1)\dfrac4{15}+(-1)(1)\dfrac4{15}+(1)(\pm1)\cdot0=0$. Vậy $\operatorname{cov}=0-\left(-\dfrac7{15}\right)\cdot0=0$.`),
        P(String.raw`<strong>(b)</strong> $\operatorname{Cov}=0$ chưa kết luận được độc lập. Kiểm tra ô $(-1,-1)$: $\dfrac4{15}$ so với $\dfrac9{15}\cdot\dfrac5{15}=\dfrac1{5}=\dfrac3{15}$ ⇒ khác ⇒ <strong>không độc lập</strong>.`)],
      pitfalls: [P('Sai lầm kinh điển: "cov = 0 nên độc lập". Chiều đúng chỉ là độc lập ⇒ cov = 0.')] }),

    ex({ id: '3.3', source: { ref: 'Bài tập 3.3' }, difficulty: 2,
      prompt: P('Bảng phân phối đồng thời của $X,Y$:') + tbl(['X \\ Y', '1', '2', '3'], [['1', '0,17', '0,13', '0,25'], ['2', '0,10', '0,30', '0,05']]) +
        P('(a) Lập bảng phân phối của $X$ và của $Y$. (b) Lập ma trận hiệp phương sai của $(X,Y)$. (c) Tìm hệ số tương quan. (d) $X$ và $Y$ có độc lập không?'),
      answer: { final: P(String.raw`(a) $X$: $P(1)=0{,}55$, $P(2)=0{,}45$; $Y$: $P(1)=0{,}27$, $P(2)=0{,}43$, $P(3)=0{,}30$. (b) $E(X)=1{,}45$, $E(Y)=2{,}03$, $V(X)=0{,}2475$, $V(Y)=0{,}5691$, $\operatorname{Cov}=2{,}88-1{,}45\cdot2{,}03=-0{,}0635$ ⇒ $\Sigma=\begin{pmatrix}0{,}2475&-0{,}0635\\-0{,}0635&0{,}5691\end{pmatrix}$. (c) $\rho=\dfrac{-0{,}0635}{\sqrt{0{,}2475\cdot0{,}5691}}\approx-0{,}1692$. (d) Không độc lập (vd $0{,}17\ne0{,}55\cdot0{,}27=0{,}1485$).`),
        checks: ck([['pX1', 0.55], ['pX2', 0.45], ['pY1', 0.27], ['pY2', 0.43], ['pY3', 0.3], ['EX', 1.45], ['EY', 2.03], ['VX', 0.2475], ['VY', 0.5691], ['cov', -0.0635], ['rho', -0.1692], ['indep', 0, 0]]) },
      casio: CASIO,
      steps: [P(String.raw`<strong>(a)</strong> Cộng hàng: $P(X=1)=0{,}17+0{,}13+0{,}25=0{,}55$; $P(X=2)=0{,}45$. Cộng cột: $P(Y=1)=0{,}27$, $P(Y=2)=0{,}43$, $P(Y=3)=0{,}30$.`),
        P(String.raw`<strong>(b)</strong> $E(X)=0{,}55+0{,}9=1{,}45$; $E(X^2)=0{,}55+1{,}8=2{,}35\Rightarrow V(X)=2{,}35-1{,}45^2=0{,}2475$. $E(Y)=0{,}27+0{,}86+0{,}9=2{,}03$; $E(Y^2)=0{,}27+1{,}72+2{,}7=4{,}69\Rightarrow V(Y)=4{,}69-2{,}03^2=0{,}5691$.`),
        P(String.raw`$E(XY)=1\cdot1(0{,}17)+1\cdot2(0{,}13)+1\cdot3(0{,}25)+2\cdot1(0{,}10)+2\cdot2(0{,}30)+2\cdot3(0{,}05)=2{,}88$ ⇒ $\operatorname{Cov}=2{,}88-1{,}45\cdot2{,}03=-0{,}0635$.`),
        P(String.raw`<strong>(c)</strong> $\rho=\dfrac{-0{,}0635}{\sqrt{0{,}2475}\sqrt{0{,}5691}}=\dfrac{-0{,}0635}{0{,}3753}\approx-0{,}1692$ (tương quan âm, yếu).`),
        P(String.raw`<strong>(d)</strong> $p_{11}=0{,}17\ne P(X=1)P(Y=1)=0{,}1485$ ⇒ không độc lập (cũng vì $\rho\ne0$).`)] }),

    ex({ id: '3.4', source: { ref: 'Bài tập 3.4' }, difficulty: 3, flag: 'ambiguous',
      note: 'Ý (b) ghi "khi giá thành bằng 8" nhưng giá thành $Y$ chỉ nhận 30, 50, 80, 100 (triệu); $X$ (sản lượng) mới nhận 6, 7, 8. Mình giả định đề muốn hỏi sản lượng trung bình khi giá thành $Y=80$ (nhầm giữa "80" và "8"): $E(X\\mid Y=80)$. Nếu ý đề là điều kiện khác thì không có đáp án cho $Y=8$ vì $P(Y=8)=0$.',
      prompt: P('Giá thành $Y$ (triệu đồng) và sản lượng $X$ (tấn) của một ngành có bảng phân phối xác suất đồng thời:') + tbl(['X \\ Y', '30', '50', '80', '100'], [['6', '0,05', '0,06', '0,08', '0,11'], ['7', '0,06', '0,15', '0,04', '0,08'], ['8', '0,07', '0,09', '0,10', '0,11']]) +
        P('(a) Tìm giá thành trung bình và mức độ phân tán của nó. (b) Tìm sản lượng trung bình khi giá thành bằng 8 (xem ghi chú). (c) $X,Y$ có độc lập không? (d) $X,Y$ có tương quan không?'),
      answer: { final: P(String.raw`(a) $P(Y)$: $30\,(0{,}18)$, $50\,(0{,}30)$, $80\,(0{,}22)$, $100\,(0{,}30)$ ⇒ $E(Y)=68$, $V(Y)=5320-68^2=696$, $\sigma_Y\approx26{,}38$. (b) (Giả định $Y=80$.) $E(X\mid Y=80)=\dfrac{6(0{,}08)+7(0{,}04)+8(0{,}10)}{0{,}22}\approx7{,}0909$. (c) Không độc lập ($0{,}05\ne P(X=6)P(Y=30)=0{,}3\cdot0{,}18=0{,}054$). (d) $E(X)=7{,}07$, $E(XY)=479{,}7$, $\operatorname{Cov}=-1{,}06$, $\rho\approx-0{,}0493\ne0$ ⇒ có tương quan (rất yếu, âm).`),
        checks: ck([['EY', 68], ['VY', 696], ['sdY', 26.3818], ['EX_given80', 7.0909], ['indep', 0, 0], ['EX', 7.07], ['cov', -1.06], ['rho', -0.0493]]) },
      casio: CASIO,
      steps: [P(String.raw`<strong>(a)</strong> Biên của $Y$ (cộng cột): $0{,}05+0{,}06+0{,}07=0{,}18$; $0{,}06+0{,}15+0{,}09=0{,}30$; $0{,}08+0{,}04+0{,}10=0{,}22$; $0{,}11+0{,}08+0{,}11=0{,}30$. $E(Y)=30(0{,}18)+50(0{,}3)+80(0{,}22)+100(0{,}3)=68$; $E(Y^2)=900(0{,}18)+2500(0{,}3)+6400(0{,}22)+10000(0{,}3)=5320$; $V(Y)=696$; độ lệch chuẩn $\sqrt{696}\approx26{,}38$.`),
        P(String.raw`<strong>(b)</strong> $P(Y=80)=0{,}22$; $E(X\mid Y=80)=\dfrac{6\cdot0{,}08+7\cdot0{,}04+8\cdot0{,}10}{0{,}22}=\dfrac{1{,}56}{0{,}22}\approx7{,}0909$ tấn.`),
        P(String.raw`<strong>(c)</strong> Biên của $X$: $0{,}30$, $0{,}33$, $0{,}37$. Ô $(6;30)$: $0{,}05\ne0{,}30\cdot0{,}18=0{,}054$ ⇒ không độc lập.`),
        P(String.raw`<strong>(d)</strong> $E(X)=6(0{,}30)+7(0{,}33)+8(0{,}37)=7{,}07$. $E(XY)=131{,}4+143{,}5+204{,}8=479{,}7$. $\operatorname{Cov}=479{,}7-7{,}07\cdot68=-1{,}06$. $V(X)=51{,}43-7{,}07^2=0{,}4351$ ⇒ $\rho=\dfrac{-1{,}06}{\sqrt{0{,}4351\cdot696}}\approx-0{,}0493\ne0$: có tương quan (nhưng rất yếu).`)],
      pitfalls: [P('Độc lập và không tương quan là hai câu hỏi khác nhau: ở đây cả hai đều "không thỏa" (không độc lập, có tương quan nhỏ).')] }),

    ex({ id: 'k3.4', source: { ref: 'Slide 3.3, Ví dụ 22' }, difficulty: 3, kind: 'number',
      prompt: P(String.raw`$(X,Y)$ có mật độ $f(x,y)=\dfrac{xy}{16}$ với $0\le x\le2$, $0\le y\le4$ (bằng 0 nếu trái lại). Tính hệ số tương quan $\rho_{X,Y}$. (Nhập số, 4 chữ số thập phân.)`),
      answer: { value: 0, tolerance: 0.0005 },
      steps: [P(String.raw`$f=\dfrac{x}{2}\cdot\dfrac y8$ là tích của hai hàm theo từng biến trên hình chữ nhật ⇒ $X,Y$ độc lập (mật độ biên $f_X=\dfrac x2$, $f_Y=\dfrac y8$).`),
        P(String.raw`Kiểm tra bằng tích phân: $E(X)=\dfrac43$, $E(Y)=\dfrac83$, $E(XY)=\int_0^2\!\!\int_0^4xy\cdot\dfrac{xy}{16}dy\,dx=\dfrac{32}9=E(X)E(Y)$ ⇒ $\operatorname{Cov}=0\Rightarrow\rho=0$.`)] }),
  ]);
})();
