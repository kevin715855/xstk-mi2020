'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('../js/core/decision-tree.js');

function leaves(tree) {
  return Object.values(tree.nodes).filter((n) => n.leaf);
}
test('mọi lựa chọn trỏ tới nút tồn tại và từ gốc đi tới được mọi nút', () => {
  const seen = new Set();
  (function visit(id) {
    if (seen.has(id)) return;
    const n = T.nodes[id];
    assert.ok(n, `nút ${id} không tồn tại`);
    seen.add(id);
    for (const o of n.options || []) visit(o.next);
  })(T.root);
  assert.equal(seen.size, Object.keys(T.nodes).length, 'có nút không đi tới được');
});
test('nút lá có tên, công thức TeX và bài học hợp lệ', () => {
  const lessonIds = new Set(T.lessonIds);
  assert.ok(leaves(T).length >= 7);
  for (const l of leaves(T)) {
    assert.ok(l.title && l.tex, l.id);
    assert.ok(/^\d\.\d$/.test(l.lesson), `${l.id}: lesson ${l.lesson}`);
  }
  assert.ok(lessonIds.has('5.2'));
});
test('nút hỏi có câu hỏi và ít nhất hai lựa chọn', () => {
  for (const n of Object.values(T.nodes).filter((x) => !x.leaf)) {
    assert.ok(n.q, n.id);
    assert.ok(n.options.length >= 2, n.id);
  }
});
