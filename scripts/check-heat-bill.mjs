import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const page = readFileSync('src/pages/tools/heat-pump-bill-increase-analyser.astro','utf8');
const script = page.split('<script is:inline>')[1].split('</script>')[0];
const growth = readFileSync('public/growth-measurement.js','utf8');
const inputs=[30,400,24,30,600,28].map(n=>({defaultValue:String(n),valueAsNumber:n,set value(v){this.valueAsNumber=Number(v)}}));
const elements={}, handlers={}, hits=[];
let consent='denied', file;
function element(id) {
  return {id,style:{},querySelectorAll:()=>inputs,append(){},click(){},replaceChildren(...nodes){this.nodes=nodes},
    addEventListener(name,fn){handlers[id+name]=fn}};
}
const document={...element('doc'),createElement:()=>element(''),referrer:'',
  getElementById:id=>elements[id]??=element(id),dispatchEvent:e=>handlers['doc'+e.type]?.(e)};
const context=vm.createContext({document,Event,Blob,queueMicrotask,URLSearchParams,
  window:{addEventListener(){},gtag:(...args)=>hits.push(args)},localStorage:{getItem:()=>consent},
  URL:{createObjectURL(blob){file=blob;return 'blob:test'}},setTimeout(){},
  location:{pathname:'/tools/heat-pump-bill-increase-analyser/',search:''},matchMedia:()=>({matches:false})});
vm.runInContext(script,context);
vm.runInContext(growth,context);
function compare(values,expected){
  inputs.forEach((input,i)=>input.valueAsNumber=values[i]);
  handlers.compareinput();
  assert.equal(elements.result.hidden,true);
  handlers.comparesubmit({preventDefault(){}});
  assert.equal(elements.result.hidden,false);
  assert.deepEqual(Array.from(elements.bars.nodes,n=>n.textContent.split('  ')[1]),expected);
}
compare([30,400,24,30,600,28],['£0.00','+£48.00','+£24.00']);
compare([30,300,24,25,250,24],['−£12.00','£0.00','£0.00']);
assert.equal(hits.length,0);
consent='granted';
compare([30,0,25,30,111,20],['£0.00','+£27.75','−£5.55']);
assert.match(elements.totals.textContent,/No percentage/);
assert.equal(hits[0][1],'heat_bill_compared');
assert.doesNotMatch(JSON.stringify(hits),/111/);
compare([10,100,20,20,100,20],['+£20.00','−£20.00','£0.00']);
assert.match(elements.status.textContent,/No cost change/);
compare([3,1,10,4,2,12],['+£0.03','+£0.07','+£0.04']);
elements.export.onclick();
assert.match(await file.text(),/Net change,0.14/);
inputs[3].valueAsNumber=0;
handlers.comparereset({preventDefault(){}});
assert.equal(inputs[3].valueAsNumber,30);
assert.equal(elements.daily.textContent,'Daily electricity: 13.33 → 20.00 kWh');
console.log('Comparison, rounding, CSV and consent checks passed');
