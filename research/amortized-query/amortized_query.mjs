// Exact finite-k amortized query bounds for Search_n and Majority_3.
// Usage: node research/amortized-query/amortized_query.mjs
//        node research/amortized-query/amortized_query.mjs --check-small

import { writeFileSync } from "node:fs";

const LN2 = Math.log(2);

function maximizeOnGrid(fn, lo, hi, points = 160, goldenIters = 60) {
  const logLo = Math.log(lo), logHi = Math.log(hi);
  let bestVal = -Infinity, bestLog = logLo;
  const vals = new Array(points + 1);
  for (let i = 0; i <= points; i++) {
    const lt = logLo + ((logHi - logLo) * i) / points;
    const v = fn(Math.exp(lt));
    vals[i] = v;
    if (v > bestVal) { bestVal = v; bestLog = lt; }
  }
  const step = (logHi - logLo) / points;
  const brackets = [];
  for (let i = 0; i <= points; i++) {
    const leftOk = i === 0 || vals[i] >= vals[i - 1];
    const rightOk = i === points || vals[i] >= vals[i + 1];
    if (leftOk && rightOk) {
      brackets.push([
        Math.max(logLo, logLo + (i - 1) * step),
        Math.min(logHi, logLo + (i + 1) * step),
      ]);
    }
  }
  let bestT = Math.exp(bestLog);
  const gr = (Math.sqrt(5) - 1) / 2;
  for (const [a0, b0] of brackets) {
    let a = a0, b = b0;
    let c = b - gr * (b - a), d = a + gr * (b - a);
    let fc = fn(Math.exp(c)), fd = fn(Math.exp(d));
    for (let i = 0; i < goldenIters; i++) {
      if (fc > fd) { b = d; d = c; fd = fc; c = b - gr * (b - a); fc = fn(Math.exp(c)); }
      else { a = c; c = d; fc = fd; d = a + gr * (b - a); fd = fn(Math.exp(d)); }
    }
    const lt = (a + b) / 2, t = Math.exp(lt), v = fn(t);
    if (v > bestVal) { bestVal = v; bestT = t; }
  }
  return { value: bestVal, t: bestT };
}

// ---------- Search_n ----------
function searchParams(n) {
  const a = ((n - 1) * (n + 2)) / (2 * n);
  const variance = ((n - 1) * (n - 2) * (n * n + 3 * n - 6)) / (12 * n * n);
  return { n, a, variance, sigma: Math.sqrt(variance), D: n - 1 };
}

function Wn(n, t) {
  if (t <= LN2) {
    let s = 0;
    for (let r = 1; r <= n - 2; r++) s += Math.exp(-t * r);
    s += 2 * Math.exp(-t * (n - 1));
    return s / n;
  }
  return 1 / n;
}

function lowerBoundSearch(n, k, eps) {
  const c = -Math.log(1 - eps);
  const fn = (t) => (-c - k * Math.log(Wn(n, t))) / t;
  const res = maximizeOnGrid(fn, 1e-8, LN2, 168, 55);
  const atEnd = Math.max(0, fn(LN2));
  return atEnd > res.value ? { value: atEnd, t: LN2 } : { value: Math.max(0, res.value), t: res.t };
}

function scanSearch(Kmax, n, epsList, deltaList, saveKs) {
  const params = searchParams(n);
  const Bmax = Kmax * (n - 1);
  let prev = new Float64Array(Bmax + 1);
  prev.fill(1);
  let pref = new Float64Array(Bmax + 1);
  const Bmins = epsList.map(() => new Array(Kmax + 1).fill(0));
  const lowerVals = epsList.map(() => new Array(Kmax + 1).fill(0));
  const savedRows = new Map();
  if (saveKs.has(0)) savedRows.set(0, Float64Array.from(prev));
  for (let k = 1; k <= Kmax; k++) {
    const cur = new Float64Array(Bmax + 1);
    pref[0] = prev[0];
    for (let i = 1; i <= Bmax; i++) pref[i] = pref[i - 1] + prev[i];
    const maxB = k * (n - 1);
    for (let B = 0; B <= maxB; B++) {
      let best = 0;
      const maxb = Math.min(B, n - 1);
      for (let b = 0; b <= maxb; b++) {
        const sum = b === 0 ? 0 : pref[B - 1] - (B - b - 1 >= 0 ? pref[B - b - 1] : 0);
        const val = (sum + prev[B - b]) / n;
        if (val > best) best = val;
      }
      cur[B] = best;
    }
    if (maxB < Bmax) cur.fill(1, maxB + 1);
    for (let e = 0; e < epsList.length; e++) {
      const need = 1 - epsList[e];
      let B = Bmins[e][k - 1];
      while (B <= maxB && cur[B] < need) B++;
      Bmins[e][k] = B;
      lowerVals[e][k] = lowerBoundSearch(n, k, epsList[e]).value;
    }
    if (saveKs.has(k)) savedRows.set(k, Float64Array.from(cur.subarray(0, maxB + 1)));
    prev = cur;
  }
  const thresholds = [];
  for (let e = 0; e < epsList.length; e++) {
    for (const delta of deltaList) {
      let kUp = null, kLow = null;
      for (let k = 1; k <= Kmax; k++) {
        if (Bmins[e][k] <= k * (params.a + delta)) { if (kUp === null) kUp = k; } else kUp = null;
        if (lowerVals[e][k] >= k * (params.a - delta)) { if (kLow === null) kLow = k; } else kLow = null;
      }
      thresholds.push({ n, eps: epsList[e], delta, kUp, kLow });
    }
  }
  const selected = [];
  for (const [k, row] of savedRows) {
    for (let e = 0; e < epsList.length; e++) {
      const need = 1 - epsList[e];
      let B = 0;
      while (B < row.length && row[B] < need) B++;
      selected.push({
        n, k, eps: epsList[e],
        a: params.a,
        upper: B,
        lower: lowerVals[e][k],
        upperPerK: B / k,
        lowerPerK: lowerVals[e][k] / k,
      });
    }
  }
  return { params, thresholds, selected };
}

// ---------- Majority_3 ----------
const MAJ_INPUTS = [];
for (let x = 0; x < 8; x++) {
  let c = 0;
  for (let i = 0; i < 3; i++) if ((x >> i) & 1) c++;
  if (c === 1 || c === 2) MAJ_INPUTS.push({ x, y: c === 2 ? 1 : 0 });
}
const MAJ_FULL = (1 << MAJ_INPUTS.length) - 1;

function V3(t) {
  const memo = new Map();
  function solve(mask) {
    if (memo.has(mask)) return memo.get(mask);
    const idxs = [];
    let c0 = 0, c1 = 0;
    for (let i = 0; i < MAJ_INPUTS.length; i++) {
      if ((mask >> i) & 1) {
        idxs.push(i);
        if (MAJ_INPUTS[i].y) c1++; else c0++;
      }
    }
    const total = idxs.length;
    let best = Math.max(c0, c1) / total;
    for (let bit = 0; bit < 3; bit++) {
      let m0 = 0, m1 = 0, n0 = 0, n1 = 0;
      for (const i of idxs) {
        if ((MAJ_INPUTS[i].x >> bit) & 1) { m1 |= 1 << i; n1++; }
        else { m0 |= 1 << i; n0++; }
      }
      if (n0 === 0 || n1 === 0) continue;
      const val = Math.exp(-t) * (n0 * solve(m0) + n1 * solve(m1)) / total;
      if (val > best) best = val;
    }
    memo.set(mask, best);
    return best;
  }
  return solve(MAJ_FULL);
}

function lowerBoundMaj3(k, eps) {
  const c = -Math.log(1 - eps);
  const fn = (t) => (-c - k * Math.log(V3(t))) / t;
  const res = maximizeOnGrid(fn, 1e-7, 1.0, 160, 55);
  return { value: Math.max(0, res.value), t: res.t };
}

function scanMaj3(Kmax, epsList, deltaList, saveKs) {
  const Bmax = 3 * Kmax;
  let prev = new Float64Array(Bmax + 1);
  prev.fill(1);
  const Bmins = epsList.map(() => new Array(Kmax + 1).fill(0));
  const lowerVals = epsList.map(() => new Array(Kmax + 1).fill(0));
  const savedRows = new Map();
  if (saveKs.has(0)) savedRows.set(0, Float64Array.from(prev));
  for (let k = 1; k <= Kmax; k++) {
    const cur = new Float64Array(Bmax + 1);
    for (let B = 0; B <= 3 * k; B++) {
      let best = 0.5 * prev[B];
      if (B >= 1) best = Math.max(best, (2 / 3) * prev[B - 1]);
      if (B >= 2) best = Math.max(best, (2 / 3) * prev[B - 2]);
      if (B >= 3) best = Math.max(best, (1 / 3) * prev[B - 2] + (2 / 3) * prev[B - 3]);
      cur[B] = best;
    }
    if (3 * k < Bmax) cur.fill(1, 3 * k + 1);
    for (let e = 0; e < epsList.length; e++) {
      const need = 1 - epsList[e];
      let B = Bmins[e][k - 1];
      while (B <= 3 * k && cur[B] < need) B++;
      Bmins[e][k] = B;
      lowerVals[e][k] = lowerBoundMaj3(k, epsList[e]).value;
    }
    if (saveKs.has(k)) savedRows.set(k, Float64Array.from(cur.subarray(0, 3 * k + 1)));
    prev = cur;
  }
  const a = 8 / 3;
  const thresholds = [];
  for (let e = 0; e < epsList.length; e++) {
    for (const delta of deltaList) {
      let kUp = null, kLow = null;
      for (let k = 1; k <= Kmax; k++) {
        if (Bmins[e][k] <= k * (a + delta)) { if (kUp === null) kUp = k; } else kUp = null;
        if (lowerVals[e][k] >= k * (a - delta)) { if (kLow === null) kLow = k; } else kLow = null;
      }
      thresholds.push({ eps: epsList[e], delta, kUp, kLow });
    }
  }
  const selected = [];
  for (const [k, row] of savedRows) {
    for (let e = 0; e < epsList.length; e++) {
      const need = 1 - epsList[e];
      let B = 0;
      while (B < row.length && row[B] < need) B++;
      selected.push({ k, eps: epsList[e], upper: B, lower: lowerVals[e][k], upperPerK: B / k, lowerPerK: lowerVals[e][k] / k });
    }
  }
  return { a, variance: 2 / 9, thresholds, selected };
}

// ---------- exact small-state verification F == P* ----------
function exactPstarCheck(cases) {
  const out = [];
  for (const [n, K] of cases) {
    const Bmax = K * (n - 1);
    const memo = new Map();
    function dp(state, B) {
      if (B < 0) return 0;
      const st = state.filter((x) => x >= 2).sort((a, b) => a - b);
      if (st.length === 0) return 1;
      const key = st.join(",") + "|" + B;
      if (memo.has(key)) return memo.get(key);
      let best = 1;
      for (const m of st) best /= m;
      if (B > 0) {
        const seen = new Set();
        for (let i = 0; i < st.length; i++) {
          const m = st[i];
          if (seen.has(m)) continue;
          seen.add(m);
          const rest = st.slice(0, i).concat(st.slice(i + 1));
          const hitVal = dp(rest, B - 1);
          const nxt = m - 1 >= 2 ? rest.concat([m - 1]) : rest;
          const missVal = dp(nxt, B - 1);
          const val = (1 / m) * hitVal + ((m - 1) / m) * missVal;
          if (val > best) best = val;
        }
      }
      memo.set(key, best);
      return best;
    }
    // F row for K blocks
    let prev = new Float64Array(Bmax + 1);
    prev.fill(1);
    for (let k = 1; k <= K; k++) {
      const cur = new Float64Array(Bmax + 1);
      for (let B = 0; B <= Bmax; B++) {
        let best = 0;
        const maxb = Math.min(B, n - 1);
        for (let b = 0; b <= maxb; b++) {
          let s = 0;
          for (let r = 1; r <= b; r++) s += B - r >= 0 ? prev[B - r] : 0;
          s += B - b >= 0 ? prev[B - b] : 0;
          best = Math.max(best, s / n);
        }
        cur[B] = best;
      }
      prev = cur;
    }
    let maxDiff = 0;
    for (let B = 0; B <= Bmax; B++) {
      const p = dp(Array(K).fill(n), B);
      maxDiff = Math.max(maxDiff, Math.abs(p - prev[B]));
    }
    out.push({ n, K, maxDiff });
  }
  return out;
}

const exactCases = [[2, 3], [3, 5], [4, 5], [5, 4], [6, 3]];

if (process.argv.includes("--check-small")) {
  console.log(JSON.stringify(exactPstarCheck(exactCases), null, 2));
} else {
  const epsList = [0.1, 0.05, 0.01];
  const deltaList = [0.5, 0.25];
  const params = [4, 8, 16].map(searchParams);
  const search = [];
  const searchSelected = [];
  for (const [n, Kmax, saveKs] of [
    [4, 600, [10, 50, 200]],
    [8, 1000, [20, 100, 400]],
    [16, 2100, [50, 200, 800]],
  ]) {
    const res = scanSearch(Kmax, n, epsList, deltaList, new Set(saveKs));
    search.push({ params: res.params, Kmax, thresholds: res.thresholds });
    searchSelected.push(...res.selected.filter((x) => x.eps === 0.1 || x.eps === 0.01));
  }
  const maj = scanMaj3(600, epsList, deltaList, new Set([10, 50, 200]));
  const majSelected = maj.selected.filter((x) => x.eps === 0.1 || x.eps === 0.01);
  const exactCheck = exactPstarCheck(exactCases);
  const result = {
    generatedAt: new Date().toISOString(),
    definitions: {
      Search_n: "Input is a nonempty subset S of [n], output an element of S, query asks membership of i in S.",
      Majority_3: "Input is x in {0,1}^3, output Maj(x).",
      R_eps: "Worst-case query budget of a public-coin randomized algorithm that outputs a valid answer vector with probability at least 1-eps on every input.",
      a: "Zero-error worst-case expected query complexity of one instance.",
    },
    searchParams: params,
    searchThresholds: search,
    searchSelected,
    maj3: { a: 8 / 3, variance: 2 / 9, thresholds: maj.thresholds, selected: majSelected },
    exactCheck,
  };
  writeFileSync(new URL("./results.json", import.meta.url), JSON.stringify(result, null, 2));
  console.log("PARAMS", params);
  console.log("EXACT_CHECK", exactCheck);
  for (const s of search) console.log("SEARCH", s.params.n, s.thresholds);
  console.log("SEARCH_SELECTED");
  for (const row of searchSelected) console.log(row);
  console.log("MAJ3_THRESHOLDS", maj.thresholds);
  console.log("MAJ3_SELECTED");
  for (const row of majSelected) console.log(row);
}