'use strict'
const investigations=[
 [79,'Two PCs, one security objective','An administrator proposes flagging every 25H2 computer below 26200.10251. Review the Intune inventory and the local update records for December 10 before approving that rule.',
 [['EDU-101','26200.10187','Windows 11 Enterprise 25H2 · x64\nDecember 8     KB5135659 · completed\nDecember 10    KB5143587 · hotpatch active\nFramework      No result'],
 ['EDU-102','26200.10251','Windows 11 Enterprise 25H2 · x64\nDecember 8     KB5135566 · completed\nDecember 10    KB5143579 · restart completed\nFramework      No result'],
 ['Release notes','IIS security fix','Both December 10 packages list CVE-2026-105519. No historic eligibility or policy snapshot was retained. The separate Framework target is KB5137282.']],
 ['What can you certify?','Both PCs have the IIS correction. Keep Framework open and investigate the cause of the split.','Count EDU-102 only. The lower revision fails the minimum even on the other path.','Count both for IIS and report that EDU-102 was excluded from the hotpatch policy.','Package history confirms coverage. Neither the larger number nor the standard package explains why the devices diverged.'],
 'Ask for effective policy, baseline and restart evidence, licensing and virtualization-based security status as of the offer. A present-day setting cannot reconstruct the past on its own.'],
 [19,'A restart with no obvious owner','A help desk ticket says “Hotpatch rebooted our lab.” You have three extracts from a test PC. Determine what to put in the incident note.',
 [['Windows','09:12 · Active','October baseline confirmed and restarted. Today’s eligible hotpatch completed in memory. No restart was requested by this package.'],['Framework','09:18 · Pending','A separate .NET Framework package completed its online phase. The package log requests a restart to complete servicing.'],['System','09:33 · Restart','Last boot observed at 09:33. The initiating process record has not been collected. No fresh Framework verification is available.']],
 ['Which incident note is supported?','Framework required a restart. Its completion and the actual restart initiator still need verification.','The most recent installation must have initiated the restart. Close both records.','A boot after hotpatch proves it fell back to conventional servicing. Reassign the policy.','A pending requirement, an initiator and a completed installation are different observations.'],
 'Correlate the initiating event with the same device and time window, then verify the Framework package and critical application after boot.'],
 [26,'Vendor remediation under review','A publisher marks its mapping application fixed. The district has already serviced shared .NET. Decide whether the ticket can close for the library and mapping tools.',
 [['Host','Updated shared runtime','Both devices have the approved shared runtime. The approved build is labeled R2 in this fictional exercise. R1 lacks the fix.'],['Library','Process 4408','Restarted after maintenance. Loaded coreclr.dll from the shared runtime directory. File inventory matches R2.'],['Mapping','Process 5320','Loaded coreclr.dll from the app directory. File inventory matches R1. The publisher has released a new bundle, but the deployment report only shows Assigned.']],
 ['What remains?','Verify rollout of the new mapping bundle, restart the app and confirm which runtime loads.','Use the shared runtime inventory as the completion record for both apps.','Record the bundled copy as current because a newer release is assigned to this group.','The mapping process still uses its application-local runtime. An assignment is intent. The file and process samples establish the actual dependency.'],
 'Record the publisher version, deployment success, loaded runtime and a functional test. Keep Framework servicing separate.'],
 [43,'Two campuses, one restart policy','A testing coordinator wants one safe window for two campuses. Both use the same Windows 11 quality deadline configuration. Use fixed offsets and assume no earlier restart.',
 [['Policy','2 days + 1 day','Deadline is two days after discovery. Grace is one day after a pending restart. Use the later of those boundaries. Tests run daily from 09:00 to 11:00 local time.'],['Device clocks','UTC observations','Both devices discover the release on Monday at 09:00 UTC. Both first require a restart on Tuesday at 17:00 UTC.'],['Campus clocks','Local offsets','Pacific campus · UTC−8\nCentral campus · UTC−6\nThe exam ends at 11:00 exactly.']],
 ['Where does the enforcement boundary intersect testing?','Pacific only. The later boundary is Wednesday 17:00 UTC.','Both campuses. The effective deadline is Wednesday 09:00 local time.','Neither campus. The effective deadline is Thursday 09:00 UTC.','Wednesday 09:00 UTC is earlier than the end of grace. At 17:00 UTC the local times are 09:00 and 11:00. Only the former is inside the window.'],
 'Arrange and verify earlier authorized restarts. The calculated boundary is a planning input. Actual enforcement can differ if a machine is offline.'],
 [52,'The green dashboard','The regional lead wants to expand an update this afternoon. Apply the agreed gates to the pilot inventory. Missing devices stay in scope.',
 [['Decision rule','Before expansion','At least 96% of the entire pilot must be verified. Each region must reach at least 90%. No critical workflow may be unresolved.'],['Inventory','100 in scope','East    88 verified of 90 · two offline\nWest     8 verified of 10 · two offline\nNo duplicate IDs or out-of-scope devices.'],['Service checks','Passed','All required exam and accessibility workflows passed in both regions. The dashboard includes only devices with final outcomes.']],
 ['What is the smallest change that could satisfy the gate?','Verify one additional West device while preserving the other results and service checks.','Verify one additional East device to lift overall coverage above 96%.','Expand immediately. All reporting machines succeeded and the workflow passed.','Overall coverage is 96%. West is 80%. One more West success raises it to 90% and the total to 97%.'],
 'Record each denominator. Investigate the other missing observations even after the change lead approves the next wave.'],
 [63,'Is the update responsible?','A school reports that printing stopped after maintenance. A proposed emergency action would reverse the Windows update everywhere. Review the matched tests first.',
 [['Initial report','6 failures','Six of 120 patched devices show the same symptom. All six use printer model P and driver X. The other 114 devices have a different configuration.'],['Matched tests','Same model and app','Controlled test on P with driver X\nBefore Windows update    0 failures of 6\nAfter Windows update     6 failures of 6\nNo other change was recorded.'],['Second test','Driver Y','With the Windows update retained, a supported alternate driver Y passes all six tests on P. No results exist for other driver and model combinations.']],
 ['Which action best fits the evidence?','Hold the affected configuration and validate the alternative under change control.','Conclude every Windows installation is defective and remove the package fleetwide.','Release to all users because the reported failure rate is only five percent.','All six devices in the affected configuration failed. The matched test supports an interaction and the alternate driver suggests a narrower response.'],
 'Document the tested combination and the limitations of a small sample. Verify printing and security state together before resuming that group.'],
 [77,'Reconcile the board packet','The director wants one number for devices meeting both the Windows and Framework objectives. Every PC in this fictional cohort requires both fixes.',
 [['Inventory','60 unique PCs','The signed target inventory contains 60 IDs. Each coverage report has been deduplicated and matched to the target as of the same UTC cutoff.'],['Windows','56 verified','Four unverified IDs\nE-03    E-12    E-16    E-40'],['Framework','55 verified','Five unverified IDs\nE-03    E-10    E-12    E-17    E-45']],
 ['How many devices can you verify for both?','53 of 60. Seven distinct devices have an evidence gap.','51 of 60. Subtract all nine unverified entries separately.','55 of 60. Use the smaller product total for joint coverage.','E-03 and E-12 appear in both lists. Four plus five minus two gives seven unique gaps. The other 53 have both results.'],
 'State 88.3% jointly verified and assign the seven gaps for follow-up. Keep missing results distinct from confirmed installation failures.']
]
function labPasses(){return investigations.filter((_,i)=>S.cases?.[i]?.passed).length}
function fieldLab(i){
 const [lessonIndex,title,story,files,q,action]=investigations[i],status=S.cases?.[i]||{},seen=status.seen||[],current=status.current??0,all=seen.length===files.length
 let prior=false
 try{prior=!!JSON.parse(localStorage.getItem('updateacademy.practice.v1'))?.passed?.[3]}catch{}
 return `<span class="kicker">Field lab · ${labPasses()} of 7 solved</span><h1>${esc(title)}</h1>
 <p>${esc(story)}</p>
 <div class="caseList" aria-label="Investigations">${investigations.map((v,j)=>`<a href="#lab/${j}" aria-label="${j+1}. ${esc(v[1])}${S.cases?.[j]?.passed?' · solved':''}" ${i===j?'aria-current="step"':''}>${S.cases?.[j]?.passed?I('check',16):j+1}</a>`).join('')}</div>
 <p class="meta">Investigation ${i+1} of 7 · Simulated records only. Open each record to unlock the decision.</p>
 <section class="folder"><div class="caseTabs">${files.map(([t,l],j)=>`<button data-file="${j}" data-investigation="${i}" aria-pressed="${j===current&&seen.includes(j)}">${seen.includes(j)?I('check',16):I('notes',16)} ${esc(t)}</button>`).join('')}</div>
 <div aria-live="polite" class="fileView">${seen.length?`<b>${esc(files[current][1])}</b><div class="preserve">${esc(files[current][2])}</div>`:`<b>Evidence folder</b><p>Select the first record above. Look for what changed, when it changed and what is still unknown.</p>`}</div><small>${seen.length} of ${files.length} records inspected</small></section>
 ${all?`<section id="fieldDecision" tabindex="-1"><h2>${esc(q[0])}</h2>${options(q,5029+91*i,status.pick).replaceAll('data-answer=',`data-investigation="${i}" data-verdict=`)}
 ${status.pick?`<div class="feedback ${status.pick===1?'good':'warn'}" role="status">${status.pick===1?'Correct. ':'Reconsider. '}${esc(q.at(-1))}</div>${status.pick===1?`<h3>What to do next</h3><p>${esc(action)}</p>${i===0?lab(49):''}<button class="secondary" data-investigation="${i}" data-verdict="0">Practice again</button> <a class="btn" href="${i<6?'#lab/'+(i+1):'#capstone'}">${i<6?'Next investigation':'Open the capstone'}</a>`:`<button class="secondary" data-investigation="${i}" data-verdict="0">Try again</button>`}`:''}</section>`:''}
 <details class="reading"><summary>Review the lesson and sources</summary>${card(lessonIndex)}${sec[lessonIndex].refs.map(k=>external(refs[k])).join('')}</details>
 <h2>All investigations</h2>${investigations.map(([n,title],j)=>`<a class="rowlink" href="#lab/${j}">${I(S.cases?.[j]?.passed?'check':'lab',18)}${esc(title)}</a>`).join('')}
 ${prior?'<p class="meta">Previous two-device practice completed. Your earlier record is preserved separately.</p>':''}<p class="below"><a href="#course">Return to my lesson</a></p>`
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button'),d=b?.dataset
 if(d?.investigation==null)return
 let i=+d.investigation
 S.cases??={};let v=S.cases[i]??={seen:[]}
 if(d.file!=null){v.current=+d.file;if(!v.seen.includes(v.current))v.seen.push(v.current)}
 if(d.verdict!=null){v.pick=+d.verdict||undefined;if(v.pick===1)v.passed=true}
 save()
 const y=window.scrollY
 routeTo();window.scrollTo(0,y)
 if(d.file!=null)$('[data-file="'+v.current+'"]').focus({preventScroll:true})
 else {let el=$('#fieldDecision');el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
})
const ledgerFields=['Product, release and edition','Path or runtime','KB and full build / version','CVE or issue','Published / revised','Restart and prerequisites','Evidence and open actions','Source URL and date checked']
function monthlyPlan(){
 const plan=[
 ['Before release','Confirm inventory, authority and pilot criteria.',36,41,51],
 ['Release day','Match the KB, CVE and build. Check .NET separately.',7,13,26],
 ['Pilot window','Verify restart timing, test workflows and reconcile failures.',43,52,56],
 ['After rollout','Recheck OOB notices, revisions and unresolved devices.',69,80,83]]
 return `<details class="guide plan"><summary>${I('calendar',18)} Monthly checklist${sample?'':' · '+plan.filter((_,i)=>S.plan?.[month]?.[i]).length+' of 4'}</summary>
 <p>Use this sequence every month and repeat the relevant checks when an out-of-band release appears. Open a lesson for the reasoning behind each step.</p>
 ${plan.map(([label,t,...ids],j)=>`<section><label class="tick">${sample?'':`<input type="checkbox" data-task="${j}" ${S.plan?.[month]?.[j]?'checked':''}>`}<b>${label}</b></label><p>${t}</p><div>${ids.map(i=>`<a href="#lesson/${i}">${esc(sec[i].title)}</a>`).join('')}</div></section>`).join('')}</details>`
}
function ledgerRow(row,j){
 return `<fieldset class="releaseRow"><legend>Release ${j+1}</legend><div class="releaseFields">${ledgerFields.map((t,k)=>`<label>${t}<textarea rows="2" data-release="${j}" data-cell="${k}" maxlength="1500">${esc(row[k])}</textarea></label>`).join('')}</div></fieldset>`
}
function ledger(){
 let rows=S.ledger?.[month]||[[]]
 return `<details class="guide" id="releaseLog"><summary>${I('grid',18)} Monthly release log</summary>
 <p>Keep a separate record for each Windows path, Framework package or modern .NET runtime. Use the original Microsoft references in the research guide. These are your own entries, saved in this browser and included with exported speaker notes. Use practice data only.</p>
 <div id="logRows">${rows.map(ledgerRow).join('')}</div><button class="secondary" data-a="addrow">Add another release</button></details>`
}
function ledgerExport(){
 let rows=(S.ledger?.[month]||[]).filter(r=>r?.some(v=>v?.trim()))
 return rows.length?'\n\nRELEASE LOG · '+month+'\n\n'+rows.map((r,j)=>'Release '+(j+1)+'\n'+ledgerFields.map((t,k)=>t+' · '+(r[k]?.trim()||'Unverified')).join('\n')).join('\n\n'):''
}
document.addEventListener('input',e=>{
 let el=e.target,d=el.dataset
 if(d.release!=null){S.ledger??={};let set=S.ledger[month]??=[[]];(set[d.release]??=[])[d.cell]=el.value;save()}
 if(d.task!=null){S.plan??={};(S.plan[month]??={})[d.task]=el.checked;save();$('.plan summary').innerHTML=I('calendar',18)+' Monthly checklist · '+Object.values(S.plan[month]).filter(Boolean).length+' of 4'}
})
document.addEventListener('click',e=>{
 if(e.target.closest('button')?.dataset.a!=='addrow')return
 S.ledger??={};let set=S.ledger[month]??=[[]]
 set.push([]);save()
 $('#logRows').insertAdjacentHTML('beforeend',ledgerRow([],set.length-1))
 $('#logRows fieldset:last-child textarea').focus()
})
function reviewList(){
 let difficult=sec.flatMap((s,i)=>questions(i).some((q,j)=>getA(i,j)&&getA(i,j).first!==1)?[i]:[])
 let pending=sec.flatMap((s,i)=>done(i)?[]:[i])
 return `<h2>Where to focus</h2><details><summary>Unfinished sections · ${pending.length}</summary>${pending.map(card).join('')||'<p>All sections and module cases are complete.</p>'}</details>
 <details><summary>Review first attempts · ${difficult.length} sections</summary><p>These sections include a question you originally missed. Revisit the evidence and explain your reasoning in your own words.</p>${difficult.map(card).join('')}</details>`
}
function examItem(i,j){return j===3?PRO.transfer[Math.floor(i/3)]:questions(i)[j]}
function examPlan(){
 let order=sec.map((s,i)=>[i,Math.random()<.5?0:1])
 const clusters=mix([0,1,2,3,4,5,6])
 clusters.forEach((u,k)=>mix([0,1,2,3]).slice(0,k<2?3:2).forEach(m=>order.push([u*12+m*3+2,IS_PRO?3:2])))
 return mix(order)
}
function examJump(x){
 return `<details class="jump"><summary>Review answers and jump to a question</summary><p class="meta">Filled numbers have an answer. Your current question has a border.</p><div>${x.order.map((_,k)=>`<button data-jump="${k}" ${x.pos===k?'aria-current="step"':''} class="${x.picks[k]?'filled':''}" aria-label="Question ${k+1}, ${x.picks[k]?'answered':'unanswered'}">${k+1}</button>`).join('')}</div></details>`
}
function unitScores(a){
 if(!a.units)return ''
 return `<details><summary>Results by unit</summary>${a.units.map(([n,total],j)=>`<div class="line"><b>${esc(levels[j])}</b><span>${n} / ${total}</span></div><progress value="${n}" max="${total}" aria-label="${esc(levels[j])}"></progress>`).join('')}</details>`
}
