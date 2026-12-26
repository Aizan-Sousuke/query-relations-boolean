import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const runs = [
  { name: 'boolean-audit', script: '../../paper/boolean_checks.mjs', args: [] },
  { name: 'logarithmic-penalty', script: '../../paper/check.mjs', args: [] },
  { name: 'finite-batch-sharpness', script: 'finite_batch_checks.mjs', args: [] },
  { name: 'growing-batches', script: 'growing_batch_checks.mjs', args: [] },
  { name: 'fixed-finite-bounds', script: 'amortized_query.mjs', args: [] },
  { name: 'fixed-finite-small-state', script: 'amortized_query.mjs', args: ['--check-small'] },
  { name: 'search-uniform-scaling', script: 'uniform_scaling.mjs', args: [] },
  { name: 'multi-output-exclude', script: 'exclude_counterexample.mjs', args: [] },
  { name: 'single-valued-gap', script: 'single_valued_counterexample.mjs', args: [] },
  { name: 'total-boolean-pointer', script: 'total_boolean_counterexample.mjs', args: [] },
  { name: 'general-profile-checks', script: 'general_profile_checks.mjs', args: [] },
  { name: 'general-family-phase', script: 'general_family_checks.mjs', args: [] },
  { name: 'positive-classes', script: 'positive_class_checks.mjs', args: [] },
];

const runSummaries = [];
let smallStateRows = null;

for (const run of runs) {
  const started = Date.now();
  const completed = spawnSync(
    process.execPath,
    [join(here, run.script), ...run.args],
    { cwd: here, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
  );
  const elapsedMs = Date.now() - started;
  if (completed.status !== 0) {
    process.stderr.write(completed.stderr || '');
    throw new Error(`verification failed: ${run.name} (exit ${completed.status})`);
  }
  if (run.name === 'fixed-finite-small-state') {
    smallStateRows = JSON.parse(completed.stdout);
  }
  runSummaries.push({
    name: run.name,
    script: run.script,
    args: run.args,
    exitCode: completed.status,
    elapsedMs,
  });
}

function readResult(name) {
  return JSON.parse(readFileSync(join(here, name), 'utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const fixedFinite = readResult('results.json');
const uniform = readResult('uniform_results.json');
const exclude = readResult('exclude_results.json');
const singleValued = readResult('single_valued_results.json');
const totalBoolean = readResult('total_boolean_results.json');
const generalProfile = readResult('general_profile_results.json');
const generalFamily = readResult('general_family_results.json');
const positiveClasses = readResult('positive_class_results.json');

assert(fixedFinite.searchParams.length === 3, 'missing fixed-finite search parameters');
assert(Math.abs(fixedFinite.maj3.a - 8 / 3) < 1e-15, 'Majority_3 zero-error value mismatch');
assert(
  fixedFinite.exactCheck.every((row) => row.maxDiff < 1e-12),
  'fixed-finite exact-state check failed',
);
assert(
  smallStateRows !== null && smallStateRows.every((row) => row.maxDiff < 1e-12),
  'small-state command-line check failed',
);
assert(uniform.verification.failures.length === 0, 'uniform Search_n check failed');
assert(uniform.verification.checks >= 180, 'uniform Search_n check count too small');
assert(exclude.checks > 0, 'Exclude_n checks did not run');
assert(singleValued.checks > 0, 'Gap_n checks did not run');
assert(totalBoolean.checks >= 8, 'pointer-function base examples failed');
assert(
  totalBoolean.goodAlgorithm.decisionChecks >= 1000,
  'Good(j) decision checks did not run',
);
assert(
  totalBoolean.goodAlgorithm.randomMutatedInputs >= 100,
  'Good(j) mutation checks did not run',
);
assert(totalBoolean.analyticalChecks > 0, 'zero-error constant checks did not run');
assert(totalBoolean.batchChecks > 0, 'batch union-bound checks did not run');
assert(generalProfile.status === 'ok', 'general profile checks failed');
assert(generalProfile.checks >= 500, 'general profile check count too small');
assert(generalProfile.excludeCases > 0, 'general profile Exclude checks did not run');
assert(generalProfile.tauChecks > 0, 'general profile tau checks did not run');
assert(generalProfile.searchCases > 0, 'general profile Search checks did not run');
assert(generalFamily.status === 'ok', 'general family phase checks failed');
assert(generalFamily.checks >= 250, 'general family check count too small');
assert(generalFamily.phaseCases > 0, 'general family phase checks did not run');
assert(generalFamily.thresholdCases > 0, 'general family threshold checks did not run');
assert(generalFamily.allocationCases > 0, 'general family allocation checks did not run');
assert(positiveClasses.status === 'ok', 'positive class checks failed');
assert(positiveClasses.failures.length === 0, 'positive class assertion failures');
assert(positiveClasses.checks >= 3500, 'positive class check count too small');
assert(positiveClasses.counts.searchCertifiedRows >= 30, 'Search_{n,m} certified rows missing');
assert(positiveClasses.counts.phaseBoundaryRows >= 10, 'phase boundary rows missing');
assert(positiveClasses.counts.productProfileChecks >= 200, 'product profile checks missing');
assert(positiveClasses.counts.productCertifiedRows >= 10, 'product certified rows missing');

const summary = {
  status: 'ok',
  runs: runSummaries,
  checks: {
    fixedFiniteSelectedRows: fixedFinite.searchSelected.length + fixedFinite.maj3.selected.length,
    fixedFiniteExactCases: fixedFinite.exactCheck.length,
    uniformSearchChecks: uniform.verification.checks,
    excludeChecks: exclude.checks,
    singleValuedChecks: singleValued.checks,
    pointerBaseExamples: totalBoolean.checks,
    pointerGoodDecisionChecks: totalBoolean.goodAlgorithm.decisionChecks,
    pointerRandomMutatedInputs: totalBoolean.goodAlgorithm.randomMutatedInputs,
    pointerGarbageRounds: totalBoolean.goodAlgorithm.garbageRoundsExercised,
    pointerMaxObservedGoodQueries: totalBoolean.goodAlgorithm.maxObservedGoodQueries,
    pointerAnalyticalChecks: totalBoolean.analyticalChecks,
    pointerBatchChecks: totalBoolean.batchChecks,
    generalProfileChecks: generalProfile.checks,
    generalProfileExcludeCases: generalProfile.excludeCases,
    generalProfileTauChecks: generalProfile.tauChecks,
    generalProfileSearchCases: generalProfile.searchCases,
    generalProfileAmplificationCases: generalProfile.amplificationCases,
    generalFamilyChecks: generalFamily.checks,
    generalFamilyPhaseCases: generalFamily.phaseCases,
    generalFamilyThresholdCases: generalFamily.thresholdCases,
    generalFamilyAllocationCases: generalFamily.allocationCases,
    positiveClassChecks: positiveClasses.checks,
    positiveClassSearchCertified: positiveClasses.counts.searchCertifiedRows,
    positiveClassPhaseBoundary: positiveClasses.counts.phaseBoundaryRows,
    positiveClassProductProfile: positiveClasses.counts.productProfileChecks,
    positiveClassProductCertified: positiveClasses.counts.productCertifiedRows,
  },
  outputs: [
    'results.json',
    'uniform_results.json',
    'exclude_results.json',
    'single_valued_results.json',
    'total_boolean_results.json',
    'general_profile_results.json',
    'general_family_results.json',
    'positive_class_results.json',
    'verification-summary.json',
  ],
};

writeFileSync(
  join(here, 'verification-summary.json'),
  `${JSON.stringify(summary, null, 2)}\n`,
  'utf8',
);
console.log(JSON.stringify(summary, null, 2));
