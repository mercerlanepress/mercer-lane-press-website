import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('src/pages/tools/housekeeping-workload-balancer.astro','utf8');
const script=source.split('<script is:inline>')[1].split('</script>')[0];
new vm.Script(script);
const analyse=vm.runInNewContext('('+script.slice(script.indexOf('function analyse'),script.indexOf('const el=id')).trim()+')');
const example=[[10,5],[5,10],[12,3],[3,12]].map(r=>[...r,420,0,1,0,0]);
const {minutes,best}=analyse(example,30,20);
assert.deepEqual([...minutes],[400,350,420,330]);
assert.deepEqual([best.i,best.j,best.shift],[2,3,30]);
const pair=[[2,0,60,0,1,0,0],[0,2,60,0,1,0,0]];
assert.equal(analyse(pair,30,20).best.shift,10);
for(const [field,val] of [[2,0],[4,2],[5,2]]) {
  const fixed=structuredClone(pair);
  fixed[0][field]=val;
  assert.equal(analyse(fixed,30,20).best,null);
}
assert.equal(analyse([[1,0,100,50,1,0,0],[0,0,20,0,1,0,0]],30,20).best,null);
let seed=124;
const rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let checks=0;
for(let test=0;test<3000;test++){
  const a=1+rand(75),b=1+rand(75);
  const rows=Array.from({length:2+rand(12)},()=>{
    const c=rand(20),s=rand(20);
    return [c,s,rand(10)?120+rand(420):0,rand(120),rand(3)+1,rand(c+1),rand(s+1)];
  });
  const {minutes:m,best:move}=analyse(rows,a,b);
  if(!move)continue;
  const {i,j,c,s}=move;
  assert.equal(rows[i][4],rows[j][4]);
  const u=rows[i][2],v=rows[j][2];
  assert.ok(u>0 && v>0);
  const updated=structuredClone(rows);
  for(const [index,d] of [[i,-1],[j,1]]){
    updated[index][0]+=c*d;
    updated[index][1]+=s*d;
    for(const k of [0,1])assert.ok(updated[index][k]>=rows[index][k+5]);
  }
  const n=analyse(updated,a,b).minutes;
  assert.equal(n[i]+n[j],m[i]+m[j]);
  assert.ok(Math.max(n[i]/u,n[j]/v)<=Math.max(m[i]/u,m[j]/v));
  assert.ok(Math.abs(n[i]/u-n[j]/v)<Math.abs(m[i]/u-m[j]/v));
  const excess=t=>Math.max(0,t[i]-u)+Math.max(0,t[j]-v);
  assert.ok(excess(n)<=excess(m));
  checks++;
}
assert.ok(checks>1500);
console.log('3000 boards tested, '+checks+' suggestions verified');
