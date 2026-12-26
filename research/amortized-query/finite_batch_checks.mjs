import assert from 'node:assert/strict';

// Maximize over all choices of next coordinate, independently of the formula.
const memo = new Map();
function best(state, b) {
  const r = state.filter(n => n > 1).sort((x,y) => x-y);
  if (!r.length || !b) return 1n;
  const key = b + ':' + r;
  if (memo.has(key)) return memo.get(key);
  let result = 0n;
  for (let i = 0; i < r.length; i++) {
    if (i && r[i] === r[i-1]) continue;
    const rest = r.filter((_,j) => j !== i);
    const value = best(rest,b-1) + best([...rest,r[i]-1],b-1);
    if (value > result) result = value;
  }
  memo.set(key,result);
  return result;
}
let checks = 0;
for (let n = 2; n <= 8; n++) {
  let counts = [1n];
  for (let k = 1; k <= 6; k++) {
    const next = Array(counts.length+n-1).fill(0n);
    counts.forEach((v,i) => {
      for (let j = 1; j <= n; j++) next[i+Math.min(j,n-1)] += v;
    });
    counts = next;
    const scale = 2n ** BigInt(counts.length);
    for (let b = 0; b <= counts.length; b++) {
      const weighted = counts.reduce((sum,v,j) =>
        sum + v * (scale >> BigInt(Math.max(0,j-b))),0n);
      assert.equal(weighted,scale*best(Array(k).fill(n),b));
      checks++;
    }
  }
}
console.log(JSON.stringify({checks, states:memo.size}));
