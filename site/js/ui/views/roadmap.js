/* Lộ trình: 5 chương → bài, kèm tiến độ và nút "Học tiếp". */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;

  function lessonStats(lessonId) {
    const ids = X.registry.exercises({ lesson: lessonId }).map((e) => e.id);
    return X.progress.summarize(X.appStore.allAttempts(), ids);
  }

  function nextLessonId() {
    for (const n of X.outline.priority) {
      const ch = X.outline.chapters.find((c) => c.n === n);
      for (const [id] of ch.lessons) {
        if (!X.registry.lesson(id)) continue;
        const s = lessonStats(id);
        if (s.total === 0 || s.attempted < s.total) return id;
      }
    }
    return null;
  }

  function lessonRow([id, title]) {
    const ready = !!X.registry.lesson(id);
    const s = lessonStats(id);
    const meta = !ready ? 'Sắp có'
      : s.total === 0 ? 'Chỉ có lý thuyết'
      : `${s.attempted}/${s.total} bài` + (s.pctCorrect === null ? '' : ` · ${s.pctCorrect}% đúng`);
    const inner = [h('span', { class: 'lesson-id' }, id), h('span', { class: 'lesson-title' }, title),
      h('span', { class: 'lesson-meta' }, meta)];
    return ready
      ? h('a', { class: 'lesson-row', href: '#/lesson/' + id }, inner)
      : h('div', { class: 'lesson-row disabled' }, inner);
  }

  ui.views.roadmap = {
    render(container) {
      const next = nextLessonId();
      container.append(
        h('h1', {}, 'Lộ trình ôn thi cuối kỳ'),
        h('p', { class: 'muted' }, 'Thứ tự ưu tiên: chương 5 → 4 → 3, sau đó luyện dạng khó của chương 1–2.'));
      if (next) container.append(h('a', { class: 'btn primary', href: '#/lesson/' + next }, 'Học tiếp: bài ' + next));
      for (const n of X.outline.priority) {
        const ch = X.outline.chapters.find((c) => c.n === n);
        container.append(h('section', { class: 'card' },
          h('h2', {}, `Chương ${ch.n}. ${ch.title}`),
          h('div', { class: 'lesson-list' }, ch.lessons.map(lessonRow))));
      }
    },
  };
})(typeof self !== 'undefined' ? self : this);
