const eventListeners={};
const events=(name,fn)=>{(eventListeners[name]??=[]).push(fn)};
let saved={}
const {readFileSync}=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const scriptList=[...readFileSync('docs/index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1])
function init(mode){
  let nodes={}
  const el=id=>nodes[id]??={innerHTML:'',textContent:'',value:'',focus(){},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false},getBoundingClientRect(){return {top:10,bottom:900}},dataset:{},classList:{toggle(){},contains(){return false},add(){},remove(){}},setAttribute(){},addEventListener(){},insertAdjacentHTML(a,t){this.innerHTML+=t}}
  let ctx={document:{body:el('body'),getElementById:el,querySelector:el,querySelectorAll:()=>[],addEventListener:events},window:{scrollTo(){},addEventListener:events},setTimeout(){},clearTimeout,clearInterval,URL,URLSearchParams,console,localStorage:{getItem:k=>saved[k],setItem:(k,s)=>saved[k]=s},innerWidth:1366,innerHeight:800,history:{replaceState(a,b,h){ctx.location.hash=h}},location:{hash:'',search:mode?'':'?track=foundations'},assert}
  vm.createContext(ctx)
  for (let f of scriptList)vm.runInContext(readFileSync('docs/'+f,'utf8'),ctx,{filename:f})
  return f=>vm.runInContext('('+f.toString()+')()',ctx)
}
for(let mode of [false,true]){
 let run=init(mode)
 run(()=>{
 console.log(TRACK)
 let tests=0
 for(let [id,lab] of Object.entries(labs)){
   let inputs=lab[2].map(f=>f[1]).reduce((acc,values)=>acc.flatMap(i=>values.map(v=>[...i,v])),[[]])
   for(let values of inputs){assert(!calc(lab,values).includes('undefined'));tests++}
 }
 assert.equal(labs[0][3](['0042','Treat as quantity'])[0],'42')
 assert.equal(labs[0][3](['0042','Keep as text'])[0],'0042')
 console.log('Tested simulator combinations',tests)
 if(IS_PRO){
  let n=0
  for (let d=1;d<=5;d++)for(let g=0;g<=3;g++)for(let h=2;h<=72;h++)for(let o=-8;o<=10;o++){
    let data=clockData(d,g,h,o),expected=Math.max(9+24*d,9+h+24*g),campus=(expected+o)%24
    assert.equal(data.utc,expected)
    assert.equal(data.overlap,campus===9||campus===10)
    assert(!formatClock(d,g,h,o).includes('undefined'));n++
  }
  console.log('Tested restart policy combinations',n)
 }
 let phrase='Trainee <example> & two "quotes"'
 S.briefs[month]=[phrase]; S.practice[0]=phrase; S.notes[0]=phrase
 S.font=1; S.marks=[9,82]
 S.answers['0.0']={pick:1,tries:2,first:3}
 location.hash='#exam';newExam()
 for(let k=0;k<39;k++){toolsClick({dataset:{ex:k%2?'1':'2'}});toolsClick({dataset:{a:'next'}})}
 assert.equal(S.exam.pos,39);save()
 })
 run=init(mode)
 run(()=>{
 let phrase='Trainee <example> & two "quotes"'
 assert.equal(S.briefs[month][0],phrase);assert.equal(S.practice[0],phrase);assert.equal(S.notes[0],phrase);assert(saved(9)&&saved(82))
 assert.equal(S.exam.pos,39);assert.equal(S.exam.picks.length,39)
 assert.equal(S.answers['0.0'].first,3)
 location.hash='#exam';routeTo()
 assert(main.innerHTML.includes('Question 40 of 100'))
 for(let k=39;k<100;k++){toolsClick({dataset:{ex:'1'}});if(k<99)toolsClick({dataset:{a:'next'}})}
 submitExam();assert.equal(S.scores.at(-1).score,80);assert(!eligible())
 assert(!main.innerHTML.includes('undefined'))
 notebook();assert(dlg.innerHTML.includes(esc(phrase)));assert(!dlg.innerHTML.includes(phrase))
 let seen=new Set(),minSections=999
 for(let a=0;a<100;a++){
  newExam();let x=S.exam
  assert.equal(x.order.length,100)
  assert.equal(new Set(x.order.map(q=>q.join('|'))).size,100)
  let indices=new Set(x.order.map(([i,j])=>i))
  for(let i of indices) seen.add(i)
  minSections=Math.min(minSections,indices.size)
 }
 console.log('State, month, notebook and saved exam restored and scored after fresh application load. 100 draws, minimum sections and union:',minSections,seen.size)
 })
}

