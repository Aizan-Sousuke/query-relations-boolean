import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function buildTree(lo, hi) {
  if (lo === hi) {
    return { leaf: lo };
  }
  const mid = Math.floor((lo + hi) / 2);
  return { left: buildTree(lo, mid), right: buildTree(mid + 1, hi) };
}

function collectPaths(node, prefix, paths) {
  if (node.leaf !== undefined) {
    paths[node.leaf] = prefix;
    return;
  }
  collectPaths(node.left, `${prefix}0`, paths);
  collectPaths(node.right, `${prefix}1`, paths);
}

function internalNodes(node, output) {
  if (node.leaf !== undefined) {
    return;
  }
  output.push(node);
  internalNodes(node.left, output);
  internalNodes(node.right, output);
}

const NULL = null;

function cellKey(row, column) {
  return `${row},${column}`;
}

function buildPositive(n, m) {
  const tree = buildTree(1, m);
  const paths = [];
  collectPaths(tree, "", paths);
  const marked = m;
  const special = [0, marked];
  const specialCell = [1, NULL, NULL, NULL];

  const cells = new Map();
  const setCell = (row, column, cell) => cells.set(cellKey(row, column), cell);
  const getCell = (row, column) => cells.get(cellKey(row, column)) ?? [1, NULL, NULL, NULL];

  const leaves = new Map();
  for (let column = 1; column < m; column += 1) {
    const row = 0;
    leaves.set(column, [row, column]);
    const good = column <= m / 2;
    setCell(row, column, [0, NULL, NULL, good ? special : NULL]);
  }

  const nodes = [];
  internalNodes(tree, nodes);
  const nodeLocation = new Map();
  nodeLocation.set(tree, special);

  const available = [];
  for (let row = 1; row < n; row += 1) {
    for (let column = 1; column < m; column += 1) {
      available.push([row, column]);
    }
  }

  let cursor = 0;
  for (const node of nodes) {
    if (node === tree) {
      continue;
    }
    if (cursor >= available.length) {
      throw new Error(`not enough cells for internal nodes: n=${n}, m=${m}`);
    }
    const location = available[cursor];
    cursor += 1;
    nodeLocation.set(node, location);
    setCell(location[0], location[1], [0, NULL, NULL, NULL]);
  }

  for (const node of nodes) {
    const location = nodeLocation.get(node);
    const childLocation = (child) => {
      if (child.leaf !== undefined) {
        return child.leaf === marked ? NULL : leaves.get(child.leaf);
      }
      return nodeLocation.get(child);
    };
    const left = childLocation(node.left);
    const right = childLocation(node.right);
    const current = getCell(location[0], location[1]);
    setCell(location[0], location[1], [current[0], left, right, current[3]]);
  }

  return { n, m, cells, paths, marked, special, specialCell };
}

function followsPath(instance, start, target, pathBits) {
  const { cells } = instance;
  let current = start;
  for (const bit of pathBits) {
    const cell = cells.get(cellKey(current[0], current[1])) ?? [1, NULL, NULL, NULL];
    const next = bit === "0" ? cell[1] : cell[2];
    if (next === NULL) {
      return false;
    }
    current = next;
  }
  return current[0] === target[0] && current[1] === target[1];
}

function getCell(instance, row, column) {
  return instance.cells.get(cellKey(row, column)) ?? [1, NULL, NULL, NULL];
}

function sameCell(left, right) {
  return left !== NULL && right !== NULL
    && left[0] === right[0] && left[1] === right[1];
}

function isDefaultCell(cell) {
  return cell[0] === 1 && cell[1] === NULL && cell[2] === NULL && cell[3] === NULL;
}

function evaluatePointerFunctionDetailed(instance) {
  const { n, m, paths, specialCell } = instance;

  const markedColumns = [];
  for (let column = 1; column <= m; column += 1) {
    let allOne = true;
    for (let row = 0; row < n; row += 1) {
      if (getCell(instance, row, column)[0] !== 1) {
        allOne = false;
        break;
      }
    }
    if (allOne) markedColumns.push(column);
  }
  if (markedColumns.length !== 1) {
    return { positive: false, goodColumns: [] };
  }

  const marked = markedColumns[0];
  const specials = [];
  for (let row = 0; row < n; row += 1) {
    const cell = getCell(instance, row, marked);
    if (cell.some((value, index) => value !== specialCell[index])) {
      specials.push([row, marked]);
    }
  }
  if (specials.length !== 1) {
    return { positive: false, goodColumns: [] };
  }

  const special = specials[0];
  const goodColumns = [];
  const leaves = new Map();
  for (let column = 1; column <= m; column += 1) {
    if (column === marked) continue;
    let leaf = null;
    for (let row = 0; row < n; row += 1) {
      if (!followsPath(instance, special, [row, column], paths[column])) continue;
      if (getCell(instance, row, column)[0] === 0) {
        leaf = [row, column];
        break;
      }
    }
    if (leaf === null) {
      return { positive: false, goodColumns: [] };
    }
    leaves.set(column, leaf);
    const cell = getCell(instance, leaf[0], leaf[1]);
    if (sameCell(cell[3], special)) goodColumns.push(column);
  }
  if (goodColumns.length !== m / 2) {
    return { positive: false, goodColumns: [] };
  }
  return { positive: true, goodColumns, marked, special, leaves };
}

function evaluatePointerFunction(instance) {
  return evaluatePointerFunctionDetailed(instance).positive;
}

function probeInstance(instance) {
  const cache = new Map();
  let queries = 0;
  return {
    get(row, column) {
      const key = cellKey(row, column);
      if (cache.has(key)) return cache.get(key);
      queries += 1;
      const cell = getCell(instance, row, column);
      cache.set(key, cell);
      return cell;
    },
    get queryCount() {
      return queries;
    },
  };
}

function followPathWithProbe(instance, start, column, probe) {
  const { n, m, paths } = instance;
  let current = start;
  for (const bit of paths[column]) {
    if (current[0] < 0 || current[0] >= n || current[1] < 1 || current[1] > m) {
      return { ok: false };
    }
    const cell = probe.get(current[0], current[1]);
    const next = bit === '0' ? cell[1] : cell[2];
    if (next === NULL) return { ok: false };
    current = next;
  }
  if (current[0] < 0 || current[0] >= n || current[1] < 1 || current[1] > m) {
    return { ok: false };
  }
  return { ok: true, position: current, cell: probe.get(current[0], current[1]) };
}

function decideGoodColumn(instance, targetColumn) {
  const { n, m } = instance;
  const probe = probeInstance(instance);
  const candidates = new Map();
  for (let row = 0; row < n; row += 1) {
    const cell = probe.get(row, targetColumn);
    if (cell[0] === 0 && cell[3] !== NULL) {
      candidates.set(cellKey(cell[3][0], cell[3][1]), cell[3]);
    }
  }
  const candidateColumns = () => new Set([...candidates.values()].map((cell) => cell[1]));
  let columnsInPlay = candidateColumns();
  let eliminationRounds = 0;

  while (columnsInPlay.size >= 2) {
    const a = [...candidates.values()][0];
    const b = a[1];
    const k = [...columnsInPlay].find((column) => column !== b);
    const outcome = followPathWithProbe(instance, a, k, probe);
    eliminationRounds += 1;
    if (outcome.ok && outcome.position[1] === k && outcome.cell[0] === 0) {
      for (const [key, candidate] of [...candidates]) {
        if (candidate[1] === k) candidates.delete(key);
      }
      columnsInPlay.delete(k);
    } else {
      candidates.delete(cellKey(a[0], a[1]));
      if (![...candidates.values()].some((cell) => cell[1] === b)) {
        columnsInPlay.delete(b);
      }
    }
    if (candidates.size === 0) {
      return { accept: false, queries: probe.queryCount, eliminationRounds };
    }
  }

  columnsInPlay = candidateColumns();
  if (columnsInPlay.size !== 1) {
    return { accept: false, queries: probe.queryCount, eliminationRounds };
  }
  const b = [...columnsInPlay][0];
  let special = NULL;
  for (let row = 0; row < n; row += 1) {
    const cell = probe.get(row, b);
    if (cell[0] !== 1) {
      return { accept: false, queries: probe.queryCount, eliminationRounds };
    }
    if (!isDefaultCell(cell)) {
      if (special !== NULL) {
        return { accept: false, queries: probe.queryCount, eliminationRounds };
      }
      special = [row, b];
    }
  }
  if (special === NULL) {
    return { accept: false, queries: probe.queryCount, eliminationRounds };
  }

  const leaves = new Map();
  let goodCount = 0;
  for (let column = 1; column <= m; column += 1) {
    if (column === b) continue;
    const outcome = followPathWithProbe(instance, special, column, probe);
    if (!outcome.ok || outcome.position[1] !== column || outcome.cell[0] !== 0) {
      return { accept: false, queries: probe.queryCount, eliminationRounds };
    }
    leaves.set(column, outcome);
    if (sameCell(outcome.cell[3], special)) goodCount += 1;
  }
  if (goodCount !== m / 2 || targetColumn === b) {
    return { accept: false, queries: probe.queryCount, eliminationRounds };
  }
  const targetLeaf = leaves.get(targetColumn);
  const accept = targetLeaf !== undefined && sameCell(targetLeaf.cell[3], special);
  return { accept, queries: probe.queryCount, eliminationRounds };
}

function addGarbageCandidates(instance, targetColumn) {
  const cells = new Map(instance.cells);
  const { n, m } = instance;
  let added = 0;
  for (let row = 1; row < n && added < 3; row += 1) {
    const key = cellKey(row, targetColumn);
    if (cells.has(key)) continue;
    const pointerColumn = ((targetColumn + added) % m) + 1;
    cells.set(key, [0, NULL, NULL, [0, pointerColumn]]);
    added += 1;
  }
  return { ...instance, cells };
}

function cloneAndMutate(instance, rng) {
  const cells = new Map(instance.cells);
  const { n, m } = instance;
  const row = Math.floor(rng() * n);
  const column = 1 + Math.floor(rng() * m);
  const key = cellKey(row, column);
  const cell = [...(cells.get(key) ?? [1, NULL, NULL, NULL])];
  const operation = Math.floor(rng() * 4);
  const randomTarget = () => [Math.floor(rng() * n), 1 + Math.floor(rng() * m)];
  if (operation === 0) cell[0] = 1 - cell[0];
  else if (operation === 1) cell[1] = rng() < 0.5 ? NULL : randomTarget();
  else if (operation === 2) cell[2] = rng() < 0.5 ? NULL : randomTarget();
  else cell[3] = rng() < 0.5 ? NULL : randomTarget();
  cells.set(key, cell);
  return { ...instance, cells };
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildHardNegative(n, m) {
  const cells = new Map();
  const paths = [];
  collectPaths(buildTree(1, m), '', paths);
  for (let column = 1; column <= m; column += 1) {
    const zeroRow = column % n;
    for (let row = 0; row < n; row += 1) {
      cells.set(cellKey(row, column), [row === zeroRow ? 0 : 1, NULL, NULL, NULL]);
    }
  }
  return { n, m, cells, paths, specialCell: [1, NULL, NULL, NULL] };
}

let checks = 0;
const positiveExamples = [];
const negativeExamples = [];
for (const [n, m] of [[4, 2], [4, 4], [4, 6], [5, 8]]) {
  const instance = buildPositive(n, m);
  if (!evaluatePointerFunction(instance)) {
    throw new Error(`positive example rejected: n=${n}, m=${m}`);
  }
  checks += 1;
  positiveExamples.push({ n, m });
}

for (const [n, m] of [[4, 2], [4, 4], [4, 6], [5, 8]]) {
  const instance = buildHardNegative(n, m);
  if (evaluatePointerFunction(instance)) {
    throw new Error(`hard negative accepted: n=${n}, m=${m}`);
  }
  checks += 1;
  negativeExamples.push({ n, m });
}

let goodDecisionChecks = 0;
let randomMutationChecks = 0;
let maxObservedGoodQueries = 0;
let garbageRoundsExercised = 0;
const rng = mulberry32(0x5eed1234);

function assertGoodMatchesExact(instance) {
  const exact = evaluatePointerFunctionDetailed(instance);
  const good = new Set(exact.goodColumns);
  const maxDepth = Math.max(...instance.paths.slice(1).map((bits) => bits.length));
  const queryBound = 2 * instance.n + (instance.n + instance.m) * maxDepth;
  for (let column = 1; column <= instance.m; column += 1) {
    const decision = decideGoodColumn(instance, column);
    const expected = exact.positive && good.has(column);
    if (decision.accept !== expected) {
      throw new Error(`Good(${column}) mismatch on ${instance.n}x${instance.m}: got ${decision.accept}, expected ${expected}`);
    }
    if (decision.queries > queryBound) {
      throw new Error(`Good(${column}) exceeded query bound: ${decision.queries} > ${queryBound}`);
    }
    maxObservedGoodQueries = Math.max(maxObservedGoodQueries, decision.queries);
    goodDecisionChecks += 1;
  }
}

for (const [n, m] of [[4, 2], [4, 4], [4, 6], [5, 8]]) {
  const positive = buildPositive(n, m);
  assertGoodMatchesExact(positive);
  const firstGood = 1;
  const garbage = addGarbageCandidates(positive, firstGood);
  if (!evaluatePointerFunction(garbage)) {
    throw new Error(`garbage candidate construction changed positivity: n=${n}, m=${m}`);
  }
  const garbageDecision = decideGoodColumn(garbage, firstGood);
  if (!garbageDecision.accept || garbageDecision.eliminationRounds === 0) {
    throw new Error(`Good did not exercise candidate elimination on positive: n=${n}, m=${m}`);
  }
  garbageRoundsExercised += garbageDecision.eliminationRounds;
  assertGoodMatchesExact(garbage);

  const negative = buildHardNegative(n, m);
  assertGoodMatchesExact(negative);

  for (let round = 0; round < 24; round += 1) {
    assertGoodMatchesExact(cloneAndMutate(positive, rng));
    randomMutationChecks += 1;
    assertGoodMatchesExact(cloneAndMutate(negative, rng));
    randomMutationChecks += 1;
  }
}

let analyticalChecks = 0;
for (let n = 8; n <= 128; n += 2) {
  const t0 = Math.floor((n * n) / 16);
  if (t0 > n * (n - 1) - 2 * n) {
    throw new Error(`t0 exceeds stopping threshold at n=${n}`);
  }
  if (0.5 * t0 + 1e-12 < (n * n) / 64) {
    throw new Error(`Markov endpoint below n^2/64 at n=${n}`);
  }
  analyticalChecks += 2;
  for (let k = 0; k <= n / 2 - 1; k += 1) {
    const hitProbability = 1 / (n - k);
    if (!(hitProbability < 2 / n)) {
      throw new Error(`potential hit probability bound failed at n=${n}, k=${k}`);
    }
    const conditionalIncrementUpper = hitProbability + (1 - hitProbability) * (2 / n);
    if (conditionalIncrementUpper > 4 / n + 1e-15) {
      throw new Error(`potential increment bound failed at n=${n}, k=${k}`);
    }
    analyticalChecks += 2;
  }
}

let batchChecks = 0;
const batchRows = [];
for (let n = 8; n <= 64; n += 8) {
  for (const epsilon of [0.1, 0.01]) {
    const k = n;
    const t = Math.ceil(Math.log((4 * k) / epsilon) / Math.log(4));
    const blockError = Math.pow(1 / 4, t);
    if (blockError > epsilon / (4 * k) + 1e-15) {
      throw new Error(`batch block error bound failed at n=${n}, eps=${epsilon}`);
    }
    const unionError = k * blockError;
    if (unionError > epsilon + 1e-15) {
      throw new Error(`batch union bound failed at n=${n}, eps=${epsilon}`);
    }
    const ell = Math.ceil(Math.log2(n * n + 1));
    const cellBits = 1 + 3 * ell;
    batchRows.push({ n, k, epsilon, t, blockError, unionError, ell, cellBits, inputBits: n * n * cellBits });
    batchChecks += 2;
  }
}

const output = {
  checks,
  positiveExamples,
  negativeExamples,
  goodAlgorithm: {
    decisionChecks: goodDecisionChecks,
    randomMutatedInputs: randomMutationChecks,
    garbageRoundsExercised,
    maxObservedGoodQueries,
  },
  analyticalChecks,
  batchChecks,
  batchRows,
};
fs.writeFileSync(
  path.join(here, "total_boolean_results.json"),
  `${JSON.stringify(output, null, 2)}\n`,
  "utf8",
);
console.log(JSON.stringify(output, null, 2));
