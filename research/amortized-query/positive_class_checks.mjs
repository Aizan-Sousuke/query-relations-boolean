import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const C0 = (7 * Math.E) / 2;
const cEps = (epsilon) => -Math.log(1 - epsilon);
const searchBoundConstant = (epsilon) => {
  const c = cEps(epsilon);
  return Math.max(Math.sqrt(14 * Math.E * c), Math.sqrt(8 / epsilon) + 1);
};
const searchThreshold = (n, m, epsilon) => {
  const widened = Math.max(1, ((m + 1) ** 4) / (n * n));
  return (cEps(epsilon) / C0) * widened;
};

const failures = [];
let checks = 0;
function assert(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
}
function close(a, b, tol = 1e-10) {
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
}

const combCache = new Map();
function comb(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  const key = `${n}:${k}`;
  if (combCache.has(key)) return combCache.get(key);
  let value = 1;
  for (let i = 1; i <= k; i += 1) value = (value * (n - k + i)) / i;
  combCache.set(key, value);
  return value;
}

function searchMean(n, m) {
  return (n + 1) / (m + 1) - 1 / comb(n, m);
}

function qDistribution(n, m) {
  const total = comb(n, m);
  const maxQ = n - m;
  const weights = new Array(maxQ + 1).fill(0);
  let previousTail = 1;
  for (let position = 1; position <= maxQ + 1; position += 1) {
    const tail = comb(n - position, m) / total;
    const probability = previousTail - tail;
    weights[Math.min(position, maxQ)] += probability;
    previousTail = tail;
  }
  return weights;
}

function searchMgf(n, m, t) {
  const weights = qDistribution(n, m);
  let sum = 0;
  for (let q = 0; q < weights.length; q += 1) sum += weights[q] * Math.exp(-t * q);
  return sum;
}

function searchQ2(n, m) {
  const weights = qDistribution(n, m);
  let sum = 0;
  for (let q = 0; q < weights.length; q += 1) sum += weights[q] * q * q;
  return sum;
}

function exactSearchQ2FromTail(n, m) {
  const total = comb(n, m);
  const maxQ = n - m;
  let sum = 0;
  for (let q = 0; q < maxQ; q += 1) {
    sum += (2 * q + 1) * (comb(n - q, m) / total);
  }
  return sum;
}

function recurrenceWeight(n, m, t) {
  let value = 1;
  for (let remaining = m + 1; remaining <= n; remaining += 1) {
    const guess = m / remaining;
    const query =
      Math.exp(-t) *
      (m / remaining + ((remaining - m) / remaining) * value);
    value = Math.max(guess, query);
  }
  return value;
}

const searchFormulaRows = [];
let searchMomentChecks = 0;
let productProfileChecks = 0;
const searchMomentRows = [];
const searchOptimalityRows = [];
const searchProfileRows = [];
const searchCertifiedRows = [];

for (const n of [5, 8, 13, 21, 34, 55, 89]) {
  for (let m = 1; m < n; m += Math.max(1, Math.floor(n / 7))) {
    const weights = qDistribution(n, m);
    let mean = 0;
    let second = 0;
    for (let q = 0; q < weights.length; q += 1) {
      mean += weights[q] * q;
      second += weights[q] * q * q;
    }
    const formula = searchMean(n, m);
    const a = formula;
    assert(close(mean, formula, 1e-12), `search mean mismatch n=${n} m=${m}`);
    assert(close(searchQ2(n, m), exactSearchQ2FromTail(n, m), 1e-11), `search tail moment mismatch n=${n} m=${m}`);
    assert(second <= 8 * a * a + 1e-10, `search second-moment bound failed n=${n} m=${m}`);
    searchMomentChecks += 1;
    assert(a >= 1 - 1e-12, `search mean below one n=${n} m=${m}`);
    searchFormulaRows.push({ n, m, a, secondMoment: second, secondBound: 8 * a * a });

    const tm = Math.log(1 + 1 / m);
    for (const fraction of [0.1, 0.45, 0.9, 1]) {
      const t = fraction * tm;
      const exact = recurrenceWeight(n, m, t);
      const fullQuery = searchMgf(n, m, t);
      assert(close(exact, fullQuery, 1e-11), `full-query optimality failed n=${n} m=${m} frac=${fraction}`);
      searchOptimalityRows.push({ n, m, fraction, exact, fullQuery, difference: exact - fullQuery });
    }
    const allowedS = Math.min(1, a * tm);
    for (let step = 1; step <= 16; step += 1) {
      const s = (step / 16) * allowedS;
      const t = s / a;
      const kDist = -Math.log(searchMgf(n, m, t));
      const lower = a * t - C0 * a * a * t * t;
      assert(kDist >= lower - 1e-10, `search profile lower bound failed n=${n} m=${m} s=${s}`);
      searchProfileRows.push({ n, m, s, kDist, lower, gap: kDist - lower });
    }
  }
}

for (const epsilon of [0.05, 0.1, 0.25, 0.5, 0.8]) {
  const c = cEps(epsilon);
  const constant = searchBoundConstant(epsilon);
  for (const n of [24, 60, 120]) {
    const mValues = [1, 2, Math.max(3, Math.floor(Math.sqrt(n))), Math.floor(n / 3), n - 2, n - 1]
      .filter((m) => m >= 1 && m < n);
    for (const m of [...new Set(mValues)]) {
      const a = searchMean(n, m);
      const tm = Math.log(1 + 1 / m);
      const sMax = Math.min(1, a * tm);
      const threshold = searchThreshold(n, m, epsilon);
      const kValues = [Math.ceil(Math.max(1, threshold * 1.02)), Math.ceil(Math.max(1, threshold * 4)), Math.ceil(Math.max(1, threshold * 16))];
      for (const k of [...new Set(kValues)]) {
        const sStar = Math.sqrt(c / (k * C0));
        assert(sStar <= sMax + 1e-12, `threshold did not ensure sStar<=sMax n=${n} m=${m} k=${k}`);
        const tStar = sStar / a;
        const kDist = -Math.log(searchMgf(n, m, tStar));
        const profileLower = (k * kDist - c) / tStar;
        const formulaLower = k * a - 2 * a * Math.sqrt(k * C0 * c);
        assert(profileLower >= formulaLower - 1e-7, `batch profile lower mismatch n=${n} m=${m} k=${k}`);
        const chebyshevUpper = k * a + a * Math.sqrt((8 * k) / epsilon) + 1;
        const relativeRadius = constant / Math.sqrt(k);
        assert(formulaLower >= k * a * (1 - relativeRadius) - 1e-7, `lower relative radius failed n=${n} m=${m} k=${k}`);
        assert(chebyshevUpper <= k * a * (1 + relativeRadius) + 1e-7, `upper relative radius failed n=${n} m=${m} k=${k}`);
        if (searchCertifiedRows.length < 12 || (n === 120 && k === Math.max(...kValues))) {
          searchCertifiedRows.push({
            epsilon,
            n,
            m,
            k,
            a,
            threshold,
            relativeRadius,
            lowerRatio: formulaLower / (k * a),
            upperRatio: chebyshevUpper / (k * a),
          });
        }
      }
    }
  }
}

const phaseBoundaryRows = [];
for (const n of [10, 25, 50, 100]) {
  const m = n - 1;
  const a = searchMean(n, m);
  for (const epsilon of [0.1, 0.25, 0.5]) {
    for (const k of [1, Math.max(1, Math.floor(0.1 * n))]) {
      const zeroQuerySuccess = (1 - 1 / n) ** k;
      if (zeroQuerySuccess >= 1 - epsilon) {
        phaseBoundaryRows.push({
          n,
          m,
          epsilon,
          k,
          a,
          zeroQuerySuccess,
          exactR: 0,
          amortizedRatio: 0,
          threshold: searchThreshold(n, m, epsilon),
        });
        assert(0 < k * a, 'phase boundary example is not nontrivial');
        assert(k < searchThreshold(n, m, epsilon), 'phase boundary example unexpectedly satisfies theorem threshold');
      }
    }
  }
}

const blocks = [
  {
    name: 'Majority_3',
    a: 8 / 3,
    B: 3,
    K: (t) => -Math.log(Math.max(0.5, (2 / 3) * Math.exp(-t), (1 / 3) * Math.exp(-2 * t) + (2 / 3) * Math.exp(-3 * t))),
  },
  {
    name: 'Search_3',
    a: 5 / 3,
    B: 2,
    K: (t) => -Math.log(t <= Math.log(2) ? (Math.exp(-t) + 2 * Math.exp(-2 * t)) / 3 : 1 / 3),
  },
  {
    name: 'Exclude_3',
    a: 1,
    B: 1,
    K: (t) => Math.min(t, -Math.log(2 / 3)),
  },
];

const tBlock = 0.08;
for (const block of blocks) {
  block.t = tBlock;
  block.C = 1 / 8;
  for (let i = 1; i <= 400; i += 1) {
    const t = (i / 400) * tBlock;
    assert(block.K(t) >= block.a * t - block.C * t * t - 1e-12, `block linearization failed ${block.name}`);
  }
}

const tStarProduct = Math.min(...blocks.map((block) => block.t));
const CStarProduct = Math.max(...blocks.map((block) => block.C));
const aMinProduct = Math.min(...blocks.map((block) => block.a));
const bMaxProduct = Math.max(...blocks.map((block) => block.B));

const productProfileRows = [];
const productCertifiedRows = [];
const compositions = [
  [1, 0, 0],
  [0, 2, 1],
  [2, 1, 3],
  [5, 4, 6],
  [9, 7, 12],
  [13, 11, 17],
  [21, 18, 25],
];
for (const epsilon of [0.1, 0.25, 0.5]) {
  const c = cEps(epsilon);
  const cLow = Math.max(2 * Math.sqrt(CStarProduct * c), (2 * c) / tStarProduct);
  const cUp = bMaxProduct / (2 * aMinProduct * Math.sqrt(epsilon)) + 1 / aMinProduct;
  const relativeConstant = Math.max(cLow / aMinProduct, cUp);
  for (const counts of compositions) {
    const baseN = counts.reduce((sum, value) => sum + value, 0);
    const baseA = counts.reduce((sum, value, index) => sum + value * blocks[index].a, 0);
    for (const batch of [1, 4, 17, 100]) {
      const totalCopies = baseN * batch;
      const A = batch * baseA;
      const optimalT = CStarProduct > 0 ? Math.min(tStarProduct, Math.sqrt(c / (CStarProduct * totalCopies))) : tStarProduct;
      for (const fraction of [0.25, 0.6, 1]) {
        const t = fraction * optimalT;
        const Kproduct = counts.reduce((sum, value, index) => sum + batch * value * blocks[index].K(t), 0);
        const linearLower = A * t - CStarProduct * totalCopies * t * t;
        assert(Kproduct >= linearLower - 1e-10, `product profile inequality failed epsilon=${epsilon} counts=${counts} batch=${batch}`);
        productProfileChecks += 1;
      }
      const KAtOptimal = counts.reduce((sum, value, index) => sum + batch * value * blocks[index].K(optimalT), 0);
      const certifiedLower = (KAtOptimal - c) / optimalT;
      assert(certifiedLower >= A - cLow * Math.sqrt(totalCopies) - 1e-7, `product certified lower failed epsilon=${epsilon} counts=${counts} batch=${batch}`);
      const certifiedUpper = A + (bMaxProduct / 2) * Math.sqrt(totalCopies / epsilon) + 1;
      assert(certifiedUpper <= A + cUp * Math.sqrt(totalCopies) + 1e-7, `product certified upper failed epsilon=${epsilon} counts=${counts} batch=${batch}`);
      const relativeRadius = relativeConstant / Math.sqrt(totalCopies);
      assert(A * (1 - relativeRadius) <= A - cLow * Math.sqrt(totalCopies) + 1e-7, `product lower radius failed`);
      assert(certifiedUpper <= A * (1 + relativeRadius) + 1e-7, `product upper radius failed`);
      if (productCertifiedRows.length < 10 || (counts[0] === 21 && batch === 100)) {
        productCertifiedRows.push({
          epsilon,
          counts,
          batch,
          totalCopies,
          A,
          relativeRadius,
          lowerRatio: Math.max(0, certifiedLower) / A,
          upperRatio: certifiedUpper / A,
        });
      }
    }
  }
}

const relativeSample = productCertifiedRows.slice(0, 8).map((row) => ({
  epsilon: row.epsilon,
  counts: row.counts,
  batch: row.batch,
  totalCopies: row.totalCopies,
  relativeRadius: row.relativeRadius,
  lowerRatio: row.lowerRatio,
  upperRatio: row.upperRatio,
}));

const output = {
  status: failures.length === 0 ? 'ok' : 'failed',
  checks,
  failures,
  constants: {
    C0,
    searchMeanFormula: 'a(n,m)=(n+1)/(m+1)-1/binom(n,m)',
    searchProfileConstant: 'K_dist(t) >= a*t-C0*a^2*t^2 for t<=T_m and a*t<=1, T_m=ln(1+1/m)',
    searchThreshold: 'k >= (c_epsilon/C0)*max(1,(m+1)^4/n^2)',
    searchRelativeConstant: 'max(sqrt(14*e*c_epsilon), sqrt(8/epsilon)+1)',
    productRelativeConstant: 'max(max(2*sqrt(C_*c),2*c/t_*)/a_min, B_max/(2*a_min*sqrt(epsilon))+1/a_min)',
  },
  counts: {
    searchFormulaRows: searchFormulaRows.length,
    searchMomentChecks,
    searchOptimalityRows: searchOptimalityRows.length,
    searchProfileRows: searchProfileRows.length,
    searchCertifiedRows: searchCertifiedRows.length,
    phaseBoundaryRows: phaseBoundaryRows.length,
    productProfileChecks,
    productCertifiedRows: productCertifiedRows.length,
  },
  productBlocks: blocks.map(({ name, a, B, t, C }) => ({ name, a, B, t, C })),
  productConstants: {
    tStar: tStarProduct,
    CStar: CStarProduct,
    aMin: aMinProduct,
    bMax: bMaxProduct,
  },
  samples: {
    search: searchCertifiedRows.slice(0, 8),
    product: relativeSample,
    phaseBoundary: phaseBoundaryRows.slice(0, 6),
  },
  details: {
    searchFormulaRows: searchFormulaRows.slice(0, 6),
    searchMomentRows: searchMomentRows.slice(0, 6),
    searchOptimalityRows: searchOptimalityRows.slice(0, 6),
    searchProfileRows: searchProfileRows.slice(0, 6),
    phaseBoundaryRows,
    productProfileRows,
  },
};

writeFileSync(join(here, 'positive_class_results.json'), `${JSON.stringify(output, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(output, null, 2));
if (failures.length > 0) process.exit(1);
