// No dependencies. Run with node check.mjs.
import assert from 'node:assert/strict';
let cases = 0, states = 0;
for (const N of [27,28,29,32,40,64,100]) {
  const n = BigInt(N), h = n - 1n;
  assert(8n*n**3n <= 9n*h**3n);
  const memo = new Map();
  // Return the number of correct inputs out of 6^i 3^j 2^r n^l equiprobable completions.
  function win(i,j,r,l,b) {
    const key = [i,j,r,l,b].join();
    if (memo.has(key)) return memo.get(key);
    let v = 3n**BigInt(i)*2n**BigInt(j)*h ** BigInt(l);
    function take(x) { if (x > v) v = x; }
    if (b > 0) {
      if (i) take(2n*win(i-1,j+1,r,l,b-1));
      if (j) take(win(i,j-1,r,l,b-1)+win(i,j-1,r+1,l,b-1));
      if (r) take(2n*win(i,j,r-1,l,b-1));
      if (l) take(n*win(i,j,r,l-1,b-1));
    }
    memo.set(key,v);
    return v;
  }
  for (let k=1;k<=12;k++) {
    const K=BigInt(k);
    for (let B=0;B<=4*k;B++) {
      // Multiply Eq. (positive) by 4 * 6^k n^k h^(3k).
      const scale=h**(3n*K);
      let bound=0n, weight=1n;
      for (let misses=0;misses<=k;misses++) {
        const extra=B-2*k-misses;
        bound+=weight*(extra<0 ? 3n*scale :
          4n*n**BigInt(extra)*h**BigInt(3*k-extra));
        weight=weight*2n*BigInt(k-misses)/BigInt(misses+1);
      }
      const actual=win(k,0,0,k,B);
      assert(4n*scale*actual <= (2n*h)**K*bound, JSON.stringify({N,k,B}));
      if (B===0) assert.equal(actual,(3n*h)**K);
      if (B===4*k) assert.equal(actual,(6n*n)**K);
      cases++;
    }
  }
  states+=memo.size;
}
console.log(JSON.stringify({cases,states,status:'ok'}));
