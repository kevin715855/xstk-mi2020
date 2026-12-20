/* Bài 1.4 — Công thức xác suất đầy đủ và công thức Bayes (slide 1.4; bài tập 2025 mục 1.5).
   Bài tập: 1.48–1.60; slide: k1.25, k1.28, k1.30 (Bài 25, 28, 30). Số liệu kiểm chứng: verify/ch1.py → verify/results/ch1.json. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 1, lesson: '1.4', tag: 'bayes', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });

  XSTK.registry.addLesson({
    id: '1.4', chapter: 1, title: 'Xác suất đầy đủ. Công thức Bayes',
    summary: String.raw`
<p><strong>Hệ đầy đủ</strong> $\{B_1,\dots,B_n\}$: các "nguyên nhân/trường hợp" xung khắc từng đôi và hợp lại là toàn bộ $S$ (đúng một xảy ra).</p>
<ul>
<li><strong>Xác suất đầy đủ</strong> (xác suất <em>không điều kiện</em> của kết quả): $P(A)=\sum_{i=1}^nP(B_i)\,P(A\mid B_i)$.</li>
<li><strong>Bayes</strong> (xác suất <em>hậu nghiệm</em>: biết kết quả $A$, nguyên nhân $B_k$ có khả năng bao nhiêu): $P(B_k\mid A)=\dfrac{P(B_k)P(A\mid B_k)}{\sum_iP(B_i)P(A\mid B_i)}=\dfrac{P(B_k)P(A\mid B_k)}{P(A)}$.</li>
<li>$P(B_i)$ gọi là <em>tiên nghiệm</em> (trước khi biết $A$); $P(B_i\mid A)$ là <em>hậu nghiệm</em>. Các hậu nghiệm cộng lại bằng 1.</li>
</ul>
<h3>Quy trình 4 bước (dùng cho mọi bài)</h3>
<ol>
<li><strong>Chọn hệ đầy đủ</strong> $B_i$ = "chuyện xảy ra ở bước đầu" (máy nào làm ra sản phẩm, hộp nào được chọn, loại bi nào được chuyển sang…). Sự kiện mà câu (b) hỏi <em>phải là một thành viên</em> của hệ (slide).</li>
<li>Ghi <strong>tiên nghiệm</strong> $P(B_i)$ (tổng bằng 1).</li>
<li>Ghi <strong>khả năng</strong> $P(A\mid B_i)$ — xác suất của kết quả quan sát <em>khi biết</em> $B_i$ (thường là một bài đếm nhỏ).</li>
<li>Lập bảng: cột $P(B_i)$, cột $P(A\mid B_i)$, cột tích $P(B_i)P(A\mid B_i)$. Tổng cột tích $=P(A)$ (câu a); hậu nghiệm = ô tích chia tổng (câu b).</li>
</ol>
<h3>Bài chuyển vật qua nhiều giai đoạn (hộp → hộp → rút ra)</h3>
<p>Phân hệ theo <em>cái được chuyển</em> (vd "chuyển sang 2 chính phẩm / 1 chính + 1 phế / 2 phế"), rồi tính xác suất rút ra kết quả khi biết trạng thái hộp <em>sau khi chuyển</em>. Nếu câu (b) hỏi về nguồn gốc của đúng những sản phẩm rút ra, hãy định nghĩa sự kiện giao "đã chuyển đúng 2 chính phẩm <strong>và</strong> rút lại đúng chúng" thay vì cố ép vào hệ ở câu (a) (xem ví dụ 34(b)).</p>
<h3>Hai sai lầm hay gặp</h3>
<ol>
<li>Đảo điều kiện: $P(A\mid B)\ne P(B\mid A)$. Ví dụ $P(\text{viêm họng}\mid\text{nghiện})=0{,}6$ nhưng $P(\text{nghiện}\mid\text{viêm họng})=0{,}39$.</li>
<li>Bỏ qua tiên nghiệm (tỉ lệ ban đầu) khi so sánh khả năng: nhóm lớn có thể vẫn khả năng hơn dù mỗi phần tử "kém" hơn (bài 1.33).</li>
</ol>`,
    formulas: [
      { name: 'Xác suất đầy đủ', tex: String.raw`P(A)=\sum_{i=1}^nP(B_i)\,P(A\mid B_i)`, when: 'Hỏi xác suất của kết quả cuối khi có nhiều "đường đi / nguồn gốc" (nhiều máy, nhiều hộp, nhiều loại bi chuyển).' },
      { name: 'Bayes', tex: String.raw`P(B_k\mid A)=\dfrac{P(B_k)P(A\mid B_k)}{P(A)}`, when: 'Có "biết rằng… (kết quả)", "nếu… thì xác suất do… (nguồn gốc)".' },
      { name: 'Khả năng nhị thức (nhiều lần thử)', tex: String.raw`P(A\mid B_i)=\binom nk p_i^k(1-p_i)^{n-k}`, when: 'Quan sát "đúng $k$ lần trong $n$"; hệ số $\\binom nk$ giống nhau nên triệt tiêu trong tỉ số Bayes.' },
    ],
    examples: [
      { title: 'Ví dụ 32–33 (slide): ba phân xưởng',
        problem: String.raw`<p>Phân xưởng I, II, III sản xuất sản phẩm loại một với xác suất $0{,}7;\ 0{,}8;\ 0{,}6$. Lô hàng gồm $20\%,\ 50\%,\ 30\%$ sản phẩm của ba phân xưởng. (a) Xác suất một sản phẩm lấy ra là loại một. (b) Nếu là loại một, xác suất do phân xưởng II sản xuất?</p>`,
        solution: tbl(['Hệ $B_i$', '$P(B_i)$', '$P(A\\mid B_i)$', 'Tích'], [['I', '0,2', '0,7', '0,14'], ['II', '0,5', '0,8', '0,40'], ['III', '0,3', '0,6', '0,18']]) +
          String.raw`<p>(a) $P(A)=0{,}14+0{,}40+0{,}18=0{,}72$. (b) $P(B_2\mid A)=\dfrac{0{,}40}{0{,}72}\approx0{,}5556$ (còn $P(B_1\mid A)\approx0{,}1944$, $P(B_3\mid A)=0{,}25$; tổng $=1$).</p>` },
      { title: 'Ví dụ 34(a) (slide): chuyển 2 sản phẩm rồi lấy 2',
        problem: String.raw`<p>Lô I: 7 chính phẩm, 3 phế phẩm. Lô II: 6 chính phẩm, 2 phế phẩm. Lấy ngẫu nhiên 2 sản phẩm từ lô I bỏ sang lô II, rồi từ lô II lấy ngẫu nhiên 2 sản phẩm. Xác suất 2 sản phẩm lấy ra sau cùng đều là chính phẩm?</p>`,
        solution: String.raw`<p>$B_i$: "trong 2 sản phẩm chuyển có $i$ chính phẩm": $P(B_0)=\dfrac{\binom32}{\binom{10}2}=\dfrac3{45}$, $P(B_1)=\dfrac{7\cdot3}{45}=\dfrac{21}{45}$, $P(B_2)=\dfrac{\binom72}{45}=\dfrac{21}{45}$. Lô II lúc này có $10$ sản phẩm với $6+i$ chính phẩm: $P(A\mid B_i)=\dfrac{\binom{6+i}2}{\binom{10}2}=\dfrac{15}{45},\dfrac{21}{45},\dfrac{28}{45}$. $P(A)=\dfrac{3\cdot15+21\cdot21+21\cdot28}{45^2}=\dfrac{1074}{2025}=\dfrac{358}{675}\approx0{,}5304$. (Slide viết $P(B_0)=\frac1{15}$: đúng, $\frac3{45}=\frac1{15}$.)</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '1.48', source: { ref: 'Bài tập 1.48' }, difficulty: 1,
      prompt: P('Phân xưởng có 3 máy tự động: máy I sản xuất 25%, máy II sản xuất 30%, máy III sản xuất 45% số sản phẩm. Tỉ lệ phế phẩm của các máy lần lượt là $0{,}1\\%,\\ 0{,}2\\%,\\ 0{,}3\\%$. Chọn ngẫu nhiên một sản phẩm. (a) Tìm xác suất nó là phế phẩm. (b) Biết nó là phế phẩm, tính xác suất sản phẩm đó do máy I sản xuất.'),
      answer: { final: P(String.raw`(a) $P(F)=0{,}25\cdot0{,}001+0{,}30\cdot0{,}002+0{,}45\cdot0{,}003=0{,}0022$. (b) $P(M_1\mid F)=\dfrac{0{,}25\cdot0{,}001}{0{,}0022}=\dfrac{5}{44}\approx0{,}1136$.`), checks: ck([['a', 0.0022, 0.00001], ['b', 0.1136]]) },
      steps: [P(String.raw`$M_i$: "sản phẩm do máy $i$ làm" lập hệ đầy đủ với $0{,}25;\ 0{,}30;\ 0{,}45$.`),
        tbl(['Máy', '$P(M_i)$', '$P(F\\mid M_i)$', 'Tích'], [['I', '0,25', '0,001', '0,00025'], ['II', '0,30', '0,002', '0,00060'], ['III', '0,45', '0,003', '0,00135']]),
        P(String.raw`Tổng cột cuối $=0{,}0022=P(F)$. Hậu nghiệm máy I: $\dfrac{0{,}00025}{0{,}0022}$.`)],
      pitfalls: [P('Đổi nhầm $0{,}1\\%$ thành $0{,}1$ (phải là $0{,}001$).')] }),

    ex({ id: '1.49', tag: 'total-prob', source: { ref: 'Bài tập 1.49' }, difficulty: 3,
      prompt: P('Có 3 hộp bi: hộp 1 có 3 bi đỏ, 2 bi trắng; hộp 2 có 2 bi đỏ, 2 bi trắng; hộp 3 không có viên nào. Lấy ngẫu nhiên 1 viên từ hộp 1 và 1 viên từ hộp 2 bỏ vào hộp 3, sau đó lấy ngẫu nhiên 1 viên từ hộp 3. (a) Tính xác suất viên bi đó màu đỏ. (b) Biết viên bi lấy ra từ hộp 3 màu đỏ, tính xác suất lúc đầu ta lấy được viên bi đỏ từ hộp 1 bỏ vào hộp 3.'),
      answer: { final: P(String.raw`(a) $0{,}55$. (b) $\dfrac{0{,}45}{0{,}55}=\dfrac9{11}\approx0{,}8182$.`), checks: ck([['a', 0.55], ['b', 0.8182]]) },
      steps: [P(String.raw`Hộp 3 chứa 2 viên. Hệ đầy đủ theo số bi đỏ trong hộp 3: $B_2$ (đỏ, đỏ), $B_1$ (một đỏ một trắng), $B_0$ (trắng, trắng).`),
        P(String.raw`$P(\text{đỏ từ hộp 1})=\dfrac35$, $P(\text{đỏ từ hộp 2})=\dfrac24=\dfrac12$. $P(B_2)=\dfrac35\cdot\dfrac12=0{,}3$; $P(B_0)=\dfrac25\cdot\dfrac12=0{,}2$; $P(B_1)=0{,}5$.`),
        P(String.raw`(a) $P(\text{đỏ})=0{,}3\cdot1+0{,}5\cdot\dfrac12+0{,}2\cdot0=0{,}55$.`),
        P(String.raw`(b) Gọi $D$: "viên từ hộp 1 là đỏ". $P(D\cap\text{đỏ})=\dfrac35\left[\dfrac12\cdot1+\dfrac12\cdot\dfrac12\right]=\dfrac35\cdot\dfrac34=0{,}45$ (nếu viên hộp 2 cũng đỏ: chắc chắn lấy đỏ; nếu trắng: lấy đỏ với xác suất $\frac12$). Chia $0{,}55$.`)],
      pitfalls: [P('(b) Dùng hệ $\\{B_0,B_1,B_2\\}$ rồi hỏi về "viên từ hộp 1": sự kiện cần hỏi không phải là thành viên của hệ đó. Phải dùng hệ khác (đỏ/trắng từ hộp 1) hoặc tính giao.')] }),

    ex({ id: '1.50', tag: 'total-prob', source: { ref: 'Bài tập 1.50' }, difficulty: 3,
      prompt: P('Hộp I có 4 viên bi đỏ, 2 viên bi xanh; hộp II có 3 viên bi đỏ, 3 viên bi xanh. Bỏ ngẫu nhiên một viên bi từ hộp I sang hộp II, sau đó lại bỏ ngẫu nhiên một viên bi từ hộp II sang hộp I. Cuối cùng rút ngẫu nhiên từ hộp I ra một viên bi. (a) Tính xác suất viên bi rút ra sau cùng màu đỏ. (b) Nếu viên rút ra sau cùng màu đỏ, tìm xác suất lúc ban đầu rút được viên bi đỏ ở hộp I cho vào hộp II.'),
      answer: { final: P(String.raw`(a) $\dfrac9{14}\approx0{,}6429$. (b) $\dfrac{50}{81}\approx0{,}6173$.`), checks: ck([['a', 0.6429], ['b', 0.6173]]) },
      steps: [P(String.raw`Có 4 trường hợp theo (viên chuyển lần 1, viên chuyển lần 2): sau mỗi lần chuyển cập nhật thành phần hộp.`),
        tbl(['Lần 1 → II', 'Lần 2 → I', 'Xác suất', 'Hộp I lúc rút', 'P(đỏ)'], [
          ['Đỏ (4/6)', 'Đỏ (4/7)', '16/42', '4Đ 2X', '4/6'], ['Đỏ (4/6)', 'Xanh (3/7)', '12/42', '3Đ 3X', '3/6'],
          ['Xanh (2/6)', 'Đỏ (3/7)', '6/42', '5Đ 1X', '5/6'], ['Xanh (2/6)', 'Xanh (4/7)', '8/42', '4Đ 2X', '4/6']]),
        P(String.raw`Hộp II sau lần chuyển 1 có 7 viên: nếu chuyển đỏ thì $4$Đ $3$X (lấy đỏ $\frac47$), nếu chuyển xanh thì $3$Đ $4$X (lấy đỏ $\frac37$).`),
        P(String.raw`(a) $P=\dfrac{16}{42}\cdot\dfrac46+\dfrac{12}{42}\cdot\dfrac36+\dfrac6{42}\cdot\dfrac56+\dfrac8{42}\cdot\dfrac46=\dfrac{64+36+30+32}{252}=\dfrac{162}{252}=\dfrac9{14}$.`),
        P(String.raw`(b) Hai dòng đầu (lần 1 chuyển đỏ): $\dfrac{64+36}{252}=\dfrac{100}{252}$. $P=\dfrac{100}{162}=\dfrac{50}{81}$.`)] }),

    ex(Object.assign({ id: '1.51', source: { ref: 'Bài tập 1.51' }, difficulty: 3,
      prompt: P('Kho rượu có số chai loại A và loại B bằng nhau. Chọn ngẫu nhiên một chai đưa cho 5 người nếm thử; xác suất đoán đúng của mỗi người là $0{,}8$. Có 3 người kết luận rượu loại A, 2 người kết luận rượu loại B. Hỏi khi đó xác suất chai rượu đó thuộc loại A là bao nhiêu?'),
      steps: [P(String.raw`Hệ đầy đủ: $A$ (chai loại A), $B$ (loại B), tiên nghiệm $\frac12$ mỗi loại. Quan sát $K$: "3 người nói A, 2 người nói B".`),
        P(String.raw`Nếu chai là A: 3 người đúng, 2 sai: $P(K\mid A)=\binom53(0{,}8)^3(0{,}2)^2$. Nếu chai là B: 3 người nói A là sai, 2 người nói B là đúng: $P(K\mid B)=\binom53(0{,}2)^3(0{,}8)^2$.`),
        P(String.raw`Bayes (hệ số $\frac12$ và $\binom53$ triệt tiêu): $P(A\mid K)=\dfrac{0{,}8^3\cdot0{,}2^2}{0{,}8^3\cdot0{,}2^2+0{,}2^3\cdot0{,}8^2}=\dfrac{0{,}8}{0{,}8+0{,}2}=0{,}8$.`)],
      pitfalls: [P('Dùng "đa số 3 trên 2" để kết luận $P=\\frac35$: bỏ qua độ tin cậy $0{,}8$ của từng người.')] }, num(0.8, 0.0005))),

    ex({ id: '1.52', tag: 'total-prob', source: { ref: 'Bài tập 1.52 (= slide Ví dụ 34)' }, difficulty: 3,
      prompt: P('Có hai lô sản phẩm: lô I có 7 chính phẩm, 3 phế phẩm; lô II có 6 chính phẩm, 2 phế phẩm. Lấy ngẫu nhiên 2 sản phẩm từ lô I sang lô II, sau đó từ lô II lấy ngẫu nhiên ra 2 sản phẩm và được 2 chính phẩm. Tính xác suất để 2 chính phẩm lấy ra sau cùng là của lô I.'),
      answer: { final: P(String.raw`$P(A)=\dfrac{358}{675}\approx0{,}5304$; $P(\text{2 chính phẩm đó chính là 2 sản phẩm chuyển từ lô I})=\dfrac{21}{45}\cdot\dfrac1{45}=\dfrac{21}{2025}$. Đáp số: $\dfrac{21/2025}{358/675}=\dfrac7{358}\approx0{,}01955$.`), checks: ck([['a', 0.5304], ['b', 0.01955, 0.0001]]) },
      steps: [P(String.raw`Để 2 chính phẩm lấy ra đều "của lô I" thì chúng phải đúng là hai sản phẩm vừa chuyển sang. Do đó cần: (i) cả hai sản phẩm chuyển đều là chính phẩm ($\dfrac{\binom72}{\binom{10}2}=\dfrac{21}{45}$) và (ii) lô II (lúc này 10 sản phẩm) rút đúng hai sản phẩm đó ($\dfrac1{\binom{10}2}=\dfrac1{45}$).`),
        P(String.raw`Mẫu số là $P(A)$ ở ví dụ 34(a): $\dfrac{358}{675}$ — xem lại bài học. $P=\dfrac{21}{2025}\cdot\dfrac{675}{358}=\dfrac{21}{3\cdot358}=\dfrac7{358}$.`)],
      pitfalls: [P('Dùng $P(B_2\\mid A)=\\dfrac{P(B_2)P(A\\mid B_2)}{P(A)}$: đó là xác suất "cả hai sản phẩm <em>chuyển</em> là chính phẩm", không phải "hai sản phẩm <em>rút ra</em> là của lô I". Đề hỏi về <em>nguồn gốc</em> của hai sản phẩm rút ra.'), P('Mô hình khác nếu đề hiểu "là của lô I" nghĩa là "trước kia thuộc lô I" — đó vẫn là hai sản phẩm chuyển sang.')] }),

    ex(Object.assign({ id: '1.53', tag: 'total-prob', source: { ref: 'Bài tập 1.53' }, difficulty: 3,
      prompt: P('Có hai lô sản phẩm: lô I có 7 chính phẩm, 3 phế phẩm; lô II có 8 chính phẩm, 2 phế phẩm. Từ lô I lấy ngẫu nhiên 2 sản phẩm, từ lô II lấy ngẫu nhiên 3 sản phẩm. Sau đó từ 5 sản phẩm này lấy ngẫu nhiên 2 sản phẩm. Tính xác suất để trong 2 sản phẩm lấy ra sau cùng có ít nhất 1 chính phẩm.'),
      steps: [P(String.raw`Dùng phần bù: $P(\text{ít nhất 1 chính})=1-P(\text{cả hai phế})$. Hệ đầy đủ: $j$ = số phế phẩm trong 5 sản phẩm (cần $j\ge2$ mới có thể rút 2 phế).`),
        P(String.raw`Số phế trong 2 sản phẩm lô I: $0,1,2$ với xác suất $\dfrac{21}{45},\dfrac{21}{45},\dfrac3{45}$. Số phế trong 3 sản phẩm lô II: $0,1,2$ với xác suất $\dfrac{56}{120},\dfrac{56}{120},\dfrac8{120}$.`),
        P(String.raw`$P(j=2)=\dfrac{1512}{5400}$, $P(j=3)=\dfrac{336}{5400}$, $P(j=4)=\dfrac{24}{5400}$. Xác suất rút cả hai phế khi có $j$ phế trong 5: $\dfrac{\binom j2}{\binom52}=\dfrac1{10},\dfrac3{10},\dfrac6{10}$.`),
        P(String.raw`$P(\text{cả hai phế})=\dfrac{1512+3\cdot336+6\cdot24}{54\,000}=\dfrac{2664}{54\,000}\approx0{,}04933$ ⇒ đáp số $\approx0{,}9507$.`)] }, num(0.9507, 0.0005))),

    ex(Object.assign({ id: '1.54', source: { ref: 'Bài tập 1.54' }, difficulty: 3,
      prompt: P('Có ba kiện hàng (mỗi kiện 20 sản phẩm) với số sản phẩm tốt tương ứng 18, 16, 12. Lấy ngẫu nhiên một kiện hàng, rồi từ đó lấy ngẫu nhiên một sản phẩm thì được sản phẩm tốt. Trả sản phẩm này lại kiện hàng vừa lấy, sau đó lại lấy ngẫu nhiên một sản phẩm thì được sản phẩm tốt. Tính xác suất để các sản phẩm tốt đó được lấy từ kiện hàng thứ nhất.'),
      steps: [P(String.raw`Quan sát $K$: "hai lần lấy đều tốt" (có hoàn lại ⇒ độc lập trong cùng kiện). $P(K\mid\text{kiện }i)=g_i^2$ với $g_i=\dfrac{18}{20},\dfrac{16}{20},\dfrac{12}{20}$.`),
        P(String.raw`Tiên nghiệm $\frac13$ cân nhau nên triệt tiêu: $P(\text{kiện 1}\mid K)=\dfrac{0{,}81}{0{,}81+0{,}64+0{,}36}=\dfrac{0{,}81}{1{,}81}\approx0{,}4475$.`)],
      pitfalls: [P('Chỉ dùng thông tin lần lấy đầu ($\\frac{0{,}9}{0{,}9+0{,}8+0{,}6}=0{,}39$): đề cho cả <em>hai</em> lần lấy tốt.')] }, num(0.4475, 0.0005))),

    ex({ id: '1.55', source: { ref: 'Bài tập 1.55 (= slide Bài 26)' }, difficulty: 2,
      prompt: P('Tỉ lệ người nghiện thuốc lá ở một vùng là 30%. Tỉ lệ người bị viêm họng trong số người nghiện là 60%, trong số người không nghiện là 40%. (a) Lấy ngẫu nhiên một người thấy người ấy bị viêm họng: tính xác suất người đó nghiện thuốc lá. (b) Nếu người đó không bị viêm họng, tính xác suất người đó nghiện thuốc lá.'),
      answer: { final: P(String.raw`(a) $P(V)=0{,}3\cdot0{,}6+0{,}7\cdot0{,}4=0{,}46$; $P(N\mid V)=\dfrac{0{,}18}{0{,}46}\approx0{,}3913$. (b) $P(\overline V)=0{,}3\cdot0{,}4+0{,}7\cdot0{,}6=0{,}54$; $P(N\mid\overline V)=\dfrac{0{,}12}{0{,}54}\approx0{,}2222$.`), checks: ck([['a', 0.3913], ['b', 0.2222]]) },
      steps: [P(String.raw`Hệ $\{N,\overline N\}$ với $P(N)=0{,}3$. Cho $P(V\mid N)=0{,}6$, $P(V\mid\overline N)=0{,}4$ ⇒ $P(\overline V\mid N)=0{,}4$, $P(\overline V\mid\overline N)=0{,}6$.`)],
      pitfalls: [P('Cho rằng $P(N\\mid V)=0{,}6$ (lấy lại số đề cho): đó là $P(V\\mid N)$. Đảo điều kiện.')] }),

    ex(Object.assign({ id: '1.56', source: { ref: 'Bài tập 1.56' }, difficulty: 2,
      prompt: P('Một công nhân đi làm ở thành phố, khi về nhà có 2 cách: đi theo đường ngầm (1/3 các trường hợp) hoặc đi qua cầu (còn lại). Nếu đi đường ngầm: 75% trường hợp về đến nhà trước 6 giờ tối; đi qua cầu: 70%. Tìm xác suất công nhân đó đã đi qua cầu, biết rằng ông ta về đến nhà sau 6 giờ tối.'),
      steps: [P(String.raw`$P(\text{muộn}\mid\text{ngầm})=0{,}25$, $P(\text{muộn}\mid\text{cầu})=0{,}30$. $P(\text{muộn})=\dfrac13\cdot0{,}25+\dfrac23\cdot0{,}30=\dfrac{0{,}25+0{,}60}{3}=0{,}2833$.`),
        P(String.raw`$P(\text{cầu}\mid\text{muộn})=\dfrac{\frac23\cdot0{,}3}{0{,}2833}=\dfrac{0{,}2}{0{,}28333}\approx0{,}7059$.`)],
      pitfalls: [P('Dùng $0{,}7$ (về <em>trước</em> 6 giờ) thay vì $0{,}3$ (về <em>sau</em>).')] }, num(0.7059, 0.0005))),

    ex(Object.assign({ id: '1.57', tag: 'total-prob', source: { ref: 'Bài tập 1.57' }, difficulty: 3,
      prompt: P('Hãng hàng không biết 5% số khách đặt trước vé sẽ hoãn không đi chuyến bay đó. Hãng bán 52 ghế cho chuyến bay mà máy bay chỉ chở được 50 khách. Tìm xác suất để tất cả các khách đã đặt chỗ trước và không hoãn chuyến bay đều có ghế, biết xác suất bán được 51 vé hoặc 52 vé là như nhau và bằng 10%.'),
      steps: [P(String.raw`Hệ đầy đủ theo số vé bán được: $B_{\le50}$ ($0{,}8$), $B_{51}$ ($0{,}1$), $B_{52}$ ($0{,}1$). Mỗi khách có mặt với xác suất $0{,}95$ độc lập.`),
        P(String.raw`Mọi khách có ghế khi số khách có mặt $\le50$. $P(\cdot\mid B_{\le50})=1$. $P(\cdot\mid B_{51})=1-0{,}95^{51}\approx0{,}9269$. $P(\cdot\mid B_{52})=1-0{,}95^{52}-52(0{,}05)(0{,}95)^{51}\approx0{,}7405$.`),
        P(String.raw`$P=0{,}8+0{,}1\cdot0{,}9269+0{,}1\cdot0{,}7405\approx0{,}9667$.`)],
      pitfalls: [P('Với 52 vé, "đủ ghế" nghĩa là có <em>không quá 50</em> người có mặt (cả hai trường hợp 51 và 52 người có mặt đều thiếu ghế).')] }, num(0.9667, 0.0005))),

    ex({ id: '1.58', source: { ref: 'Bài tập 1.58 (= slide Bài 27)' }, difficulty: 2,
      prompt: P('Một trạm chỉ phát hai loại tín hiệu A và B với xác suất tương ứng $0{,}84$ và $0{,}16$. Do nhiễu, $\\frac16$ tín hiệu A bị méo và thu như tín hiệu B; $\\frac18$ tín hiệu B bị méo thành tín hiệu A. (a) Tìm xác suất thu được tín hiệu A. (b) Giả sử thu được tín hiệu A, tìm xác suất để thu đúng tín hiệu lúc phát.'),
      answer: { final: P(String.raw`(a) $0{,}84\cdot\dfrac56+0{,}16\cdot\dfrac18=0{,}70+0{,}02=0{,}72$. (b) $\dfrac{0{,}70}{0{,}72}\approx0{,}9722$.`), checks: ck([['a', 0.72], ['b', 0.9722]]) },
      steps: [P(String.raw`Hệ $\{\text{phát A},\text{phát B}\}$. $P(\text{thu A}\mid\text{phát A})=1-\frac16=\frac56$; $P(\text{thu A}\mid\text{phát B})=\frac18$. "Thu đúng" khi thu A ⇒ phát A.`)] }),

    ex(Object.assign({ id: '1.59', source: { ref: 'Bài tập 1.59 (= slide Bài 29)' }, difficulty: 3,
      prompt: P('Một người có ba chỗ ưa thích như nhau để câu cá. Xác suất câu được cá ở mỗi chỗ lần lượt là $0{,}6;\\ 0{,}7;\\ 0{,}8$. Biết rằng đến một chỗ người đó thả câu 3 lần và chỉ câu được một con cá. Tính xác suất để cá câu được ở chỗ thứ nhất.'),
      steps: [P(String.raw`$K$: "3 lần thả, đúng 1 con". Chỗ $i$: $P(K\mid i)=3p_i(1-p_i)^2$. Chỗ 1: $3\cdot0{,}6\cdot0{,}16=0{,}288$; chỗ 2: $3\cdot0{,}7\cdot0{,}09=0{,}189$; chỗ 3: $3\cdot0{,}8\cdot0{,}04=0{,}096$.`),
        P(String.raw`Tiên nghiệm đều $\frac13$ ⇒ $P(1\mid K)=\dfrac{0{,}288}{0{,}288+0{,}189+0{,}096}=\dfrac{0{,}288}{0{,}573}\approx0{,}5026$.`)],
      pitfalls: [P('Chỉ dùng $p_1/(p_1+p_2+p_3)$: sai, vì quan sát là "đúng 1 trong 3 lần", không phải "1 lần thả".')] }, num(0.5026, 0.0005))),

    ex(Object.assign({ id: '1.60', tag: 'total-prob', source: { ref: 'Bài tập 1.60' }, difficulty: 2,
      prompt: P('Học kỳ I sinh viên phải thi 4 học phần. Xác suất thi đạt một học phần trong mỗi lần thi đều là $0{,}8$. Nếu thi không đạt học phần nào phải thi lại học phần đó. Tính xác suất để một sinh viên thi đạt cả 4 học phần trong đó không có học phần nào thi quá 2 lần.'),
      steps: [P(String.raw`Một học phần đạt trong tối đa 2 lần thi: $0{,}8+0{,}2\cdot0{,}8=0{,}96$ ($=1-0{,}2^2$: không trượt cả hai lần).`),
        P(String.raw`4 học phần độc lập: $0{,}96^4\approx0{,}8493$.`)],
      pitfalls: [P('Dùng Bernoulli $B(4;0{,}8)$ cho "đạt cả 4": bỏ qua lần thi lại.')] }, num(0.8493, 0.0005))),

    ex({ id: 'k1.25', source: { ref: 'Slide 1.4, Bài 25' }, difficulty: 1, kind: 'choice', tag: 'add-mult',
      prompt: P('$A,B,C,D$ là bốn sự kiện tạo thành một hệ đầy đủ. Giả sử $P(A+B)=0{,}5$; $P(B+C+D)=0{,}8$. Giá trị $P(B)$ bằng:'),
      choices: ['A. 0,3', 'B. 0,2', 'C. 0,4', 'D. 0,5'],
      answer: { choice: 'A. 0,3' },
      steps: [P(String.raw`Hệ đầy đủ ⇒ xung khắc đôi một, tổng bằng 1. $B+C+D=\overline A$ ⇒ $P(A)=1-0{,}8=0{,}2$.`),
        P(String.raw`$P(A+B)=P(A)+P(B)$ ⇒ $P(B)=0{,}5-0{,}2=0{,}3$.`)] }),

    ex({ id: 'k1.28', source: { ref: 'Slide 1.4, Bài 28' }, difficulty: 2,
      prompt: P('Có ba hộp sản phẩm, mỗi hộp 10 sản phẩm; số sản phẩm loại I trong ba hộp là 5, 6 và 9. Lấy ngẫu nhiên từ mỗi hộp ra một sản phẩm để trưng bày. Khách hàng lấy ngẫu nhiên một trong ba sản phẩm trưng bày để mua. (a) Tính xác suất khách lấy được sản phẩm loại I. (b) Biết khách lấy được sản phẩm loại I, tính xác suất sản phẩm đó của hộp thứ nhất.'),
      answer: { final: P(String.raw`(a) $\dfrac13(0{,}5+0{,}6+0{,}9)=\dfrac23\approx0{,}6667$. (b) $\dfrac{0{,}5/3}{2/3}=0{,}25$.`), checks: ck([['a', 0.6667], ['b', 0.25]]) },
      steps: [P(String.raw`Hệ $B_i$: "khách chọn sản phẩm của hộp $i$", $P(B_i)=\frac13$; $P(\text{loại I}\mid B_i)=0{,}5;\ 0{,}6;\ 0{,}9$ (sản phẩm trưng bày của hộp $i$ là một mẫu ngẫu nhiên của hộp).`)] }),

    ex(Object.assign({ id: 'k1.30', source: { ref: 'Slide 1.4, Bài 30' }, difficulty: 3,
      prompt: P('Ba người thợ cùng may một loại áo với xác suất may được sản phẩm chất lượng cao tương ứng là $0{,}9;\\ 0{,}9;\\ 0{,}8$. Biết một người khi may 8 áo thì có 6 sản phẩm chất lượng cao. Tìm xác suất để người đó may 8 áo nữa thì có 6 áo chất lượng cao.'),
      steps: [P(String.raw`Người thợ chưa biết là ai (tiên nghiệm $\frac13$). Quan sát $K$: "6 trong 8 áo cao". $P(K\mid i)=\binom86p_i^6(1-p_i)^2$.`),
        P(String.raw`Hậu nghiệm (hệ số $\binom86$ triệt tiêu): $w_i\propto p_i^6(1-p_i)^2$. $w_1=w_2=\dfrac{0{,}9^6\cdot0{,}1^2}{\dots}\approx0{,}2517$; $w_3\approx0{,}4966$.`),
        P(String.raw`Lô 8 áo sau: $P(K'\mid K)=\sum_iw_i\,\binom86p_i^6q_i^2=0{,}2517\cdot0{,}1488\cdot2+0{,}4966\cdot0{,}2936\approx0{,}2207$.`)],
      pitfalls: [P('Dùng xác suất đầu $\\frac13(\\ldots)$ cho lần sau mà không cập nhật tiên nghiệm theo quan sát lô đầu — đó là điểm chính của bài (Bayes rồi xác suất đầy đủ).')] }, num(0.2207, 0.0005))),
  ]);
})();
