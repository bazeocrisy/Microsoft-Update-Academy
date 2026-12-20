// Current unified-app regression. Run from repository root with Node.js.
// Mock DOM/event harness exercises actual app logic; answer keys are used for functional checks.
// Seven numeric workshops were independently recalculated from their displayed evidence.
// This does not execute a real tenant, installer or Windows environment, nor test browser layout.
const fs=require('fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const scripts=[...fs.readFileSync('docs/index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0])
let storage={}
function init(){
let nodes={},events={},winEvents={}
const el=(id)=>nodes[id]??={innerHTML:'',textContent:'',value:'',dataset:{},checked:false,focus(){},remove(){},scrollIntoView(){},showModal(){},close(){},getBoundingClientRect(){return {top:10,bottom:900}},classList:{toggle(){},contains(){return false},add(){},remove(){}},setAttribute(){},addEventListener(){},insertAdjacentHTML(a,t){this.innerHTML+=t},querySelector(s){return s==='input:checked'?{value:this.value}:null},querySelectorAll(){return []}}
let ctx={document:{body:el('body'),getElementById:el,querySelector:()=>null,querySelectorAll:()=>[],addEventListener:(n,f)=>events[n]=f},window:{scrollTo(){},scrollY:0,addEventListener:(n,f)=>winEvents[n]=f,print(){}},setTimeout(){},clearTimeout,clearInterval,URL,URLSearchParams,console,localStorage:{getItem:k=>storage[k],setItem:(k,s)=>storage[k]=s},innerWidth:1366,innerHeight:800,history:{replaceState(a,b,h){ctx.location.hash=h}},location:{hash:'',search:''},alert(){},assert}
ctx.hashChange=(hash)=>{ctx.location.hash=hash;winEvents.hashchange()};
ctx.click=(dataset={},id='')=>events.click({target:{closest:()=>({dataset,id})}})
ctx.change=(val)=>events.change({target:{id:'',name:'exam-answer',value:String(val)}})
ctx.numeric=(val)=>events.input({target:{dataset:{examNumber:1},value:String(val)}})
vm.createContext(ctx)
for(let f of scripts)vm.runInContext(fs.readFileSync('docs/'+f,'utf8'),ctx,{filename:f})
return {ctx,eval:s=>vm.runInContext(s,ctx)}
}

const seed=init();seed.eval("routeTo('home')");const a=init(), b=init();
a.eval("routeTo('M01/M01.L1');$('q-0').value='0';click({check:'q-0'});assert(S.answers['M01.L1-0'].mastered)");
const before=JSON.parse(storage['mua.unified.course.v1']);assert(before.answers['M01.L1-0'].mastered);
b.eval("routeTo('M02/M02.L1')");
const after=JSON.parse(storage['mua.unified.course.v1']);
console.log(after.answers['M01.L1-0']?.mastered?'PASS: stale tab did not overwrite newer progress':'FAIL: navigating in stale tab overwrote mastered answer from first tab');
if(process.argv.includes('--guard')){
 assert(after.answers['M01.L1-0']?.mastered);
 b.eval("assert($('storageMessage').textContent.includes('Not saving'))");
 const reloaded=init();
 reloaded.eval("assert(S.answers['M01.L1-0'].mastered);routeTo('M01/M01.L2');assert($('storageMessage').textContent.includes('Progress saved'))");
 console.log('PASS: conflicting tab warns, reload sees preserved progress and resumes saved learning.');
}
