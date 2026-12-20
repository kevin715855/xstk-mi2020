/* Bài 4.2 — Ước lượng điểm (slide 4.2).
   Bài tập (slide): k4.3–k4.8. Số liệu kiểm chứng: verify/ch4.py → verify/results/ch4.json. */
(function () {
  const ex = (o) => Object.assign({ chapter: 4, lesson: '4.2', tag: 'pt-est', verified: true, pitfalls: [] }, o);
  const CASIO = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên menu có thể khác đôi chút):</em> MENU → Thống kê → 1 biến; nhập số liệu (và cột tần số nếu có, bật trong SETUP); đọc $\bar x$ và $s_x$ (chia $n-1$). Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '4.2', chapter: 4, title: 'Ước lượng điểm',
    note: 'Slide 4.2, Ví dụ 16, 19, 20 ghi s² = 4,8783 và SE = 1,5427 nhưng với đúng 10 số liệu đã liệt kê thì s² ≈ 3,8716 và SE ≈ 0,6222 (x̄ = 12,04 khớp). Ví dụ 22 ghi x̄ = 21,747 và λ ≈ 0,0460, nhưng tổng 10 số liệu là 216,47 nên x̄ = 21,647 và λ ≈ 0,0462. Web dùng số đúng.',
    summary: String.raw`
<p>Ước lượng điểm là dùng <strong>một con số</strong> từ mẫu để thay cho tham số chưa biết. Phần cần nhớ để thi: ước lượng nào thông dụng, ước lượng nào <em>không chệch</em>, và <em>sai số tiêu chuẩn</em>.</p>
<h3>1. Ước lượng điểm thông dụng</h3>
<div class="table-wrap"><table>
<thead><tr><th>Tham số</th><th>Ước lượng điểm</th><th>Không chệch?</th></tr></thead>
<tbody>
<tr><td>kỳ vọng $\mu$</td><td>$\bar x$</td><td>Có: $E(\bar X)=\mu$</td></tr>
<tr><td>phương sai $\sigma^2$</td><td>$s^2$ (hiệu chỉnh, chia $n-1$)</td><td>Có. Còn $\tilde s^2$ (chia $n$) thì <strong>chệch</strong>: $E(\tilde S^2)=\tfrac{n-1}n\sigma^2$</td></tr>
<tr><td>tỷ lệ $p$</td><td>$\hat p=x/n$</td><td>Có: $E(P)=p$</td></tr>
<tr><td>$\mu_1-\mu_2$</td><td>$\bar x_1-\bar x_2$</td><td>Có</td></tr>
<tr><td>$p_1-p_2$</td><td>$\hat p_1-\hat p_2$</td><td>Có</td></tr>
</tbody></table></div>
<h3>2. Sai số tiêu chuẩn và MSE</h3>
<ul>
<li><strong>Sai số tiêu chuẩn</strong> của $\bar x$: $\sigma_{\bar X}=\sigma/\sqrt n$; khi chưa biết $\sigma$, ước lượng bằng $s/\sqrt n$.</li>
<li>$MSE(\Theta)=E(\Theta-\theta)^2=(\text{độ chệch})^2+V(\Theta)$. Trong các ước lượng không chệch, chọn ước lượng có phương sai nhỏ nhất (<em>ước lượng hiệu quả</em>); với $X$ chuẩn, $\bar X$ là ước lượng không chệch có phương sai nhỏ nhất cho $\mu$.</li>
</ul>
<h3>3. Hai cách tìm ước lượng</h3>
<ul>
<li><strong>Phương pháp mô men:</strong> cân bằng mô men lý thuyết với mô men mẫu. Ví dụ phân phối mũ $E(X)=1/\lambda$ cho $\hat\lambda=1/\bar x$; phân phối chuẩn cho $\hat\mu=\bar x$, $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$ (chệch).</li>
<li><strong>Hợp lý cực đại:</strong> chọn $\theta$ làm cực đại hàm hợp lý $L(\theta)=\prod f(x_i;\theta)$: lấy $\ln L$, giải $\dfrac{d\ln L}{d\theta}=0$, kiểm tra đạo hàm bậc hai âm. Ví dụ Bernoulli: $\hat p=\bar x$.</li>
</ul>`,
    formulas: [
      { name: 'Ước lượng điểm của μ, σ², p', tex: String.raw`\hat\mu=\bar x,\qquad \hat\sigma^2=s^2=\dfrac1{n-1}\sum(x_i-\bar x)^2,\qquad \hat p=\dfrac xn`, when: 'Đề hỏi "ước lượng điểm", "ước lượng không chệch".' },
      { name: 'Sai số tiêu chuẩn của trung bình mẫu', tex: String.raw`\sigma_{\bar X}=\dfrac{\sigma}{\sqrt n},\qquad \hat\sigma_{\bar X}=\dfrac{s}{\sqrt n}`, when: 'Đề hỏi "sai số tiêu chuẩn của trung bình mẫu"; chưa biết $\\sigma$ thì dùng $s$.' },
      { name: 'Độ chệch và MSE', tex: String.raw`\text{độ chệch}=E(\Theta)-\theta,\qquad MSE(\Theta)=(\text{độ chệch})^2+V(\Theta)`, when: 'So sánh các ước lượng.' },
      { name: 'Ước lượng mô men (phân phối mũ)', tex: String.raw`E(X)=\dfrac1\lambda=\bar X\ \Rightarrow\ \hat\lambda=\dfrac1{\bar x}`, when: 'Phân phối có một tham số: cân bằng $E(X)$ với $\\bar X$.' },
      { name: 'Hợp lý cực đại', tex: String.raw`L(\theta)=\prod_{i=1}^n f(x_i;\theta),\qquad \dfrac{d\ln L}{d\theta}=0`, when: 'Bernoulli: $\\hat p=\\bar x$; chuẩn: $\\hat\\mu=\\bar x$, $\\hat\\sigma^2=\\tilde s^2$ (chia $n$).' },
    ],
    examples: [
      { title: 'Ví dụ 16, 19, 20 (slide, đã sửa số): ước lượng điểm cho μ, σ² và sai số tiêu chuẩn',
        problem: String.raw`<p>Mẫu $n=10$: 13,8; 10,4; 9,7; 12,6; 14,1; 10,8; 15,1; 9,5; 13,1; 11,3. Tìm ước lượng điểm cho $\mu$, ước lượng không chệch cho $\sigma^2$ và sai số tiêu chuẩn của trung bình mẫu.</p>`,
        solution: String.raw`<ol><li>$\bar x=\dfrac{120{,}4}{10}=12{,}04$.</li>
<li>$s^2=\dfrac1{9}\sum(x_i-12{,}04)^2=\dfrac{34{,}844}9\approx3{,}8716$.</li>
<li>Sai số tiêu chuẩn ước lượng: $\dfrac s{\sqrt n}=\dfrac{\sqrt{3{,}8716}}{\sqrt{10}}\approx0{,}6222$.</li></ol>
<p class="note">Slide in $s^2=4{,}8783$ và sai số $1{,}5427$; số đúng với 10 giá trị trên là $3{,}8716$ và $0{,}6222$.</p>` },
      { title: 'Ví dụ 22 (slide, đã sửa số): ước lượng mô men của phân phối mũ',
        problem: String.raw`<p>Tuổi thọ thiết bị (tháng) có phân phối mũ. Mẫu 10 thiết bị: 11,96; 5,03; 67,40; 16,07; 31,50; 7,73; 11,10; 22,38; 20,10; 23,20. Tìm ước lượng mô men của $\lambda$.</p>`,
        solution: String.raw`<ol><li>$E(X)=\dfrac1\lambda$ nên $\hat\lambda=\dfrac1{\bar x}$.</li>
<li>Tổng 10 số liệu là $216{,}47$ nên $\bar x=21{,}647$ và $\hat\lambda=\dfrac1{21{,}647}\approx0{,}0462$.</li></ol>
<p class="note">Slide ghi $\bar x=21{,}747$ và $\hat\lambda\approx0{,}0460$ (cộng nhầm).</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: 'k4.3', source: { ref: 'Slide 4.2, Bài 15' }, difficulty: 1, kind: 'choice',
      prompt: String.raw`<p>Điều tra 1250 người ở thành phố X thấy có 20 người chơi chứng khoán. Hãy ước lượng số người chơi chứng khoán ở thành phố X biết thành phố có 2 triệu dân.</p>`,
      choices: ['32000', '30000', '22000', '25000'], answer: { choice: '32000' },
      steps: [String.raw`<p>Ước lượng điểm của tỷ lệ: $\hat p=\dfrac{20}{1250}=0{,}016$.</p>`, String.raw`<p>Số người ước lượng: $0{,}016\times2\,000\,000=32\,000$.</p>`] }),
    ex({ id: 'k4.4', source: { ref: 'Slide 4.2, Bài 16' }, difficulty: 2, kind: 'choice',
      prompt: String.raw`<p>Bắt ngẫu nhiên 100 cá thể A, đánh dấu rồi thả lại. Sau một thời gian bắt ngẫu nhiên 500 cá thể thì có 20 cá thể bị đánh dấu. Hãy ước lượng số cá thể A trong quần thể.</p>`,
      choices: ['2000', '3000', '2200', '2500'], answer: { choice: '2500' },
      steps: [String.raw`<p>Tỷ lệ cá thể có dấu trong mẫu: $\hat p=\dfrac{20}{500}=0{,}04$; đó cũng ước lượng tỷ lệ $\dfrac{100}N$ trong quần thể.</p>`, String.raw`<p>$\dfrac{100}N\approx0{,}04\Rightarrow N\approx\dfrac{100}{0{,}04}=2500$.</p>`] }),

    ex({ id: 'k4.5a', source: { ref: 'Slide 4.2, Bài 17(a)' }, difficulty: 1, kind: 'number',
      prompt: String.raw`<p>Lượng tạp chất (gam) trong 9 sản phẩm: 18,2; 13,7; 15,9; 17,4; 21,8; 16,6; 12,3; 18,8; 16,2. Ước lượng điểm cho trọng lượng trung bình của tạp chất là bao nhiêu? (4 chữ số thập phân)</p>`,
      answer: { value: 16.7667, tolerance: 0.0006 }, casio: CASIO,
      steps: [String.raw`<p>$\hat\mu=\bar x=\dfrac{18{,}2+13{,}7+\dots+16{,}2}9=\dfrac{150{,}9}9\approx16{,}7667$ gam.</p>`] }),
    ex({ id: 'k4.5b', source: { ref: 'Slide 4.2, Bài 17(b)' }, difficulty: 1, kind: 'number',
      prompt: String.raw`<p>(Số liệu như bài k4.5a.) Tìm ước lượng điểm <em>không chệch</em> cho phương sai của lượng tạp chất. (4 chữ số thập phân)</p>`,
      answer: { value: 7.7975, tolerance: 0.0006 }, casio: CASIO,
      steps: [String.raw`<p>Ước lượng không chệch của $\sigma^2$ là phương sai <em>hiệu chỉnh</em> (chia $n-1=8$): $s^2=\dfrac1{8}\sum(x_i-16{,}7667)^2\approx7{,}7975$.</p>`],
      pitfalls: ['<p>Chia 9 (cho $n$) sẽ ra $6{,}9311$: đó là ước lượng chệch, không phải đáp án.</p>'] }),
    ex({ id: 'k4.5c', source: { ref: 'Slide 4.2, Bài 17(c)' }, difficulty: 1, kind: 'number',
      prompt: String.raw`<p>(Số liệu như bài k4.5a.) Tìm ước lượng điểm cho sai số tiêu chuẩn của trung bình mẫu. (4 chữ số thập phân)</p>`,
      answer: { value: 0.9308, tolerance: 0.0006 },
      steps: [String.raw`<p>$\hat\sigma_{\bar X}=\dfrac s{\sqrt n}=\dfrac{\sqrt{7{,}7975}}{\sqrt9}=\dfrac{2{,}7924}3\approx0{,}9308$.</p>`] }),

    ex({ id: 'k4.6a', source: { ref: 'Slide 4.2, Bài 18(a)' }, difficulty: 2, kind: 'number',
      prompt: String.raw`<p>Doanh thu (triệu/tháng) của một chuỗi cửa hàng:</p><div class="table-wrap"><table><thead><tr><th>Doanh thu</th><th>6–10</th><th>10–14</th><th>14–18</th></tr></thead><tbody><tr><td>Số cửa hàng</td><td>6</td><td>9</td><td>9</td></tr></tbody></table></div><p>(a) Ước lượng điểm cho doanh thu trung bình? (4 chữ số thập phân)</p>`,
      answer: { value: 12.5, tolerance: 0.0006 }, casio: CASIO,
      steps: [String.raw`<p>Giá trị giữa khoảng 8; 12; 16 với tần số 6, 9, 9 ($n=24$).</p>`, String.raw`<p>$\bar x=\dfrac{8\cdot6+12\cdot9+16\cdot9}{24}=\dfrac{300}{24}=12{,}5$ triệu.</p>`] }),
    ex({ id: 'k4.6b', source: { ref: 'Slide 4.2, Bài 18(b)' }, difficulty: 2, kind: 'number',
      prompt: String.raw`<p>(Số liệu như bài k4.6a.) Ước lượng điểm cho mức độ không đồng đều về doanh thu (độ lệch chuẩn $\sigma$) của các cửa hàng. (4 chữ số thập phân)</p>`,
      answer: { value: 3.1897, tolerance: 0.0006 }, casio: CASIO,
      steps: [String.raw`<p>Dùng $s$ hiệu chỉnh: $s^2=\dfrac1{23}\bigl[6(8-12{,}5)^2+9(12-12{,}5)^2+9(16-12{,}5)^2\bigr]=\dfrac{234}{23}\approx10{,}1739$.</p>`, String.raw`<p>$s=\sqrt{10{,}1739}\approx3{,}1897$ triệu.</p>`] }),
    ex({ id: 'k4.6c', source: { ref: 'Slide 4.2, Bài 18(c)' }, difficulty: 2, kind: 'number',
      prompt: String.raw`<p>(Số liệu như bài k4.6a.) Ước lượng điểm cho sai số tiêu chuẩn của trung bình mẫu. (4 chữ số thập phân)</p>`,
      answer: { value: 0.6511, tolerance: 0.0006 },
      steps: [String.raw`<p>$\dfrac s{\sqrt n}=\dfrac{3{,}1897}{\sqrt{24}}\approx0{,}6511$.</p>`] }),

    ex({ id: 'k4.7', source: { ref: 'Slide 4.2, Ví dụ 22' }, difficulty: 2, kind: 'number',
      prompt: String.raw`<p>Tuổi thọ (tháng) của thiết bị có phân phối mũ với tham số $\lambda$ chưa biết ($E(X)=1/\lambda$). Mẫu 10 thiết bị: 11,96; 5,03; 67,40; 16,07; 31,50; 7,73; 11,10; 22,38; 20,10; 23,20. Tìm ước lượng mô men của $\lambda$. (4 chữ số thập phân)</p>`,
      answer: { value: 0.0462, tolerance: 0.00006 },
      steps: [String.raw`<p>Cân bằng mô men bậc 1: $E(X)=\dfrac1\lambda=\bar X$ nên $\hat\lambda_{MoL}=\dfrac1{\bar x}$.</p>`, String.raw`<p>$\bar x=\dfrac{216{,}47}{10}=21{,}647$ ⇒ $\hat\lambda\approx0{,}0462$.</p>`],
      pitfalls: ['<p>Slide ghi $\\bar x=21{,}747$ và $\\hat\\lambda\\approx0{,}0460$ do cộng nhầm; tổng đúng là $216{,}47$.</p>'] }),

    ex({ id: 'k4.8', source: { ref: 'Slide 4.2, Bài 20(c)' }, difficulty: 1, kind: 'choice',
      prompt: String.raw`<p>Phương sai mẫu ngẫu nhiên $\tilde S^2=\dfrac1n\sum_{i=1}^n(X_i-\bar X)^2$ là ước lượng của $\sigma^2$ có tính chất nào?</p>`,
      choices: ['Không chệch', 'Chệch (kỳ vọng bằng (n−1)σ²/n)', 'Chệch (kỳ vọng bằng nσ²/(n−1))'], answer: { choice: 'Chệch (kỳ vọng bằng (n−1)σ²/n)' },
      steps: [String.raw`<p>$E(\tilde S^2)=\dfrac{n-1}n\sigma^2\ne\sigma^2$ nên $\tilde S^2$ chệch (đánh giá thấp $\sigma^2$).</p>`, String.raw`<p>Hiệu chỉnh: $S^2=\dfrac n{n-1}\tilde S^2$ có $E(S^2)=\sigma^2$ — ước lượng không chệch.</p>`] }),
  ]);
})();
