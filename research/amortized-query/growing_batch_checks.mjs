import assert from 'node:assert/strict';

// Five bits of weight two and two independent payload bits.
const inputs = [];
for (let mask = 1; mask < 32; mask++) {
  if (mask.toString(2).split('1').length !== 3) continue;
  for (let b = 0; b < 4; b++) inputs.push(mask + 32 * b);
}
const memo = new Map();
function costSum(rows, depth) {
  if (rows.reduce((a, b) => a & b, 31) ||
      rows.every(x => (x >> 5) === (rows[0] >> 5))) return 0;
  if (!depth) return Infinity;
  const key = depth + ':' + rows.join(',');
  if (memo.has(key)) return memo.get(key);
  let best = Infinity;
  for (let bit = 1; bit <= 64; bit *= 2) {
    const yes = rows.filter(x => x & bit);
    const no = rows.filter(x => !(x & bit));
    if (!yes.length || !no.length) continue;
    best = Math.min(best, rows.length + costSum(yes, depth-1) + costSum(no, depth-1));
  }
  memo.set(key, best);
  return best;
}
assert.equal(inputs.length, 40);
assert.deepEqual([1,2,3,7].map(d => costSum(inputs,d)), [Infinity,80,76,76]);

let paths = 0, cases = 0;
for (const t of [0.00001,0.01,0.2,1,4]) {
  let expected = 0, mgf = 0;
  for (let q = 0; q <= 100; q++) {
    if (q) expected += Math.exp(-t*q);
    assert.ok(Math.abs(expected + Math.expm1(-t*q)/Math.expm1(t)) < 1e-10);
    // Sum over exact stopping times, including the atom at completion.
    if (q) mgf += Math.exp(t*(q-1)) * Math.exp(-t*(q-1)) * (-Math.expm1(-t));
    const complete = Math.exp(t*q) * Math.exp(-t*q);
    assert.ok(Math.abs(mgf + complete - (1 + q*(1-Math.exp(-t)))) < 1e-10);
    paths++;
  }
}
// Exclude_n has b(u)=max(0,1-nu) by averaging over the hidden label.
for (const n of [2,3,10,100,1000]) {
  const t = -Math.log1p(-1/n);
  if (n >= 4) {
    assert.ok(Math.min(0.5,t) < 0.5); // v=0 would wrongly force K(1/2)>=1/2
    assert.ok(n*t <= n/(n-1)); // k=n gives bounded k*tau for fixed eta
  }
  for (const k of [2,5,100,10000,1000000]) {
    for (const eps of [0.1,0.5,0.9]) {
      const c = -Math.log1p(-eps);
      const ratio = Math.max(0,k-Math.floor(c/t))/k;
      const L = Math.ceil(Math.cbrt(k));
      const upper = Math.max(0,1-n*eps/(2*k)) + Math.sqrt(4*L/(eps*k)) + 4/(eps*L) + 1/k;
      assert.ok(ratio <= upper + 1e-12);
      const geometric = Math.max(0,1-n*eps/(2*k)) + (Math.log(4/eps)+4/eps)/Math.sqrt(k) + 1/k;
      assert.ok(ratio <= geometric + 1e-12);
      for (const u of [1/k,1/Math.sqrt(k),0.75]) {
        const profile = Math.min(t,u)/u;
        assert.ok(Math.max(0,1-n*u) <= profile + 1e-12);
        assert.ok(profile-c/(k*u) <= ratio + 1e-12);
        cases++;
      }
    }
  }
}
console.log(JSON.stringify({paths,cases,depthInputs:inputs.length}));
