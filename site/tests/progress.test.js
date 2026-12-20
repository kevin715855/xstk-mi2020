'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../js/core/progress.js');

const a = (id, t, correct) => ({ exerciseId: id, timestamp: t, correct });

test('statusOf lấy lần làm gần nhất', () => {
  const at = [a('5.1', 1, false), a('5.1', 2, true), a('5.2', 3, false)];
  assert.equal(P.statusOf(at, '5.1'), 'correct');
  assert.equal(P.statusOf(at, '5.2'), 'wrong');
  assert.equal(P.statusOf(at, '5.3'), 'todo');
  assert.equal(P.statusOf([a('x', 1, 'partial')], 'x'), 'partial');
});
test('statusOf dùng timestamp, không dùng thứ tự mảng', () => {
  const at = [a('5.1', 9, true), a('5.1', 2, false)];
  assert.equal(P.statusOf(at, '5.1'), 'correct');
});
test('summarize đếm đã làm và % đúng', () => {
  const at = [a('1', 1, true), a('2', 2, false), a('3', 3, 'partial')];
  assert.deepEqual(P.summarize(at, ['1', '2', '3', '4']),
    { total: 4, attempted: 3, correct: 1, pctCorrect: 33 });
});
test('summarize không chia cho 0 khi chưa làm bài nào', () => {
  assert.deepEqual(P.summarize([], ['1', '2']), { total: 2, attempted: 0, correct: 0, pctCorrect: null });
  assert.deepEqual(P.summarize([], []), { total: 0, attempted: 0, correct: 0, pctCorrect: null });
});

test('nextSameTag chọn bài chưa làm cùng dạng, ưu tiên bài sau bài hiện tại', () => {
  const list = [
    { id: '5.1', tag: 'A' }, { id: '5.2', tag: 'B' }, { id: '5.3', tag: 'A' }, { id: '5.4', tag: 'A' },
  ];
  assert.equal(P.nextSameTag(list, [], '5.1'), '5.3');
  assert.equal(P.nextSameTag(list, [a('5.3', 1, true)], '5.1'), '5.4');
  // hết bài sau thì quay về bài chưa làm ở đầu danh sách
  assert.equal(P.nextSameTag(list, [a('5.1', 1, false)], '5.4'), '5.3');
  assert.equal(P.nextSameTag(list, [a('5.1', 1, false), a('5.3', 2, true)], '5.4'), null);
});
test('nextSameTag trả null khi không còn bài cùng dạng', () => {
  assert.equal(P.nextSameTag([{ id: '5.2', tag: 'B' }], [], '5.2'), null);
  assert.equal(P.nextSameTag([{ id: '5.2', tag: 'B' }], [], 'khong-co'), null);
});
