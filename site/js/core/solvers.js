/* "Máy chạy bài": nhập số liệu → khoảng tin cậy / cỡ mẫu / kiểm định, kèm kết luận bằng lời. */
(function (root, factory) {
  const isNode = typeof module !== 'undefined' && module.exports;
  const deps = isNode
    ? { inference: require('./inference.js'), grader: require('./grader.js') }
    : { inference: root.XSTK.inference, grader: root.XSTK.grader };
  const api = factory(deps);
  if (isNode) module.exports = api;
  else root.XSTK.solvers = api;
})(typeof self !== 'undefined' ? self : this, function ({ inference: I, grader: G }) {
  const ALT = [['two', 'Hai phía (≠)'], ['greater', 'Phía phải (>)'], ['less', 'Phía trái (<)']];
  const BOOL = (yes, no) => [['true', yes], ['false', no]];

  const f = {
    num: (key, label, def) => ({ key, label, kind: 'num', def }),
    pos: (key, label, def) => ({ key, label, kind: 'pos', def }),
    count: (key, label, def) => ({ key, label, kind: 'count', def }),
    nonneg: (key, label, def) => ({ key, label, kind: 'nonneg', def }),
    prob: (key, label, def) => ({ key, label, kind: 'prob', def }),
    optprob: (key, label) => ({ key, label, kind: 'optprob', def: '' }),
    pct: (key, label, def) => ({ key, label, kind: 'pct', def }),
    alt: () => ({ key: 'alt', label: 'Đối thuyết H1', kind: 'select', options: ALT, def: 'two' }),
    bool: (key, label, yes, no, def) => ({ key, label, kind: 'select', options: BOOL(yes, no), def }),
  };
  const ALPHA = f.pct('alpha', 'α (mức ý nghĩa, vd 0,05 hoặc 5)', '0,05');
  const CONF = f.pct('conf', 'Độ tin cậy (vd 0,95 hoặc 95)', '0,95');

  function parseField(fd, raw) {
    if (fd.kind === 'select') {
      const v = raw === undefined ? fd.def : raw;
      if (!fd.options.some((o) => o[0] === v)) throw new Error(`${fd.label}: lựa chọn không hợp lệ.`);
      return v;
    }
    if (fd.kind === 'optprob' && (raw === undefined || String(raw).trim() === '')) return 0.5;
    let v = G.parseNumber(String(raw === undefined ? '' : raw));
    if (Number.isNaN(v)) throw new Error(`${fd.label} không phải là số.`);
    if (fd.kind === 'pos' && !(v > 0)) throw new Error(`${fd.label} phải lớn hơn 0.`);
    if (fd.kind === 'nonneg' && !(v >= 0)) throw new Error(`${fd.label} không được âm.`);
    if (fd.kind === 'count' && !(Number.isInteger(v) && v >= 2)) throw new Error(`${fd.label} phải là số nguyên ≥ 2.`);
    if (fd.kind === 'pct') {
      if (v >= 1 && v < 100) v /= 100;
      if (!(v > 0 && v < 1)) throw new Error(`${fd.label} phải nằm giữa 0 và 1 (hoặc 0–100%).`);
    }
    if ((fd.kind === 'prob' || fd.kind === 'optprob') && !(v > 0 && v < 1)) {
      throw new Error(`${fd.label} phải nằm trong khoảng (0, 1).`);
    }
    return v;
  }

  const f4 = (v) => (Object.is(v, -0) ? 0 : v).toFixed(4);
  const bool = (s) => s === 'true';
  const distText = (r) => (r.dist === 'z' ? 'z (chuẩn tắc)' : `t (df = ${Number.isInteger(r.df) ? r.df : r.df.toFixed(2)})`);
  const critText = (r) => (Array.isArray(r.critical) ? `±${f4(r.critical[1])}` : f4(r.critical));
  const pText = (p) => (p < 0.0001 ? '< 0.0001' : f4(p));
  const H1 = { two: '≠', greater: '>', less: '<' };

  function testRows(r, v, h0, h1Left, h1Right) {
    return {
      ok: true,
      rows: [
        ['Giả thuyết', `H0: ${h0}; H1: ${h1Left} ${H1[v.alt]} ${h1Right}`],
        ['Thống kê', f4(r.stat)], ['Phân phối', distText(r)],
        ['Giá trị tới hạn', critText(r)], ['p-value', pText(r.pValue)], ['Mức ý nghĩa α', String(v.alpha)],
      ],
      conclusion: r.reject
        ? `Bác bỏ H0 ở mức ý nghĩa α = ${v.alpha}: có cơ sở cho rằng ${h1Left} ${H1[v.alt]} ${h1Right}.`
        : `Chưa đủ cơ sở bác bỏ H0 ở mức ý nghĩa α = ${v.alpha}.`,
    };
  }
  function ciRows(r, extra) {
    return {
      ok: true,
      rows: [['Khoảng tin cậy', `[${f4(r.lower)}; ${f4(r.upper)}]`], ['Độ chính xác ε', f4(r.margin)], ...extra],
      conclusion: `Với độ tin cậy đã chọn, tham số nằm trong [${f4(r.lower)}; ${f4(r.upper)}].`,
    };
  }

  const SOLVERS = [
    { id: 'ci-mean', label: 'Khoảng tin cậy cho kỳ vọng',
      fields: [f.num('xbar', 'x̄ (trung bình mẫu)'), f.pos('s', 's (độ lệch chuẩn mẫu)'), f.count('n', 'n (cỡ mẫu)'), CONF,
        f.bool('sigmaKnown', 'σ đã biết?', 'Đã biết', 'Chưa biết (dùng s)', 'false')],
      run: (v) => { const r = I.ciMean({ xbar: v.xbar, s: v.s, n: v.n, conf: v.conf, sigmaKnown: bool(v.sigmaKnown) });
        return ciRows(r, [['Phân phối', distText(r)], ['Giá trị tra bảng', f4(r.quantile)]]); } },
    { id: 'ci-prop', label: 'Khoảng tin cậy cho tỷ lệ',
      fields: [f.nonneg('x', 'x (số phần tử có tính chất)'), f.count('n', 'n (cỡ mẫu)'), CONF],
      check: (v) => { if (v.x > v.n) throw new Error('x phải nhỏ hơn hoặc bằng n.'); },
      run: (v) => { const r = I.ciProportion({ x: v.x, n: v.n, conf: v.conf });
        return ciRows(r, [['Tỷ lệ mẫu p̂', f4(r.phat)]]); } },
    { id: 'size-mean', label: 'Cỡ mẫu để ước lượng kỳ vọng',
      fields: [f.pos('s', 's (độ lệch chuẩn)'), f.pos('margin', 'ε (độ chính xác mong muốn)'), CONF],
      run: (v) => ({ ok: true, rows: [['Cỡ mẫu tối thiểu', String(I.sampleSizeMean(v))]],
        conclusion: 'Làm tròn lên số nguyên gần nhất.' }) },
    { id: 'size-prop', label: 'Cỡ mẫu để ước lượng tỷ lệ',
      fields: [f.optprob('p', 'p (tỷ lệ ước tính; để trống = 0,5)'), f.pos('margin', 'ε (độ chính xác mong muốn)'), CONF],
      run: (v) => ({ ok: true, rows: [['Cỡ mẫu tối thiểu', String(I.sampleSizeProportion(v))]],
        conclusion: 'Để trống p thì dùng p = 0,5 (trường hợp xấu nhất).' }) },
    { id: 'test-mean', label: 'Kiểm định một kỳ vọng',
      fields: [f.num('xbar', 'x̄ (trung bình mẫu)'), f.num('mu0', 'μ₀ (giá trị giả thuyết)'), f.pos('s', 's (độ lệch chuẩn)'),
        f.count('n', 'n (cỡ mẫu)'), ALPHA, f.alt(), f.bool('sigmaKnown', 'σ đã biết?', 'Đã biết', 'Chưa biết (dùng s)', 'false')],
      run: (v) => testRows(I.testMean({ ...v, sigmaKnown: bool(v.sigmaKnown) }), v, 'μ = μ₀', 'μ', 'μ₀') },
    { id: 'test-prop', label: 'Kiểm định một tỷ lệ',
      fields: [f.nonneg('x', 'x (số phần tử có tính chất)'), f.count('n', 'n (cỡ mẫu)'), f.prob('p0', 'p₀ (giá trị giả thuyết)'), ALPHA, f.alt()],
      check: (v) => { if (v.x > v.n) throw new Error('x phải nhỏ hơn hoặc bằng n.'); },
      run: (v) => testRows(I.testProportion(v), v, 'p = p₀', 'p', 'p₀') },
    { id: 'test-2mean', label: 'So sánh hai kỳ vọng',
      fields: [f.num('x1', 'x̄₁'), f.pos('s1', 's₁'), f.count('n1', 'n₁'), f.num('x2', 'x̄₂'), f.pos('s2', 's₂'), f.count('n2', 'n₂'),
        ALPHA, f.alt(), f.bool('equalVar', 'Mẫu nhỏ: phương sai', 'Bằng nhau (gộp)', 'Khác nhau (Welch)', 'true')],
      run: (v) => testRows(I.testTwoMeans({ ...v, equalVar: bool(v.equalVar) }), v, 'μ₁ = μ₂', 'μ₁', 'μ₂') },
    { id: 'test-2prop', label: 'So sánh hai tỷ lệ',
      fields: [f.nonneg('x1', 'x₁'), f.count('n1', 'n₁'), f.nonneg('x2', 'x₂'), f.count('n2', 'n₂'), ALPHA, f.alt()],
      check: (v) => { if (v.x1 > v.n1 || v.x2 > v.n2) throw new Error('x phải nhỏ hơn hoặc bằng n ở mỗi mẫu.'); },
      run: (v) => testRows(I.testTwoProportions(v), v, 'p₁ = p₂', 'p₁', 'p₂') },
  ];

  function run(id, raw) {
    const s = SOLVERS.find((x) => x.id === id);
    if (!s) return { ok: false, error: 'Không có loại bài này.' };
    try {
      const v = {};
      for (const fd of s.fields) v[fd.key] = parseField(fd, (raw || {})[fd.key]);
      if (s.check) s.check(v);
      return s.run(v);
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  return { list: SOLVERS, run };
});
