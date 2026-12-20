/* Bài 4.3 — Khoảng tin cậy (slide 4.3).
   Bài tập 2025: 4.2–4.28, 4.30, 5.30a, 5.30c (4.29 là câu hỏi mô tả, không có phép tính). 4.1 nằm ở bài 4.1.
   Số liệu kiểm chứng: verify/ch4.py → verify/results/ch4.json.
   Slide làm tròn bảng (z_0,005 = 2,58; z_0,01 = 2,33); web dùng giá trị chính xác (2,5758; 2,3263), nên cận có thể lệch chữ số thứ 2–3. */
(function () {
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const T = 0.0005;
  const ci = (lo, up, extra) => [{ key: 'lower', value: lo, tolerance: T }, { key: 'upper', value: up, tolerance: T }].concat(extra || []);
  const CASIO_RAW = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> MENU → Thống kê → 1 biến; nhập số liệu vào cột $x$; AC → OPTN → Tính toán 1 biến để đọc $\bar x$ và $s_x$ (chia $n-1$). Không dùng $\sigma_x$.</p>` };
  const CASIO_TABLE = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> bật cột tần số (SHIFT → SETUP → Thống kê → Tần số: Bật); nhập <strong>giá trị giữa khoảng</strong> vào $x$, tần số vào FREQ; đọc $\bar x$ và $s_x$ (chia $n-1$).</p>` };
  const ex = (o) => Object.assign({ chapter: 4, lesson: '4.3', kind: 'open', verified: true, pitfalls: [] }, o);
  const CH = ['Rộng hơn', 'Hẹp hơn', 'Bằng nhau'];
  const P = (s) => '<p>' + s + '</p>';

  XSTK.registry.addLesson({
    id: '4.3', chapter: 4, title: 'Khoảng tin cậy',
    note: 'Slide làm tròn bảng z (z₀,₀₀₅ = 2,58; z₀,₀₁ = 2,33; z₀,₀₅ = 1,645), còn web dùng giá trị chính xác nên đáp án có thể lệch ở chữ số thập phân thứ 2–3 so với lời giải trong lớp. Các số của Ví dụ 25, 27, 29, 32, 34, 35, 36 đã được tính lại và khớp. Bài 4.29 của sách là câu hỏi mô tả (phương pháp bắt đánh dấu), xem ghi chú ở bài 4.22.',
    summary: String.raw`
<p>Khoảng tin cậy trả lời: <strong>tham số nằm trong khoảng nào, với độ tin cậy $1-\alpha$?</strong> Mọi bài đều là: chọn công thức (3 câu hỏi) → tra giá trị tới hạn → tính cận.</p>
<h3>1. Chọn công thức cho kỳ vọng $\mu$</h3>
<div class="table-wrap"><table>
<thead><tr><th>Điều kiện</th><th>Công thức (hai phía)</th><th>Tra bảng</th></tr></thead>
<tbody>
<tr><td>$\sigma$ <strong>đã biết</strong></td><td>$\bar x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$</td><td>$z_{\alpha/2}$</td></tr>
<tr><td>$\sigma$ chưa biết, <strong>$n\ge30$</strong></td><td>$\bar x\pm z_{\alpha/2}\dfrac{s}{\sqrt n}$</td><td>$z_{\alpha/2}$</td></tr>
<tr><td>$\sigma$ chưa biết, <strong>$n<30$</strong>, tổng thể chuẩn</td><td>$\bar x\pm t_{\alpha/2;\,n-1}\dfrac{s}{\sqrt n}$</td><td>$t_{\alpha/2;\,n-1}$</td></tr>
</tbody></table></div>
<p>Đại lượng sau dấu $\pm$ là <strong>sai số (độ chính xác)</strong> $\varepsilon$; độ dài khoảng bằng $2\varepsilon$. Cùng một mẫu: <em>độ tin cậy tăng ⇒ khoảng rộng hơn</em>; $n$ tăng hoặc $s$ giảm ⇒ khoảng hẹp hơn.</p>
<h3>2. Tỷ lệ $p$ (mẫu lớn)</h3>
<p>$\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}n}$ với $\hat p=x/n$; điều kiện $n\hat p\ge5$ và $n(1-\hat p)\ge5$.</p>
<h3>3. Khoảng tin cậy một phía (đọc từ khóa của đề)</h3>
<ul>
<li>"<em>tối đa</em>", "cao nhất", "lớn nhất là bao nhiêu" ⇒ <strong>khoảng tin cậy trái</strong>, chỉ cần <em>cận trên</em>: $\bar x+z_\alpha\dfrac{s}{\sqrt n}$ (hoặc $t_{\alpha;n-1}$); với tỷ lệ: $\hat p+z_\alpha\sqrt{\hat p(1-\hat p)/n}$.</li>
<li>"<em>tối thiểu</em>", "thấp nhất" ⇒ <strong>khoảng tin cậy phải</strong>, chỉ cần <em>cận dưới</em>: $\bar x-z_\alpha\dfrac{s}{\sqrt n}$; tỷ lệ: $\hat p-z_\alpha\sqrt{\cdots}$.</li>
<li>Một phía dùng <strong>$z_\alpha$ (không phải $z_{\alpha/2}$)</strong>: với độ tin cậy 95% là $z_{0{,}05}=1{,}645$; 99% là $z_{0{,}01}=2{,}326$.</li>
</ul>
<h3>4. Cỡ mẫu</h3>
<ul>
<li>Trung bình, sai số tối đa $\varepsilon$: $n\ge\dfrac{z_{\alpha/2}^2\sigma^2}{\varepsilon^2}$ (chưa biết $\sigma$: thay bằng $s$ của mẫu sơ bộ $n\ge30$). Làm tròn <strong>lên</strong>.</li>
<li>Tỷ lệ: cách 1 (có $\hat p$ từ mẫu sơ bộ): $n\ge\dfrac{z_{\alpha/2}^2\hat p(1-\hat p)}{\varepsilon^2}$; cách 2 (không biết gì, trường hợp xấu nhất $p=0{,}5$): $n\ge\dfrac{z_{\alpha/2}^2}{4\varepsilon^2}$.</li>
<li>Muốn sai số <strong>giảm một nửa</strong> thì $n$ phải tăng <strong>4 lần</strong>.</li>
</ul>
<h3>5. Phương sai (giới thiệu)</h3>
<p>$\dfrac{(n-1)s^2}{\chi^2_{\alpha/2;n-1}}\le\sigma^2\le\dfrac{(n-1)s^2}{\chi^2_{1-\alpha/2;n-1}}$ (tổng thể chuẩn). Lấy căn hai cận được khoảng cho $\sigma$. Danh sách bài tập không có bài về phương sai.</p>`,
    formulas: [
      { name: 'Kỳ vọng, σ biết (hai phía)', tex: String.raw`\bar x-z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\le\mu\le\bar x+z_{\alpha/2}\dfrac{\sigma}{\sqrt n}`, when: 'Đề cho $\\sigma$ của tổng thể (mọi $n$).' },
      { name: 'Kỳ vọng, σ chưa biết, n ≥ 30', tex: String.raw`\bar x\pm z_{\alpha/2}\dfrac{s}{\sqrt n}`, when: 'Mẫu lớn: thay $\\sigma$ bằng $s$.' },
      { name: 'Kỳ vọng, σ chưa biết, n < 30', tex: String.raw`\bar x\pm t_{\alpha/2;n-1}\dfrac{s}{\sqrt n}`, when: 'Mẫu nhỏ, tổng thể chuẩn; df $=n-1$.' },
      { name: 'Tỷ lệ', tex: String.raw`\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}n},\quad \hat p=\dfrac xn`, when: 'Cần $n\\hat p\\ge5$ và $n(1-\\hat p)\\ge5$.' },
      { name: 'Khoảng một phía', tex: String.raw`\text{trái (tối đa): }\mu\le\bar x+z_\alpha\dfrac s{\sqrt n};\quad \text{phải (tối thiểu): }\mu\ge\bar x-z_\alpha\dfrac s{\sqrt n}`, when: 'Đề hỏi "tối đa/tối thiểu". Dùng $z_\\alpha$ (hoặc $t_{\\alpha;n-1}$ khi mẫu nhỏ).' },
      { name: 'Cỡ mẫu — trung bình', tex: String.raw`n\ge\dfrac{z_{\alpha/2}^2\,s^2}{\varepsilon^2}`, when: 'Cho trước sai số $\\varepsilon$ và độ tin cậy. Làm tròn lên.' },
      { name: 'Cỡ mẫu — tỷ lệ', tex: String.raw`n\ge\dfrac{z_{\alpha/2}^2\,\hat p(1-\hat p)}{\varepsilon^2}\quad\text{hoặc}\quad n\ge\dfrac{z_{\alpha/2}^2}{4\varepsilon^2}`, when: 'Có $\\hat p$ từ mẫu sơ bộ → công thức đầu (nhỏ hơn); không biết $p$ → công thức sau ($p=0{,}5$).' },
      { name: 'Khoảng cho phương sai (giới thiệu)', tex: String.raw`\dfrac{(n-1)s^2}{\chi^2_{\alpha/2;n-1}}\le\sigma^2\le\dfrac{(n-1)s^2}{\chi^2_{1-\alpha/2;n-1}}`, when: 'Tổng thể chuẩn; chỉ cần biết dạng công thức.' },
    ],
    examples: [
      { title: 'Ví dụ 25 (slide): σ biết, hai phía — trọng lượng sản phẩm',
        problem: String.raw`<p>Trọng lượng sản phẩm $X\sim N(\mu;6^2)$ gam. Cân 36 sản phẩm được $\bar x=166{,}22$ g. Tìm khoảng tin cậy đối xứng cho trọng lượng trung bình với độ tin cậy 95%.</p>`,
        solution: String.raw`<ol><li>$\sigma=6$ đã biết: $\bar x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$; $z_{0{,}025}=1{,}96$.</li>
<li>Sai số $\varepsilon=1{,}96\cdot\dfrac6{\sqrt{36}}=1{,}96$.</li>
<li>$166{,}22-1{,}96\le\mu\le166{,}22+1{,}96$, tức $164{,}26\le\mu\le168{,}18$ (gam).</li></ol>` },
      { title: 'Ví dụ 29 (slide): σ chưa biết, n = 100 lớn, số liệu bảng',
        problem: String.raw`<p>Cân 100 sản phẩm: 40–42 (7), 42–44 (13), 44–46 (25), 46–48 (35), 48–50 (15), 50–52 (5). Ước lượng trọng lượng trung bình bằng khoảng tin cậy đối xứng, độ tin cậy 95%.</p>`,
        solution: String.raw`<ol><li>Giá trị giữa khoảng 41; 43; 45; 47; 49; 51: $\bar x=46{,}06$, $s=2{,}48$ (bấm máy).</li>
<li>$n=100\ge30$: $\bar x\pm z_{0{,}025}\dfrac s{\sqrt n}=46{,}06\pm1{,}96\cdot\dfrac{2{,}48}{10}$.</li>
<li>$45{,}573\le\mu\le46{,}546$ (gam).</li></ol>` },
      { title: 'Ví dụ 32 (slide): khoảng một phía, n = 16 < 30 — bao gạo đóng thiếu?',
        problem: String.raw`<p>16 bao gạo: trung bình 49,75 kg, độ lệch chuẩn hiệu chỉnh 0,5 kg, trọng lượng chuẩn. Với độ tin cậy 95%, trọng lượng trung bình tối đa là bao nhiêu? Có thể khẳng định các bao bị đóng thiếu (chuẩn 50 kg) không?</p>`,
        solution: String.raw`<ol><li>"Tối đa" ⇒ khoảng tin cậy <em>trái</em>: $\mu\le\bar x+t_{\alpha;n-1}\dfrac s{\sqrt n}$; $n=16<30$ nên dùng $t_{0{,}05;15}=1{,}7531$.</li>
<li>$\mu\le49{,}75+1{,}7531\cdot\dfrac{0{,}5}4\approx49{,}969$ kg (slide làm tròn $t=1{,}75$ được 49,97).</li>
<li>Cận trên $49{,}97<50$ nên với độ tin cậy 95% trung bình các bao nhỏ hơn 50 kg: các bao bị đóng thiếu.</li></ol>` },
      { title: 'Ví dụ 34 (slide): khoảng tin cậy cho tỷ lệ',
        problem: String.raw`<p>Điều tra 100 hộ gia đình ở khu B thấy 60 hộ có nhu cầu mặt hàng A. Tìm khoảng tin cậy đối xứng cho tỷ lệ hộ có nhu cầu, độ tin cậy 95%.</p>`,
        solution: String.raw`<ol><li>$\hat p=0{,}6$; $n\hat p=60\ge5$, $n(1-\hat p)=40\ge5$.</li>
<li>$0{,}6\pm1{,}96\sqrt{\dfrac{0{,}6\cdot0{,}4}{100}}=0{,}6\pm0{,}096$.</li>
<li>$0{,}504\le p\le0{,}696$: tỷ lệ từ 50,4% đến 69,6%. Mọi giá trị đều nhỏ hơn 70% nên có thể nói có ít hơn 70% hộ có nhu cầu.</li></ol>` },
      { title: 'Ví dụ 35 và 36 (slide): cỡ mẫu cho tỷ lệ — hai cách',
        problem: String.raw`<p>(35) Kỹ sư muốn ước lượng tỷ lệ sản phẩm loại A, độ tin cậy 90%, sai số không quá 0,02; mẫu sơ bộ 1000 sản phẩm có 640 loại A. (36) Thăm dò dư luận: độ tin cậy 95%, sai số không quá 0,03, chưa biết gì về $p$.</p>`,
        solution: String.raw`<ol><li>(35) Cách 1 với $\hat p=0{,}64$: $n\ge\dfrac{1{,}645^2\cdot0{,}64\cdot0{,}36}{0{,}02^2}=1558{,}67\Rightarrow n=1559$. Cách 2: $n\ge\dfrac{1{,}645^2}{4\cdot0{,}02^2}=1691{,}27\Rightarrow n=1692$.</li>
<li>(36) Chưa biết $p$ nên dùng cách 2: $n\ge\dfrac{1{,}96^2}{4\cdot0{,}03^2}=1067{,}11\Rightarrow n=1068$.</li>
<li>Cỡ mẫu không phụ thuộc quy mô tổng thể. Nếu $p$ khá gần 0 hoặc 1 thì nên dùng cách 1.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    // ------------------------------------------------------------------ kỳ vọng, σ biết
    ex({ id: '4.2', source: { ref: 'Bài tập 4.2' }, tag: 'ci-mean-z', difficulty: 1,
      prompt: P('Tuổi thọ bóng đèn của một dây chuyền có độ lệch chuẩn 305 giờ. Lấy ngẫu nhiên 45 bóng thấy tuổi thọ trung bình 2150 giờ. Với độ tin cậy 95%, ước lượng tuổi thọ trung bình của loại bóng đèn này.'),
      answer: { final: String.raw`<p>$\varepsilon=1{,}96\cdot\dfrac{305}{\sqrt{45}}\approx89{,}1131$ ⇒ $2060{,}8869\le\mu\le2239{,}1131$ giờ.</p>`, checks: ci(2060.8869, 2239.1131) },
      steps: [P('Đề cho độ lệch chuẩn <em>của loại bóng</em> (305 giờ) ⇒ $\\sigma$ đã biết ⇒ dùng $z$: $\\bar x\\pm z_{\\alpha/2}\\dfrac\\sigma{\\sqrt n}$.'),
        P('$1-\\alpha=0{,}95\\Rightarrow z_{0{,}025}=1{,}96$.'),
        P('$\\varepsilon=1{,}96\\cdot\\dfrac{305}{\\sqrt{45}}\\approx89{,}1131$.'),
        P('$2150-89{,}1131\\le\\mu\\le2150+89{,}1131$, tức $2060{,}8869\\le\\mu\\le2239{,}1131$ giờ.')] }),

    ex({ id: '4.3a', source: { ref: 'Bài tập 4.3(a)' }, tag: 'ci-mean-z', difficulty: 1,
      prompt: P('Trọng lượng tạp chất trong sản phẩm tuân theo phân phối chuẩn với độ lệch chuẩn 3,8 g. Kiểm tra 9 sản phẩm (g): 18,2; 13,7; 15,9; 17,4; 21,8; 16,6; 12,3; 18,8; 16,2. Tìm khoảng tin cậy cho trọng lượng tạp chất trung bình với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\bar x\approx16{,}7667$, $z_{0{,}005}=2{,}5758$, $\varepsilon\approx3{,}2627$ ⇒ $13{,}5039\le\mu\le20{,}0294$ g.</p>`, checks: ci(13.5039, 20.0294) },
      casio: CASIO_RAW,
      steps: [P('$\\sigma=3{,}8$ đã biết ⇒ dùng $z$. $\\bar x=\\dfrac{150{,}9}{9}\\approx16{,}7667$.'),
        P('$1-\\alpha=0{,}99\\Rightarrow z_{0{,}005}=2{,}5758$ (bảng làm tròn 2,58).'),
        P('$\\varepsilon=2{,}5758\\cdot\\dfrac{3{,}8}{\\sqrt9}\\approx3{,}2627$.'),
        P('$13{,}5039\\le\\mu\\le20{,}0294$ g.')],
      pitfalls: ['<p>Đề cho $\\sigma$ nên không dùng $s$ từ mẫu và không dùng $t$ dù $n=9$ nhỏ.</p>'] }),

    ex({ id: '4.3b', source: { ref: 'Bài tập 4.3(b)' }, tag: 'ci-concept', difficulty: 1, kind: 'choice',
      prompt: P('(Tiếp bài 4.3.) Không cần tính toán: nếu độ tin cậy là 95% thay vì 99% thì khoảng ước lượng trung bình rộng hơn, hẹp hơn hay bằng nhau?'),
      choices: CH, answer: { choice: 'Hẹp hơn' },
      steps: [P('Độ tin cậy giảm ⇒ giá trị tới hạn giảm ($1{,}96<2{,}5758$) ⇒ sai số $\\varepsilon=z\\sigma/\\sqrt n$ giảm ⇒ khoảng <strong>hẹp hơn</strong>.'),
        P('Quy tắc: muốn "chắc chắn hơn" (độ tin cậy cao hơn) thì phải chấp nhận khoảng rộng hơn.')] }),

    ex({ id: '4.4', source: { ref: 'Bài tập 4.4' }, tag: 'ci-mean-z', difficulty: 1,
      prompt: P('Chiều dài một chi tiết có phân phối chuẩn, độ lệch chuẩn 0,2 m. Sản xuất thử 35 sản phẩm, chiều dài trung bình 25 m. Ước lượng khoảng cho chiều dài trung bình với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\varepsilon=1{,}96\cdot\dfrac{0{,}2}{\sqrt{35}}\approx0{,}0663$ ⇒ $24{,}9337\le\mu\le25{,}0663$ m.</p>`, checks: ci(24.9337, 25.0663) },
      steps: [P('$\\sigma=0{,}2$ đã biết ⇒ $z$; $z_{0{,}025}=1{,}96$.'), P('$\\varepsilon=1{,}96\\cdot\\dfrac{0{,}2}{\\sqrt{35}}\\approx0{,}0663$.'), P('$24{,}9337\\le\\mu\\le25{,}0663$ m.')] }),

    // ------------------------------------------------------------------ kỳ vọng, σ chưa biết, mẫu nhỏ (t)
    ex({ id: '4.5', source: { ref: 'Bài tập 4.5' }, tag: 'ci-mean-t', difficulty: 1,
      prompt: P('Chọn ngẫu nhiên 20 bao gạo được đóng gói tự động: trung bình mẫu 49,2 kg, độ lệch chuẩn mẫu hiệu chỉnh 1,8 kg; trọng lượng xấp xỉ chuẩn. Tìm khoảng tin cậy cho trọng lượng trung bình một bao với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$t_{0{,}005;19}=2{,}8609$, $\varepsilon\approx1{,}1515$ ⇒ $48{,}0485\le\mu\le50{,}3515$ kg.</p>`, checks: ci(48.0485, 50.3515) },
      steps: [P('$n=20<30$, $\\sigma$ chưa biết, tổng thể chuẩn ⇒ dùng $t$ với $n-1=19$ bậc tự do.'),
        P('$t_{0{,}005;19}=2{,}8609$; $\\varepsilon=2{,}8609\\cdot\\dfrac{1{,}8}{\\sqrt{20}}\\approx1{,}1515$.'),
        P('$49{,}2-1{,}1515\\le\\mu\\le49{,}2+1{,}1515$, tức $48{,}0485\\le\\mu\\le50{,}3515$ kg.')],
      pitfalls: ['<p>Dùng $z_{0{,}005}=2{,}5758$ cho mẫu 20 sẽ ra khoảng hẹp hơn thực tế: sai vì $n<30$.</p>'] }),

    ex({ id: '4.6', source: { ref: 'Bài tập 4.6' }, tag: 'ci-mean-t', difficulty: 1,
      prompt: P('Thời gian đợi phục vụ ở một cửa hàng ăn nhanh xấp xỉ chuẩn. Khảo sát 16 người: trung bình 4 phút, độ lệch chuẩn mẫu hiệu chỉnh 1,8 phút. Tìm khoảng tin cậy cho thời gian đợi trung bình với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$t_{0{,}005;15}=2{,}9467$, $\varepsilon\approx1{,}326$ ⇒ $2{,}674\le\mu\le5{,}326$ phút.</p>`, checks: ci(2.674, 5.326) },
      steps: [P('$n=16<30$ ⇒ $t_{0{,}005;15}=2{,}9467$.'), P('$\\varepsilon=2{,}9467\\cdot\\dfrac{1{,}8}{4}=1{,}326$.'), P('$2{,}674\\le\\mu\\le5{,}326$ phút.')] }),

    ex({ id: '4.7', source: { ref: 'Bài tập 4.7' }, tag: 'ci-mean-t', difficulty: 2,
      prompt: P('Trọng lượng (kg) của 16 thùng hàng: 18,6; 18,4; 19,2; 19,8; 19,4; 19,5; 18,9; 19,4; 19,7; 20,1; 20,2; 20,1; 18,6; 18,4; 19,2; 19,8. Trọng lượng phân phối chuẩn. Tìm khoảng tin cậy cho trọng lượng trung bình với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\bar x\approx19{,}3313$, $s\approx0{,}6096$, $t_{0{,}025;15}=2{,}1314$ ⇒ $19{,}0064\le\mu\le19{,}6561$ kg.</p>`, checks: ci(19.0064, 19.6561) },
      casio: CASIO_RAW,
      steps: [P('Bấm máy: $\\bar x\\approx19{,}3313$, $s\\approx0{,}6096$ ($n=16$).'), P('$n<30$ ⇒ $t_{0{,}025;15}=2{,}1314$; $\\varepsilon=2{,}1314\\cdot\\dfrac{0{,}6096}{4}\\approx0{,}3248$.'), P('$19{,}0064\\le\\mu\\le19{,}6561$ kg.')] }),

    ex({ id: '4.10', source: { ref: 'Bài tập 4.10' }, tag: 'ci-mean-t', difficulty: 2,
      prompt: P('Tỷ lệ làm giàu của 12 thanh nhiên liệu: 2,94; 3,00; 2,90; 2,90; 2,75; 2,95; 2,75; 3,00; 2,95; 2,82; 2,81; 3,05. Giả sử chuẩn. Ước lượng khoảng cho tỷ lệ làm giàu trung bình với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\bar x\approx2{,}9017$, $s\approx0{,}0993$, $t_{0{,}025;11}=2{,}2010$ ⇒ $2{,}8385\le\mu\le2{,}9648$.</p>`, checks: ci(2.8385, 2.9648) },
      casio: CASIO_RAW,
      steps: [P('Bấm máy: $\\bar x\\approx2{,}9017$, $s\\approx0{,}0993$ ($n=12$).'), P('$n<30$ ⇒ $t_{0{,}025;11}=2{,}2010$; $\\varepsilon=2{,}2010\\cdot\\dfrac{0{,}0993}{\\sqrt{12}}\\approx0{,}0631$.'), P('$2{,}8385\\le\\mu\\le2{,}9648$.')] }),

    ex({ id: '4.11a', source: { ref: 'Bài tập 4.11(a)' }, tag: 'ci-mean-t', difficulty: 1,
      prompt: P('Mẫu 25 viên gạch có trọng lượng trung bình 2,45 kg, độ lệch chuẩn mẫu hiệu chỉnh 0,15 kg (chuẩn). Tìm khoảng tin cậy cho trọng lượng trung bình của tất cả gạch trong ngày với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$t_{0{,}005;24}=2{,}7969$, $\varepsilon\approx0{,}0839$ ⇒ $2{,}3661\le\mu\le2{,}5339$ kg.</p>`, checks: ci(2.3661, 2.5339) },
      steps: [P('$n=25<30$ ⇒ $t_{0{,}005;24}=2{,}7969$.'), P('$\\varepsilon=2{,}7969\\cdot\\dfrac{0{,}15}{5}\\approx0{,}0839$.'), P('$2{,}3661\\le\\mu\\le2{,}5339$ kg.')] }),
    ex({ id: '4.11b', source: { ref: 'Bài tập 4.11(b)' }, tag: 'ci-concept', difficulty: 1, kind: 'choice',
      prompt: P('(Tiếp bài 4.11.) Không cần tính toán: với độ tin cậy 95% thì khoảng tin cậy trung bình rộng hơn, hẹp hơn hay bằng ý (a)?'),
      choices: CH, answer: { choice: 'Hẹp hơn' },
      steps: [P('Độ tin cậy giảm từ 99% xuống 95% ⇒ $t$ giảm ⇒ khoảng <strong>hẹp hơn</strong> (cùng $n$, $s$).')] }),
    ex({ id: '4.11c', source: { ref: 'Bài tập 4.11(c)' }, tag: 'ci-concept', difficulty: 2, kind: 'choice',
      prompt: P('(Tiếp bài 4.11.) Ngày mai chọn mẫu 20 viên gạch. Không cần tính toán, giả sử độ lệch chuẩn mẫu vẫn khoảng 0,15 kg: với độ tin cậy 99% khoảng tin cậy rộng hơn, hẹp hơn hay bằng ý (a)?'),
      choices: CH, answer: { choice: 'Rộng hơn' },
      steps: [P('$n$ giảm từ 25 xuống 20 ⇒ $\\dfrac{s}{\\sqrt n}$ tăng, và $t_{0{,}005;19}=2{,}861>t_{0{,}005;24}=2{,}797$ ⇒ khoảng <strong>rộng hơn</strong> (độ rộng $\\approx0{,}0960$ so với $0{,}0839$ ở nửa độ dài).')] }),
    ex({ id: '4.11d', source: { ref: 'Bài tập 4.11(d)' }, tag: 'ci-concept', difficulty: 2, kind: 'choice',
      prompt: P('(Tiếp bài 4.11.) Thực tế mẫu 20 viên gạch ngày mai có độ lệch chuẩn mẫu là 0,10 kg. Với độ tin cậy 99%, khoảng tin cậy rộng hơn, hẹp hơn hay bằng ý (a)?'),
      choices: CH, answer: { choice: 'Hẹp hơn' },
      steps: [P('Sai số mới: $2{,}861\\cdot\\dfrac{0{,}10}{\\sqrt{20}}\\approx0{,}0640$ nhỏ hơn $0{,}0839$ ở ý (a) ⇒ khoảng <strong>hẹp hơn</strong> (độ lệch chuẩn giảm nhiều hơn mức tăng do $n$ nhỏ).')],
      pitfalls: ['<p>Phải so cả hai tác động ($n$ nhỏ làm rộng, $s$ nhỏ làm hẹp); ở đây $s$ giảm từ 0,15 xuống 0,10 thắng.</p>'] }),

    ex({ id: '4.12a', source: { ref: 'Bài tập 4.12(a)' }, tag: 'ci-mean-t', difficulty: 1,
      prompt: P('Khảo sát 16 sinh viên: thời gian tự nghiên cứu trung bình 15,26 giờ/tuần, độ lệch chuẩn hiệu chỉnh 6,43 giờ (chuẩn). Tìm khoảng tin cậy cho thời gian tự nghiên cứu trung bình mỗi tuần của sinh viên trường, độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$t_{0{,}025;15}=2{,}1314$, $\varepsilon\approx3{,}4263$ ⇒ $11{,}8337\le\mu\le18{,}6863$ giờ.</p>`, checks: ci(11.8337, 18.6863) },
      steps: [P('$n=16<30$ ⇒ $t_{0{,}025;15}=2{,}1314$.'), P('$\\varepsilon=2{,}1314\\cdot\\dfrac{6{,}43}{4}\\approx3{,}4263$.'), P('$11{,}8337\\le\\mu\\le18{,}6863$ giờ.')] }),
    ex({ id: '4.12b1', source: { ref: 'Bài tập 4.12(b1)' }, tag: 'ci-concept', difficulty: 1, kind: 'choice',
      prompt: P('(Tiếp bài 4.12.) Nếu mẫu gồm 30 sinh viên (các điều kiện khác như ý (a)) thì khoảng tin cậy rộng hơn hay hẹp hơn?'),
      choices: CH, answer: { choice: 'Hẹp hơn' },
      steps: [P('$n$ tăng ⇒ $\\dfrac s{\\sqrt n}$ giảm và giá trị tra bảng giảm ($t_{0{,}025;29}=2{,}045<2{,}131$) ⇒ khoảng <strong>hẹp hơn</strong>.')] }),
    ex({ id: '4.12b2', source: { ref: 'Bài tập 4.12(b2)' }, tag: 'ci-concept', difficulty: 1, kind: 'choice',
      prompt: P('(Tiếp bài 4.12.) Nếu độ lệch chuẩn mẫu là 4,15 giờ (các điều kiện khác như ý (a)) thì khoảng tin cậy rộng hơn hay hẹp hơn?'),
      choices: CH, answer: { choice: 'Hẹp hơn' },
      steps: [P('$s$ giảm ⇒ $\\varepsilon=t\\dfrac s{\\sqrt n}$ giảm ⇒ khoảng <strong>hẹp hơn</strong>.')] }),
    ex({ id: '4.12b3', source: { ref: 'Bài tập 4.12(b3)' }, tag: 'ci-concept', difficulty: 1, kind: 'choice',
      prompt: P('(Tiếp bài 4.12.) Nếu độ tin cậy là 99% (các điều kiện khác như ý (a)) thì khoảng tin cậy rộng hơn hay hẹp hơn?'),
      choices: CH, answer: { choice: 'Rộng hơn' },
      steps: [P('Độ tin cậy tăng ⇒ $t$ tăng ($t_{0{,}005;15}=2{,}947>2{,}131$) ⇒ khoảng <strong>rộng hơn</strong>.')] }),

    ex({ id: '4.13a', source: { ref: 'Bài tập 4.13(a)' }, tag: 'ci-mean-t', difficulty: 2,
      prompt: P('Cường độ nén của 12 mẫu bê tông: 2216; 2234; 2225; 2301; 2278; 2255; 2249; 2204; 2286; 2263; 2275; 2295 (chuẩn). Ước lượng khoảng với độ tin cậy 95% cho cường độ nén trung bình.'),
      answer: { final: String.raw`<p>$\bar x=2256{,}75$, $s\approx31{,}8123$, $t_{0{,}025;11}=2{,}2010$ ⇒ $2236{,}5374\le\mu\le2276{,}9626$.</p>`, checks: ci(2236.5374, 2276.9626) },
      casio: CASIO_RAW,
      steps: [P('Bấm máy: $\\bar x=2256{,}75$, $s\\approx31{,}8123$ ($n=12$).'), P('$t_{0{,}025;11}=2{,}2010$; $\\varepsilon=2{,}2010\\cdot\\dfrac{31{,}8123}{\\sqrt{12}}\\approx20{,}2126$.'), P('$2236{,}5374\\le\\mu\\le2276{,}9626$.')] }),
    ex({ id: '4.13b', source: { ref: 'Bài tập 4.13(b)' }, tag: 'ci-onesided', difficulty: 2,
      prompt: P('(Số liệu như bài 4.13a.) Ước lượng khoảng tin cậy <em>phải</em> cho cường độ nén trung bình với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$t_{0{,}01;11}=2{,}7181$; cận dưới $2256{,}75-2{,}7181\cdot\dfrac{31{,}8123}{\sqrt{12}}\approx2231{,}7887$ ⇒ $\mu\ge2231{,}7887$ (khoảng $[2231{,}7887;+\infty)$).</p>`,
        checks: [{ key: 'lower', value: 2231.7887, tolerance: T }, { key: 'q', value: 2.7181, tolerance: T }] },
      casio: CASIO_RAW,
      steps: [P('"Khoảng tin cậy phải" ⇒ chỉ có cận dưới: $\\bar x-t_{\\alpha;n-1}\\dfrac s{\\sqrt n}\\le\\mu<+\\infty$ (dùng $t_\\alpha$, <em>không</em> phải $t_{\\alpha/2}$).'),
        P('$\\alpha=0{,}01$, $n-1=11$: $t_{0{,}01;11}=2{,}7181$.'),
        P('$\\bar x-2{,}7181\\cdot\\dfrac{31{,}8123}{\\sqrt{12}}\\approx2256{,}75-24{,}9613=2231{,}7887$.')],
      pitfalls: ['<p>Dùng $t_{0{,}005;11}=3{,}1058$ (hai phía) là lỗi hay gặp; một phía phải dùng $t_{\\alpha}$.</p>'] }),

    // ------------------------------------------------------------------ kỳ vọng, σ chưa biết, mẫu lớn (z)
    ex({ id: '4.14', source: { ref: 'Bài tập 4.14' }, tag: 'ci-mean-z', difficulty: 1,
      prompt: P('Chọn ngẫu nhiên 49 sinh viên thấy chiều cao trung bình 163 cm, độ lệch chuẩn mẫu hiệu chỉnh 12 cm. Tìm khoảng ước lượng cho chiều cao trung bình của sinh viên trường với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$n=49\ge30$ ⇒ $z_{0{,}005}=2{,}5758$, $\varepsilon\approx4{,}4157$ ⇒ $158{,}5843\le\mu\le167{,}4157$ cm.</p>`, checks: ci(158.5843, 167.4157) },
      steps: [P('$\\sigma$ chưa biết nhưng $n=49\\ge30$ ⇒ dùng $z$ với $s$.'), P('$\\varepsilon=2{,}5758\\cdot\\dfrac{12}{7}\\approx4{,}4157$.'), P('$158{,}5843\\le\\mu\\le167{,}4157$ cm.')] }),
    ex({ id: '4.15', source: { ref: 'Bài tập 4.15' }, tag: 'ci-mean-z', difficulty: 1,
      prompt: P('Điều tra 60 sinh viên: tiền điện thoại trung bình 95 nghìn/tháng, độ lệch chuẩn mẫu hiệu chỉnh 36 nghìn. Ước lượng khoảng cho số tiền điện thoại trung bình một tháng của mỗi sinh viên, độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\varepsilon=1{,}96\cdot\dfrac{36}{\sqrt{60}}\approx9{,}1091$ ⇒ $85{,}8909\le\mu\le104{,}1091$ nghìn.</p>`, checks: ci(85.8909, 104.1091) },
      steps: [P('$n=60\\ge30$ ⇒ $z_{0{,}025}=1{,}96$.'), P('$\\varepsilon=1{,}96\\cdot\\dfrac{36}{\\sqrt{60}}\\approx9{,}1091$.'), P('$85{,}8909\\le\\mu\\le104{,}1091$ nghìn đồng.')] }),
    ex({ id: '4.16', source: { ref: 'Bài tập 4.16' }, tag: 'ci-mean-z', difficulty: 2,
      prompt: P('Điều tra 35 người nghiện thuốc lá, số điếu hút trong 5 ngày: 31; 37; 48; 40; 59; 97; 98; 87; 80; 68; 64; 45; 48; 62; 74; 76; 79; 85; 83; 81; 93; 82; 85; 79; 34; 57; 95; 49; 59; 63; 48; 79; 50; 55; 63. Tìm khoảng ước lượng cho số điếu hút trung bình trong 5 ngày, độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\bar x\approx66{,}6571$, $s\approx19{,}1018$, $n=35$ ⇒ $\varepsilon\approx8{,}3168$ ⇒ $58{,}3403\le\mu\le74{,}974$ điếu.</p>`, checks: ci(58.3403, 74.974) },
      casio: CASIO_RAW,
      steps: [P('Bấm máy: $\\bar x\\approx66{,}6571$, $s\\approx19{,}1018$.'), P('$n=35\\ge30$ ⇒ $z_{0{,}005}=2{,}5758$; $\\varepsilon=2{,}5758\\cdot\\dfrac{19{,}1018}{\\sqrt{35}}\\approx8{,}3168$.'), P('$58{,}3403\\le\\mu\\le74{,}974$ điếu.')] }),
    ex({ id: '4.17', source: { ref: 'Bài tập 4.17' }, tag: 'ci-mean-z', difficulty: 2, flag: 'ambiguous',
      note: 'Dòng cuối của đề ghi "… 16 7" nên mình đọc thành hai số 16 và 07 (tổng đúng 40 số liệu như đề nói "40 người"). Số "07" ở dòng đầu và "02" cũng đọc là 7 và 2.',
      prompt: P('Thời gian xem ti vi trong một tuần (giờ) của 40 thanh niên 18–35 tuổi: 39; 2; 43; 35; 15; 54; 23; 21; 25; 7; 24; 33; 17; 23; 24; 43; 11; 15; 17; 15; 19; 6; 43; 35; 25; 37; 15; 14; 8; 11; 29; 12; 13; 25; 15; 28; 24; 6; 16; 7. Tìm khoảng ước lượng cho thời gian xem ti vi trung bình trong một tuần với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\bar x=21{,}85$, $s\approx12{,}2276$, $n=40$ ⇒ $\varepsilon\approx4{,}98$ ⇒ $16{,}87\le\mu\le26{,}83$ giờ.</p>`, checks: ci(16.87, 26.83) },
      casio: CASIO_RAW,
      steps: [P('Bấm máy 40 số liệu: $\\bar x=21{,}85$, $s\\approx12{,}2276$.'), P('$n=40\\ge30$ ⇒ $z_{0{,}005}=2{,}5758$; $\\varepsilon=2{,}5758\\cdot\\dfrac{12{,}2276}{\\sqrt{40}}\\approx4{,}98$.'), P('$16{,}87\\le\\mu\\le26{,}83$ giờ.')] }),

    // ------------------------------------------------------------------ kỳ vọng, số liệu dạng bảng
    ex({ id: '4.8', source: { ref: 'Bài tập 4.8' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Theo dõi 35 chi tiết máy, thời gian gia công (phút):') + tbl(['Thời gian', '16–17', '17–18', '18–19', '19–20', '20–21', '21–22'], [['Số chi tiết', '3', '4', '10', '9', '5', '4']]) + P('Giả sử chuẩn. Ước lượng khoảng cho thời gian gia công trung bình một chi tiết với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\bar x=19{,}1$, $s\approx1{,}4184$, $n=35\ge30$ ⇒ $\varepsilon\approx0{,}4699$ ⇒ $18{,}6301\le\mu\le19{,}5699$ phút.</p>`, checks: ci(18.6301, 19.5699) },
      casio: CASIO_TABLE,
      steps: [P('Giá trị giữa khoảng: 16,5; 17,5; 18,5; 19,5; 20,5; 21,5, tần số 3, 4, 10, 9, 5, 4 ($n=35$): $\\bar x=19{,}1$, $s\\approx1{,}4184$.'), P('$n=35\\ge30$ ⇒ $z_{0{,}025}=1{,}96$ (dù đề nói chuẩn, theo quy tắc của slide mẫu lớn dùng $z$); $\\varepsilon=1{,}96\\cdot\\dfrac{1{,}4184}{\\sqrt{35}}\\approx0{,}4699$.'), P('$18{,}6301\\le\\mu\\le19{,}5699$ phút.')],
      pitfalls: ['<p>Nếu dùng $t_{0{,}025;34}=2{,}0322$ thì khoảng là $[18{,}6128;19{,}5872]$: kết quả hơi rộng hơn. Theo slide, $n\\ge30$ dùng $z$.</p>'] }),
    ex({ id: '4.9', source: { ref: 'Bài tập 4.9' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Đo áp lực $X$ (kg/cm²) của 18 thùng chứa:') + tbl(['Áp lực', '19,6', '19,5', '19,9', '20,0', '19,8', '20,5', '21,0', '18,5', '19,7'], [['Số thùng', '1', '2', '2', '4', '2', '3', '2', '1', '1']]) + P('Áp lực chuẩn. Tìm khoảng ước lượng đối xứng của áp lực trung bình với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\bar x\approx19{,}9833$, $s\approx0{,}5864$, $n=18<30$ ⇒ $t_{0{,}005;17}=2{,}8982$, $\varepsilon\approx0{,}4006$ ⇒ $19{,}5828\le\mu\le20{,}3839$.</p>`, checks: ci(19.5828, 20.3839) },
      casio: CASIO_TABLE,
      steps: [P('Đề cho các giá trị rời rạc kèm số thùng (dòng "122423211" trong bản in là $1,2,2,4,2,3,2,1,1$, tổng 18). Nhập giá trị vào $x$, số thùng vào FREQ: $\\bar x\\approx19{,}9833$, $s\\approx0{,}5864$.'), P('$n=18<30$ ⇒ $t_{0{,}005;17}=2{,}8982$; $\\varepsilon=2{,}8982\\cdot\\dfrac{0{,}5864}{\\sqrt{18}}\\approx0{,}4006$.'), P('$19{,}5828\\le\\mu\\le20{,}3839$.')] }),
    ex({ id: '4.18', source: { ref: 'Bài tập 4.18' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Kiểm tra tiền điện (nghìn đồng/tháng) của 200 hộ ở phường A:') + tbl(['Số tiền', '[80,180)', '[180,280)', '[280,380)', '[380,480)', '[480,580)', '[580,680)', '[680,780]'], [['Số hộ', '14', '25', '43', '46', '39', '23', '10']]) + P('Ước lượng khoảng cho số tiền trung bình một hộ phải trả với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\bar x=420$, $s\approx156{,}597$, $n=200$ ⇒ $\varepsilon\approx21{,}7028$ ⇒ $398{,}2972\le\mu\le441{,}7028$ nghìn.</p>`, checks: ci(398.2972, 441.7028) },
      casio: CASIO_TABLE,
      steps: [P('Giá trị giữa khoảng 130; 230; 330; 430; 530; 630; 730 với tần số 14, 25, 43, 46, 39, 23, 10 ($n=200$): $\\bar x=420$, $s\\approx156{,}597$.'), P('$n=200\\ge30$ ⇒ $z_{0{,}025}=1{,}96$; $\\varepsilon=1{,}96\\cdot\\dfrac{156{,}597}{\\sqrt{200}}\\approx21{,}7028$.'), P('$398{,}2972\\le\\mu\\le441{,}7028$ nghìn đồng.')] }),
    ex({ id: '4.19', source: { ref: 'Bài tập 4.19' }, tag: 'ci-mean-table', difficulty: 3, flag: 'ambiguous',
      note: 'Bản in của đề bị lệch cột ở dòng "Tần số". Mình đọc 6 khoảng với tần số 5, 12, 15, 13, 6, 4 (tổng 55 khớp với "55 lần chạy").',
      prompt: P('Chạy thử 55 lần liên tiếp trên một tuyến, lượng xăng hao phí:') + tbl(['Lượng xăng', '10,5–11', '11–11,5', '11,5–12', '12–12,5', '12,5–13', '13–13,5'], [['Tần số', '5', '12', '15', '13', '6', '4']]) + P('Ước lượng lượng xăng hao phí trung bình cho một xe với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>(Tần số 5, 12, 15, 13, 6, 4.) $\bar x\approx11{,}8864$, $s\approx0{,}6835$, $n=55$ ⇒ $\varepsilon\approx0{,}1806$ ⇒ $11{,}7057\le\mu\le12{,}067$.</p>`, checks: ci(11.7057, 12.067) },
      casio: CASIO_TABLE,
      steps: [P('Giá trị giữa khoảng 10,75; 11,25; 11,75; 12,25; 12,75; 13,25 với tần số 5, 12, 15, 13, 6, 4 ($n=55$): $\\bar x\\approx11{,}8864$, $s\\approx0{,}6835$.'), P('$n=55\\ge30$ ⇒ $z_{0{,}025}=1{,}96$; $\\varepsilon=1{,}96\\cdot\\dfrac{0{,}6835}{\\sqrt{55}}\\approx0{,}1806$.'), P('$11{,}7057\\le\\mu\\le12{,}067$.')] }),
    ex({ id: '4.20', source: { ref: 'Bài tập 4.20' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Giá (nghìn đồng) của một loại hàng ở 100 cửa hàng:') + tbl(['Giá', '83', '85', '87', '89', '91', '93', '95', '97', '99', '101'], [['Số cửa hàng', '5', '8', '13', '14', '30', '11', '8', '6', '4', '1']]) + P('Giá hàng phân phối chuẩn. Ước lượng giá trung bình với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\bar x=90{,}64$, $s\approx4{,}024$, $n=100$ ⇒ $\varepsilon\approx0{,}7887$ ⇒ $89{,}8513\le\mu\le91{,}4287$ nghìn.</p>`, checks: ci(89.8513, 91.4287) },
      casio: CASIO_TABLE,
      steps: [P('Số liệu rời rạc kèm tần số, $n=100$: $\\bar x=90{,}64$, $s\\approx4{,}024$.'), P('$n=100\\ge30$ ⇒ $z_{0{,}025}=1{,}96$; $\\varepsilon=1{,}96\\cdot\\dfrac{4{,}024}{10}\\approx0{,}7887$.'), P('$89{,}8513\\le\\mu\\le91{,}4287$ nghìn đồng.')],
      pitfalls: ['<p>Đề nói "chuẩn" nhưng $n=100$ lớn nên dùng $z$ theo quy tắc của slide ($t_{0{,}025;99}=1{,}984$ cho khoảng rộng hơn một chút: $[89{,}8417;91{,}4383]$).</p>'] }),

    // ------------------------------------------------------------------ tỷ lệ
    ex({ id: '4.21', source: { ref: 'Bài tập 4.21' }, tag: 'ci-prop', difficulty: 1,
      prompt: P('Đo ngẫu nhiên 135 cây bạch đàn, có 36 cây cao từ 7,5 m trở lên. Ước lượng khoảng cho tỷ lệ cây bạch đàn cao trên 7,5 m với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\hat p=\dfrac{36}{135}=0{,}2667$, $\varepsilon\approx0{,}0746$ ⇒ $0{,}1921\le p\le0{,}3413$.</p>`, checks: ci(0.1921, 0.3413) },
      steps: [P('$\\hat p=0{,}2667$; $n\\hat p=36\\ge5$, $n(1-\\hat p)=99\\ge5$.'), P('$\\varepsilon=1{,}96\\sqrt{\\dfrac{0{,}2667\\cdot0{,}7333}{135}}\\approx0{,}0746$.'), P('$0{,}1921\\le p\\le0{,}3413$.')] }),
    ex({ id: '4.22', source: { ref: 'Bài tập 4.22 (và gợi ý cho 4.29)' }, tag: 'ci-prop', difficulty: 3,
      prompt: P('Bắt 100 con cá từ hồ, đánh dấu rồi thả lại. Sau đó bắt 300 con thì có 32 con bị đánh dấu. Ước lượng khoảng cho số cá có trong hồ với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>Tỷ lệ cá có dấu: $\hat p=\dfrac{32}{300}=0{,}1067$, khoảng cho $p$: $[0{,}0608;\,0{,}1526]$. Vì $p=\dfrac{100}N$ nên $N=\dfrac{100}p\in[655{,}42;\ 1645{,}82]$: khoảng 656 đến 1645 con.</p>`,
        checks: ci(655.4217, 1645.8248, [{ key: 'p_lower', value: 0.0608, tolerance: T }, { key: 'p_upper', value: 0.1526, tolerance: T }]) },
      steps: [P('Gọi $N$ là số cá trong hồ; tỷ lệ cá có dấu trong hồ là $p=\\dfrac{100}N$. Mẫu 300 con có 32 con có dấu nên $\\hat p=\\dfrac{32}{300}=0{,}1067$.'),
        P('Khoảng tin cậy cho $p$ (99%): $z_{0{,}005}=2{,}5758$, $\\varepsilon=2{,}5758\\sqrt{\\dfrac{0{,}1067\\cdot0{,}8933}{300}}\\approx0{,}0459$ ⇒ $0{,}0608\\le p\\le0{,}1526$.'),
        P('$N=\\dfrac{100}p$ giảm khi $p$ tăng: $\\dfrac{100}{0{,}1526}\\le N\\le\\dfrac{100}{0{,}0608}$, tức $655{,}42\\le N\\le1645{,}82$.')],
      pitfalls: ['<p>Đảo cận: cận dưới của $N$ ứng với cận <em>trên</em> của $p$. Đây cũng là cách làm cho bài 4.29 (ước lượng số thú hiếm trong khu rừng: đánh dấu, thả lại, bắt lần hai, rồi suy ra khoảng cho $N$ từ khoảng của tỷ lệ cá thể có dấu).</p>'] }),
    ex({ id: '4.23', source: { ref: 'Bài tập 4.23' }, tag: 'ci-prop', difficulty: 1,
      prompt: P('Chọn ngẫu nhiên 450 người mua xe máy trong một tháng, có 275 người mua xe Honda. Tìm khoảng tin cậy cho tỷ lệ người mua xe Honda với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\hat p=0{,}6111$, $\varepsilon\approx0{,}045$ ⇒ $0{,}5661\le p\le0{,}6562$.</p>`, checks: ci(0.5661, 0.6562) },
      steps: [P('$\\hat p=\\dfrac{275}{450}=0{,}6111$; điều kiện mẫu lớn thỏa.'), P('$\\varepsilon=1{,}96\\sqrt{\\dfrac{0{,}6111\\cdot0{,}3889}{450}}\\approx0{,}045$.'), P('$0{,}5661\\le p\\le0{,}6562$.')] }),
    ex({ id: '4.24', source: { ref: 'Bài tập 4.24' }, tag: 'ci-onesided', difficulty: 2,
      prompt: P('Kiểm tra ngẫu nhiên 400 sản phẩm do hệ thống máy mới sản xuất thấy 387 chính phẩm. Ước lượng tỷ lệ chính phẩm <em>tối thiểu</em> của hệ thống máy mới với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\hat p=0{,}9675$, $z_{0{,}05}=1{,}6449$ ⇒ $p\ge0{,}9529$.</p>`, checks: [{ key: 'lower', value: 0.9529, tolerance: T }, { key: 'q', value: 1.6449, tolerance: T }] },
      steps: [P('"Tối thiểu" ⇒ khoảng tin cậy <em>phải</em>: $\\hat p-z_\\alpha\\sqrt{\\dfrac{\\hat p(1-\\hat p)}n}\\le p$ (dùng $z_\\alpha$).'),
        P('$\\hat p=\\dfrac{387}{400}=0{,}9675$; $z_{0{,}05}=1{,}6449$.'),
        P('$0{,}9675-1{,}6449\\sqrt{\\dfrac{0{,}9675\\cdot0{,}0325}{400}}\\approx0{,}9529$ ⇒ tỷ lệ chính phẩm tối thiểu $\\approx95{,}29\\%$.')],
      pitfalls: ['<p>Dùng $z_{0{,}025}=1{,}96$ (hai phía) là sai; một phía dùng $z_{0{,}05}$.</p>'] }),
    ex({ id: '4.25', source: { ref: 'Bài tập 4.25' }, tag: 'ci-onesided', difficulty: 2,
      prompt: P('Thử 560 bóng đèn điện tử thấy 10 bóng có lỗi kỹ thuật. Ước lượng tỷ lệ bóng có lỗi kỹ thuật <em>tối đa</em> với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\hat p=0{,}0179$, $p\le\hat p+z_{0{,}05}\sqrt{\cdots}\approx0{,}0271$ (khoảng 2,71%).</p>`, checks: [{ key: 'upper', value: 0.0271, tolerance: T }, { key: 'q', value: 1.6449, tolerance: T }] },
      steps: [P('"Tối đa" ⇒ khoảng tin cậy <em>trái</em>: $p\\le\\hat p+z_\\alpha\\sqrt{\\dfrac{\\hat p(1-\\hat p)}n}$.'),
        P('$\\hat p=\\dfrac{10}{560}=0{,}0179$; $n\\hat p=10\\ge5$ ✓; $z_{0{,}05}=1{,}6449$.'),
        P('$0{,}0179+1{,}6449\\sqrt{\\dfrac{0{,}0179\\cdot0{,}9821}{560}}\\approx0{,}0271$.')] }),
    ex({ id: '4.26', source: { ref: 'Bài tập 4.26' }, tag: 'ci-onesided', difficulty: 2,
      prompt: P('Mở thử 200 hộp của kho đồ hộp thấy 10 hộp bị biến chất. Với độ tin cậy 95%, ước lượng tỷ lệ hộp bị biến chất <em>tối đa</em> của kho.'),
      answer: { final: String.raw`<p>$\hat p=0{,}05$, $p\le0{,}05+1{,}6449\sqrt{\dfrac{0{,}05\cdot0{,}95}{200}}\approx0{,}0753$ (7,53%).</p>`, checks: [{ key: 'upper', value: 0.0753, tolerance: T }, { key: 'q', value: 1.6449, tolerance: T }] },
      steps: [P('"Tối đa" ⇒ cận trên của khoảng tin cậy trái. $\\hat p=\\dfrac{10}{200}=0{,}05$; $n\\hat p=10\\ge5$ ✓.'), P('$p\\le0{,}05+1{,}6449\\cdot\\sqrt{\\dfrac{0{,}05\\cdot0{,}95}{200}}\\approx0{,}0753$.')] }),

    ex({ id: '4.27a', source: { ref: 'Bài tập 4.27(a)' }, tag: 'ci-prop', difficulty: 1,
      prompt: P('Chọn ngẫu nhiên 1000 trường hợp điều trị ung thư phổi, có 823 bệnh nhân chết trong vòng 10 năm. Ước lượng khoảng cho tỷ lệ tử vong với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\hat p=0{,}823$, $\varepsilon\approx0{,}0311$ ⇒ $0{,}7919\le p\le0{,}8541$.</p>`, checks: ci(0.7919, 0.8541) },
      steps: [P('$\\hat p=0{,}823$; $z_{0{,}005}=2{,}5758$.'), P('$\\varepsilon=2{,}5758\\sqrt{\\dfrac{0{,}823\\cdot0{,}177}{1000}}\\approx0{,}0311$.'), P('$0{,}7919\\le p\\le0{,}8541$.')] }),
    ex({ id: '4.27b', source: { ref: 'Bài tập 4.27(b)' }, tag: 'size', difficulty: 2,
      prompt: P('(Tiếp bài 4.27.) Cần lấy cỡ mẫu bao nhiêu để với độ tin cậy 95% sai số khi dự đoán tỷ lệ tử vong sau 10 năm ít hơn 0,03?'),
      answer: { final: String.raw`<p>Cách 1 (dùng $\hat p=0{,}823$ từ mẫu sơ bộ): $n\ge\dfrac{1{,}96^2\cdot0{,}823\cdot0{,}177}{0{,}03^2}=621{,}8\Rightarrow n=622$. Cách 2 (xấu nhất $p=0{,}5$): $n\ge\dfrac{1{,}96^2}{4\cdot0{,}03^2}=1067{,}1\Rightarrow n=1068$.</p>`,
        checks: [{ key: 'n_prelim', value: 622, tolerance: 0 }, { key: 'n_worst', value: 1068, tolerance: 0 }] },
      steps: [P('Đã có mẫu sơ bộ 1000 người với $\\hat p=0{,}823$ (xa 0,5) nên theo slide nên dùng <strong>cách 1</strong>: $n\\ge\\dfrac{z_{0{,}025}^2\\hat p(1-\\hat p)}{\\varepsilon^2}$.'),
        P('$n\\ge\\dfrac{1{,}96^2\\cdot0{,}823\\cdot0{,}177}{0{,}03^2}\\approx621{,}8\\Rightarrow n=622$ (làm tròn lên).'),
        P('Nếu coi như chưa biết gì về $p$ (cách 2): $n\\ge\\dfrac{1{,}96^2}{4\\cdot0{,}03^2}\\approx1067{,}1\\Rightarrow n=1068$.')],
      pitfalls: ['<p>Đề chưa nói dùng cách nào; hãy ghi cả hai (đáp án chính 622 vì có mẫu sơ bộ, 1068 là mức an toàn).</p>'] }),
    ex({ id: '4.28', source: { ref: 'Bài tập 4.28' }, tag: 'size', difficulty: 2, kind: 'number',
      prompt: P('Cần lập mẫu ngẫu nhiên cỡ bao nhiêu để tỷ lệ phế phẩm của mẫu là 0,2, độ dài khoảng tin cậy đối xứng là 0,05 và độ tin cậy 95%?'),
      answer: { value: 984, tolerance: 0.001 },
      steps: [P('Độ dài khoảng $=2\\varepsilon=0{,}05$ ⇒ sai số $\\varepsilon=0{,}025$ (đây là chỗ hay nhầm).'),
        P('$\\hat p=0{,}2$: $n\\ge\\dfrac{z_{0{,}025}^2\\hat p(1-\\hat p)}{\\varepsilon^2}=\\dfrac{1{,}96^2\\cdot0{,}2\\cdot0{,}8}{0{,}025^2}\\approx983{,}4$.'),
        P('Làm tròn lên: $n=984$.')],
      pitfalls: ['<p>Nếu lấy $\\varepsilon=0{,}05$ sẽ ra $n=246$: sai vì $0{,}05$ là <em>độ dài</em> cả khoảng.</p>'] }),

    // ------------------------------------------------------------------ bài tổng hợp
    ex({ id: '4.30a', source: { ref: 'Bài tập 4.30(a)' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Năng suất loại hoa màu A ở 64 điểm trồng:') + tbl(['Năng suất (tạ/ha)', '40–45', '45–50', '50–55', '55–60', '60–65', '65–70'], [['Số điểm', '2', '5', '15', '30', '8', '4']]) + P('(a) Ước lượng năng suất trung bình với độ tin cậy 95%. Nếu muốn sai số của ước lượng giảm đi 2 lần thì cần kiểm tra bao nhiêu điểm?'),
      answer: { final: String.raw`<p>$\bar x\approx56{,}3281$, $s=5{,}4$, $\varepsilon\approx1{,}323$ ⇒ $55{,}0051\le\mu\le57{,}6511$ tạ/ha. Sai số giảm một nửa ⇒ $n=4\cdot64=256$ điểm.</p>`,
        checks: ci(55.0051, 57.6511, [{ key: 'n_half', value: 256, tolerance: 0 }]) },
      casio: CASIO_TABLE,
      steps: [P('Giá trị giữa khoảng 42,5; 47,5; 52,5; 57,5; 62,5; 67,5, tần số 2, 5, 15, 30, 8, 4 ($n=64$): $\\bar x\\approx56{,}3281$, $s=5{,}4$.'),
        P('$n=64\\ge30$ ⇒ $z_{0{,}025}=1{,}96$; $\\varepsilon=1{,}96\\cdot\\dfrac{5{,}4}{8}=1{,}323$ ⇒ $55{,}0051\\le\\mu\\le57{,}6511$.'),
        P('Sai số mới $\\varepsilon'+"'"+'=\\varepsilon/2$: $n\\ge\\Bigl(\\dfrac{z s}{\\varepsilon/2}\\Bigr)^2=4\\Bigl(\\dfrac{zs}{\\varepsilon}\\Bigr)^2=4\\cdot64=256$ (giữ nguyên $s$, độ tin cậy).')],
      pitfalls: ['<p>Sai số tỷ lệ với $1/\\sqrt n$: giảm 2 lần thì $n$ tăng 4 lần, không phải 2 lần.</p>'] }),
    ex({ id: '4.30b', source: { ref: 'Bài tập 4.30(b)' }, tag: 'ci-prop', difficulty: 3,
      prompt: P('(Số liệu như bài 4.30a.) Biết toàn miền Bắc có 10.000 điểm trồng loại hoa màu A. Có khoảng bao nhiêu điểm đạt năng suất trên 60 tạ/ha? Kết luận với độ tin cậy 99%.'),
      answer: { final: String.raw`<p>$\hat p=\dfrac{12}{64}=0{,}1875$; khoảng 99% cho $p$: $[0{,}0618;\,0{,}3132]$ ⇒ số điểm: $618{,}28\le N\le3131{,}72$, tức khoảng 619 đến 3131 điểm.</p>`,
        checks: ci(0.0618, 0.3132, [{ key: 'N_lower', value: 618.2774, tolerance: 0.05 }, { key: 'N_upper', value: 3131.7226, tolerance: 0.05 }]) },
      steps: [P('Điểm "trên 60" là hai nhóm 60–65 và 65–70: $x=8+4=12$, $\\hat p=\\dfrac{12}{64}=0{,}1875$; $n\\hat p=12\\ge5$ ✓.'),
        P('$z_{0{,}005}=2{,}5758$; $\\varepsilon=2{,}5758\\sqrt{\\dfrac{0{,}1875\\cdot0{,}8125}{64}}\\approx0{,}1257$ ⇒ $0{,}0618\\le p\\le0{,}3132$.'),
        P('Nhân với 10.000: khoảng $618$ đến $3132$ điểm (làm tròn).')] }),
    ex({ id: '4.30c', source: { ref: 'Bài tập 4.30(c)' }, tag: 'ci-onesided', difficulty: 3,
      prompt: P('(Số liệu như bài 4.30a.) Tỷ lệ điểm có năng suất trên 60 tạ/ha của loại hoa màu A tối thiểu là bao nhiêu? Kết luận với độ tin cậy 95%.'),
      answer: { final: String.raw`<p>$\hat p=0{,}1875$, $z_{0{,}05}=1{,}6449$ ⇒ $p\ge0{,}1072$ (tối thiểu khoảng 10,72%).</p>`, checks: [{ key: 'lower', value: 0.1072, tolerance: T }, { key: 'q', value: 1.6449, tolerance: T }] },
      steps: [P('"Tối thiểu" ⇒ khoảng tin cậy phải: $p\\ge\\hat p-z_\\alpha\\sqrt{\\dfrac{\\hat p(1-\\hat p)}n}$.'), P('$0{,}1875-1{,}6449\\sqrt{\\dfrac{0{,}1875\\cdot0{,}8125}{64}}\\approx0{,}1072$.')] }),

    ex({ id: '5.30a', source: { ref: 'Bài tập 5.30(a)' }, tag: 'ci-mean-table', difficulty: 3,
      prompt: P('Doanh thu (triệu đồng/tháng) của 100 hộ kinh doanh mặt hàng A:') + tbl(['Doanh thu', '20', '24', '28', '32', '36', '40', '44', '48', '52'], [['Số hộ', '5', '10', '17', '25', '20', '10', '8', '3', '2']]) + P('(a) Với độ tin cậy 95%, ước lượng doanh thu trung bình của các hộ. Để độ chính xác của ước lượng nhỏ hơn 2 triệu đồng thì cần điều tra ít nhất bao nhiêu hộ?'),
      answer: { final: String.raw`<p>$\bar x=33{,}36$, $s\approx7{,}1964$, $\varepsilon\approx1{,}4105$ ⇒ $31{,}9495\le\mu\le34{,}7705$ triệu. Cỡ mẫu: $n\ge\Bigl(\dfrac{1{,}96\cdot7{,}1964}{2}\Bigr)^2\approx49{,}7\Rightarrow n=50$ hộ.</p>`,
        checks: ci(31.9495, 34.7705, [{ key: 'n_min', value: 50, tolerance: 0 }]) },
      casio: CASIO_TABLE,
      steps: [P('Số liệu rời rạc kèm tần số ($n=100$): $\\bar x=33{,}36$, $s\\approx7{,}1964$.'), P('$n=100\\ge30$ ⇒ $z_{0{,}025}=1{,}96$; $\\varepsilon=1{,}96\\cdot\\dfrac{7{,}1964}{10}\\approx1{,}4105$ ⇒ $31{,}9495\\le\\mu\\le34{,}7705$.'),
        P('Cỡ mẫu để $\\varepsilon<2$: $n>\\dfrac{z^2s^2}{4}=\\dfrac{1{,}96^2\\cdot7{,}1964^2}{4}\\approx49{,}74$ ⇒ cần ít nhất <strong>50</strong> hộ.')] }),
    ex({ id: '5.30c', source: { ref: 'Bài tập 5.30(c)' }, tag: 'ci-prop', difficulty: 3,
      prompt: P('(Số liệu doanh thu như bài 5.30a.) Ước lượng tỷ lệ hộ có doanh thu trên 40 triệu với độ tin cậy 99%. Nếu yêu cầu độ tin cậy 95%, độ chính xác 0,02 thì cần điều tra ngẫu nhiên bao nhiêu hộ?'),
      answer: { final: String.raw`<p>Hộ có doanh thu trên 40 triệu (44, 48, 52): $x=8+3+2=13$, $\hat p=0{,}13$ ⇒ khoảng 99%: $0{,}0434\le p\le0{,}2166$. Cỡ mẫu: cách 1 ($\hat p=0{,}13$): $n=1087$; cách 2: $n=2401$.</p>`,
        checks: ci(0.0434, 0.2166, [{ key: 'n_prelim', value: 1087, tolerance: 0 }, { key: 'n_worst', value: 2401, tolerance: 0 }]) },
      steps: [P('"Trên 40" ⇒ các giá trị 44, 48, 52 (không tính 40): $x=8+3+2=13$, $\\hat p=0{,}13$; $n\\hat p=13\\ge5$ ✓.'),
        P('$z_{0{,}005}=2{,}5758$; $\\varepsilon=2{,}5758\\sqrt{\\dfrac{0{,}13\\cdot0{,}87}{100}}\\approx0{,}0866$ ⇒ $0{,}0434\\le p\\le0{,}2166$.'),
        P('Cỡ mẫu (95%, $\\varepsilon=0{,}02$): cách 1 với $\\hat p=0{,}13$: $n\\ge\\dfrac{1{,}96^2\\cdot0{,}13\\cdot0{,}87}{0{,}02^2}=1086{,}2\\Rightarrow n=1087$. Cách 2 ($p=0{,}5$): $n\\ge\\dfrac{1{,}96^2}{4\\cdot0{,}02^2}=2401$.')],
      pitfalls: ['<p>Vì $\\hat p=0{,}13$ xa 0,5 nên theo slide nên dùng cách 1 (1087); nêu thêm cách 2 để an toàn.</p>'] }),
  ]);
})();
