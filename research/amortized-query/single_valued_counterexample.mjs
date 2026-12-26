import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function popcount(mask) {
  let count = 0;
  let rest = mask;
  while (rest !== 0) {
    rest &= rest - 1;
    count += 1;
  }
  return count;
}

function gapZeroErrorComplexity(n) {
  return Math.floor(n / 2) + 1;
}

function samplerBudget(k, epsilon) {
  return Math.ceil(Math.log2(k / epsilon));
}

let checks = 0;

for (const n of [4, 6, 8, 10, 12]) {
  const r = n / 2;
  const fullMask = (1 << n) - 1;
  const allowed = [];
  for (let mask = 0; mask <= fullMask; mask += 1) {
    const weight = popcount(mask);
    if (weight === 0 || weight >= r) {
      allowed.push(mask);
    }
  }

  const firstCertificate = (1 << (r + 1)) - 1;
  for (const mask of allowed) {
    if (mask !== 0 && (mask & firstCertificate) === 0) {
      throw new Error(`deterministic certificate failed: n=${n}, mask=${mask}`);
    }
    checks += 1;
  }

  for (let queryMask = 0; queryMask <= fullMask; queryMask += 1) {
    if (popcount(queryMask) !== r) {
      continue;
    }
    const alternative = fullMask ^ queryMask;
    if (popcount(alternative) !== r || (alternative & queryMask) !== 0) {
      throw new Error(`lower certificate failed: n=${n}, queryMask=${queryMask}`);
    }
    checks += 1;
  }

  for (const epsilon of [0.1, 0.5]) {
    for (const k of [n, n * n]) {
      const q = samplerBudget(k, epsilon);
      for (const mask of allowed) {
        const weight = popcount(mask);
        if (weight === 0) {
          continue;
        }
        const missProbability = Math.pow(1 - weight / n, q);
        if (missProbability > Math.pow(2, -q) + 1e-15) {
          throw new Error(`sampling bound failed: n=${n}, k=${k}, mask=${mask}`);
        }
        checks += 1;
      }
    }
  }
}

const rows = [];
for (const n of [16, 64, 256, 1024, 4096]) {
  const epsilon = 0.1;
  const k = n;
  const q = samplerBudget(k, epsilon);
  const a = gapZeroErrorComplexity(n);
  rows.push({
    n,
    k,
    epsilon,
    queryUpperPerBlock: q,
    zeroErrorA: a,
    batchRatioUpper: Number((q / a).toFixed(6)),
  });
}

const output = {
  gapFunction: "g_n(S)=1 iff |S|>=n/2, on |S|=0 or |S|>=n/2",
  checks,
  rows,
};

fs.writeFileSync(
  path.join(here, "single_valued_results.json"),
  `${JSON.stringify(output, null, 2)}\n`,
  "utf8",
);
console.log(JSON.stringify(output, null, 2));