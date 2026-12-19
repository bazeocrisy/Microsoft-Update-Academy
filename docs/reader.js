'use strict';
const {mods,sec,levels,refs}=LESSONS,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],dlg=$('dialog'),main=$('main');
Object.assign(paths,{menu:'M3 6h18M3 12h18M3 18h18',spark:'M12 3l3 6 6 3-6 3-3 6-3-6-6-3 6-3z',talk:'M3 4h18v13H9l-5 4v-4H3zM7 9h10M7 13h6',source:'M10 4H4v16h16v-6M14 3h7v7m0-7L10 14',notes:'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h4',stats:'M5 20V10m7 10V4m7 16v-7',panel:'M3 4h18v16H3zM9 4v16',mic:'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8',print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z'})
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),pad=n=>String(n).padStart(2,'0'),pct=(a,b)=>Math.round(a/b*100),key=IS_PRO?'update.academy.practitioner.v1':'update.academy.study.2026',byId=id=>document.getElementById(id)
let S={last:0,answers:{},marks:[],notes:{},briefs:{},scores:[],tasks:{},practice:{},font:0},offline=false;
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{offline=true}
let route,idx,m,qi=0,point=0,voice=0,toastTime,levelOpen=new Set([0]),expanded=-1,month=S.month||new Date().toISOString().slice(0,7),panelFrom,here
function toast(t){let el=$('#status');el.textContent=t;el.classList.add('show');clearTimeout(toastTime);toastTime=setTimeout(()=>el.classList.remove('show'),3000)}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{if(!offline)toast('Storage unavailable. Keep this tab open.');offline=true}}
const num=(str,max)=>/^\d+$/.test(str)&&+str<max?+str:0
const clean=s=>s.normalize('NFKD').toLowerCase().replace(/\.net\b/g,'dotnet').replace(/[^a-z0-9]/g,'')
let glossary=[]
sec.forEach((s,i)=>s.terms.forEach(([t,d])=>glossary.push({t,d,i})))
if(IS_PRO)DATA.sec.forEach((s,i)=>s.terms.forEach(([t,d])=>{if(!glossary.some(g=>clean(g.t)===clean(t)))glossary.push({t,d,i,basic:true})}))
for(let [t,p,d] of BOOK.terms){let match=glossary.find(g=>clean(g.t)===clean(t));if(match)match.page=p-1;else glossary.push({t,d,i:BOOK.related[p-1],p:p-1,basic:IS_PRO})}
glossary.sort((a,b)=>a.t.localeCompare(b.t))
function saved(i){return S.marks.includes(i)}
const getA=(i,j)=>S.answers[i+'.'+j],ok=(i,j)=>getA(i,j)?.pick===1,done=i=>ok(i,0)&&ok(i,1)&&(i%3!==2||ok(i,2)),passed=i=>[0,1,2].every(j=>done(i*3+j))&&ok(i*3+2,2),count=()=>sec.filter((s,i)=>done(i)).length,mc=()=>mods.filter((_,i)=>passed(i)).length
function questions(i){if(IS_PRO)return sec[i].quiz.concat(i%3===2?[sec[i].case]:[]);const a=mods[Math.floor(i/3)];return sec[i].quiz.concat(i%3===2?[[a.case+' Which decision can you support?',a.decision,a.distractor,a.rationale]]:[])}
function nextMissing(){let i=sec.findIndex((s,i)=>!done(i)||(i%3===2&&!ok(i,2)));return i<0?S.last:i}
function topbar(){
 $('#menu').innerHTML=I('panel',22);$('#menu').setAttribute('aria-expanded',String(innerWidth>990?!document.body.classList.contains('wide'):document.body.classList.contains('open')))
 $('nav').innerHTML=[['course','book','Course'],['glossary','ref','Glossary'],['brief','mic','Briefing room'],['progress','stats','Progress']].map(([k,ic,t])=>`<a href="#${k}" ${route===k||k==='course'&&['lesson','read'].includes(route)||k==='progress'&&['exam','capstone'].includes(route)?'aria-current="page"':''}>${I(ic)}${t}</a>`).join('')
 $('#utilities').innerHTML=`<button data-a="find" aria-label="Search course" title="Search course">${I('search',21)}</button><button data-a="notes" aria-label="My notebook" title="My notebook">${I('notes',21)}</button>`
}
function renderOutline(jump=false){
 let rail=$('#outline'),yy=rail.scrollTop,n=count()
 rail.innerHTML=`<div class="railhead">${trackLink()}<div class="line"><b>Course outline</b><button class="mobile" data-a="closeMenu" aria-label="Close outline">${I('close')}</button><strong>${pct(n,84)}%</strong></div><progress value="${n}" max="84" aria-label="Sections complete"></progress><small>${n} of 84 sections · ${mc()} of 28 modules</small></div>
 <div class="quick"><a class="rowlink" href="#lab" ${route==='lab'?'aria-current="page"':''}>${I('lab',19)} Field lab <small>${labPasses()} / 7</small></a></div>
 ${levels.map((t,j)=>`<section class="unit"><button class="unitname" data-l="${j}" aria-expanded="${levelOpen.has(j)}"><span>Unit ${j+1} · ${t}</span>${I('down',16)}</button>${levelOpen.has(j)?mods.map((a,k)=>a.level!==j+1?'':`<div class="module ${expanded===k?'expanded':''}"><button data-m="${k}" aria-expanded="${expanded===k}"><span class="number ${passed(k)?'finished':''}">${passed(k)?I('check',17):pad(k+1)}</span><span>${a.module}</span>${I('down',15)}</button>${expanded===k?[0,1,2].map(w=>{let i=3*k+w;return `<a href="#lesson/${i}" ${route==='lesson'&&idx===i?'aria-current="step"':''}><span class="dot ${done(i)?'finished':''}">${done(i)?I('check',12):''}</span>${sec[i].title}</a>`}).join(''):''}</div>`).join(''):''}</section>`).join('')}
 <div class="railend">${[['read/0','book','Illustrated chapter'],['capstone','lab','Capstone case'],['exam','cert','Final assessment']].map(([url,ic,t])=>`<a href="#${url}">${I(ic,18)}${t}</a>`).join('')}</div>`
 rail.scrollTop=yy
 if(jump){let el=$('[aria-current="step"]');if(el&&(el.getBoundingClientRect().top>innerHeight-80||el.getBoundingClientRect().top<62))rail.scrollTop+=el.getBoundingClientRect().top-240}
}
function pop(t,h){
 if(!dlg.open)panelFrom=document.activeElement
 dlg.innerHTML=`<div class="line dtop"><h2 id="heading">${t}</h2><button aria-label="Close" data-a="close">${I('close')}</button></div><div class="din">${h}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function closePop(){if(dlg.open){dlg.close();if(panelFrom?.isConnected)panelFrom.focus({preventScroll:true})}}
function stop(){voice++;if('speechSynthesis'in window)speechSynthesis.cancel();let b=$('[data-a=listen]');if(b)b.innerHTML=I('audio',18)+'Listen'}
function listen(){
 const b=$('[data-a=listen]');if(b.textContent==='Stop'){stop();return}
 if(!('speechSynthesis'in window)){toast('Read-aloud is unavailable in this browser.');return}
 stop();let v=voice;let chunks=$$('.spoken').map(e=>e.innerText).join(' ').split(/(?<=\.)\s+(?=[A-Z“])/)
 b.innerHTML=I('stop',18)+'Stop'
 function next(){if(voice!==v)return;if(!chunks.length)return stop();let u=new SpeechSynthesisUtterance(chunks.shift().replace(/\.NET/g,'dot net'));u.lang='en-US';u.rate=.96;u.onend=next;u.onerror=()=>{if(v===voice){stop();toast('Your browser could not start narration. Check voice settings.')}};speechSynthesis.speak(u)}next()
}
function external([title,url]){return `<a class="resource" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${I('ref',17)}<span>${esc(title)}<small>${new URL(url).hostname}</small></span>${I('source',17)}</a>`}
function term(id){let g=glossary[id];pop(esc(g.t),`<p>${esc(g.d)}</p><h3>Taught in module ${pad(Math.floor(g.i/3)+1)}</h3><p><a class="btn" href="#lesson/${g.i}">${esc(sec[g.i].title)}</a></p>${(g.p??g.page)!=null?`<p><a href="#read/${g.p??g.page}">Open the textbook explanation</a></p>`:''}${external(refs[sec[g.i].refs[0]])}`)}
function teach(s,i){
 let choices=glossary.map((g,j)=>({...g,j})).filter(g=>g.i===i&&!g.basic&&g.p==null).sort((a,b)=>b.t.length-a.t.length)
 let used=new Set()
 return s.body.map((p,j)=>{
 let matches=[]
 for(let g of choices){let t=g.t.split(' (')[0],z=p.toLowerCase().indexOf(t.toLowerCase());if(used.has(g.j)||z<0||/[a-z0-9]/i.test(p[z-1]||'')||/[a-z0-9]/i.test(p[z+t.length]||'')||matches.some(a=>a.z<z+t.length&&a.end>z))continue;used.add(g.j);matches.push({z,end:z+t.length,id:g.j})}
 let pos=0,html=''
 for(let r of matches.sort((a,b)=>a.z-b.z)){html+=esc(p.slice(pos,r.z))+`<button class="word" data-term="${r.id}">${esc(p.slice(r.z,r.end))}</button>`;pos=r.end}
 return `<p class="spoken ${j===0?'intro':''}">${html+esc(p.slice(pos))}</p>`
 })
}
function card(i){return `<a class="rowlink" href="#lesson/${i}"><span class="tag">${sec[i].id.slice(1)}</span><span>${esc(sec[i].title)}</span>${I(done(i)?'check':'book',18)}</a>`}
function diagram(i){
 let spec={3:[3,0],6:[8,0],7:[8,1],9:[7,0],11:[20,0],12:[10,0],15:[9,0],16:[12,0],18:[13,0],22:[11,0],24:[5,0],25:[6,0],26:[6,1],39:[15,0],42:[16,0],48:[14,0],64:[17,0],79:[18,0],14:[19,0]}[i]
 if(!spec)return ''
 let [page,order]=spec,[,src,alt]=BOOK.pages[page-1][1].filter(a=>a[0]==='image')[order]
 let context={3:'One possible app update',6:'Sample PC details',7:'Standard builds on December 10, 2026',9:'From publication to verification',11:'Compare report time with local results',12:'An IIS security example from December 10, 2026',15:'Two kinds of change',16:'Release dates and installation dates can differ',18:'A typical quarter for an eligible PC',22:'Letters represent fixes carried forward',24:'What a program needs from .NET',25:'Two .NET product families',26:'Where the running code comes from',39:'One cloud-managed deployment',42:'Example with a Tuesday release',48:'Assume all other eligibility conditions are met',64:'A rollback of one documented change',79:'Two Windows 11 Enterprise 25H2 devices',14:'Two different security questions'}[i]
 return `<figure><figcaption>${context}</figcaption><a class="figure" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(alt)}" title="Enlarge diagram in a new tab"></a></figure>`
}
function lesson(){
 let s=sec[idx],a=mods[m],pars=teach(s,idx),basic=IS_PRO?({0:79,1:57,2:10,3:3,4:26,8:35,20:49,47:32,68:54})[idx]??idx:idx,readings=BOOK.related.flatMap((n,j)=>n===idx||n===basic?[j]:[])
 let words=glossary.flatMap((g,j)=>g.i===idx&&!g.basic&&g.p==null?[`<button class="chip" data-term="${j}">${esc(g.t)}</button>`]:[])
 return `<div class="line eyebrow"><span><span class="trackStamp">${TRACK} · </span>Module ${pad(m+1)} <em>/</em> Section ${idx%3+1} of 3</span><div class="actions"><button data-a="listen" aria-label="Read lesson aloud or stop">${I('audio',18)}Listen</button><button data-a="font" title="Change text size" aria-label="Change text size">Aa</button><button data-a="mark" aria-pressed="${saved(idx)}" aria-label="Bookmark section" title="Bookmark section">${I('mark',20,saved(idx))}</button></div></div>
 <h1 class="spoken">${esc(s.title)}</h1>
 ${IS_PRO?proLesson(idx,pars):` <div class="text">${pars[0]}
 ${idx===0?`<img class="hero" src="library.webp" alt="Ms. Brooks and technician Marcus examine the school library checkout computer."><h2 class="spoken">The case of the missing zeros</h2>`:idx===83?`<img class="hero" src="conference.webp" alt="An IT specialist presents a monthly update to colleagues.">`:idx===3?`<img class="hero" src="scanner.webp" alt="Ms. Brooks tests the book scanner after reopening the app.">`:''}
 ${pars[1]}${diagram(idx)}${idx===0?pars.slice(2).join(''):''}</div>
 <div id="visual"></div>${idx===0?'':`<div class="text">${pars.slice(2).join('')}</div>`}
 ${lab(idx)}
`}
 <div class="keyterms"><h3>Key terms</h3><div class="chips">${words.join('')}</div></div>
 ${!IS_PRO&&readings.length?`<div class="extra"><h3>${I('book',19)} From the illustrated chapter</h3>${readings.map(j=>`<a href="#read/${j}">${esc(BOOK.pages[j][0])}</a>`).join('')}</div>`:''}
 ${IS_PRO?`<details class="primer"><summary>${I('book',18)} Review the foundations</summary><p>Read the original explanation for this part of the course. Your progress stays separate.</p><a href="?track=foundations#lesson/${basic}">${esc(DATA.sec[basic].title)}</a>${idx===0?'<a href="?track=foundations#lesson/0">What is a software update?</a>':''}${readings.map(j=>`<a href="#read/${j}">${esc(BOOK.pages[j][0])}</a>`).join('')}</details>`:''}
 <details class="reading"><summary>${I('source',18)} Learn more <span>${s.refs.length} sources</span></summary><p>Open the original documentation in a new tab. Your place stays here.</p>${s.refs.map(k=>external(refs[k])).join('')}</details>
 <div id="quiz" tabindex="-1"></div>${idx%12===11?`<a class="rowlink" href="#lab/${Math.floor(idx/12)}">${I('lab')} Field lab · ${esc(investigations[Math.floor(idx/12)][1])}</a>`:''}<div class="line below">${idx>0?`<a href="#lesson/${idx-1}">Previous section</a>`:'<span></span>'}<button data-a="notes">${I('notes',18)} Take notes</button></div>`
}
function visual(){
 if(IS_PRO){$('#visual').innerHTML=exhibits();return}
 const s=sec[idx],v=s.viz;let icons=['device','update','shield','notes','branch','calendar','lab','grid','ref','stats','clock','flag']
 $('#visual').innerHTML=`<div class="vishead">${I('bulb',19)} Interactive example</div><h2>${idx===0?'Follow the scan':idx%3===0?'Explore the example':idx%3===1?'Compare the evidence':'What does each detail tell you?'}</h2><div class="segments ${v.length===4?'four':''}">${v.map(([t,d],i)=>`<button data-point="${i}" aria-pressed="${point===i}">${I(icons[(idx+i)%icons.length],23)}<span>${esc(t)}</span><b>${esc(d)}</b></button>`).join('')}</div><div class="insight" aria-live="polite"><strong>${esc(v[point][0])}</strong> &nbsp;${esc(v[point][2])}</div><small>Select any ${idx===0?'step':'item'} to read its explanation.</small>`
}
function options(q,seed,pick,exam=false){
 const letters=['A','B','C','D'],list=q.slice(1,-1).map((s,i)=>i+1)
 for(let i=list.length-1;i;i--){seed=(seed*1664525+1013904223)>>>0;let j=(seed>>>10)%(i+1);[list[i],list[j]]=[list[j],list[i]]}
 return list.map((v,k)=>`<button class="option ${pick===v?(exam?'chosen':v===1?'right':'wrong'):''}" ${exam?'data-ex':'data-answer'}="${v}" aria-pressed="${pick===v}" ${!exam&&pick!==undefined?'disabled':''}><span>${letters[k]}</span>${esc(q[v])}</button>`).join('')
}
function quiz(focus=false){
 let qs=questions(idx),el=$('#quiz'),q=qs[qi],a=getA(idx,qi),n=qs.length,all=qs.every((q,j)=>ok(idx,j)),next=qi+1<n?qi+1:qs.findIndex((q,j)=>!ok(idx,j))
 el.innerHTML=`<div class="line"><span class="vishead">${I('help',20)} ${qi===2?'Module case':'Knowledge check'}</span><div class="qsteps">${qs.map((q,j)=>`<button data-qi="${j}" aria-label="${j===2?'Case':'Question '+(j+1)}" aria-pressed="${j===qi}" class="${ok(idx,j)?'complete':''}">${ok(idx,j)?I('check',17):j===2?I('lab',16):j+1}</button>`).join('')}</div></div><h2>${esc(q[0])}</h2>${options(q,97*idx+11*qi+23,a?.pick)}
 ${a?.pick?`<div tabindex="-1" role="status" class="feedback ${a.pick===1?'good':'warn'}"><b>${a.pick===1?'That’s right.':'Review the reasoning.'}</b> ${esc(q.at(-1))}</div>${!IS_PRO&&qi===2&&a.pick===1?defense(mods[m]):''}`:''}
 <div class="line qfoot"><span>${qi===2?'Case decision':`Question ${qi+1} of 2`}</span>${a?.pick&&a.pick!==1?`<button class="btn" data-a="retry">Try again</button>`:a?.pick===1?(next>=0?`<button class="btn" data-qi="${next}">${next===2?'Apply it to a case':'Next question'}</button>`:all?`<a class="btn" href="${idx===83?'#capstone':'#lesson/'+(idx+1)}">${idx===83?'Start capstone':idx%3===2?'Next module':'Next section'}</a>`:''):'Choose an answer'}</div>`
 if(focus){el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
}
function defense(a){return `<details><summary>Explain your decision aloud</summary>${a.assessment.map(([q,r])=>`<p><b>${esc(q)}</b></p><details><summary>Compare your explanation</summary><p>${esc(r)}</p></details>`).join('')}<p>${esc(a.variation)}</p></details>`}
function record(v){
 let id=idx+'.'+qi,a=S.answers[id];if(a?.pick)return
 S.answers[id]={pick:v,first:a?.first||v,tries:(a?.tries||0)+1};save();quiz();renderOutline()
 let feedback=$('#quiz .feedback');feedback.focus({preventScroll:true});if(feedback.getBoundingClientRect().bottom>innerHeight-85)feedback.scrollIntoView({block:'center'})
}
function readBook(p){
 let [title,parts,rr]=BOOK.pages[p],i=BOOK.related[p]
 return `<div class="line eyebrow"><span>Illustrated chapter · ${p+1} of 21</span><div class="actions"><button data-a="listen" aria-label="Read lesson aloud or stop">${I('audio')} Listen</button><button data-a="font" aria-label="Change text size">Aa</button></div></div><h1 class="spoken">${esc(title)}</h1><details class="bookjump"><summary>Browse all 21 topics</summary>${BOOK.pages.map(([t],k)=>`<a class="rowlink" href="#read/${k}" ${k===p?'aria-current="page"':''}>${pad(k+1)} · ${esc(t)}</a>`).join('')}</details><div class="text">${p===0||p===20?`<img class="hero" src="${p?'scanner':'library'}.webp" alt="Ms. Brooks and Marcus at the library">`:''}
 ${parts.map(([k,t,d])=>k==='image'?`<a class="figure" href="${t}" target="_blank" rel="noopener"><img src="${t}" alt="${esc(d)}" title="Enlarge diagram in a new tab"></a>`:k==='sub'?`<h2 class="spoken">${t}</h2>`:k==='panel'?`<div class="insight spoken"><b>${t}</b><br>${d}</div>`:k==='caption'||k==='desc'?`<small>${d||t}</small>`:`<p class="spoken">${t}</p>`).join('')}</div>
 ${p===20?`<h2>Chapter discussion</h2>${BOOK.review.map(([t,q,a])=>`<p>${esc(q)}</p><details><summary>${esc(t)} · Review reasoning</summary>${esc(a)}</details>`).join('')}`:''}
 <p><b>Continue to the lesson and questions</b></p>${IS_PRO?`<a class="rowlink" href="?track=foundations#lesson/${i}">${esc(DATA.sec[i].title)} · Foundations</a>`:card(i)}
 ${rr.length?`<details><summary>Microsoft reading</summary>${rr.map(k=>external(BOOK.sources[k-1])).join('')}</details>`:''}
 <div class="line below">${p?`<a href="#read/${p-1}">Previous topic</a>`:'<a href="#course">Resume course</a>'}<a class="btn" href="${p===20?'#course':'#read/'+(p+1)}">${p===20?'Return to course':'Next topic'}</a></div>`
}
function findBox(t='Search lessons, terms and sources'){let prefix=t==='Search the glossary'?'g':'';return `<div class="field">${I('search')}<input id="${prefix}query" type="search" placeholder="${t}" aria-label="${t}"></div><div id="${prefix}results"></div>`}
function results(broad){
 let str=clean($(broad?'#query':'#gquery').value||'')
 str=({reboot:'restart',reboots:'restart',wufbreports:'windowsupdateforbusinessreports',wufb:'windowsupdateforbusiness'})[str]||str
 let gs=glossary.map((g,i)=>({...g,id:i})).filter(g=>clean(g.t).includes(str)||str&&clean(g.d).includes(str)).sort((a,b)=>Number(clean(b.t).startsWith(str))-Number(clean(a.t).startsWith(str)))
 let priority=({dotnet:[24,25,26,4],patchtuesday:[16,78,81],oob:[17,69,79,80],hotpatch:[18,19,20,48,49,78],osbuild:[7,6,79],wufb:[55],windowsupdateforbusinessreports:[55,56],msrc:[12,13,67],kql:[12],restart:[19,43,44,70]})[str]||[]
 let weight=s=>priority.includes(s.i)?30-priority.indexOf(s.i):clean(s.title).includes(str)?5:clean(mods[Math.floor(s.i/3)].module).includes(str)?3:0
 let ss=sec.map((s,i)=>({...s,i})).filter(s=>priority.includes(s.i)||str&&clean(s.title+s.id+mods[Math.floor(s.i/3)].module+' '+s.body.join(' ')+' '+s.viz.flat().join(' ')+s.terms.flat().join(' ')+(IS_PRO?[samples[s.i],drills[s.i]?.[0],s.brief,s.refs.map(k=>refs[k][0])].flat().join(' '):'')).includes(str)).sort((a,b)=>weight(b)-weight(a))
 let links=Object.values(refs).filter(([t,url])=>str&&clean(t+url).includes(str))
 let topics=BOOK.pages.flatMap(([t,parts],k)=>str&&clean(t+parts.flat().join(' ')).includes(str)?[`<a class="rowlink" href="#read/${k}">${esc(t)}</a>`]:[])
 $(broad?'#results':'#gresults').innerHTML=(broad&&topics.length?`<details><summary>Illustrated reading · ${topics.length} matches</summary>${topics.join('')}</details>`:'')+(broad&&!str?`<h3>Popular lessons</h3>${[0,7,15,19,24,79].map(card).join('')}`:'')+((broad||!gs.length)&&ss.length?`<h3>Lessons</h3>${ss.slice(0,12).map(s=>card(s.i)).join('')}${ss.length>12?`<details><summary>Show ${ss.length-12} more lessons</summary>${ss.slice(12).map(s=>card(s.i)).join('')}</details>`:''}`:'')+
 (gs.length?`<h3>${gs.length} glossary entries</h3>${gs.slice(0,broad?10:900).map(g=>`<article class="definition"><b>${esc(g.t)}</b><p>${esc(g.d)}</p><a href="${g.basic?'?track=foundations':''}#lesson/${g.i}">${g.basic?'Foundations · ':''}${sec[g.i].id} · ${esc((g.basic?DATA.sec:sec)[g.i].title)}</a>${g.basic&&IS_PRO?`<a href="#lesson/${g.i}">Practitioner · ${esc(sec[g.i].title)}</a>`:''}${(g.p??g.page)!=null?`<a href="#read/${g.p??g.page}">Chapter explanation</a>`:''}</article>`).join('')}`:'')+(broad&&links.length?`<h3>References</h3>${links.map(external).join('')}`:'')||'<p>No matches. Try a shorter search term.</p>'
}
function notebook(){
 pop('My notebook',`<label><b>${esc(sec[S.last].title)}</b><textarea rows="5" placeholder="How would you explain this to a colleague?" data-note="${S.last}">${esc(S.notes[S.last])}</textarea></label><small>Notes save in this browser. Keep device and user details out of your notes.</small><h3>Bookmarks & notes</h3>${sec.map((s,i)=>saved(i)||S.notes[i]?card(i)+`<p class="preserve">${esc(S.notes[i])}</p>`:'').join('')||'<p>Use the bookmark icon on a lesson to keep it here.</p>'}<button class="btn" data-a="export">Export notes</button>`)
}
function download(name,str){let url=URL.createObjectURL(new Blob([str],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function progress(){
 let n=mc(),ss=Object.values(S.answers),first=ss.filter(a=>a.first===1).length
 return `<span class="kicker">${TRACK} · Independent study</span><h1>My progress</h1><div class="statgrid">${[['Sections',count()+'/84'],['Modules',n+'/28'],['Right first try',first+'/'+ss.length]].map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('')}</div><p>Complete both questions in every section and the case at the end of each module. You can retry questions and revisit any lesson.</p>
 <a href="#lesson/${nextMissing()}" class="btn">${n===28?'Review lessons':'Continue learning'}</a>
 <h2>Completion record</h2>${[['All modules and cases',n===28,'course'],['Capstone practical',capDone(),'capstone'],['Final assessment · 85 out of 100',S.scores.some(x=>x.score>=85),'exam']].map(([t,ok,k])=>`<a class="rowlink" href="#${k}">${I(ok?'check':'clock')} ${t}<b>${ok?'Passed':'Open'}</b></a>`).join('')}
 ${eligible()?`<label>Name on your certificate<input id="student" maxlength="70" value="${esc(S.student||'')}" placeholder="Full name"></label><button class="btn" data-a="cert">View certificate</button>`:''}
 <p class="meta">This independent self-study record is saved in this browser. It is separate from Microsoft certification and employer authorization.</p>
 ${IS_PRO?`<details><summary>Calculation exercises · ${Object.keys(drills).filter(i=>i!== '100'&&S.work?.[i]?.pass).length} of 7 verified</summary><p>These are optional practice. The capstone has its own required reconciliation.</p>${Object.keys(drills).filter(i=>i!=='100').map(i=>`<a class="rowlink" href="#lesson/${i}">${I(S.work?.[i]?.pass?'check':'grid',18)}${esc(drills[i][0])}</a>`).join('')}</details>${collectedTalks()}`:''}
 ${reviewList()}<h2>Study plan</h2>${levels.map((t,j)=>`<details><summary>${esc(t)} <span>${mods.filter((a,i)=>a.level===j+1&&passed(i)).length}/4</span></summary>${sec.map((s,i)=>Math.floor(i/12)===j?card(i):'').join('')}</details>`).join('')}
 <h2>Field lab</h2><a href="#lab" class="rowlink">${I('lab')} Investigations completed · ${labPasses()} of 7</a><p class="meta">These optional investigations use fictional records. Practice interpreting evidence before the capstone.</p>
 <details><summary>Source directory · ${Object.keys(refs).length} references</summary>${Object.values(refs).sort((a,b)=>a[0].localeCompare(b[0])).map(external).join('')}</details>`
}
function eligible(){return mc()===28&&capDone()&&S.scores.some(x=>x.score>=85)}
function mobile(on){document.body.classList.toggle('open',on);main.inert=on;$('header').inert=on;$('#shade').hidden=!on;topbar();if(on)$('.tracks a').focus();else if(innerWidth<991)$('#menu').focus()}
function routeTo(){
 stop();closePop();mobile(false);clearInterval(ticker)
 let [r,p]=(location.hash.slice(1)||'course').split('/');route=r
 if(route==='course'||!['lesson','read','lab','glossary','brief','progress','capstone','exam','cert'].includes(r)){route='lesson';p=String(S.last);history.replaceState(null,'','#lesson/'+p)}
 idx=route==='lesson'?num(p,84):S.last;m=Math.floor(idx/3);expanded=m;levelOpen.add(Math.floor(m/4));point=0
 if(route==='lesson'){S.last=idx;save();qi=Math.max(0,questions(idx).findIndex((_,j)=>!ok(idx,j)))}
 topbar();renderOutline(true)
 main.innerHTML=({lesson,lab:()=>fieldLab(num(p,7)),read:()=>readBook(num(p,21)),glossary:()=>`<span class="kicker">Term by term</span><h1>Glossary</h1><p>Find the lesson behind each term. A concept can appear in several contexts.</p>${findBox('Search the glossary')}`,brief,progress,exam,capstone,cert:certificate})[route]()+`<footer>${TRACK} · Independent training · Fictional school records · December 2026 examples<br>Check the latest Microsoft release notes before making decisions.${offline?'<p>Browser storage unavailable. Keep this tab open.</p>':''}</footer>`
 if(route==='lesson'){visual();quiz()}
 for(let group of $$('.tablewrap'))if(group.scrollWidth>group.clientWidth){group.tabIndex=0;group.setAttribute('role','region');group.setAttribute('aria-label','Table · Scroll for additional columns')}
 if(route==='glossary')results(false)
 if(route==='brief')updateBrief()
 document.title=($('h1')?.innerText||'Training')+' · '+TRACK+' · Update Academy';document.body.dataset.size=S.font;main.focus({preventScroll:true});window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 let a=e.target.closest('a'),b=e.target.closest('button')
 if(a?.getAttribute('href')?.startsWith('#')){closePop();if(a.hash===location.hash){e.preventDefault();mobile(false);main.focus({preventScroll:true});window.scrollTo(0,0)}if(a.hash==='#content'){e.preventDefault();main.focus()}return}
 if(!b)return
 if(b.id==='menu'){if(innerWidth<=990)mobile(!document.body.classList.contains('open'));else{document.body.classList.toggle('wide');topbar()}return}
 let d=b.dataset,k=d.a
 if(d.jump!=null&&S.exam){S.exam.pos=+d.jump;save();routeTo();return}
 if(d.l!=null){let j=+d.l;levelOpen.has(j)?levelOpen.delete(j):levelOpen.add(j);renderOutline();$('[data-l="'+j+'"]').focus({preventScroll:true});return}
 if(d.m!=null){let i=+d.m;expanded=expanded===i?-1:i;renderOutline();$('[data-m="'+i+'"]').focus({preventScroll:true});return}
 if(d.term!=null)return term(+d.term)
 if(d.point!=null){point=+d.point;visual();$('[data-point="'+point+'"]').focus({preventScroll:true});return}
 if(d.answer!=null)return record(+d.answer)
 if(d.qi!=null){qi=+d.qi;quiz(true);return}
 switch(k){
 case 'closeMenu':mobile(false);break
 case 'close':closePop();break
 case 'find':pop('Search the course',findBox());results(true);$('#query').focus();break
 case 'notes':notebook();break
 case 'exportTalks':exportTalks();break
 case 'export':download('Academy-notes.txt',sec.map((s,i)=>S.notes[i]||saved(i)?s.title+'\n'+(S.notes[i]||'')+'\n'+s.refs.map(k=>refs[k].join(' · ')).join('\n')+'\n':'').filter(Boolean).join('\n'));break
 case 'listen':listen();break
 case 'mark':S.marks=saved(idx)?S.marks.filter(i=>i!==idx):[...S.marks,idx];b.setAttribute('aria-pressed',saved(idx));b.innerHTML=I('mark',20,saved(idx));toast(saved(idx)?'Saved to notebook':'Bookmark removed');save();break
 case 'font':S.font=(S.font+1)%3;document.body.dataset.size=S.font;save();break
 case 'retry':delete S.answers[idx+'.'+qi].pick;save();quiz(true);break
 default:toolsClick(b)
 }
})
document.addEventListener('input',e=>{let el=e.target;if(el.id==='query'||el.id==='gquery')results(el.id==='query');else if(el.dataset.note!=null){S.notes[el.dataset.note]=el.value;save()}else toolInput(el)})
$('#shade').onclick=()=>mobile(false)
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&document.body.classList.contains('open')){const links=$$('#outline a,#outline button');if(e.shiftKey&&e.target===links[0]){e.preventDefault();links.at(-1).focus()}else if(!e.shiftKey&&e.target===links.at(-1)){e.preventDefault();links[0].focus()}}if(e.key==='Escape'&&!dlg.open&&document.body.classList.contains('open'))mobile(false);if(e.key==='/'&&!document.body.classList.contains('open')&&!/TEXTAREA|INPUT|SELECT/.test(e.target.tagName)&&!dlg.open){e.preventDefault();$('[data-a=find]').click()}})
window.addEventListener('hashchange',routeTo)
window.addEventListener('resize',()=>{if(innerWidth>990&&document.body.classList.contains('open'))mobile(false)})
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue)return
 try{const other=JSON.parse(e.newValue);if(!other?.answers||!other.briefs||!other.notes||!Array.isArray(other.marks))return
 const last=S.last; S=other;S.last=last;renderOutline()
 if(route==='lesson'){quiz();let b=$('[data-a=mark]');b.setAttribute('aria-pressed',saved(idx));b.innerHTML=I('mark',20,saved(idx))}
 if(route==='exam'||route==='progress')routeTo()
 }catch{}
})
