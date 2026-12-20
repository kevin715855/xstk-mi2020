/* Phân tích: kết quả làm bài theo chương, dạng, độ khó, lý do sai, nhịp học; kèm bản tóm tắt để gửi Claude. */
(function (root) {
  const X = root.XSTK, ui = X.ui, h = ui.h;
  const DOTS = { 1: '●○○', 2: '●●○', 3: '●●●' };
  let showAllTags = false;

  const tagLabel = (id) => { const t = X.registry.tags().find((x) => x.id === id); return t ? t.label : id; };
  const errLabel = (k) => (ui.errorLabels && ui.errorLabels[k]) || k;
  const pctText = (p) => (p === null ? '—' : p + '%');
  function duration(sec) {
    if (!sec) return '0 phút';
    const m = Math.round(sec / 60);
    return m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ ' + (m % 60) + ' phút';
  }
  function mmss(sec) { return sec < 90 ? sec + ' giây' : Math.round(sec / 60) + ' phút'; }

  // thanh tỉ lệ: các đoạn [phần, class]
  function bar(parts, label) {
    return h('div', { class: 'bar', role: 'img', 'aria-label': label },
      parts.filter(([v]) => v > 0).map(([v, cls]) => h('i', { class: cls, style: 'width:' + v + '%' })));
  }
  function stat(value, label) {
    return h('div', { class: 'stat' }, h('div', { class: 'stat-v' }, String(value)), h('div', { class: 'stat-l' }, label));
  }

  function insights(a) {
    const out = [];
    const o = a.overall;
    if (o.attempted === 0) return out;
    const weakTag = a.tags.find((t) => t.attempted >= 2 && t.pctCorrect < 60);
    if (weakTag) out.push(`Dạng yếu nhất: “${tagLabel(weakTag.tag)}” — đúng ${weakTag.correct}/${weakTag.attempted}` +
      (weakTag.topError ? `, hay sai vì “${errLabel(weakTag.topError).toLowerCase()}”` : '') + '.');
    if (a.errors.length) out.push(`Lý do sai nhiều nhất: ${errLabel(a.errors[0].type).toLowerCase()} (${a.errors[0].share}% số lần sai).`);
    const ordered = X.outline.priority.map((n) => a.chapters.find((c) => c.chapter === n)).filter(Boolean);
    const lowest = ordered.slice().sort((x, y) => x.mastery - y.mastery)[0];
    if (lowest) out.push(`Chương đang thấp nhất: chương ${lowest.chapter} (${lowest.correct}/${lowest.total} bài đang đúng).`);
    if (a.errors.length && a.errors[0].type === 'no-pattern') out.push('Hay không nhận ra dạng bài: xem lại bảng “Khi nào dùng” trong Bảng công thức và sơ đồ ở mục Công cụ.');
    if (a.errors.length && a.errors[0].type === 'calc') out.push('Sai do tính toán: dùng Công cụ → máy chạy bài để đối chiếu số khi tự luyện.');
    return out;
  }

  ui.views.analysis = {
    render(container) {
      const attempts = X.appStore.allAttempts();
      const a = X.analysis.analyze(X.registry.exercises(), attempts, { now: Date.now(), days: 14 });
      const o = a.overall;
      container.append(h('h1', {}, 'Phân tích kết quả'));
      if (!o.attemptCount) {
        container.append(h('p', { class: 'note' }, 'Chưa có dữ liệu làm bài. Làm vài bài ở Lộ trình rồi quay lại — trang này sẽ cho thấy chương nào, dạng nào và lỗi nào cần ưu tiên.'),
          h('a', { class: 'btn primary', href: '#/' }, 'Về Lộ trình'));
        return;
      }

      container.append(h('div', { class: 'stats' },
        stat(`${o.attempted}/${o.total}`, 'bài đã làm'),
        stat(`${o.correct}`, `bài đang đúng (${pctText(o.mastery)} tổng số)`),
        stat(pctText(o.pctCorrect), 'đúng trên số bài đã làm'),
        stat(duration(o.timeSec), 'thời gian ghi nhận'),
        stat(`${o.activeDays}`, 'ngày có học')));

      const tips = insights(a);
      if (tips.length) {
        container.append(h('section', { class: 'card' }, h('h2', {}, 'Nên làm gì tiếp'),
          h('ul', {}, tips.map((t) => h('li', {}, t))),
          h('a', { class: 'btn primary', href: '#/review' }, 'Mở hàng đợi Ôn tập')));
      }

      // theo chương, theo thứ tự ưu tiên
      container.append(h('section', { class: 'card' }, h('h2', {}, 'Theo chương'),
        h('p', { class: 'muted' }, 'Xanh: đang đúng · đỏ: đã làm nhưng chưa đúng · trống: chưa làm.'),
        X.outline.priority.map((n) => a.chapters.find((c) => c.chapter === n)).filter(Boolean).map((c) => {
          const right = c.total ? 100 * c.correct / c.total : 0, bad = c.total ? 100 * (c.attempted - c.correct) / c.total : 0;
          return h('div', { class: 'bar-row' },
            h('div', { class: 'bar-label' }, h('strong', {}, 'Chương ' + c.chapter),
              h('span', { class: 'muted' }, ` ${c.correct}/${c.total} đúng · đã làm ${c.attempted} · ${pctText(c.pctCorrect)} trên số đã làm`)),
            bar([[right, 'ok'], [bad, 'bad']], `Chương ${c.chapter}: ${c.correct} đúng, ${c.attempted - c.correct} chưa đúng, ${c.total - c.attempted} chưa làm`));
        })));

      // theo dạng
      const tagRows = showAllTags ? a.tags : a.tags.slice(0, 8);
      const tagCard = h('section', { class: 'card' }, h('h2', {}, 'Theo dạng bài'),
        h('p', { class: 'muted' }, 'Sắp từ yếu đến mạnh (chỉ gồm dạng đã làm).'),
        h('div', { class: 'table-wrap' }, h('table', {},
          h('thead', {}, h('tr', {}, ['Dạng', 'Đúng', 'Thời gian TB', 'Lỗi hay gặp'].map((t) => h('th', {}, t)))),
          h('tbody', {}, tagRows.map((t) => h('tr', {},
            h('td', {}, tagLabel(t.tag)),
            h('td', {}, `${t.correct}/${t.attempted} (${pctText(t.pctCorrect)})`),
            h('td', {}, t.avgSec ? mmss(t.avgSec) : '—'),
            h('td', {}, t.topError ? errLabel(t.topError) : '—')))))));
      if (a.tags.length > 8) {
        tagCard.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
          showAllTags = !showAllTags; ui.render();
        } }, showAllTags ? 'Thu gọn' : `Xem cả ${a.tags.length} dạng`)));
      }
      container.append(tagCard);

      // lý do sai + độ khó
      if (a.errors.length) {
        const max = a.errors[0].count;
        container.append(h('section', { class: 'card' }, h('h2', {}, 'Lý do sai'),
          h('p', { class: 'muted' }, 'Tính trên mọi lần làm sai hoặc một phần, kể cả bài sau đó đã sửa đúng.'),
          a.errors.map((e) => h('div', { class: 'bar-row' },
            h('div', { class: 'bar-label' }, h('strong', {}, errLabel(e.type)), h('span', { class: 'muted' }, ` ${e.count} lần · ${e.share}%`)),
            bar([[100 * e.count / max, 'mid']], `${errLabel(e.type)}: ${e.count} lần`)))));
      }
      container.append(h('section', { class: 'card' }, h('h2', {}, 'Theo độ khó'),
        a.difficulty.filter((d) => d.total > 0).map((d) => h('div', { class: 'bar-row' },
          h('div', { class: 'bar-label' }, h('strong', {}, DOTS[d.difficulty]),
            h('span', { class: 'muted' }, d.attempted ? ` ${d.correct}/${d.attempted} đúng (${pctText(d.pctCorrect)}) · đã làm ${d.attempted}/${d.total}` : ` chưa làm (0/${d.total})`)),
          bar([[d.attempted ? 100 * d.correct / d.attempted : 0, 'ok'], [d.attempted ? 100 * (d.attempted - d.correct) / d.attempted : 0, 'bad']],
            `Độ khó ${d.difficulty}: ${d.correct}/${d.attempted} đúng`)))));

      // nhịp học
      const maxDay = Math.max(1, ...a.daily.map((d) => d.attempts));
      container.append(h('section', { class: 'card' }, h('h2', {}, '14 ngày gần nhất'),
        h('div', { class: 'days', role: 'img', 'aria-label': 'Số lần làm bài mỗi ngày trong 14 ngày gần nhất' },
          a.daily.map((d) => h('div', { class: 'day', title: `${d.day}: ${d.attempts} lần, ${d.correct} đúng` },
            h('div', { class: 'day-col' }, h('i', { class: 'day-bar', style: `height:${Math.round(100 * d.attempts / maxDay)}%` })),
            h('span', {}, d.day.slice(8))))),
        h('p', { class: 'muted' }, 'Cột cao = nhiều lần làm bài trong ngày; số dưới cột là ngày trong tháng.')));

      if (a.slowest.length) {
        container.append(h('section', { class: 'card' }, h('h2', {}, 'Bài tốn thời gian nhất'),
          h('ul', { class: 'ex-list' }, a.slowest.map((s) => h('li', {}, h('a', { href: '#/practice/' + encodeURIComponent(s.id) },
            h('span', { class: 'ex-id' }, 'Bài ' + s.id), h('span', { class: 'muted' }, 'trung bình ' + mmss(s.sec))))))));
      }

      // bản tóm tắt để gửi Claude
      const text = X.analysis.toText(a, { tag: tagLabel, error: errLabel });
      const box = h('textarea', { readonly: true, 'aria-label': 'Bản tóm tắt', rows: 8 });
      box.value = text;
      const copyMsg = h('span', { class: 'muted', 'aria-live': 'polite' });
      container.append(h('section', { class: 'card' }, h('h2', {}, 'Gửi cho Claude phân tích sâu hơn'),
        h('p', { class: 'muted' }, 'Dán đoạn này vào cuộc trò chuyện với Claude. Cần chi tiết từng lần làm thì xuất file ở mục Dữ liệu.'),
        box, h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', onclick: async () => {
            try { await navigator.clipboard.writeText(text); copyMsg.textContent = 'Đã sao chép.'; }
            catch (e) { box.focus(); box.select(); copyMsg.textContent = 'Đã chọn sẵn nội dung — nhấn Ctrl+C để sao chép.'; }
          } }, 'Sao chép'), copyMsg)));
    },
  };
})(typeof self !== 'undefined' ? self : this);
