'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fx = require('./fixtures/stats.json');
const S = require('../js/core/stats.js');

const near = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) < tol, `${label}: got ${got}, want ${want}`);

test('normCdf khớp SciPy', () => {
  for (const [z, v] of fx.normCdf) near(S.normCdf(z), v, 1e-9, `normCdf(${z})`);
});
test('normInv khớp SciPy', () => {
  for (const [p, v] of fx.normInv) near(S.normInv(p), v, 1e-7, `normInv(${p})`);
});
test('tCdf khớp SciPy', () => {
  for (const [t, df, v] of fx.tCdf) near(S.tCdf(t, df), v, 1e-7, `tCdf(${t},${df})`);
});
test('tInv khớp SciPy', () => {
  for (const [p, df, v] of fx.tInv) near(S.tInv(p, df), v, 1e-5 * Math.max(1, Math.abs(v)), `tInv(${p},${df})`);
});
test('chi2Cdf khớp SciPy', () => {
  for (const [x, df, v] of fx.chi2Cdf) near(S.chi2Cdf(x, df), v, 1e-7, `chi2Cdf(${x},${df})`);
});
test('chi2Inv khớp SciPy', () => {
  for (const [p, df, v] of fx.chi2Inv) near(S.chi2Inv(p, df), v, 1e-5 * Math.max(1, v), `chi2Inv(${p},${df})`);
});
test('giá trị quen thuộc', () => {
  near(S.normInv(0.975), 1.959964, 1e-6, 'z .975');
  near(S.tInv(0.975, 9), 2.262157, 1e-6, 't .975 df9');
  near(S.chi2Inv(0.95, 5), 11.070498, 1e-6, 'chi2 .95 df5');
});
test('biên p=0 và p=1', () => {
  assert.equal(S.normInv(0), -Infinity);
  assert.equal(S.normInv(1), Infinity);
  assert.equal(S.tInv(0, 5), -Infinity);
  assert.equal(S.tInv(1, 5), Infinity);
  assert.equal(S.chi2Inv(0, 5), 0);
  assert.equal(S.chi2Inv(1, 5), Infinity);
});
test('df=1 và df=2 hữu hạn, không NaN', () => {
  for (const df of [1, 2]) {
    const v = S.tInv(0.975, df);
    assert.ok(Number.isFinite(v), `tInv df=${df}`);
  }
  near(S.tInv(0.975, 1), 12.7062047, 1e-4, 'tInv df=1');
});
test('p ngoài [0,1] ném RangeError', () => {
  assert.throws(() => S.normInv(1.5), RangeError);
  assert.throws(() => S.tInv(-0.1, 5), RangeError);
  assert.throws(() => S.chi2Inv(2, 5), RangeError);
});
