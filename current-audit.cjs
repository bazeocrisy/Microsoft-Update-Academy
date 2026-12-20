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
let {ctx,eval:run}=init()
run(`
const audit={lessons:0,quizzes:0,moduleExam:0,finalExam:0,workshops:0,graded:0,refs:new Set(),missingRefs:new Set(),missingLinks:[],failedPractical:[],skipLinks:0,alternates:0,poolSizes:[],errors:[]};
function ref(k){if(!refs[k])audit.missingRefs.add(k);else audit.refs.add(k)}
function hasbad(s){return /(?:>undefined<|>null<)/.test(s)}
function answers(l){return l.quiz.map(q=>q[1])}
for (let m of modules){
  audit.poolSizes.push([m.id,m.lessons.length,m.exam.length,bank(m.id).length]);
  for(let l of m.lessons){
    audit.lessons++;audit.quizzes+=l.quiz.length;
    l.refs.forEach(ref);l.blocks.filter(b=>b[0]==='doclinks').flatMap(b=>b[1]).forEach(ref)
    if(l.activity&&exercises[l.activity])exercises[l.activity].fields.forEach((f,i)=>$('activity-'+i).value=f[1][0]);
    routeTo(m.id+'/'+l.id);
    if(hasbad(main.innerHTML))audit.errors.push(l.id+' rendered undefined');
    assert(main.innerHTML.includes('id="reading"')&&main.innerHTML.includes('id="quiz"')&&main.innerHTML.includes('id="references"'));
    const lessonRoute=route;hashChange('#reading');assert.equal(route,lessonRoute);hashChange('#quiz');assert.equal(route,lessonRoute);hashChange('#references');assert.equal(route,lessonRoute);audit.skipLinks+=3;
    l.quiz.forEach((q,i)=>{
      $('q-'+i).value='1';click({check:'q-'+i});assert.equal(S.answers[answerKey(l,i)].mastered,false);
      $('q-'+i).value='0';click({check:'q-'+i});assert.equal(S.answers[answerKey(l,i)].mastered,true);
    });
  }
  assert(learned(m))
  routeTo('test/'+m.id);click({start:m.id});assert(!S.exams[m.id]?.attempt);
  const wk=getPracticals(m);routeTo('lab/'+m.id);audit.workshops++;
  for(let [i,a] of wk.entries()){
    a.sources?.filter(k=>!/^https:\\/\\//.test(k)).forEach(ref)
    if(a.kind==='explore')continue;
    audit.graded++;
    a.fields.forEach((f,j)=>$('ex-'+i+'-'+j).value='');click({practice:String(i)});assert(!S.practice[a.id]?.pass);
    let combinations=a.fields.reduce((arr,f)=>arr.flatMap(prev=>(f.answer!==undefined?[String(f.answer)]:f.options||[]).map(v=>[...prev,String(v)])),[[]]);
    const independentlyCalculated={'calc-11':[2,1],'calc-20':[183,96],'calc-26':[75,45,75],'calc-53':[97,1,1],'calc-59':[80.5,336,64],'calc-68':[23,37],'calc-77':[495,5,99]};
    let found=(independentlyCalculated[a.id]||[]).length?independentlyCalculated[a.id].map(String):combinations.find(v=>a.evaluate(v).pass===true);
    if(!found){audit.failedPractical.push([m.id,a.id,a.title,a.fields.map(f=>({label:f.label,options:f.options,answer:f.answer}))]);continue}
    found.forEach((v,j)=>$('ex-'+i+'-'+j).value=v);click({practice:String(i)});assert(S.practice[a.id].pass===true)
  }
  // Functional UI route/assessment gate checks. Any field-only numeric legacy exercise may lack explicit answer schema, and needs separate semantic testing.
  assert(workPass(m),m.id+' graded practice gate');
  routeTo('test/'+m.id);click({start:m.id});let pool=bank(m.id),x=S.exams[m.id].attempt;
  assert.equal(x.order.length,pool.length);
  click({submit:m.id});assert(!x.submitted)
  for(let [pos,j] of x.order.entries()){
    let item=pool[j];audit.moduleExam++;item.sources.forEach(ref);assert(item.lessons.every(l=>validRoute(l.split('.')[0]+'/'+l)), m.id+' invalid lesson backlink')
    click({examPos:String(pos)});if(item.type==='number'){numeric('999999');assert(!mark(item,x.picks[pos]));numeric(item.q[1]);}else{change(1);assert(!mark(item,x.picks[pos]));change(0);}
  }
  click({submit:m.id});
  assert.equal(S.exams[m.id].best,pool.length);assert(modPass(m));
  assert(bank(m.id,1).some((it,i)=>it.q[0]!==pool[i].q[0]));audit.alternates++;
  click({start:m.id});click({},'confirmAction');assert.equal(S.exams[m.id].attempt.round,1);assert.equal(S.exams[m.id].best,pool.length);
}
assert.equal(audit.errors.length,0);assert.equal(audit.missingRefs.size,0);assert.equal(audit.failedPractical.length,0);assert.equal(complete(),28);
routeTo('final');click({start:'final'});assert(!S.exams.final)
routeTo('capstone');let metrics=[215,9,16,40,89.6,96];assert.deepEqual(capMetrics(),metrics);metrics.forEach((v,i)=>$('cap-'+i).value=String(v));click({},'cap-check');assert(S.cap.metrics)
boardItems.forEach((q,i)=>{$('capq-'+i).value='0';click({check:'capq-'+i})});
assert(capPassed())
routeTo('final');click({start:'final'});let pool=bank('final'),x=S.exams.final.attempt;
assert.equal(pool.length,100);assert.equal(bank('final',1).filter((it,i)=>it.q[0]!==pool[i].q[0]).length,28);audit.alternates+=28;
for(let [pos,j] of x.order.entries()){
  let item=pool[j];audit.finalExam++;item.sources.forEach(ref);assert(item.lessons.every(l=>validRoute(l.split('.')[0]+'/'+l)))
  click({examPos:String(pos)});if(item.type==='number')numeric(item.q[1]);else change(0)
}
click({submit:'final'});assert.equal(S.exams.final.best,100)
routeTo('certificate');assert(main.innerHTML.includes('Technical briefing pending'))
routeTo('brief');BRIEF_ITEMS.forEach((q,i)=>S.brief[i]='Synthetic test text sufficient to exercise briefing input gate.');S.brief[6]+=' https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle https://msrc.microsoft.com/update-guide/';
$('reviewMode').value='self';$('reviewer').value='Test';$('reviewConfirm').checked=true;RUBRIC.forEach((q,i)=>$('rubric-'+i).value='3');click({},'briefCheck');assert(briefPassed());
routeTo('certificate');assert(main.innerHTML.includes('Course complete'));
console.log('AUDIT',JSON.stringify({...audit,refs:audit.refs.size,missingRefs:[...audit.missingRefs],capMetrics:metrics},null,2))
`)
let second=init(); second.eval("assert.equal(complete(),28);assert.equal(S.exams.final.best,100);assert(capPassed()&&briefPassed());console.log('Reload preserved all module and final scores and eligibility')");
