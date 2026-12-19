'use strict'
const IS_PRO=new URLSearchParams(location.search||'').get('track')!=='foundations'
const TRACK=IS_PRO?'Practitioner':'Foundations'
const LESSONS=IS_PRO?{...PRO,refs:{...DATA.refs,...PRO.refs}}:DATA
function trackLink(){return `<div class="tracks" aria-label="Course level"><a href="./" ${IS_PRO?'aria-current="true"':''}>Practitioner</a><a href="?track=foundations" ${IS_PRO?'':'aria-current="true"'}>Foundations</a></div>`}
const releases=[
 [8,'Monthly security release',['5135659','10185','k1'],['5135566','10248','k2'],'Both paths have a monthly release. A completed December 8 deployment alone cannot establish that the later IIS correction is installed.'],
 [10,'Security OOB · IIS',['5143587','10187','k3'],['5143579','10251','k4'],'Both articles address CVE-2026-105519. A rule requiring revision 10251 across both paths would flag a device on the correct hotpatch. Verify the applicable path and completed result.'],
 [11,'Nonsecurity OOB · Bluetooth',['5143900','10188','more79'],['5143899','10253','k6'],'The symptom is hands-free calling. A successful pairing test alone cannot demonstrate recovery. Check both call directions on affected hardware.'],
 [14,'Hotpatch OOB · Startup',['5144098','10191','k7'],null,'This release addresses a startup issue on a limited set of devices. An installed cumulative fix can include earlier corrections without a separate installation event for every earlier release.']
]
function ribbon(n=1){
 const [date,title,h,std,detail]=releases[n]
 function lane(a,i){
  let row=a||releases[2][3]
  return `<div class="lane"><div>${I(i?'device':'shield',21)} ${i?'Standard':'Hotpatch'}</div><strong>26200.${row[1]}</strong><a target="_blank" rel="noopener noreferrer" href="${refs[row[2]][1]}">KB${row[0]} ${I('source',15)}</a><small>${!a?'Dec 11 reference · no new entry':'Published Dec '+date}</small></div>`
 }
 return `<div class="timelinehead"><b>Windows 11 · 25H2</b><span>December 2026</span></div>
 <div class="dates" aria-label="Choose a publication date">${releases.map(([day],j)=>`<button data-date="${j}" aria-pressed="${n===j}">Dec ${day}</button>`).join('')}</div>
 <div aria-live="polite"><h2>${title}</h2><div class="lanes">${lane(h,0)}${lane(std,1)}</div><p>${detail}</p></div>
 <details><summary>What about .NET Framework?</summary><p>Track <a href="${refs.dotKB[1]}" target="_blank" rel="noopener noreferrer">KB5137282 ${I('source',14)}</a> separately for applicable 25H2 systems. It addresses CVE-2026-142748. Match installed Framework components, installation result and any restart requirement. This Windows build comparison cannot answer that ticket.</p></details>`
}
function exhibits(){
 let v=sec[idx].viz
 return `<div class="line"><span class="vishead">${I('search',18)} Inspect the evidence</span><small>Select a record</small></div>
 <div class="artifacts">${v.map(([label,value],i)=>`<button data-point="${i}" aria-pressed="${point===i}"><span>${esc(label)}</span><strong>${esc(value)}</strong>${I('down',17)}</button>${i===point?`<div class="interpret" aria-live="polite">${esc(v[i][2])}</div>`:''}`).join('')}</div>`
}
function conversation(i){
 let [prompt,model]=sec[i].brief
 return `<section class="defend"><div class="vishead">${I('mic',18)} Defend your decision</div><h2>${esc(prompt)}</h2><p class="meta">Give a concise answer aloud or draft it below. Keep real device and user details out of your response.</p>
 <textarea aria-label="My briefing response" data-response="${i}" maxlength="2800" rows="3" placeholder="State your conclusion, cite the evidence, then name the next action.">${esc(S.practice[i])}</textarea>
 <details><summary>Compare with a sample response</summary><p>${esc(model)}</p><small>Self-review · Could a colleague verify your claim and tell when to revisit it?</small></details></section>`
}
function proMaterials(i){
 const pics={6:6,7:7,9:9,11:11,12:12,14:14,15:15,16:16,18:18,22:22,24:24,25:25,26:26,39:39,42:42,48:48,64:64,79:79}
 return `${pics[i]?`<details class="referencepic"><summary>${I('book',18)} Review the illustrated example</summary>${diagram(i)}</details>`:''}
 ${i===83?`<img src="conference.webp" class="hero" alt="An endpoint specialist presenting a decision to other administrators.">`:''}
 ${i===0||i===78?`<section class="timeline" id="release">${ribbon(i===78?0:1)}</section>`:''}`
}
function proLesson(i,pars){
 return `<div class="text">${pars[0]}${i===0?proMaterials(i):''}${pars[1]}</div>
 <div id="visual" class="provis"></div>
 <div class="text">${pars.slice(2).join('')}</div>
 ${i!==0?proMaterials(i):''}${i===43?enforcement():''}${[7,19,26,49,56].includes(i)?`<details><summary>${I('lab',18)} Change assumptions in a worked example</summary>${lab(i)}</details>`:''}
 ${consoleExample(i)}${workshop(i)}${conversation(i)}`
}
const drills={
 11:['Reconstruct an installation across time zones','The district reports as of 14:20 UTC. Use the given offsets for this exercise. A restarted device counts only with a subsequent successful result for the target. Which devices qualify at the cutoff?',
 [['East · UTC−5','09:12 restart','09:21 success'],['Central · UTC+1','15:09 restart','15:15 success'],['West · UTC−8','06:00 restart','06:17 success'],['Island · UTC+9','23:15 restart','No fresh result']],
 ['Device','Local event','Local verification'],[['Verified PCs',2,'Central and West verified at 14:15 and 14:17 UTC. East verified one minute after the reporting cutoff.'],['Minutes past cutoff for East',1,'09:21 at UTC−5 converts to 14:21 UTC.']], 'Report the snapshot as of 14:20. Preserve the late observation in the next report instead of changing history.'],
 20:['Audit a build-based detection rule','A dashboard accepts every 25H2 revision at or above 10251 as proof of the IIS fix and rejects all lower values. Use only the December 10 records below. Count a false positive only when the dashboard says verified but the fix is confirmed absent. Keep unconfirmed installs separate.',
 [['Hotpatch · 10187','183','Complete'],['Standard · 10251','201','Complete'],['Standard · 10248','13','Complete'],['Hotpatch · 10185','3','Complete']],
 ['Path and revision','PCs','Status'],[['False negatives',183,'Revision 10187 includes the target fix in the hotpatch channel. The blanket rule rejects all 183.'],['Verified coverage (%)',96,'Count 183 + 201 of the 400 devices, then multiply by 100.']], 'For this date, the dashboard understated coverage by 45.75 percentage points. For a new month, rebuild the mapping from current source articles and applicable supersedence.'],
 26:['Count workload exposure, not PCs','Each of 120 computers runs all three applications. All shared modern .NET runtimes have been patched and the timetable app now loads the fixed runtime. The publisher has updated the private bundle on 75 PCs. Framework evidence is available on 90 PCs. Use application instances as the unit.',
 [['Timetable','Shared runtime','120 verified'],['Maps','Private bundle','75 verified'],['Library','Framework','90 verified']],
 ['App','Dependency','Result'],[['Unverified application instances',75,'The gaps are 45 map installations and 30 Framework-dependent installations.'],['Minimum PCs with a gap',45,'If all 30 Framework gaps fall inside the 45 bundle gaps, only 45 distinct PCs need attention.'],['Maximum PCs with a gap',75,'If the gaps are disjoint, 45 + 30 distinct PCs need verification.']], 'A device-level join resolves the overlap. A working app does not prove a vulnerable dependency was updated.'],
 53:['Check a pilot expansion gate','Only distinct pilot devices count. Local rules require at least 97% verified across the pilot, at least 95% in every region, and zero critical workflow failures. Missing results stay in scope. Assume all workflow tests passed.',
 [['Americas','184 of 188','0 failures'],['Europe','96 of 100','0 failures'],['Pacific','11 of 12','0 failures']],
 ['Region','Verified','Critical tests'],[['Overall verified (%)',97,'291 of 300 devices have current verified results.'],['Regions below their gate',1,'Pacific is at 11 of 12, or 91.7%. The aggregate hides that gap.'],['Additional Pacific successes needed',1,'Twelve of twelve is the first whole-device result above 95% in this small cohort.']], 'Hold expansion under this policy. Confirm the last result and repeat the gate review after material changes.'],
 59:['Separate failure rate from missing evidence','Four hundred managed PCs are targeted. A full download is insufficient to close the change. Use each row as a mutually exclusive current state.',
 [['Verified','322','Current'],['Install error','14','Current'],['Restart pending','24','Current'],['No recent check-in','40','Stale']],
 ['Status','Devices','Evidence'],[['Verified coverage (%)',80.5,'322 divided by all 400 targeted PCs.'],['PCs with final outcomes',336,'Only 322 successes and 14 failed installations have a final outcome.'],['Unresolved or stale PCs',64,'Pending restart and stale records total 24 + 40.']], 'An installation error needs diagnosis. A missing observation needs a fresh report. A pending restart requires a separate follow-up.'],
 68:['Deduplicate exposure before briefing','A scoped risk review covers three overlapping lists of device IDs. All 18 exposed machines are in the 60-device affected population. A second team flags 11 critical machines within those 60. Six are in both priority groups.',
 [['Affected','60','Unique IDs'],['Externally exposed','18','Priority A'],['Critical service','11','Priority B'],['Both priority groups','6','Overlap']],
 ['Population','Count','Meaning'],[['Unique priority devices',23,'Add 18 and 11, then remove the six duplicated device IDs.'],['Remaining affected devices',37,'All 60 remain in scope. 60 minus 23 need handling outside the priority cohort.']], 'Severity, exposure and service criticality carry different information. Keep a plan for both groups even when the first window has limited capacity.'],
 77:['Reconcile overlapping inventory pages','A reporting job received three successful pages after one retry. Treat the last column as IDs seen on any earlier successful page. The approved target inventory has 500 IDs. All returned IDs are in scope and unique within each page.',
 [['Page one','200','0'],['Page two','200','7'],['Page three','105','3']],
 ['Response','Rows','Repeats'],[['Distinct device IDs',495,'505 rows minus ten repeats equals 495 distinct returned identities.'],['Target IDs unobserved',5,'500 targets minus 495 observed IDs.'],['Inventory coverage (%)',99,'495 / 500 measures collection coverage, independently of patch state.']], 'A complete sequence of responses still needs reconciliation to the approved inventory. Record missing IDs and avoid labeling this percentage patch compliance.']
}
function grid(head,rows){return `<div class="tablewrap"><table><thead><tr>${head.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(el=>`<td>${esc(el)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function fields(i,qs){
 return `<form data-drill="${i}"><div class="metrics">${qs.map(([q],j)=>`<label>${esc(q)}<input aria-label="${esc(q)}" type="text" inputmode="decimal" maxlength="12" name="answer${j}" value="${esc(S.work?.[i]?.entries?.[j])}" autocomplete="off"></label>`).join('')}</div><button type="submit" class="secondary">Check calculations</button><div role="status" class="mathFeedback">${S.work?.[i]?.pass?'<b>Verified</b> · '+esc(drills[i][5]):''}</div></form>`
}
function workshop(i){
 let a=drills[i];if(!a)return ''
 return `<section class="workshop"><span class="vishead">${I('grid',18)} Field exercise · Fictional data</span><h2>${esc(a[0])}</h2><p>${esc(a[1])}</p>${grid(a[3],a[2])}${fields(i,a[4])}</section>`
}
function gradeDrill(i,entries){
 let a=drills[i],correct=a[4].map(([label,n],j)=>{let s=(entries[j]||'').trim().replace(/%$/,'');return /^\d+(\.\d+)?$/.test(s)&&Math.abs(Number(s)-n)<.00001})
 return {pass:correct.every(Boolean),entries,html:correct.map((ok,j)=>`<p class="feedback ${ok?'good':'warn'}"><b>${esc(a[4][j][0])} · ${ok?'Correct':'Recheck'}</b><br>${esc(a[4][j][2])}</p>`).join('')+(correct.every(Boolean)?`<p>${esc(a[5])}</p>`:'')}
}
document.addEventListener('submit',e=>{
 let f=e.target;if(f.dataset.drill==null)return
 e.preventDefault()
 let i=+f.dataset.drill,values=[...new FormData(f).values()],result=gradeDrill(i,values)
 S.work??={};if(!S.work[i]?.pass||result.pass)S.work[i]={pass:result.pass,entries:values};save()
 f.querySelector('.mathFeedback').innerHTML=result.html+(!result.pass&&S.work[i]?.pass?'<p>Practice only. Your previous pass is saved.</p>':'')
 if(i===100&&result.pass&&!$('#continueDecision')){
  f.insertAdjacentHTML('afterend','<button id="continueDecision" class="btn" data-final="1">Continue to the board decision</button>')
 }
})
document.addEventListener('input',e=>{
 let el=e.target
 if(el.dataset.response!=null){S.practice[el.dataset.response]=el.value;save()}
 if(el.form?.dataset.drill!=null){el.form.querySelector('.mathFeedback').textContent='';$('#continueDecision')?.remove()}
})
document.addEventListener('click',e=>{
 let d=e.target.closest('button')?.dataset;if(!d)return
 if(d.date!=null){$('#release').innerHTML=ribbon(+d.date);$('[data-date="'+d.date+'"]').focus({preventScroll:true})}
 if(d.final){routeTo();$('#decision')?.setAttribute('tabindex','-1');$('#decision')?.focus({preventScroll:true});$('#decision')?.scrollIntoView({block:'center'})}
})
const updates=[
 ['SIM-040, SIM-108, SIM-215','Failed','Verified','15:01'],
 ['SIM-111 through 120','Unknown','Verified','15:03'],
 ['SIM-221, 222','Unknown','Verified','15:04'],
 ['SIM-223, 224','Unknown','Failed','15:05'],
 ['SIM-108 · replay','Failed','Verified','15:01'],
 ['SIM-003 · delayed','Verified','Failed','13:43'],
 ['SIM-991 · other site','Outside','Verified','15:08']
]
drills[100]=['Reconcile the 15:10 UTC handoff','Your base file has 240 distinct device IDs as of 14:00 UTC. At 15:10 a second file arrives. Use the latest observation per in-scope device, count each ID once, and keep application health separate. Repeated rows share an event ID. Treat all times as the same day.',updates,['Device IDs','At 14:00','New result','Observed UTC'],[
 ['Verified Windows fixes',215,'Three failed PCs recovered and twelve unknown PCs now have successful results. Discard the repeated SIM-108, stale SIM-003 event and out-of-scope SIM-991.'],
 ['Failed installations',9,'Remove recovered failures before adding the two newly observed failures.'],
 ['Unknown results',16,'Fourteen of the original thirty unknowns now have a result.'],
 ['Pilot successes',40,'Only SIM-040 changes the pilot total. A failed exam application is tracked separately.'],
 ['Fleet verified (%)',89.6,'Use all targeted devices as the denominator. Round to one decimal place.'],
 ['Reporting success (%)',96,'Divide verified by verified plus failed. Round to one decimal place.']
 ],'The fleet is still below 90% verified even though 96.0% of known outcomes succeeded. The remaining 16 devices need fresh observations.']
const boardItems=[
 ['The pilot now reports 40 of 40 Windows installations. SIM-003 fails the exam app after startup. What is the correct status for SIM-003 and the rollout?',
 'Preserve OS success, log a separate critical failure and hold expansion.',
 'Reclassify the Windows result as failed and schedule a reinstall in the next window.',
 'Remove SIM-003 from the pilot denominator and repeat the gate calculation.',
 'The gate checks service health independently of OS success. A different denominator hides the impact. A second install requires a diagnosis.'],
 ['Which observation would most strengthen a suspected link to the Windows release?',
 'Reproduce the error in an approved comparison with matching hardware, app version and policy, changing only the servicing state.',
 'Find a second affected device on another model with different app packaging and a similar install date.',
 'Confirm that the same KB was installed on every affected device without examining unaffected devices.',
 'A controlled comparison tests the competing explanation. A shared date or a common package cannot exclude an app or model effect.'],
 ['The app owner tests one revised package on a different model. A comparison site uses a separate government cloud. What can you recommend?',
 'Retest on the affected configuration, then reassess both gates and validate the other site’s service support independently.',
 'Restart this rollout for all systems matching the replacement model, then extend the same policy to the comparison site.',
 'Treat the app test as closure for the district, but delay the comparison site until its directory sync is current.',
 'The critical failure remains unresolved for the affected cohort. The second cloud needs its own capability and authorization review.'],
 ['The chair asks for a joint Windows and .NET compliance figure. The second export contains Windows results only. Which statement is defensible?',
 'Windows reached 215 verified. Joint coverage is unconfirmed until we match applicable Framework evidence by device.',
 'Joint coverage is 89.6% because the later IIS releases are cumulative and have a later date than the Framework release.',
 'Record joint compliance at 0% and categorize the 240 unreported Framework outcomes as failed installations.',
 'An absent Framework result means missing evidence. A Windows KB does not establish the applicable Framework fix. Verify both components and their completion states.']
]
function board(){
 const i=checks.findIndex((_,j)=>S.tasks[j]!==1),ready=S.work?.[100]?.pass
 return `<span class="kicker">Practitioner · Capstone</span><h1>Reconcile the rollout before the board meets</h1>
 <p>It’s December 10, 2026. This exercise branches from the 14:00 snapshot in Module 28. Use the new events below for this decision. You own the decision brief for Windows 11 Enterprise 25H2 across a fictional district. The board requires at least 95% verified in the pilot and zero unresolved critical workflow failures. A comparison site is outside the approved population.</p>
 <h2>14:00 UTC · Original snapshot</h2><p>KB5143587 and KB5143579 address the target IIS issue on different servicing paths. All Framework results are unverified. The pilot is part of the 240 machines.</p>
 ${grid(['Group','Verified','Failed','Unknown'],[['Pilot · hotpatch',20,0,0],['Pilot · standard',19,1,0],['Other · hotpatch',67,3,10],['Other · standard',94,6,20]])}
 <div class="downloads"><a href="inventory.csv" download>Original inventory (CSV)</a><a href="handoff.csv" download>Event file (CSV)</a></div>
 ${ready?`<details><summary>Reconciliation passed · View the arithmetic</summary>${grid(['Measure','Result','Reason'],drills[100][4])}<p>${esc(drills[100][5])}</p></details>`:`<p>Report percentages to one decimal place. Enter the number without a percent sign.</p>${workshop(100)}`}
 ${ready?`<h2>15:15 UTC · Board questions</h2>${checks.map((q,j)=>j<i||i<0?`<details><summary>${I('check')} ${esc(q[0])}</summary><p>${esc(q[1])} ${esc(q[4])}</p></details>`:'').join('')}
 <section id="decision">${i<0?`<h2>Decision record complete</h2><p>Brief the chair on the critical failure, the 16 unknowns and the separate Framework question. Name the investigator, the resumption criteria and a time for the next decision.</p>
 <details><summary>Compare with a 30-second brief</summary><p>Hold expansion. At 15:10 UTC, 215 of 240 PCs have the Windows correction, 9 failed and 16 remain unverified. The pilot reached 40 of 40, but its exam application failed on SIM-003. We have no joint Framework result yet. Endpoint operations will reconcile the gaps. The app owner will retest the affected model. The change lead will review both gates at 16:30 UTC.</p></details>
 <p><a href="#brief">Rehearse a new monthly briefing</a></p><a class="btn" href="#exam">Final assessment</a>`:`<span class="kicker">Decision ${i+1} of ${checks.length}</span><h2>${esc(checks[i][0])}</h2>${options(checks[i],87+49*i,undefined,true).replaceAll('data-ex=','data-cap=')}<div role="status" id="capmsg"></div>`}</section>`:''}
 <details><summary>Original releases</summary>${['k3','k4','dotKB'].map(k=>external(refs[k])).join('')}</details>`
}
function collectedTalks(){
 let entries=sec.flatMap((s,i)=>S.practice[i]?.trim()?[i]:[])
 if(!IS_PRO||!entries.length)return ''
 return `<details class="guide"><summary>Practice my ${entries.length} saved response${entries.length===1?'':'s'}</summary><p>Use these answers to rehearse follow-up questions. Check all dates, figures and references before using an answer in a new briefing.</p>${entries.map(i=>`<article class="definition"><a href="#lesson/${i}">${sec[i].id} · ${esc(sec[i].title)}</a><b>${esc(sec[i].brief[0])}</b><p class="preserve">${esc(S.practice[i])}</p></article>`).join('')}<button class="secondary" data-a="exportTalks">Export my responses</button></details>`
}
function exportTalks(){download('Briefing-practice.txt',sec.map((s,i)=>S.practice[i]?.trim()?[s.id+' · '+s.title,s.brief[0],S.practice[i],...s.refs.map(k=>refs[k].join(' · '))].join('\n'):'').filter(Boolean).join('\n\n'))}
function enforcement(){
 return `<section class="workshop" id="policyCalc"><div class="vishead">${I('clock',18)} Policy calculation</div><h2>Will the deadline land during an exam?</h2>
 <p>Use the separate Windows 11 25H2 quality deadline policy. The PC first discovers the release Monday at 09:00 UTC. The exam runs daily from 09:00 to 11:00 campus time. Assume no earlier restart and fixed UTC offsets.</p>
 <div class="sliders">${[['Deadline in days',1,5,2],['Grace in days',0,3,1],['Hours to pending restart',2,72,32],['Campus offset from UTC',-8,10,-8]].map(([t,min,max,val],i)=>`<label>${t}<output for="slider${i}">${val}</output><input id="slider${i}" type="range" min="${min}" max="${max}" step="1" value="${val}"></label>`).join('')}</div>
 <div id="policyClock" aria-live="polite">${formatClock(2,1,32,-8)}</div>
 <small>This models the enforcement boundary. Check the actual restart event separately. Offline time and an earlier restart can change the outcome.</small></section>`
}
function clockData(d,g,h,o){
 let deadline=9+d*24,grace=9+h+g*24,utc=Math.max(deadline,grace),local=utc+o
 return {deadline,grace,utc,local,overlap:local%24>=9&&local%24<11}
}
function formatClock(d,g,h,o){
 let {deadline,grace,utc,local,overlap}=clockData(d,g,h,o)
 const day=t=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][Math.floor(t/24)%7]+' '+pad(t%24)+':00'
 return `<div class="timeBars">${[['Discovery + deadline',deadline],['Pending + grace',grace]].map(([t,h])=>`<div>${t}<b>${day(h)} UTC</b></div><div class="meter"><div style="width:${(h-9)*100/144}%"></div></div>`).join('')}</div>
 <div class="feedback ${overlap?'warn':'good'}"><b>${day(local)} campus time</b> · ${day(utc)} UTC<br>${deadline===grace?'Both intervals end together.':grace>deadline?'The grace interval ends later.':'The discovery interval ends later.'} ${overlap?'The deadline falls inside the exam window.':'The deadline falls outside the exam window.'}</div>`
}
document.addEventListener('input',e=>{
 if(e.target.type==='range'&&e.target.closest('#policyCalc')){
  let values=$$('#policyCalc input').map(el=>{el.previousElementSibling.textContent=el.value;return Number(el.value)})
  $('#policyClock').innerHTML=formatClock(...values)
 }
})
const samples={
 3:['PowerShell',`Get-CimInstance -ClassName Win32_Service -Filter "Name='Spooler'" | Select-Object Name, State, StartMode, ProcessId`,'Name      State    StartMode   ProcessId\nSpooler   Stopped  Auto        0','Auto describes configuration. A stopped service with PID 0 has no current running process to inspect.'],
 4:['PowerShell',`Get-Process -Id 6120 -Module | Where-Object ModuleName -eq 'coreclr.dll' | Select-Object ModuleName, FileName`,'coreclr.dll   C:\\Program Files\\CampusReader\\coreclr.dll','The process loaded a private copy in this example. Match it to the publisher’s packaging and version evidence before closing the finding.'],
 5:['Command Prompt',`reg query HKLM\\Software\\CampusReader /v Version /reg:32\nreg query HKLM\\Software\\CampusReader /v Version /reg:64`,'32-bit    Version    REG_SZ    5.8\n64-bit    Version    REG_SZ    5.6','An inventory rule using a different registry view can report another version. Verify which view the vendor installer maintains.'],
 12:['Defender XDR · KQL',`DeviceTvmSoftwareVulnerabilities
| where CveId == "CVE-2026-105519"
| project DeviceId, DeviceName, SoftwareName, SoftwareVersion, RecommendedSecurityUpdateId`,'3 software findings · 2 distinct DeviceId values','For a count of distinct service identities, replace the project line with “| distinct DeviceId | count”. Resolve duplicate physical identities separately.'],
 21:['Command Prompt · elevated inspection',`DISM /Online /Get-Packages | findstr /i "ServicingStack"`,'…ServicingStack…26100.9971…','This filtered excerpt identifies a candidate stack version. Inspect its package state in the full listing before marking the prerequisite satisfied.'],
 24:['.NET CLI',`dotnet --list-runtimes`,'Microsoft.NETCore.App 8.0.12 [C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App]\nMicrosoft.NETCore.App 8.0.14 [C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App]','Two hypothetical installed runtime versions tell you what this host can see. Check the application configuration and actual running process before deciding which one is active. Use the current support policy to identify patch targets.'],
 25:['PowerShell',`Get-ItemPropertyValue -LiteralPath 'HKLM:\\SOFTWARE\\Microsoft\\NET Framework Setup\\NDP\\v4\\Full' -Name Release`,'533509','The value is consistent with .NET Framework 4.8.1 on Windows 11 25H2. It cannot confirm a particular monthly security correction.'],
 26:['PowerShell',`Get-Process -Id 4820 -Module | Where-Object ModuleName -eq 'coreclr.dll' | Select-Object ModuleName, FileName`,'coreclr.dll   D:\\SchoolApps\\Inventory\\coreclr.dll','The module came from an application directory. Investigate the vendor build. Replacing only the centrally installed runtime may leave the running copy untouched.'],
 27:['PowerShell',`Get-MpComputerStatus | Select-Object AMRunningMode, AMProductVersion, AMEngineVersion, AntivirusSignatureVersion, AntivirusSignatureLastUpdated`,'AMRunningMode                    Passive\nAntivirusSignatureLastUpdated    12/10/2026 09:05','A fresh signature timestamp cannot establish which product supplies primary real-time protection. Correlate with the operating mode and device policy.'],
 36:['Command Prompt',`dsregcmd /status`,'AzureAdJoined    YES\nEnterpriseJoined NO\nDomainJoined     YES\nDeviceAuthStatus SUCCESS','This supports a hybrid-joined directory identity. Inspect the managed-device record separately for enrollment and recent contact.'],
 60:['PowerShell',`Get-WinEvent -LogName System -MaxEvents 50 | Select-Object TimeCreated, Id, ProviderName`,'Newest event  09:36 UTC\nOldest event  09:12 UTC\nIncident      08:50 UTC','The sample begins after the incident. An empty match in these 50 rows cannot rule out an earlier failure.'],
 62:['Command Prompt · elevated inspection',`DISM /Online /Cleanup-Image /CheckHealth`,'No component store corruption detected.','The status check found no existing corruption flag. It does not examine every file or establish why a specific package failed.'],
 74:['PowerShell',`Get-DeliveryOptimizationStatus`,'Peer bytes     125 MB to 165 MB\nHTTP bytes     440 MB to 500 MB','For this single job the interval contains 40 MB from peers and 60 MB from HTTP. Cumulative totals would produce a different ratio.']
}
function consoleExample(i){
 if(!samples[i])return ''
 let [shell,cmd,result,why]=samples[i]
 return `<section class="inspector"><div class="line"><b>${esc(shell)}</b><small>Read-only example</small></div><pre><code>${esc(cmd)}</code></pre><small>Illustrative output · abbreviated</small><pre class="record">${esc(result)}</pre><details><summary>How would you interpret it?</summary><p>${esc(why)}</p></details></section>`
}
