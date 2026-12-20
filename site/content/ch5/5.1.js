/* Bài 5.1 — Giả thuyết thống kê và quy tắc kiểm định (slide 5.1, 27 trang).
   Máy tính: Casio fx-580VN X (người học xác nhận 2026-12-18).
   Ký hiệu theo slide: z_α là giá trị tới hạn phía phải, P(Z > z_α) = α (z_0,025 = 1,96; z_0,05 = 1,645).
   Đề thi dùng MIỀN BÁC BỎ; p-value không có trong slide. */
XSTK.registry.addLesson({
  id: '5.1', chapter: 5,
  title: 'Giả thuyết thống kê và quy tắc kiểm định',
  summary: String.raw`
<p>Kiểm định giả thuyết trả lời câu hỏi: <strong>số liệu mẫu có đủ mạnh để bác bỏ một khẳng định về tổng thể không?</strong>
Cách làm là phản chứng: giả sử khẳng định đó đúng ($H_0$), rồi xem số liệu quan sát có "quá lạ" so với điều đó không.</p>
<h3>1. Hai giả thuyết</h3>
<ul>
<li><strong>$H_0$ (giả thuyết không)</strong>: luôn có dấu <strong>=</strong>, ví dụ $\mu=\mu_0$.</li>
<li><strong>$H_1$ (đối thuyết)</strong>: điều ta nghi ngờ hoặc muốn chứng minh. Chọn theo <em>từ khóa của đề</em>:</li>
</ul>
<div class="table-wrap"><table>
<thead><tr><th>Đề hỏi kiểu</th><th>$H_1$</th><th>Loại</th></tr></thead>
<tbody>
<tr><td>"có <em>thay đổi</em> không", "có <em>khác</em> không", "có đúng như công bố không", "có như nhau không"</td><td>$\theta\ne\theta_0$</td><td>hai phía</td></tr>
<tr><td>"có <em>tăng</em> không", "<em>cao hơn</em>", "<em>nhiều hơn</em>", "tốt hơn" (khi số lớn là tốt)</td><td>$\theta>\theta_0$</td><td>một phía phải</td></tr>
<tr><td>"có <em>giảm</em> không", "<em>thấp hơn</em>", "<em>ít hơn</em>", "giảm bớt"</td><td>$\theta<\theta_0$</td><td>một phía trái</td></tr>
</tbody></table></div>
<h3>2. Mức ý nghĩa và miền bác bỏ</h3>
<p>$\alpha$ là xác suất ta <em>bác bỏ nhầm</em> $H_0$ khi $H_0$ đúng (thường $\alpha\le 0{,}05$; đề sẽ cho). Từ phân phối của tiêu chuẩn kiểm định $U$ khi $H_0$ đúng, ta xây <strong>miền bác bỏ</strong> $W_\alpha$ với $P(U\in W_\alpha\mid H_0)=\alpha$.
Tính giá trị quan sát $u$ từ mẫu: nếu $u\in W_\alpha$ thì <strong>bác bỏ $H_0$</strong>, ngược lại <strong>chưa có cơ sở bác bỏ $H_0$</strong>.</p>
<h3>3. Hai loại sai lầm</h3>
<div class="table-wrap"><table>
<thead><tr><th>Quyết định \ Thực tế</th><th>$H_0$ đúng</th><th>$H_0$ sai</th></tr></thead>
<tbody>
<tr><td>Bác bỏ $H_0$</td><td><strong>Sai lầm loại I</strong>, xác suất $\alpha$</td><td>Đúng, xác suất $1-\beta$ (hiệu lực)</td></tr>
<tr><td>Không bác bỏ $H_0$</td><td>Đúng, xác suất $1-\alpha$</td><td><strong>Sai lầm loại II</strong>, xác suất $\beta$</td></tr>
</tbody></table></div>
<ul>
<li>Với $n$ cố định, <strong>giảm $\alpha$ thì $\beta$ tăng</strong> và ngược lại. Muốn giảm cả hai phải tăng cỡ mẫu.</li>
<li>Kết luận "không bác bỏ $H_0$" là quyết định <em>dè dặt</em>: chỉ nói <em>chưa đủ chứng cứ</em>, không khẳng định $H_0$ đúng.</li>
<li>Kết luận "bác bỏ $H_0$" đáng tin hơn vì xác suất sai chỉ là $\alpha$ nhỏ.</li>
</ul>
<h3>4. Năm bước làm bài (dùng cho mọi dạng ở bài 5.2, 5.3)</h3>
<ol>
<li>Xác định cặp $\{H_0;H_1\}$ từ từ khóa của đề.</li>
<li>Chọn tiêu chuẩn kiểm định và phân phối của nó khi $H_0$ đúng.</li>
<li>Với $\alpha$ cho trước, xây miền bác bỏ $W_\alpha$ theo $H_1$.</li>
<li>Tính giá trị quan sát từ số liệu mẫu.</li>
<li>Kết luận <em>bằng lời theo ngữ cảnh bài toán</em> (bác bỏ / chưa có cơ sở bác bỏ $H_0$).</li>
</ol>`,
  formulas: [
    { name: 'Ba cặp giả thuyết', tex: String.raw`H_0:\theta=\theta_0\quad\text{với}\quad H_1:\ \theta\ne\theta_0\ \ |\ \ \theta>\theta_0\ \ |\ \ \theta<\theta_0`,
      when: 'Chọn $H_1$ theo từ khóa của đề: thay đổi/khác → ≠; tăng/cao hơn → &gt;; giảm/thấp hơn → &lt;.' },
    { name: 'Mức ý nghĩa (sai lầm loại I)', tex: String.raw`\alpha=P(U\in W_\alpha\mid H_0)`,
      when: 'Xác suất bác bỏ nhầm $H_0$. Đề cho sẵn (5%, 1%).' },
    { name: 'Sai lầm loại II và hiệu lực', tex: String.raw`\beta=P(U\notin W_\alpha\mid H_1),\qquad \text{hiệu lực}=1-\beta`,
      when: 'Tính $\\beta$ cần đối thuyết cụ thể (ví dụ $H_1:\\mu=5$).' },
    { name: 'Miền bác bỏ, tiêu chuẩn chuẩn tắc', tex: String.raw`\begin{array}{ll}H_1:\theta\ne\theta_0 & W_\alpha=(-\infty;-z_{\alpha/2})\cup(z_{\alpha/2};+\infty)\\ H_1:\theta>\theta_0 & W_\alpha=(z_\alpha;+\infty)\\ H_1:\theta<\theta_0 & W_\alpha=(-\infty;-z_\alpha)\end{array}`,
      when: 'Dạng z (bài 5.2, 5.3). $z_\\alpha$ thỏa $P(Z>z_\\alpha)=\\alpha$; với tiêu chuẩn t thay $z$ bằng $t_{\\alpha;n-1}$.' },
  ],
  examples: [
    { title: 'Bài mẫu từ đầu đến cuối (slide, Ví dụ 6): trọng lượng sản phẩm tăng?',
      problem: String.raw`<p>Máy hoạt động bình thường thì trọng lượng sản phẩm $X\sim N(\mu;\sigma^2)$ với $\mu=100$ g, $\sigma=2$ g. Sau một thời gian người ta nghi ngờ trọng lượng có xu hướng <em>tăng</em>; cân thử $n=100$ sản phẩm được $\bar x=100{,}4$ g. Với $\alpha=5\%$ hãy kết luận.</p>`,
      solution: String.raw`<ol>
<li><strong>Giả thuyết.</strong> "Có xu hướng tăng" → $H_0:\mu=100;\ H_1:\mu>100$ (một phía phải).</li>
<li><strong>Tiêu chuẩn.</strong> $\sigma$ đã biết nên $Z_0=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0;1)$ khi $H_0$ đúng.</li>
<li><strong>Miền bác bỏ.</strong> $z_{0{,}05}=1{,}645$, $W_\alpha=(1{,}645;+\infty)$.</li>
<li><strong>Giá trị quan sát.</strong> $z_0=\dfrac{100{,}4-100}{2/\sqrt{100}}=2$.</li>
<li><strong>Kết luận.</strong> $z_0=2\in W_\alpha$ nên bác bỏ $H_0$: với mức ý nghĩa 5%, điều nghi ngờ là có cơ sở, trọng lượng sản phẩm đã tăng.</li></ol>`,
    },
  ],
});

XSTK.registry.addExercises([
  { id: 'k5.1', lesson: '5.1', chapter: 5, source: { ref: 'Khái niệm, slide 5.1 (Bài 1)' }, tag: 'ht-concept', difficulty: 1,
    kind: 'choice',
    prompt: '<p>Sai lầm loại I trong bài toán kiểm định giả thuyết là:</p>',
    choices: ['Bác bỏ $H_0$ trong khi thực tế $H_0$ đúng', 'Chấp nhận $H_0$ trong khi thực tế $H_0$ sai',
      'Bác bỏ $H_1$ trong khi thực tế $H_1$ đúng', 'Chấp nhận $H_0$ trong khi thực tế $H_0$ đúng'],
    answer: { choice: 'Bác bỏ $H_0$ trong khi thực tế $H_0$ đúng' },
    steps: ['<p>Sai lầm loại I: <em>bác bỏ nhầm</em> $H_0$ khi $H_0$ đúng; xác suất bằng $\\alpha$.</p>',
      '<p>Sai lầm loại II là chiều ngược lại: <em>không bác bỏ</em> $H_0$ khi $H_0$ sai; xác suất bằng $\\beta$.</p>'],
    pitfalls: ['<p>Slide 5.1, Bài 1 có cả A (loại I) và D (loại II) đều đúng; đề thi chỉ hỏi một loại nên đọc kỹ từ "loại I" hay "loại II".</p>'],
    verified: true },
  { id: 'k5.2', lesson: '5.1', chapter: 5, source: { ref: 'Khái niệm, slide 5.1 (Bài 2)' }, tag: 'ht-concept', difficulty: 2,
    kind: 'choice',
    prompt: String.raw`<p>$X\sim N(\mu;\sigma^2)$ với $\sigma$ đã biết. Kiểm định $H_0:\mu=3$ với $H_1:\mu=5$ ở mức $\alpha=0{,}01$ (cỡ mẫu cố định). Kết luận nào đúng?</p>`,
    choices: ['Khi xác suất sai lầm loại I giảm thì xác suất sai lầm loại II tăng',
      'Khi xác suất sai lầm loại I tăng thì xác suất sai lầm loại II tăng',
      'Khi xác suất sai lầm loại I giảm thì xác suất sai lầm loại II không đổi',
      'Khi xác suất sai lầm loại I giảm thì xác suất sai lầm loại II giảm'],
    answer: { choice: 'Khi xác suất sai lầm loại I giảm thì xác suất sai lầm loại II tăng' },
    steps: [String.raw`<p>Giảm $\alpha$ thì miền bác bỏ $W_\alpha$ thu hẹp lại, nên khó bác bỏ $H_0$ hơn, kể cả khi $H_1$ đúng.</p>`,
      String.raw`<p>Do đó $\beta=P(U\notin W_\alpha\mid H_1)$ tăng. Với cỡ mẫu $n$ cố định, $\alpha$ và $\beta$ <strong>đổi chiều nhau</strong>; muốn giảm cả hai phải tăng $n$.</p>`],
    verified: true },
  { id: 'k5.3', lesson: '5.1', chapter: 5, source: { ref: 'Khái niệm, slide 5.1 (kết luận dè dặt)' }, tag: 'ht-concept', difficulty: 1,
    kind: 'choice',
    prompt: '<p>Một bài kiểm định kết thúc với kết luận "chưa có cơ sở bác bỏ $H_0$". Điều này có nghĩa là:</p>',
    choices: ['$H_0$ chắc chắn đúng', 'Số liệu hiện có chưa đủ chứng cứ để bác bỏ $H_0$; vẫn có thể mắc sai lầm loại II',
      '$H_1$ chắc chắn sai', 'Xác suất mắc sai lầm loại I bằng 0'],
    answer: { choice: 'Số liệu hiện có chưa đủ chứng cứ để bác bỏ $H_0$; vẫn có thể mắc sai lầm loại II' },
    steps: ['<p>Không bác bỏ $H_0$ là quyết định <em>dè dặt</em>: ta không biết $\\beta$ và nó có thể khá lớn.</p>',
      '<p>Vì vậy cách nói đúng là "chưa đủ cơ sở để bác bỏ", không phải "$H_0$ đúng".</p>'],
    verified: true },
  { id: 'k5.4', lesson: '5.1', chapter: 5, source: { ref: 'Khái niệm, đặt $H_1$ từ đề' }, tag: 'ht-concept', difficulty: 1,
    kind: 'choice',
    prompt: String.raw`<p>Trọng lượng sản phẩm bình thường là 100 g. Người ta nghi ngờ trọng lượng có xu hướng <em>tăng lên</em>. Cặp giả thuyết cần kiểm định là:</p>`,
    choices: ['$H_0:\\mu=100;\\ H_1:\\mu>100$', '$H_0:\\mu>100;\\ H_1:\\mu=100$',
      '$H_0:\\mu=100;\\ H_1:\\mu\\ne100$', '$H_0:\\mu=100;\\ H_1:\\mu<100$'],
    answer: { choice: '$H_0:\\mu=100;\\ H_1:\\mu>100$' },
    steps: ['<p>$H_0$ luôn có dấu "=" và nêu giá trị đang được công nhận (100 g).</p>',
      '<p>"Có xu hướng <em>tăng</em>" là điều nghi ngờ nên đặt vào $H_1:\\mu>100$ (một phía phải).</p>'],
    pitfalls: ['<p>Đặt điều nghi ngờ vào $H_0$ là sai: $H_0$ là phía bị "thử bác bỏ".</p>'],
    verified: true },
  { id: 'k5.5', lesson: '5.1', chapter: 5, source: { ref: 'Khái niệm, mức ý nghĩa' }, tag: 'ht-concept', difficulty: 1,
    kind: 'choice',
    prompt: '<p>Mức ý nghĩa $\\alpha$ của một kiểm định chính là:</p>',
    choices: ['Xác suất mắc sai lầm loại I', 'Xác suất mắc sai lầm loại II', 'Hiệu lực của kiểm định $1-\\beta$',
      'Xác suất $H_0$ đúng'],
    answer: { choice: 'Xác suất mắc sai lầm loại I' },
    steps: ['<p>$\\alpha=P(U\\in W_\\alpha\\mid H_0)$: xác suất bác bỏ $H_0$ trong khi $H_0$ đúng, tức xác suất sai lầm loại I.</p>'],
    verified: true },
]);
