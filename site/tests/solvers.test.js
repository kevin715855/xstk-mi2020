'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../js/core/solvers.js');

const row = (r, label) => (r.rows.find((x) => x[0] === label) || [])[1];

test('test-mean: số liệu mẫu cho thống kê 2 và bác bỏ H0', () => {
  const r = S.run('test-mean', { xbar: '52', mu0: '50', s: '5', n: '25', alpha: '0,05', alt: 'two', sigmaKnown: 'true' });
  assert.equal(r.ok, true);
  assert.equal(row(r, 'Thống kê'), '2.0000');
  assert.match(r.conclusion, /Bác bỏ H0/);
  assert.match(row(r, 'Phân phối'), /z/);
});
test('test-mean: không bác bỏ khi thống kê nằm ngoài miền bác bỏ', () => {
  const r = S.run('test-mean', { xbar: '52', mu0: '50', s: '4', n: '16', alpha: '0.05', alt: 'two', sigmaKnown: 'false' });
  assert.equal(r.ok, true);
  assert.match(row(r, 'Phân phối'), /t.*15/);
  assert.match(r.conclusion, /Chưa đủ cơ sở bác bỏ H0/);
});
test('ci-mean: khoảng tin cậy hiển thị đủ hai đầu mút', () => {
  const r = S.run('ci-mean', { xbar: '10', s: '2', n: '100', conf: '0.95', sigmaKnown: 'true' });
  assert.equal(r.ok, true);
  assert.equal(row(r, 'Khoảng tin cậy'), '[9.6080; 10.3920]');
});
test('độ tin cậy và α nhập theo phần trăm được quy đổi', () => {
  const r = S.run('ci-mean', { xbar: '10', s: '2', n: '100', conf: '95', sigmaKnown: 'true' });
  assert.equal(row(r, 'Khoảng tin cậy'), '[9.6080; 10.3920]');
  const t = S.run('test-prop', { x: '60', n: '100', p0: '0.5', alpha: '5', alt: 'greater' });
  assert.equal(t.ok, true);
  assert.match(t.conclusion, /Bác bỏ H0/);
});
test('test-2mean và test-2prop và cỡ mẫu chạy được', () => {
  const a = S.run('test-2mean', { x1: '10', s1: '2', n1: '50', x2: '9', s2: '2', n2: '50', alpha: '0.05', alt: 'two', equalVar: 'true' });
  assert.equal(row(a, 'Thống kê'), '2.5000');
  const b = S.run('test-2prop', { x1: '30', n1: '100', x2: '20', n2: '100', alpha: '0.05', alt: 'two' });
  assert.match(b.conclusion, /Chưa đủ cơ sở bác bỏ H0/);
  assert.equal(row(S.run('size-mean', { s: '2', margin: '0.5', conf: '0.95' }), 'Cỡ mẫu tối thiểu'), '62');
  assert.equal(row(S.run('size-prop', { p: '', margin: '0.02', conf: '0.95' }), 'Cỡ mẫu tối thiểu'), '2401');
});
test('đầu vào sai trả lỗi tiếng Việt, không ném', () => {
  const bad = [
    ['test-mean', { xbar: 'abc', mu0: '50', s: '5', n: '25', alpha: '0.05', alt: 'two', sigmaKnown: 'true' }, /xbar|x̄/],
    ['ci-prop', { x: '120', n: '100', conf: '0.95' }, /x.*n/],
    ['test-mean', { xbar: '1', mu0: '0', s: '5', n: '1', alpha: '0.05', alt: 'two', sigmaKnown: 'true' }, /n/],
    ['test-mean', { xbar: '1', mu0: '0', s: '0', n: '10', alpha: '0.05', alt: 'two', sigmaKnown: 'true' }, /s/],
    ['test-mean', { xbar: '1', mu0: '0', s: '1', n: '10', alpha: '', alt: 'two', sigmaKnown: 'true' }, /α|alpha/],
    ['khong-co', {}, /loại/i],
  ];
  for (const [id, vals, re] of bad) {
    const r = S.run(id, vals);
    assert.equal(r.ok, false, id);
    assert.match(r.error, re);
  }
});
test('danh sách solver có nhãn và trường', () => {
  assert.ok(S.list.length >= 8);
  for (const s of S.list) assert.ok(s.id && s.label && s.fields.length, s.id);
});
