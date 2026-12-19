let ticker,remaining=120
const labs={
 0:['Try the checkout app','Scan a book before and after the fix. Change the label to see when the error disappears.',[['Label',['0042','0071','1042']],['App rule',['Treat as quantity','Keep as text']]],([a,b])=>[b==='Keep as text'?a:String(+a),b==='Keep as text'?'Every character survives. The catalog can look up the book.':a[0]==='0'?'A quantity loses its leading zeros. This lookup fails.':'This label works even with the bug. Testing 1042 alone would miss it.']],
 1:['Will the package fit?','The installer needs 5 GB of temporary disk space.',[['Free disk',['2 GB','5 GB','8 GB']],['RAM',['8 GB','16 GB','32 GB']]],([a,b])=>[parseInt(a)<5?'Short by 3 GB':'Space check passed',b+' of RAM is working memory. Only the free drive space satisfies this test. Other prerequisites still apply.']],
 7:['Decode an OS build','Compare three Windows 11 standard builds from December 10, 2026.',[['Base build',['26100','26200','26300']]],([a])=>[a+'.10251','Windows 11 '+({26100:'24H2',26200:'25H2',26300:'26H2'})[a]+' · KB5143579. The same revision appears on different releases. Check the edition separately.']],
 19:['Which package needs a restart?','Assume a supported and eligible device during a hotpatch month.',[['Baseline',['Current','Missing']],['Other installer',['Idle','Restart pending']]],([a,b])=>[a==='Missing'||b!=='Idle'?'Restart needed':'No restart indicated',a==='Missing'?'The baseline must be installed and restarted before the hotpatch. Check all other installers as well.':b==='Idle'?'The qualifying hotpatch can take effect in memory.':'The Windows hotpatch can succeed while another package still needs a reboot.']],
 26:['Who owns the runtime fix?','A security fix was applied to the shared modern .NET installation.',[['Application',['Timetable','Map','Library']]],([a])=>a==='Timetable'?['Shared runtime','Check that the app starts with a compatible patched runtime.']:a==='Map'?['Bundled runtime','Get the publisher’s updated app package. The shared installation does not replace this copy.']:['.NET Framework','Check the applicable Framework update and restart state separately.']],
 43:['Move the offer date','Suppose publication is Monday and all other requirements are met.',[['Deferral',['0 days','1 day','3 days']],['Device returns',['Monday','Friday']]],([a,b])=>[b==='Friday'?'Friday':['Monday','Tuesday','','Thursday'][parseInt(a)],'Earliest discovery in this simplified example. The PC must be online and scan. A deadline is a separate policy.']],
 49:['Predict the update path','Assume licensed x64 clients, supported versions, an effective hotpatch policy and no other blocking conditions.',[['VBS',['Running','Off','Unknown']],['Month',['Hotpatch','Baseline']]],([a,b])=>[b==='Baseline'||a==='Off'?'Expect a full update':a==='Unknown'?'Collect more evidence':'Hotpatch possible',b==='Baseline'?'The baseline establishes a new foundation and needs a restart.':a==='Off'?'The VBS requirement is unmet. Check the standard update result.':a==='Unknown'?'A blank value cannot establish eligibility.':'Verify the current baseline and actual installation. An offer alone cannot prove success.']],
 56:['Change the denominator','Keep 76 verified installations and four failures. Change the number without a current result.',[['Unknown',['20','10','0','40']]],([a])=>[(7600/(80+Number(a))).toFixed(1)+'% overall','76 of '+(80+Number(a))+' targeted devices are verified. Among 80 reporting outcomes, the rate stays at 95%.']],
 79:['Trace the December releases','Switch between two documented Windows 11 25H2 paths. These are release records, independent of installation history.',[['Path',['Hotpatch','Standard']],['Date',['Dec 8','Dec 10','Dec 11','Dec 14']]],([a,b])=>{
 let j=['Dec 8','Dec 10','Dec 11','Dec 14'].indexOf(b),k=a==='Hotpatch'?j*2:j*2+1
 return [['26200.10185','26200.10248','26200.10187','26200.10251','26200.10188','26200.10253','26200.10191','No paired entry'][k],k===7?'The December 14 startup release in this exercise is for the hotpatch path.':('KB'+[5135659,5135566,5143587,5143579,5143900,5143899,5144098][k]+' · '+['Monthly security update','IIS security correction','Bluetooth calling correction','Limited startup correction'][j]+'. Check device history separately.')]
 }]
}
function lab(i){
 let a=labs[i];if(!a)return ''
 return `<div class="lab"><div class="vishead">${I('lab')}Hands-on practice</div><h2>${a[0]}</h2><p>${a[1]}</p>${a[2].map(([t,opts],j)=>`<fieldset><legend>${t}</legend>${opts.map((s,k)=>`<label><input type="radio" name="v${j}" value="${s}" ${k===0?'checked':''}><span>${s}</span></label>`).join('')}</fieldset>`).join('')}<div class="display" aria-live="polite">${calc(a,a[2].map(x=>x[1][0]))}</div></div>`
}
function calc(a,v){let [t,s]=a[3](v);return `<strong>${esc(t)}</strong>${esc(s)}`}
const briefFields=[
 ['Opening message','What changed this month and what decision do you need?','message end types'],
 ['Products and versions','Name editions, affected components, OS builds, KBs and CVEs. Include Windows and .NET separately.','build msrc fxrel dotReleases netpolicy'],
 ['Impact and urgency','Explain exposure, service disruption, known issues and what is still uncertain.','health kev oob'],
 ['Delivery and restart plan','Identify servicing paths, prerequisites, pilot group, restart needs and fallback.','hp restart ring exp catalog'],
 ['Evidence','Confirm the reporting tool is approved for your cloud. Give counts, denominators, result times, and what remains unverified.','report wufb'],
 ['Decision and follow-up','State a recommendation, decision owner, stop condition and next checkpoint.','pilot kir'],
 ['Source notes','Record the titles, URLs, publication dates and when you checked them. Recheck for revisions before presenting.','msrc build message']
]
const example=[
 'On December 10 we need a decision on expanding the school deployment. The Windows release addresses a security issue affecting Internet Information Services, or IIS.',
 'Our Windows 11 Enterprise 25H2 machines show KB5143587 on the hotpatch path and KB5143579 on the standard path. Both address CVE-2026-105519. We still need evidence for the separate .NET Framework correction, KB5137282.',
 'We need to confirm where IIS is enabled and exposed. One pilot PC cannot run the exam application. The cause is still under investigation.',
 'Confirm baseline and eligibility. Plan a restart for the standard update and check every other package for pending restarts. Preserve the pilot evidence and prepare an approved recovery option.',
 'At 14:00 UTC we have verified 200 of 240, or 83.3%. Ten failed and thirty have no current result. The pilot reached 39 of 40, but the critical workflow failed.',
 'Hold expansion. The app owner will retest the affected model. Endpoint operations will reconcile missing reports. The change lead will reassess both conditions at 15:00 UTC.',
 ['k3','k4','dotKB'].map((k,i)=>'December '+(i===2?8:10)+', 2026 · '+refs[k].join(' · ')).join('\n')+'\nExample checked December 19, 2026.'
]
const prompts=[
 ['Why can two builds both be protected?','Name the precise vulnerability, version and both applicable KBs. Show dated installation evidence. Different servicing paths can share a fix.'],
 ['Why is a hotpatched machine asking to restart?','Check the baseline and independent installers such as .NET Framework or drivers. Show which package requested it.'],
 ['Can we tell leadership we are 95% complete?','State the numerator, full target population, reporting population and missing results. In the example, 95.2% among reporters is 83.3% overall.'],
 ['What decision would change if a new OOB appears?','Read the affected products, symptoms, fixes and delivery channels. Reassess exposed groups and the pilot before changing the plan.'],
 ['What happens if the exam app fails tomorrow?','Name the stop condition, investigation owner, recovery authority, required retest and next reporting time.'],
 ['What source supports that claim?','Cite the dated Microsoft article and its applicable row. Separately cite the device observation proving implementation.']
]
let sample=false
function notes(){return sample?example:S.briefs[month]||[]}
function brief(){
 return `<span class="kicker">Monthly practice</span><h1>Briefing room</h1><p>Turn this month’s release notes into a two-minute explanation for a change board or conference audience. Use the sources below to research a new month yourself.</p>
 <img class="hero" src="conference.webp" alt="An IT speaker presents to colleagues.">
 ${collectedTalks()}
 ${monthlyPlan()}
 <details class="guide"><summary>How to research a new month</summary>
 <p><b>Start with the release table.</b> Pick one supported Windows version and edition you manage. Find the rows published this month. Record the date, KB, complete build and whether you are looking at a hotpatch or a standard update. Check for later out-of-band entries before presenting.</p>
 ${external(refs.build)}${external(refs.hp)}
 <p><b>Open the KB.</b> Read the affected versions, improvements, known issues, installation channels and prerequisites. Follow the security guide for the relevant vulnerability. Say who could be affected and what evidence would establish actual exposure.</p>
 ${external(refs.msrc)}${external(refs.message)}
 <p><b>Check .NET separately.</b> Match the Framework KB to the Windows release and installed Framework versions. For modern .NET, identify the runtime release and whether each app uses a shared installation or carries its own copy. Look for a publisher update for bundled runtimes.</p>
 ${external(refs.fxrel)}${external(refs.dotReleases)}
 <p><b>Compare release facts to device evidence.</b> Separate outcomes into verified, failed and unknown. Record the observation time and test one critical workflow. A Microsoft article establishes what was published. Your report establishes what you could verify locally.</p>
 ${external(refs.report)}
 <h3>Make it understandable to two audiences</h3>
 <p><b>Leadership</b> · “We verified the fix on 200 of 240 computers. We paused expansion because the exam app failed on one pilot machine. Our next decision is at 15:00 UTC.”</p>
 <p><b>Technical audience</b> · “The two 25H2 paths cover the same IIS issue. We matched 26200.10187 and 26200.10251 to the December 10 articles. We still need separate .NET Framework evidence.”</p>
 <p>Those are examples from the December exercise. Replace every number and date with verified evidence for the month you choose. If a detail is unknown, say who will check and when you will follow up.</p>
 </details>
 <div class="line tabs"><button data-a="draft" aria-pressed="${!sample}">My monthly brief</button><button data-a="example" aria-pressed="${sample}">December example</button></div>
 ${sample?'<p>December 10, 2026 · 14:45 UTC briefing using the fictional 14:00 inventory and the exam failure just reported. The Practitioner capstone adds a later 15:10 file. Your draft stays separate.</p>':`<label>Reporting month<input type="month" id="month" value="${esc(month)}"></label><p class="meta">Each month has its own draft in this browser. Use fictional or approved public data. No live tenant connection.</p>`}
 ${sample?'':ledger()}<div class="briefcount"></div>
 ${briefFields.map(([t,h,keys],i)=>`<section class="draft"><h2>${t}</h2><p>${h}</p>${sample?`<p class="insight preserve">${esc(example[i])}</p>`:`<textarea data-field="${i}" aria-label="${t}" rows="3" maxlength="4000">${esc(notes()[i])}</textarea>`}
 <details><summary>Research links</summary>${keys.split(' ').map(k=>external(refs[k])).join('')}</details></section>`).join('')}
 <div class="line below"><button class="btn" data-a="present">Rehearse talk</button><button class="secondary" data-a="download">Export speaker notes</button></div>
 <h2>Questions from the audience</h2><p>Answer aloud before you reveal the points to cover.</p>${prompts.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`
}
function updateBrief(){
 let wordCount=notes().slice(0,6).join(' ').trim().split(/\s+/).filter(Boolean).length;let n=briefFields.filter((_,i)=>notes()[i]?.trim()).length;$('.briefcount').innerHTML=`<progress max="7" value="${n}" aria-label="Briefing sections filled"></progress><small>${n} of 7 sections drafted · ${wordCount} spoken word${wordCount===1?'':'s'}</small>`
}
function present(){
 if(!notes().some(t=>t?.trim()))return toast('Draft your opening or try the December example.')
 clearInterval(ticker);remaining=120
 pop('Rehearsal',`<div class="line timer"><strong id="clock">2:00</strong><button class="btn" data-a="clock">Start timer</button><button data-a="restart">Reset</button></div><p>Deliver the message aloud. This timer uses no microphone.</p>${briefFields.slice(0,6).map(([t],i)=>`<h3>${t}</h3><p class="preserve">${esc(notes()[i]?.trim()||'Add this point before presenting.')}</p>`).join('')}<h3>Self-review</h3>${['I explained the change without unexplained acronyms.','I named a source and separated it from device evidence.','I covered restarts, risks and unknowns.','I requested a decision and set the next checkpoint.'].map(t=>`<label class="tick"><input type="checkbox">${t}</label>`).join('')}`)
}
function clock(){
 let b=$('[data-a=clock]')
 if(b.textContent==='Pause'){clearInterval(ticker);b.textContent='Resume';return}
 if(!remaining)remaining=120
 let end=Date.now()+remaining*1000;b.textContent='Pause'
 clearInterval(ticker);function tick(){remaining=Math.max(0,Math.ceil((end-Date.now())/1000));$('#clock').textContent=Math.floor(remaining/60)+':'+pad(remaining%60);if(!remaining){b.textContent='Start again';clearInterval(ticker)}}
 tick();ticker=setInterval(tick,250)
}
dlg.addEventListener('close',()=>clearInterval(ticker))
const checks=IS_PRO?boardItems:[
 ['At 14:00, how many PCs have a verified Windows fix?','200 of 240, including the pilot','239 of 240 after counting pilot successes again','210 of 240 because failures reported in','Add 87 hotpatch and 113 standard successes. The pilot is already included.'],
 ['A colleague wants to show 95.2% on the main slide. Which caption is accurate?','200 of 210 devices with known outcomes','200 of 240 targeted devices','39 of 40 pilot computers','95.2% excludes 30 unknown outcomes. Show overall coverage of 83.3% alongside it.'],
 ['Minute 45 · SIM-003 now fails the exam app. What should happen?','Hold expansion, preserve both results and test the app','Expand because 39 of 40 is above the threshold','Subtract one verified OS result and keep rolling out','The pilot cleared 95%, but an essential workflow failed. This does not reverse the confirmed Windows installation or establish its cause.'],
 ['Minute 75 · The desired expedite target is unavailable. What can the team promise?','A review of documented delivery alternatives and affected devices','An enforced out-of-band deployment through the missing target','Identical service support in every government cloud','Confirm approval, supported routes and eligibility. No evidence here establishes the comparison site’s capabilities.'],
 ['Minute 120 · The app owner proposes a fix. Who can reopen deployment?','The authorized lead after a matching retest and renewed gate review','Anyone who sees the vendor’s new release notice','The pilot group automatically when the fix is proposed','A proposed repair needs a successful test on the affected configuration and a new review of both conditions.'],
 ['What belongs in the final risk statement?','Track 10 failures, 30 unknowns and .NET evidence separately','Treat every unreported device as failed and combine both products','Close the Framework ticket from the two Windows package IDs','Check Framework inventory independently. An absent report cannot distinguish failure from delayed reporting.']
]
function capDone(){return (!IS_PRO||!!S.work?.[100]?.pass)&&checks.every((_,i)=>S.tasks[i]===1)}
function capstone(){
 if(IS_PRO)return board()
 let i=checks.findIndex((_,j)=>S.tasks[j]!==1)
 return `<span class="kicker">Capstone · Fictional district</span><h1>Should the rollout continue?</h1><p>You lead a Windows 11 Enterprise 25H2 deployment on December 10, 2026. The board requires at least 95% pilot success and no unresolved critical workflow failure. The pilot is part of the fleet. A separate government site is outside these counts.</p>
 <div class="tablewrap"><table><caption>Windows fix status at 14:00 UTC</caption><thead><tr><th>Group</th><th>Verified</th><th>Failed</th><th>Unknown</th></tr></thead><tbody>${[['Pilot · hotpatch',20,0,0],['Pilot · standard',19,1,0],['Other · hotpatch',67,3,10],['Other · standard',94,6,20]].map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div><p><a href="inventory.csv" download>Download the 240-device exercise inventory</a></p>
 <p>Windows targets are KB5143587 and KB5143579. All .NET Framework results are unverified. Each decision reveals the next part of the case.</p>
 ${checks.map((q,j)=>j<i||i<0?`<details><summary>${I('check')} ${q[0]}</summary><p>${q[1]}. ${q.at(-1)}</p></details>`:'').join('')}
 <section id="decision">${i<0?`<h2>Case complete</h2><p>Prepare a two-minute briefing on the hold decision. Identify the owner, next checkpoint, risks and missing evidence.</p><a class="btn" href="#brief">Open briefing room</a> <a class="secondary" href="#exam">Final assessment</a>`:`<span class="kicker">Decision ${i+1} of 6</span><h2>${checks[i][0]}</h2>${options(checks[i],99+i*31,undefined,true).replaceAll('data-ex=','data-cap=')}<div role="status" id="capmsg"></div>`}</section>
 <details><summary>Review original releases</summary>${['k3','k4','dotKB'].map(k=>external(refs[k])).join('')}</details>`
}
function mix(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function newExam(){
 let order=examPlan()
 S.exam={order,picks:[],pos:0,seed:Math.floor(Math.random()*20000)}
 save();routeTo()
}
function exam(){
 let x=S.exam,last=S.scores.at(-1)
 if(!x)return `<span class="kicker">Cumulative review</span><h1>Final assessment</h1><p>Answer 100 questions covering all seven units. Each of the 84 sections contributes one question. The other 16 are ${IS_PRO?'new scenarios drawn from a separate bank of 28 cases':'module cases selected across the course'}. You need 85 correct to pass. This self-study review is untimed and saves after each answer. Explanations appear after submission.</p>
 ${last?`<div class="insight"><h2>${last.score} / 100 · ${last.score>=85?'Passed':'Keep practicing'}</h2>First result ${S.scores[0].score}%. Best result ${Math.max(...S.scores.map(s=>s.score))}%. ${S.scores.length} attempt(s).</div>${unitScores(last)}
 ${last.missed.length?`<h2>Review missed questions</h2>${last.missed.map(([i,j,v])=>{let q=examItem(i,j);return `<details><summary>${esc(q[0])}</summary><p>You chose ${esc(q[v])}</p><b>${esc(q[1])}</b><p>${esc(q.at(-1))}</p>${j===3?[i-2,i-1,i].map(card).join(''):card(i)}</details>`}).join('')}`:''}`:''}
 <div class="line below"><button class="btn" data-a="beginExam">${last?'Start another attempt':'Start assessment'}</button><a href="#progress">My progress</a></div>`
 let k=x.pos,[i,j]=x.order[k],q=examItem(i,j),n=x.picks.filter(Boolean).length
 return `<span class="kicker">Final assessment · ${n} answered</span><h1>Question ${k+1} of 100</h1><progress value="${n}" max="100" aria-label="Questions answered"></progress>${examJump(x)}<h2>${esc(q[0])}</h2>${options(q,k*37+x.seed,x.picks[k],true)}
 <div class="line below"><button data-a="prev" ${!k?'disabled':''}>Previous</button><button class="btn" data-a="next" ${!x.picks[k]?'disabled':''}>${k<99?'Next question':'Finish review'}</button></div>
 ${n===100?'<button class="secondary" data-a="submit">Submit all answers</button>':''}<p><a href="#progress">Save & leave</a></p>`
}
function submitExam(){
 let x=S.exam;if(!x||x.order.length!==100||x.order.some((_,k)=>!x.picks[k]))return
 let missed=x.order.flatMap(([i,j],k)=>x.picks[k]===1?[]:[[i,j,x.picks[k]]])
 let units=levels.map((_,u)=>{let total=x.order.filter(([i])=>Math.floor(i/12)===u).length;return [total-missed.filter(([i])=>Math.floor(i/12)===u).length,total]});S.scores.push({score:100-missed.length,missed,units});delete S.exam;save();routeTo()
}
function certificate(){
 if(!eligible()||!S.student)return progress()
 return `<article class="certificate">${I('cert',70)}<span class="kicker">Microsoft Update Academy · ${TRACK}</span><h1>Certificate of completion</h1><h2>${esc(S.student)}</h2><p>Completed the 28-module independent training course on Windows updates, .NET servicing and enterprise deployment, including the practical case and cumulative review.</p><b>${esc(S.issued)} · Best score ${Math.max(...S.scores.map(x=>x.score))}%</b><p class="meta">Self-study completion record. No Microsoft endorsement, professional credential or identity verification.</p></article><button data-a="print" class="btn">Print certificate</button>`
}
function toolInput(el){
 if(el.closest('.lab'))$('.display').innerHTML=calc(labs[route==='lab'?49:idx],$$('.lab input:checked').map(e=>e.value))
 if(el.dataset.field!=null){(S.briefs[month]??=[])[+el.dataset.field]=el.value;save();updateBrief()}
}
document.addEventListener('change',e=>{if(e.target.id==='month'&&/^\d{4}-\d\d$/.test(e.target.value)){month=e.target.value;S.month=month;save();routeTo()}})
function toolsClick(b){
 let d=b.dataset,x=S.exam
 if(d.cap){
  if(IS_PRO&&!S.work?.[100]?.pass)return
  let i=checks.findIndex((_,j)=>S.tasks[j]!==1)
  if(d.cap!=='1'){$('#capmsg').innerHTML=`<p class="feedback warn">${checks[i].at(-1)} Try again.</p>`;return}
  S.tasks[i]=1;save();main.innerHTML=capstone();$('#decision').insertAdjacentHTML('afterbegin',`<p class="feedback good" role="status">${checks[i].at(-1)}</p>`);$('#decision').setAttribute('tabindex','-1');$('#decision').focus({preventScroll:true});$('#decision').scrollIntoView({block:'center'});return
 }
 if(d.ex&&x){x.picks[x.pos]=+d.ex;save();let open=$('.jump').open;main.innerHTML=exam();$('.jump').open=!!open;$('[data-ex="'+d.ex+'"]').focus({preventScroll:true});return}
 switch(d.a){
 case 'draft':case 'example':sample=d.a==='example';routeTo();$('.tabs').scrollIntoView();$('.tabs [aria-pressed=true]').focus({preventScroll:true});break
 case 'present':present();break
 case 'clock':clock();break
 case 'restart':present();break
 case 'download':download('Update-brief-'+(sample?'sample':month)+'.txt',`Microsoft updates · ${sample?'December 2026 · School exercise':month}\n\n`+briefFields.map(([t],i)=>t+'\n'+(notes()[i]||'To research')).join('\n\n')+(sample?'':ledgerExport()));break
 case 'beginExam':newExam();break
 case 'prev':case 'next':if(d.a==='next'&&x.pos===99){if(x.picks.filter(Boolean).length===100){toast('Review your answers or submit below.');$('[data-a=submit]').focus();return}x.pos=x.order.findIndex((_,i)=>!x.picks[i])}else x.pos+=d.a==='next'?1:-1;save();routeTo();break
 case 'submit':submitExam();break
 case 'cert':if(!eligible())return;if(!$('#student').value.trim())return toast('Enter a name first.');S.student=$('#student').value.trim();S.issued??=new Date().toLocaleDateString('en-US',{dateStyle:'long'});save();location.hash='#cert';break
 case 'print':window.print();break
 }
}
routeTo()
