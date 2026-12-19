const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let nodes={}
const el=(id)=>nodes[id]??={innerHTML:'',focus(){},scrollIntoView(){},getBoundingClientRect(){return {top:20,bottom:500}},dataset:{},classList:{toggle(){},contains(){return false},add(){},remove(){}},setAttribute(){},addEventListener(){},insertAdjacentHTML(a,t){this.innerHTML+=t}}
const store={},ctx={window:{addEventListener(){},scrollTo(){}},document:{querySelector:el,querySelectorAll:()=>[],getElementById:el,body:el('body'),addEventListener(){}},innerWidth:1280,innerHeight:800,clearInterval,setTimeout,clearTimeout,console,URL,URLSearchParams,localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},history:{replaceState(a,b,h){ctx.location.hash=h}},location:{hash:'',search:process.argv[2]==='foundation'?'?track=foundations':''},assert,fs}
vm.createContext(ctx)
for(let f of ['icons','training','book','practitioner','fieldwork','reader','operations','tools'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8'),ctx,{filename:f})
vm.runInContext('('+test.toString()+')()',ctx)
function test(){
 let seen=new Set,words=0
 function go(s){location.hash='#'+s;routeTo();assert(!main.innerHTML.includes('undefined'),s)}
 for(let i=0;i<84;i++){
  go('lesson/'+i)
  let s=sec[i];assert.equal(idx,i);assert(s.body.length>=3);words+=s.body.join(' ').split(' ').length
  assert(s.refs.length>0);assert(s.refs.every(k=>refs[k]&&/^https:/.test(refs[k][1])));assert(s.refs.some(k=>new URL(refs[k][1]).hostname.endsWith('microsoft.com')))
  for(let x=0;x<s.viz.length;x++){point=x;visual();assert($('#visual').innerHTML.includes(esc(s.viz[x][2])))}
  assert(s.terms.length>0);assert.equal(s.quiz.length,2)
  for(let j=0;j<questions(i).length;j++){
   if(j===2)assert(!done(i));qi=j;let q=questions(i)[j];assert(!seen.has(q[0]));seen.add(q[0]);quiz()
   assert($('#quiz').innerHTML.includes('data-answer="1"'))
   record(2);assert(!ok(i,j));assert($('#quiz').innerHTML.includes('warn'));record(1);assert(!ok(i,j));delete S.answers[i+'.'+j].pick;record(1);assert(ok(i,j));assert.equal(getA(i,j).first,2);assert.equal(getA(i,j).tries,2)
  }
  assert(done(i));assert.equal(count(),i+1);assert.equal(mc(),Math.floor((i+1)/3));assert(!eligible())
 }
 console.log(words,'teaching words',seen.size,'checks',glossary.length,'terms',mc(),'modules')
 assert.equal(seen.size,196);for(let i=0;i<21;i++){go('read/'+i);for(let a of BOOK.pages[i][1])if(a[0]==='image')assert(fs.existsSync('docs/'+a[1]))}
 for(let i of ['brief','glossary','progress','capstone','exam']){$('#query').value='';go(i)}

 for(let j=0;j<7;j++){
    go('lab/'+j);assert(!main.innerHTML.includes('data-verdict='))
    S.cases??={};S.cases[j]={current:1,seen:[0,1,2]};go('lab/'+j)
    assert(main.innerHTML.includes('data-verdict="1"'));S.cases[j].pick=2;go('lab/'+j);assert(main.innerHTML.includes('Try again'))
    S.cases[j].pick=1;S.cases[j].passed=true;go('lab/'+j);assert(main.innerHTML.includes('Practice again'))
 }
 assert.equal(labPasses(),7)
 $('#gquery').value='Patch Tuesday';results(false);assert($('#gresults').innerHTML.includes('Patch Tuesday'))
 $('#query').value='.NET';results(true);assert($('#results').innerHTML.includes('#lesson/26'))
 S.ledger={[month]:[['<test student>']]};assert(ledger().includes('&lt;test student&gt;'));assert(ledgerExport().includes('<test student>'))
 if(IS_PRO){
  assert.equal(PRO.transfer.length,28)
  for(let q of PRO.transfer){assert.equal(q.length,5);assert.equal(new Set(q).size,5);assert(!seen.has(q[0]))}
  $('#query').value='KQL';results(true);assert($('#results').innerHTML.includes('#lesson/12'))
  assert.equal(key,'update.academy.practitioner.v1')
  assert.equal(clockData(2,1,32,-8).utc,65)
  assert.equal(clockData(2,1,32,-8).overlap,true)
  assert.equal(clockData(2,1,32,-6).overlap,false)
  assert.equal(clockData(3,0,12,0).utc,81)
  assert.equal(clockData(1,3,72,9).utc,153)
  assert.deepEqual([0,1,2,3].map(n=>ribbon(n).includes(['10185','10187','10188','10191'][n])),[true,true,true,true])
  assert(questions(2)[2].length===5)
  for(let i=0;i<84;i++){assert.equal(sec[i].brief.length,2);assert(sec[i].brief[0].length>10);assert(conversation(i).includes(esc(sec[i].brief[1])))}
  for(const [k,d] of Object.entries(drills)){
   const vals=d[4].map(x=>String(x[1]))
   assert(gradeDrill(k,vals).pass);assert(!gradeDrill(k,['']).pass);assert(!gradeDrill(k,['NaN']).pass)
   vals[0]='9999';assert(!gradeDrill(k,vals).pass)
  }
  toolsClick({dataset:{cap:'1'}});assert(!S.tasks[0]);assert(!capDone())
  const read=f=>fs.readFileSync('docs/'+f+'.csv','utf-8').trim().split('\n').slice(1).map(l=>l.trim().split(','))
  const device=new Map(read('inventory').map(([id,group,path,prod,kb,build,result])=>[id,{group,result,at:'2026-12-10 14:00'}]))
  assert.equal(device.size,240)
  for(let [,id,at,result] of read('handoff'))if(device.has(id)&&device.get(id).at<at)Object.assign(device.get(id),{at,result})
  let dev=[...device.values()],v=dev.filter(d=>d.result==='Verified').length,f=dev.filter(d=>d.result==='Failed').length,u=dev.filter(d=>d.result==='Unknown').length,p=dev.filter(d=>d.group==='Pilot'&&d.result==='Verified').length
  let entries=[v,f,u,p,(v/2.4).toFixed(1),(100*v/(v+f)).toFixed(1)].map(String)
  console.log('Computed capstone from raw files',entries)
  assert(gradeDrill(100,entries).pass)
  S.work={100:{pass:true,entries}};go('capstone')
 }else assert.equal(key,'update.academy.study.2026')
 for(let j=0;j<checks.length;j++){toolsClick({dataset:{cap:'2'}});assert(!capDone());toolsClick({dataset:{cap:'1'}})}
 assert(capDone());assert(!eligible())
 for(let n of [84,85,100]){
  newExam();let x=S.exam;assert.equal(x.order.length,100);assert.equal(new Set(x.order.map(([i])=>i)).size,84);assert.equal(x.order.filter(([,j])=>j===(IS_PRO?3:2)).length,16);assert.equal(new Set(x.order.map(z=>z.join('.'))).size,100)
  submitExam();assert(S.exam)
  for(let i=0;i<100;i++){
   assert.equal(x.pos,i);toolsClick({dataset:{ex:i<n?'1':'2'}})
   assert.equal(JSON.parse(localStorage.getItem(key)).exam.pos,i)
   if(i<99)toolsClick({dataset:{a:'next'}})
  }
  submitExam();assert.equal(S.scores.at(-1).units.reduce((acc,v)=>acc+v[0],0),n);assert.equal(S.scores.at(-1).score,n);assert.equal(eligible(),n>=85)
 }
 S.student='A <name>';S.issued='December 2026';go('cert');assert(main.innerHTML.includes('A &lt;name&gt;'));assert(main.innerHTML.includes(TRACK))
 console.log('PASS: retries, persistence, capstone, all exam items, thresholds, chapter and resources')
}
