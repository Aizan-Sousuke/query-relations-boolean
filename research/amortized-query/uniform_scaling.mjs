// Uniform-in-n amortized bounds for Search_n.
// Usage: node research/amortized-query/uniform_scaling.mjs

import { writeFileSync } from "node:fs";

const LN2 = Math.log(2);
const SQRT_E = Math.sqrt(Math.E);

function aSearch(n) {
  return ((n - 1) * (n + 2)) / (2 * n);
}

function varSearch(n) {
  return ((n - 1) * (n - 2) * (n * n + 3 * n - 6)) / (12 * n * n);
}

function logAdd(x, y) {
  if (x === -Infinity) return y;
  if (y === -Infinity) return x;
  const hi = Math.max(x, y);
  return hi + Math.log(Math.exp(x - hi) + Math.exp(y - hi));
}

// K_n(t) = -log W_n(t) for 0 < t <= ln 2.
function Ksearch(n, t) {
  const tClamped = Math.min(t, LN2);
  const logQ = -tClamped;
  let logGeom = -Infinity;
  if (n >= 3) {
    logGeom =
      logQ +
      Math.log(-Math.expm1(-tClamped * (n - 2))) -
      Math.log(-Math.expm1(-tClamped));
  }
  const logTail = Math.log(2) - tClamped * (n - 1);
  const logS = logAdd(logGeom, logTail);
  return Math.log(n) - logS;
}

function maximizeLogGrid(fn, lo, hi, points = 180, goldenIters = 60) {
  const logLo = Math.log(lo);
  const logHi = Math.log(hi);
  const step = (logHi - logLo) / points;
  const vals = new Float64Array(points + 1);
  let bestVal = -Infinity;
  let bestLog = logLo;
  for (let i = 0; i <= points; i++) {
    const lt = logLo + step * i;
    const v = fn(Math.exp(lt));
    vals[i] = v;
    if (v > bestVal) {
      bestVal = v;
      bestLog = lt;
    }
  }
  const brackets = [];
  for (let i = 0; i <= points; i++) {
    if ((i === 0 || vals[i] >= vals[i - 1]) && (i === points || vals[i] >= vals[i + 1])) {
      brackets.push([
        Math.max(logLo, logLo + step * (i - 1)),
        Math.min(logHi, logLo + step * (i + 1)),
      ]);
    }
  }
  const gr = (Math.sqrt(5) - 1) / 2;
  for (const [a0, b0] of brackets) {
    let a = a0;
    let b = b0;
    let c = b - gr * (b - a);
    let d = a + gr * (b - a);
    let fc = fn(Math.exp(c));
    let fd = fn(Math.exp(d));
    for (let it = 0; it < goldenIters; it++) {
      if (fc > fd) {
        b = d;
        d = c;
        fd = fc;
        c = b - gr * (b - a);
        fc = fn(Math.exp(c));
      } else {
        a = c;
        c = d;
        fc = fd;
        d = a + gr * (b - a);
        fd = fn(Math.exp(d));
      }
    }
    const lt = (a + b) / 2;
    const v = fn(Math.exp(lt));
    if (v > bestVal) {
      bestVal = v;
      bestLog = lt;
    }
  }
  return { value: bestVal, t: Math.exp(bestLog) };
}

function exactLowerBudget(n, k, eps) {
  const c = -Math.log1p(-eps);
  const res = maximizeLogGrid((t) => (k * Ksearch(n, t) - c) / t, 1e-12, LN2, 180, 60);
  return Math.max(0, res.value);
}

function analyticLowerBudget(n, k, eps) {
  const c = -Math.log1p(-eps);
  return (
    k * aSearch(n) -
    n * Math.sqrt(k * c / 6) -
    4 * SQRT_E * c * n
  );
}

function chebyshevUpperBudget(n, k, eps) {
  const raw =
    k * aSearch(n) +
    ((n - 1) * Math.sqrt(k)) / (2 * Math.sqrt(eps));
  return Math.ceil(raw);
}

function main() {
  const epsList = [0.1, 0.05, 0.01];
  const nSweep = [2, 3, 4, 8, 16, 64, 256, 1024, 10000, 1000000];
  const kSweep = [1, 2, 5, 10, 100, 1000, 10000, 1000000];
  let checks = 0;
  let minMargin = Infinity;
  let worst = null;
  const failures = [];

  for (const eps of epsList) {
    const c = -Math.log1p(-eps);
    const minK = Math.ceil(96 * c);
    for (const n of nSweep) {
      for (const k of kSweep) {
        if (k < minK) continue;
        const exact = exactLowerBudget(n, k, eps);
        const analytic = analyticLowerBudget(n, k, eps);
        const upper = chebyshevUpperBudget(n, k, eps);
        const margin = exact - analytic;
        checks++;
        if (margin < minMargin) {
          minMargin = margin;
          worst = { n, k, eps, exact, analytic, margin };
        }
        if (margin < -1e-7 || exact > upper + 1e-7) {
          failures.push({ n, k, eps, exact, analytic, upper, margin });
        }
      }
    }
  }

  const selected = [];
  const cases = [
    [100, 1000, 0.1],
    [100, 100000, 0.1],
    [1000, 1000, 0.1],
    [1000, 1000000, 0.1],
    [1000000, 1000000, 0.1],
    [1000000, 100000000, 0.1],
    [1000, 10000, 0.01],
    [1000000, 100000000, 0.01],
  ];
  for (const [n, k, eps] of cases) {
    const a = aSearch(n);
    const exact = exactLowerBudget(n, k, eps);
    const analytic = analyticLowerBudget(n, k, eps);
    const upper = chebyshevUpperBudget(n, k, eps);
    selected.push({
      n,
      k,
      eps,
      a,
      exactLowerBudget: exact,
      analyticLowerBudget: analytic,
      upperBudget: upper,
      exactLowerPerK: exact / k,
      analyticLowerPerK: analytic / k,
      upperPerK: upper / k,
      lowerGapPerK: a - exact / k,
      analyticGapPerK: a - analytic / k,
      upperGapPerK: upper / k - a,
    });
  }

  const result = {
    generatedAt: new Date().toISOString(),
    scope: "Search_n for all n >= 2 and k >= ceil(96*c_eps), c_eps = -log(1-eps)",
    formulas: {
      a_n: "(n-1)(n+2)/(2n)",
      exactLower: "max_{0<t<=ln2} (k K_n(t) - c_eps)/t",
      analyticLower: "k a_n - n sqrt(k c_eps/6) - 4 sqrt(e) c_eps n",
      chebyshevUpper: "ceil(k a_n + (n-1) sqrt(k)/(2 sqrt(eps)))",
    },
    verification: { checks, minMargin, worst, failures },
    selected,
  };
  writeFileSync(new URL("./uniform_results.json", import.meta.url), JSON.stringify(result, null, 2));
  console.log("VERIFY", { checks, minMargin, worst, failures: failures.length });
  for (const row of selected) {
    console.log(
      [
        `n=${row.n}`,
        `k=${row.k}`,
        `eps=${row.eps}`,
        `a=${row.a.toFixed(3)}`,
        `exactLB/k=${row.exactLowerPerK.toFixed(5)}`,
        `analyticLB/k=${row.analyticLowerPerK.toFixed(5)}`,
        `upperUB/k=${row.upperPerK.toFixed(5)}`,
      ].join(" ")
    );
  }
}

main();
