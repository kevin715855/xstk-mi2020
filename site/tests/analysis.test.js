'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../js/core/analysis.js');

const NOW = new Date(2026, 11, 20, 12).getTime();
const D = 86400000;
const at = (id, t, correct, errorType, sec) => ({ exerciseId: id, timestamp: t, correct, errorType: errorType || null, timeSpentSec: sec || 0 });
const ex = (id, tag, chapter, difficulty) => ({ id, tag, chapter, difficulty: difficulty || 1 });
const list = [ex('5.1', 'A', 5, 1), ex('5.2', 'A', 5, 2), ex('5.3', 'B', 5, 3), ex('1.1', 'C', 1, 1)];

test('tổng quan dùng lần làm gần nhất của từng bài', () => {
  const a = A.analyze(list, [
    at('5.1', NOW - 3 * D, false, 'calc', 60), at('5.1', NOW - 2 * D, true, null, 30),
    at('5.2', NOW - D, 'partial', 'misread', 120), at('5.3', NOW, false, 'calc', 300),
  ], { now: NOW });
  assert.deepEqual(a.overall, { total: 4, attempted: 3, correct: 1, partial: 1, wrong: 1, pctCorrect: 33,
    mastery: 25, attemptCount: 4, timeSec: 510, activeDays: 4 });
});

test('bỏ qua bản ghi của bài không còn trong kho nội dung', () => {
  const a = A.analyze(list, [at('9.9', NOW, false, 'calc', 10)], { now: NOW });
  assert.equal(a.overall.attemptCount, 0);
  assert.equal(a.errors.length, 0);
});

test('không có dữ liệu: không chia cho 0, không có dạng nào được liệt kê', () => {
  const a = A.analyze(list, [], { now: NOW });
  assert.equal(a.overall.pctCorrect, null);
  assert.equal(a.overall.mastery, 0);
  assert.deepEqual(a.tags, []);
  assert.deepEqual(a.errors, []);
  assert.deepEqual(a.slowest, []);
  assert.equal(a.chapters.find((c) => c.chapter === 5).pctCorrect, null);
});

test('theo chương: đúng/tổng, % trên số đã làm và lỗi hay gặp', () => {
  const a = A.analyze(list, [at('5.1', 1, true), at('5.2', 2, false, 'calc'), at('5.3', 3, false, 'calc'), at('5.3', 4, false, 'misread')], { now: NOW });
  const c5 = a.chapters.find((c) => c.chapter === 5);
  assert.deepEqual([c5.total, c5.attempted, c5.correct, c5.pctCorrect, c5.mastery, c5.topError], [3, 3, 1, 33, 33, 'calc']);
  assert.deepEqual(a.chapters.map((c) => c.chapter), [1, 5]);
});

test('theo dạng: chỉ dạng đã làm, yếu nhất lên đầu', () => {
  const a = A.analyze(list, [at('5.1', 1, true), at('5.2', 2, true), at('5.3', 3, false, 'calc')], { now: NOW });
  assert.deepEqual(a.tags.map((t) => [t.tag, t.pctCorrect]), [['B', 0], ['A', 100]]);
});

test('lý do sai: đếm mọi lần sai, kể cả bài sau đó đã sửa đúng', () => {
  const a = A.analyze(list, [
    at('5.1', 1, false, 'calc'), at('5.1', 2, true), at('5.2', 3, false, 'calc'), at('5.3', 4, 'partial', 'misread'), at('1.1', 5, false),
  ], { now: NOW });
  assert.deepEqual(a.errors, [{ type: 'calc', count: 2, share: 50 }, { type: 'misread', count: 1, share: 25 }]);
});

test('theo độ khó', () => {
  const a = A.analyze(list, [at('5.3', 1, false, 'calc'), at('5.1', 2, true)], { now: NOW });
  assert.deepEqual(a.difficulty.map((d) => [d.difficulty, d.attempted, d.correct]), [[1, 1, 1], [2, 0, 0], [3, 1, 0]]);
});

test('nhịp học: đủ số ngày, ngày không học = 0', () => {
  const a = A.analyze(list, [at('5.1', NOW, true), at('5.2', NOW, false, 'calc'), at('5.3', NOW - 2 * D, true)], { now: NOW, days: 5 });
  assert.equal(a.daily.length, 5);
  assert.deepEqual(a.daily.map((d) => d.attempts), [0, 0, 1, 0, 2]);
  assert.equal(a.daily[4].correct, 1);
  assert.equal(a.daily[4].day, '2026-12-20');
});

test('bài chậm: trung bình thời gian, bỏ qua bản ghi không có thời gian', () => {
  const a = A.analyze(list, [at('5.1', 1, true, null, 100), at('5.1', 2, true, null, 200), at('5.2', 3, true, null, 0), at('5.3', 4, true, null, 400)],
    { now: NOW, slowest: 2 });
  assert.deepEqual(a.slowest, [{ id: '5.3', sec: 400 }, { id: '5.1', sec: 150 }]);
});

test('toText tóm tắt bằng chữ, dùng nhãn được truyền vào', () => {
  const a = A.analyze(list, [at('5.1', 1, false, 'calc', 60), at('5.2', 2, false, 'calc', 60)], { now: NOW });
  const t = A.toText(a, { tag: (x) => 'dạng ' + x, error: (x) => 'lỗi ' + x });
  assert.match(t, /đã làm 2\/4 bài/);
  assert.match(t, /C5 0\/3 đúng/);
  assert.match(t, /lỗi calc 2 \(100%\)/);
  assert.match(t, /Dạng còn yếu: dạng A — 0\/2 đúng, hay sai: lỗi calc/);
});
