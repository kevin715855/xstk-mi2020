/* Phân tích kết quả làm bài: tổng quan, theo chương / dạng / độ khó, lỗi hay gặp, nhịp học, bài chậm. */
(function (root, factory) {
  const api = factory(typeof module !== 'undefined' && module.exports ? require('./progress.js') : root.XSTK.progress);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).analysis = api;
})(typeof self !== 'undefined' ? self : this, function (progress) {
  const pct = (a, b) => (b ? Math.round(100 * a / b) : null);
  const dayKey = (t) => {
    const d = new Date(t), p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  };

  function group(list, keyOf) {
    const m = new Map();
    for (const x of list) {
      const k = keyOf(x);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(x);
    }
    return m;
  }
  function topError(attempts) {
    const c = {};
    for (const a of attempts) if (a.correct !== true && a.errorType) c[a.errorType] = (c[a.errorType] || 0) + 1;
    const top = Object.entries(c).sort((x, y) => y[1] - x[1])[0];
    return top ? top[0] : null;
  }
  function avgSec(attempts) {
    const t = attempts.map((a) => a.timeSpentSec).filter((s) => s > 0);
    return t.length ? Math.round(t.reduce((x, y) => x + y, 0) / t.length) : null;
  }
  // total/attempted/correct theo lần làm gần nhất của từng bài; mastery = số bài đang đúng / tổng số bài.
  function bucket(exs, attempts, byId) {
    const ids = exs.map((e) => e.id);
    const s = progress.summarize(attempts, ids);
    const mine = ids.flatMap((id) => byId.get(id) || []);
    return { total: s.total, attempted: s.attempted, correct: s.correct, pctCorrect: s.pctCorrect,
      mastery: pct(s.correct, s.total), avgSec: avgSec(mine), topError: topError(mine) };
  }

  function analyze(exercises, attemptsIn, opts) {
    const o = Object.assign({ now: Date.now(), days: 14, slowest: 5 }, opts || {});
    const known = new Set(exercises.map((e) => e.id));
    const attempts = attemptsIn.filter((a) => known.has(a.exerciseId));
    const byId = group(attempts, (a) => a.exerciseId);
    const overallB = bucket(exercises, attempts, byId);
    const partial = exercises.filter((e) => progress.statusOf(attempts, e.id) === 'partial').length;
    const wrong = exercises.filter((e) => progress.statusOf(attempts, e.id) === 'wrong').length;

    const chapters = [...new Set(exercises.map((e) => e.chapter))].sort((a, b) => a - b).map((n) =>
      Object.assign({ chapter: n }, bucket(exercises.filter((e) => e.chapter === n), attempts, byId)));
    const tags = [...group(exercises, (e) => e.tag)].map(([tag, exs]) => Object.assign({ tag }, bucket(exs, attempts, byId)))
      .filter((t) => t.attempted > 0)
      .sort((a, b) => a.pctCorrect - b.pctCorrect || b.attempted - a.attempted);
    const difficulty = [1, 2, 3].map((d) => Object.assign({ difficulty: d },
      bucket(exercises.filter((e) => e.difficulty === d), attempts, byId)));

    const errCount = {};
    let failed = 0;
    for (const a of attempts) if (a.correct !== true) { failed++; if (a.errorType) errCount[a.errorType] = (errCount[a.errorType] || 0) + 1; }
    const errors = Object.entries(errCount).sort((x, y) => y[1] - x[1])
      .map(([type, count]) => ({ type, count, share: pct(count, failed) }));

    const byDay = group(attempts, (a) => dayKey(a.timestamp));
    const daily = [];
    for (let i = o.days - 1; i >= 0; i--) {
      const d = new Date(o.now); d.setDate(d.getDate() - i);
      const list = byDay.get(dayKey(d.getTime())) || [];
      daily.push({ day: dayKey(d.getTime()), attempts: list.length, correct: list.filter((a) => a.correct === true).length });
    }

    const slowest = exercises.map((e) => ({ id: e.id, sec: avgSec(byId.get(e.id) || []) }))
      .filter((x) => x.sec !== null).sort((a, b) => b.sec - a.sec).slice(0, o.slowest);

    return {
      overall: { total: overallB.total, attempted: overallB.attempted, correct: overallB.correct, partial, wrong,
        pctCorrect: overallB.pctCorrect, mastery: overallB.mastery, attemptCount: attempts.length,
        timeSec: attempts.reduce((s, a) => s + (a.timeSpentSec > 0 ? a.timeSpentSec : 0), 0),
        activeDays: byDay.size },
      chapters, tags, difficulty, errors, daily, slowest,
    };
  }

  // Bản tóm tắt dạng chữ để dán cho Claude phân tích tiếp.
  function toText(a, labels) {
    const L = Object.assign({ tag: (x) => x, error: (x) => x }, labels || {});
    const o = a.overall;
    const lines = [`Tổng quan: đã làm ${o.attempted}/${o.total} bài (${o.attemptCount} lần), đang đúng ${o.correct} bài` +
      (o.pctCorrect === null ? '' : `, tỉ lệ đúng ${o.pctCorrect}%`) + `; số ngày có học: ${o.activeDays}.`];
    lines.push('Theo chương: ' + a.chapters.map((c) => `C${c.chapter} ${c.correct}/${c.total} đúng` +
      (c.pctCorrect === null ? '' : ` (${c.pctCorrect}% trên số đã làm)`)).join('; ') + '.');
    if (a.errors.length) lines.push('Lý do sai: ' + a.errors.map((e) => `${L.error(e.type)} ${e.count} (${e.share}%)`).join('; ') + '.');
    const weak = a.tags.filter((t) => t.attempted >= 2 && t.pctCorrect < 60);
    if (weak.length) lines.push('Dạng còn yếu: ' + weak.map((t) => `${L.tag(t.tag)} — ${t.correct}/${t.attempted} đúng` +
      (t.topError ? `, hay sai: ${L.error(t.topError)}` : '')).join('; ') + '.');
    if (a.slowest.length) lines.push('Bài tốn thời gian nhất: ' + a.slowest.map((s) => `${s.id} (${Math.round(s.sec / 60 * 10) / 10} phút)`).join(', ') + '.');
    return lines.join('\n');
  }

  return { analyze, toText };
});
