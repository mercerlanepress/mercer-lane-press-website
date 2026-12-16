import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=readFileSync('src/pages/tools/5g-disconnection-evidence-builder.astro','utf8').split('<script is:inline>')[1].split('</script>')[0];
new vm.Script(src);
const {validate,totals,cell,endedAt}=vm.runInNewContext(src.split('  const el=id')[0]+'return {validate,totals,cell,endedAt};})();');
const a={at:'2026-01-01T23:55',minutes:10,devices:null,wifi:'Offline',wired:'Not tested',gateway:'Not observed',recovery:'Unknown'};
const b={...a,at:'2026-01-02T00:05',minutes:25,wired:'Online',recovery:'Without a restart'};
const c={...a,at:'2026-01-02T01:00',minutes:3,wired:'Offline',devices:3};
const log={version:1,provider:'',model:'',items:[c,b,a]};
const check=d=>validate(d,Date.parse('2026-02-01T00:00Z')/60000);
check(log);
assert.equal(log.items[0],a);
assert.deepEqual({...totals(log.items)},{minutes:38,days:2,paired:2,both:1,wireless:1,automatic:1});
assert.equal(totals([a]).paired,0);
assert.throws(()=>check({...log,items:[a,{...b,at:'2026-01-02T00:04'}]}),/overlap/);
assert.throws(()=>check({...log,items:[a,a]}),/overlap/);
for(const patch of [{minutes:0},{minutes:1.5},{devices:-1},{at:'2026-02-30T01:00'},{at:'2026-02-01T00:00'},{wifi:'Maybe'},{gateway:null}])
  assert.throws(()=>check({...log,items:[{...a,...patch}]}));
for(const patch of [{items:null},{version:2},{provider:'x'.repeat(61)},{items:Array(201).fill(a)}])
  assert.throws(()=>check({...log,...patch}));
assert.equal(cell('=1+1'),'"\'=1+1"');
assert.equal(cell('A "B"'),'"A ""B"""');
const reopened=JSON.parse(JSON.stringify(log));
check(reopened);
assert.deepEqual(reopened,log);
console.log('Passed chronology, overlap, totals, missing tests, input bounds, file validation, CSV and round trip.');
assert.deepEqual([...endedAt('2026-01-02T00:05',12)],['2026-01-01','23:53']);
