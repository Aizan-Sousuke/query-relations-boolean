import assert from 'node:assert/strict';

// Enumerate every completed probe order up to relabeling within bit types.
let layers=0, prefixes=0;
for(let n=1;n<=14;n++) {
  const count=Array(n+1).fill(0), sums=Array(n+1).fill(0);
  for(let mask=1;mask<(1<<n);mask++){
    const s=mask.toString(2).split('1').length-1;
    if(2*s<n+1) continue;
    const J=32-Math.clz32(mask);
    count[s]++; sums[s]+=J;
    let M=0,Z=0;
    for(let r=1;r<=n;r++){
      M+=(mask>>(n-r))&1;
      if(4*M<r) Z=r;
      assert(J-(n-r)<=4*M+(M?Z:0));
      prefixes++;
    }
  }
  for(let t=1;t<=n;t++){
    const s=Math.max(t,n-t+1);
    assert.equal(sums[s]*(s+1),count[s]*s*(n+1));
    layers++;
  }
}

// Majority state: 0 untouched, 1 one reply, 2 disagreement, 3 resolved.
// Code state: 0 untouched, 1 one reply, 2 disagreement, 3 resolved.
// Entries count the two outputs up to a swap. Symmetry makes the query
// branch sizes independent of the observed orientation.
let cases=0,states=0;
for(const N of [45,50,64,100]){
  const n=BigInt(N),h=n-1n;
  assert(8n*n**5n<=9n*h**5n);
  const maj=[[3n,3n],[2n,1n],[1n,1n],[1n,0n]];
  const code=[[n,n],[h,1n],[1n,1n],[1n,0n]];
  const memo=new Map();
  function solve(arr,b){
    const key=arr.join(',')+':'+b;
    if(memo.has(key))return memo.get(key);
    let best=1n;
    for(const x of arr){
      const [a,d]=maj[x>>2], [e,f]=code[x&3];
      best*=a*e+d*f;
    }
    if(b>0)for(let i=0;i<arr.length;i++){
      if(i&&arr[i]===arr[i-1])continue;
      const x=arr[i],m=x>>2,c=x&3;
      function next(y){
        const a=arr.slice();a[i]=y;
        return solve(a.sort((p,q)=>p-q),b-1);
      }
      if(m!==3){
        const v=m===1?next(12+c)+next(8+c):2n*next(x+4);
        if(v>best)best=v;
      }
      if(c!==3){
        // Two matching replies force the true bit, leaving N-2 possible
        // corruption locations. All further code probes can be omitted.
        const v=c===1?(n-2n)*next(x+2)+next(x+1):2n*next(x+1);
        if(v>best)best=v;
      }
    }
    memo.set(key,best);return best;
  }
  for(let k=1;k<=4;k++)for(let B=0;B<=6*k;B++){
    let sum=0n,w=1n;
    const K=BigInt(k),scale=h**(3n*K);
    for(let j=0;j<=k;j++){
      const r=B-3*k-j;
      sum+=w*(r<0?3n*scale:4n*n**BigInt(r)*h**BigInt(3*k-r));
      w=w*2n*BigInt(k-j)/BigInt(j+1);
    }
    const v=solve(Array(k).fill(0),B);
    assert(4n*scale*v<=(4n*h)**K*sum);
    if(B===0)assert.equal(v,(6n*n)**K);
    if(B===6*k)assert.equal(v,(12n*n)**K);
    cases++;
  }
  states+=memo.size;
}
// For every truth table on at most three variables, maximize the Kraft
// sum over correct trees. Check the ambiguity cover on every subcube.
let tables=0, subcubes=0, kraft=0;
for(let n=1;n<=3;n++){
  const size=1<<n;
  for(let table=0;table<(1<<size);table++){
    const f=x=>(table>>x)&1;
    tables++;
    for(let x=0;x<size;x++){
      const minimal=[];
      for(let mask=1;mask<size;mask++)
        if(f(x^mask)!==f(x)&&!minimal.some(s=>(s&mask)===s))minimal.push(mask);
      for(let known=0;known<size;known++){
        let ambiguous=false;
        for(let y=0;y<size;y++)
          if(!((x^y)&known)&&f(x)!==f(y))ambiguous=true;
        assert.equal(ambiguous,minimal.some(s=>!(s&known)));
        subcubes++;
      }
      function maxMass(known,value){
        let seen=0, best=0;
        for(let y=0;y<size;y++)if((y&known)===value)seen|=1<<f(y);
        if(seen!==3)best=minimal.filter(s=>((x^s)&known)===value).length;
        for(let bit=1;bit<size;bit*=2)if(!(known&bit)){
          best=Math.max(best,(maxMass(known|bit,value)+maxMass(known|bit,value|bit))/2);
        }
        return best;
      }
      assert(maxMass(0,0)<=1);
      kraft++;
    }
  }
}
let tailChecks=0;
for(const eps of [0.001,0.1,0.5,0.99])
  for(const k of [2,7,64,1000,1e6,1e10])
    for(const beta of [0,1/k,1/Math.sqrt(k),0.5,1-1/k,1]){
      const H=Math.max(1,(1-beta)*Math.sqrt(k)), eta=eps/(2*H);
      const delta=-Math.expm1(Math.log1p(-eps)/k);
      const d=-Math.expm1(Math.log1p(eta-eps)/k);
      const w=beta+(1-beta)*(1-d/delta);
      assert(k*(w-beta)<=Math.sqrt(k)/(2*(1-eps))+1e-6);
      const L=-Math.log(eta),s=1/(1+Math.sqrt(k*w/L));
      const allowance=L+2*Math.sqrt(k*w*L);
      assert(Math.abs(k*s*s*w/(1-s)-s*allowance+L)<1e-8);
      tailChecks++;
    }
console.log(JSON.stringify({layers,prefixes,cases,states,tables,subcubes,kraft,tailChecks,status:'ok'}));
