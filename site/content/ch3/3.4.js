/* Bài 3.4 — Luật số lớn (slide 3.4). Bài tập (slide): k3.1, k3.2, k3.3, k3.5. Số liệu kiểm chứng: verify/ch3.py → verify/results/ch3.json. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const ex = (o) => Object.assign({ chapter: 3, lesson: '3.4', tag: 'lln', kind: 'number', verified: true, pitfalls: [] }, o);

  XSTK.registry.addLesson({
    id: '3.4', chapter: 3, title: 'Luật số lớn (giới thiệu)',
    summary: String.raw`
<p>Luật số lớn giải thích vì sao <strong>tần suất → xác suất</strong> và <strong>trung bình mẫu → kỳ vọng</strong> khi số quan sát tăng. Phần này chỉ giới thiệu; điều cần làm được là dùng <strong>bất đẳng thức Chebyshev</strong>.</p>
<ul>
<li><strong>Chebyshev:</strong> $X$ có $E(X)=\mu$, $V(X)=\sigma^2$ hữu hạn thì $P(|X-\mu|\ge\varepsilon)\le\dfrac{\sigma^2}{\varepsilon^2}$, tương đương $P(|X-\mu|<\varepsilon)\ge1-\dfrac{\sigma^2}{\varepsilon^2}$. Đặt $\varepsilon=k\sigma$: $P(\mu-k\sigma<X<\mu+k\sigma)\ge1-\dfrac1{k^2}$ (k = 2 ⇒ ≥ 3/4; k = 3 ⇒ ≥ 8/9). Đúng với <em>mọi</em> phân phối nên là <em>cận dưới</em> thường yếu.</li>
<li><strong>Luật số lớn Chebyshev:</strong> các $X_i$ độc lập, phương sai bị chặn thì $\dfrac1n\sum X_i-\dfrac1n\sum E(X_i)\to0$ theo xác suất.</li>
<li><strong>Luật số lớn Bernoulli:</strong> $\dfrac xn\to p$ theo xác suất. Với $K_n=\dfrac xn$: $P(|K_n-p|<\varepsilon)\ge1-\dfrac{p(1-p)}{n\varepsilon^2}\ge1-\dfrac1{4n\varepsilon^2}$ (vì $p(1-p)\le\tfrac14$) ⇒ tìm được cỡ mẫu $n$ cho trước sai số và độ tin cậy.</li>
</ul>`,
    formulas: [
      { name: 'Bất đẳng thức Chebyshev', tex: String.raw`P(|X-\mu|\ge\varepsilon)\le\dfrac{\sigma^2}{\varepsilon^2},\qquad P(\mu-k\sigma<X<\mu+k\sigma)\ge1-\dfrac1{k^2}`, when: 'Đề cho $\\mu,\\sigma^2$ nhưng không biết phân phối và hỏi đánh giá xác suất.' },
      { name: 'Luật số lớn Bernoulli (cỡ mẫu)', tex: String.raw`P(|K_n-p|<\varepsilon)\ge1-\dfrac1{4n\varepsilon^2}`, when: 'Tìm $n$ để tần suất sai khác $p$ dưới $\\varepsilon$ với xác suất ít nhất cho trước.' },
    ],
    examples: [
      { title: 'Ví dụ 24 (slide): đánh giá xác suất bằng Chebyshev',
        problem: String.raw`<p>$X$ có $\mu=8$, $\sigma^2=9$, không biết phân phối. Đánh giá (a) $P(-4<X<20)$; (b) $P(|X-8|\ge6)$.</p>`,
        solution: String.raw`<ol><li>$\sigma=3$. (a) $-4=8-4\cdot3$, $20=8+4\cdot3$ ⇒ $k=4$: $P\ge1-\dfrac1{16}=\dfrac{15}{16}$.</li>
<li>(b) $6=2\sigma$ ⇒ $k=2$: $P(|X-8|\ge6)\le\dfrac1{4}$.</li></ol>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: 'k3.1', source: { ref: 'Slide 3.4, Ví dụ 24(a)' }, difficulty: 1,
      prompt: P(String.raw`$X$ có kỳ vọng $\mu=8$, phương sai $\sigma^2=9$, không biết phân phối. Dùng bất đẳng thức Chebyshev, tìm cận dưới của $P(-4<X<20)$ (nhập số thập phân).`),
      answer: { value: 0.9375, tolerance: 0.0005 },
      steps: [P(String.raw`$\sigma=3$; khoảng $(-4;20)=(8-12;\,8+12)$, tức $k\sigma=12\Rightarrow k=4$.`), P(String.raw`$P(\mu-k\sigma<X<\mu+k\sigma)\ge1-\dfrac1{k^2}=1-\dfrac1{16}=\dfrac{15}{16}=0{,}9375$.`)] }),
    ex({ id: 'k3.2', source: { ref: 'Slide 3.4, Ví dụ 24(b)' }, difficulty: 1,
      prompt: P(String.raw`(Số liệu như bài k3.1: $\mu=8$, $\sigma^2=9$.) Tìm cận trên của $P(|X-8|\ge6)$ theo bất đẳng thức Chebyshev.`),
      answer: { value: 0.25, tolerance: 0.0005 },
      steps: [P(String.raw`$\varepsilon=6=2\sigma$ ⇒ $k=2$.`), P(String.raw`$P(|X-8|\ge6)\le\dfrac{\sigma^2}{\varepsilon^2}=\dfrac9{36}=\dfrac14$.`)],
      pitfalls: [P('Chebyshev cho <em>cận trên</em> của "xa tâm" ($\\ge$) và <em>cận dưới</em> của "gần tâm" ($<$): đừng đổi chiều.')] }),
    ex({ id: 'k3.3', source: { ref: 'Slide 3.4, Ví dụ 25' }, difficulty: 2,
      prompt: P(String.raw`Phỏng vấn $n=100$ cử tri để ước lượng tỷ lệ $p$ ủng hộ ứng cử viên A bằng tần suất mẫu $K_{100}$. Dùng Chebyshev (với $p(1-p)\le\tfrac14$), tìm cận trên của $P(|K_{100}-p|\ge0{,}1)$.`),
      answer: { value: 0.25, tolerance: 0.0005 },
      steps: [P(String.raw`$E(K_n)=p$, $V(K_n)=\dfrac{p(1-p)}n\le\dfrac1{4n}$.`), P(String.raw`$P(|K_n-p|\ge\varepsilon)\le\dfrac{p(1-p)}{n\varepsilon^2}\le\dfrac1{4n\varepsilon^2}=\dfrac1{4\cdot100\cdot0{,}01}=0{,}25$.`)] }),
    ex({ id: 'k3.5', source: { ref: 'Slide 3.4, Ví dụ 25 (tiếp)' }, difficulty: 2,
      prompt: P(String.raw`(Như bài k3.3.) Phải phỏng vấn ít nhất bao nhiêu cử tri để $P(|K_n-p|<0{,}01)\ge0{,}95$ theo Chebyshev?`),
      answer: { value: 50000, tolerance: 0.001 },
      steps: [P(String.raw`$P(|K_n-p|<0{,}01)\ge1-\dfrac1{4n(0{,}01)^2}$. Cần $1-\dfrac1{4n\cdot10^{-4}}\ge0{,}95$.`), P(String.raw`$\dfrac{1}{4n\cdot10^{-4}}\le0{,}05\iff n\ge\dfrac1{4\cdot0{,}05\cdot10^{-4}}=50\,000$.`)],
      pitfalls: [P('Con số rất lớn vì Chebyshev là cận thô (đúng cho mọi phân phối); ước lượng bằng xấp xỉ chuẩn (chương 4) chỉ cần khoảng 9604 người cho cùng yêu cầu.')] }),
  ]);
})();
