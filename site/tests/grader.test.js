'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../js/core/grader.js');

test('parseNumber nhận dấu phẩy kiểu Việt và dấu trừ Unicode', () => {
  assert.equal(G.parseNumber('1,96'), 1.96);
  assert.equal(G.parseNumber('1.96'), 1.96);
  assert.equal(G.parseNumber(' −2.5 '), -2.5);
  assert.equal(G.parseNumber('+3'), 3);
  assert.equal(G.parseNumber('1 000'), 1000);
});
test('parseNumber trả NaN với đầu vào không hợp lệ', () => {
  for (const bad of ['', '   ', 'abc', '1,2,3', '1.2.3', '--1', '1e', null, undefined]) {
    assert.ok(Number.isNaN(G.parseNumber(bad)), `bad=${String(bad)}`);
  }
});
test('gradeNumber trong và ngoài dung sai', () => {
  const ans = { value: 1.96, tolerance: 0.01 };
  assert.equal(G.gradeNumber('1,96', ans), true);
  assert.equal(G.gradeNumber('1.965', ans), true);
  assert.equal(G.gradeNumber('2', ans), false);
});
test('gradeNumber với đầu vào trống không ném lỗi', () => {
  assert.equal(G.gradeNumber('', { value: 1, tolerance: 0.1 }), false);
  assert.equal(G.gradeNumber(undefined, { value: 1, tolerance: 0.1 }), false);
});
test('gradeChoice không phân biệt hoa thường và khoảng trắng', () => {
  assert.equal(G.gradeChoice(' b ', { choice: 'B' }), true);
  assert.equal(G.gradeChoice('A', { choice: 'B' }), false);
  assert.equal(G.gradeChoice('', { choice: 'B' }), false);
});
