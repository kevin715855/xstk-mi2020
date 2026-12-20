/* Bài 4.1 — Mẫu ngẫu nhiên và phân phối mẫu (slide 4.1).
   Bài tập: 4.1 (sách 2025), k4.1, k4.2 (slide, Bài 13–14). Số liệu kiểm chứng: verify/ch4.py → verify/results/ch4.json. */
(function () {
  const ex = (o) => Object.assign({ chapter: 4, lesson: '4.1', tag: 'sampling', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '4.1', chapter: 4, title: 'Mẫu ngẫu nhiên và phân phối mẫu',
    note: 'Slide dùng s² (chia n) ở Định nghĩa 4 nhưng khi ước lượng/kiểm định luôn dùng phương sai mẫu HIỆU CHỈNH s² (chia n−1) — đề thi hay cho "độ lệch chuẩn mẫu hiệu chỉnh" chính là s này. Các số của Ví dụ 10, 12, 14 đã được tính lại và khớp.',
    summary: String.raw`
<p>Bài này là "ngôn ngữ" của cả chương 4 và 5: tổng thể, mẫu, các số đặc trưng mẫu và phân phối của chúng. Hai việc cần làm được ngay: <strong>tính $\bar x$ và $s$ từ số liệu</strong> (liệt kê, bảng tần số, bảng khoảng) và <strong>biết phân phối của $\bar X$, $P$</strong>.</p>
<h3>1. Số liệu mẫu và đặc trưng mẫu</h3>
<ul>
<li><strong>Dạng liệt kê</strong> $x_1,\dots,x_n$; <strong>dạng tần số</strong> (giá trị $x_i$ xuất hiện $n_i$ lần); <strong>dạng khoảng</strong>: lấy <em>giá trị giữa khoảng</em> $x_i=\tfrac12(a_{i-1}+a_i)$ làm đại diện rồi tính như dạng tần số.</li>
<li><strong>Trung bình mẫu</strong> $\bar x=\dfrac1n\sum n_ix_i$.</li>
<li><strong>Phương sai mẫu hiệu chỉnh</strong> $s^2=\dfrac1{n-1}\sum n_i(x_i-\bar x)^2$ và $s=\sqrt{s^2}$ — đây là $s$ dùng trong mọi bài ước lượng/kiểm định.</li>
<li>Còn có <strong>phương sai mẫu</strong> $\tilde s^2=\dfrac1n\sum n_i(x_i-\bar x)^2$ (chia $n$) — chệch, chỉ xuất hiện ở phần định nghĩa. Liên hệ: $s^2=\dfrac n{n-1}\tilde s^2$.</li>
<li>Trung vị (giá trị ở giữa khi sắp tăng dần), mốt (giá trị có tần số lớn nhất).</li>
</ul>
<h3>2. Phân phối mẫu</h3>
<ul>
<li>$E(\bar X)=\mu$, $V(\bar X)=\dfrac{\sigma^2}{n}$. Nếu $X\sim N(\mu;\sigma^2)$ thì $\bar X\sim N(\mu;\sigma^2/n)$.</li>
<li><strong>Định lý giới hạn trung tâm:</strong> với $n\ge30$, $\dfrac{\bar X-\mu}{\sigma/\sqrt n}\approx N(0;1)$ dù $X$ không chuẩn.</li>
<li>Tần suất mẫu $P=X/n$: $E(P)=p$, $V(P)=\dfrac{p(1-p)}n$; xấp xỉ chuẩn khi $np\ge5$ và $n(1-p)\ge5$.</li>
<li>Hai mẫu độc lập: $\bar X_1-\bar X_2$ có kỳ vọng $\mu_1-\mu_2$ và phương sai $\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}$.</li>
</ul>
<h3>3. Bấm máy tính các đặc trưng mẫu</h3>
<p><em>Theo slide (Casio fx-570VN PLUS):</em> MODE → 3 → AC; bật cột tần số: SHIFT → MODE → mũi tên xuống → 4 (STAT) → 1 (ON); nhập: SHIFT → 1 → 1 (TYPE) → 1 (1-VAR), nhập xong bấm AC; xem $\bar x$: SHIFT → 1 → 4 (VAR) → 2; xem $s$ hiệu chỉnh: SHIFT → 1 → 4 → 4.</p>
<p><em>Casio fx-580VN X</em> (máy của bạn): MENU → Thống kê → 1 biến, bật cột tần số trong SETUP, đọc $\bar x$ và $s_x$ (chia $n-1$) ở màn hình kết quả. <span class="badge warn-b">chưa thử trên máy</span> Hãy đối chiếu với kết quả tính tay.</p>`,
    formulas: [
      { name: 'Trung bình mẫu (dạng tần số / khoảng)', tex: String.raw`\bar x=\dfrac1n\sum_{i=1}^k n_ix_i,\qquad x_i=\tfrac12(a_{i-1}+a_i)\ \text{(dạng khoảng)}`, when: 'Mọi bài có bảng số liệu.' },
      { name: 'Phương sai mẫu hiệu chỉnh', tex: String.raw`s^2=\dfrac1{n-1}\sum n_i(x_i-\bar x)^2=\dfrac1{n-1}\Bigl(\sum n_ix_i^2-n\bar x^2\Bigr)`, when: 'Chia $n-1$. Đây là $s$ của ước lượng và kiểm định.' },
      { name: 'Phân phối của trung bình mẫu', tex: String.raw`E(\bar X)=\mu,\quad V(\bar X)=\dfrac{\sigma^2}n,\quad Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\approx N(0;1)`, when: 'Tính xác suất về trung bình mẫu; $n\\ge30$ thì dùng được cho mọi phân phối.' },
      { name: 'Tần suất mẫu', tex: String.raw`E(P)=p,\quad V(P)=\dfrac{p(1-p)}n`, when: 'Tính xác suất về tỷ lệ mẫu (xấp xỉ chuẩn).' },
    ],
    examples: [
      { title: 'Ví dụ 10 (slide): số lỗi trên sản phẩm đúc — dạng tần số',
        problem: String.raw`<p>Số lỗi ở mỗi sản phẩm: 0, 1, 2, 3, 4, 5, 6 với số sản phẩm tương ứng 8, 20, 12, 40, 30, 25, 15. Tính trung bình mẫu, phương sai mẫu và độ lệch chuẩn mẫu.</p>`,
        solution: String.raw`<ol><li>$n=150$; $\sum n_ix_i=499$ nên $\bar x=\dfrac{499}{150}\approx3{,}3267$.</li>
<li>$\sum n_ix_i^2=2073$. Phương sai mẫu (chia $n$): $\tilde s^2=\dfrac{2073}{150}-\Bigl(\dfrac{499}{150}\Bigr)^2\approx2{,}7533$, $\tilde s\approx1{,}6593$.</li>
<li>Phương sai hiệu chỉnh (chia $n-1$): $s^2=\dfrac{150}{149}\cdot2{,}7533\approx2{,}7718$, $s\approx1{,}6648$.</li></ol>
<p class="note">Slide dừng ở phương sai chia $n$. Khi đề ghi "hiệu chỉnh" hay dùng cho ước lượng/kiểm định thì phải lấy $s\approx1{,}6648$.</p>` },
      { title: 'Ví dụ 14 (slide): xác suất về trung bình mẫu — điện trở',
        problem: String.raw`<p>Điện trở $X\sim N(100;8^2)$ $(\Omega)$. Tính xác suất để mẫu 16 điện trở có điện trở trung bình nhỏ hơn 95 $\Omega$.</p>`,
        solution: String.raw`<ol><li>$\bar X\sim N(100;\,8^2/16)=N(100;\,2^2)$.</li>
<li>$P(\bar X<95)=\Phi\Bigl(\dfrac{95-100}{2}\Bigr)=\Phi(-2{,}5)=1-\Phi(2{,}5)\approx0{,}00621$.</li></ol>` },
      { title: 'Ví dụ 15 (slide): định lý giới hạn trung tâm — phân phối đều',
        problem: String.raw`<p>$X$ phân phối đều trên $[2;4]$. Tìm phân phối xấp xỉ của trung bình mẫu cỡ $n=40$.</p>`,
        solution: String.raw`<ol><li>$\mu=3$, $\sigma^2=\dfrac{(4-2)^2}{12}=\dfrac13$.</li>
<li>$n=40\ge30$ nên $\bar X\approx N\Bigl(3;\,\dfrac{1/3}{40}\Bigr)=N\bigl(3;\,\tfrac1{120}\bigr)$.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '4.1', source: { ref: 'Bài tập 4.1(b)' }, difficulty: 2, kind: 'number',
      prompt: String.raw`<p>Xác suất một sinh viên thi trượt Giải tích 2 là $p$. Chọn ngẫu nhiên $n$ sinh viên, $X$ là số sinh viên trượt trong mẫu. Hãy tính <em>xấp xỉ</em> xác suất để sự sai khác giữa $\dfrac Xn$ và $p$ nhỏ hơn 0,01, áp dụng cho $n=500$ và $p=0{,}2$. (Nhập kết quả làm tròn 4 chữ số, ví dụ 0,1234.)</p>`,
      answer: { value: 0.4238, tolerance: 0.0006 },
      steps: [String.raw`<p>$P=\dfrac Xn$ có $E(P)=p$ và $V(P)=\dfrac{p(1-p)}n$ nên $P$ là ước lượng không chệch của $p$ và độ phân tán giảm khi $n$ tăng. Với $n$ lớn, $P\approx N\bigl(p;\,\tfrac{p(1-p)}n\bigr)$.</p>`,
        String.raw`<p>$\sigma_P=\sqrt{\dfrac{0{,}2\cdot0{,}8}{500}}=0{,}017889$.</p>`,
        String.raw`<p>$P\bigl(|P-p|<0{,}01\bigr)\approx2\Phi\Bigl(\dfrac{0{,}01}{0{,}017889}\Bigr)-1=2\Phi(0{,}5590)-1\approx0{,}4238$.</p>`],
      pitfalls: ['<p>Tính chính xác bằng phân phối nhị thức cho khoảng 0,385 (do rời rạc); đề yêu cầu xấp xỉ chuẩn nên đáp án là 0,4238.</p>'] }),

    ex({ id: 'k4.1', source: { ref: 'Slide 4.2, Bài 13' }, difficulty: 1, kind: 'choice',
      prompt: String.raw`<p>Tổng thể có trung bình 1065 và độ lệch chuẩn 500. Rút mẫu ngẫu nhiên cỡ $n=100$. Kỳ vọng của trung bình mẫu ngẫu nhiên bằng bao nhiêu?</p>`,
      choices: ['100', '1065', '500', '500/100'], answer: { choice: '1065' },
      steps: [String.raw`<p>$E(\bar X)=\mu=1065$ với mọi cỡ mẫu $n$ ($\bar X$ là ước lượng không chệch của $\mu$).</p>`] }),
    ex({ id: 'k4.2', source: { ref: 'Slide 4.2, Bài 14' }, difficulty: 1, kind: 'choice',
      prompt: String.raw`<p>Cùng tổng thể (trung bình 1065, độ lệch chuẩn 500), $n=100$. Phương sai của trung bình mẫu ngẫu nhiên bằng bao nhiêu?</p>`,
      choices: ['1000', '1065', '500', '500²/100'], answer: { choice: '500²/100' },
      steps: [String.raw`<p>$V(\bar X)=\dfrac{\sigma^2}n=\dfrac{500^2}{100}=2500$ (độ lệch chuẩn $\sigma_{\bar X}=50$).</p>`],
      pitfalls: ['<p>Nhầm $V(\\bar X)=\\sigma^2/n$ với độ lệch chuẩn $\\sigma/\\sqrt n$ (đáp án D là phương sai, không phải $500/10$).</p>'] }),
  ]);
})();
