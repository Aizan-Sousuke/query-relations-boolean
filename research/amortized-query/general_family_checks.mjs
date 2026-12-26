import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let checks = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
  checks += 1;
}

const cEpsilon = (epsilon) => -Math.log(1 - epsilon);
const tN = (n) => -Math.log(1 - 1 / n);
const mCount = (n, epsilon) => Math.floor(cEpsilon(epsilon) / tN(n));
const excludeHard = (n, k, epsilon) => Math.max(0, k - mCount(n, epsilon));

const epsilons = [0.05, 0.1, 0.25, 0.5, 0.8];
const phaseNs = [512, 2048, 8192];
let phaseCases = 0;
let maxPhaseScaledError = 0;
const phaseSamples = [];

for (const epsilon of epsilons) {
  const c = cEpsilon(epsilon);
  const lambdas = [0.5 * c, c, 1.5 * c, 3 * c, 8 * c];
  for (const lambda of lambdas) {
    const limit = Math.max(0, 1 - c / lambda);
    for (const n of phaseNs) {
      const k = Math.floor(lambda * n);
      const ratio = excludeHard(n, k, epsilon) / k;
      const scaledError = Math.abs(ratio - limit) * lambda * n;
      if (scaledError > maxPhaseScaledError) maxPhaseScaledError = scaledError;
      assert(
        Math.abs(ratio - limit) <= 10 / (lambda * n),
        `phase formula error: eps=${epsilon}, lambda=${lambda}, n=${n}, ratio=${ratio}, limit=${limit}`,
      );
      phaseCases += 1;
    }
    if (epsilon === 0.25 && phaseNs.includes(8192)) {
      const n = 8192;
      const k = Math.floor(lambda * n);
      phaseSamples.push({
        epsilon,
        lambda,
        k,
        ratio: excludeHard(n, k, epsilon) / k,
        limit,
      });
    }
  }
}

let thresholdCases = 0;
let maxThresholdRatio = 0;
const thresholdSamples = [];

for (const epsilon of epsilons) {
  for (const n of [256, 1024, 4096, 16384]) {
    const m = mCount(n, epsilon);
    const k = m + 1;
    const exact = excludeHard(n, k, epsilon);
    assert(exact === 1, `threshold batch must need exactly one query: eps=${epsilon}, n=${n}`);

    const delta = 1 - Math.pow(1 - epsilon, 1 / k);
    assert(delta < 1 / n, `single-copy delta must be below 1/n: eps=${epsilon}, n=${n}`);
    const singleHard = 1;
    const ratio = singleHard / (singleHard * k);
    if (ratio > maxThresholdRatio) maxThresholdRatio = ratio;
    assert(ratio <= 4 / (cEpsilon(epsilon) * n), `threshold ratio bound: eps=${epsilon}, n=${n}`);
    thresholdCases += 1;

    if (n === 16384 && [0.05, 0.25, 0.8].includes(epsilon)) {
      thresholdSamples.push({ epsilon, n, m, k, delta, oneOverN: 1 / n, ratio });
    }
  }
}

let allocationCases = 0;
for (const epsilon of epsilons) {
  const c = cEpsilon(epsilon);
  for (const n of [32, 256, 2048, 16384]) {
    const m = mCount(n, epsilon);
    const threshold = c / tN(n);
    const ks = [
      1,
      Math.max(1, Math.floor(threshold) + 1),
      Math.max(1, Math.floor(2 * threshold)),
      n,
    ];
    for (const k of ks) {
      const exact = excludeHard(n, k, epsilon);
      const freeBlocks = Math.min(k, m);
      const allocationUpper = k - freeBlocks;
      assert(allocationUpper === exact, `allocation bound must be tight on Exclude: n=${n}, k=${k}`);
      assert(
        Math.pow(1 - 1 / n, freeBlocks) >= 1 - epsilon - 1e-12,
        `allocation success probability check: n=${n}, k=${k}`,
      );
      allocationCases += 1;
    }
  }
}

const summary = {
  status: 'ok',
  checks,
  phaseCases,
  thresholdCases,
  allocationCases,
  maxPhaseScaledError,
  maxThresholdRatio,
  phaseSamples,
  thresholdSamples,
  notes: [
    'Exclude_n: R_epsilon(f_n^k)/(k a(f_n)) -> max(0, 1-c_epsilon/lambda) for k=floor(lambda*n)',
    'At k=floor(c_epsilon/t_n)+1, R_epsilon(f_n^k)=1 while k R_{delta_k}(f_n) grows linearly',
    'Error-budget allocation upper bound equals the exact Exclude_n value on all checked cases',
  ],
};

writeFileSync(
  join(here, 'general_family_results.json'),
  `${JSON.stringify(summary, null, 2)}\n`,
  'utf8',
);
console.log(JSON.stringify(summary, null, 2));