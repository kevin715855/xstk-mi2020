/* Phân phối chuẩn, Student t, chi bình phương: hàm phân phối và hàm ngược. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).stats = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const EPS = 1e-16;
  const TINY = 1e-300;

  // log Gamma (Lanczos, g=7)
  const LANCZOS = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  function lgamma(x) {
    if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
    x -= 1;
    let a = LANCZOS[0];
    const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }

  // Gamma không đầy đủ chính quy hóa P(a,x) và Q(a,x)
  function gammaSeries(a, x) {
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 0; n < 1000; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * EPS) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - lgamma(a));
  }
  function gammaCF(a, x) {
    let b = x + 1 - a, c = 1 / TINY, d = 1 / b, h = d;
    for (let i = 1; i < 1000; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b; if (Math.abs(d) < TINY) d = TINY;
      c = b + an / c; if (Math.abs(c) < TINY) c = TINY;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
  }
  function gammaP(a, x) {
    if (x <= 0) return 0;
    return x < a + 1 ? gammaSeries(a, x) : 1 - gammaCF(a, x);
  }
  function gammaQ(a, x) {
    if (x <= 0) return 1;
    return x < a + 1 ? 1 - gammaSeries(a, x) : gammaCF(a, x);
  }

  // Beta không đầy đủ chính quy hóa I_x(a,b)
  function betacf(a, b, x) {
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < TINY) d = TINY;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 1000; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY;
      c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY;
      d = 1 / d;
      h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY;
      c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }
  function betaI(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2)
      ? bt * betacf(a, b, x) / a
      : 1 - bt * betacf(b, a, 1 - x) / b;
  }

  function normCdf(z) {
    if (Number.isNaN(z)) return NaN;
    const x = Math.abs(z) / Math.SQRT2;
    const tail = 0.5 * gammaQ(0.5, x * x); // P(Z > |z|)
    return z >= 0 ? 1 - tail : tail;
  }
  function tCdf(t, df) {
    if (!(df > 0)) throw new RangeError('df phải dương');
    if (t === 0) return 0.5;
    if (!Number.isFinite(t)) return t > 0 ? 1 : 0;
    const tail = 0.5 * betaI(df / (df + t * t), df / 2, 0.5);
    return t > 0 ? 1 - tail : tail;
  }
  function chi2Cdf(x, df) {
    if (!(df > 0)) throw new RangeError('df phải dương');
    return x <= 0 ? 0 : gammaP(df / 2, x / 2);
  }

  function checkP(p) {
    if (!(p >= 0 && p <= 1)) throw new RangeError('p phải nằm trong [0,1]');
  }

  // Tìm x sao cho cdf(x)=p, cdf tăng; lo/hi là khoảng khởi đầu, mở rộng khi cần.
  function invert(cdf, p, lo, hi, lowerBound) {
    while (cdf(hi) < p) hi *= 2;
    if (lowerBound === undefined) while (cdf(lo) > p) lo *= 2;
    for (let i = 0; i < 200; i++) {
      const mid = 0.5 * (lo + hi);
      if (cdf(mid) < p) lo = mid; else hi = mid;
      if (hi - lo <= 1e-13 * Math.max(1, Math.abs(mid))) break;
    }
    return 0.5 * (lo + hi);
  }

  function normInv(p) {
    checkP(p);
    if (p === 0) return -Infinity;
    if (p === 1) return Infinity;
    return invert(normCdf, p, -8, 8);
  }
  function tInv(p, df) {
    checkP(p);
    if (!(df > 0)) throw new RangeError('df phải dương');
    if (p === 0) return -Infinity;
    if (p === 1) return Infinity;
    return invert((t) => tCdf(t, df), p, -8, 8);
  }
  function chi2Inv(p, df) {
    checkP(p);
    if (!(df > 0)) throw new RangeError('df phải dương');
    if (p === 0) return 0;
    if (p === 1) return Infinity;
    return invert((x) => chi2Cdf(x, df), p, 0, Math.max(10, df * 3), 0);
  }

  return { normCdf, normInv, tCdf, tInv, chi2Cdf, chi2Inv };
});
