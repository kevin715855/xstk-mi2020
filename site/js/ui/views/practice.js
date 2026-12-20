/* Làm bài: đề → nhập đáp án → xem lời giải → tự đánh giá và ghi lại lỗi sai. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;
  const DOTS = { 1: '●○○', 2: '●●○', 3: '●●●' };
  const ERROR_LABELS = {
    'no-pattern': 'Không nhận ra dạng bài',
    'wrong-formula': 'Nhớ sai công thức',
    'calc': 'Tính sai',
    'misread': 'Đọc sai đề',
    'no-start': 'Không biết bắt đầu',
    'other': 'Khác',
  };
  ui.errorLabels = ERROR_LABELS;
  const CORRECT_OPTIONS =[['true', 'Đúng'], ['false', 'Sai'], ['partial', 'Một phần']];

  function answerText(e) {
    if (e.kind === 'number') return `Đáp án: <strong>${e.answer.value}</strong>` + (e.answer.unit ? ' ' + e.answer.unit : '');
    if (e.kind === 'choice') return `Đáp án: <strong>${e.answer.choice}</strong>`;
    return e.answer.final;
  }

  function solutionBlock(e) {
    const parts = [h('div', { class: 'card prose', html: answerText(e) })];
    if (e.steps.length) {
      parts.push(h('h3', {}, 'Lời giải từng bước'),
        h('ol', { class: 'steps' }, e.steps.map((s) => h('li', { html: s }))));
    }
    if (e.casio) {
      parts.push(h('div', { class: 'casio' }, h('strong', {}, 'Bấm máy Casio'),
        e.casio.tested ? null : h('span', { class: 'badge warn-b', style: 'margin-left:8px' }, 'chưa thử trên máy'),
        h('div', { class: 'prose', html: e.casio.text })));
    }
    if (e.pitfalls && e.pitfalls.length) {
      parts.push(h('div', { class: 'pitfalls' }, h('strong', {}, 'Lỗi hay gặp'),
        h('ul', {}, e.pitfalls.map((p) => h('li', { html: p })))));
    }
    return parts;
  }

  ui.views.practice = {
    render(container, params) {
      const id = params[0];
      const e = X.registry.exercise(id);
      if (!e) {
        container.append(h('h1', {}, 'Bài ' + id), h('p', { class: 'muted' }, 'Không tìm thấy bài tập này.'),
          h('a', { href: '#/' }, '← Về Lộ trình'));
        return;
      }
      const startedAt = Date.now();
      const tag = X.registry.tags().find((t) => t.id === e.tag);
      const store = X.appStore;
      let autoCorrect = null;

      const feedback = h('div', { 'aria-live': 'polite' });
      const reveal = h('div', { hidden: true });
      const saveBox = h('div', { hidden: true, class: 'card' });
      const saved = h('div', { 'aria-live': 'polite' });

      container.append(
        h('p', {}, h('a', { href: '#/lesson/' + e.lesson }, '← Bài ' + e.lesson)),
        h('h1', {}, 'Bài ' + e.id),
        h('div', { class: 'row' },
          h('span', { class: 'dots', title: 'Độ khó ' + e.difficulty }, DOTS[e.difficulty]),
          tag ? h('span', { class: 'badge' }, tag.label) : null,
          e.verified ? null : h('span', { class: 'badge warn-b' }, 'chưa kiểm chứng'),
          e.flag === 'ambiguous' ? h('span', { class: 'badge warn-b' }, 'đề mơ hồ') : null,
          h('span', { class: 'muted' }, 'Nguồn: ' + e.source.ref)));
      if (e.flag === 'ambiguous' && e.note) container.append(h('p', { class: 'note' }, e.note));
      const prev = store.attemptsFor(e.id);
      if (prev.length) {
        const l = prev.reduce((a, b) => (b.timestamp >= a.timestamp ? b : a));
        const st = l.correct === true ? 'đúng' : l.correct === 'partial' ? 'một phần' : 'sai';
        container.append(h('p', { class: 'muted' }, `Đã làm ${prev.length} lần; lần gần nhất: ${st}` +
          (l.errorType ? ` (${ERROR_LABELS[l.errorType]})` : '') + '.'));
      }
      container.append(h('div', { class: 'card prompt prose', html: e.prompt }));

      function showReveal() {
        if (!reveal.hidden) return;
        reveal.replaceChildren(...solutionBlock(e));
        reveal.hidden = false;
        saveBox.hidden = false;
        ui.typeset(reveal);
      }

      // --- nhập đáp án ---
      let answerInput = null;
      if (e.kind === 'number') {
        answerInput = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Đáp án' });
        container.append(h('div', { class: 'row' }, answerInput,
          h('button', { class: 'btn primary', type: 'button', onclick: () => {
            const raw = answerInput.value;
            if (Number.isNaN(X.grader.parseNumber(raw))) {
              feedback.replaceChildren(h('div', { class: 'result no' }, 'Hãy nhập một số (có thể dùng dấu phẩy, ví dụ 1,96).'));
              return;
            }
            autoCorrect = X.grader.gradeNumber(raw, e.answer);
            feedback.replaceChildren(h('div', { class: 'result ' + (autoCorrect ? 'ok' : 'no') },
              autoCorrect ? 'Đúng.' : 'Chưa đúng.'));
            showReveal();
            setCorrect(autoCorrect ? 'true' : 'false');
          } }, 'Kiểm tra')));
      } else if (e.kind === 'choice') {
        const chosen = { v: '' };
        container.append(h('div', { class: 'choices' }, e.choices.map((c) => h('label', { class: 'choice' },
          h('input', { type: 'radio', name: 'choice', value: c, onchange: () => { chosen.v = c; } }),
          h('span', { html: c })))),
          h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => {
            if (!chosen.v) { feedback.replaceChildren(h('div', { class: 'result no' }, 'Hãy chọn một đáp án.')); return; }
            autoCorrect = X.grader.gradeChoice(chosen.v, e.answer);
            feedback.replaceChildren(h('div', { class: 'result ' + (autoCorrect ? 'ok' : 'no') },
              autoCorrect ? 'Đúng.' : 'Chưa đúng.'));
            showReveal();
            setCorrect(autoCorrect ? 'true' : 'false');
          } }, 'Kiểm tra')));
      } else {
        container.append(h('div', { class: 'row' },
          h('button', { class: 'btn primary', type: 'button', onclick: showReveal }, 'Xem lời giải')));
      }
      container.append(feedback, reveal);

      // --- tự đánh giá và lưu ---
      const radios = CORRECT_OPTIONS.map(([v, label]) => h('label', { class: 'choice' },
        h('input', { type: 'radio', name: 'correct', value: v, onchange: syncErrorField }), h('span', {}, label)));
      const errorSelect = h('select', { 'aria-label': 'Lý do sai' },
        h('option', { value: '' }, '— chọn lý do —'),
        Object.entries(ERROR_LABELS).map(([k, label]) => h('option', { value: k }, label)));
      const errorField = h('div', { class: 'field', hidden: true }, h('label', {}, 'Lý do sai'), errorSelect);
      const note = h('textarea', { 'aria-label': 'Ghi chú', placeholder: 'Ghi chú (không bắt buộc)' });
      const msg = h('div', { class: 'error', 'aria-live': 'polite' });

      function currentCorrect() {
        const r = radios.map((l) => l.querySelector('input')).find((i) => i.checked);
        return r ? r.value : null;
      }
      function setCorrect(v) {
        radios.map((l) => l.querySelector('input')).forEach((i) => { i.checked = i.value === v; });
        syncErrorField();
      }
      function syncErrorField() {
        const v = currentCorrect();
        errorField.hidden = !(v === 'false' || v === 'partial');
      }

      saveBox.append(h('h3', {}, 'Bạn làm thế nào?'), h('div', { class: 'choices' }, radios), errorField,
        h('div', { class: 'field' }, h('label', {}, 'Ghi chú'), note), msg,
        h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => {
          const v = currentCorrect();
          if (!v) { msg.textContent = 'Hãy chọn Đúng, Sai hoặc Một phần.'; return; }
          const correct = v === 'true' ? true : v === 'false' ? false : 'partial';
          if (correct !== true && !errorSelect.value) { msg.textContent = 'Hãy chọn lý do sai để phân tích sau này.'; return; }
          try {
            store.recordAttempt({
              exerciseId: e.id, timestamp: Date.now(), correct,
              timeSpentSec: Math.round((Date.now() - startedAt) / 1000),
              errorType: correct === true ? null : errorSelect.value, note: note.value.trim(),
            });
          } catch (err) { msg.textContent = err.message; return; }
          msg.textContent = '';
          const sess = ui.reviewSession;
          const at = sess ? sess.ids.indexOf(e.id) : -1;
          if (at >= 0) {
            const sNext = sess.ids[at + 1];
            saved.replaceChildren(h('div', { class: 'result ok' }, `Đã lưu. Phiên ôn: ${at + 1}/${sess.ids.length} bài.`),
              h('div', { class: 'row' },
                sNext
                  ? h('a', { class: 'btn primary', href: '#/practice/' + encodeURIComponent(sNext) }, 'Bài ôn tiếp theo: ' + sNext)
                  : h('span', { class: 'muted' }, 'Hết phiên ôn.'),
                h('a', { class: 'btn', href: '#/review' }, 'Về Ôn tập')));
            return;
          }
          const next = X.progress.nextSameTag(X.registry.exercises(), store.allAttempts(), e.id);
          saved.replaceChildren(h('div', { class: 'result ok' }, 'Đã lưu.'),
            h('div', { class: 'row' },
              next ? h('a', { class: 'btn primary', href: '#/practice/' + encodeURIComponent(next) }, 'Bài tiếp theo cùng dạng: ' + next) : null,
              h('a', { class: 'btn', href: '#/lesson/' + e.lesson }, 'Về bài học')));
        } }, 'Lưu kết quả')), saved);
      container.append(saveBox);
    },
  };
})(typeof self !== 'undefined' ? self : this);
