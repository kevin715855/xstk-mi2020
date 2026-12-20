/* Công cụ: tra giá trị tới hạn, máy chạy bài (khoảng tin cậy / kiểm định), sơ đồ chọn công thức. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;

  const f4 = (v) => (Number.isFinite(v) ? v.toFixed(4) : String(v));
  function readAlpha(raw) {
    let a = X.grader.parseNumber(String(raw));
    if (a >= 1 && a < 100) a /= 100;
    return a > 0 && a < 1 ? a : NaN;
  }
  const field = (label, control) => h('div', { class: 'field' }, h('label', {}, label), control);
  const options = (pairs, sel) => pairs.map(([v, l]) => h('option', { value: v, selected: v === sel }, l));

  function definition(rows) {
    return h('div', { class: 'out' }, h('dl', {}, rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
  }

  // ---------- 1. Tra giá trị tới hạn ----------
  function lookupCard() {
    const dist = h('select', { 'aria-label': 'Phân phối' }, options([['z', 'Chuẩn tắc z'], ['t', 'Student t'], ['chi2', 'Chi bình phương χ²']], 'z'));
    const side = h('select', { 'aria-label': 'Một hay hai phía' }, options([['two', 'Hai phía (α/2 mỗi đuôi)'], ['one', 'Một phía (α)']], 'two'));
    const alpha = h('input', { type: 'text', inputmode: 'decimal', value: '0,05', 'aria-label': 'Mức ý nghĩa' });
    const df = h('input', { type: 'text', inputmode: 'numeric', value: '9', 'aria-label': 'Bậc tự do' });
    const dfField = field('Bậc tự do (df)', df);
    const out = h('div', { 'aria-live': 'polite' });

    function compute() {
      dfField.hidden = dist.value === 'z';
      const a = readAlpha(alpha.value);
      const d = X.grader.parseNumber(df.value);
      if (Number.isNaN(a)) { out.replaceChildren(h('div', { class: 'result no' }, 'α phải nằm giữa 0 và 1 (hoặc 0–100%).')); return; }
      if (dist.value !== 'z' && !(Number.isInteger(d) && d >= 1)) {
        out.replaceChildren(h('div', { class: 'result no' }, 'Bậc tự do phải là số nguyên ≥ 1.')); return;
      }
      const S = X.stats, two = side.value === 'two';
      let rows;
      if (dist.value === 'z') {
        rows = two ? [[`zα/2 (phân vị ${1 - a / 2})`, '±' + f4(S.normInv(1 - a / 2))]]
          : [[`zα (phân vị ${1 - a})`, f4(S.normInv(1 - a))]];
      } else if (dist.value === 't') {
        rows = two ? [[`tα/2;${d} (df = ${d})`, '±' + f4(S.tInv(1 - a / 2, d))]]
          : [[`tα;${d} (df = ${d})`, f4(S.tInv(1 - a, d))]];
      } else {
        rows = two ? [[`χ²(α/2), df=${d} (đuôi trái)`, f4(S.chi2Inv(a / 2, d))], [`χ²(1−α/2), df=${d} (đuôi phải)`, f4(S.chi2Inv(1 - a / 2, d))]]
          : [[`χ²(1−α), df=${d} (P(X ≤ x) = ${1 - a})`, f4(S.chi2Inv(1 - a, d))], [`χ²(α), df=${d} (P(X ≤ x) = ${a})`, f4(S.chi2Inv(a, d))]];
      }
      out.replaceChildren(definition(rows));
    }
    [dist, side, alpha, df].forEach((c) => c.addEventListener('input', compute));
    compute();
    return h('section', { class: 'card' }, h('h2', {}, 'Tra giá trị tới hạn'),
      h('div', { class: 'grid2' }, field('Phân phối', dist), field('Phía', side), field('α (vd 0,05 hoặc 5)', alpha), dfField), out);
  }

  // ---------- 2. Máy chạy bài ----------
  function solverCard() {
    const typeSel = h('select', { 'aria-label': 'Loại bài' },
      X.solvers.list.map((s) => h('option', { value: s.id }, s.label)));
    const form = h('div', { class: 'grid2' });
    const out = h('div', { 'aria-live': 'polite' });
    let controls = {};

    function build() {
      const s = X.solvers.list.find((x) => x.id === typeSel.value);
      controls = {};
      form.replaceChildren(...s.fields.map((fd) => {
        const c = fd.kind === 'select'
          ? h('select', { 'aria-label': fd.label }, options(fd.options, fd.def))
          : h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', value: fd.def || '', 'aria-label': fd.label });
        controls[fd.key] = c;
        return field(fd.label, c);
      }));
      out.replaceChildren();
    }
    function calc() {
      const vals = {};
      for (const [k, c] of Object.entries(controls)) vals[k] = c.value;
      const r = X.solvers.run(typeSel.value, vals);
      if (!r.ok) { out.replaceChildren(h('div', { class: 'result no' }, r.error)); return; }
      out.replaceChildren(definition(r.rows), h('div', { class: 'result ok' }, r.conclusion));
    }
    typeSel.addEventListener('change', build);
    build();
    return h('section', { class: 'card' }, h('h2', {}, 'Máy chạy bài'),
      h('p', { class: 'muted' }, 'Nhập số liệu của đề để kiểm tra kết quả bạn tính tay. Dùng dấu phẩy hoặc dấu chấm đều được.'),
      field('Loại bài', typeSel), form,
      h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: calc }, 'Tính')), out);
  }

  // ---------- 3. Sơ đồ chọn công thức ----------
  function treeCard() {
    const T = X.decisionTree;
    const body = h('div');
    let path = [T.root];

    function draw() {
      const node = T.nodes[path[path.length - 1]];
      body.replaceChildren();
      if (!node.leaf) {
        body.append(h('p', { class: 'tree-q' }, node.q),
          h('div', { class: 'choices' }, node.options.map((o) => h('button', { class: 'btn', type: 'button',
            onclick: () => { path.push(o.next); draw(); } }, o.label))));
      } else {
        const has = !!X.registry.lesson(node.lesson);
        body.append(h('h3', {}, node.title), h('div', { class: 'card', html: '$$' + node.tex + '$$' }),
          node.note ? h('p', { class: 'note' }, node.note) : null,
          has ? h('a', { class: 'btn', href: '#/lesson/' + node.lesson }, 'Xem bài ' + node.lesson)
            : h('p', { class: 'muted' }, 'Xem bài ' + node.lesson + ' (sắp có).'));
      }
      body.append(h('div', { class: 'row' },
        path.length > 1 ? h('button', { class: 'btn', type: 'button', onclick: () => { path.pop(); draw(); } }, '← Quay lại') : null,
        path.length > 1 ? h('button', { class: 'btn', type: 'button', onclick: () => { path = [T.root]; draw(); } }, 'Làm lại') : null));
      ui.typeset(body);
    }
    draw();
    return h('section', { class: 'card' }, h('h2', {}, 'Bài này dùng công thức nào?'), body);
  }

  ui.views.tools = {
    render(container) {
      container.append(h('h1', {}, 'Công cụ'), lookupCard(), solverCard(), treeCard());
    },
  };
})(typeof self !== 'undefined' ? self : this);
