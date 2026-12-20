/* Chọn bài cần ôn từ lịch sử làm bài: hàng đợi ưu tiên và các dạng bài còn yếu. */
(function (root, factory) {
  const api = factory(typeof module !== 'undefined' && module.exports ? require('./progress.js') : root.XSTK.progress);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).review = api;
})(typeof self !== 'undefined' ? self : this, function (progress) {
  const DAY = 86400000;
  // Thứ tự ưu tiên của lý do: sai → một phần → mới sửa → lâu chưa ôn → chưa làm (dạng yếu trước).
  const REASONS = ['wrong', 'partial', 'shaky', 'stale', 'todo-weak', 'todo'];

  function groupById(attempts) {
    const m = new Map();
    for (const a of attempts) {
      if (!m.has(a.exerciseId)) m.set(a.exerciseId, []);
      m.get(a.exerciseId).push(a);
    }
    for (const list of m.values()) list.sort((a, b) => a.timestamp - b.timestamp);
    return m;
  }

  // Lý do bài này cần ôn, hoặc null nếu chưa cần.
  function reasonFor(hist, isWeakTag, o) {
    if (!hist || !hist.length) return isWeakTag ? 'todo-weak' : 'todo';
    const last = hist[hist.length - 1];
    if (last.correct === false) return 'wrong';
    if (last.correct === 'partial') return 'partial';
    const justRecovered = hist.length >= 2 && hist[hist.length - 2].correct !== true;
    if (justRecovered) return o.now - last.timestamp >= o.shakyCooldownMs ? 'shaky' : null;
    return o.now - last.timestamp >= o.staleDays * DAY ? 'stale' : null;
  }

  // Dạng bài còn yếu: đã làm đủ số bài tối thiểu mà tỉ lệ đúng dưới ngưỡng, kèm lý do sai phổ biến nhất.
  function weakTags(exercises, attempts, opts) {
    const o = opts || {};
    const minAttempted = o.minAttempted === undefined ? 2 : o.minAttempted;
    const threshold = o.threshold === undefined ? 60 : o.threshold;
    const byId = groupById(attempts);
    const groups = new Map();
    for (const e of exercises) {
      if (!groups.has(e.tag)) groups.set(e.tag, []);
      groups.get(e.tag).push(e.id);
    }
    const out = [];
    for (const [tag, ids] of groups) {
      const s = progress.summarize(attempts, ids);
      if (s.attempted < minAttempted || s.pctCorrect >= threshold) continue;
      const counts = {};
      for (const id of ids) for (const a of byId.get(id) || []) {
        if (a.correct !== true && a.errorType) counts[a.errorType] = (counts[a.errorType] || 0) + 1;
      }
      const top = Object.entries(counts).sort((x, y) => y[1] - x[1])[0];
      out.push({ tag, total: s.total, attempted: s.attempted, correct: s.correct, pctCorrect: s.pctCorrect,
        topError: top ? top[0] : null });
    }
    return out.sort((a, b) => a.pctCorrect - b.pctCorrect || b.attempted - a.attempted);
  }

  // Hàng đợi ôn: [{id, reason}], sắp theo lý do rồi theo thứ tự chương ưu tiên, giữ thứ tự gốc của danh sách bài.
  function buildQueue(exercises, attempts, opts) {
    const o = Object.assign({ now: Date.now(), staleDays: 7, shakyCooldownMs: 12 * 3600000,
      priority: [], weak: null }, opts || {});
    const weak = new Set((o.weak || weakTags(exercises, attempts, {})).map((w) => w.tag));
    const byId = groupById(attempts);
    const rank = (e) => { const i = o.priority.indexOf(e.chapter); return i < 0 ? o.priority.length : i; };
    const items = [];
    for (const e of exercises) {
      const reason = reasonFor(byId.get(e.id), weak.has(e.tag), o);
      if (reason) items.push({ id: e.id, reason, _r: REASONS.indexOf(reason), _c: rank(e), _i: items.length });
    }
    items.sort((a, b) => a._r - b._r || a._c - b._c || a._i - b._i);
    return items.map(({ id, reason }) => ({ id, reason }));
  }

  return { REASONS, buildQueue, weakTags };
});
