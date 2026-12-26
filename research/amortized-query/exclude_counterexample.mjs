import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function cEpsilon(epsilon) {
  return -Math.log1p(-epsilon);
}

function tN(n) {
  return -Math.log1p(-1 / n);
}

function mCutoff(n, epsilon) {
  return Math.floor(cEpsilon(epsilon) / tN(n));
}

function exactExcludeComplexity(n, k, epsilon) {
  return Math.max(0, k - mCutoff(n, epsilon));
}

function profileLowerBound(n, k, epsilon) {
  const raw = Math.max(0, k - cEpsilon(epsilon) / tN(n));
  return Math.max(0, Math.ceil(raw - 1e-12));
}

function almostEqual(a, b, tolerance = 1e-12) {
  return Math.abs(a - b) <= tolerance;
}

const epsilons = [0.01, 0.1, 0.25, 0.5, 0.75];
const ns = [2, 3, 5, 10, 25, 100, 1000];
const multipliers = [0.25, 0.5, 1, 2, 4, 10];
let checks = 0;

for (const epsilon of epsilons) {
  for (const n of ns) {
    const m = mCutoff(n, epsilon);
    for (const factor of multipliers) {
      const k = Math.max(1, Math.round(n * factor));
      const exact = exactExcludeComplexity(n, k, epsilon);
      const profile = profileLowerBound(n, k, epsilon);

      if (exact !== profile) {
        throw new Error(`profile mismatch: n=${n}, k=${k}, eps=${epsilon}`);
      }
      checks += 1;

      const guessed = Math.min(k, m);
      const queried = k - guessed;
      const upperSuccess = Math.pow(1 - 1 / n, guessed);

      if (queried !== exact) {
        throw new Error(`query-count mismatch: n=${n}, k=${k}, eps=${epsilon}`);
      }
      if (upperSuccess < 1 - epsilon - 1e-12) {
        throw new Error(`upper construction fails: n=${n}, k=${k}, eps=${epsilon}`);
      }
      checks += 1;

      if (exact > 0) {
        const cheaperSuccess = Math.pow(1 - 1 / n, k - (exact - 1));
        if (cheaperSuccess >= 1 - epsilon - 1e-12) {
          throw new Error(`lower threshold fails: n=${n}, k=${k}, eps=${epsilon}`);
        }
        checks += 1;
      }
    }
  }
}

const rows = [];
for (const epsilon of [0.1, 0.5]) {
  for (const n of [10, 100, 1000]) {
    for (const k of [n, n * n]) {
      const result = exactExcludeComplexity(n, k, epsilon);
      rows.push({
        epsilon,
        n,
        k,
        m: mCutoff(n, epsilon),
        R: result,
        ratio: Number((result / k).toFixed(6)),
      });
    }
  }
}

const output = {
  checks,
  limitAtKN: Object.fromEntries(
    [0.1, 0.5].map((epsilon) => [
      String(epsilon),
      Number(Math.max(0, 1 - cEpsilon(epsilon)).toFixed(6)),
    ]),
  ),
  rows,
};

fs.writeFileSync(
  path.join(here, "exclude_results.json"),
  `${JSON.stringify(output, null, 2)}\n`,
  "utf8",
);
console.log(JSON.stringify(output, null, 2));