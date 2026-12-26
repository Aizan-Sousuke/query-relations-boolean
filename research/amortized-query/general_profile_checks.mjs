import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ln2 = Math.log(2);
let checks = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
  checks += 1;
}

function excludeProfile(n, t) {
  const tN = -Math.log(1 - 1 / n);
  return Math.min(t, tN);
}

function excludeLower(n, k, epsilon) {
  const tN = -Math.log(1 - 1 / n);
  const c = -Math.log(1 - epsilon);
  return Math.max(0, k - c / tN);
}

function excludeExact(n, k, epsilon) {
  const tN = -Math.log(1 - 1 / n);
  const c = -Math.log(1 - epsilon);
  return Math.max(0, k - Math.floor(c / tN));
}

function excludeProfileUpper(n, k, epsilon) {
  const tN = -Math.log(1 - 1 / n);
  const cHalf = -Math.log(1 - epsilon / 2);
  if (k * tN <= cHalf) return 0;
  const tStar = cHalf / k;
  return Math.ceil(-Math.log(epsilon / 2) / tStar);
}

function searchValue(n, t) {
  if (t >= ln2) return 1 / n;
  const q = Math.exp(-t);
  let geom = 0;
  if (n > 2) {
    geom = q * (-Math.expm1(-t * (n - 2))) / (-Math.expm1(-t));
  }
  const tail = 2 * Math.exp(-t * (n - 1));
  return (geom + tail) / n;
}

function searchProfile(n, t) {
  if (t >= ln2) return Math.log(n);
  return -Math.log(searchValue(n, t));
}

function searchProfileUpper(n, k, epsilon) {
  const cHalf = -Math.log(1 - epsilon / 2);
  const target = cHalf / k;
  if (target >= Math.log(n)) return 0;
  let lo = 0;
  let hi = ln2;
  for (let i = 0; i < 70; i += 1) {
    const mid = (lo + hi) / 2;
    if (searchProfile(n, mid) < target) lo = mid;
    else hi = mid;
  }
  const tStar = (lo + hi) / 2;
  return Math.ceil(-Math.log(epsilon / 2) / tStar);
}

const epsilons = [0.05, 0.1, 0.25, 0.5];
const ns = [4, 8, 16, 32, 64, 128];
let excludeCases = 0;
let tauChecks = 0;

for (const n of ns) {
  const tN = -Math.log(1 - 1 / n);
  for (const epsilon of epsilons) {
    const c = -Math.log(1 - epsilon);
    const threshold = c / tN;
    const ks = new Set([
      1,
      Math.max(1, Math.floor(0.25 * threshold)),
      Math.max(1, Math.floor(0.75 * threshold)),
      Math.max(1, Math.floor(threshold)),
      Math.max(1, Math.floor(1.25 * threshold)),
      Math.max(1, Math.floor(2 * threshold)),
      Math.max(1, n),
    ]);
    for (const k of ks) {
      const exact = excludeExact(n, k, epsilon);
      const lower = excludeLower(n, k, epsilon);
      const upper = excludeProfileUpper(n, k, epsilon);
      assert(lower <= exact + 1e-9, `Exclude lower exceeds exact: n=${n}, k=${k}, eps=${epsilon}`);
      assert(exact <= upper + 1e-9, `Exclude exact exceeds profile upper: n=${n}, k=${k}, eps=${epsilon}`);

      let sampledMax = 0;
      for (let j = 0; j < 181; j += 1) {
        const ratio = Math.pow(10, -1 + (j / 180) * 3);
        const t = tN * ratio;
        const value = (k * excludeProfile(n, t) - c) / t;
        if (value > sampledMax) sampledMax = value;
      }
      assert(Math.abs(sampledMax - lower) < 1e-5, `Exclude profile maximum mismatch: n=${n}, k=${k}`);
      excludeCases += 1;
    }
  }
}

for (const eta of [0.2, 0.5, 0.8]) {
  for (const n of ns) {
    const tN = -Math.log(1 - 1 / n);
    const tau = tN / (1 - eta);
    const ratio = excludeProfile(n, tau) / tau;
    assert(Math.abs(ratio - (1 - eta)) < 1e-10, `tau formula failed: n=${n}, eta=${eta}`);
    const slightlyBeyond = tau * (1 + 1e-3);
    const ratioBeyond = excludeProfile(n, slightlyBeyond) / slightlyBeyond;
    assert(ratioBeyond < 1 - eta, `tau is not the boundary: n=${n}, eta=${eta}`);
    tauChecks += 1;
  }
}

const searchNs = [2, 4, 8, 16, 32];
const searchKs = [1, 10, 100, 1000];
const searchEps = [0.1, 0.25];
let searchCases = 0;

for (const n of searchNs) {
  const a = ((n - 1) * (n + 2)) / (2 * n);
  const d = n - 1;
  for (const k of searchKs) {
    for (const epsilon of searchEps) {
      const c = -Math.log(1 - epsilon);
      let sampledLower = 0;
      const sampleCount = 500;
      for (let j = 1; j <= sampleCount; j += 1) {
        const t = (ln2 * j) / sampleCount;
        const value = (k * searchProfile(n, t) - c) / t;
        if (value > sampledLower) sampledLower = value;
      }
      const saturation = (k * Math.log(n) - c) / ln2;
      if (saturation > sampledLower) sampledLower = saturation;
      if (sampledLower < 0) sampledLower = 0;

      const chebyshev = Math.ceil(k * a + (d / 2) * Math.sqrt(k / epsilon));
      const profileUpper = searchProfileUpper(n, k, epsilon);
      assert(
        sampledLower <= chebyshev + 1e-6,
        `Search profile lower exceeds Chebyshev: n=${n}, k=${k}, eps=${epsilon}`,
      );
      assert(
        sampledLower <= profileUpper + 1e-6,
        `Search profile lower exceeds profile upper: n=${n}, k=${k}, eps=${epsilon}`,
      );
      searchCases += 1;
    }
  }
}

const amplificationCases = [];
for (const epsilon of [0.05, 0.1, 0.25, 0.45]) {
  for (let k = 2; k <= 8; k += 1) {
    const delta = 1 - Math.pow(1 - epsilon, 1 / k);
    assert((1 - delta) ** k - (1 - epsilon) < 1e-12, `delta_k power mismatch: eps=${epsilon}, k=${k}`);
    assert(delta > 0 && delta < epsilon, `delta_k must be in (0, epsilon): eps=${epsilon}, k=${k}`);
    amplificationCases.push({ epsilon, k, delta });
  }
}
const deltaTwoQuarter = 1 - Math.sqrt(3 / 4);
assert(deltaTwoQuarter > 1 / 16, 'two rounds of 1/4 error must fit within delta_2(1/4)');
assert(1 / 16 <= deltaTwoQuarter, 'OR of two 1/4-error one-sided runs fits batch delta_2');

const summary = {
  status: 'ok',
  checks,
  excludeCases,
  tauChecks,
  searchCases,
  amplificationCases: amplificationCases.length,
  deltaTwoAtQuarter: deltaTwoQuarter,
  notes: [
    'Exclude_n: exact R is squeezed by profile lower and inverse-profile upper',
    'Exclude_n: tau(eta)=t_n/(1-eta) verified at the boundary',
    'Search_n: profile lower does not exceed Chebyshev or inverse-profile upper',
    'Fixed-k amplification: delta_k=1-(1-epsilon)^(1/k) verified',
  ],
};

writeFileSync(join(here, 'general_profile_results.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(summary, null, 2));