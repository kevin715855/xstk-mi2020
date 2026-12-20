'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const I = require('../js/core/inference.js');

const near = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) < tol, `${label}: got ${got}, want ${want}`);

test('testMean z, σ biết, hai phía, bác bỏ', () => {
  const r = I.testMean({ xbar: 52, mu0: 50, s: 5, n: 25, sigmaKnown: true, alt: 'two', alpha: 0.05 });
  near(r.stat, 2, 1e-9, 'stat');
  assert.equal(r.dist, 'z');
  assert.equal(r.df, null);
  assert.equal(r.reject, true);
  near(r.pValue, 0.0455003, 1e-4, 'p');
  near(r.critical[1], 1.959964, 1e-5, 'critical');
  near(r.critical[0], -1.959964, 1e-5, 'critical-');
});
test('testMean t, n nhỏ, không bác bỏ', () => {
  const r = I.testMean({ xbar: 52, mu0: 50, s: 4, n: 16, alt: 'two', alpha: 0.05 });
  near(r.stat, 2, 1e-9, 'stat');
  assert.equal(r.dist, 't');
  assert.equal(r.df, 15);
  assert.equal(r.reject, false);
  assert.ok(r.pValue > 0.06 && r.pValue < 0.07, `p=${r.pValue}`);
});
test('testMean n>=30 dùng z dù σ chưa biết', () => {
  const r = I.testMean({ xbar: 52, mu0: 50, s: 5, n: 30, alt: 'two', alpha: 0.05 });
  assert.equal(r.dist, 'z');
});
test('một phía less/greater đảo hướng (Review Focus 4)', () => {
  const base = { xbar: 48, mu0: 50, s: 5, n: 25, sigmaKnown: true, alpha: 0.05 };
  const less = I.testMean({ ...base, alt: 'less' });
  near(less.stat, -2, 1e-9, 'stat');
  assert.equal(less.reject, true);
  assert.ok(less.critical < 0, 'critical âm');
  near(less.critical, -1.644854, 1e-5, 'critical less');
  near(less.pValue, 0.0227501, 1e-4, 'p less');
  const greater = I.testMean({ ...base, alt: 'greater' });
  assert.equal(greater.reject, false);
  assert.ok(greater.pValue > 0.9, `p=${greater.pValue}`);
  near(greater.critical, 1.644854, 1e-5, 'critical greater');
});
test('ciMean z', () => {
  const r = I.ciMean({ xbar: 10, s: 2, n: 100, conf: 0.95, sigmaKnown: true });
  near(r.lower, 9.608007, 1e-5, 'lower');
  near(r.upper, 10.391993, 1e-5, 'upper');
  near(r.margin, 0.391993, 1e-5, 'margin');
  assert.equal(r.dist, 'z');
});
test('ciMean t với n nhỏ', () => {
  const r = I.ciMean({ xbar: 10, s: 2, n: 10, conf: 0.95 });
  assert.equal(r.dist, 't');
  assert.equal(r.df, 9);
  near(r.quantile, 2.262157, 1e-5, 'quantile');
});
test('ciProportion từ x và n, và từ phat', () => {
  const r = I.ciProportion({ x: 40, n: 100, conf: 0.95 });
  near(r.lower, 0.303982, 1e-5, 'lower');
  near(r.upper, 0.496018, 1e-5, 'upper');
  const r2 = I.ciProportion({ phat: 0.4, n: 100, conf: 0.95 });
  near(r2.lower, r.lower, 1e-12, 'phat=x/n');
  assert.throws(() => I.ciProportion({ x: 40, phat: 0.4, n: 100, conf: 0.95 }), Error);
  assert.throws(() => I.ciProportion({ n: 100, conf: 0.95 }), Error);
});
test('testProportion', () => {
  const r = I.testProportion({ x: 60, n: 100, p0: 0.5, alt: 'greater', alpha: 0.05 });
  near(r.stat, 2, 1e-9, 'stat');
  assert.equal(r.reject, true);
  near(r.pValue, 0.0227501, 1e-4, 'p');
});
test('testTwoMeans z (hai mẫu lớn)', () => {
  const r = I.testTwoMeans({ x1: 10, s1: 2, n1: 50, x2: 9, s2: 2, n2: 50, alt: 'two', alpha: 0.05 });
  near(r.stat, 2.5, 1e-9, 'stat');
  assert.equal(r.dist, 'z');
  assert.equal(r.reject, true);
  near(r.pValue, 0.012419, 1e-4, 'p');
});
test('testTwoMeans t gộp phương sai (mẫu nhỏ)', () => {
  const r = I.testTwoMeans({ x1: 10, s1: 2, n1: 10, x2: 9, s2: 2, n2: 10, alt: 'two', alpha: 0.05, equalVar: true });
  assert.equal(r.dist, 't');
  assert.equal(r.df, 18);
  near(r.stat, 1 / (2 * Math.sqrt(2 / 10)), 1e-9, 'stat');
  assert.equal(r.reject, false);
});
test('testTwoProportions', () => {
  const r = I.testTwoProportions({ x1: 30, n1: 100, x2: 20, n2: 100, alt: 'two', alpha: 0.05 });
  near(r.stat, 1.63299, 1e-4, 'stat');
  assert.equal(r.reject, false);
});
test('cỡ mẫu', () => {
  assert.equal(I.sampleSizeMean({ s: 2, margin: 0.5, conf: 0.95 }), 62);
  assert.equal(I.sampleSizeProportion({ margin: 0.02, conf: 0.95 }), 2401);
  assert.equal(I.sampleSizeProportion({ p: 0.2, margin: 0.02, conf: 0.95 }), 1537);
});
