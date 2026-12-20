/* Bài 1.1 — Phép thử, sự kiện và giải tích kết hợp (slide 1.1; bài tập 2025 mục 1.1 và 1.2).
   Bài tập: 1.1, 1.2a/b, 1.3, 1.4, 1.5, 1.6a/b, 1.7a/b, 1.8, 1.9, 1.10, 1.11. Số liệu kiểm chứng: verify/ch1.py → verify/results/ch1.json.
   Gạch ngang (bù) bị mất khi trích chữ từ PDF: các biểu thức ở 1.2, 1.4, 1.5 được đọc lại từ ảnh trang. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 1, lesson: '1.1', tag: 'counting', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên phím có thể khác đôi chút):</em> $\binom nk$ = <strong>n</strong> SHIFT ÷ (nCr) <strong>k</strong>; $A_n^k$ = <strong>n</strong> SHIFT × (nPr) <strong>k</strong>; $n!$ = <strong>n</strong> SHIFT x⁻¹ (x!). Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '1.1', chapter: 1, title: 'Phép thử. Sự kiện. Phương pháp đếm',
    summary: String.raw`
<p><strong>Phép thử</strong> ngẫu nhiên có <strong>không gian mẫu</strong> $S$ (tập mọi kết cục). <strong>Sự kiện</strong> là một tập con của $S$. Slide dùng ký hiệu: hợp $A+B$ (xảy ra ít nhất một), giao $AB$ (xảy ra cả hai), bù $\overline A$ (không xảy ra $A$), hiệu $A-B=A\overline B$.</p>
<ul>
<li><strong>Kéo theo</strong> $A\subset B$: $A$ xảy ra thì $B$ xảy ra. <strong>Xung khắc</strong>: $AB=\varnothing$. <strong>Đối lập</strong>: $A+\overline A=S$, $A\overline A=\varnothing$.</li>
<li><strong>Hệ đầy đủ</strong> $\{A_1,\dots,A_n\}$: xung khắc từng đôi và $A_1+\dots+A_n=S$ (sau phép thử nhất định xảy ra <em>đúng một</em>). Ví dụ $\{A,\overline A\}$; với hai sự kiện: $\{AB,\ A\overline B,\ \overline AB,\ \overline A\,\overline B\}$.</li>
<li><strong>De Morgan</strong>: $\overline{A+B}=\overline A\,\overline B$, $\ \overline{AB}=\overline A+\overline B$. Phân phối: $A(B+C)=AB+AC$.</li>
<li>Muốn so sánh hai biểu thức sự kiện: lập <strong>bảng chân trị</strong> (mỗi sự kiện xảy ra = 1 / không = 0) hoặc vẽ Venn.</li>
</ul>
<h3>Cách biểu diễn sự kiện từ lời</h3>
<ul>
<li>"ít nhất một" $=A_1+A_2+A_3$ (hoặc $\overline{\overline A_1\overline A_2\overline A_3}$); "cả ba" $=A_1A_2A_3$; "không có" $=\overline A_1\overline A_2\overline A_3$.</li>
<li>"đúng một" $=A_1\overline A_2\overline A_3+\overline A_1A_2\overline A_3+\overline A_1\overline A_2A_3$ (liệt kê <em>mọi</em> cách, các số hạng xung khắc).</li>
</ul>
<h3>Giải tích kết hợp</h3>
<ul>
<li><strong>Quy tắc cộng</strong> (các phương án rời nhau): $n=n_1+\dots+n_k$. <strong>Quy tắc nhân</strong> (các giai đoạn nối tiếp): $n=n_1n_2\cdots n_k$.</li>
<li><strong>Chỉnh hợp</strong> (có thứ tự, không lặp): $A_n^k=\dfrac{n!}{(n-k)!}$. <strong>Chỉnh hợp lặp</strong> (có thứ tự, được lặp): $n^k$. <strong>Hoán vị</strong>: $n!$. <strong>Hoán vị có phần tử giống nhau</strong>: $\dfrac{n!}{n_1!\cdots n_k!}$.</li>
<li><strong>Tổ hợp</strong> (không thứ tự, không lặp): $C_n^k=\binom nk=\dfrac{n!}{k!(n-k)!}$.</li>
</ul>
<h3>Ba chỗ hay sai</h3>
<ol>
<li><strong>Bàn tròn.</strong> Ghế <em>không phân biệt</em> (chỉ quan tâm ai cạnh ai): $(n-1)!$. Ghế <em>có phân biệt/đánh số</em>: $n!$ $=n\times(n-1)!$.</li>
<li><strong>"Không ngồi cạnh nhau" / "ít nhất một"</strong>: đếm phần bù (tổng − trường hợp xấu) dễ hơn đếm trực tiếp. Chú ý bàn tròn có $n$ cặp ghế cạnh nhau (không phải $n-1$).</li>
<li><strong>Nghiệm nguyên</strong> $x_1+\dots+x_k=n$: nguyên <em>không âm</em> $\binom{n+k-1}{k-1}$; nguyên <em>dương</em> $\binom{n-1}{k-1}$ (đặt $x_i'=x_i-1$).</li>
</ol>`,
    formulas: [
      { name: 'Quy tắc nhân', tex: String.raw`n=n_1n_2\cdots n_k`, when: 'Công việc gồm nhiều giai đoạn nối tiếp (chọn người rồi chọn ghế…).' },
      { name: 'Chỉnh hợp / chỉnh hợp lặp', tex: String.raw`A_n^k=\dfrac{n!}{(n-k)!},\qquad \bar A_n^k=n^k`, when: 'Có <b>thứ tự</b>: không lặp → chỉnh hợp; được lặp (dãy số, gieo nhiều lần) → $n^k$.' },
      { name: 'Hoán vị / hoán vị lặp', tex: String.raw`P_n=n!,\qquad \dfrac{n!}{n_1!\,n_2!\cdots n_k!}`, when: 'Sắp xếp đủ $n$ phần tử; có phần tử giống nhau thì chia cho giai thừa mỗi nhóm giống.' },
      { name: 'Tổ hợp', tex: String.raw`C_n^k=\binom nk=\dfrac{n!}{k!(n-k)!},\quad \binom nk=\binom n{n-k}`, when: '<b>Không</b> thứ tự: lấy ra một nhóm, chia nhóm.' },
      { name: 'Bàn tròn', tex: String.raw`\text{ghế không phân biệt: }(n-1)!,\qquad \text{ghế phân biệt: }n!`, when: 'Xếp quanh bàn tròn; hỏi rõ ghế có đánh số hay không.' },
      { name: 'Nghiệm nguyên của x₁+…+x_k=n', tex: String.raw`\text{không âm: }\binom{n+k-1}{k-1},\qquad \text{dương: }\binom{n-1}{k-1}`, when: 'Phương trình tổng nguyên, "chia $n$ vật cho $k$ người".' },
      { name: 'De Morgan', tex: String.raw`\overline{A+B}=\overline A\,\overline B,\qquad \overline{AB}=\overline A+\overline B`, when: 'Biến đổi "không có ít nhất một" ↔ "tất cả đều không".' },
    ],
    examples: [
      { title: 'Ví dụ 16 (slide): bàn tròn',
        problem: String.raw`<p>6 người khách ngồi quanh bàn tròn 6 chỗ. (a) Ghế đã đánh số: bao nhiêu cách? (b) Ghế không đánh số?</p>`,
        solution: String.raw`<p>(a) $6!=720$. (b) Chỉ quan tâm ai ngồi cạnh ai: cố định một người, xếp 5 người còn lại: $5!=120$.</p>` },
      { title: 'Ví dụ 17 (slide): hoán vị có phần tử giống',
        problem: String.raw`<p>Nhãn in 10 dòng: 5 dòng dày, 3 dòng trung bình, 2 dòng mỏng. Có bao nhiêu nhãn khác nhau?</p>`,
        solution: String.raw`<p>$\dfrac{10!}{5!\,3!\,2!}=2520$.</p>` },
      { title: 'Ví dụ 18 (slide): tổ hợp + quy tắc nhân',
        problem: String.raw`<p>Lô 60 sản phẩm có 5 sản phẩm lỗi. Lấy 6 sản phẩm. Có bao nhiêu cách để có đúng 2 sản phẩm lỗi?</p>`,
        solution: String.raw`<p>Chọn 2 trong 5 lỗi, và 4 trong 55 tốt: $\binom52\binom{55}4=10\times341055=3410550$.</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '1.1', tag: 'ev-algebra', source: { ref: 'Bài tập 1.1' }, difficulty: 1,
      prompt: P('Hộp có 8 viên bi: 6 xanh, 2 đỏ. Lấy ngẫu nhiên 3 viên. Gọi $A$: "lấy được 3 bi xanh"; $B$: "lấy được 3 bi đỏ"; $C$: "lấy được 3 viên bi". Sự kiện nào là (a) chắc chắn; (b) không thể có; (c) ngẫu nhiên?'),
      answer: { final: P(String.raw`(a) $C$ là chắc chắn ($P=1$). (b) $B$ không thể có (hộp chỉ có 2 bi đỏ, $P=0$). (c) $A$ là ngẫu nhiên ($P=\dfrac{\binom63}{\binom83}=\dfrac5{14}\approx0{,}357$).`),
        checks: ck([['pA', 0.3571], ['pB', 0], ['pC', 1]]) },
      steps: [P('Chắc chắn: nhất định xảy ra ($P=1$). Không thể có: nhất định không xảy ra ($P=0$). Ngẫu nhiên: $0<P<1$.'),
        P(String.raw`Lấy 3 viên thì luôn "lấy được 3 viên" ⇒ $C=S$. Chỉ có 2 bi đỏ nên không thể lấy 3 bi đỏ ⇒ $B=\varnothing$. Còn $A$ có thể xảy ra hoặc không.`)] }),

    ex({ id: '1.2a', tag: 'ev-algebra', source: { ref: 'Bài tập 1.2(a)' }, difficulty: 2, kind: 'choice',
      prompt: P(String.raw`Ba sinh viên $A,B,C$ thi môn XSTK; gọi $A,B,C$ là các sự kiện "sinh viên $A,B,C$ thi qua". Gọi $A_2$: "có đúng hai sinh viên thi qua". Sự kiện $A_2\overline B$ là:`),
      choices: ['A. Sinh viên B thi không qua môn', 'B. Chỉ có sinh viên B thi qua môn', 'C. Có hai sinh viên thi qua môn', 'D. Chỉ có sinh viên B thi không qua môn'],
      answer: { choice: 'D. Chỉ có sinh viên B thi không qua môn' },
      steps: [P(String.raw`$A_2\overline B$ xảy ra khi <em>đúng hai người qua</em> <strong>và</strong> $B$ không qua. Hai người qua phải là $A$ và $C$.`),
        P(String.raw`Vậy $A_2\overline B=AC\overline B$ = "$A,C$ qua, $B$ không qua" = "chỉ có $B$ thi không qua". Phương án A và C chỉ là điều kiện cần (rộng hơn); B sai vì $B$ không qua.`)],
      pitfalls: [P('Chọn A vì "B không qua" — đúng nhưng chưa đủ: thiếu điều kiện hai người kia đều qua.')] }),

    ex({ id: '1.2b', tag: 'ev-algebra', source: { ref: 'Bài tập 1.2(b)' }, difficulty: 2, kind: 'choice',
      prompt: P(String.raw`Cùng đề: gọi $H$ là sự kiện "có đúng một sinh viên thi không qua". Kết quả nào ĐÚNG?`),
      choices: ['A. ABC̄ = H', 'B. C̄ = H', 'C. Ā·B·C ⊂ H', 'D. B̄·C ⊂ H'],
      answer: { choice: 'C. Ā·B·C ⊂ H' },
      steps: [P(String.raw`$H=\overline ABC+A\overline BC+AB\overline C$ (đúng một người trượt).`),
        P(String.raw`A: $AB\overline C$ chỉ là <em>một</em> trong ba số hạng ⇒ $AB\overline C\subset H$ nhưng không bằng $H$. B: $\overline C$ gồm cả trường hợp $A,B$ cũng trượt ⇒ không bằng $H$. D: $\overline BC$ gồm cả trường hợp $A$ cũng trượt ($\overline A\,\overline BC$ có hai người trượt) ⇒ không nằm trong $H$.`),
        P(String.raw`C: $\overline ABC$ là một số hạng của $H$ ⇒ $\overline ABC\subset H$ ✓.`)],
      pitfalls: [P('Phân biệt "=" và "⊂": một số hạng của tổng chỉ là tập con.')] }),

    ex({ id: '1.3', tag: 'ev-algebra', source: { ref: 'Bài tập 1.3' }, difficulty: 1,
      prompt: P(String.raw`Ba sinh viên; $A_i$: "sinh viên thứ $i$ đạt điểm tổng kết loại A". Biểu diễn: (a) sinh viên 1 không đạt loại A; (b) cả ba đạt loại A; (c) có ít nhất một đạt loại A; (d) có duy nhất một đạt loại A.`),
      answer: { final: P(String.raw`(a) $\overline{A_1}$. (b) $A_1A_2A_3$. (c) $A_1+A_2+A_3\ \big(=\overline{\overline{A_1}\,\overline{A_2}\,\overline{A_3}}\big)$. (d) $A_1\overline{A_2}\,\overline{A_3}+\overline{A_1}A_2\overline{A_3}+\overline{A_1}\,\overline{A_2}A_3$.`),
        checks: ck([['n_a', 4, 0], ['n_b', 1, 0], ['n_c', 7, 0], ['n_d', 3, 0]]) },
      steps: [P(String.raw`(c) "ít nhất một" là hợp. Kiểm tra bằng bảng chân trị 8 dòng: (c) đúng ở 7 dòng (trừ dòng 000) ⇒ cũng bằng phần bù của "cả ba đều không đạt". (d) đúng ở đúng 3 dòng (001, 010, 100).`)],
      pitfalls: [P('"Duy nhất một" phải liệt kê <em>đủ 3 trường hợp</em> và mỗi trường hợp phải ghi rõ hai người còn lại <em>không</em> đạt.')] }),

    ex({ id: '1.4', tag: 'ev-algebra', source: { ref: 'Bài tập 1.4 (đọc từ ảnh trang)' }, difficulty: 2, flag: 'ambiguous',
      note: 'Đề hỏi "biểu thức nào SAI" (một đáp án) nhưng với đề in như trên có <strong>hai</strong> biểu thức sai: A (vế phải là $A\\overline{BC}$, không phải $A\\overline{B+C}$ — nếu đề in $\\overline{BC}$ thì A đúng) và E (số hạng cuối phải là $ABC$, không phải $\\overline ABC$). Mình kiểm bằng bảng chân trị 8 dòng; hãy hỏi giảng viên nếu đề thi in như vậy.',
      prompt: P(String.raw`$A,B,C$ là các sự kiện của cùng một phép thử. Biểu thức nào SAI? <br>A. $A\,\overline{B+C}=A\overline B+A\overline C-A\overline B\,\overline C$ &nbsp; B. $\overline{ABC}=\overline A+\overline B+\overline C$ &nbsp; C. $(A+B)(\overline A+\overline B)=A\overline B+\overline AB$ &nbsp; D. $\overline{A+B+C}=\overline A\,\overline B\,\overline C$ &nbsp; E. $A(B+C)=AB\overline C+A\overline BC+\overline ABC$`),
      answer: { final: P(String.raw`Theo đề in: <strong>A và E đều sai</strong>; B, C, D đúng. (A: vế trái $=A\overline B\,\overline C$, còn vế phải $=A(\overline B+\overline C)$. E: $A(B+C)=AB\overline C+A\overline BC+ABC$ — số hạng cuối phải có $A$ chứ không phải $\overline A$.)`),
        checks: ck([['A', 0, 0], ['B', 1, 0], ['C', 1, 0], ['D', 1, 0], ['E', 0, 0]]) },
      steps: [P(String.raw`<strong>Cách làm nhanh:</strong> với mỗi biểu thức, lập bảng chân trị ($A,B,C\in\{0,1\}$, 8 dòng) hoặc thử 1–2 bộ giá trị đặc biệt.`),
        P(String.raw`B, D là De Morgan. C: $(A+B)(\overline A+\overline B)$ = "ít nhất một xảy ra <em>và</em> ít nhất một không xảy ra" = "đúng một xảy ra" $=A\overline B+\overline AB$ ✓.`),
        P(String.raw`A: thử $A=B=C=1$: vế trái $=A\cdot\overline{1}=0$; vế phải $=0+0-0=0$ — chưa đủ. Thử $A=1,B=1,C=0$: vế trái $=A\cdot\overline{B+C}=0$ (vì $B+C=1$), vế phải $=A\overline B+A\overline C-A\overline B\,\overline C=0+1-0=1$ ⇒ khác ⇒ A sai.`),
        P(String.raw`E: thử $A=1,B=1,C=1$: vế trái $A(B+C)=1$; vế phải $AB\overline C+A\overline BC+\overline ABC=0+0+0=0$ ⇒ khác ⇒ E sai.`)],
      pitfalls: [P('Dấu gạch trên một tổng $\\overline{B+C}$ khác với tổng các gạch $\\overline B+\\overline C$: phải dùng De Morgan đổi dấu hợp ↔ giao.')] }),

    ex({ id: '1.5', tag: 'ev-algebra', source: { ref: 'Bài tập 1.5 (đọc từ ảnh trang)' }, difficulty: 2, flag: 'ambiguous',
      note: 'Đề hỏi một đáp án SAI nhưng với đề in có <strong>hai</strong> mệnh đề sai là A và F (kiểm bằng bảng chân trị).',
      prompt: P(String.raw`Biểu thức nào SAI? <br>A. $(A+\overline B)(\overline A+B)\subset A+B$ &nbsp; B. $A\overline BC\subset(A+B)C$ &nbsp; C. $AB\overline C\subset(AB+\overline C)$ &nbsp; D. $A(B+C)\subset A$ &nbsp; E. $A+\overline B\,\overline C\subset A+\overline B+\overline C$ &nbsp; F. $\overline AB+\overline BC\subset B$`),
      answer: { final: P(String.raw`<strong>A và F sai</strong>; B, C, D, E đúng. A: $(A+\overline B)(\overline A+B)=AB+\overline A\,\overline B$ nên chứa cả trường hợp $A,B$ đều không xảy ra, không nằm trong $A+B$. F: $\overline BC$ không là con của $B$ (vì $\overline BC\cap B=\varnothing$).`),
        checks: ck([['A', 0, 0], ['B', 1, 0], ['C', 1, 0], ['D', 1, 0], ['E', 1, 0], ['F', 0, 0]]) },
      steps: [P(String.raw`Để chứng minh $X\subset Y$: mọi bộ giá trị làm $X$ đúng phải làm $Y$ đúng. Để bác bỏ: chỉ cần một phản ví dụ.`),
        P(String.raw`A: lấy $A=B=0$: vế trái $(0+1)(1+0)=1$, vế phải $A+B=0$ ⇒ sai. F: lấy $A=0,B=0,C=1$: vế trái $=\overline BC=1$, vế phải $B=0$ ⇒ sai.`),
        P(String.raw`B: $A\overline BC\subset AC\subset(A+B)C$ ✓. C: $AB\overline C\subset\overline C\subset AB+\overline C$ ✓. D: $A(B+C)\subset A$ ✓ (giao luôn là tập con). E: $A+\overline B\,\overline C\subset A+\overline B+\overline C$ ✓ (thêm số hạng chỉ làm rộng ra).`)] }),

    ex(Object.assign({ id: '1.6a', source: { ref: 'Bài tập 1.6(a)' }, difficulty: 1,
      prompt: P('Hộp có 10 quả cầu đánh số 0–9. Lấy 1 quả, ghi số rồi <em>trả lại</em>; làm 5 lần được dãy số có 5 chữ số. (a) Có bao nhiêu kết quả cho dãy số đó?'),
      casio: CASIO,
      steps: [P(String.raw`Mỗi lần có 10 khả năng, 5 lần độc lập, có lặp, có thứ tự (chỉ số 0 vẫn đứng đầu được): $10^5=100\,000$.`)],
      pitfalls: [P('Đề cho phép chữ số 0 đứng đầu (dãy ghi lại, không phải số tự nhiên có 5 chữ số).')] }, num(100000, 0.5))),

    ex(Object.assign({ id: '1.6b', source: { ref: 'Bài tập 1.6(b)' }, difficulty: 1,
      prompt: P('(b) Có bao nhiêu kết quả cho dãy số đó sao cho các chữ số trong đó khác nhau?'),
      casio: CASIO,
      steps: [P(String.raw`Có thứ tự, không lặp: $A_{10}^5=10\cdot9\cdot8\cdot7\cdot6=30\,240$.`)] }, num(30240, 0.5))),

    ex(Object.assign({ id: '1.7a', source: { ref: 'Bài tập 1.7(a)' }, difficulty: 3,
      prompt: P('6 bạn Hoa, Trang, Vân, Anh, Thái, Trung ngồi quanh một bàn tròn, trong đó Trang và Vân không ngồi cạnh nhau. (a) Có bao nhiêu cách xếp nếu các ghế <em>không phân biệt</em>?'),
      steps: [P(String.raw`Tổng số cách (ghế không phân biệt): $(6-1)!=120$.`),
        P(String.raw`Cách xấu (Trang, Vân ngồi cạnh nhau): ghép hai bạn thành một "khối" ⇒ 5 đối tượng quanh bàn: $(5-1)!=24$, nhân 2 cách đổi chỗ trong khối ⇒ $48$.`),
        P(String.raw`Đáp số: $120-48=72$.`)],
      pitfalls: [P('Dùng $6!$ hoặc $5!$ lẫn lộn. Ghế không phân biệt → $(n-1)!$.')] }, num(72, 0.5))),

    ex(Object.assign({ id: '1.7b', source: { ref: 'Bài tập 1.7(b)' }, difficulty: 3,
      note: 'Cẩn thận: ở bàn tròn 6 ghế có <strong>6 cặp ghế cạnh nhau</strong>. Đáp số $432=6\\times72$; kết quả $6!-2\\cdot5!=480$ là sai (nhầm với hàng thẳng). Đã kiểm bằng liệt kê 720 hoán vị.',
      prompt: P('(b) Có bao nhiêu cách xếp nếu các ghế <em>có phân biệt</em> (đánh số)?'),
      steps: [P(String.raw`Ghế phân biệt: tổng $6!=720$.`),
        P(String.raw`Cách xấu: chọn cặp ghế cạnh nhau (6 cặp: 1–2, 2–3, …, 6–1), xếp Trang và Vân vào 2 ghế đó (2 cách), 4 bạn còn lại vào 4 ghế còn lại ($4!=24$): $6\cdot2\cdot24=288$.`),
        P(String.raw`Đáp số: $720-288=432$. (Cũng $=6\times72$: mỗi cách ở câu (a) cho 6 cách đánh số ghế.)`)],
      pitfalls: [P('Dùng công thức hàng thẳng ($2\\cdot5!$ cách "dính nhau") cho bàn tròn → 480, sai: ở hàng thẳng có 5 cặp ghế cạnh nhau, ở bàn tròn có 6.')] }, num(432, 0.5))),

    ex({ id: '1.8', source: { ref: 'Bài tập 1.8' }, difficulty: 2, casio: CASIO,
      prompt: P('Rút ngẫu nhiên 4 cây từ bộ bài 52 cây (không xét thứ tự). Có bao nhiêu khả năng 4 cây đó: (a) đều là át; (b) có duy nhất 1 át; (c) có ít nhất 1 át; (d) có đủ 4 loại rô, cơ, bích, nhép?'),
      answer: { final: P(String.raw`(a) $1$. (b) $4\binom{48}3=69\,184$. (c) $\binom{52}4-\binom{48}4=76\,145$. (d) $13^4=28\,561$.`),
        checks: ck([['a', 1, 0], ['b', 69184, 0], ['c', 76145, 0], ['d', 28561, 0]]) },
      steps: [P(String.raw`(a) Chỉ có 4 át: $\binom44=1$. (b) Chọn 1 trong 4 át, 3 cây còn lại trong 48 cây không phải át: $\binom41\binom{48}3=4\cdot17\,296$.`),
        P(String.raw`(c) "Ít nhất 1" ⇒ lấy tổng trừ phần bù (không có át): $\binom{52}4-\binom{48}4=270\,725-194\,580$.`),
        P(String.raw`(d) Mỗi chất chọn 1 trong 13 cây: $13\cdot13\cdot13\cdot13$.`)],
      pitfalls: [P('(c) Cộng các trường hợp 1, 2, 3, 4 át cũng được nhưng dài; dùng phần bù để tránh sót.')] }),

    ex({ id: '1.9', source: { ref: 'Bài tập 1.9' }, difficulty: 2, casio: CASIO,
      prompt: P('Có 20 sinh viên. Có bao nhiêu cách chọn 4 sinh viên (không xét thứ tự) vào câu lạc bộ Văn và 4 sinh viên vào câu lạc bộ Toán nếu: (a) mỗi sinh viên tham gia nhiều nhất một câu lạc bộ; (b) một sinh viên có thể tham gia cả hai?'),
      answer: { final: P(String.raw`(a) $\binom{20}4\binom{16}4=4845\cdot1820=8\,817\,900$. (b) $\binom{20}4^2=23\,474\,025$.`), checks: ck([['a', 8817900, 0], ['b', 23474025, 0]]) },
      steps: [P(String.raw`(a) Chọn 4 cho CLB Văn từ 20, rồi 4 cho CLB Toán từ 16 người còn lại. (b) Hai việc chọn độc lập, mỗi việc từ 20 người.`)] }),

    ex({ id: '1.10', source: { ref: 'Bài tập 1.10' }, difficulty: 2, casio: CASIO,
      prompt: P('Phương trình $x+y+z=100$ có bao nhiêu nghiệm: (a) nguyên dương; (b) nguyên không âm?'),
      answer: { final: P(String.raw`(a) $\binom{99}2=4851$. (b) $\binom{102}2=5151$.`), checks: ck([['a', 4851, 0], ['b', 5151, 0]]) },
      steps: [P(String.raw`<strong>Chia kẹo:</strong> xếp 100 viên kẹo thành hàng, đặt 2 vách ngăn để chia thành 3 phần.`),
        P(String.raw`(a) Dương: mỗi phần ≥ 1 ⇒ chọn 2 trong 99 khoảng giữa các viên kẹo làm vách: $\binom{99}2$. (b) Không âm: đặt $x'=x+1$ ⇒ $x'+y'+z'=103$ dương ⇒ $\binom{102}2$.`)],
      pitfalls: [P('Nhớ: không âm → $\\binom{n+k-1}{k-1}$; dương → $\\binom{n-1}{k-1}$. Hai công thức khác nhau.')] }),

    ex({ id: '1.11', tag: 'ev-algebra', source: { ref: 'Bài tập 1.11' }, difficulty: 2,
      prompt: P(String.raw`Tung hai con xúc xắc, $\Omega=\{(x,y):1\le x,y\le6\}$ (36 phần tử). $A$: "tổng số chấm lớn hơn 8"; $B$: "có ít nhất một con ra 2 chấm"; $C$: "con thứ nhất có số chấm lớn hơn 4". Liệt kê các phần tử của $A,B,C$ và đếm số phần tử của $A+B$, $A+C$, $B+C$, $A+B+C$, $AB$, $AC$, $BC$, $ABC$.`),
      answer: { final: P(String.raw`$|A|=10$: $(3,6),(4,5),(4,6),(5,4),(5,5),(5,6),(6,3),(6,4),(6,5),(6,6)$. $|B|=11$: $(2,y)$ với $y=1..6$ và $(x,2)$ với $x\ne2$. $|C|=12$: $x\in\{5,6\}$, $y$ tùy ý. Giao: $AB=\varnothing$; $AC=\{(5,4),(5,5),(5,6),(6,3),(6,4),(6,5),(6,6)\}$ (7); $BC=\{(5,2),(6,2)\}$ (2); $ABC=\varnothing$. Hợp: $|A+B|=21$, $|A+C|=15$, $|B+C|=21$, $|A+B+C|=24$.`),
        checks: ck([['nA', 10, 0], ['nB', 11, 0], ['nC', 12, 0], ['nAB', 0, 0], ['nAC', 7, 0], ['nBC', 2, 0], ['nABC', 0, 0], ['nAuB', 21, 0], ['nAuC', 15, 0], ['nBuC', 21, 0], ['nAuBuC', 24, 0]]) },
      steps: [P(String.raw`Dùng công thức đếm: $|A+B|=|A|+|B|-|AB|$; $|A+B+C|=|A|+|B|+|C|-|AB|-|AC|-|BC|+|ABC|=10+11+12-0-7-2+0=24$.`),
        P(String.raw`$AB=\varnothing$: sự kiện có số 2 chấm nên tổng tối đa $2+6=8$, không vượt 8.`),
        P('Sơ đồ Venn: $A$ và $B$ rời nhau; $C$ cắt $A$ ở 7 điểm và cắt $B$ ở 2 điểm; không có điểm chung của cả ba.')] }),
  ]);
})();
