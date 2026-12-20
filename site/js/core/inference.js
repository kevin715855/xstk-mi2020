/* Khoảng tin cậy, cỡ mẫu và kiểm định giả thuyết (kỳ vọng, tỷ lệ; một và hai mẫu). */
(function (root, factory) {
  const isNode = typeof module !== 'undefined' && module.exports;
  const stats = isNode ? require('./stats.js') : root.XSTK.stats;
  const api = factory(stats);
  if (isNode) module.exports = api;
  else root.XSTK.inference = api;
})(typeof self !== 'undefined' ? self : this, function (stats) {
  const { normCdf, normInv, tCdf, tInv } = stats;

  function need(cond, msg) { if (!cond) throw new Error(msg); }

  function quantile(dist, p, df) {
    return dist === 'z' ? normInv(p) : tInv(p, df);
  }
  function cdf(dist, x, df) {
    return dist === 'z' ? normCdf(x) : tCdf(x, df);
  }

  function pickDist(n, sigmaKnown) {
    return sigmaKnown || n >= 30 ? 'z' : 't';
  }

  function phatOf({ x, phat, n }) {
    need((x === undefined) !== (phat === undefined), 'Chỉ nhập một trong hai: x hoặc phat');
    return x !== undefined ? x / n : phat;
  }

  function decide({ stat, dist, df, alt, alpha }) {
    need(['two', 'greater', 'less'].includes(alt), 'alt phải là two, greater hoặc less');
    let critical, pValue, reject;
    if (alt === 'two') {
      const c = quantile(dist, 1 - alpha / 2, df);
      critical = [-c, c];
      pValue = 2 * cdf(dist, -Math.abs(stat), df);
      reject = Math.abs(stat) > c;
    } else if (alt === 'greater') {
      critical = quantile(dist, 1 - alpha, df);
      pValue = cdf(dist, -stat, df);
      reject = stat > critical;
    } else {
      critical = quantile(dist, alpha, df);
      pValue = cdf(dist, stat, df);
      reject = stat < critical;
    }
    return { stat, dist, df, critical, pValue, reject, alt };
  }

  function ciMean({ xbar, s, n, conf, sigmaKnown = false }) {
    const dist = pickDist(n, sigmaKnown);
    const df = dist === 't' ? n - 1 : null;
    const q = quantile(dist, 1 - (1 - conf) / 2, df);
    const margin = q * s / Math.sqrt(n);
    return { lower: xbar - margin, upper: xbar + margin, margin, dist, df, quantile: q };
  }

  function ciProportion({ x, phat, n, conf }) {
    const p = phatOf({ x, phat, n });
    const q = normInv(1 - (1 - conf) / 2);
    const margin = q * Math.sqrt(p * (1 - p) / n);
    return { lower: p - margin, upper: p + margin, margin, phat: p };
  }

  const ceilSafe = (v) => Math.ceil(v - 1e-9);

  function sampleSizeMean({ s, margin, conf }) {
    const q = normInv(1 - (1 - conf) / 2);
    return ceilSafe((q * s / margin) ** 2);
  }
  function sampleSizeProportion({ p = 0.5, margin, conf }) {
    const q = normInv(1 - (1 - conf) / 2);
    return ceilSafe(q * q * p * (1 - p) / (margin * margin));
  }

  function testMean({ xbar, mu0, s, n, alt, alpha, sigmaKnown = false }) {
    const dist = pickDist(n, sigmaKnown);
    const df = dist === 't' ? n - 1 : null;
    const stat = (xbar - mu0) / (s / Math.sqrt(n));
    return decide({ stat, dist, df, alt, alpha });
  }

  function testProportion({ x, phat, n, p0, alt, alpha }) {
    const p = phatOf({ x, phat, n });
    const stat = (p - p0) / Math.sqrt(p0 * (1 - p0) / n);
    return decide({ stat, dist: 'z', df: null, alt, alpha });
  }

  function testTwoMeans({ x1, s1, n1, x2, s2, n2, alt, alpha, sigmaKnown = false, equalVar = true }) {
    const large = sigmaKnown || (n1 >= 30 && n2 >= 30);
    if (large) {
      const stat = (x1 - x2) / Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2);
      return decide({ stat, dist: 'z', df: null, alt, alpha });
    }
    if (equalVar) {
      const df = n1 + n2 - 2;
      const sp2 = ((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / df;
      const stat = (x1 - x2) / Math.sqrt(sp2 * (1 / n1 + 1 / n2));
      return decide({ stat, dist: 't', df, alt, alpha });
    }
    const v1 = s1 * s1 / n1, v2 = s2 * s2 / n2;
    const df = (v1 + v2) ** 2 / (v1 * v1 / (n1 - 1) + v2 * v2 / (n2 - 1));
    return decide({ stat: (x1 - x2) / Math.sqrt(v1 + v2), dist: 't', df, alt, alpha });
  }

  function testTwoProportions({ x1, n1, x2, n2, alt, alpha }) {
    const p1 = x1 / n1, p2 = x2 / n2;
    const pooled = (x1 + x2) / (n1 + n2);
    const stat = (p1 - p2) / Math.sqrt(pooled * (1 - pooled) * (1 / n1 + 1 / n2));
    return decide({ stat, dist: 'z', df: null, alt, alpha });
  }

  return { ciMean, ciProportion, sampleSizeMean, sampleSizeProportion,
    testMean, testProportion, testTwoMeans, testTwoProportions };
});
