'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/core/review.js');

const H = 3600000, D = 24 * H;
const NOW = 100 * D;
const a = (id, t, correct, errorType) => ({ exerciseId: id, timestamp: t, correct, errorType: errorType || null });
const ex = (id, tag, chapter) => ({ id, tag, chapter: chapter === undefined ? Number(id[0]) : chapter });
const opts = { now: NOW, priority: [5, 4, 3, 1, 2] };
const ids = (q) => q.map((x) => x.id + ':' + x.reason);

test('bài sai và một phần lên đầu, bài chưa làm xuống cuối', () => {
  const list = [ex('5.1', 'A'), ex('5.2', 'A'), ex('5.3', 'B'), ex('5.4', 'B')];
  const at = [a('5.3', NOW - D, false, 'calc'), a('5.4', NOW - D, 'partial', 'calc')];
  assert.deepEqual(ids(R.buildQueue(list, at, opts)), ['5.3:wrong', '5.4:partial', '5.1:todo', '5.2:todo']);
});

test('chỉ lấy lần làm gần nhất: sai rồi đúng thì không còn là "sai"', () => {
  const list = [ex('5.1', 'A')];
  const at = [a('5.1', NOW - 3 * D, false, 'calc'), a('5.1', NOW - 2 * D, true)];
  assert.deepEqual(ids(R.buildQueue(list, at, opts)), ['5.1:shaky']);
});

test('bài vừa sửa đúng chưa qua thời gian chờ thì chưa nhắc làm lại', () => {
  const list = [ex('5.1', 'A')];
  const at = [a('5.1', NOW - 5 * H, false, 'calc'), a('5.1', NOW - 1 * H, true)];
  assert.deepEqual(R.buildQueue(list, at, opts), []);
});

test('đúng liên tiếp hai lần thì hết "mới sửa", chỉ nhắc lại sau staleDays', () => {
  const list = [ex('5.1', 'A')];
  const base = [a('5.1', NOW - 20 * D, false, 'calc'), a('5.1', NOW - 19 * D, true), a('5.1', NOW - 2 * D, true)];
  assert.deepEqual(R.buildQueue(list, base, opts), []);
  const old = [a('5.1', NOW - 20 * D, true), a('5.1', NOW - 8 * D, true)];
  assert.deepEqual(ids(R.buildQueue(list, old, opts)), ['5.1:stale']);
  assert.deepEqual(R.buildQueue(list, old, Object.assign({}, opts, { staleDays: 9 })), []);
});

test('thứ tự không phụ thuộc thứ tự mảng attempts', () => {
  const list = [ex('5.1', 'A')];
  const at = [a('5.1', NOW - 2 * D, true), a('5.1', NOW - 3 * D, false, 'calc')];
  assert.deepEqual(ids(R.buildQueue(list, at, opts)), ['5.1:shaky']);
});

test('cùng lý do thì theo thứ tự chương ưu tiên 5,4,3,1,2 rồi thứ tự gốc', () => {
  const list = [ex('1.1', 'A'), ex('2.1', 'B'), ex('3.1', 'C'), ex('4.1', 'D'), ex('5.1', 'E'), ex('5.2', 'E')];
  assert.deepEqual(ids(R.buildQueue(list, [], opts)),
    ['5.1:todo', '5.2:todo', '4.1:todo', '3.1:todo', '1.1:todo', '2.1:todo']);
});

test('chương không có trong priority xếp cuối', () => {
  const list = [ex('9.1', 'A'), ex('5.1', 'B')];
  assert.deepEqual(ids(R.buildQueue(list, [], opts)), ['5.1:todo', '9.1:todo']);
});

test('weakTags: cần đủ số bài đã làm và tỉ lệ đúng dưới ngưỡng, kèm lý do sai nhiều nhất', () => {
  const list = [ex('5.1', 'A'), ex('5.2', 'A'), ex('5.3', 'A'), ex('5.4', 'B'), ex('5.5', 'B'), ex('5.6', 'C')];
  const at = [
    a('5.1', 1, false, 'calc'), a('5.2', 2, false, 'calc'), a('5.2', 3, false, 'misread'), a('5.3', 4, true),
    a('5.4', 5, true), a('5.5', 6, true), a('5.6', 7, false, 'calc'),
  ];
  const w = R.weakTags(list, at);
  assert.equal(w.length, 1);
  assert.deepEqual(w[0], { tag: 'A', total: 3, attempted: 3, correct: 1, pctCorrect: 33, topError: 'calc' });
  // dạng C chỉ làm 1 bài nên chưa đủ dữ liệu để kết luận
  assert.deepEqual(R.weakTags(list, at, { minAttempted: 1 }).map((x) => x.tag), ['C', 'A']);
});

test('weakTags: topError là null khi không có lý do sai được ghi', () => {
  const list = [ex('5.1', 'A'), ex('5.2', 'A')];
  const at = [a('5.1', 1, false), a('5.2', 2, false)];
  assert.equal(R.weakTags(list, at)[0].topError, null);
});

test('bài chưa làm thuộc dạng yếu xếp trước bài chưa làm thường', () => {
  const list = [ex('5.1', 'B'), ex('5.2', 'A'), ex('5.3', 'A'), ex('5.4', 'A'), ex('5.5', 'A')];
  const at = [a('5.2', 1, false, 'calc'), a('5.3', 2, false, 'calc')];
  assert.deepEqual(ids(R.buildQueue(list, at, opts)),
    ['5.2:wrong', '5.3:wrong', '5.4:todo-weak', '5.5:todo-weak', '5.1:todo']);
});

test('không có dữ liệu thì hàng đợi là toàn bộ bài chưa làm, không có dạng yếu', () => {
  const list = [ex('5.1', 'A'), ex('5.2', 'B')];
  assert.deepEqual(ids(R.buildQueue(list, [], opts)), ['5.1:todo', '5.2:todo']);
  assert.deepEqual(R.weakTags(list, []), []);
  assert.deepEqual(R.buildQueue([], [], opts), []);
});
