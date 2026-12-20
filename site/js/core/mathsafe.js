/* Thoát ký tự "<" bên trong công thức $…$ và $$…$$ để trình duyệt không hiểu "<y" là thẻ HTML. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).mathsafe = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const MATH = /\$\$[\s\S]*?\$\$|\$[^$]*?\$/g;
  function escapeLtInMath(html) {
    if (typeof html !== 'string') return html;
    return html.replace(MATH, (seg) => seg.replace(/</g, '&lt;'));
  }
  return { escapeLtInMath };
});
