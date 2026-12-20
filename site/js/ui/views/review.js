/* Ôn tập: hàng đợi bài cần làm lại (theo lịch sử làm bài) và bảng công thức theo chương. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;
  const DOTS = { 1: '●○○', 2: '●●○', 3: '●●●' };
  const SESSION_SIZE = 10, PAGE = 15;
  const REASON_LABELS = {
    'wrong': 'Làm sai', 'partial': 'Làm đúng một phần', 'shaky': 'Mới sửa, làm lại cho chắc',
    'stale': 'Lâu chưa ôn', 'todo-weak': 'Chưa làm · dạng còn yếu', 'todo': 'Chưa làm',
  };
  const REASON_SHORT = {
    'wrong': 'Sai', 'partial': 'Một phần', 'shaky': 'Mới sửa', 'stale': 'Lâu chưa ôn',
    'todo-weak': 'Dạng yếu', 'todo': 'Chưa làm',
  };
  const BADGE_CLASS = { wrong: 'wrong', partial: 'partial' };

  // Bộ lọc giữ trong bộ nhớ, để quay lại trang vẫn còn.
  const state = { reason: null, chapter: null, tag: null, shown: PAGE, fChapter: null, query: '' };

  function chip(label, pressed, onclick) {
    return h('button', { class: 'chip', type: 'button', 'aria-pressed': pressed ? 'true' : 'false', onclick }, label);
  }
  const plain = (s) => String(s).replace(/<[^>]*>/g, ' ').toLowerCase();

  function tabs(active) {
    return h('div', { class: 'tabs', role: 'navigation', 'aria-label': 'Ôn tập' },
      h('a', { class: 'tab', href: '#/review', 'aria-current': active === 'queue' ? 'page' : null }, 'Làm lại bài'),
      h('a', { class: 'tab', href: '#/review/formulas', 'aria-current': active === 'formulas' ? 'page' : null }, 'Bảng công thức'));
  }

  // ---------- Tab 1: hàng đợi ----------
  function queueTab(container) {
    const exs = X.registry.exercises();
    const attempts = X.appStore.allAttempts();
    const byId = new Map(exs.map((e) => [e.id, e]));
    const tagLabel = (id) => { const t = X.registry.tags().find((x) => x.id === id); return t ? t.label : id; };
    const weak = X.review.weakTags(exs, attempts, {});
    const queue = X.review.buildQueue(exs, attempts, { now: Date.now(), priority: X.outline.priority, weak });
    if (state.tag && !exs.some((e) => e.tag === state.tag)) state.tag = null;

    const filtered = () => queue.filter((q) => {
      const e = byId.get(q.id);
      return (!state.reason || q.reason === state.reason) && (!state.chapter || e.chapter === state.chapter) &&
        (!state.tag || e.tag === state.tag);
    });

    container.append(h('p', { class: 'muted' },
      'Bài làm sai và làm đúng một phần nằm trên cùng, rồi đến bài mới sửa (làm lại sau ít nhất 12 giờ), ' +
      'bài đã hơn 7 ngày chưa ôn, và bài chưa làm. Cùng mức thì theo thứ tự chương 5 → 4 → 3 → 1 → 2.'));
    if (!attempts.length) {
      container.append(h('p', { class: 'note' },
        'Chưa có lịch sử làm bài nên hàng đợi toàn là bài chưa làm. Làm vài bài ở Lộ trình, ' +
        'bài sai sẽ tự lên đầu danh sách này.'));
    }

    // dạng bài còn yếu
    if (weak.length) {
      const rows = weak.map((w) => h('tr', {},
        h('td', {}, tagLabel(w.tag)),
        h('td', {}, `${w.correct}/${w.attempted} (${w.pctCorrect}%)`),
        h('td', {}, w.topError && ui.errorLabels ? ui.errorLabels[w.topError] : '—'),
        h('td', {}, h('button', { class: 'btn', type: 'button', onclick: () => {
          state.tag = w.tag; state.reason = null; state.shown = PAGE; redrawAll();
        } }, 'Luyện'))));
      container.append(h('section', { class: 'card' }, h('h2', {}, 'Dạng bài còn yếu'),
        h('p', { class: 'muted' }, 'Dạng đã làm từ 2 bài trở lên mà đúng dưới 60%.'),
        h('div', { class: 'table-wrap' }, h('table', {},
          h('thead', {}, h('tr', {}, h('th', {}, 'Dạng'), h('th', {}, 'Đúng'), h('th', {}, 'Lỗi hay gặp'), h('th', {}, ''))),
          h('tbody', {}, rows)))));
    }

    const filterBox = h('div', { class: 'card' });
    const listBox = h('div', {});
    container.append(filterBox, listBox);

    function drawFilters() {
      const counts = {};
      for (const q of queue) counts[q.reason] = (counts[q.reason] || 0) + 1;
      const reasonChips = [chip(`Tất cả (${queue.length})`, !state.reason, () => { state.reason = null; state.shown = PAGE; redrawAll(); })];
      for (const r of X.review.REASONS) {
        if (!counts[r]) continue;
        reasonChips.push(chip(`${REASON_SHORT[r]} (${counts[r]})`, state.reason === r,
          () => { state.reason = state.reason === r ? null : r; state.shown = PAGE; redrawAll(); }));
      }
      const chapterSel = h('select', { 'aria-label': 'Chương', onchange: (ev) => {
        state.chapter = ev.target.value ? Number(ev.target.value) : null; state.shown = PAGE; redrawAll();
      } }, h('option', { value: '' }, 'Mọi chương'),
        X.outline.priority.map((n) => h('option', { value: String(n), selected: state.chapter === n }, 'Chương ' + n)));
      filterBox.replaceChildren(h('div', { class: 'chips' }, reasonChips),
        h('div', { class: 'row' }, chapterSel,
          state.tag ? chip('Dạng: ' + tagLabel(state.tag) + ' ✕', true,
            () => { state.tag = null; state.shown = PAGE; redrawAll(); }) : null));
    }

    function drawList() {
      const list = filtered();
      if (!list.length) {
        listBox.replaceChildren(h('p', { class: 'muted' },
          queue.length ? 'Không có bài nào khớp bộ lọc.' : 'Không còn bài nào cần ôn. Làm tốt lắm.'));
        return;
      }
      const shown = list.slice(0, state.shown);
      const startId = list[0].id;
      const parts = [
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', type: 'button', onclick: () => {
            ui.reviewSession = { ids: list.slice(0, SESSION_SIZE).map((q) => q.id) };
            location.hash = '#/practice/' + encodeURIComponent(startId);
          } }, `Bắt đầu phiên ôn ${Math.min(SESSION_SIZE, list.length)} bài`),
          h('span', { class: 'muted' }, `${list.length} bài trong danh sách`)),
        h('ul', { class: 'ex-list card' }, shown.map((q) => {
          const e = byId.get(q.id);
          const last = X.appStore.attemptsFor(e.id).filter((a) => a.correct !== true && a.errorType)
            .sort((x, y) => y.timestamp - x.timestamp)[0];
          return h('li', {}, h('a', { href: '#/practice/' + encodeURIComponent(e.id),
            onclick: () => { ui.reviewSession = null; } },
            h('span', { class: 'ex-id' }, 'Bài ' + e.id),
            h('span', { class: 'badge ' + (BADGE_CLASS[q.reason] || ''), title: REASON_LABELS[q.reason] }, REASON_SHORT[q.reason]),
            h('span', { class: 'dots', title: 'Độ khó ' + e.difficulty }, DOTS[e.difficulty]),
            h('span', { class: 'muted' }, tagLabel(e.tag)),
            last && ui.errorLabels ? h('span', { class: 'muted' }, '· ' + ui.errorLabels[last.errorType]) : null));
        })),
      ];
      if (list.length > shown.length) {
        parts.push(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
          state.shown += PAGE; drawList();
        } }, `Hiện thêm (${list.length - shown.length} bài nữa)`)));
      }
      listBox.replaceChildren(...parts);
    }

    function redrawAll() { drawFilters(); drawList(); }
    redrawAll();
  }

  // ---------- Tab 2: bảng công thức ----------
  function formulasTab(container) {
    if (state.fChapter === null) state.fChapter = X.outline.priority[0];
    const chips = h('div', { class: 'chips' });
    const search = h('input', { type: 'text', 'aria-label': 'Tìm công thức', placeholder: 'Tìm công thức (vd: tin cậy, Bayes, phương sai)',
      value: state.query, autocomplete: 'off', oninput: (ev) => { state.query = ev.target.value; drawBody(); } });
    const body = h('div', {});
    container.append(h('p', { class: 'muted' },
      'Tất cả công thức trong các bài học, gom theo chương — xem nhanh trước khi làm bài hoặc đi thi.'),
      chips, h('div', { class: 'row' }, search), body);

    function drawChips() {
      chips.replaceChildren(...X.outline.priority.map((n) => chip('Chương ' + n, state.fChapter === n, () => {
        state.fChapter = n; drawChips(); drawBody();
      })));
    }
    function drawBody() {
      const q = state.query.trim().toLowerCase();
      const lessons = X.registry.lessons().filter((l) => l.chapter === state.fChapter && l.formulas.length);
      const blocks = [];
      for (const l of lessons) {
        const rows = l.formulas.filter((f) => !q || plain(f.name + ' ' + f.when).includes(q) || f.tex.toLowerCase().includes(q));
        if (!rows.length) continue;
        blocks.push(h('details', { class: 'card', open: true },
          h('summary', {}, `${l.id}. ${l.title} (${rows.length})`),
          h('div', { class: 'table-wrap' }, h('table', { class: 'formulas' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Tên'), h('th', {}, 'Công thức'), h('th', {}, 'Khi nào dùng'))),
            h('tbody', {}, rows.map((f) => h('tr', {}, h('td', { html: f.name }),
              h('td', { html: '$$' + f.tex + '$$' }), h('td', { html: f.when }))))))));
      }
      body.replaceChildren(...(blocks.length ? blocks : [h('p', { class: 'muted' },
        q ? 'Không có công thức nào khớp "' + state.query.trim() + '" trong chương này.' : 'Chương này chưa có công thức.')]));
      ui.typeset(body);
    }
    drawChips();
    drawBody();
  }

  ui.views.review = {
    render(container, params) {
      const tab = params[0] === 'formulas' ? 'formulas' : 'queue';
      container.append(h('h1', {}, 'Ôn tập'), tabs(tab));
      if (tab === 'formulas') formulasTab(container); else queueTab(container);
    },
  };
})(typeof self !== 'undefined' ? self : this);
