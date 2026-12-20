/* Tính tiến độ từ lịch sử làm bài. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).progress = api;
})(typeof self !== 'undefined' ? self : this, function () {
  function last(attempts, id) {
    let best = null;
    for (const a of attempts) if (a.exerciseId === id && (!best || a.timestamp >= best.timestamp)) best = a;
    return best;
  }
  function statusOf(attempts, id) {
    const a = last(attempts, id);
    if (!a) return 'todo';
    return a.correct === true ? 'correct' : a.correct === 'partial' ? 'partial' : 'wrong';
  }
  function summarize(attempts, ids) {
    let attempted = 0, correct = 0;
    for (const id of ids) {
      const s = statusOf(attempts, id);
      if (s !== 'todo') attempted++;
      if (s === 'correct') correct++;
    }
    return { total: ids.length, attempted, correct, pctCorrect: attempted ? Math.round(100 * correct / attempted) : null };
  }
  // Bài chưa làm cùng dạng: ưu tiên bài đứng sau bài hiện tại, không có thì lấy bài đầu danh sách.
  function nextSameTag(list, attempts, currentId) {
    const cur = list.find((e) => e.id === currentId);
    if (!cur) return null;
    const pool = list.filter((e) => e.tag === cur.tag);
    const todo = pool.filter((e) => e.id !== currentId && statusOf(attempts, e.id) === 'todo');
    const at = pool.findIndex((e) => e.id === currentId);
    const after = todo.find((e) => pool.indexOf(e) > at);
    const pick = after || todo[0];
    return pick ? pick.id : null;
  }
  return { statusOf, summarize, nextSameTag };
});
