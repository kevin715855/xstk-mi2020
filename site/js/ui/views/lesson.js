/* Trang bài học: tóm tắt, công thức, ví dụ mẫu, danh sách bài tập theo dạng. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;
  const DOTS = { 1: '●○○', 2: '●●○', 3: '●●●' };

  function exerciseItem(e, attempts) {
    const st = X.progress.statusOf(attempts, e.id);
    return h('li', {},
      h('a', { href: '#/practice/' + encodeURIComponent(e.id) },
        h('span', { class: 'ex-id' }, 'Bài ' + e.id),
        h('span', { class: 'dots', title: 'Độ khó ' + e.difficulty }, DOTS[e.difficulty]),
        h('span', { class: 'badge ' + st }, ui.statusLabel[st]),
        e.verified ? null : h('span', { class: 'badge warn-b' }, 'chưa kiểm chứng'),
        e.flag === 'ambiguous' ? h('span', { class: 'badge warn-b' }, 'đề mơ hồ') : null));
  }

  ui.views.lesson = {
    render(container, params) {
      const id = params[0];
      const l = X.registry.lesson(id);
      if (!l) {
        container.append(h('h1', {}, 'Bài ' + id), h('p', { class: 'muted' }, 'Bài này chưa được soạn.'),
          h('a', { href: '#/' }, '← Về Lộ trình'));
        return;
      }
      container.append(h('p', {}, h('a', { href: '#/' }, '← Lộ trình')),
        h('h1', {}, `${l.id}. ${l.title}`),
        h('div', { class: 'prose', html: l.summary }));
      if (l.note) container.append(h('p', { class: 'note' }, l.note));

      if (l.formulas.length) {
        container.append(h('h2', {}, 'Công thức'),
          h('div', { class: 'table-wrap' }, h('table', { class: 'formulas' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Tên'), h('th', {}, 'Công thức'), h('th', {}, 'Khi nào dùng'))),
            h('tbody', {}, l.formulas.map((f) => h('tr', {},
              h('td', { html: f.name }), h('td', { html: '$$' + f.tex + '$$' }), h('td', { html: f.when })))))));
      }
      if (l.examples.length) {
        container.append(h('h2', {}, 'Ví dụ mẫu'),
          ...l.examples.map((ex) => h('details', { class: 'card' },
            h('summary', {}, ex.title),
            h('div', { class: 'prose', html: ex.problem }),
            h('div', { class: 'prose solution', html: ex.solution }))));
      }
      const exs = X.registry.exercises({ lesson: id });
      if (exs.length) {
        const attempts = X.appStore.allAttempts();
        container.append(h('h2', {}, `Bài tập (${exs.length})`));
        for (const t of X.registry.tags()) {
          const group = exs.filter((e) => e.tag === t.id);
          if (!group.length) continue;
          container.append(h('section', { class: 'card' }, h('h3', {}, t.label),
            h('ul', { class: 'ex-list' }, group.map((e) => exerciseItem(e, attempts)))));
        }
      }
    },
  };
})(typeof self !== 'undefined' ? self : this);
