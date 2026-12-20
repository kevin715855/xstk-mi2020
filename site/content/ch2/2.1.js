/* Bài 2.1 — Biến ngẫu nhiên (slide 2.1; bài tập 2025: 2.1, 2.2; slide Bài 3 → k2.3).
   2.1 và 2.2 là câu khái niệm, chưa có phép tính để kiểm chứng bằng số (verified:false). */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 2, lesson: '2.1', tag: 'rv-concept', kind: 'open', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '2.1', chapter: 2, title: 'Biến ngẫu nhiên',
    summary: String.raw`
<p>Một <strong>biến ngẫu nhiên</strong> (BNN) $X$ là hàm gán mỗi kết cục $\omega\in S$ của phép thử một số thực $X(\omega)$. Ký hiệu $S_X$ là <strong>miền giá trị</strong> của $X$. Các sự kiện $(X=x_i)$ lập thành một hệ đầy đủ.</p>
<ul>
<li><strong>Rời rạc</strong>: $S_X$ hữu hạn hoặc vô hạn <em>đếm được</em> ($\{0,1,2,\dots\}$): số khách, số lần tung, số sản phẩm lỗi, số lần thử đến khi thành công. Mô tả bằng <strong>bảng phân phối</strong> / hàm xác suất.</li>
<li><strong>Liên tục</strong>: $S_X$ là khoảng/nửa đường thẳng: thời gian, khối lượng, khoảng cách, nhiệt độ. Mô tả bằng <strong>hàm mật độ</strong> (và $P(X=a)=0$).</li>
<li><strong>Hàm của BNN</strong>: $Y=g(X)$ (tiền thu được, chi phí, bình phương…). Nếu $X$ rời rạc thì $Y$ rời rạc: bảng của $Y$ lấy từ bảng của $X$ (gộp các giá trị $x$ cho cùng một $y$).</li>
</ul>
<h3>Cách đặt biến cho một bài toán</h3>
<ol>
<li>Xác định "đại lượng cần theo dõi" bằng một câu (số lần…, số sản phẩm…, thời gian…).</li>
<li>Viết miền giá trị $S_X$ (giá trị nhỏ nhất, lớn nhất; có thể vô hạn không?). "Trọng lượng tối đa 500 g" ⇒ $(0;500]$, không phải $\{1,2,\dots,500\}$.</li>
<li>Rời rạc hay liên tục? Đếm → rời rạc; đo → liên tục.</li>
</ol>`,
    formulas: [
      { name: 'Hệ đầy đủ các giá trị', tex: String.raw`\sum_i P(X=x_i)=1`, when: 'Mọi bảng phân phối rời rạc; dùng để tìm tham số chưa biết.' },
      { name: 'Hàm của biến ngẫu nhiên rời rạc', tex: String.raw`P(Y=y)=\sum_{x:\,g(x)=y}P(X=x)`, when: 'Cho bảng của $X$, lập bảng của $Y=g(X)$ (gộp các $x$ cho cùng $y$).' },
    ],
    examples: [
      { title: 'Ví dụ 1–3 (slide): ba loại biến',
        problem: String.raw`<p>Phân loại: (1) $X$ = số mặt ngửa khi tung 2 lần; (2) $Y$ = số lần tung đến khi ra mặt ngửa; (3) $Z$ = khoảng cách từ tâm bia đến điểm trúng đạn.</p>`,
        solution: String.raw`<p>(1) $S_X=\{0,1,2\}$ rời rạc hữu hạn. (2) $S_Y=\{1,2,3,\dots\}$ rời rạc vô hạn đếm được. (3) $S_Z=[0;20]$ cm liên tục.</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '2.1', source: { ref: 'Bài tập 2.1 (= slide Bài 1)' }, difficulty: 1, kind: 'choice', verified: false,
      prompt: P('Ký hiệu $X$ là số khách hàng đến một siêu thị trong một ngày. Khẳng định nào ĐÚNG?'),
      choices: ['A. X là một hằng số.', 'B. X là một biến ngẫu nhiên rời rạc nhận hữu hạn giá trị.', 'C. X là một biến ngẫu nhiên rời rạc có thể nhận vô hạn giá trị.', 'D. X là một biến ngẫu nhiên liên tục.'],
      answer: { choice: 'C. X là một biến ngẫu nhiên rời rạc có thể nhận vô hạn giá trị.' },
      steps: [P('Số khách là một số đếm được ($0,1,2,\\dots$) ⇒ rời rạc. Không thể chặn trên một con số cụ thể (về nguyên tắc có thể đến tùy ý nhiều) ⇒ $S_X=\\{0,1,2,\\dots\\}$ vô hạn đếm được. Không phải hằng số (A), cũng không phải liên tục (D).')],
      pitfalls: [P('Chọn B vì "thực tế siêu thị chứa hữu hạn người": trong mô hình xác suất không đặt cận trên cho đến khi đề nói rõ.')] }),

    ex({ id: '2.2', source: { ref: 'Bài tập 2.2 (= slide Bài 2)' }, difficulty: 1, kind: 'choice', verified: false,
      prompt: P('Ký hiệu $Y$ (gam) là trọng lượng của một loại sản phẩm đúc có trọng lượng tối đa là 500 gam. Miền giá trị của $Y$ là:'),
      choices: ['A. S_Y = {1; 2; …; 10}.', 'B. S_Y = (0; 500].', 'C. S_Y = (−∞; +∞).', 'D. S_Y = {0; 1; …; 500}.'],
      answer: { choice: 'B. S_Y = (0; 500].' },
      steps: [P('Trọng lượng đo được là số thực dương, không vượt quá 500 ⇒ $S_Y=(0;500]$, liên tục. D chỉ đúng nếu trọng lượng chỉ nhận các số nguyên gam.')] }),

    ex({ id: 'k2.3', source: { ref: 'Slide 2.1, Bài 3' }, difficulty: 2,
      prompt: P('$Z$ là tổng số chấm khi gieo đồng thời ba con xúc xắc. (a) Tìm miền giá trị của $Z$. (b) Tính xác suất của các sự kiện $(Z=25)$, $(Z=3)$, $(Z=5)$.'),
      answer: { final: P(String.raw`(a) $S_Z=\{3,4,\dots,18\}$. (b) $P(Z=25)=0$ (không thể có); $P(Z=3)=\dfrac1{216}\approx0{,}00463$; $P(Z=5)=\dfrac{6}{216}=\dfrac1{36}\approx0{,}02778$.`),
        checks: ck([['lo', 3, 0], ['hi', 18, 0], ['p25', 0, 0], ['p3', 0.00463, 0.00001], ['p5', 0.02778, 0.00001]]) },
      steps: [P(String.raw`Tổng nhỏ nhất $1+1+1=3$, lớn nhất $6+6+6=18$. $25>18$ nên $P(Z=25)=0$.`),
        P(String.raw`$Z=3$: chỉ bộ $(1,1,1)$ ⇒ $\frac1{216}$. $Z=5$: các bộ $(1,1,3)$ (3 hoán vị) và $(1,2,2)$ (3 hoán vị) ⇒ $6$ kết cục ⇒ $\frac6{216}$.`)] }),
  ]);
})();
