/* Bài 5.3 — So sánh tham số của hai tổng thể (slide 5.3).
   Bài tập 2025: 5.17–5.28, 5.30f. Số liệu kiểm chứng: verify/ch5.py → verify/results/ch5.json.
   Quy ước theo slide: σ biết hoặc cả hai n ≥ 30 → z; mẫu nhỏ → giả thiết (H) σ₁²=σ₂² rồi t gộp (df = n₁+n₂−2);
   ghép cặp → quy về một mẫu của hiệu d. Máy tính: Casio fx-580VN X. */
(function () {
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const chk = (stat, crit, reject, extra) => [
    { key: 'stat', value: stat, tolerance: 0.0005 },
    { key: 'crit', value: crit, tolerance: 0.0005 },
    { key: 'reject', value: reject, tolerance: 0 }].concat(extra || []);
  const CASIO_RAW = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> MENU → Thống kê → thống kê 1 biến; nhập số liệu của <strong>một mẫu</strong> vào cột $x$, AC → OPTN → Tính toán 1 biến để đọc $\bar x$ và $s_x$ (chia $n-1$). Làm lại cho mẫu còn lại (xóa dữ liệu cũ trước). Không dùng $\sigma_x$.</p>` };
  const CASIO_PAIR = { tested: false, text: String.raw`<p><em>Casio fx-580VN X:</em> tính sẵn các hiệu $d_i=x_i-y_i$ rồi nhập $d_i$ vào cột $x$ của thống kê 1 biến, đọc $\bar d$ và $s_d$ (chia $n-1$). Sau đó là kiểm định <em>một</em> kỳ vọng với $\mu_0=0$.</p>` };
  const ex = (o) => Object.assign({ chapter: 5, lesson: '5.3', kind: 'open', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '5.3', chapter: 5, title: 'So sánh tham số của hai tổng thể',
    note: 'Slide 5.3, Ví dụ 16 đặt cặp H₁: σ₁² < σ₂² nhưng lại dùng miền bác bỏ một phía phải; ở đây dùng kiểm định F hai phía (H₁: σ₁² ≠ σ₂²) như bảng tóm tắt của slide. Các số của Ví dụ 11, 12, 13, 15, 17, 18 đã được tính lại và khớp. Phần so sánh hai phương sai chỉ cần biết cách dùng để kiểm tra giả thiết σ₁² = σ₂².',
    summary: String.raw`
<p>Đề thi so sánh hai nhóm (hai máy, hai phương pháp, hai vùng…). Câu hỏi đầu tiên luôn là: <strong>hai mẫu độc lập hay ghép cặp?</strong></p>
<h3>1. Nhận dạng: độc lập hay ghép cặp</h3>
<ul>
<li><strong>Ghép cặp</strong>: cùng một đối tượng được đo hai lần, hoặc mỗi mảnh ruộng chia hai nửa, mỗi lọ hóa chất cân bằng hai cân. Số liệu có <em>cùng số lượng</em> và <em>đi theo từng cặp</em> (bài 5.23, 5.24).</li>
<li><strong>Độc lập</strong>: hai nhóm đối tượng khác nhau, cỡ mẫu $n_1,n_2$ có thể khác nhau (đa số bài còn lại).</li>
</ul>
<h3>2. Hai kỳ vọng, mẫu độc lập</h3>
<div class="table-wrap"><table>
<thead><tr><th>Điều kiện</th><th>Tiêu chuẩn</th><th>Tra bảng</th></tr></thead>
<tbody>
<tr><td>$\sigma_1,\sigma_2$ đã biết</td><td>$Z_0=\dfrac{\bar X_1-\bar X_2-\Delta_0}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}$</td><td>$z$</td></tr>
<tr><td>$\sigma_1,\sigma_2$ chưa biết, <strong>$n_1\ge30$ và $n_2\ge30$</strong></td><td>$Z_0=\dfrac{\bar X_1-\bar X_2-\Delta_0}{\sqrt{S_1^2/n_1+S_2^2/n_2}}$</td><td>$z$</td></tr>
<tr><td>Mẫu nhỏ, chuẩn, giả thiết $\sigma_1^2=\sigma_2^2$</td><td>$T_0=\dfrac{\bar X_1-\bar X_2-\Delta_0}{S_p\sqrt{1/n_1+1/n_2}}$</td><td>$t_{\cdot;n_1+n_2-2}$</td></tr>
</tbody></table></div>
<p>Thường $\Delta_0=0$ ($H_0:\mu_1=\mu_2$). <strong>Cách đặt nhãn:</strong> chọn mẫu 1, mẫu 2 sao cho $H_1$ khớp với câu hỏi của đề, ví dụ "công ty II bán nhiều hơn công ty I" thì đặt $\mu_1$ là công ty I và $H_1:\mu_1<\mu_2$.</p>
<p>Với mẫu nhỏ, nếu đề <em>không nói</em> hai phương sai bằng nhau thì kiểm tra trước bằng kiểm định F hai phía ($H_0:\sigma_1^2=\sigma_2^2$); chấp nhận thì dùng t gộp.</p>
<h3>3. Hai kỳ vọng, mẫu ghép cặp</h3>
<p>Tính $d_i=x_i-y_i$, rồi kiểm định <em>một kỳ vọng</em> $H_0:\mu_d=0$ bằng $T_0=\dfrac{\bar d}{s_d/\sqrt n}\sim t(n-1)$ (nếu $n\ge30$ thì dùng $z$).</p>
<h3>4. Hai tỷ lệ</h3>
<p>$Z_0=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)(1/n_1+1/n_2)}}$ với $\hat p=\dfrac{x_1+x_2}{n_1+n_2}$ (tỷ lệ gộp). Điều kiện: $n_i\hat p_i\ge5$ và $n_i(1-\hat p_i)\ge5$ với cả hai mẫu.</p>`,
    formulas: [
      { name: 'Hai kỳ vọng, σ biết', tex: String.raw`Z_0=\dfrac{(\bar x_1-\bar x_2)-\Delta_0}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}`, when: 'Đề cho độ lệch chuẩn của <em>tổng thể</em> mỗi bên.' },
      { name: 'Hai kỳ vọng, n₁, n₂ ≥ 30', tex: String.raw`Z_0=\dfrac{(\bar x_1-\bar x_2)-\Delta_0}{\sqrt{s_1^2/n_1+s_2^2/n_2}}`, when: 'Cả hai mẫu từ 30 trở lên; thay $\\sigma$ bằng $s$.' },
      { name: 'Hai kỳ vọng, mẫu nhỏ (t gộp)', tex: String.raw`T_0=\dfrac{(\bar x_1-\bar x_2)-\Delta_0}{s_p\sqrt{\frac1{n_1}+\frac1{n_2}}},\ \ s_p^2=\dfrac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}`, when: 'Ít nhất một mẫu $<30$, tổng thể chuẩn, $\\sigma_1^2=\\sigma_2^2$; $df=n_1+n_2-2$.' },
      { name: 'Miền bác bỏ (z hoặc t)', tex: String.raw`\begin{array}{ll}H_1:\mu_1-\mu_2\ne\Delta_0 & (-\infty;-c_{\alpha/2})\cup(c_{\alpha/2};+\infty)\\ H_1:\mu_1-\mu_2>\Delta_0 & (c_\alpha;+\infty)\\ H_1:\mu_1-\mu_2<\Delta_0 & (-\infty;-c_\alpha)\end{array}`, when: '$c$ là $z$ hoặc $t_{\\cdot;n_1+n_2-2}$ tùy tiêu chuẩn.' },
      { name: 'Hai phương sai bằng nhau? (kiểm định F)', tex: String.raw`F_0=\dfrac{s_1^2}{s_2^2}\sim F(n_1-1;n_2-1),\quad W_\alpha=(0;F_{1-\alpha/2})\cup(F_{\alpha/2};+\infty)`, when: 'Kiểm tra giả thiết $\\sigma_1^2=\\sigma_2^2$ trước khi dùng t gộp, khi đề không cho sẵn.' },
      { name: 'Mẫu ghép cặp', tex: String.raw`T_0=\dfrac{\bar d}{s_d/\sqrt n}\sim t(n-1),\qquad d_i=x_i-y_i`, when: 'Cùng đối tượng/cặp đo hai lần: quy về một mẫu của hiệu $d$.' },
      { name: 'Hai tỷ lệ', tex: String.raw`Z_0=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)\left(\frac1{n_1}+\frac1{n_2}\right)}},\ \ \hat p=\dfrac{x_1+x_2}{n_1+n_2}`, when: 'So sánh hai tỷ lệ, mẫu lớn ($n_i\\hat p_i\\ge5$, $n_i(1-\\hat p_i)\\ge5$). Miền bác bỏ như hàng z.' },
    ],
    examples: [
      { title: 'Ví dụ 11 (slide): σ biết, một phía — sơn lót',
        problem: String.raw`<p>Thời gian khô của sơn lót phân phối chuẩn, $\sigma=8$ phút, không đổi khi thêm thành phần mới. Công thức I (tiêu chuẩn) 10 mẫu: $\bar x_1=121$ phút; công thức II (thành phần mới) 10 mẫu: $\bar x_2=112$ phút. Mức 5%: thành phần mới có làm giảm thời gian khô không?</p>`,
        solution: String.raw`<ol><li>$H_0:\mu_1=\mu_2;\ H_1:\mu_1>\mu_2$ (công thức II khô nhanh hơn ⇒ $\mu_2$ nhỏ hơn).</li>
<li>$\sigma_1=\sigma_2=8$: $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}\sim N(0;1)$.</li>
<li>$z_{0{,}05}=1{,}645$; $W_\alpha=(1{,}645;+\infty)$.</li>
<li>$z_0=\dfrac{121-112}{\sqrt{64/10+64/10}}\approx2{,}5156$.</li>
<li>$z_0\in W_\alpha$: bác bỏ $H_0$; thành phần mới làm giảm thời gian khô.</li></ol>` },
      { title: 'Ví dụ 12 (slide): hai mẫu lớn, hai phía — máy cắt kim loại',
        problem: String.raw`<p>Mỗi máy lấy 31 thanh. Máy I: $\bar x_1=12$ cm, $s_1=1{,}2$. Máy II: $\bar x_2=12{,}3$ cm, $s_2=1{,}4$. Mức 1%: chiều dài do hai máy sản xuất có như nhau không?</p>`,
        solution: String.raw`<ol><li>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$.</li>
<li>$n_1=n_2=31\ge30$: $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{S_1^2/n_1+S_2^2/n_2}}$.</li>
<li>$z_{0{,}005}=2{,}576$; $W_\alpha=(-\infty;-2{,}576)\cup(2{,}576;+\infty)$.</li>
<li>$z_0=\dfrac{12-12{,}3}{\sqrt{1{,}44/31+1{,}96/31}}\approx-0{,}9059$.</li>
<li>$z_0\notin W_\alpha$: chưa có cơ sở bác bỏ $H_0$; có thể coi chiều dài như nhau.</li></ol>` },
      { title: 'Ví dụ 13 (slide): mẫu nhỏ, t gộp — chất xúc tác',
        problem: String.raw`<p>Năng suất với chất xúc tác I: 91,50; 94,18; 92,18; 95,39; 91,79; 89,07; 94,72; 89,21. Chất xúc tác II: 89,19; 90,95; 90,46; 93,21; 97,19; 97,04; 91,07; 92,75. Chuẩn, phương sai bằng nhau, $\alpha=5\%$. Năng suất trung bình có khác nhau không?</p>`,
        solution: String.raw`<ol><li>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$.</li>
<li>$n_1=n_2=8<30$, giả thiết (H): $T_0=\dfrac{\bar X_1-\bar X_2}{S_p\sqrt{1/n_1+1/n_2}}\sim t(14)$.</li>
<li>$t_{0{,}025;14}=2{,}145$; $W_\alpha=(-\infty;-2{,}145)\cup(2{,}145;+\infty)$.</li>
<li>$\bar x_1=92{,}255$, $s_1=2{,}385$; $\bar x_2=92{,}733$, $s_2=2{,}9835$; $s_p^2\approx7{,}2947$; $t_0=\dfrac{92{,}255-92{,}733}{\sqrt{7{,}2947}\sqrt{1/8+1/8}}\approx-0{,}3536$.</li>
<li>$t_0\notin W_\alpha$: chưa đủ bằng chứng để nói hai chất xúc tác cho năng suất trung bình khác nhau.</li></ol>` },
      { title: 'Ví dụ 15 (slide): mẫu ghép cặp — hai chế độ chăm bón',
        problem: String.raw`<p>8 mảnh ruộng, mỗi mảnh chia hai nửa. Nửa 1 (phương pháp I): 5; 20; 16; 22; 24; 14; 18; 20. Nửa 2 (phương pháp II): 15; 22; 14; 25; 29; 16; 20; 24. Năng suất chuẩn, $\alpha=1\%$. Hai chế độ có giống nhau không?</p>`,
        solution: String.raw`<ol><li>Ghép cặp (cùng mảnh ruộng). $d_i=x_i-y_i$: $-10;-2;2;-3;-5;-2;-2;-4$. $H_0:\mu_d=0;\ H_1:\mu_d\ne0$.</li>
<li>$n=8$: $T_0=\dfrac{\bar d}{s_d/\sqrt n}\sim t(7)$; $t_{0{,}005;7}=3{,}499$.</li>
<li>$W_\alpha=(-\infty;-3{,}499)\cup(3{,}499;+\infty)$.</li>
<li>$\bar d=-3{,}25$, $s_d\approx3{,}4122$: $t_0=\dfrac{-3{,}25}{3{,}4122/\sqrt8}\approx-2{,}694$.</li>
<li>$t_0\notin W_\alpha$: chưa có cơ sở bác bỏ $H_0$; có thể coi hai chế độ cho kết quả như nhau ở mức 1%.</li></ol>` },
      { title: 'Ví dụ 17 (slide): hai tỷ lệ — kho đồ hộp',
        problem: String.raw`<p>Kho I: lấy 1000 hộp, 20 hộp hỏng. Kho II: lấy 900 hộp, 30 hộp hỏng. Mức 5%: chất lượng bảo quản của hai kho có thực sự giống nhau không?</p>`,
        solution: String.raw`<ol><li>$H_0:p_1=p_2;\ H_1:p_1\ne p_2$. Điều kiện: $20,980,30,870\ge5$ ✓.</li>
<li>$\hat p=\dfrac{20+30}{1000+900}=\dfrac1{38}$; $Z_0=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)(1/n_1+1/n_2)}}$.</li>
<li>$W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</li>
<li>$z_0=\dfrac{1/50-1/30}{\sqrt{\frac1{38}\cdot\frac{37}{38}\left(\frac1{1000}+\frac1{900}\right)}}\approx-1{,}8129$.</li>
<li>$z_0\notin W_\alpha$: chưa có cơ sở bác bỏ $H_0$; chất lượng bảo quản của hai kho như nhau.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '5.17', source: { ref: 'Bài tập 5.17' }, tag: 'ht-2mean-z', difficulty: 1,
      prompt: String.raw`<p>Hai công thức nhiên liệu động cơ được thử để đo chỉ số octan. Phương sai của công thức I là $\sigma_1^2=(1{,}5)^2$, của công thức II là $\sigma_2^2=(1{,}3)^2$. Chọn ngẫu nhiên $n_1=15$ mẫu công thức I và $n_2=18$ mẫu công thức II được $\bar x_1=89{,}7$ và $\bar x_2=91{,}5$. Chỉ số octan chuẩn. Mức 5%: công thức I có chỉ số octan ít hơn công thức II không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx-3{,}6448$, $W_\alpha=(-\infty;-1{,}645)$ ⇒ bác bỏ $H_0$: công thức I có chỉ số octan thấp hơn công thức II.</p>`, checks: chk(-3.6448, 1.6449, 1) },
      steps: [String.raw`<p>"Công thức I ít hơn II" → $H_0:\mu_1=\mu_2;\ H_1:\mu_1<\mu_2$.</p>`,
        String.raw`<p>Đề cho <em>phương sai</em> $\sigma_1^2,\sigma_2^2$ ⇒ σ biết: $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}$.</p>`,
        String.raw`<p>$z_{0{,}05}=1{,}645$; $W_\alpha=(-\infty;-1{,}645)$.</p>`,
        String.raw`<p>$z_0=\dfrac{89{,}7-91{,}5}{\sqrt{1{,}5^2/15+1{,}3^2/18}}\approx-3{,}6448$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: chỉ số octan của công thức I thấp hơn công thức II.</p>`] }),

    ex({ id: '5.18', source: { ref: 'Bài tập 5.18' }, tag: 'ht-2mean-z', difficulty: 1,
      prompt: String.raw`<p>Nhà máy I: 100 thiết bị, tuổi thọ trung bình 1658 giờ, độ lệch chuẩn mẫu 123 giờ. Nhà máy II: 110 thiết bị, trung bình 1717 giờ, độ lệch chuẩn mẫu 107 giờ. Mức 1%: có thực sự tuổi thọ trung bình của nhà máy II lớn hơn nhà máy I không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx-3{,}692$, $W_\alpha=(-\infty;-2{,}3263)$ ⇒ bác bỏ $H_0$: tuổi thọ trung bình của nhà máy II lớn hơn.</p>`, checks: chk(-3.692, 2.3263, 1) },
      steps: [String.raw`<p>Đặt mẫu 1 = nhà máy I, mẫu 2 = nhà máy II. "II lớn hơn I" ⇒ $\mu_1<\mu_2$: $H_0:\mu_1=\mu_2;\ H_1:\mu_1<\mu_2$.</p>`,
        String.raw`<p>$n_1=100$, $n_2=110$, đều $\ge30$ ⇒ $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{S_1^2/n_1+S_2^2/n_2}}$.</p>`,
        String.raw`<p>$\alpha=1\%$ một phía: $z_{0{,}01}=2{,}3263$; $W_\alpha=(-\infty;-2{,}3263)$.</p>`,
        String.raw`<p>$z_0=\dfrac{1658-1717}{\sqrt{123^2/100+107^2/110}}\approx-3{,}692$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: tuổi thọ trung bình của thiết bị nhà máy II lớn hơn nhà máy I.</p>`] }),

    ex({ id: '5.19', source: { ref: 'Bài tập 5.19' }, tag: 'ht-2mean-z', difficulty: 1,
      prompt: String.raw`<p>Hai máy cắt thanh thép, mỗi máy lấy 35 thanh. Máy 1: trung bình 11,7 m, độ lệch chuẩn mẫu hiệu chỉnh 0,12 m. Máy 2: trung bình 11,6 m, độ lệch chuẩn 0,14 m. Chiều dài chuẩn, phương sai như nhau. Mức 5%: chiều dài thanh thép do hai máy sản xuất có khác nhau không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx3{,}2084$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$ ⇒ bác bỏ $H_0$: chiều dài khác nhau.</p>`, checks: chk(3.2084, 1.96, 1) },
      steps: [String.raw`<p>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$.</p>`,
        String.raw`<p>$n_1=n_2=35\ge30$ ⇒ dùng $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{S_1^2/n_1+S_2^2/n_2}}$ (quy tắc mẫu lớn của slide).</p>`,
        String.raw`<p>$W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{11{,}7-11{,}6}{\sqrt{0{,}12^2/35+0{,}14^2/35}}\approx3{,}2084$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: chiều dài thanh thép do hai máy sản xuất khác nhau.</p>`],
      pitfalls: ['<p>Đề nói "phương sai như nhau" nhưng $n_1,n_2\\ge30$ nên không bắt buộc dùng t gộp. Với $n_1=n_2$ thống kê t gộp bằng đúng $z_0$ ($3{,}2084$), chỉ khác giá trị tới hạn ($t_{0{,}025;68}=1{,}9955$): kết luận không đổi.</p>'] }),

    ex({ id: '5.20', source: { ref: 'Bài tập 5.20' }, tag: 'ht-2mean-t', difficulty: 2,
      prompt: String.raw`<p>Số lượng sản phẩm bán ra mỗi ngày: công ty I khảo sát $n_1=11$ ngày, trung bình 237, độ lệch chuẩn mẫu hiệu chỉnh 23; công ty II khảo sát $n_2=18$ ngày, trung bình 247, độ lệch chuẩn 27. Số lượng bán chuẩn, cùng phương sai. Mức 1%: lượng hàng bán ra của công ty II có nhiều hơn công ty I không?</p>`,
      answer: { final: String.raw`<p>$s_p^2\approx654{,}93$, $t_0\approx-1{,}021$, $W_\alpha=(-\infty;-2{,}4727)$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận công ty II bán nhiều hơn.</p>`, checks: chk(-1.021, 2.4727, 0) },
      steps: [String.raw`<p>Mẫu 1 = công ty I, mẫu 2 = công ty II. "II nhiều hơn I" ⇒ $H_0:\mu_1=\mu_2;\ H_1:\mu_1<\mu_2$.</p>`,
        String.raw`<p>$n_1=11<30$, đề cho phương sai bằng nhau ⇒ $T_0\sim t(n_1+n_2-2)=t(27)$; $t_{0{,}01;27}=2{,}4727$, $W_\alpha=(-\infty;-2{,}4727)$.</p>`,
        String.raw`<p>$s_p^2=\dfrac{10\cdot23^2+17\cdot27^2}{27}\approx654{,}93$, $s_p\approx25{,}59$.</p>`,
        String.raw`<p>$t_0=\dfrac{237-247}{25{,}59\sqrt{1/11+1/18}}\approx-1{,}021$.</p>`,
        String.raw`<p>$t_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: số liệu chưa đủ chứng tỏ công ty II bán nhiều hơn công ty I (mức 1%).</p>`],
      pitfalls: ['<p>Quên độ tự do $n_1+n_2-2$ (không phải $n_1+n_2$ hay $n-1$).</p>'] }),

    ex({ id: '5.21', source: { ref: 'Bài tập 5.21' }, tag: 'ht-2mean-t', difficulty: 3,
      prompt: String.raw`<p>Trọng lượng (kg) của trái cây loại A ở hai vùng. Vùng I (25 trái): 2,0; 2,0; 1,8; 1,9; 1,7; 1,5; 1,9; 2,0; 1,8; 1,6; 1,8; 1,7; 1,6; 1,7; 2,1; 1,5; 1,7; 2,0; 1,8; 1,7; 1,5; 1,6; 1,6; 1,7; 1,7. Vùng II (22 trái): 1,5; 1,4; 1,5; 1,6; 1,1; 1,7; 1,4; 1,7; 1,4; 1,4; 1,7; 1,1; 1,5; 1,2; 2,0; 1,6; 1,2; 1,3; 1,5; 1,7; 1,9; 1,0. Trọng lượng trung bình của hai vùng có khác nhau đáng kể không? Mức 5%.</p>`,
      answer: { final: String.raw`<p>Kiểm tra phương sai: $f_0\approx0{,}4498\in(0{,}4327;\,2{,}3675)$ ⇒ chấp nhận $\sigma_1^2=\sigma_2^2$. Sau đó $t_0\approx4{,}459$, $t_{0{,}025;45}=2{,}0141$ ⇒ bác bỏ $H_0$: trọng lượng trung bình khác nhau.</p>`,
        checks: chk(4.459, 2.0141, 1, [{ key: 'f0', value: 0.4498, tolerance: 0.0005 }, { key: 'fL', value: 0.4327, tolerance: 0.0005 }, { key: 'fU', value: 2.3675, tolerance: 0.0005 }, { key: 'f_reject', value: 0, tolerance: 0 }]) },
      casio: CASIO_RAW,
      steps: [String.raw`<p>Bấm máy từng mẫu: vùng I $n_1=25$, $\bar x_1=1{,}756$, $s_1\approx0{,}1734$; vùng II $n_2=22$, $\bar x_2\approx1{,}4727$, $s_2\approx0{,}2585$.</p>`,
        String.raw`<p><strong>Bước kiểm tra giả thiết (H)</strong> (đề không cho phương sai bằng nhau): $H_0:\sigma_1^2=\sigma_2^2;\ H_1:\sigma_1^2\ne\sigma_2^2$, $F_0=\dfrac{s_1^2}{s_2^2}\approx0{,}4498$. Với $\alpha=5\%$: $W=(0;\,0{,}4327)\cup(2{,}3675;+\infty)$ (với $F_{0{,}025;24;21}=2{,}3675$). $F_0\notin W$ ⇒ chấp nhận hai phương sai bằng nhau.</p>`,
        String.raw`<p>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$. Cả hai mẫu đều nhỏ hơn 30 ($n_1=25$, $n_2=22$) và (H) đã được chấp nhận ⇒ dùng t gộp: $df=25+22-2=45$, $t_{0{,}025;45}=2{,}0141$.</p>`,
        String.raw`<p>$s_p^2=\dfrac{24\cdot0{,}1734^2+21\cdot0{,}2585^2}{45}\approx0{,}0472$; $t_0=\dfrac{1{,}756-1{,}4727}{\sqrt{0{,}0472}\sqrt{1/25+1/22}}\approx4{,}459$.</p>`,
        String.raw`<p>$|t_0|>2{,}0141$ ⇒ bác bỏ $H_0$: trọng lượng trung bình của trái cây hai vùng khác nhau.</p>`],
      pitfalls: ['<p>Không nên bỏ bước F khi đề không nói rõ hai phương sai bằng nhau và mẫu nhỏ.</p>', '<p>Kết quả F ($0{,}4498$) khá sát biên dưới $0{,}4327$: giữ đủ chữ số khi tính $s_1,s_2$.</p>'] }),

    ex({ id: '5.22', source: { ref: 'Bài tập 5.22' }, tag: 'ht-2mean-t', difficulty: 3,
      prompt: String.raw`<p>Thời gian tự học một tuần (giờ). Lớp A (12 sinh viên): 18; 15; 24; 23; 30; 12; 15; 24; 35; 30; 18; 20. Lớp B (15 sinh viên): 19; 18; 24; 25; 30; 36; 28; 25; 30; 12; 14; 28; 22; 28; 20. Mức 5%: thời gian tự học của hai lớp có thực chất như nhau không?</p>`,
      answer: { final: String.raw`<p>$f_0\approx1{,}163\in(0{,}2977;\,3{,}0946)$ ⇒ chấp nhận phương sai bằng nhau. $t_0\approx-0{,}7422$, $t_{0{,}025;25}=2{,}0595$ ⇒ chưa có cơ sở bác bỏ $H_0$: thời gian tự học trung bình như nhau.</p>`,
        checks: chk(-0.7422, 2.0595, 0, [{ key: 'f0', value: 1.163, tolerance: 0.0005 }, { key: 'fL', value: 0.2977, tolerance: 0.0005 }, { key: 'fU', value: 3.0946, tolerance: 0.0005 }, { key: 'f_reject', value: 0, tolerance: 0 }]) },
      casio: CASIO_RAW,
      steps: [String.raw`<p>Bấm máy: lớp A $n_1=12$, $\bar x_1=22$, $s_1\approx7{,}0065$; lớp B $n_2=15$, $\bar x_2\approx23{,}9333$, $s_2\approx6{,}4969$.</p>`,
        String.raw`<p>Kiểm tra (H): $F_0=\dfrac{s_1^2}{s_2^2}\approx1{,}163$; $W=(0;\,0{,}2977)\cup(3{,}0946;+\infty)$ ($F_{0{,}025;11;14}=3{,}0946$). $F_0\notin W$ ⇒ chấp nhận $\sigma_1^2=\sigma_2^2$.</p>`,
        String.raw`<p>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$; $n_1,n_2<30$ ⇒ t gộp, $df=12+15-2=25$, $t_{0{,}025;25}=2{,}0595$.</p>`,
        String.raw`<p>$s_p^2=\dfrac{11\cdot7{,}0065^2+14\cdot6{,}4969^2}{25}\approx45{,}2373$; $t_0=\dfrac{22-23{,}9333}{\sqrt{45{,}2373}\sqrt{1/12+1/15}}\approx-0{,}7422$.</p>`,
        String.raw`<p>$|t_0|<2{,}0595$ ⇒ chưa có cơ sở bác bỏ $H_0$: thời gian tự học của hai lớp như nhau ở mức 5%.</p>`] }),

    ex({ id: '5.23', source: { ref: 'Bài tập 5.23' }, tag: 'ht-2mean-paired', difficulty: 2,
      prompt: String.raw`<p>So sánh hai chế độ bón phân: chia 10 mảnh ruộng, mỗi mảnh thành hai nửa có điều kiện tương đối như nhau; nửa I bón phân phương pháp I, nửa II phương pháp II. Năng suất (kg/sào):</p>` +
        tbl(['Mảnh', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], [['Nửa I', '24', '14', '18', '20', '21', '19', '16', '18', '20', '23'], ['Nửa II', '16', '20', '24', '23', '25', '15', '22', '24', '25', '29']]) +
        String.raw`<p>Năng suất chuẩn. Mức 1%: hai chế độ bón phân có giống nhau không?</p>`,
      answer: { final: String.raw`<p>$\bar d=-3$, $s_d\approx4{,}9441$, $t_0\approx-1{,}9188$, $t_{0{,}005;9}=3{,}2498$ ⇒ chưa có cơ sở bác bỏ $H_0$: hai chế độ bón phân cho năng suất như nhau.</p>`, checks: chk(-1.9188, 3.2498, 0) },
      casio: CASIO_PAIR,
      steps: [String.raw`<p>Mỗi mảnh có hai nửa ⇒ <strong>ghép cặp</strong>. $d_i=x_i-y_i$ (I − II): $8;-6;-6;-3;-4;4;-6;-6;-5;-6$.</p>`,
        String.raw`<p>$H_0:\mu_d=0;\ H_1:\mu_d\ne0$; $T_0=\dfrac{\bar d}{s_d/\sqrt n}\sim t(9)$; $t_{0{,}005;9}=3{,}2498$.</p>`,
        String.raw`<p>$\bar d=-3$, $s_d\approx4{,}9441$ ⇒ $t_0=\dfrac{-3}{4{,}9441/\sqrt{10}}\approx-1{,}9188$.</p>`,
        String.raw`<p>$|t_0|<3{,}2498$ ⇒ chưa có cơ sở bác bỏ $H_0$: hai chế độ bón phân giống nhau ở mức 1%.</p>`],
      pitfalls: ['<p>Dùng t hai mẫu độc lập cho dữ liệu ghép cặp là sai và cho kết quả khác: phải trừ từng cặp trước.</p>'] }),

    ex({ id: '5.24', source: { ref: 'Bài tập 5.24' }, tag: 'ht-2mean-paired', difficulty: 2,
      prompt: String.raw`<p>12 lọ hóa chất được cân bởi hai cân khác nhau (gam):</p>` +
        tbl(['Cân I', '0,5', '1', '2,5', '3', '4', '5', '0,7', '0,9', '1,5', '2,3', '3,4', '4,5'], [['Cân II', '1', '1,5', '2', '2', '2,5', '3', '1,8', '1,7', '2,2', '2,4', '4,5', '3,1']]) +
        String.raw`<p>Cân nặng chuẩn. Mức 5%: hai cân có cân khác nhau không?</p>`,
      answer: { final: String.raw`<p>$\bar d\approx0{,}1333$, $s_d\approx1{,}0999$, $t_0\approx0{,}4199$, $t_{0{,}025;11}=2{,}201$ ⇒ chưa có cơ sở bác bỏ $H_0$: hai cân không khác nhau.</p>`, checks: chk(0.4199, 2.201, 0) },
      casio: CASIO_PAIR,
      steps: [String.raw`<p>Cùng 12 lọ cân bằng hai cân ⇒ <strong>ghép cặp</strong>. $d_i$ = (Cân I − Cân II):</p><p>$$-0{,}5;\ -0{,}5;\ 0{,}5;\ 1;\ 1{,}5;\ 2;\ -1{,}1;\ -0{,}8;\ -0{,}7;\ -0{,}1;\ -1{,}1;\ 1{,}4$$</p>`,
        String.raw`<p>$H_0:\mu_d=0;\ H_1:\mu_d\ne0$; $T_0\sim t(11)$; $t_{0{,}025;11}=2{,}201$.</p>`,
        String.raw`<p>$\bar d\approx0{,}1333$, $s_d\approx1{,}0999$ ⇒ $t_0=\dfrac{0{,}1333}{1{,}0999/\sqrt{12}}\approx0{,}4199$.</p>`,
        String.raw`<p>$|t_0|<2{,}201$ ⇒ chưa có cơ sở bác bỏ $H_0$: hai cân cho kết quả như nhau.</p>`] }),

    ex({ id: '5.25', source: { ref: 'Bài tập 5.25' }, tag: 'ht-2prop', difficulty: 2,
      prompt: String.raw`<p>Hãng nước giải khát A khảo sát công thức cũ: 600 người uống thử có 132 người thích. Công thức mới: 400 người uống thử có 91 người thích. Mức 1%: công thức mới có làm tăng tỷ lệ người ưa thích không?</p>`,
      answer: { final: String.raw`<p>$\hat p_1=0{,}2275$, $\hat p_2=0{,}22$, $\hat p=0{,}223$, $z_0\approx0{,}2791$, $z_{0{,}01}=2{,}3263$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận công thức mới làm tăng tỷ lệ ưa thích.</p>`, checks: chk(0.2791, 2.3263, 0) },
      steps: [String.raw`<p>Đặt mẫu 1 = công thức <em>mới</em> ($n_1=400$, $x_1=91$), mẫu 2 = công thức cũ ($n_2=600$, $x_2=132$). "Mới làm tăng" ⇒ $H_0:p_1=p_2;\ H_1:p_1>p_2$.</p>`,
        String.raw`<p>Điều kiện: $n_1\hat p_1=91$, $n_1(1-\hat p_1)=309$, $n_2\hat p_2=132$, $n_2(1-\hat p_2)=468$ đều $\ge5$ ✓.</p>`,
        String.raw`<p>$\hat p=\dfrac{91+132}{400+600}=0{,}223$; $W_\alpha=(2{,}3263;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{0{,}2275-0{,}22}{\sqrt{0{,}223\cdot0{,}777\,(1/400+1/600)}}\approx0{,}2791$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: số liệu chưa đủ chứng tỏ công thức mới được ưa thích hơn.</p>`],
      pitfalls: ['<p>Nhầm thứ tự mẫu: nếu đặt mẫu 1 là công thức cũ thì $H_1$ phải là $p_1\\lt p_2$ và $z_0$ đổi dấu.</p>'] }),

    ex({ id: '5.26', source: { ref: 'Bài tập 5.26' }, tag: 'ht-2prop', difficulty: 1,
      prompt: String.raw`<p>Kho đồ hộp I: lấy 1000 hộp thấy 20 hộp hỏng. Kho II: lấy 900 hộp thấy 30 hộp hỏng. Mức 5%: chất lượng bảo quản của hai kho có thực sự giống nhau không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx-1{,}8129$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$ ⇒ chưa có cơ sở bác bỏ $H_0$: chất lượng bảo quản của hai kho như nhau.</p>`, checks: chk(-1.8129, 1.96, 0) },
      steps: [String.raw`<p>Đây chính là Ví dụ 17 trong slide. $H_0:p_1=p_2;\ H_1:p_1\ne p_2$.</p>`,
        String.raw`<p>$\hat p_1=0{,}02$, $\hat p_2=\dfrac{30}{900}=\dfrac1{30}$, $\hat p=\dfrac{50}{1900}=\dfrac1{38}$; điều kiện mẫu lớn thỏa ($n_1\hat p_1=20$, $n_2\hat p_2=30\ge5$).</p>`,
        String.raw`<p>$z_0=\dfrac{0{,}02-1/30}{\sqrt{\frac1{38}\cdot\frac{37}{38}\left(\frac1{1000}+\frac1{900}\right)}}\approx-1{,}8129$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: có thể coi chất lượng bảo quản hai kho như nhau.</p>`] }),

    ex({ id: '5.27', source: { ref: 'Bài tập 5.27' }, tag: 'ht-2prop', difficulty: 1,
      prompt: String.raw`<p>Bệnh A điều trị bằng hai phương pháp: phương pháp I có 82/102 bệnh nhân khỏi, phương pháp II có 69/98 bệnh nhân khỏi. Mức 5%: phương pháp I có điều trị tốt hơn phương pháp II không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx1{,}6411$, $z_{0{,}05}=1{,}645$ ⇒ $z_0\notin(1{,}645;+\infty)$ nên chưa có cơ sở bác bỏ $H_0$ (kết quả sát ngưỡng).</p>`, checks: chk(1.6411, 1.6449, 0) },
      steps: [String.raw`<p>Đây là Ví dụ 18 của slide. "I tốt hơn II" ⇒ $H_0:p_1=p_2;\ H_1:p_1>p_2$.</p>`,
        String.raw`<p>$\hat p_1=\dfrac{82}{102}=\dfrac{41}{51}$, $\hat p_2=\dfrac{69}{98}$, $\hat p=\dfrac{151}{200}$; các số $82,20,69,29\ge5$ ✓.</p>`,
        String.raw`<p>$W_\alpha=(1{,}645;+\infty)$; $z_0=\dfrac{41/51-69/98}{\sqrt{\frac{151}{200}\cdot\frac{49}{200}\left(\frac1{102}+\frac1{98}\right)}}\approx1{,}6411$.</p>`,
        String.raw`<p>$1{,}6411<1{,}645$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể nói phương pháp I tốt hơn.</p>`],
      pitfalls: ['<p>$1{,}6411$ và $1{,}645$ rất gần nhau: tính đủ 4 chữ số, làm tròn sớm sẽ đổi kết luận.</p>'] }),

    ex({ id: '5.28', source: { ref: 'Bài tập 5.28' }, tag: 'ht-2prop', difficulty: 1,
      prompt: String.raw`<p>Dây chuyền I kiểm tra 1000 sản phẩm có 10 sản phẩm hỏng; dây chuyền II kiểm tra 1000 sản phẩm có 8 sản phẩm hỏng. Mức 5%: kết luận gì về tỷ lệ sản phẩm hỏng của hai dây chuyền?</p>`,
      answer: { final: String.raw`<p>$\hat p=0{,}009$, $z_0\approx0{,}4735$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$ ⇒ chưa có cơ sở bác bỏ $H_0$: tỷ lệ hỏng hai dây chuyền như nhau.</p>`, checks: chk(0.4735, 1.96, 0) },
      steps: [String.raw`<p>"Kết luận gì về tỷ lệ" (không nói hơn/kém) ⇒ hai phía: $H_0:p_1=p_2;\ H_1:p_1\ne p_2$.</p>`,
        String.raw`<p>Điều kiện: $n_1\hat p_1=10\ge5$, $n_2\hat p_2=8\ge5$, các số còn lại rất lớn ✓. $\hat p=\dfrac{10+8}{2000}=0{,}009$.</p>`,
        String.raw`<p>$z_0=\dfrac{0{,}01-0{,}008}{\sqrt{0{,}009\cdot0{,}991\cdot(1/1000+1/1000)}}\approx0{,}4735$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: không có sự khác biệt về tỷ lệ sản phẩm hỏng.</p>`] }),

    ex({ id: '5.30f', source: { ref: 'Bài tập 5.30(f)' }, tag: 'ht-2mean-z', difficulty: 3,
      prompt: String.raw`<p>(Số liệu doanh thu 100 hộ ở địa phương B như bài 5.30(d): doanh thu 20, 24, 28, 32, 36, 40, 44, 48, 52 triệu có 5, 10, 17, 25, 20, 10, 8, 3, 2 hộ.) Điều tra 200 hộ ở địa phương C năm 2019: doanh thu trung bình 37 triệu/tháng, độ lệch chuẩn mẫu 1,1 triệu. Doanh thu trung bình mặt hàng A ở C và B có như nhau không? Kết luận với độ tin cậy 95%.</p>`,
      answer: { final: String.raw`<p>$z_0\approx-5{,}0288$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$ ⇒ bác bỏ $H_0$: doanh thu trung bình ở B và C khác nhau.</p>`, checks: chk(-5.0288, 1.96, 1) },
      casio: CASIO_RAW,
      steps: [String.raw`<p>Độ tin cậy 95% ⇒ $\alpha=5\%$. Mẫu 1 = B (từ bảng: $n_1=100$, $\bar x_1=33{,}36$, $s_1\approx7{,}1964$), mẫu 2 = C ($n_2=200$, $\bar x_2=37$, $s_2=1{,}1$).</p>`,
        String.raw`<p>$H_0:\mu_1=\mu_2;\ H_1:\mu_1\ne\mu_2$. Cả hai $n\ge30$ ⇒ $Z_0=\dfrac{\bar X_1-\bar X_2}{\sqrt{S_1^2/n_1+S_2^2/n_2}}$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{33{,}36-37}{\sqrt{7{,}1964^2/100+1{,}1^2/200}}\approx-5{,}0288$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: doanh thu trung bình ở hai địa phương khác nhau (C cao hơn).</p>`],
      pitfalls: ['<p>Độ lệch chuẩn $1{,}1$ của C nhỏ hơn rất nhiều so với B ($7{,}2$): đây là dữ liệu của đề, không phải lỗi; với $n\\ge30$ vẫn dùng z.</p>'] }),
  ]);
})();
