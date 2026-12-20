/* Bài 1.3 — Công thức cộng, nhân, xác suất có điều kiện, độc lập, Bernoulli (slide 1.3; bài tập 2025 mục 1.4).
   Bài tập: 1.24–1.47. Số liệu kiểm chứng: verify/ch1.py → verify/results/ch1.json.
   Gạch ngang (bù) ở 1.24, 1.25, 1.26 đọc lại từ ảnh trang PDF. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 1, lesson: '1.3', tag: 'add-mult', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO_BIN = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên phím có thể khác đôi chút):</em> $P_n(k)=\binom nk p^k(1-p)^{n-k}$: bấm <strong>n</strong> SHIFT ÷ <strong>k</strong> × p^k × (1−p)^(n−k). Với "ít nhất 1": tính $1-(1-p)^n$ bằng một biểu thức. Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '1.3', chapter: 1, title: 'Công thức cộng và nhân xác suất. Bernoulli',
    summary: String.raw`
<h3>1. Công thức cộng</h3>
<ul>
<li>$P(A+B)=P(A)+P(B)-P(AB)$; xung khắc ($AB=\varnothing$): $P(A+B)=P(A)+P(B)$.</li>
<li>Ba sự kiện: $P(A+B+C)=\sum P(A)-\sum P(AB)+P(ABC)$.</li>
<li>Phần bù và hiệu: $P(\overline A)=1-P(A)$; $P(\overline AB)=P(B)-P(AB)$; $P(A\overline B)=P(A)-P(AB)$; $P(\overline A\,\overline B)=1-P(A+B)$.</li>
</ul>
<h3>2. Xác suất có điều kiện và công thức nhân</h3>
<ul>
<li>$P(A\mid B)=\dfrac{P(AB)}{P(B)}$, $P(B)>0$. Nó có mọi tính chất của xác suất (vd $P(\overline A\mid B)=1-P(A\mid B)$).</li>
<li>$P(AB)=P(A)P(B\mid A)=P(B)P(A\mid B)$. Tổng quát: $P(A_1\cdots A_n)=P(A_1)P(A_2\mid A_1)P(A_3\mid A_1A_2)\cdots$ — dùng cho <em>lấy lần lượt không hoàn lại</em>.</li>
</ul>
<h3>3. Sự kiện độc lập</h3>
<ul>
<li>$A,B$ độc lập $\iff P(AB)=P(A)P(B)$ ($\iff P(A\mid B)=P(A)$). Khi đó $A$ độc lập với $\overline B$, $\overline A$ độc lập với $B$ và $\overline A$ độc lập với $\overline B$.</li>
<li><strong>Độc lập từng đôi ≠ độc lập tổng thể</strong>: tổng thể đòi hỏi mọi tích con đều phân tích được, kể cả $P(ABC)=P(A)P(B)P(C)$ (slide Ví dụ 28).</li>
<li><strong>Xung khắc ≠ độc lập.</strong> Hai sự kiện xung khắc có xác suất dương thì <em>phụ thuộc</em> mạnh ($P(A\mid B)=0\ne P(A)$).</li>
<li>Nhiều thành phần độc lập: <em>mắc nối tiếp</em> hỏng khi ít nhất một hỏng (hoạt động $=\prod p_i$); <em>mắc song song</em> hỏng khi tất cả hỏng ($=\prod q_i$).</li>
</ul>
<h3>4. Dãy phép thử Bernoulli</h3>
<p>$n$ phép thử độc lập, mỗi lần chỉ quan tâm $A$ hay $\overline A$, $P(A)=p$ không đổi: $P_n(k)=\binom nkp^k(1-p)^{n-k}$; $P_n(k_1,k_2)=\sum_{k=k_1}^{k_2}P_n(k)$. "Ít nhất một": $1-(1-p)^n$; số phép thử tối thiểu để có xác suất ít nhất một thành công $\ge\alpha$: $n\ge\dfrac{\ln(1-\alpha)}{\ln(1-p)}$. Với $n$ lớn, $p$ nhỏ: $P_n(k)\approx\dfrac{(np)^k}{k!}e^{-np}$ (xấp xỉ Poisson, xem 2.4).</p>
<h3>Cách nhận dạng nhanh</h3>
<ol>
<li>"Lấy lần lượt, không hoàn lại, cho đến khi…" → công thức nhân có điều kiện $P(A_1)P(A_2\mid A_1)\cdots$.</li>
<li>"Hai hệ thống/xạ thủ <em>độc lập</em>" → nhân xác suất; "đúng một / đúng hai" → cộng các tổ hợp xung khắc.</li>
<li>"$n$ lần giống nhau, độc lập, mỗi lần xác suất $p$" → Bernoulli; "đến khi thắng ba ván" → nhưng <em>kết thúc ở ván cuối là ván thắng</em>: đếm các chuỗi hợp lệ.</li>
<li>"Biết rằng …, tính xác suất …" → có điều kiện: $P(\cdot\mid\cdot)=P(\text{cả hai})/P(\text{điều kiện})$.</li>
</ol>`,
    formulas: [
      { name: 'Công thức cộng', tex: String.raw`P(A+B)=P(A)+P(B)-P(AB)`, when: '"Ít nhất một trong hai", hoặc cho $P(A),P(B),P(AB)$.' },
      { name: 'Xác suất có điều kiện', tex: String.raw`P(A\mid B)=\dfrac{P(AB)}{P(B)}`, when: 'Có chữ "biết rằng", "nếu".' },
      { name: 'Công thức nhân', tex: String.raw`P(AB)=P(A)\,P(B\mid A),\qquad P(A_1\cdots A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cdots A_{n-1})`, when: 'Các bước nối tiếp (lấy không hoàn lại, vòng thi liên tiếp).' },
      { name: 'Độc lập', tex: String.raw`P(AB)=P(A)P(B)`, when: 'Đề nói "độc lập" hoặc hai nguồn không ảnh hưởng nhau.' },
      { name: 'Bernoulli', tex: String.raw`P_n(k)=\dbinom nk p^k(1-p)^{n-k}`, when: '$n$ lần lặp độc lập, cùng $p$, hỏi "đúng $k$ lần".' },
      { name: 'Ít nhất một thành công', tex: String.raw`P=1-(1-p)^n,\qquad n\ge\dfrac{\ln(1-\alpha)}{\ln(1-p)}`, when: '"Ít nhất một", "cần bắn bao nhiêu phát để xác suất > …".' },
    ],
    examples: [
      { title: 'Ví dụ 28 (slide): độc lập đôi một nhưng không tổng thể',
        problem: String.raw`<p>Gieo 2 đồng xu cân đối. $A_1$: "ít nhất một mặt sấp"; $A_2$: "ít nhất một mặt ngửa"; $A_3$: "có ba đồng ngửa" (không thể có). $A_1,A_2,A_3$ có độc lập tổng thể không?</p>`,
        solution: String.raw`<p>$P(A_1A_2A_3)=0=P(A_1)P(A_2)P(A_3)$ (vì $P(A_3)=0$) nhưng $P(A_1A_2)=\dfrac12\ne P(A_1)P(A_2)=\dfrac34\cdot\dfrac34=\dfrac9{16}$ ⇒ <strong>không</strong> độc lập tổng thể. (Tích ba chưa đủ: phải kiểm mọi tích con.)</p>` },
      { title: 'Ví dụ 30 (slide) = bài 1.31: ba xạ thủ',
        problem: String.raw`<p>Ba xạ thủ bắn độc lập, xác suất trúng $0{,}7;\ 0{,}8;\ 0{,}9$. Tìm xác suất (a) đúng một người trúng; (d) xạ thủ 1 trúng biết có đúng hai người trúng.</p>`,
        solution: String.raw`<p>(a) $0{,}7\cdot0{,}2\cdot0{,}1+0{,}3\cdot0{,}8\cdot0{,}1+0{,}3\cdot0{,}2\cdot0{,}9=0{,}092$. (d) $P(A_1\mid B)=\dfrac{P(A_1A_2\overline{A_3})+P(A_1\overline{A_2}A_3)}{P(B)}=\dfrac{0{,}056+0{,}126}{0{,}398}\approx0{,}457$. (Slide ghi "$\approx 0{,}46$": làm tròn.)</p>` },
      { title: 'Ví dụ 31 (slide): Bernoulli rồi điều kiện',
        problem: String.raw`<p>Phân xưởng có 5 máy độc lập, mỗi máy hỏng với xác suất $0{,}1$ trong ca. (a) Đúng 2 máy hỏng. (b) Biết đúng 2 máy hỏng, xác suất máy 1 không hỏng.</p>`,
        solution: String.raw`<p>(a) $P_5(2)=\binom52(0{,}1)^2(0{,}9)^3=0{,}0729$. (b) $\dfrac{P(\text{máy 1 tốt})\cdot P(\text{2 hỏng trong 4 máy còn lại})}{0{,}0729}=\dfrac{0{,}9\binom42(0{,}1)^2(0{,}9)^2}{0{,}0729}=0{,}6$.</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '1.24', source: { ref: 'Bài tập 1.24 (đọc từ ảnh trang)' }, difficulty: 2,
      prompt: P(String.raw`Cho các sự kiện $A,B$ với $P(A)=P(B)=\dfrac12$, $P(A\overline B)=\dfrac18$. Tính (a) $P(\overline A+\overline B)$; (b) $P(\overline AB)$ và $P(A+\overline B)$.`),
      answer: { final: P(String.raw`$P(AB)=P(A)-P(A\overline B)=\dfrac38$. (a) $P(\overline A+\overline B)=1-P(AB)=\dfrac58$. (b) $P(\overline AB)=P(B)-P(AB)=\dfrac18$; $P(A+\overline B)=1-P(\overline AB)=\dfrac78$.`), checks: ck([['a', 0.625], ['b1', 0.125], ['b2', 0.875]]) },
      steps: [P(String.raw`Bước then chốt: $A=AB+A\overline B$ ⇒ $P(AB)=P(A)-P(A\overline B)=\dfrac12-\dfrac18=\dfrac38$.`),
        P(String.raw`(a) De Morgan: $\overline A+\overline B=\overline{AB}$. (b) $A+\overline B=\overline{\overline AB}$ (De Morgan), nên $P(A+\overline B)=1-P(\overline AB)$.`)],
      pitfalls: [P('Đề này mất dấu gạch ngang khi trích chữ: bạn đọc đề gốc phải thấy $A\\overline B$ (A xảy ra, B không).')] }),

    ex({ id: '1.25', source: { ref: 'Bài tập 1.25 (đọc từ ảnh trang)' }, difficulty: 3,
      prompt: P(String.raw`Ba sự kiện $A,B,C$ độc lập từng đôi, $P(A)=P(B)=P(C)=p$ và $P(ABC)=0$. (a) Tính $P(AB\overline C)$, $P(A\overline B\,\overline C)$, $P(\overline A\,\overline B\,\overline C)$. (b) Tìm giá trị $p$ lớn nhất có thể có.`),
      answer: { final: P(String.raw`(a) $P(AB\overline C)=p^2$; $P(A\overline B\,\overline C)=p-2p^2$; $P(\overline A\,\overline B\,\overline C)=1-3p+3p^2$. (b) $p_{\max}=\dfrac12$. (Kiểm nhanh với $p=0{,}4$: $0{,}16;\ 0{,}08;\ 0{,}28$.)`),
        checks: ck([['ABnC_p04', 0.16], ['AnBnC_p04', 0.08], ['nAnBnC_p04', 0.28], ['pmax', 0.5]]) },
      steps: [P(String.raw`Độc lập đôi một: $P(AB)=P(AC)=P(BC)=p^2$.`),
        P(String.raw`$P(AB\overline C)=P(AB)-P(ABC)=p^2-0$. $P(A\overline B\,\overline C)=P(A)-P(AB)-P(AC)+P(ABC)=p-2p^2$ (bao–loại trừ: bỏ phần $A$ có $B$ hoặc $C$).`),
        P(String.raw`$P(\overline A\,\overline B\,\overline C)=1-P(A+B+C)=1-[3p-3p^2+0]=1-3p+3p^2$.`),
        P(String.raw`(b) Mọi xác suất phải $\ge0$: $p-2p^2\ge0\iff p\le\dfrac12$; $1-3p+3p^2>0$ luôn đúng. Vậy $p_{\max}=\dfrac12$.`)],
      pitfalls: [P('Dùng công thức độc lập tổng thể $P(ABC)=p^3$: sai ở đây vì đề cho $P(ABC)=0$ — chỉ độc lập <em>từng đôi</em>.')] }),

    ex({ id: '1.26', source: { ref: 'Bài tập 1.26 (đọc từ ảnh trang)' }, difficulty: 1,
      prompt: P(String.raw`$P(A)=\dfrac14$, $P(B)=\dfrac12$. Tính xác suất để $A$ không xảy ra nhưng $B$ xảy ra, tức $P(\overline AB)$, trong các trường hợp: (a) $A$ và $B$ xung khắc; (b) $A$ kéo theo $B$; (c) $P(AB)=\dfrac18$.`),
      answer: { final: P(String.raw`$P(\overline AB)=P(B)-P(AB)$. (a) $AB=\varnothing$ ⇒ $\dfrac12$. (b) $AB=A$ ⇒ $\dfrac12-\dfrac14=\dfrac14$. (c) $\dfrac12-\dfrac18=\dfrac38$.`), checks: ck([['a', 0.5], ['b', 0.25], ['c', 0.375]]) },
      steps: [P(String.raw`$B=AB+\overline AB$ ⇒ $P(\overline AB)=P(B)-P(AB)$. Chỉ cần xác định $P(AB)$ trong mỗi trường hợp: (a) 0; (b) $P(A)=\frac14$; (c) $\frac18$.`)] }),

    ex({ id: '1.27', source: { ref: 'Bài tập 1.27' }, difficulty: 2,
      prompt: P('Cho $P(A)=0{,}4$ và $P(B)=0{,}7$. Xác định giá trị lớn nhất và nhỏ nhất của $P(AB)$ và $P(A+B)$ và điều kiện đạt các giá trị đó.'),
      answer: { final: P(String.raw`$\max P(AB)=0{,}4$ (khi $A\subset B$); $\min P(AB)=0{,}1$ (khi $A+B=S$, tức $P(A+B)=1$). $\max P(A+B)=1$ (khi $A+B=S$); $\min P(A+B)=0{,}7$ (khi $A\subset B$).`), checks: ck([['ABmax', 0.4], ['ABmin', 0.1], ['ABorMax', 1], ['ABorMin', 0.7]]) },
      steps: [P(String.raw`$P(AB)\le\min\{P(A),P(B)\}=0{,}4$, dấu "=" khi $A\subset B$. Từ $P(A+B)\le1$: $P(AB)=P(A)+P(B)-P(A+B)\ge1{,}1-1=0{,}1$.`),
        P(String.raw`$P(A+B)=1{,}1-P(AB)$ ⇒ lớn nhất khi $P(AB)$ nhỏ nhất ($0{,}1$): $1$; nhỏ nhất khi $P(AB)$ lớn nhất ($0{,}4$): $0{,}7$ ($=P(B)$ vì $A\subset B$).`)],
      pitfalls: [P('Quên cận dưới $P(AB)\\ge P(A)+P(B)-1$ (chỉ dùng cận trên).')] }),

    ex({ id: '1.28', source: { ref: 'Bài tập 1.28' }, difficulty: 3, casio: CASIO_BIN,
      prompt: P('Một lớp có 3 tổ: tổ I có 12 người, tổ II có 10 người, tổ III có 15 người. Chọn ngẫu nhiên một nhóm 4 sinh viên. (a) Tính xác suất trong nhóm có đúng một sinh viên tổ I. (b) Biết trong nhóm có đúng một sinh viên tổ I, tính xác suất trong nhóm có đúng một sinh viên tổ III.'),
      answer: { final: P(String.raw`(a) $\dfrac{\binom{12}1\binom{25}3}{\binom{37}4}=\dfrac{27\,600}{66\,045}\approx0{,}4179$. (b) $\dfrac{15\binom{10}2}{\binom{25}3}=\dfrac{675}{2300}\approx0{,}2935$.`), checks: ck([['a', 0.4179], ['b', 0.2935]]) },
      steps: [P(String.raw`Tổng 37 sinh viên. (a) 1 người tổ I và 3 người trong $25$ người tổ II, III: $12\cdot\binom{25}3=12\cdot2300$.`),
        P(String.raw`(b) <strong>Cách nhanh:</strong> biết đúng 1 người tổ I, 3 người còn lại là một tổ hợp ngẫu nhiên của 25 người tổ II+III (10+15). Cần đúng 1 người tổ III ⇒ 2 người tổ II: $\dfrac{\binom{15}1\binom{10}2}{\binom{25}3}$.`),
        P(String.raw`Cách công thức: $\dfrac{P(\text{1 tổ I, 1 tổ III, 2 tổ II})}{P(\text{1 tổ I})}=\dfrac{12\cdot15\cdot\binom{10}2/\binom{37}4}{12\binom{25}3/\binom{37}4}$ — cùng kết quả.`)],
      pitfalls: [P('Tính (b) như xác suất không điều kiện $P(\\text{1 tổ I và 1 tổ III})$ — thiếu chia cho $P(\\text{1 tổ I})$.')] }),

    ex({ id: '1.29', tag: 'seq-process', source: { ref: 'Bài tập 1.29' }, difficulty: 3,
      prompt: P('Ba người A, B, C lần lượt tung một đồng xu (cân đối): A tung đầu tiên, B thứ hai, C thứ ba, rồi lặp lại theo vòng cho đến khi có người thu được mặt ngửa đầu tiên thì người đó thắng. Xác định xác suất mỗi người thắng.'),
      answer: { final: P(String.raw`$P(A)=\dfrac47$, $P(B)=\dfrac27$, $P(C)=\dfrac17$.`), checks: ck([['A', 0.5714], ['B', 0.2857], ['C', 0.1429]]) },
      steps: [P(String.raw`A thắng ở lượt tung thứ $1,4,7,\dots$: $P(A)=\dfrac12+\left(\dfrac12\right)^4+\left(\dfrac12\right)^7+\cdots=\dfrac{1/2}{1-1/8}=\dfrac47$.`),
        P(String.raw`B thắng ở lượt $2,5,8,\dots$: $\dfrac{1/4}{1-1/8}=\dfrac27$; C: $\dfrac{1/8}{1-1/8}=\dfrac17$. Tổng $=1$ ✓.`),
        P(String.raw`<strong>Cách nhanh (đệ quy):</strong> $P(B)=\frac12P(A)$ (B chỉ được tung khi A ra sấp), $P(C)=\frac12P(B)$, tổng bằng 1 ⇒ $P(A)(1+\frac12+\frac14)=1$.`)] }),

    ex({ id: '1.30', tag: 'seq-process', source: { ref: 'Bài tập 1.30' }, difficulty: 3,
      prompt: P('Thùng kín có 6 quả cầu đỏ, 5 quả cầu trắng, 4 quả cầu vàng. Lấy ngẫu nhiên lần lượt từng quả (không hoàn lại) cho đến khi lấy được cầu đỏ thì dừng. Tính xác suất: (a) lấy được 2 cầu trắng, 1 cầu vàng; (b) không có quả cầu trắng nào được lấy ra.'),
      answer: { final: P(String.raw`(a) $3\cdot\dfrac{5\cdot4\cdot4\cdot6}{15\cdot14\cdot13\cdot12}=\dfrac4{91}\approx0{,}04396$. (b) $\dfrac6{11}\approx0{,}5455$.`), checks: ck([['a', 0.04396], ['b', 0.5455]]) },
      steps: [P(String.raw`(a) Dừng ở lần lấy thứ 4: ba quả đầu là $\{T,T,V\}$ (không đỏ) theo 3 thứ tự $TTV,TVT,VTT$, quả thứ tư là đỏ. Mỗi thứ tự có xác suất $\dfrac5{15}\cdot\dfrac4{14}\cdot\dfrac4{13}\cdot\dfrac6{12}$.`),
        P(String.raw`(b) Quả cầu vàng không ảnh hưởng điều kiện "có trắng hay không". Chỉ xét thứ tự giữa 6 đỏ và 5 trắng: quả <em>đầu tiên trong các quả đỏ/trắng</em> phải là đỏ: $\dfrac6{6+5}=\dfrac6{11}$.`)],
      pitfalls: [P('(a) Quên nhân 3 thứ tự (hoặc nhầm đếm 3 quả + quả đỏ cuối).')] }),

    ex({ id: '1.31', tag: 'indep', source: { ref: 'Bài tập 1.31' }, difficulty: 2,
      prompt: P('Ba xạ thủ A, B, C bắn độc lập vào bia, xác suất bắn trúng của A, B, C là $0{,}7;\\ 0{,}6;\\ 0{,}9$. Tính xác suất: (a) có duy nhất một xạ thủ trúng; (b) có đúng hai xạ thủ trúng; (c) có ít nhất một xạ thủ trúng; (d) A trúng biết rằng có hai xạ thủ trúng.'),
      answer: { final: P(String.raw`(a) $0{,}154$. (b) $0{,}456$. (c) $1-0{,}3\cdot0{,}4\cdot0{,}1=0{,}988$. (d) $\dfrac{0{,}042+0{,}252}{0{,}456}=\dfrac{0{,}294}{0{,}456}\approx0{,}6447$.`), checks: ck([['a', 0.154], ['b', 0.456], ['c', 0.988], ['d', 0.6447]]) },
      steps: [P(String.raw`(a) $0{,}7\cdot0{,}4\cdot0{,}1+0{,}3\cdot0{,}6\cdot0{,}1+0{,}3\cdot0{,}4\cdot0{,}9=0{,}028+0{,}018+0{,}108$.`),
        P(String.raw`(b) $AB\overline C+A\overline BC+\overline ABC$: $0{,}7\cdot0{,}6\cdot0{,}1+0{,}7\cdot0{,}4\cdot0{,}9+0{,}3\cdot0{,}6\cdot0{,}9=0{,}042+0{,}252+0{,}162$.`),
        P(String.raw`(d) Trong các trường hợp "đúng hai người trúng", A trúng là $AB\overline C$ và $A\overline BC$: $\dfrac{0{,}042+0{,}252}{P(\text{đúng hai})}$.`)],
      pitfalls: [P('Ở (d), chia cho $P(A)$ hoặc cho $P(\\text{ít nhất hai})$ thay vì $P(\\text{đúng hai})$.')] }),

    ex({ id: '1.32', tag: 'indep', source: { ref: 'Bài tập 1.32' }, difficulty: 2,
      prompt: P('Trên bảng quảng cáo mắc hai hệ thống bóng đèn độc lập: hệ thống I gồm 4 bóng mắc nối tiếp, hệ thống II gồm 3 bóng mắc song song. Khả năng hỏng của mỗi bóng trong 18 giờ là $0{,}1$, độc lập. Tính xác suất trong 18 giờ: (a) cả hai hệ thống bị hỏng; (b) chỉ có một hệ thống bị hỏng.'),
      answer: { final: P(String.raw`$P(\text{I hỏng})=1-0{,}9^4=0{,}3439$; $P(\text{II hỏng})=0{,}1^3=0{,}001$. (a) $0{,}3439\cdot0{,}001=0{,}0003439$. (b) $0{,}3439\cdot0{,}999+0{,}6561\cdot0{,}001\approx0{,}3442$.`), checks: ck([['a', 0.0003439, 0.000001], ['b', 0.3442, 0.0001]]) },
      steps: [P(String.raw`Nối tiếp: hệ thống chỉ hoạt động khi <em>cả 4</em> bóng tốt ⇒ hỏng $=1-0{,}9^4$. Song song: hệ thống chỉ hỏng khi <em>cả 3</em> bóng hỏng ⇒ $0{,}1^3$.`),
        P(String.raw`Hai hệ thống độc lập ⇒ (a) nhân; (b) $P(\text{I hỏng})P(\text{II tốt})+P(\text{I tốt})P(\text{II hỏng})$.`)],
      pitfalls: [P('Đảo vai trò nối tiếp/song song. Nhớ: nối tiếp "một hỏng là hỏng", song song "tất cả hỏng mới hỏng".')] }),

    ex({ id: '1.33', tag: 'bayes', source: { ref: 'Bài tập 1.33' }, difficulty: 2,
      prompt: P('Có 6 khẩu súng cũ và 4 khẩu súng mới; xác suất trúng khi bắn bằng súng cũ là $0{,}8$, súng mới là $0{,}95$. Bắn hú họa bằng một khẩu súng vào mục tiêu thì thấy trúng. Điều gì có khả năng lớn hơn: bắn bằng khẩu súng mới hay súng cũ?'),
      answer: { final: P(String.raw`$P(\text{mới}\mid\text{trúng})=\dfrac{0{,}4\cdot0{,}95}{0{,}4\cdot0{,}95+0{,}6\cdot0{,}8}=\dfrac{0{,}38}{0{,}86}\approx0{,}4419$; $P(\text{cũ}\mid\text{trúng})\approx0{,}5581$. Khả năng bắn bằng <strong>súng cũ</strong> lớn hơn.`), checks: ck([['pNew', 0.4419], ['pOld', 0.5581]]) },
      steps: [P(String.raw`Đây là bài "biết kết quả, hỏi nguyên nhân" (Bayes — xem bài 1.4): $P(\text{loại}\mid T)=\dfrac{P(\text{loại})P(T\mid\text{loại})}{P(T)}$, $P(T)=0{,}6\cdot0{,}8+0{,}4\cdot0{,}95=0{,}86$.`),
        P(String.raw`Súng cũ chiếm tỉ lệ lớn (60%) nên dù mỗi viên kém chính xác hơn, khả năng "súng cũ" vẫn lớn hơn.`)],
      pitfalls: [P('So sánh chỉ hai xác suất trúng $0{,}95>0{,}8$ rồi kết luận "súng mới": bỏ qua tỉ lệ 6:4.')] }),

    ex(Object.assign({ id: '1.34', source: { ref: 'Bài tập 1.34' }, difficulty: 3,
      prompt: P('Thống kê cho thấy xác suất hai ngày liên tiếp đều có mưa là $0{,}5$; hai ngày liên tiếp đều không mưa là $0{,}3$. Biết các sự kiện "ngày đầu mưa, ngày sau không" và "ngày đầu không mưa, ngày sau mưa" là đồng khả năng. Tính xác suất ngày thứ hai có mưa, biết ngày đầu không mưa.'),
      steps: [P(String.raw`Bốn khả năng của (ngày 1, ngày 2) lập hệ đầy đủ: (mưa, mưa) $0{,}5$; (không, không) $0{,}3$; hai trường hợp còn lại bằng nhau và tổng bằng $1-0{,}8=0{,}2$ ⇒ mỗi trường hợp $0{,}1$.`),
        P(String.raw`$P(\text{ngày 2 mưa}\mid\text{ngày 1 không})=\dfrac{P(\text{không},\text{mưa})}{P(\text{ngày 1 không})}=\dfrac{0{,}1}{0{,}1+0{,}3}=0{,}25$.`)],
      pitfalls: [P('Lấy $0{,}1$ chia cho $0{,}2$ hoặc cho $1-0{,}5$: mẫu phải là xác suất <em>ngày đầu không mưa</em> $=0{,}1+0{,}3$.')] }, num(0.25, 0.0005))),

    ex({ id: '1.35', tag: 'seq-process', source: { ref: 'Bài tập 1.35' }, difficulty: 3,
      prompt: P('Hộp chứa $a$ quả bóng đỏ và $b$ quả bóng xanh. Chọn ngẫu nhiên một quả, xem màu rồi trả lại hộp và thêm $k$ quả cùng màu vào hộp. Quá trình lặp lại 4 lần. Tính xác suất để ba quả đầu tiên đều đỏ và quả thứ tư màu xanh.'),
      answer: { final: P(String.raw`$P=\dfrac{a}{a+b}\cdot\dfrac{a+k}{a+b+k}\cdot\dfrac{a+2k}{a+b+2k}\cdot\dfrac{b}{a+b+3k}$. Ví dụ $a=3,\ b=2,\ k=1$: $\dfrac{3\cdot4\cdot5\cdot2}{5\cdot6\cdot7\cdot8}=\dfrac{120}{1680}\approx0{,}0714$.`), checks: ck([['value_a3b2k1', 0.0714]]) },
      steps: [P(String.raw`Dùng công thức nhân: $P(D_1D_2D_3X_4)=P(D_1)P(D_2\mid D_1)P(D_3\mid D_1D_2)P(X_4\mid D_1D_2D_3)$.`),
        P(String.raw`Sau mỗi lần rút đỏ, số bóng đỏ tăng $k$ và tổng tăng $k$: lần 2: $\dfrac{a+k}{a+b+k}$; lần 3: $\dfrac{a+2k}{a+b+2k}$. Sau 3 lần rút đỏ hộp có $b$ xanh và $a+b+3k$ bóng: $\dfrac b{a+b+3k}$.`)],
      pitfalls: [P('Thêm $k$ bóng vào <em>cả hai</em> màu (phải chỉ thêm đúng màu vừa rút).')] }),

    ex({ id: '1.36', source: { ref: 'Bài tập 1.36' }, difficulty: 2,
      prompt: P('Trong các khách hàng đến cửa hàng sách: 30% khách cần hỏi nhân viên, 20% khách mua sách và 15% khách thực hiện cả hai điều trên. Gặp ngẫu nhiên một khách. Tính xác suất người này: (a) không thực hiện cả hai điều trên; (b) không mua sách, biết rằng người này đã hỏi nhân viên bán hàng.'),
      answer: { final: P(String.raw`(a) $1-(0{,}3+0{,}2-0{,}15)=0{,}65$. (b) $\dfrac{0{,}3-0{,}15}{0{,}3}=0{,}5$.`), checks: ck([['a', 0.65], ['b', 0.5]]) },
      steps: [P(String.raw`Gọi $H$: hỏi; $M$: mua. $P(H+M)=0{,}3+0{,}2-0{,}15=0{,}35$ ⇒ (a) $=P(\overline H\,\overline M)=1-0{,}35$.`),
        P(String.raw`(b) $P(\overline M\mid H)=\dfrac{P(H\overline M)}{P(H)}=\dfrac{P(H)-P(HM)}{P(H)}$.`)] }),

    ex(Object.assign({ id: '1.37', source: { ref: 'Bài tập 1.37' }, difficulty: 2,
      prompt: P('Khảo sát 1000 người về hoạt động thể dục: 80% thích đi bộ, 60% thích đạp xe vào buổi sáng, và mọi người đều tham gia ít nhất một trong hai hoạt động. Chọn ngẫu nhiên một người. Nếu gặp người thích đạp xe thì xác suất người đó không thích đi bộ là bao nhiêu?'),
      steps: [P(String.raw`Mọi người đều có ít nhất một hoạt động ⇒ $P(B+X)=1$ ($B$: đi bộ, $X$: đạp xe). $P(BX)=0{,}8+0{,}6-1=0{,}4$.`),
        P(String.raw`$P(\overline B\mid X)=\dfrac{P(X)-P(BX)}{P(X)}=\dfrac{0{,}6-0{,}4}{0{,}6}=\dfrac13\approx0{,}3333$.`)] }, num(0.3333, 0.0005))),

    ex({ id: '1.38', tag: 'indep', source: { ref: 'Bài tập 1.38' }, difficulty: 2,
      prompt: P('Cuộc thi tuyển gồm 3 vòng: vòng 1 lấy 80% thí sinh; vòng 2 lấy 70% thí sinh đã qua vòng 1; vòng 3 lấy 45% thí sinh đã qua vòng 2. Phải qua cả 3 vòng mới vào đội tuyển. Tính xác suất một thí sinh bất kỳ: (a) được vào đội tuyển; (b) bị loại ở vòng thứ ba; (c) bị loại ở vòng thứ hai, biết rằng thí sinh này bị loại.'),
      answer: { final: P(String.raw`(a) $0{,}8\cdot0{,}7\cdot0{,}45=0{,}252$. (b) $0{,}8\cdot0{,}7\cdot0{,}55=0{,}308$. (c) $\dfrac{0{,}8\cdot0{,}3}{1-0{,}252}=\dfrac{0{,}24}{0{,}748}\approx0{,}3209$.`), checks: ck([['a', 0.252], ['b', 0.308], ['c', 0.3209]]) },
      steps: [P(String.raw`Công thức nhân: $P(\text{qua 3 vòng})=P(V_1)P(V_2\mid V_1)P(V_3\mid V_1V_2)$. Bị loại ở vòng 3 nghĩa là qua vòng 1, 2 rồi trượt vòng 3.`),
        P(String.raw`(c) "Bị loại" $=1-0{,}252=0{,}748$ (cũng $=0{,}2+0{,}24+0{,}308$). Bị loại ở vòng 2: $0{,}8\cdot0{,}3=0{,}24$.`)],
      pitfalls: [P('(c) Chia cho $P(\\text{trượt vòng 2})$ thay vì $P(\\text{bị loại})$: câu hỏi điều kiện trên <em>"bị loại"</em> chứ không phải trên "vào vòng 2".')] }),

    ex(Object.assign({ id: '1.39', source: { ref: 'Bài tập 1.39' }, difficulty: 3,
      prompt: P('Thống kê ở các gia đình có hai con: xác suất con thứ nhất và con thứ hai đều là trai là $0{,}27$, đều là gái là $0{,}23$, còn (trai, gái) và (gái, trai) là đồng khả năng. Biết con thứ nhất là gái, tìm xác suất con thứ hai là trai.'),
      steps: [P(String.raw`Hai trường hợp còn lại có tổng $1-0{,}27-0{,}23=0{,}50$ ⇒ mỗi trường hợp $0{,}25$.`),
        P(String.raw`$P(\text{con 2 trai}\mid\text{con 1 gái})=\dfrac{P(\text{gái},\text{trai})}{P(\text{gái},\text{trai})+P(\text{gái},\text{gái})}=\dfrac{0{,}25}{0{,}25+0{,}23}=\dfrac{25}{48}\approx0{,}5208$.`)],
      pitfalls: [P('Cho rằng $P(\\text{con 2 trai}\\mid\\text{con 1 gái})=0{,}5$ vì "độc lập": số liệu cho thấy không độc lập (trai–trai là $0{,}27>0{,}25$).')] }, num(0.5208, 0.0005))),

    ex(Object.assign({ id: '1.40', tag: 'seq-process', source: { ref: 'Bài tập 1.40 (= slide Ví dụ 29)' }, difficulty: 3,
      prompt: P('Một tổ có 15 sinh viên, trong đó có 5 sinh viên học giỏi XSTK. Chia tổ thành 5 nhóm, mỗi nhóm 3 sinh viên. Tính xác suất để nhóm nào cũng có một sinh viên học giỏi.'),
      steps: [P(String.raw`Gọi $A_i$: "nhóm $i$ có đúng một SV giỏi". $P(A_1\cdots A_5)=P(A_1)P(A_2\mid A_1)\cdots P(A_5\mid A_1\cdots A_4)$.`),
        P(String.raw`$P(A_1)=\dfrac{\binom51\binom{10}2}{\binom{15}3}=\dfrac{45}{91}$; sau đó còn 12 người (4 giỏi): $\dfrac{\binom41\binom82}{\binom{12}3}=\dfrac{28}{55}$; còn 9 người (3 giỏi): $\dfrac{\binom31\binom62}{\binom93}=\dfrac{15}{28}$; còn 6 (2 giỏi): $\dfrac{2\cdot\binom42}{\binom63}=\dfrac35$; nhóm cuối: $1$.`),
        P(String.raw`Tích $=\dfrac{45}{91}\cdot\dfrac{28}{55}\cdot\dfrac{15}{28}\cdot\dfrac35=\dfrac{81}{1001}\approx0{,}0809$.`)] }, num(0.0809, 0.0005))),

    ex({ id: '1.41', tag: 'seq-process', source: { ref: 'Bài tập 1.41' }, difficulty: 3,
      prompt: P('Một hộp có $n$ áo trắng và $2n$ áo xanh. Chia ngẫu nhiên các áo thành $n$ nhóm, mỗi nhóm 3 áo. (a) Tính xác suất để mỗi nhóm đều có áo trắng. (b) Áp dụng cho $n=5$.'),
      answer: { final: P(String.raw`(a) Mỗi nhóm có đúng 1 áo trắng và 2 áo xanh: $P=\dfrac{3^n\,n!\,(2n)!}{(3n)!}$. (b) $n=5$: $\dfrac{3^5\cdot5!\cdot10!}{15!}=\dfrac{81}{1001}\approx0{,}0809$.`), checks: ck([['n2', 0.6], ['n3', 0.3214], ['n5', 0.0809]]) },
      steps: [P(String.raw`$n$ áo trắng phải rơi vào $n$ nhóm, mỗi nhóm có ít nhất một ⇒ mỗi nhóm có <em>đúng một</em> áo trắng (và đúng hai áo xanh).`),
        P(String.raw`Đếm các cách phân thành nhóm <em>có đánh số</em> (nhóm 1…$n$): tổng $\dfrac{(3n)!}{(3!)^n}$; thuận lợi: xếp $n$ áo trắng vào $n$ nhóm ($n!$) và $2n$ áo xanh, mỗi nhóm 2 ($\dfrac{(2n)!}{(2!)^n}$). Tỉ số $=\dfrac{n!\,(2n)!/2^n}{(3n)!/6^n}=\dfrac{3^nn!\,(2n)!}{(3n)!}$.`),
        P(String.raw`Kiểm tra $n=2$ (2 áo trắng, 4 áo xanh, 2 nhóm): hai áo trắng ở hai nhóm khác nhau với xác suất $\dfrac{3\cdot3}{\binom62}=0{,}6$, trùng công thức $\dfrac{9\cdot2!\cdot4!}{6!}=0{,}6$.`)],
      pitfalls: [P('Nhầm "ít nhất một trắng mỗi nhóm" với nhiều trắng trong cùng nhóm — vì số trắng bằng số nhóm nên chỉ có thể là đúng một mỗi nhóm.')] }),

    ex({ id: '1.42', tag: 'seq-process', source: { ref: 'Bài tập 1.42' }, difficulty: 3,
      prompt: P('Hai vận động viên bóng bàn A và B đấu tối đa 5 ván (không hòa; dừng khi một người thắng trước 3 ván). Xác suất A thắng một ván là $0{,}7$. (a) Tính xác suất A thắng sau $x$ ván ($x=3,4,5$). (b) Tính xác suất trận đấu kết thúc sau 5 ván.'),
      answer: { final: P(String.raw`(a) $P(A\text{ thắng sau 3 ván})=0{,}7^3=0{,}343$; sau 4 ván: $\binom32\,0{,}7^3\cdot0{,}3=0{,}3087$; sau 5 ván: $\binom42\,0{,}7^3\cdot0{,}3^2=0{,}18522$. (b) $\binom42\,0{,}7^2\cdot0{,}3^2=0{,}2646$ (tỉ số 2–2 sau 4 ván).`), checks: ck([['a3', 0.343], ['a4', 0.3087], ['a5', 0.18522], ['b', 0.2646]]) },
      steps: [P(String.raw`"A thắng sau $x$ ván" nghĩa là ván thứ $x$ <strong>là ván A thắng và là ván thứ ba A thắng</strong>: trong $x-1$ ván đầu A thắng đúng 2 ván: $\binom{x-1}2p^3q^{x-3}$.`),
        P(String.raw`(b) Trận kéo dài đến ván 5 ⇔ sau 4 ván tỉ số 2–2: $\binom42p^2q^2$ (bất kể ai thắng ván 5).`)],
      pitfalls: [P('Dùng $\\binom x3p^3q^{x-3}$ (ván cuối không nhất thiết là ván thắng, có thể đã thắng đủ 3 ván trước đó).'), P('(b) Chỉ tính trường hợp A thắng 3–2 mà quên B thắng 3–2.')] }),

    ex({ id: '1.43', tag: 'bernoulli', source: { ref: 'Bài tập 1.43' }, difficulty: 2, casio: CASIO_BIN,
      prompt: P('Bài thi trắc nghiệm 12 câu, mỗi câu 5 phương án và chỉ 1 đúng. Mỗi câu đúng được 4 điểm, mỗi câu sai bị trừ 1 điểm. Một học sinh kém chọn hú họa. Tìm xác suất: (a) học sinh đó được 13 điểm; (b) học sinh đó bị điểm âm.'),
      answer: { final: P(String.raw`Điểm $=4k-(12-k)=5k-12$ ($k$ = số câu đúng, $k\sim B(12;\,0{,}2)$). (a) $5k-12=13\iff k=5$: $\binom{12}5(0{,}2)^5(0{,}8)^7\approx0{,}05315$. (b) $5k-12<0\iff k\le2$: $\approx0{,}5583$.`), checks: ck([['a', 0.05315], ['b', 0.5583]]) },
      steps: [P(String.raw`Mỗi câu độc lập, $p=0{,}2$ ⇒ Bernoulli $n=12$. Đổi điểm sang số câu đúng $k$: điểm $=5k-12$.`),
        P(String.raw`(b) $P(k\le2)=0{,}8^{12}+12(0{,}2)(0{,}8)^{11}+66(0{,}2)^2(0{,}8)^{10}=0{,}0687+0{,}2062+0{,}2835$.`)],
      pitfalls: [P('Quên đổi điểm ra số câu đúng; hoặc quên rằng câu sai bị trừ điểm: điểm $=4k-(12-k)$ chứ không phải $4k$.')] }),

    ex({ id: '1.44', tag: 'bernoulli', source: { ref: 'Bài tập 1.44' }, difficulty: 1, casio: CASIO_BIN,
      prompt: P('Một nhân viên bán hàng mỗi ngày chào hàng ở 10 nơi, xác suất bán được ở mỗi nơi là $0{,}2$. Tìm xác suất người đó bán được hàng: (a) ở 2 nơi; (b) ở ít nhất 1 nơi.'),
      answer: { final: P(String.raw`(a) $\binom{10}2(0{,}2)^2(0{,}8)^8\approx0{,}3020$. (b) $1-0{,}8^{10}\approx0{,}8926$.`), checks: ck([['a', 0.3020], ['b', 0.8926]]) },
      steps: [P(String.raw`$B(10;0{,}2)$: (a) $P_{10}(2)$. (b) Phần bù của "không bán được nơi nào": $1-0{,}8^{10}$.`)] }),

    ex(Object.assign({ id: '1.45', tag: 'bernoulli', source: { ref: 'Bài tập 1.45' }, difficulty: 2,
      prompt: P('Xác suất trúng đích của một lần bắn là $0{,}4$. Cần phải bắn bao nhiêu phát đạn để xác suất có ít nhất một viên trúng lớn hơn $0{,}95$?'),
      steps: [P(String.raw`$1-0{,}6^n>0{,}95\iff0{,}6^n<0{,}05\iff n>\dfrac{\ln0{,}05}{\ln0{,}6}\approx5{,}86$ (chia cho $\ln0{,}6<0$ nên đổi chiều bất đẳng thức).`),
        P('Vậy cần ít nhất $n=6$ phát. (Kiểm tra: $n=5$ cho $1-0{,}6^5=0{,}922<0{,}95$; $n=6$ cho $0{,}9533>0{,}95$.)')],
      pitfalls: [P('Quên đổi chiều bất đẳng thức khi chia cho $\\ln0{,}6<0$ → ra "n < 5,86".')] }, num(6, 0.5))),

    ex({ id: '1.46', tag: 'bernoulli', source: { ref: 'Bài tập 1.46' }, difficulty: 3,
      prompt: P('Hai cầu thủ bóng rổ, mỗi người ném 2 lần vào rổ; xác suất ném trúng của hai người lần lượt là $0{,}6$ và $0{,}7$. Tìm xác suất: (a) số lần ném trúng của hai người bằng nhau; (b) số lần ném trúng của cầu thủ thứ nhất nhiều hơn của cầu thủ thứ hai.'),
      answer: { final: P(String.raw`Cầu thủ 1: $P(0,1,2)=0{,}16;\ 0{,}48;\ 0{,}36$. Cầu thủ 2: $0{,}09;\ 0{,}42;\ 0{,}49$. (a) $0{,}16\cdot0{,}09+0{,}48\cdot0{,}42+0{,}36\cdot0{,}49=0{,}3924$. (b) $0{,}48\cdot0{,}09+0{,}36(0{,}09+0{,}42)=0{,}2268$.`), checks: ck([['a', 0.3924], ['b', 0.2268]]) },
      steps: [P(String.raw`Bước 1: số lần trúng của mỗi cầu thủ có phân phối nhị thức $B(2;p)$: $(1-p)^2,\ 2p(1-p),\ p^2$.`),
        P(String.raw`Bước 2: hai cầu thủ độc lập ⇒ xác suất của cặp $(i,j)$ là tích hai xác suất. (a) cộng $i=j$; (b) cộng $i>j$: $(1,0),(2,0),(2,1)$.`)] }),

    ex(Object.assign({ id: '1.47', tag: 'bernoulli', source: { ref: 'Bài tập 1.47' }, difficulty: 2,
      note: 'Đáp số làm tròn theo Poisson $\\lambda=np=4$: $e^{-4}4^3/3!\\approx0{,}1954$; tính chính xác nhị thức $B(800;0{,}005)$ cho $0{,}19561$ (chênh $<0{,}0003$).',
      prompt: P('Xác suất sản xuất ra phế phẩm của một máy là $0{,}005$. Tìm xác suất để trong 800 sản phẩm của máy đó có đúng 3 phế phẩm.'),
      casio: CASIO_BIN,
      steps: [P(String.raw`Bernoulli $n=800$, $p=0{,}005$ (nhỏ), $n$ lớn ⇒ xấp xỉ Poisson với $\lambda=np=4$: $P_{800}(3)\approx\dfrac{4^3}{3!}e^{-4}=\dfrac{64}6\cdot0{,}018316=0{,}1954$.`),
        P(String.raw`Tính chính xác: $\binom{800}3(0{,}005)^3(0{,}995)^{797}=0{,}1956$.`)] }, num(0.1954, 0.002))),
  ]);
})();
