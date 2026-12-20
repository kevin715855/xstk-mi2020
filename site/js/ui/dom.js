/* Tiện ích DOM nhỏ: tạo phần tử, hiển thị công thức KaTeX (không làm hỏng trang nếu KaTeX lỗi). */
(function (root) {
  const X = (root.XSTK = root.XSTK || {});
  const ui = (X.ui = X.ui || {});

  ui.h = function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = root.XSTK.mathsafe ? root.XSTK.mathsafe.escapeLtInMath(v) : v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    const add = (c) => {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    };
    children.forEach(add);
    return el;
  };

  ui.typeset = function typeset(el) {
    if (typeof root.renderMathInElement !== 'function') return;
    try {
      root.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    } catch (e) { /* giữ nguyên chữ TeX */ }
  };

  ui.statusLabel = { correct: 'Đúng', wrong: 'Sai', partial: 'Một phần', todo: 'Chưa làm' };
})(typeof self !== 'undefined' ? self : this);
