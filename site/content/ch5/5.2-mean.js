/* Bài 5.2 — Kiểm định giả thuyết cho một tổng thể: phần KỲ VỌNG (slide 5.2).
   Bài tập 2025: 5.1–5.11, 5.29a, 5.30d, 5.30e. Số liệu kiểm chứng: verify/ch5.py → verify/results/ch5.json.
   Ký hiệu z_α, t_{α;n-1}: giá trị tới hạn phía phải (P(Z>z_α)=α). Máy tính: Casio fx-580VN X. */
(function () {
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const chk = (stat, crit, reject) => [
    { key: 'stat', value: stat, tolerance: 0.0005 },
    { key: 'crit', value: crit, tolerance: 0.0005 },
    { key: 'reject', value: reject, tolerance: 0 }];
  const CASIO_RAW = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> MENU → Thống kê → chọn thống kê 1 biến; nhập từng số liệu vào cột $x$; bấm AC rồi OPTN → Tính toán 1 biến để đọc $\bar x$ và $s_x$.</p><p><strong>Chú ý:</strong> $s_x$ là độ lệch chuẩn <em>mẫu hiệu chỉnh</em> (chia $n-1$) — dùng giá trị này. Không dùng $\sigma_x$ (chia $n$).</p>` };
  const CASIO_TABLE = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> bật cột tần số: SHIFT → SETUP → Thống kê → Tần số: Bật. MENU → Thống kê → 1 biến. Nhập <strong>giá trị giữa khoảng</strong> vào cột $x$ và số lần xuất hiện vào cột FREQ; AC → OPTN → Tính toán 1 biến để đọc $\bar x$ và $s_x$ (chia $n-1$).</p>` };
  const ex = (o) => Object.assign({ chapter: 5, lesson: '5.2', kind: 'open', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '5.2', chapter: 5, title: 'Kiểm định giả thuyết cho một tổng thể',
    note: 'Slide 5.2, Ví dụ 8 ghi s = 3,038 và t₀ = −1,4404, nhưng với đúng 16 số liệu đã liệt kê thì s ≈ 2,7999 và t₀ ≈ −1,5629. Kết luận không đổi (không bác bỏ H₀). Bài tập 2025 không có bài về phương sai; phần phương sai chỉ giới thiệu.',
    summary: String.raw`
<p>Bài này là <strong>công thức lõi của đề thi</strong>: cứ gặp "kiểm tra một khẳng định về trung bình / tỷ lệ" thì làm đúng 5 bước ở bài 5.1, chỉ khác ở bước 2 (chọn tiêu chuẩn) và bước 3 (miền bác bỏ).</p>
<h3>Chọn tiêu chuẩn cho kỳ vọng $\mu$</h3>
<div class="table-wrap"><table>
<thead><tr><th>Điều kiện</th><th>Tiêu chuẩn</th><th>Tra bảng</th></tr></thead>
<tbody>
<tr><td>$\sigma$ <strong>đã biết</strong> (tổng thể chuẩn)</td><td>$Z_0=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}$</td><td>$z_\alpha$ hoặc $z_{\alpha/2}$</td></tr>
<tr><td>$\sigma$ chưa biết, <strong>$n\ge 30$</strong></td><td>$Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$</td><td>$z_\alpha$ hoặc $z_{\alpha/2}$</td></tr>
<tr><td>$\sigma$ chưa biết, <strong>$n<30$</strong>, tổng thể chuẩn</td><td>$T_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}\sim t(n-1)$</td><td>$t_{\alpha;n-1}$ hoặc $t_{\alpha/2;n-1}$</td></tr>
</tbody></table></div>
<p>Dễ nhầm nhất: đề cho <em>độ lệch chuẩn</em> nhưng không nói đó là $\sigma$ của tổng thể hay $s$ của mẫu. Nếu đề nói "độ lệch chuẩn mẫu (hiệu chỉnh)" hoặc suy ra $s$ từ số liệu thì đó là $s$; còn "độ lệch chuẩn của tổng thể/của máy là …" thì là $\sigma$.</p>
<h3>Tỷ lệ $p$ (mẫu lớn)</h3>
<p>Dùng $Z_0=\dfrac{P-p_0}{\sqrt{p_0(1-p_0)/n}}$ khi $np_0\ge5$ và $n(1-p_0)\ge5$. Chú ý: mẫu số dùng <strong>$p_0$</strong> (giá trị giả thuyết), không dùng $\hat p$.</p>
<h3>Số liệu cho dạng bảng khoảng</h3>
<p>Lấy <strong>giá trị giữa khoảng</strong> $x_i$ làm đại diện cho mỗi nhóm có $n_i$ phần tử, rồi tính $\bar x=\dfrac1n\sum n_ix_i$ và $s^2=\dfrac1{n-1}\sum n_i(x_i-\bar x)^2$. Làm tay thì bước này dài nhất, nên bấm máy thống kê.</p>
<h3>Phương sai (giới thiệu)</h3>
<p>$\chi_0^2=\dfrac{(n-1)S^2}{\sigma_0^2}\sim\chi^2(n-1)$ khi $H_0:\sigma^2=\sigma_0^2$ đúng. Không có bài tập về phương sai trong danh sách bài tập, chỉ cần biết công thức.</p>`,
    formulas: [
      { name: 'Kỳ vọng, σ biết', tex: String.raw`Z_0=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}\sim N(0;1)`, when: 'Đề cho $\\sigma$ của tổng thể (bất kể $n$).' },
      { name: 'Kỳ vọng, σ chưa biết, n ≥ 30', tex: String.raw`Z_0=\dfrac{\bar x-\mu_0}{s/\sqrt n}\approx N(0;1)`, when: 'Không biết $\\sigma$, $n\\ge30$: thay $\\sigma$ bằng $s$.' },
      { name: 'Kỳ vọng, σ chưa biết, n < 30', tex: String.raw`T_0=\dfrac{\bar x-\mu_0}{s/\sqrt n}\sim t(n-1)`, when: 'Không biết $\\sigma$, $n<30$, tổng thể chuẩn; df $=n-1$.' },
      { name: 'Miền bác bỏ, tiêu chuẩn z', tex: String.raw`\begin{array}{ll}H_1:\mu\ne\mu_0 & (-\infty;-z_{\alpha/2})\cup(z_{\alpha/2};+\infty)\\ H_1:\mu>\mu_0 & (z_\alpha;+\infty)\\ H_1:\mu<\mu_0 & (-\infty;-z_\alpha)\end{array}`, when: 'Với tiêu chuẩn t thay $z$ bằng $t_{\\cdot;n-1}$.' },
      { name: 'Giá trị tới hạn hay dùng', tex: String.raw`z_{0{,}05}=1{,}645,\ z_{0{,}025}=1{,}96,\ z_{0{,}01}=2{,}326,\ z_{0{,}005}=2{,}576`, when: 'Hai phía mức $\\alpha$ dùng $z_{\\alpha/2}$: $\\alpha=5\\%\\Rightarrow1{,}96$; $\\alpha=1\\%\\Rightarrow2{,}576$.' },
      { name: 'Tỷ lệ (mẫu lớn)', tex: String.raw`Z_0=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}\approx N(0;1)`, when: 'Điều kiện $np_0\\ge5$ và $n(1-p_0)\\ge5$. Miền bác bỏ như hàng "tiêu chuẩn z".' },
      { name: 'Trung bình, độ lệch chuẩn từ bảng', tex: String.raw`\bar x=\dfrac1n\sum n_ix_i,\qquad s^2=\dfrac1{n-1}\sum n_i(x_i-\bar x)^2`, when: '$x_i$ là giá trị giữa khoảng. Chia $n-1$ (không phải $n$).' },
      { name: 'Phương sai (giới thiệu)', tex: String.raw`\chi_0^2=\dfrac{(n-1)s^2}{\sigma_0^2},\quad H_1:\sigma^2>\sigma_0^2\Rightarrow W_\alpha=(\chi^2_{\alpha;n-1};+\infty)`, when: 'Kiểm định độ biến động; tổng thể chuẩn.' },
    ],
    examples: [
      { title: 'Ví dụ 5 (slide): σ biết, hai phía — hãng bảo hiểm',
        problem: String.raw`<p>Hãng bảo hiểm thông báo số tiền chi trả trung bình là 17 triệu đồng. Điều tra 25 hồ sơ được trung bình 17,8 triệu. Biết số tiền chi trả có phân phối chuẩn với $\sigma=5{,}2$ triệu. Kiểm định thông báo ở mức 5%.</p>`,
        solution: String.raw`<ol><li>$H_0:\mu=17;\ H_1:\mu\ne17$ ("kiểm tra lại thông báo" nên hai phía).</li>
<li>$\sigma$ biết: $Z_0=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0;1)$.</li>
<li>$z_{0{,}025}=1{,}96$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</li>
<li>$z_0=\dfrac{17{,}8-17}{5{,}2/\sqrt{25}}\approx0{,}7692$.</li>
<li>$z_0\notin W_\alpha$: chưa có cơ sở bác bỏ thông báo của hãng.</li></ol>` },
      { title: 'Ví dụ 7 (slide): σ chưa biết, n = 40 ≥ 30 — hệ thống máy mới',
        problem: String.raw`<p>Hệ thống cũ xử lý 1500 hóa đơn/giờ. Hệ thống mới chạy thử 40 giờ: trung bình 1580 hóa đơn, độ lệch chuẩn mẫu hiệu chỉnh 215. Mức 5%: hệ thống mới có tốt hơn không?</p>`,
        solution: String.raw`<ol><li>"Tốt hơn" → $H_0:\mu=1500;\ H_1:\mu>1500$.</li>
<li>$n=40\ge30$, $\sigma$ chưa biết: $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$.</li>
<li>$z_{0{,}05}=1{,}645$; $W_\alpha=(1{,}645;+\infty)$.</li>
<li>$z_0=\dfrac{1580-1500}{215/\sqrt{40}}\approx2{,}3533$.</li>
<li>$z_0\in W_\alpha$: bác bỏ $H_0$; hệ thống mới tốt hơn hệ thống cũ ở mức ý nghĩa 5%.</li></ol>` },
      { title: 'Ví dụ 8 (slide): n = 16 < 30, dùng t — hạt giống mới',
        problem: String.raw`<p>Công ty quảng cáo năng suất trung bình 21,5 tạ/ha. Gieo thử 16 vườn: 19,2; 18,7; 22,4; 20,3; 16,8; 25,1; 17,0; 15,8; 21,0; 18,6; 23,7; 24,1; 23,4; 19,8; 21,7; 18,9. Năng suất phân phối chuẩn, $\alpha=5\%$. Quảng cáo có đúng không?</p>`,
        solution: String.raw`<ol><li>$H_0:\mu=21{,}5;\ H_1:\mu\ne21{,}5$.</li>
<li>$n=16<30$, $\sigma$ chưa biết: $T_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}\sim t(15)$.</li>
<li>$t_{0{,}025;15}=2{,}131$; $W_\alpha=(-\infty;-2{,}131)\cup(2{,}131;+\infty)$.</li>
<li>Bấm máy: $\bar x=20{,}406$, $s\approx2{,}7999$. $t_0=\dfrac{20{,}406-21{,}5}{2{,}7999/\sqrt{16}}\approx-1{,}5629$.</li>
<li>$t_0\notin W_\alpha$: chưa có cơ sở bác bỏ quảng cáo.</li></ol>
<p class="note">Slide in $s=3{,}038$ và $t_0=-1{,}4404$; số đúng với 16 số liệu trên là như đã tính ở đây. Kết luận không đổi.</p>` },
      { title: 'Ví dụ 10 (slide): tỷ lệ — bánh kẹo',
        problem: String.raw`<p>Công ty tuyên bố 1/2 số trẻ em thích bánh kẹo của công ty. Hỏi 100 trẻ có 47 em thích. Mức 5%: tuyên bố có đúng không?</p>`,
        solution: String.raw`<ol><li>$H_0:p=0{,}5;\ H_1:p\ne0{,}5$.</li>
<li>Kiểm tra mẫu lớn: $np_0=50\ge5$, $n(1-p_0)=50\ge5$. $Z_0=\dfrac{P-p_0}{\sqrt{p_0(1-p_0)/n}}$.</li>
<li>$z_{0{,}025}=1{,}96$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</li>
<li>$z_0=\dfrac{0{,}47-0{,}5}{\sqrt{0{,}5\cdot0{,}5/100}}=-0{,}6$.</li>
<li>$z_0\notin W_\alpha$: chưa có cơ sở bác bỏ tuyên bố của công ty.</li></ol>` },
      { title: 'Ví dụ 9 (slide): phương sai — đường kính sản phẩm (giới thiệu)',
        problem: String.raw`<p>Đo đường kính 12 sản phẩm được $s=0{,}3$. Nếu độ biến động (độ lệch chuẩn) lớn hơn 0,2 thì phải dừng dây chuyền. Mức 5%, có dừng không? Đường kính phân phối chuẩn.</p>`,
        solution: String.raw`<ol><li>$H_0:\sigma^2=0{,}04;\ H_1:\sigma^2>0{,}04$.</li>
<li>$\chi_0^2=\dfrac{(n-1)S^2}{\sigma_0^2}\sim\chi^2(11)$.</li>
<li>$\chi^2_{0{,}05;11}=19{,}68$; $W_\alpha=(19{,}68;+\infty)$.</li>
<li>$\chi_0^2=\dfrac{11\cdot0{,}3^2}{0{,}04}=24{,}75\in W_\alpha$.</li>
<li>Bác bỏ $H_0$: độ biến động vượt mức cho phép, cần dừng và điều chỉnh dây chuyền.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '5.1', source: { ref: 'Bài tập 5.1' }, tag: 'ht-mean-z', difficulty: 1,
      prompt: String.raw`<p>Thử nghiệm nhiệt độ nước ở một bình nước dùng năng lượng mặt trời cho biết độ lệch tiêu chuẩn là $2^\circ$F. Đo ngẫu nhiên 9 ngày thì trung bình mẫu là $98^\circ$F. Giả sử nhiệt độ nước có phân phối chuẩn. Mức ý nghĩa 5%: có thể kết luận nhiệt độ trung bình bằng $99^\circ$F hay không?</p>`,
      answer: { final: String.raw`<p>$z_0=-1{,}5$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$ ⇒ chưa có cơ sở bác bỏ $H_0$: có thể coi nhiệt độ trung bình là $99^\circ$F.</p>`, checks: chk(-1.5, 1.96, 0) },
      steps: [String.raw`<p>"Có bằng 99 không" → $H_0:\mu=99;\ H_1:\mu\ne99$ (hai phía).</p>`,
        String.raw`<p>Đề cho "độ lệch tiêu chuẩn là 2" từ các thử nghiệm trước nên là $\sigma$ <em>đã biết</em> → dùng $Z_0=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0;1)$.</p>`,
        String.raw`<p>$\alpha=0{,}05$ hai phía: $z_{0{,}025}=1{,}96$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{98-99}{2/\sqrt9}=-1{,}5$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$. Có thể coi nhiệt độ trung bình bằng $99^\circ$F ở mức 5%.</p>`] }),

    ex({ id: '5.2', source: { ref: 'Bài tập 5.2' }, tag: 'ht-mean-t', difficulty: 2,
      prompt: String.raw`<p>Thử nghiệm một cải tiến bộ chế hòa khí trên 16 xe, số km chạy được cho một lít xăng:</p>` +
        tbl(['', '', '', '', '', '', '', ''], [['20,5', '20,9', '20,3', '20,2', '20,6', '20,6', '20,5', '21,0'], ['21,1', '21,2', '20,8', '20,7', '20,6', '20,9', '20,3', '20,2']]) +
        String.raw`<p>Số km/lít phân phối chuẩn. Trước cải tiến trung bình là 20,1 km/lít. Mức 5%: cải tiến có mang lại hiệu quả đáng kể không?</p>`,
      answer: { final: String.raw`<p>$\bar x=20{,}65$, $s\approx0{,}3141$, $t_0\approx7{,}0039$; $t_{0{,}05;15}=1{,}7531$ ⇒ bác bỏ $H_0$: cải tiến có hiệu quả (tiết kiệm xăng hơn).</p>`, checks: chk(7.0039, 1.7531, 1) },
      casio: CASIO_RAW,
      steps: [String.raw`<p>"Tiết kiệm xăng hơn" = chạy được nhiều km hơn → $H_0:\mu=20{,}1;\ H_1:\mu>20{,}1$ (phải).</p>`,
        String.raw`<p>$n=16<30$, $\sigma$ chưa biết, tổng thể chuẩn → $T_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}\sim t(15)$.</p>`,
        String.raw`<p>$t_{0{,}05;15}=1{,}7531$; $W_\alpha=(1{,}7531;+\infty)$.</p>`,
        String.raw`<p>Từ 16 số liệu: $\bar x=20{,}65$, $s\approx0{,}3141$. $t_0=\dfrac{20{,}65-20{,}1}{0{,}3141/\sqrt{16}}\approx7{,}0039$.</p>`,
        String.raw`<p>$t_0\in W_\alpha$ ⇒ bác bỏ $H_0$: cải tiến kỹ thuật thực sự làm tăng số km/lít (mức 5%).</p>`],
      pitfalls: ['<p>Dùng $z_{0{,}05}=1{,}645$ thay vì $t_{0{,}05;15}$: sai vì $n<30$.</p>'] }),

    ex({ id: '5.3', source: { ref: 'Bài tập 5.3' }, tag: 'ht-mean-t', difficulty: 2,
      prompt: String.raw`<p>Định mức thời gian hoàn thành sản phẩm là 24 phút. Khảo sát 22 công nhân: trung bình 25,2 phút, độ lệch chuẩn mẫu hiệu chỉnh 2,6 phút. Thời gian hoàn thành sản phẩm phân phối chuẩn. Mức 5%: người quản lý có cần đổi định mức không?</p>`,
      answer: { final: String.raw`<p>$t_0\approx2{,}1648$, $t_{0{,}025;21}=2{,}0796$ ⇒ bác bỏ $H_0$: cần đổi định mức (kết quả sát ngưỡng).</p>`, checks: chk(2.1648, 2.0796, 1) },
      steps: [String.raw`<p>"Có cần đổi định mức không" = trung bình có khác 24 không → $H_0:\mu=24;\ H_1:\mu\ne24$.</p>`,
        String.raw`<p>$n=22<30$, $s$ cho sẵn → $T_0\sim t(21)$.</p>`,
        String.raw`<p>$t_{0{,}025;21}=2{,}0796$; $W_\alpha=(-\infty;-2{,}0796)\cup(2{,}0796;+\infty)$.</p>`,
        String.raw`<p>$t_0=\dfrac{25{,}2-24}{2{,}6/\sqrt{22}}\approx2{,}1648$.</p>`,
        String.raw`<p>$t_0\in W_\alpha$ ⇒ bác bỏ $H_0$: thời gian trung bình khác 24 phút nên cần đổi định mức.</p>`],
      pitfalls: ['<p>Kết quả sát ngưỡng ($2{,}1648$ so với $2{,}0796$): làm tròn sớm có thể đổi kết luận; giữ ít nhất 4 chữ số thập phân.</p>'] }),

    ex({ id: '5.4', source: { ref: 'Bài tập 5.4' }, tag: 'ht-mean-t', difficulty: 2,
      prompt: String.raw`<p>Mỗi thùng dầu gội có trọng lượng trung bình quy định 20 kg. Cân ngẫu nhiên 10 thùng (kg): 21,4; 19,7; 19,9; 20,6; 20,8; 20,1; 19,7; 20,3; 20,9; 20,8. Trọng lượng phân phối chuẩn. Mức 5%: quá trình sản xuất có hoạt động chính xác không?</p>`,
      answer: { final: String.raw`<p>$\bar x=20{,}42$, $s\approx0{,}5712$, $t_0\approx2{,}3254$; $t_{0{,}025;9}=2{,}2622$ ⇒ bác bỏ $H_0$: quá trình chưa hoạt động chính xác.</p>`, checks: chk(2.3254, 2.2622, 1) },
      casio: CASIO_RAW,
      steps: [String.raw`<p>"Hoạt động chính xác" = trọng lượng trung bình đúng 20 kg → $H_0:\mu=20;\ H_1:\mu\ne20$.</p>`,
        String.raw`<p>$n=10<30$, chưa biết $\sigma$ → $T_0\sim t(9)$.</p>`,
        String.raw`<p>$t_{0{,}025;9}=2{,}2622$; $W_\alpha=(-\infty;-2{,}2622)\cup(2{,}2622;+\infty)$.</p>`,
        String.raw`<p>$\bar x=20{,}42$; $s\approx0{,}5712$; $t_0=\dfrac{20{,}42-20}{0{,}5712/\sqrt{10}}\approx2{,}3254$.</p>`,
        String.raw`<p>$t_0\in W_\alpha$ ⇒ bác bỏ $H_0$: ở mức 5%, trọng lượng trung bình khác 20 kg.</p>`] }),

    ex({ id: '5.5', source: { ref: 'Bài tập 5.5' }, tag: 'ht-mean-table', difficulty: 3,
      prompt: String.raw`<p>Máy tự động đóng gạo quy định 25 kg/bao. Kiểm tra 25 bao:</p>` +
        tbl(['Trọng lượng (kg)', '24,6–24,8', '24,8–25,0', '25,0–25,2', '25,2–25,4', '25,4–25,6'], [['Số bao', '3', '7', '8', '5', '2']]) +
        String.raw`<p>(Đề ghi "tần suất" nhưng các số cộng lại bằng 25 nên là <em>số bao</em>.) Trọng lượng phân phối chuẩn. Mức 5%: trung bình có đúng quy định hay phải dừng máy điều chỉnh?</p>`,
      answer: { final: String.raw`<p>$\bar x=25{,}068$, $s\approx0{,}2286$, $t_0\approx1{,}4872$; $t_{0{,}025;24}=2{,}0639$ ⇒ chưa có cơ sở bác bỏ $H_0$: không cần dừng máy.</p>`, checks: chk(1.4872, 2.0639, 0) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>$H_0:\mu=25;\ H_1:\mu\ne25$ (so với quy định, hai phía).</p>`,
        String.raw`<p>Giá trị giữa khoảng: 24,7; 24,9; 25,1; 25,3; 25,5 với tần số 3, 7, 8, 5, 2 ($n=25$). Bấm máy: $\bar x=25{,}068$, $s\approx0{,}2286$.</p>`,
        String.raw`<p>$n=25<30$, tổng thể chuẩn → $T_0\sim t(24)$; $t_{0{,}025;24}=2{,}0639$.</p>`,
        String.raw`<p>$t_0=\dfrac{25{,}068-25}{0{,}2286/\sqrt{25}}\approx1{,}4872$.</p>`,
        String.raw`<p>$|t_0|<2{,}0639$ ⇒ chưa có cơ sở bác bỏ $H_0$: trọng lượng trung bình đúng như quy định, không phải dừng máy.</p>`] }),

    ex({ id: '5.6', source: { ref: 'Bài tập 5.6' }, tag: 'ht-mean-table', difficulty: 3, flag: 'ambiguous',
      note: 'Đề ghi các khoảng 10-12, 12-14, 14-16, 16-18, 20-22 (thiếu 18-20; tổng số công nhân 25 khớp với 5 nhóm). Mình giả định khoảng cuối là 18–20. Nếu đọc đúng như đề (20–22) thì t₀ ≈ 1,6299 và vẫn không bác bỏ H₀: kết luận không đổi.',
      prompt: String.raw`<p>Định mức thời gian hoàn thành một sản phẩm là 14 phút. Theo dõi 25 công nhân:</p>` +
        tbl(['Thời gian (phút)', '10–12', '12–14', '14–16', '16–18', '20–22 (đề ghi)'], [['Số công nhân', '3', '6', '10', '4', '2']]) +
        String.raw`<p>Thời gian phân phối chuẩn. Mức 5%: có cần thay đổi định mức không?</p>`,
      answer: { final: String.raw`<p>(Giả định nhóm cuối là 18–20.) $\bar x=14{,}68$, $s\approx2{,}2121$, $t_0\approx1{,}537$; $t_{0{,}025;24}=2{,}0639$ ⇒ chưa có cơ sở bác bỏ $H_0$: không cần đổi định mức.</p>`, checks: chk(1.537, 2.0639, 0) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>$H_0:\mu=14;\ H_1:\mu\ne14$.</p>`,
        String.raw`<p>Giá trị giữa khoảng: 11; 13; 15; 17; 19 (giả định nhóm cuối 18–20) với tần số 3, 6, 10, 4, 2 ($n=25$): $\bar x=14{,}68$, $s\approx2{,}2121$.</p>`,
        String.raw`<p>$n=25<30$ → $T_0\sim t(24)$; $t_{0{,}025;24}=2{,}0639$.</p>`,
        String.raw`<p>$t_0=\dfrac{14{,}68-14}{2{,}2121/\sqrt{25}}\approx1{,}537$.</p>`,
        String.raw`<p>$|t_0|<2{,}0639$ ⇒ chưa có cơ sở bác bỏ $H_0$; chưa cần thay đổi định mức.</p>`] }),

    ex({ id: '5.7', source: { ref: 'Bài tập 5.7' }, tag: 'ht-mean-table', difficulty: 2, flag: 'ambiguous',
      note: 'Đề ghi giá trị "2544" ở cột cuối; mình đọc là 254 (tổng số gói 8+12+20+32+16+8+4 = 100 khớp). Đây chỉ là lỗi in.',
      prompt: String.raw`<p>Gói bánh quy định 250 g trên máy tự động. Kiểm tra ngẫu nhiên 100 gói:</p>` +
        tbl(['Trọng lượng (g)', '245', '247', '248', '250', '252', '253', '2544 (đề ghi)'], [['Số gói', '8', '12', '20', '32', '16', '8', '4']]) +
        String.raw`<p>Mức 5%: có thể coi trọng lượng trung bình bằng 250 g theo quy định không?</p>`,
      answer: { final: String.raw`<p>(Đọc "2544" là 254.) $\bar x=249{,}56$, $s\approx2{,}3966$, $z_0\approx-1{,}8359$; $z_{0{,}025}=1{,}96$ ⇒ chưa có cơ sở bác bỏ $H_0$.</p>`, checks: chk(-1.8359, 1.96, 0) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>$H_0:\mu=250;\ H_1:\mu\ne250$.</p>`,
        String.raw`<p>Số liệu là các <em>giá trị rời rạc</em> kèm tần số (không có khoảng), nên nhập thẳng giá trị vào cột $x$, tần số vào FREQ ($n=100$): $\bar x=249{,}56$, $s\approx2{,}3966$.</p>`,
        String.raw`<p>$n=100\ge30$, $\sigma$ chưa biết → $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{249{,}56-250}{2{,}3966/10}\approx-1{,}8359$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: có thể coi trọng lượng trung bình là 250 g.</p>`] }),

    ex({ id: '5.8', source: { ref: 'Bài tập 5.8' }, tag: 'ht-mean-z', difficulty: 1,
      prompt: String.raw`<p>Thử nghiệm 100 lần đo điện áp đầu vào của một loại máy tính bảng, được trung bình 5,04 V, độ lệch chuẩn mẫu hiệu chỉnh 0,064 V. Mức 5%: điện áp trung bình có đúng bằng 5 V không?</p>`,
      answer: { final: String.raw`<p>$z_0=6{,}25$, $z_{0{,}025}=1{,}96$ ⇒ bác bỏ $H_0$: điện áp trung bình khác 5 V.</p>`, checks: chk(6.25, 1.96, 1) },
      steps: [String.raw`<p>$H_0:\mu=5;\ H_1:\mu\ne5$.</p>`,
        String.raw`<p>$n=100\ge30$, $s$ cho sẵn → $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{5{,}04-5}{0{,}064/\sqrt{100}}=6{,}25$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: điện áp trung bình đầu vào khác 5 V.</p>`] }),

    ex({ id: '5.9', source: { ref: 'Bài tập 5.9' }, tag: 'ht-mean-table', difficulty: 3, flag: 'ambiguous',
      note: 'Đề ghi khoảng "10-20" ở cột thứ tư; theo dãy 16-17, 17-18, 18-19, …, 20-21, 21-22 thì đây là 19–20 (tổng 100 khớp). Đây là lỗi in.',
      prompt: String.raw`<p>Định mức cũ sản xuất một sản phẩm là 20 phút. Sau cải tiến kỹ thuật, làm thử 100 sản phẩm:</p>` +
        tbl(['Thời gian (phút)', '16–17', '17–18', '18–19', '10–20 (đề ghi)', '20–21', '21–22'], [['Số sản phẩm', '6', '10', '24', '30', '18', '12']]) +
        String.raw`<p>Thời gian phân phối chuẩn. Mức 5%: cải tiến có làm giảm thời gian sản xuất một sản phẩm không?</p>`,
      answer: { final: String.raw`<p>(Đọc "10–20" là 19–20.) $\bar x=19{,}3$, $s\approx1{,}3484$, $z_0\approx-5{,}1913$; $W_\alpha=(-\infty;-1{,}645)$ ⇒ bác bỏ $H_0$: thời gian đã giảm.</p>`, checks: chk(-5.1913, 1.6449, 1) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>"Giảm bớt" → $H_0:\mu=20;\ H_1:\mu<20$ (một phía trái).</p>`,
        String.raw`<p>Giá trị giữa khoảng: 16,5; 17,5; 18,5; 19,5; 20,5; 21,5, tần số 6, 10, 24, 30, 18, 12 ($n=100$): $\bar x=19{,}3$, $s\approx1{,}3484$.</p>`,
        String.raw`<p>$n=100\ge30$ → $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; $z_{0{,}05}=1{,}645$, $W_\alpha=(-\infty;-1{,}645)$.</p>`,
        String.raw`<p>$z_0=\dfrac{19{,}3-20}{1{,}3484/10}\approx-5{,}1913$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: cải tiến kỹ thuật làm giảm thời gian sản xuất (mức 5%).</p>`],
      pitfalls: ['<p>Với $H_1:\\mu<\\mu_0$ miền bác bỏ nằm bên <em>trái</em>: so sánh $z_0$ với $-z_\\alpha$, không phải với $+z_\\alpha$.</p>'] }),

    ex({ id: '5.10', source: { ref: 'Bài tập 5.10' }, tag: 'ht-mean-table', difficulty: 3, flag: 'ambiguous',
      note: 'Đề ghi nhóm cuối là 37–41 (bỏ trống 33–37), có lẽ là 33–37 (9 nhóm cách đều 4). Mình đọc là 33–37; nếu đọc đúng như đề (37–41) thì z₀ ≈ 13,3083, kết luận không đổi. Đề cũng không nói rõ hướng: mình chọn H₁: μ > 5 vì chăm bón nhằm tăng hàm lượng đường; kết quả hai phía cũng bác bỏ H₀.',
      prompt: String.raw`<p>Hàm lượng đường trung bình của một loại trái cây lúc đầu là 5%. Chăm bón bằng NPK mới rồi kiểm tra:</p>` +
        tbl(['Hàm lượng (%)', '1–5', '5–9', '9–13', '13–17', '17–21', '21–25', '25–29', '29–33', '37–41 (đề ghi)'], [['Số trái', '51', '47', '39', '36', '32', '8', '7', '3', '2']]) +
        String.raw`<p>Hàm lượng đường phân phối chuẩn. Mức 5%: kết luận về loại NPK này.</p>`,
      answer: { final: String.raw`<p>(Đọc nhóm cuối là 33–37, $H_1:\mu>5$.) $n=225$, $\bar x\approx11{,}5333$, $s\approx7{,}2801$, $z_0\approx13{,}4613$ ⇒ bác bỏ $H_0$: NPK mới làm tăng hàm lượng đường.</p>`, checks: chk(13.4613, 1.6449, 1) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>$H_0:\mu=5;\ H_1:\mu>5$ (chăm bón để tăng hàm lượng đường).</p>`,
        String.raw`<p>Giá trị giữa khoảng: 3; 7; 11; 15; 19; 23; 27; 31; 35 với tần số 51, 47, 39, 36, 32, 8, 7, 3, 2. Tổng $n=225$; $\bar x\approx11{,}5333$, $s\approx7{,}2801$.</p>`,
        String.raw`<p>$n=225\ge30$ → $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; $W_\alpha=(1{,}645;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{11{,}5333-5}{7{,}2801/\sqrt{225}}\approx13{,}4613$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: hàm lượng đường trung bình đã tăng so với lúc đầu.</p>`] }),

    ex({ id: '5.11', source: { ref: 'Bài tập 5.11' }, tag: 'ht-mean-z', difficulty: 1,
      prompt: String.raw`<p>Nhà phân phối sữa khẳng định mỗi tuần mỗi cửa hàng bán thêm trung bình 20 hộp. Chọn 40 cửa hàng thì trung bình chỉ bán thêm 16,4 hộp, độ lệch chuẩn mẫu hiệu chỉnh 7,2. Mức 5%: kiểm định khẳng định đó.</p>`,
      answer: { final: String.raw`<p>$z_0\approx-3{,}1623$, $z_{0{,}025}=1{,}96$ ⇒ bác bỏ $H_0$: khẳng định "tăng thêm 20 hộp" không đúng.</p>`, checks: chk(-3.1623, 1.96, 1) },
      steps: [String.raw`<p>$H_0:\mu=20;\ H_1:\mu\ne20$ (kiểm tra tính đúng của khẳng định).</p>`,
        String.raw`<p>$n=40\ge30$ → $Z_0=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{16{,}4-20}{7{,}2/\sqrt{40}}\approx-3{,}1623$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: mức tăng thực tế khác 20 hộp (thấp hơn khẳng định).</p>`] }),

    ex({ id: '5.29a', source: { ref: 'Bài tập 5.29(a)' }, tag: 'ht-mean-table', difficulty: 3,
      prompt: String.raw`<p>Năng suất loại hoa màu A tại 64 điểm trồng:</p>` +
        tbl(['Năng suất (tạ/ha)', '40–45', '45–50', '50–55', '55–60', '60–65', '65–70'], [['Số điểm', '2', '5', '15', '30', '8', '4']]) +
        String.raw`<p>Theo lý thuyết năng suất trung bình là 55 tạ/ha. Năng suất trung bình có xu hướng tăng không? Kết luận với mức 1%.</p>`,
      answer: { final: String.raw`<p>$\bar x\approx56{,}3281$, $s=5{,}4$, $z_0\approx1{,}9676$; $z_{0{,}01}=2{,}3263$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận năng suất tăng ở mức 1%.</p>`, checks: chk(1.9676, 2.3263, 0) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>"Có xu hướng tăng" → $H_0:\mu=55;\ H_1:\mu>55$.</p>`,
        String.raw`<p>Giá trị giữa khoảng: 42,5; 47,5; 52,5; 57,5; 62,5; 67,5, tần số 2, 5, 15, 30, 8, 4 ($n=64$): $\bar x\approx56{,}3281$, $s=5{,}4$.</p>`,
        String.raw`<p>$n=64\ge30$ → $Z_0$; $\alpha=0{,}01$ một phía: $z_{0{,}01}=2{,}3263$, $W_\alpha=(2{,}3263;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{56{,}3281-55}{5{,}4/8}\approx1{,}9676$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$. (Ở mức 5% thì $1{,}9676>1{,}645$ sẽ bác bỏ — mức ý nghĩa nhỏ hơn thì khó bác bỏ hơn.)</p>`] }),

    ex({ id: '5.30d', source: { ref: 'Bài tập 5.30(d)' }, tag: 'ht-mean-table', difficulty: 3, flag: 'ambiguous',
      note: 'Câu hỏi của đề bị rối: "Tài liệu báo cáo này có làm giảm doanh thu trung bình … để giảm thuế hay không?". Mình hiểu là nghi ngờ báo cáo (30 triệu) đã khai THẤP hơn thực tế để giảm thuế, tức H₁: μ > 30. Với số liệu này z₀ ≈ 4,669 rất lớn nên hai phía hay phía phải đều bác bỏ H₀.',
      prompt: String.raw`<p>Doanh thu (triệu đồng/tháng) của 100 hộ kinh doanh mặt hàng A:</p>` +
        tbl(['Doanh thu', '20', '24', '28', '32', '36', '40', '44', '48', '52'], [['Số hộ', '5', '10', '17', '25', '20', '10', '8', '3', '2']]) +
        String.raw`<p>Một tài liệu báo cáo doanh thu trung bình là 30 triệu/tháng. Có nghi ngờ báo cáo này khai thấp hơn thực tế để giảm thuế không? Kết luận với mức 5%.</p>`,
      answer: { final: String.raw`<p>(Hiểu là $H_1:\mu>30$.) $\bar x=33{,}36$, $s\approx7{,}1964$, $z_0\approx4{,}669$; $z_{0{,}05}=1{,}645$ ⇒ bác bỏ $H_0$: doanh thu thực tế cao hơn mức báo cáo 30 triệu.</p>`, checks: chk(4.669, 1.6449, 1) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>$H_0:\mu=30;\ H_1:\mu>30$ (nghi báo cáo thấp hơn thực tế).</p>`,
        String.raw`<p>Giá trị đã là các số rời rạc: nhập vào $x$ và số hộ vào FREQ ($n=100$): $\bar x=33{,}36$, $s\approx7{,}1964$.</p>`,
        String.raw`<p>$n=100\ge30$ → $Z_0$; $z_{0{,}05}=1{,}645$, $W_\alpha=(1{,}645;+\infty)$.</p>`,
        String.raw`<p>$z_0=\dfrac{33{,}36-30}{7{,}1964/10}\approx4{,}669$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: có cơ sở cho rằng doanh thu trung bình thực tế cao hơn 30 triệu.</p>`] }),

    ex({ id: '5.30e', source: { ref: 'Bài tập 5.30(e)' }, tag: 'ht-mean-table', difficulty: 3,
      prompt: String.raw`<p>(Số liệu doanh thu 100 hộ như bài 5.30(d).) Hai năm trước doanh thu trung bình là 30 triệu/tháng. Hỏi doanh thu trung bình sau 2 năm có <em>thay đổi</em> không? Mức 5%.</p>`,
      answer: { final: String.raw`<p>$z_0\approx4{,}669$, $z_{0{,}025}=1{,}96$ ⇒ bác bỏ $H_0$: doanh thu trung bình đã thay đổi (tăng).</p>`, checks: chk(4.669, 1.96, 1) },
      casio: CASIO_TABLE,
      steps: [String.raw`<p>"Có thay đổi không" → $H_0:\mu=30;\ H_1:\mu\ne30$ (hai phía).</p>`,
        String.raw`<p>Cùng số liệu bài 5.30(d): $\bar x=33{,}36$, $s\approx7{,}1964$, $n=100$.</p>`,
        String.raw`<p>$z_{0{,}025}=1{,}96$, $W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$; $z_0=\dfrac{33{,}36-30}{7{,}1964/10}\approx4{,}669$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: doanh thu trung bình sau 2 năm khác 30 triệu.</p>`],
      pitfalls: ['<p>Cùng một bộ số liệu, đổi cách hỏi ("thấp hơn", "thay đổi") thì đổi $H_1$ và miền bác bỏ: luôn đọc từ khóa trước khi tính.</p>'] }),
  ]);
})();
