'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/core/mathsafe.js');

test('thoát < bên trong công thức nội dòng', () => {
  assert.equal(M.escapeLtInMath('<p>nếu $0<y<x<1$ thì</p>'), '<p>nếu $0&lt;y&lt;x&lt;1$ thì</p>');
});
test('thoát < bên trong công thức khối $$…$$', () => {
  assert.equal(M.escapeLtInMath('$$P(X<w,Y<w)$$'), '$$P(X&lt;w,Y&lt;w)$$');
});
test('không đụng thẻ HTML thật và chữ ngoài công thức', () => {
  const s = '<ol><li>a < b và <em>x</em> $n<30$</li></ol>';
  assert.equal(M.escapeLtInMath(s), '<ol><li>a < b và <em>x</em> $n&lt;30$</li></ol>');
});
test('nhiều công thức trong một chuỗi', () => {
  assert.equal(M.escapeLtInMath('$a<b$ và $c<d$'), '$a&lt;b$ và $c&lt;d$');
});
test('chuỗi không có công thức giữ nguyên; đầu vào không phải chuỗi trả lại nguyên', () => {
  assert.equal(M.escapeLtInMath('<p>xin chào</p>'), '<p>xin chào</p>');
  assert.equal(M.escapeLtInMath(undefined), undefined);
});
