/* Chấm đáp án người học gõ: số (nhận dấu phẩy kiểu Việt) và trắc nghiệm. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).grader = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const NUMBER_RE = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;

  function parseNumber(input) {
    if (typeof input !== 'string') return NaN;
    const s = input.replace(/[−–—]/g, '-').replace(/[\s ]/g, '');
    if (!NUMBER_RE.test(s)) return NaN;
    return Number(s.replace(',', '.'));
  }

  function gradeNumber(input, answer) {
    const n = parseNumber(input);
    return Number.isFinite(n) && Math.abs(n - answer.value) <= answer.tolerance + 1e-12;
  }

  function gradeChoice(input, answer) {
    if (typeof input !== 'string') return false;
    const s = input.trim().toLowerCase();
    return s !== '' && s === String(answer.choice).trim().toLowerCase();
  }

  return { parseNumber, gradeNumber, gradeChoice };
});
