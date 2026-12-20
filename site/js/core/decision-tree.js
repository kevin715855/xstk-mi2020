/* Sơ đồ chọn công thức: "bài này dùng công thức nào?" — dữ liệu thuần, giao diện chỉ đọc. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).decisionTree = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const q = (id, text, options) => ({ id, q: text, options });
  const leaf = (id, title, tex, lesson, note) => ({ id, leaf: true, title, tex, lesson, note });
  const list = [
    q('start', 'Đề bài yêu cầu gì?', [
      { label: 'Ước lượng một khoảng chứa tham số (khoảng tin cậy, độ chính xác, cỡ mẫu)', next: 'ci' },
      { label: 'Kiểm tra một khẳng định hoặc so sánh (kiểm định giả thuyết)', next: 'test' }]),

    q('ci', 'Ước lượng tham số nào?', [
      { label: 'Kỳ vọng (trung bình)', next: 'ci-mean' },
      { label: 'Tỷ lệ', next: 'ci-prop' }]),
    q('ci-mean', 'σ đã biết, hoặc cỡ mẫu n ≥ 30?', [
      { label: 'Có', next: 'ci-mean-z' },
      { label: 'Không (n < 30, tổng thể chuẩn, σ chưa biết)', next: 'ci-mean-t' }]),
    leaf('ci-mean-z', 'Khoảng tin cậy cho kỳ vọng — dùng z',
      '\\bar x \\pm z_{1-\\alpha/2}\\dfrac{s}{\\sqrt n}', '4.3', 'Nếu σ đã biết thì thay s bằng σ.'),
    leaf('ci-mean-t', 'Khoảng tin cậy cho kỳ vọng — dùng t',
      '\\bar x \\pm t_{1-\\alpha/2}^{(n-1)}\\dfrac{s}{\\sqrt n}', '4.3', 'Cần tổng thể phân phối chuẩn.'),
    leaf('ci-prop', 'Khoảng tin cậy cho tỷ lệ (mẫu lớn)',
      '\\hat p \\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}', '4.3', 'Cỡ mẫu: n ≥ z²·p(1−p)/ε²; chưa biết p thì lấy p = 0,5.'),

    q('test', 'Kiểm định cho một tổng thể hay so sánh hai tổng thể?', [
      { label: 'Một tổng thể (so với một giá trị cho trước)', next: 'test1' },
      { label: 'Hai tổng thể (so sánh với nhau)', next: 'test2' }]),

    q('test1', 'Tham số nào?', [
      { label: 'Kỳ vọng (trung bình)', next: 'test1-mean' },
      { label: 'Tỷ lệ', next: 'test1-prop' }]),
    q('test1-mean', 'σ đã biết, hoặc cỡ mẫu n ≥ 30?', [
      { label: 'Có', next: 'test1-mean-z' },
      { label: 'Không (n < 30, tổng thể chuẩn, σ chưa biết)', next: 'test1-mean-t' }]),
    leaf('test1-mean-z', 'Kiểm định một kỳ vọng — dùng z',
      'Z=\\dfrac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}\\ \\ (\\text{hoặc } s \\text{ thay } \\sigma)', '5.2'),
    leaf('test1-mean-t', 'Kiểm định một kỳ vọng — dùng t',
      'T=\\dfrac{\\bar x-\\mu_0}{s/\\sqrt n}\\sim t^{(n-1)}', '5.2'),
    leaf('test1-prop', 'Kiểm định một tỷ lệ (mẫu lớn)',
      'Z=\\dfrac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}', '5.2', 'Mẫu lớn: np₀ ≥ 5 và n(1−p₀) ≥ 5.'),

    q('test2', 'So sánh tham số nào?', [
      { label: 'Hai kỳ vọng', next: 'test2-mean' },
      { label: 'Hai tỷ lệ', next: 'test2-prop' }]),
    q('test2-mean', 'Hai mẫu độc lập hay ghép cặp (cùng đối tượng đo hai lần)?', [
      { label: 'Độc lập', next: 'test2-mean-size' },
      { label: 'Ghép cặp', next: 'test2-paired' }]),
    q('test2-mean-size', 'Cả hai mẫu n ≥ 30, hoặc σ đã biết?', [
      { label: 'Có', next: 'test2-mean-z' },
      { label: 'Không (mẫu nhỏ, tổng thể chuẩn)', next: 'test2-mean-t' }]),
    leaf('test2-mean-z', 'So sánh hai kỳ vọng — dùng z',
      'Z=\\dfrac{\\bar x_1-\\bar x_2}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}', '5.3'),
    leaf('test2-mean-t', 'So sánh hai kỳ vọng — mẫu nhỏ, dùng t',
      'T=\\dfrac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\ s_p^2=\\dfrac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}', '5.3',
      'Giả định hai phương sai bằng nhau; df = n₁ + n₂ − 2.'),
    leaf('test2-paired', 'So sánh hai kỳ vọng — mẫu ghép cặp',
      'T=\\dfrac{\\bar d}{s_d/\\sqrt n}\\sim t^{(n-1)},\\ d_i=x_i-y_i', '5.3', 'Tính hiệu d cho từng cặp rồi kiểm định một kỳ vọng.'),
    leaf('test2-prop', 'So sánh hai tỷ lệ (mẫu lớn)',
      'Z=\\dfrac{\\hat p_1-\\hat p_2}{\\sqrt{\\hat p(1-\\hat p)(1/n_1+1/n_2)}},\\ \\hat p=\\dfrac{x_1+x_2}{n_1+n_2}', '5.3'),
  ];

  const nodes = {};
  for (const n of list) nodes[n.id] = n;
  const lessonIds = [...new Set(list.filter((n) => n.leaf).map((n) => n.lesson))].sort();
  return { root: 'start', nodes, lessonIds };
});
