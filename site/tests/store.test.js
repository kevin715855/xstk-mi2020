'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createStore } = require('../js/core/store.js');

function fakeStorage(seed) {
  const m = new Map(Object.entries(seed || {}));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
    _m: m,
  };
}
const broken = {
  getItem() { throw new Error('blocked'); },
  setItem() { throw new Error('blocked'); },
  removeItem() { throw new Error('blocked'); },
};
const att = (id, t, correct = true, extra = {}) =>
  ({ exerciseId: id, timestamp: t, correct, timeSpentSec: 30, ...extra });

test('ghi hai lần làm bài rồi đọc lại theo bài', () => {
  const s = createStore(fakeStorage());
  s.recordAttempt(att('5.1', 1));
  s.recordAttempt(att('5.1', 2, false, { errorType: 'calc' }));
  s.recordAttempt(att('5.2', 3));
  assert.equal(s.allAttempts().length, 3);
  assert.equal(s.attemptsFor('5.1').length, 2);
  assert.equal(s.persistent, true);
});
test('dữ liệu còn sau khi tạo lại store trên cùng storage', () => {
  const st = fakeStorage();
  createStore(st).recordAttempt(att('5.1', 1));
  assert.equal(createStore(st).allAttempts().length, 1);
});
test('xuất rồi nhập replace vào store mới cho cùng nội dung', () => {
  const a = createStore(fakeStorage());
  a.recordAttempt(att('5.1', 1));
  a.recordAttempt(att('5.2', 2, 'partial', { errorType: 'misread', note: 'x' }));
  const b = createStore(fakeStorage());
  const r = b.importJson(a.exportJson(), 'replace');
  assert.equal(r.added, 2);
  assert.deepEqual(b.allAttempts(), a.allAttempts());
});
test('nhập merge không nhân đôi bản ghi trùng', () => {
  const a = createStore(fakeStorage());
  a.recordAttempt(att('5.1', 1));
  const json = a.exportJson();
  const b = createStore(fakeStorage());
  b.recordAttempt(att('5.1', 1));
  b.recordAttempt(att('5.9', 5));
  assert.equal(b.importJson(json, 'merge').added, 0);
  assert.equal(b.allAttempts().length, 2);
});
test('nhập JSON hỏng ném lỗi và giữ nguyên dữ liệu (Review Focus 2)', () => {
  const s = createStore(fakeStorage());
  s.recordAttempt(att('5.1', 1));
  assert.throws(() => s.importJson('{bad', 'replace'), Error);
  assert.throws(() => s.importJson(JSON.stringify({ version: 2, attempts: [] }), 'replace'), /phiên bản/i);
  assert.throws(() => s.importJson(JSON.stringify({ version: 1, attempts: [{ exerciseId: 'x' }] }), 'replace'), Error);
  assert.equal(s.allAttempts().length, 1);
});
test('storage ném lỗi → persistent=false nhưng vẫn ghi được (Review Focus 3)', () => {
  const s = createStore(broken);
  assert.equal(s.persistent, false);
  s.recordAttempt(att('5.1', 1));
  assert.equal(s.allAttempts().length, 1);
});
test('không có storage → chạy RAM', () => {
  const s = createStore(null);
  assert.equal(s.persistent, false);
  s.recordAttempt(att('5.1', 1));
  assert.equal(s.attemptsFor('5.1').length, 1);
});
test('từ chối errorType và correct không hợp lệ', () => {
  const s = createStore(fakeStorage());
  assert.throws(() => s.recordAttempt(att('5.1', 1, false, { errorType: 'lười' })), Error);
  assert.throws(() => s.recordAttempt(att('5.1', 1, 'maybe')), Error);
  assert.throws(() => s.recordAttempt({ timestamp: 1, correct: true }), Error);
  assert.equal(s.allAttempts().length, 0);
});
test('clear xóa hết', () => {
  const st = fakeStorage();
  const s = createStore(st);
  s.recordAttempt(att('5.1', 1));
  s.clear();
  assert.equal(s.allAttempts().length, 0);
  assert.equal(createStore(st).allAttempts().length, 0);
});
test('dữ liệu lưu hỏng không làm sập, bắt đầu rỗng', () => {
  const s = createStore(fakeStorage({ 'xstk.v1': '{not json' }));
  assert.equal(s.allAttempts().length, 0);
});
