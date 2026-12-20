/* Dữ liệu: xuất, nhập, xóa lịch sử làm bài. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;

  function stamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  }

  ui.views.data = {
    render(container) {
      const store = X.appStore;
      const msg = h('div', { 'aria-live': 'polite' });
      const say = (text, ok) => msg.replaceChildren(h('div', { class: 'result ' + (ok ? 'ok' : 'no') }, text));
      const total = store.allAttempts().length;
      const exCount = new Set(store.allAttempts().map((a) => a.exerciseId)).size;

      const fileInput = h('input', { type: 'file', accept: 'application/json,.json', 'aria-label': 'Chọn file JSON' });
      const mode = (v, label, checked) => h('label', { class: 'choice' },
        h('input', { type: 'radio', name: 'mode', value: v, checked }), h('span', {}, label));
      const modeBox = h('div', { class: 'choices' },
        mode('merge', 'Gộp vào dữ liệu hiện có (không nhân đôi)', true),
        mode('replace', 'Thay thế toàn bộ dữ liệu hiện có', false));

      container.append(
        h('h1', {}, 'Dữ liệu làm bài'),
        h('p', { class: 'muted' }, `Hiện có ${total} lần làm bài, ${exCount} bài khác nhau.`),
        h('section', { class: 'card' }, h('h2', {}, 'Xuất (sao lưu)'),
          h('p', { class: 'muted' }, 'Tải file JSON để sao lưu hoặc gửi cho Claude phân tích điểm yếu.'),
          h('button', { class: 'btn primary', type: 'button', onclick: () => {
            const blob = new Blob([store.exportJson()], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = h('a', { href: url, download: `xstk-progress-${stamp()}.json` });
            document.body.append(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            say('Đã xuất file.', true);
          } }, 'Xuất file JSON')),
        h('section', { class: 'card' }, h('h2', {}, 'Nhập'), fileInput, modeBox,
          h('button', { class: 'btn', type: 'button', onclick: () => {
            const f = fileInput.files && fileInput.files[0];
            if (!f) { say('Hãy chọn một file JSON trước.', false); return; }
            const m = modeBox.querySelector('input:checked').value;
            if (m === 'replace' && !confirm('Thay thế toàn bộ dữ liệu hiện có bằng nội dung file?')) return;
            const reader = new FileReader();
            reader.onload = () => {
              try {
                const r = store.importJson(String(reader.result), m);
                say(`Đã nhập: thêm ${r.added} bản ghi. Dữ liệu hiện có: ${store.allAttempts().length}.`, true);
              } catch (err) { say('Không nhập được: ' + err.message + ' Dữ liệu hiện có không bị thay đổi.', false); }
            };
            reader.onerror = () => say('Không đọc được file.', false);
            reader.readAsText(f);
          } }, 'Nhập')),
        h('section', { class: 'card' }, h('h2', {}, 'Xóa'),
          h('button', { class: 'btn danger', type: 'button', onclick: () => {
            if (!confirm('Xóa toàn bộ lịch sử làm bài? Không thể hoàn tác (hãy xuất file trước).')) return;
            store.clear();
            say('Đã xóa toàn bộ dữ liệu.', true);
          } }, 'Xóa tất cả')),
        msg);
    },
  };
})(typeof self !== 'undefined' ? self : this);
