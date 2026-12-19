/* Unified Microsoft Update Academy practical exercises.
 * Original simulation data preserved from tools.js, fieldwork.js, operations.js, training.js and practitioner.js.
 * Every exercise uses existing course source keys. All inputs are local simulations; no device, registry, network or tenant operation executes.
 */
const MUA_PRACTICALS = (() => {
"use strict";
const catalogue = Array.from({length:29},()=>[]);
const add=(x)=>catalogue[x.module].push(x);
const choices=[
  {
    "module": 1,
    "id": "foundation-case-1",
    "lessonIndex": 2,
    "title": "Why did staging stop?",
    "description": "Atlas has 16 GB of RAM, 2 GB of free disk and a successful download. This exercise needs 5 GB of free staging space.",
    "choices": [
      "Flag the storage shortfall",
      "Order additional RAM"
    ],
    "correct": "Flag the storage shortfall",
    "explanation": "The exercise needs 3 GB more disk space. Memory does not add storage. Evidence to collect: Disk selected with a 3 GB gap; Rerun clears the space check only; Offline retry classified separately. Follow-up: Set the network offline before a new download. Explain why extra free space cannot complete that transfer.",
    "reflection": [
      {
        "prompt": "Which resource retains the package after shutdown?",
        "model": "The drive retains it. RAM is temporary."
      },
      {
        "prompt": "Does 6 GB free prove installation succeeded?",
        "model": "Only the simulated capacity check passed. Confirm installation and any restart separately."
      }
    ],
    "sources": [
      "intro",
      "types",
      "flow",
      "hardware",
      "memory",
      "k3",
      "k4",
      "dotKB",
      "build",
      "hp",
      "more76",
      "about",
      "logs"
    ]
  },
  {
    "module": 2,
    "id": "foundation-case-2",
    "lessonIndex": 5,
    "title": "The silent printer",
    "description": "Two apps fail to print. The mock spooler service is stopped, the driver is listed and a configuration value says automatic startup.",
    "choices": [
      "Investigate the stopped service",
      "Change registry values first"
    ],
    "correct": "Investigate the stopped service",
    "explanation": "The observed service state explains a shared failure more directly than startup intent. Evidence to collect: Shared dependency located; State distinguished from configuration; One-app variant narrowed without edits. Follow-up: Only one app now fails. Inspect that app’s queue before blaming the shared service.",
    "reflection": [
      {
        "prompt": "Can a driver be in user mode?",
        "model": "Yes. Driver type and design determine its execution context."
      },
      {
        "prompt": "Does automatic startup prove the service is running?",
        "model": "No. Check live state and correlate service events with the failure time."
      }
    ],
    "sources": [
      "kernel",
      "memory",
      "flow",
      "service",
      "pro36",
      "pro12",
      "more77",
      "dotDep",
      "pro18",
      "netpolicy",
      "reg",
      "logs",
      "pro37",
      "pro27",
      "pro38"
    ]
  },
  {
    "module": 3,
    "id": "foundation-case-3",
    "lessonIndex": 8,
    "title": "Match the right row",
    "description": "One ticket reads 26100.10251. Another reads 26200.10251. Both are Windows 11 Enterprise on the standard path as of December 10.",
    "choices": [
      "Keep separate release families",
      "Merge by matching revision"
    ],
    "correct": "Keep separate release families",
    "explanation": "The devices map to 24H2 and 25H2 respectively even though KB5143579 lists both. Evidence to collect: Both families matched; Full builds linked to KB5143579; Edition and as-of date recorded. Follow-up: Replace Enterprise with Pro on the older release. Recheck support for the same date without changing the build.",
    "reflection": [
      {
        "prompt": "Which field resolves 24H2 versus 25H2 here?",
        "model": "The base build distinguishes the families. Confirm against release information."
      },
      {
        "prompt": "Can an OS build alone prove support?",
        "model": "No. The edition, servicing channel and evaluation date can change the answer."
      }
    ],
    "sources": [
      "acronyms",
      "about",
      "build",
      "life",
      "hardware",
      "k4",
      "h1dec",
      "hp",
      "k3",
      "hpbase",
      "kb517",
      "hold",
      "feature"
    ]
  },
  {
    "module": 4,
    "id": "foundation-case-4",
    "lessonIndex": 11,
    "title": "Reconstruct the morning",
    "description": "At 09:00 a scan finds an update. Download finishes at 09:08. At 09:21 installation requires restart. The dashboard refreshed at 09:10.",
    "choices": [
      "Record pending restart at 09:21",
      "Declare success from the download"
    ],
    "correct": "Record pending restart at 09:21",
    "explanation": "The transfer finished. The installation explicitly requires another step. Evidence to collect: Ordered timeline; Pending state retained until verification; Report age annotated. Follow-up: Remove the restart evidence and explain which completion claim must be withdrawn.",
    "reflection": [
      {
        "prompt": "Does a scan prove content was downloaded?",
        "model": "No. Look for transfer completion tied to that update."
      },
      {
        "prompt": "What resolves an old dashboard entry?",
        "model": "Collect a newer device result and compare it with a refreshed report for the same device and update."
      }
    ],
    "sources": [
      "flow",
      "hold",
      "types",
      "logs",
      "wsus",
      "hp",
      "ps",
      "report",
      "build",
      "k2",
      "k4",
      "about"
    ]
  },
  {
    "module": 5,
    "id": "foundation-case-5",
    "lessonIndex": 14,
    "title": "Build an evidence chain",
    "description": "A ticket lists CVE-2026-105519, Windows 11 25H2 and no servicing path. The device has no installation evidence attached.",
    "choices": [
      "List both candidates pending device evidence",
      "Treat the CVE as an installed KB"
    ],
    "correct": "List both candidates pending device evidence",
    "explanation": "The vulnerability ID names the problem. It does not select a package or attest installation. Evidence to collect: Correct CVE linked to both KBs; Path and install state unresolved; Framework tracked independently. Follow-up: A second ticket concerns .NET Framework. Separate it even if the release dates overlap.",
    "reflection": [
      {
        "prompt": "What does a KB number identify here?",
        "model": "A Microsoft article documenting the release, not a device’s installation event."
      },
      {
        "prompt": "What allows you to close a remediation ticket?",
        "model": "Confirm applicability and collect device evidence of an effective fix or documented superseding release."
      }
    ],
    "sources": [
      "msrc",
      "cve",
      "k3",
      "pro2",
      "pro3",
      "k4",
      "build",
      "dotKB",
      "fxpatch",
      "pro17"
    ]
  },
  {
    "module": 6,
    "id": "foundation-case-6",
    "lessonIndex": 17,
    "title": "Sort the release queue",
    "description": "A fixes security issues on the same version. B is an optional early look at reliability changes. C changes the target from 24H2 to 25H2.",
    "choices": [
      "Classify B as a preview",
      "Classify B as a feature upgrade"
    ],
    "correct": "Classify B as a preview",
    "explanation": "A preview lets testers see fixes early. The scenario specifies no version change. Evidence to collect: Three cards routed correctly; Pilot scope justified; OOB and security labels combined. Follow-up: Add a security fix published outside the schedule and assign both timing and purpose labels.",
    "reflection": [
      {
        "prompt": "Can an OOB release be cumulative?",
        "model": "Yes. Timing and included content describe different properties."
      },
      {
        "prompt": "What proves a feature upgrade in this exercise?",
        "model": "The target Windows version changed. A changed interface alone would be insufficient."
      }
    ],
    "sources": [
      "kb517",
      "types",
      "feature",
      "k2",
      "k4",
      "pro33",
      "oob",
      "build",
      "hp",
      "k3",
      "k6"
    ]
  },
  {
    "module": 7,
    "id": "foundation-case-7",
    "lessonIndex": 20,
    "title": "Plan a maintenance window",
    "description": "A qualifying laptop completes an October baseline, then receives a November hotpatch. A separate driver update remains pending restart.",
    "choices": [
      "Keep the driver restart on the plan",
      "Cancel every restart for the quarter"
    ],
    "correct": "Keep the driver restart on the plan",
    "explanation": "The hotpatch avoids its own restart. It does not finish an unrelated driver installation. Evidence to collect: Baseline restart placed; Two restart scopes distinguished; Unknown baseline triggers verification. Follow-up: Remove baseline confirmation. Block the prediction until eligibility and actual offer are checked.",
    "reflection": [
      {
        "prompt": "Is an OOB necessarily a full update?",
        "model": "No. KB5143587 is an OOB hotpatch."
      },
      {
        "prompt": "Why schedule a baseline restart?",
        "model": "The baseline establishes the required servicing state. A later hotpatch does not replace that task."
      }
    ],
    "sources": [
      "hp",
      "hpbase",
      "types",
      "build",
      "kb517",
      "restart",
      "more78",
      "k3",
      "dotKB",
      "k4",
      "oob",
      "k6",
      "more79",
      "pro16"
    ]
  },
  {
    "module": 8,
    "id": "foundation-case-8",
    "lessonIndex": 23,
    "title": "Assemble an offline chain",
    "description": "A synthetic Catalog note says target T needs checkpoint B, which needs A. The image contains neither checkpoint. Packages match its architecture.",
    "choices": [
      "Queue A, B, then T",
      "Install T alone because it is cumulative"
    ],
    "correct": "Queue A, B, then T",
    "explanation": "Cumulative content does not waive the explicit checkpoint dependencies in this note. Evidence to collect: Ordered chain accepted; Missing B diagnosed; Already-present A recognized. Follow-up: Mark A present on the image and compute the remaining required set.",
    "reflection": [
      {
        "prompt": "What does an SSU maintain?",
        "model": "The mechanism that services Windows components."
      },
      {
        "prompt": "Why can manual work differ from Windows Update?",
        "model": "The managed channel resolves applicable checkpoints. A manual operator must inspect and satisfy documented prerequisites."
      }
    ],
    "sources": [
      "ssu",
      "flow",
      "k4",
      "pro15",
      "types",
      "cp",
      "k3",
      "pro34",
      "pro35",
      "oob",
      "catalog"
    ]
  },
  {
    "module": 9,
    "id": "foundation-case-9",
    "lessonIndex": 26,
    "title": "Three apps, three checks",
    "description": "Payroll uses .NET Framework 4.8. A viewer uses a shared modern runtime. An inventory tool ships its own runtime. Only the Windows OS KB is confirmed.",
    "choices": [
      "Verify the vendor bundle separately",
      "Close all three after the OS update"
    ],
    "correct": "Verify the vendor bundle separately",
    "explanation": "A bundled runtime travels with its application. The OS KB also does not establish Framework coverage. Evidence to collect: Framework history requested; Shared runtime inventoried; Bundled runtime assigned to vendor. Follow-up: Replace the inventory tool with a vendor build that bundles a fixed runtime. Request version evidence and an app smoke test.",
    "reflection": [
      {
        "prompt": "Does a user need an SDK to run every .NET app?",
        "model": "No. The SDK is for development. Runtime requirements depend on deployment."
      },
      {
        "prompt": "Why could a patched computer still carry a vulnerable runtime?",
        "model": "An app may contain a private copy. Inspect its manifest and vendor release evidence."
      }
    ],
    "sources": [
      "netintro",
      "net",
      "more80",
      "netpatch",
      "pro5",
      "pro6",
      "dotDep",
      "managedRuntime",
      "dotKB",
      "fx",
      "k4",
      "fxpatch",
      "pro7",
      "net35Win11",
      "dotReleases",
      "pro4",
      "pro18"
    ]
  },
  {
    "module": 10,
    "id": "foundation-case-10",
    "lessonIndex": 29,
    "title": "The green dashboard",
    "description": "All sites have current Windows builds. At noon, East last received intelligence 3 hours ago and West 36 hours ago. The local exercise limit is 24 hours.",
    "choices": [
      "Investigate West’s update source",
      "Declare both sites protected"
    ],
    "correct": "Investigate West’s update source",
    "explanation": "West exceeds the exercise limit despite the matching Windows builds. Evidence to collect: West correctly flagged; Source problem isolated; Offline device tagged unknown. Follow-up: Make one client last seen a week ago. Split stale telemetry from fresh evidence of outdated intelligence.",
    "reflection": [
      {
        "prompt": "What consumes security intelligence?",
        "model": "The antivirus engine uses it for detection."
      },
      {
        "prompt": "Is 24 hours a universal Microsoft requirement here?",
        "model": "No. The threshold belongs to the exercise. Use the organization’s approved objective in practice."
      }
    ],
    "sources": [
      "def",
      "more81",
      "pro0",
      "report",
      "pro1",
      "more82",
      "trouble"
    ]
  },
  {
    "module": 11,
    "id": "foundation-case-11",
    "lessonIndex": 32,
    "title": "One dock loses video",
    "description": "A candidate driver is approved for model A in the vendor note. The fleet contains A and B laptops with visually identical docks. Only A has been tested.",
    "choices": [
      "Limit approval to matched hardware",
      "Approve by dock appearance"
    ],
    "correct": "Limit approval to matched hardware",
    "explanation": "A shared accessory does not prove driver compatibility across host hardware. Evidence to collect: Hardware scope correct; Resume failure stops expansion; B requires independent validation. Follow-up: Vendor evidence for B arrives. Start a separate test instead of assuming A results transfer.",
    "reflection": [
      {
        "prompt": "Is firmware always a normal application?",
        "model": "No. Firmware operates on hardware even when delivered in a Windows package."
      },
      {
        "prompt": "What should a pass record contain?",
        "model": "Model and version plus a successful functional test after the required restart or resume."
      }
    ],
    "sources": [
      "more83",
      "more84",
      "driver",
      "kernel",
      "pro24",
      "pro23",
      "uefi",
      "more85",
      "more86",
      "boot",
      "pro21",
      "pro22",
      "pilot",
      "auto"
    ]
  },
  {
    "module": 12,
    "id": "foundation-case-12",
    "lessonIndex": 35,
    "title": "Same build, different deadlines",
    "description": "As of December 18, 2026, two general availability 24H2 PCs run Pro and Enterprise respectively. Neither has an exceptional support arrangement.",
    "choices": [
      "Check the edition-specific dates",
      "Give both PCs the later date"
    ],
    "correct": "Check the edition-specific dates",
    "explanation": "The 24H2 release health notice confirms October 13, 2026 for Pro. The release table lists October 12, 2027 for Enterprise. Evidence to collect: Both dates correct; Pro gap assigned; Hold preserved for review. Follow-up: Add a feature safeguard hold. Route to compatibility review and identify interim risk ownership.",
    "reflection": [
      {
        "prompt": "Does Secure Boot prove support?",
        "model": "No. Boot integrity and lifecycle status are separate checks."
      },
      {
        "prompt": "Can a supported edition still encounter a hold?",
        "model": "Yes. A release-specific compatibility issue can block a feature offer independently."
      }
    ],
    "sources": [
      "boot",
      "hardware",
      "more87",
      "pro20",
      "pro40",
      "life",
      "build",
      "more88",
      "end",
      "hold",
      "pilot"
    ]
  },
  {
    "module": 13,
    "id": "foundation-case-13",
    "lessonIndex": 38,
    "title": "The duplicate laptop",
    "description": "Two records share the name LAB-17. The older identity has no recent management record. The newer ID has an active enrollment. A regional reader cannot see another region.",
    "choices": [
      "Use the current managed ID",
      "Target both matching names"
    ],
    "correct": "Use the current managed ID",
    "explanation": "The duplicate name is ambiguous and could include a retired installation. Evidence to collect: Correct identity joined; Scope checked independently; Stale state left unknown. Follow-up: Make both contacts stale. Record current status as unknown and request a fresh managed inventory.",
    "reflection": [
      {
        "prompt": "Does an Entra record prove current Intune management?",
        "model": "No. Match the active enrollment and last contact."
      },
      {
        "prompt": "Who should change an update policy?",
        "model": "An authorized operator with the necessary action and target scope, following local change approval."
      }
    ],
    "sources": [
      "more89",
      "enroll",
      "more90",
      "pro8",
      "quality",
      "overview",
      "pro19",
      "fxpatch",
      "ring",
      "role",
      "gov",
      "pro11"
    ]
  },
  {
    "module": 14,
    "id": "foundation-case-14",
    "lessonIndex": 41,
    "title": "Can we reuse this plan?",
    "description": "A commercial design assumes Autopatch orchestration. A second organization confirms its cloud is GCC High. Its Intune feature list is incomplete.",
    "choices": [
      "Redesign the unsupported dependency",
      "Copy the commercial plan unchanged"
    ],
    "correct": "Redesign the unsupported dependency",
    "explanation": "The documented Autopatch boundary matters. It does not exclude all Intune management. Evidence to collect: Service responsibilities mapped; Unsupported dependency isolated; Remaining claims explicitly scoped. Follow-up: Change the cloud to commercial with no license record. Require entitlement and enrollment evidence before approval.",
    "reflection": [
      {
        "prompt": "Does Intune host every update file?",
        "model": "No. Policy management and content delivery have different roles."
      },
      {
        "prompt": "What proves a cloud feature is usable?",
        "model": "Current feature documentation for that instance plus the tenant’s licenses, configuration and observed availability."
      }
    ],
    "sources": [
      "overview",
      "flow",
      "do",
      "pro13",
      "gov",
      "auto",
      "ring",
      "quality",
      "exp",
      "reportsCloud",
      "more93",
      "wsus"
    ]
  },
  {
    "module": 15,
    "id": "foundation-case-15",
    "lessonIndex": 44,
    "title": "The exam-room restart",
    "description": "Pilot has zero days of deferral. Broad has three days. Release is Monday at 10 a.m. local time. One shared laptop belongs to both groups.",
    "choices": [
      "Resolve the overlap and inspect actual events",
      "Promise every device restarts Thursday"
    ],
    "correct": "Resolve the overlap and inspect actual events",
    "explanation": "An availability boundary does not prove discovery, installation or restart. Evidence to collect: Distinct groups; Boundary labeled as exercise assumption; User notice avoids guaranteed restart. Follow-up: Move the first scan to Friday. Explain why the actual restart cannot be inferred from Monday’s release alone.",
    "reflection": [
      {
        "prompt": "Does an update ring approve an individual KB by itself?",
        "model": "No. It configures client behavior. Check any separate approval policy."
      },
      {
        "prompt": "Do active hours guarantee no restart indefinitely?",
        "model": "No. Enforcement settings matter. Inspect the applicable deadline and grace rules."
      }
    ],
    "sources": [
      "restart",
      "ring",
      "pilot",
      "fxpatch",
      "time",
      "more91",
      "pro28",
      "pro30"
    ]
  },
  {
    "module": 16,
    "id": "foundation-case-16",
    "lessonIndex": 47,
    "title": "Four requests arrive",
    "description": "Target an approved OS release, review a Wi-Fi driver, control restart notifications and review a monthly security release. One laptop has a compatibility hold.",
    "choices": [
      "Investigate the safeguard",
      "Force every assigned device to the target"
    ],
    "correct": "Investigate the safeguard",
    "explanation": "A target describes intent. Compatibility and present version still matter. Evidence to collect: Four families mapped; Hold respected; Newer device handled separately. Follow-up: Remove the hold but mark the device already on a newer release. Avoid treating the target as a downgrade mechanism.",
    "reflection": [
      {
        "prompt": "Which policy supplies restart experience?",
        "model": "The applicable update ring or corresponding client policy."
      },
      {
        "prompt": "What is missing from an assignment count?",
        "model": "Eligibility and device results. Verify actual offers and completed installations."
      }
    ],
    "sources": [
      "feature",
      "hold",
      "build",
      "co",
      "quality",
      "fxpatch",
      "gov",
      "driver",
      "ring"
    ]
  },
  {
    "module": 17,
    "id": "foundation-case-17",
    "lessonIndex": 50,
    "title": "Two identical-looking laptops",
    "description": "Both are licensed x64 devices in a supported cloud with a confirmed baseline and hotpatch enabled. A has VBS running. B has VBS off. The month has a hotpatch.",
    "choices": [
      "Expect different offers and verify them",
      "Guarantee both receive a hotpatch"
    ],
    "correct": "Expect different offers and verify them",
    "explanation": "B lacks a documented prerequisite. A is a candidate subject to the remaining checks. Evidence to collect: A and B separated; Actual KB requested; Expedite applicability checked. Follow-up: Make A miss its baseline and trace the two-step recovery. Hide B’s VBS value. Replace the explanation with a hypothesis and identify the missing evidence.",
    "reflection": [
      {
        "prompt": "Does OOB mean an admin expedited it?",
        "model": "No. Release timing and deployment policy are independent."
      },
      {
        "prompt": "Can you infer VBS was off from a full update alone?",
        "model": "No. Baseline, eligibility, policy and availability could also explain the result."
      }
    ],
    "sources": [
      "hp",
      "hpbase",
      "quality",
      "gov",
      "ring",
      "hotlog",
      "exp",
      "oob"
    ]
  },
  {
    "module": 18,
    "id": "foundation-case-18",
    "lessonIndex": 53,
    "title": "The pilot missed a classroom",
    "description": "The pilot contains 40 devices, 39 successes and one confirmed failure of an essential testing application. Rules require at least 95% success and no critical app failures.",
    "choices": [
      "Hold broad rollout",
      "Expand because 97.5% passed"
    ],
    "correct": "Hold broad rollout",
    "explanation": "The percentage clears one condition. A single critical workflow failure violates the second. Evidence to collect: 39 of 40 calculated; Critical stop applied; Retest owner and scope named. Follow-up: Clear the app issue but remove six reports. Recalculate using all 40 targeted devices and label missing results.",
    "reflection": [
      {
        "prompt": "Why include non-IT users?",
        "model": "Their hardware, apps and usage patterns can expose failures absent from IT devices."
      },
      {
        "prompt": "Do missing results count as success?",
        "model": "No. Keep them unknown and report how the chosen denominator affects the rate."
      }
    ],
    "sources": [
      "pilot",
      "ring",
      "driver",
      "report",
      "health",
      "fxpatch"
    ]
  },
  {
    "module": 19,
    "id": "foundation-case-19",
    "lessonIndex": 56,
    "title": "The misleading 95 percent",
    "description": "A synthetic export has 100 targeted devices, 76 successful, 4 failed and 20 without current observations. One success row is duplicated in a second file.",
    "choices": [
      "Report 76% coverage and 95% among reporters",
      "Report 95% of the entire fleet complete"
    ],
    "correct": "Report 76% coverage and 95% among reporters",
    "explanation": "Only 80 devices reported. The 20 unknowns remain part of the target population. Evidence to collect: 76/100 and 76/80 labeled; Duplicate excluded; Refresh yields 81/100 and 81/85. Follow-up: Add five distinct successful observations from the missing group. Recalculate both rates without changing the target count.",
    "reflection": [
      {
        "prompt": "Why retain an as-of time?",
        "model": "The report can lag the device and later observations may change the result."
      },
      {
        "prompt": "Are all unknown devices installation failures?",
        "model": "No. First investigate enrollment, connectivity and reporting freshness."
      }
    ],
    "sources": [
      "report",
      "build",
      "hotlog",
      "wufb",
      "gov",
      "reportsCloud",
      "pro32",
      "pro29",
      "pro31",
      "pro30",
      "more90"
    ]
  },
  {
    "module": 20,
    "id": "foundation-case-20",
    "lessonIndex": 59,
    "title": "The same symptom, three causes",
    "description": "A has no feature offer and a safeguard ID. B has an offer and repeated transfer timeouts. C installed and requires restart.",
    "choices": [
      "Handle the three states separately",
      "Reset every device immediately"
    ],
    "correct": "Handle the three states separately",
    "explanation": "The evidence identifies distinct stages. A broad reset risks losing the diagnostic trail. Evidence to collect: Three stages correct; Targeted next checks identified; No unsupported cause asserted. Follow-up: Remove A’s safeguard ID. Check targeting and policy instead of claiming a compatibility cause.",
    "reflection": [
      {
        "prompt": "What can an error code establish?",
        "model": "It narrows the failure class. Time and surrounding events are needed to establish cause."
      },
      {
        "prompt": "Why compare a healthy peer?",
        "model": "A matched peer helps isolate differences. Record which variables were held constant."
      }
    ],
    "sources": [
      "flow",
      "trouble",
      "logs",
      "report",
      "hold",
      "wsus",
      "health"
    ]
  },
  {
    "module": 21,
    "id": "foundation-case-21",
    "lessonIndex": 62,
    "title": "Find the first failure",
    "description": "A ticket contains a 10:05 successful download, 10:08 servicing error and 10:09 generic failure. A saved log ends at 09:50. All times are UTC.",
    "choices": [
      "Review the servicing evidence first",
      "Immediately run RestoreHealth"
    ],
    "correct": "Review the servicing evidence first",
    "explanation": "The later generic error is less specific. Repair modifies state and requires justification. Evidence to collect: 10:08 event isolated; Stale snapshot recognized; Repair gated on evidence and authority. Follow-up: A mock ScanHealth finds no corruption. Reconsider the hypothesis and request the package-specific context.",
    "reflection": [
      {
        "prompt": "Which log helps inspect component installation?",
        "model": "CBS.log. Correlate it with the corresponding client activity."
      },
      {
        "prompt": "Does generating a readable log fix Windows?",
        "model": "No. It creates an analysis artifact. A repair is a separate decision."
      }
    ],
    "sources": [
      "ps",
      "logs",
      "pro16",
      "flow",
      "dism",
      "pro26",
      "pro25"
    ]
  },
  {
    "module": 22,
    "id": "foundation-case-22",
    "lessonIndex": 65,
    "title": "Sign-in breaks on one model",
    "description": "A fictional advisory confirms a nonsecurity regression on one model. It provides a matching managed-device KIR and calls for a restart. Other models work.",
    "choices": [
      "Pilot the documented KIR",
      "Remove the whole update everywhere"
    ],
    "correct": "Pilot the documented KIR",
    "explanation": "The supplied mitigation targets the specific regression and limits unnecessary loss of protection. Evidence to collect: Affected group isolated; Mitigation matched and tested; No invented rollback when guidance is absent. Follow-up: Withdraw the published KIR. Hold the affected rollout and seek an applicable supported resolution.",
    "reflection": [
      {
        "prompt": "Does KIR exist for every failure?",
        "model": "No. It depends on Microsoft publishing an applicable mitigation."
      },
      {
        "prompt": "What ends the incident?",
        "model": "Verify the affected workflow and security state, then document resumption criteria and ownership."
      }
    ],
    "sources": [
      "health",
      "pilot",
      "kir",
      "k2",
      "k6",
      "recovery",
      "pro26"
    ]
  },
  {
    "module": 23,
    "id": "foundation-case-23",
    "lessonIndex": 68,
    "title": "The highest score is absent",
    "description": "Fictional issue A scores 9.8 on software proven absent. B scores 8.1 on an exposed service with confirmed exploitation. C scores 7.5 on an unverified inventory.",
    "choices": [
      "Act on B and investigate C",
      "Rank only by numeric score"
    ],
    "correct": "Act on B and investigate C",
    "explanation": "Confirmed exposure and exploitation affect urgency. A score does not create an installed product. Evidence to collect: B prioritized with evidence; A exclusion dated; C assigned for investigation. Follow-up: Make A’s inventory stale. Reopen applicability while keeping B on the urgent track.",
    "reflection": [
      {
        "prompt": "Is CVSS a remediation deadline?",
        "model": "No. It describes severity. Applicable directives and risk decisions set deadlines."
      },
      {
        "prompt": "What changes when inventory becomes stale?",
        "model": "The prior exclusion loses confidence. Verify current presence before closing the record."
      }
    ],
    "sources": [
      "cvss",
      "msrc",
      "more92",
      "kev",
      "pro3",
      "pilot",
      "pro2",
      "report"
    ]
  },
  {
    "module": 24,
    "id": "foundation-case-24",
    "lessonIndex": 71,
    "title": "The urgent advisory",
    "description": "A simulated bulletin affects 12 exposed hosts and 60 isolated clients. The expedite picker lacks the named target. The bulletin lists a separate approved acquisition route.",
    "choices": [
      "Use the documented route with approval",
      "Assume OOB forces immediate installation"
    ],
    "correct": "Use the documented route with approval",
    "explanation": "Release timing does not establish channel availability, assignment or success. Evidence to collect: 12 hosts prioritized; Unavailable route rejected; Next report and stop condition documented. Follow-up: A newer cumulative target appears. Verify inclusion, suitability and channel support before revising the decision.",
    "reflection": [
      {
        "prompt": "Could a nonsecurity OOB matter urgently?",
        "model": "Yes. A severe operational regression can justify urgent evaluation."
      },
      {
        "prompt": "What proves the response worked?",
        "model": "Device-level fix evidence plus a successful service check and an accounted-for exception list."
      }
    ],
    "sources": [
      "oob",
      "types",
      "k4",
      "health",
      "k6",
      "cp",
      "exp",
      "pilot",
      "pro26",
      "report",
      "restart"
    ]
  },
  {
    "module": 25,
    "id": "foundation-case-25",
    "lessonIndex": 74,
    "title": "A branch office stalls",
    "description": "Co-managed pilot P receives Intune update policies. Its quality scan is assigned to an unreachable WSUS source. Its cloud feature scan succeeds. Peer caching is active.",
    "choices": [
      "Investigate the quality scan source",
      "Treat peer caching as policy approval"
    ],
    "correct": "Investigate the quality scan source",
    "explanation": "The unreachable source blocks discovery for this class. Peer delivery cannot authorize the offer. Evidence to collect: Authority recorded; Quality and feature sources separated; Peer role explained. Follow-up: Disable peer traffic only. Explain why the authorization decision remains separate from bandwidth changes.",
    "reflection": [
      {
        "prompt": "Does a cloud feature scan validate WSUS quality scans?",
        "model": "No. Test each configured class and endpoint."
      },
      {
        "prompt": "What should a migration inventory contain?",
        "model": "Workload ownership, applicable policies, scan sources and delivery paths per cohort."
      }
    ],
    "sources": [
      "co",
      "wsus",
      "overview",
      "pro9",
      "pro10",
      "flow",
      "time",
      "logs",
      "do",
      "pro14"
    ]
  },
  {
    "module": 26,
    "id": "foundation-case-26",
    "lessonIndex": 77,
    "title": "A report loses a page",
    "description": "One mock page has IDs A and B. A second request receives 429 with Retry-After 20 seconds, then returns B and C. Only A and C have matching patch observations.",
    "choices": [
      "Wait and resume the provided page",
      "Publish the first page as complete"
    ],
    "correct": "Wait and resume the provided page",
    "explanation": "A continuation exists. Throttling does not convert a partial result into a complete inventory. Evidence to collect: Retry honored; Three unique records and two matches; Partial run flagged without writes. Follow-up: Exhaust the retry budget before page two. Mark the report incomplete and suppress the final fleet percentage.",
    "reflection": [
      {
        "prompt": "Does read access justify collecting personal details?",
        "model": "No. Collect only fields required for the approved report."
      },
      {
        "prompt": "What is the safe output after an unrecovered page failure?",
        "model": "A partial-run notice with affected scope, timestamp and retry status, without a definitive fleet claim."
      }
    ],
    "sources": [
      "graph",
      "gov",
      "more93",
      "more90",
      "paging",
      "throttle",
      "report"
    ]
  },
  {
    "module": 27,
    "id": "foundation-case-27",
    "lessonIndex": 80,
    "title": "Explain the two desks",
    "description": "Device H records KB5135659 then KB5143587. S records KB5135566 then KB5143579. Both report 25H2. The export ends December 10. There is no policy snapshot.",
    "choices": [
      "Confirm two paths and leave the cause open",
      "Declare S more secure from its larger revision"
    ],
    "correct": "Confirm two paths and leave the cause open",
    "explanation": "Both named December 10 articles address the same IIS issue. The records do not explain why these devices diverged. Evidence to collect: Four events and common fix correct; Eligibility hypothesis separated from fact; No later install invented. Follow-up: Reveal only H’s December 14 build. Match it to the article without inventing an intermediate December 11 installation.",
    "reflection": [
      {
        "prompt": "Do these histories prove S was ineligible?",
        "model": "No. A standard package alone cannot distinguish configuration, availability and eligibility."
      },
      {
        "prompt": "Does either Windows record close the Framework ticket?",
        "model": "No. The December 10 article distinguishes the Framework update. Obtain separate evidence."
      }
    ],
    "sources": [
      "k1",
      "k2",
      "build",
      "hp",
      "hotlog",
      "pro39",
      "k3",
      "k4",
      "dotKB",
      "cve",
      "oob",
      "cp",
      "more79",
      "k6",
      "k7",
      "health"
    ]
  },
  {
    "module": 28,
    "id": "foundation-case-28",
    "lessonIndex": 83,
    "title": "The change board",
    "description": "At a school, 39 of 40 pilot machines have the Windows fix. The rule requires 95% success and zero critical failures. SIM-003 now fails the exam app. The cause is unknown.",
    "choices": [
      "Hold expansion and assign recovery",
      "Expand based on the percentage alone"
    ],
    "correct": "Hold expansion and assign recovery",
    "explanation": "A critical failure blocks expansion under the case rules. Continue approved risk reduction while investigating. Evidence to collect: Coverage reconciled; Critical stop honored; Resumption justified with evidence. Follow-up: The application owner confirms a fix. Repeat the critical workflow test and recalculate all gates before authorizing expansion.",
    "reflection": [
      {
        "prompt": "What must the board know about unknown devices?",
        "model": "Their count, risk, owner and next verification time. They are not successes."
      },
      {
        "prompt": "What makes a proposed app fix ready for a rollout decision?",
        "model": "Test the affected workflow on matching hardware, check current coverage and obtain a new decision from the authorized lead."
      }
    ],
    "sources": [
      "pilot",
      "gov",
      "auto",
      "report",
      "hp",
      "k3",
      "k4",
      "dotKB",
      "health",
      "exp",
      "kir"
    ]
  },
  {
    "module": 1,
    "id": "enterprise-case-1",
    "lessonIndex": 2,
    "title": "Enterprise case — Windows servicing and proof of activation",
    "description": "A group of 60 PCs has 53 verified paired completions, five confirmed Windows hotpatches awaiting Framework restart, and two offline. The change board asks whether to close the paired action. What should you recommend?",
    "choices": [
      "Keep it open with 53 complete, five pending and two unknown.",
      "Close at 58 complete and carry the two offline as exceptions.",
      "Close 53 of 58 and treat the five restarts as optional work."
    ],
    "correct": "Keep it open with 53 complete, five pending and two unknown.",
    "explanation": "The paired objective requires both results. Windows coverage is 58 of 60, while 53 of 60 satisfy both checks. Pending restarts and offline evidence require separate follow-up.",
    "sources": [
      "flow",
      "more76",
      "k3",
      "dotKB",
      "logs",
      "hp"
    ]
  },
  {
    "module": 2,
    "id": "enterprise-case-2",
    "lessonIndex": 5,
    "title": "Enterprise case — Windows internals and application dependencies",
    "description": "Of 240 clients flagged missing, 216 show the expected binary and vendor marker in the 32-bit view, 18 have only a marker and six deny access. What should the team report?",
    "choices": [
      "Confirm 216 installations and separate 18 conflicts from six unreadable devices.",
      "Confirm 234 installations and put the six unreadable clients in a retry group.",
      "Reinstall on all 240 clients and rerun the original 64-bit inventory afterward."
    ],
    "correct": "Confirm 216 installations and separate 18 conflicts from six unreadable devices.",
    "explanation": "Only 216 meet the paired installation check. Marker-only results could be remnants, and denied queries require authorized collection. A reinstall would obscure the measurement failure.",
    "sources": [
      "reg",
      "service",
      "logs",
      "pro37",
      "pro27",
      "pro38"
    ]
  },
  {
    "module": 3,
    "id": "enterprise-case-3",
    "lessonIndex": 8,
    "title": "Enterprise case — Release identity and applicability",
    "description": "A 90-device 24H2 pilot has 72 ready devices, 12 with active holds and six below the prerequisite level. Which rollout plan preserves the control boundaries?",
    "choices": [
      "Pilot the 72, resolve the six prerequisites and review the 12 holds separately.",
      "Pilot 84 by manually servicing the held group and defer six prerequisites.",
      "Wait for all 90 to show the original preview before testing any transition."
    ],
    "correct": "Pilot the 72, resolve the six prerequisites and review the 12 holds separately.",
    "explanation": "The three groups need different actions. A manual path can bypass offer protection while compatibility risk remains. A later qualifying cumulative package satisfies the preview prerequisite.",
    "sources": [
      "build",
      "life",
      "hp",
      "k3",
      "k4",
      "hpbase",
      "kb517",
      "hold",
      "feature"
    ]
  },
  {
    "module": 4,
    "id": "enterprise-case-4",
    "lessonIndex": 11,
    "title": "Enterprise case — Forensic timelines and update evidence",
    "description": "A site in UTC−05:00 has a 14:00 UTC deadline. The verified target build was first observed at 09:12 local time after an 08:50 local restart request. A cloud row last checked in at 13:35 UTC. Which assessment is sound?",
    "choices": [
      "Completion is verified by 14:12 UTC, with the deadline result unresolved.",
      "The 13:50 UTC restart request establishes completion before the deadline.",
      "The 14:12 UTC observation proves installation occurred twelve minutes late."
    ],
    "correct": "Completion is verified by 14:12 UTC, with the deadline result unresolved.",
    "explanation": "At 13:50 UTC a restart was still required. At 14:12 the build was verified. Completion could fall on either side of the cutoff. A finalization timestamp could narrow that interval.",
    "sources": [
      "report",
      "logs",
      "build",
      "k2",
      "k4",
      "about"
    ]
  },
  {
    "module": 5,
    "id": "enterprise-case-5",
    "lessonIndex": 14,
    "title": "Enterprise case — Vulnerability scope and release evidence",
    "description": "A site has 50 PCs requiring both checks. Forty-six have Windows coverage, 45 have Framework coverage and 43 have both. What should the response lead assign?",
    "choices": [
      "Seven devices with nine unresolved checks",
      "Nine devices with nine unresolved checks",
      "Seven devices with seven unresolved checks"
    ],
    "correct": "Seven devices with nine unresolved checks",
    "explanation": "Seven devices lack at least one confirmation. Four Windows checks and five Framework checks remain, with two PCs needing both.",
    "sources": [
      "k3",
      "k4",
      "dotKB",
      "fxpatch",
      "pro17"
    ]
  },
  {
    "module": 6,
    "id": "enterprise-case-6",
    "lessonIndex": 17,
    "title": "Enterprise case — Release content and activation",
    "description": "An assistive calling workstation is blocked by the documented Bluetooth problem. Other machines are unaffected. Which plan fits the published channels?",
    "choices": [
      "Evaluate targeted Catalog deployment while others follow normal servicing",
      "Shorten the district quality deferral to force the optional business offer",
      "Expand the annual feature upgrade to all affected hardware families"
    ],
    "correct": "Evaluate targeted Catalog deployment while others follow normal servicing",
    "explanation": "The optional correction is absent from the usual business offer. A targeted approved route can restore service without imposing unrelated changes on the wider fleet.",
    "sources": [
      "types",
      "oob",
      "k3",
      "k6",
      "k4"
    ]
  },
  {
    "module": 7,
    "id": "enterprise-case-7",
    "lessonIndex": 20,
    "title": "Enterprise case — Hotpatch timing, restarts and fallback",
    "description": "Two campuses report unexpected restarts. Campus A shows an overdue baseline before the hotpatch. Campus B shows a successful hotpatch and a subsequent critical monitor event before an LCU offer. What action fits both?",
    "choices": [
      "Verify catch-up at A and investigate monitor-driven fallback at B",
      "Remove both campuses from enrollment because either sequence indicates a policy conflict",
      "Tell both sites to expect baseline recovery and close the monitor alert"
    ],
    "correct": "Verify catch-up at A and investigate monitor-driven fallback at B",
    "explanation": "The order separates a likely prerequisite sequence from a health response. Confirm B’s final installation status because an offer alone does not establish completion.",
    "sources": [
      "k3",
      "k4",
      "oob",
      "k6",
      "more79",
      "hp",
      "hpbase",
      "dotKB",
      "pro16"
    ]
  },
  {
    "module": 8,
    "id": "enterprise-case-8",
    "lessonIndex": 23,
    "title": "Enterprise case — Servicing prerequisites and replacement chains",
    "description": "A remote school has an x64 offline image with the latest checkpoint, new language requirements and an Arm64 package kit. What should the release manager approve?",
    "choices": [
      "Collect the matching x64 checkpoints and target for DISM customization",
      "Replace only the target with x64 and retain the Arm64 checkpoints",
      "Use an x64 target alone because the checkpoint is already present"
    ],
    "correct": "Collect the matching x64 checkpoints and target for DISM customization",
    "explanation": "Both architecture and customization matter. The image needs matching files and the complete payload for offline language servicing.",
    "sources": [
      "cp",
      "ssu",
      "catalog",
      "k4"
    ]
  },
  {
    "module": 9,
    "id": "enterprise-case-9",
    "lessonIndex": 26,
    "title": "Enterprise case — Runtime selection and .NET servicing",
    "description": "A viewer uses a verified patched shared runtime, a map tool carries a vulnerable private runtime and a legacy app relies on Framework 4.8.1 with no patch record. How should ownership be divided?",
    "choices": [
      "Accept the viewer evidence, track the vendor bundle and verify Framework separately",
      "Accept both modern applications based on the shared host and check Framework separately",
      "Use the vendor package for both modern apps and clear Framework from its release value"
    ],
    "correct": "Accept the viewer evidence, track the vendor bundle and verify Framework separately",
    "explanation": "The three applications depend on different copies or product families. Each needs evidence matching its own update mechanism.",
    "sources": [
      "dotDep",
      "netpatch",
      "k4",
      "dotReleases",
      "pro4",
      "pro18"
    ]
  },
  {
    "module": 10,
    "id": "enterprise-case-10",
    "lessonIndex": 29,
    "title": "Enterprise case — Defender protection and update health",
    "description": "After a repair, 80 devices have a matching successful antivirus event and a fresh reading of the target signature version, 12 show only network inspection successes and eight remain offline. How should the incident be scoped?",
    "choices": [
      "Close 80 verified recoveries, recheck 12 antivirus states and track eight unreachable devices.",
      "Close 92 recent successes and transfer the eight offline records to routine inventory.",
      "Close the server incident and count 100 restored because every device shares its source."
    ],
    "correct": "Close 80 verified recoveries, recheck 12 antivirus states and track eight unreachable devices.",
    "explanation": "The server repair restores availability. Each affected endpoint needs an antivirus-specific result. Keep the 12 with unrelated success separate from the eight missing observations.",
    "sources": [
      "def",
      "more82",
      "more81",
      "trouble",
      "pro1"
    ]
  },
  {
    "module": 11,
    "id": "enterprise-case-11",
    "lessonIndex": 32,
    "title": "Enterprise case — Driver selection and firmware validation",
    "description": "Two reproducible failures occur on revision B. Both revisions share one policy and cannot yet be isolated. Which action best implements the agreed stop rule?",
    "choices": [
      "Pause the affected approval, contain installed failures and validate separate targeting before resuming.",
      "Keep the shared approval active while technicians prepare a second overlapping policy for revision B.",
      "Continue across both revisions until the combined sample exceeds the overall failure target."
    ],
    "correct": "Pause the affected approval, contain installed failures and validate separate targeting before resuming.",
    "explanation": "The shared policy cannot currently enforce a revision-only stop. Contain the exposed population first, then validate distinct assignments. Overlapping policies can introduce conflicting approvals. Audit earlier approvals before claiming all driver offers have stopped.",
    "sources": [
      "driver",
      "pilot",
      "more84",
      "auto"
    ]
  },
  {
    "module": 12,
    "id": "enterprise-case-12",
    "lessonIndex": 35,
    "title": "Enterprise case — Boot trust and lifecycle exceptions",
    "description": "A held cohort is approaching end of support. One site has stale appraisal data, another has an active vendor incompatibility. Which plan best controls both risks?",
    "choices": [
      "Split the cohorts, restore appraisal delivery at one site and assign a time-bound alternative for the incompatible devices.",
      "Schedule both sites for the same upgrade after the first successful appraisal refresh at either location.",
      "Defer both cohorts under the current hold and reconsider lifecycle timing after the vendor releases its fix."
    ],
    "correct": "Split the cohorts, restore appraisal delivery at one site and assign a time-bound alternative for the incompatible devices.",
    "explanation": "Refreshing stale data can restore eligibility at one site. The other needs a supported alternative or an explicit exception with an owner and deadline. A hold does not extend support.",
    "sources": [
      "hold",
      "life",
      "pilot"
    ]
  },
  {
    "module": 13,
    "id": "enterprise-case-13",
    "lessonIndex": 38,
    "title": "Enterprise case — Enrollment, eligibility and delegated access",
    "description": "An East analyst first reports zero West devices, then discovers an unexpected editing permission. Which response addresses both risks?",
    "choices": [
      "Verify West counts with an authorized regional view and trace the editing grant separately.",
      "Add the analyst to West administrators to confirm counts and monitor editing afterward.",
      "Treat the editing grant as proof of full visibility and publish the empty West result."
    ],
    "correct": "Verify West counts with an authorized regional view and trace the editing grant separately.",
    "explanation": "An action permission cannot establish coverage of every device. Use an authorized comparison for the report and investigate the additional grant without broadening access.",
    "sources": [
      "role",
      "gov",
      "quality",
      "pro11"
    ]
  },
  {
    "module": 14,
    "id": "enterprise-case-14",
    "lessonIndex": 41,
    "title": "Enterprise case — Update authority and cloud boundaries",
    "description": "A confirmed GCC High site requests an urgent rollout and a commercial design specifies Intune expedite plus a global Graph report. Which revision is defensible?",
    "choices": [
      "Use a verified supported deployment route and independently validate reporting through the GCC High service.",
      "Retain Intune expedite and point the report at the GCC High service before starting the rollout.",
      "Use a supported deployment route and interpret zero global Graph records as an empty scope."
    ],
    "correct": "Use a verified supported deployment route and independently validate reporting through the GCC High service.",
    "explanation": "Both dependencies require review. The dated service description excludes that expedite capability, and the global reporting root cannot establish this national cloud’s device population.",
    "sources": [
      "gov",
      "auto",
      "quality",
      "reportsCloud",
      "more93",
      "wsus"
    ]
  },
  {
    "module": 15,
    "id": "enterprise-case-15",
    "lessonIndex": 44,
    "title": "Enterprise case — Ring scope and restart enforcement",
    "description": "Thirty exam devices have a 03:00 installation schedule. Six show pending restarts inside the exam window, while four have stale observations. How should the team clear the room?",
    "choices": [
      "Verify the six restarts, inspect the four stale devices and reserve substitutes",
      "Extend active hours for all thirty and preserve the original seating plan",
      "Clear the twenty-six with recent records and isolate the four stale devices"
    ],
    "correct": "Verify the six restarts, inspect the four stale devices and reserve substitutes",
    "explanation": "The six pending devices have a known interruption risk even with recent reports. The other four require current observations. Treat the two groups separately and verify readiness before seating.",
    "sources": [
      "ring",
      "time",
      "more91",
      "pro28",
      "restart"
    ]
  },
  {
    "module": 16,
    "id": "enterprise-case-16",
    "lessonIndex": 47,
    "title": "Enterprise case — Approval and targeting precedence",
    "description": "An Autopatch pilot pauses 7.2 because of wireless failures. Thirty devices already run 7.2, ten run 7.0 and approved 7.1 remains applicable. What should the board expect?",
    "choices": [
      "Assess recovery for thirty and verify possible 7.1 offers for ten",
      "Plan automatic 7.1 rollback for thirty and freeze the other ten",
      "Expect all forty to stay fixed until 7.2 is reapproved"
    ],
    "correct": "Assess recovery for thirty and verify possible 7.1 offers for ten",
    "explanation": "The pause affects new offers. It leaves existing installations intact and can permit a still-approved newer candidate for older devices. Separate recovery work from offer monitoring.",
    "sources": [
      "driver",
      "ring",
      "feature",
      "quality",
      "gov"
    ]
  },
  {
    "module": 17,
    "id": "enterprise-case-17",
    "lessonIndex": 50,
    "title": "Enterprise case — Hotpatch exceptions and urgent deployment",
    "description": "An OOB security fix affects two supported releases. A third campus uses a cloud without the required expedite service. Which plan is defensible?",
    "choices": [
      "Accelerate eligible devices by supported date and route the third campus through its approved alternative",
      "Send one date-based expedite across all campuses and treat missing service results as offline devices",
      "Wait for identical package IDs across both releases before selecting the regional response"
    ],
    "correct": "Accelerate eligible devices by supported date and route the third campus through its approved alternative",
    "explanation": "A release date can span supported editions and builds, but cannot supply a missing service capability. Track the alternate route and its verification independently.",
    "sources": [
      "exp",
      "oob",
      "gov"
    ]
  },
  {
    "module": 18,
    "id": "enterprise-case-18",
    "lessonIndex": 53,
    "title": "Enterprise case — Pilot design and release decisions",
    "description": "A 200-device pilot needs 98% success and zero critical task failures. It records 197 successes, two unknowns and one failure. One successful installation breaks mandatory exam submission. What is defensible?",
    "choices": [
      "Hold expansion, isolate the implicated release and retest submission",
      "Expand because 197 of 200 devices passed the installation threshold",
      "Expand to additional sites and exclude the failed endpoint from reporting"
    ],
    "correct": "Hold expansion, isolate the implicated release and retest submission",
    "explanation": "The 98.5 percent result passes the installation rule. An independent critical workflow failed after successful installation, so removing a failed installation record cannot resolve it.",
    "sources": [
      "pilot",
      "health",
      "ring",
      "fxpatch"
    ]
  },
  {
    "module": 19,
    "id": "enterprise-case-19",
    "lessonIndex": 56,
    "title": "Enterprise case — Defensible reporting and coverage",
    "description": "A roster of 500 contains 410 successes, 40 failures and 50 unknowns. Ten failures later complete successfully and 20 unknowns report success before cutoff. Which figures belong in the revised brief?",
    "choices": [
      "440 of 500 targeted and 440 of 470 reporting",
      "440 of 500 targeted and 440 of 480 reporting",
      "430 of 500 targeted and 430 of 470 reporting"
    ],
    "correct": "440 of 500 targeted and 440 of 470 reporting",
    "explanation": "The ten recoveries increase successes without increasing reporters. Twenty newly reporting successes raise the reporting base to 470. Thirty failures and thirty unknowns remain.",
    "sources": [
      "report",
      "build",
      "pro32",
      "pro30",
      "more90"
    ]
  },
  {
    "module": 20,
    "id": "enterprise-case-20",
    "lessonIndex": 59,
    "title": "Enterprise case — Diagnosing missing Windows updates",
    "description": "A campus reports 36 missing updates. Twelve observations predate rollout, sixteen downloads lack an installation trigger, and eight installations match a published issue. What should the lead authorize first?",
    "choices": [
      "Refresh the twelve, trace the sixteen and validate recovery for the eight.",
      "Reassign all 36, compare resulting scans and investigate remaining devices.",
      "Reopen the approval for all 36 and schedule a coordinated restart."
    ],
    "correct": "Refresh the twelve, trace the sixteen and validate recovery for the eight.",
    "explanation": "Only eight have a demonstrated installation failure. Separate routes preserve useful evidence and avoid reissuing work to devices already past the offer stage.",
    "sources": [
      "logs",
      "trouble",
      "flow",
      "health"
    ]
  },
  {
    "module": 21,
    "id": "enterprise-case-21",
    "lessonIndex": 62,
    "title": "Enterprise case — PowerShell and servicing evidence",
    "description": "Two regions submit exports. One ends before the incident and the other identifies repairable corruption on a newer multilingual installation. What is the sound next action?",
    "choices": [
      "Obtain covering traces for one region and validate the second region’s source before approval.",
      "Treat both regions as confirmed corruption and prepare a single shared repair request.",
      "Merge matching local IDs across regions and infer a common component failure."
    ],
    "correct": "Obtain covering traces for one region and validate the second region’s source before approval.",
    "explanation": "The first export cannot resolve the incident. The second supports a repair assessment whose source must fit the actual installation.",
    "sources": [
      "dism",
      "logs",
      "pro26",
      "pro25"
    ]
  },
  {
    "module": 22,
    "id": "enterprise-case-22",
    "lessonIndex": 65,
    "title": "Enterprise case — Regression response and recovery",
    "description": "One model fails sign-in. The bulletin provides a matching KIR requiring restart. Half the devices completed ResetBase after the update. Which pilot most directly tests a common recovery route?",
    "choices": [
      "Test the specified KIR across both histories, restart and recheck sign-in and security.",
      "Uninstall on both groups, then compare sign-in outcomes before trying the KIR.",
      "Pause assignments on both groups and assess recovery from the next check-in."
    ],
    "correct": "Test the specified KIR across both histories, restart and recheck sign-in and security.",
    "explanation": "A matching KIR targets the affected behavior without requiring package removal. ResetBase restricts uninstall on part of the group and pausing leaves installed behavior unchanged.",
    "sources": [
      "recovery",
      "health",
      "kir",
      "pilot",
      "k6",
      "pro26"
    ]
  },
  {
    "module": 23,
    "id": "enterprise-case-23",
    "lessonIndex": 68,
    "title": "Enterprise case — Vulnerability prioritization and exposure",
    "description": "A new index 0 rating affects a finding with 42 rows across 31 identities. Eight mapped systems are exposed and five identities remain unresolved. Which briefing is defensible?",
    "choices": [
      "Prioritize eight exposed systems, investigate five identities and track the other eighteen.",
      "Treat 42 rows as distinct exposed machines and schedule one change per finding.",
      "Report 26 affected machines as fully reconciled and defer the remaining five."
    ],
    "correct": "Prioritize eight exposed systems, investigate five identities and track the other eighteen.",
    "explanation": "Thirty-one identities include eight exposed, five unresolved and eighteen other mapped systems. Observed exploitation increases urgency without proving a local incident.",
    "sources": [
      "msrc",
      "pilot",
      "kev",
      "pro2",
      "pro3",
      "report"
    ]
  },
  {
    "module": 24,
    "id": "enterprise-case-24",
    "lessonIndex": 71,
    "title": "Enterprise case — Emergency out-of-band response",
    "description": "An OOB addresses an exposed service. Of 23 hosts, sixteen qualify, four lack a required stack and three are offline. The available policy cannot target the named package. What should the board approve?",
    "choices": [
      "Pilot an approved alternative on eligible hosts, contain exposure and assign the seven exceptions.",
      "Assign the nearest dated policy to all hosts and count returning devices as protected.",
      "Delay action on all hosts until the four stack gaps and three offline devices clear."
    ],
    "correct": "Pilot an approved alternative on eligible hosts, contain exposure and assign the seven exceptions.",
    "explanation": "The sixteen eligible hosts can enter a controlled pilot through a documented route. The other seven need prerequisite or connectivity work and interim protection while the team verifies outcomes.",
    "sources": [
      "pilot",
      "health",
      "report",
      "restart",
      "exp"
    ]
  },
  {
    "module": 25,
    "id": "enterprise-case-25",
    "lessonIndex": 74,
    "title": "Enterprise case — Hybrid policy, discovery and delivery",
    "description": "A branch has an active Intune workload assignment, a quality scan timing out against its configured WSUS server and healthy peer transfers for a different file. What should the team prioritize?",
    "choices": [
      "Isolate the branch’s WSUS path and repeat the quality discovery check",
      "Expand peer sharing and compare the next download interval",
      "Reassign the Windows workload and retest the feature scan"
    ],
    "correct": "Isolate the branch’s WSUS path and repeat the quality discovery check",
    "explanation": "The failing transaction is quality discovery. Peer transfers concern another file, and a workload reassignment would alter policy without testing the failed route.",
    "sources": [
      "do",
      "flow",
      "wsus",
      "pro14"
    ]
  },
  {
    "module": 26,
    "id": "enterprise-case-26",
    "lessonIndex": 77,
    "title": "Enterprise case — Auditable Microsoft Graph reporting",
    "description": "A completed run returns 500 distinct IDs for 500 roster targets. Twelve returned IDs belong to another campus outside scope. All matched targets are verified. What should the board see?",
    "choices": [
      "488 of 500 verified, 12 unmatched and 12 extra IDs excluded",
      "500 of 500 verified because the collection count reconciles",
      "488 of 488 verified with the scope corrected to the return set"
    ],
    "correct": "488 of 500 verified, 12 unmatched and 12 extra IDs excluded",
    "explanation": "A roster match leaves 488 intended IDs present. Excluding extra results cannot remove the 12 missing targets from the approved denominator.",
    "sources": [
      "graph",
      "report",
      "paging",
      "more90"
    ]
  },
  {
    "module": 27,
    "id": "enterprise-case-27",
    "lessonIndex": 80,
    "title": "Enterprise case — December 2026 servicing investigation",
    "description": "At the December 18 review, H has a verified active KB5144098 installation at 26200.10191. S has a verified active December 10 standard update and a failed KB5143899 attempt. What belongs in the briefing?",
    "choices": [
      "Retain both IIS results, cite H’s included fixes and investigate S’s failed correction",
      "Reopen both IIS results until the two PCs show identical build revisions",
      "Close both calling incidents because each path published a December 11 package"
    ],
    "correct": "Retain both IIS results, cite H’s included fixes and investigate S’s failed correction",
    "explanation": "H’s article documents the included IIS correction. S retains its earlier verified IIS record, while its later failed attempt leaves the Bluetooth correction unresolved. Confirm current state and test actual calling.",
    "sources": [
      "more79",
      "k6",
      "k7",
      "health",
      "k4",
      "oob"
    ]
  },
  {
    "module": 28,
    "id": "enterprise-case-28",
    "lessonIndex": 83,
    "title": "Enterprise case — Multinational rollout and conference defense",
    "description": "The board requires at least 95% verified in the pilot and zero open critical failures. A matched exam retest passes and protection on SIM-003 is confirmed. A corrected pilot export shows 37 verified of 40 with no open critical failures. What should the board do?",
    "choices": [
      "Hold expansion and verify at least one additional pilot success before reconsideration",
      "Resume under the earlier 39-of-40 result because the workflow now passes",
      "Resume for both paths if known outcomes across the district exceed 95%"
    ],
    "correct": "Hold expansion and verify at least one additional pilot success before reconsideration",
    "explanation": "The refreshed pilot is at 92.5%. It needs 38 of 40 for the numerical gate. A passed workflow and a high district rate cannot replace the current pilot requirement or authorization.",
    "sources": [
      "pilot",
      "health",
      "exp",
      "kir",
      "k3",
      "k4"
    ]
  },
  {
    "module": 27,
    "id": "investigation-0",
    "lessonIndex": 79,
    "title": "Two PCs, one security objective",
    "description": "What can you certify?",
    "intro": "An administrator proposes flagging every 25H2 computer below 26200.10251. Review the Intune inventory and the local update records for December 10 before approving that rule.",
    "records": [
      [
        "EDU-101",
        "26200.10187",
        "Windows 11 Enterprise 25H2 · x64\nDecember 8     KB5135659 · completed\nDecember 10    KB5143587 · hotpatch active\nFramework      No result"
      ],
      [
        "EDU-102",
        "26200.10251",
        "Windows 11 Enterprise 25H2 · x64\nDecember 8     KB5135566 · completed\nDecember 10    KB5143579 · restart completed\nFramework      No result"
      ],
      [
        "Release notes",
        "IIS security fix",
        "Both December 10 packages list CVE-2026-105519. No historic eligibility or policy snapshot was retained. The separate Framework target is KB5137282."
      ]
    ],
    "choices": [
      "Both PCs have the IIS correction. Keep Framework open and investigate the cause of the split.",
      "Count EDU-102 only. The lower revision fails the minimum even on the other path.",
      "Count both for IIS and report that EDU-102 was excluded from the hotpatch policy."
    ],
    "correct": "Both PCs have the IIS correction. Keep Framework open and investigate the cause of the split.",
    "explanation": "Package history confirms coverage. Neither the larger number nor the standard package explains why the devices diverged. Next action: Ask for effective policy, baseline and restart evidence, licensing and virtualization-based security status as of the offer. A present-day setting cannot reconstruct the past on its own.",
    "sources": [
      "k3",
      "k4",
      "dotKB",
      "cve",
      "oob",
      "cp"
    ]
  },
  {
    "module": 7,
    "id": "investigation-1",
    "lessonIndex": 19,
    "title": "A restart with no obvious owner",
    "description": "Which incident note is supported?",
    "intro": "A help desk ticket says “Hotpatch rebooted our lab.” You have three extracts from a test PC. Determine what to put in the incident note.",
    "records": [
      [
        "Windows",
        "09:12 · Active",
        "October baseline confirmed and restarted. Today’s eligible hotpatch completed in memory. No restart was requested by this package."
      ],
      [
        "Framework",
        "09:18 · Pending",
        "A separate .NET Framework package completed its online phase. The package log requests a restart to complete servicing."
      ],
      [
        "System",
        "09:33 · Restart",
        "Last boot observed at 09:33. The initiating process record has not been collected. No fresh Framework verification is available."
      ]
    ],
    "choices": [
      "Framework required a restart. Its completion and the actual restart initiator still need verification.",
      "The most recent installation must have initiated the restart. Close both records.",
      "A boot after hotpatch proves it fell back to conventional servicing. Reassign the policy."
    ],
    "correct": "Framework required a restart. Its completion and the actual restart initiator still need verification.",
    "explanation": "A pending requirement, an initiator and a completed installation are different observations. Next action: Correlate the initiating event with the same device and time window, then verify the Framework package and critical application after boot.",
    "sources": [
      "restart",
      "hp",
      "more78",
      "k3",
      "dotKB",
      "hpbase"
    ]
  },
  {
    "module": 9,
    "id": "investigation-2",
    "lessonIndex": 26,
    "title": "Vendor remediation under review",
    "description": "What remains?",
    "intro": "A publisher marks its mapping application fixed. The district has already serviced shared .NET. Decide whether the ticket can close for the library and mapping tools.",
    "records": [
      [
        "Host",
        "Updated shared runtime",
        "Both devices have the approved shared runtime. The approved build is labeled R2 in this fictional exercise. R1 lacks the fix."
      ],
      [
        "Library",
        "Process 4408",
        "Restarted after maintenance. Loaded coreclr.dll from the shared runtime directory. File inventory matches R2."
      ],
      [
        "Mapping",
        "Process 5320",
        "Loaded coreclr.dll from the app directory. File inventory matches R1. The publisher has released a new bundle, but the deployment report only shows Assigned."
      ]
    ],
    "choices": [
      "Verify rollout of the new mapping bundle, restart the app and confirm which runtime loads.",
      "Use the shared runtime inventory as the completion record for both apps.",
      "Record the bundled copy as current because a newer release is assigned to this group."
    ],
    "correct": "Verify rollout of the new mapping bundle, restart the app and confirm which runtime loads.",
    "explanation": "The mapping process still uses its application-local runtime. An assignment is intent. The file and process samples establish the actual dependency. Next action: Record the publisher version, deployment success, loaded runtime and a functional test. Keep Framework servicing separate.",
    "sources": [
      "dotDep",
      "netpatch",
      "k4",
      "dotReleases",
      "pro4",
      "pro18"
    ]
  },
  {
    "module": 15,
    "id": "investigation-3",
    "lessonIndex": 43,
    "title": "Two campuses, one restart policy",
    "description": "Where does the enforcement boundary intersect testing?",
    "intro": "A testing coordinator wants one safe window for two campuses. Both use the same Windows 11 quality deadline configuration. Use fixed offsets and assume no earlier restart.",
    "records": [
      [
        "Policy",
        "2 days + 1 day",
        "Deadline is two days after discovery. Grace is one day after a pending restart. Use the later of those boundaries. Tests run daily from 09:00 to 11:00 local time."
      ],
      [
        "Device clocks",
        "UTC observations",
        "Both devices discover the release on Monday at 09:00 UTC. Both first require a restart on Tuesday at 17:00 UTC."
      ],
      [
        "Campus clocks",
        "Local offsets",
        "Pacific campus · UTC−8\nCentral campus · UTC−6\nThe exam ends at 11:00 exactly."
      ]
    ],
    "choices": [
      "Pacific only. The later boundary is Wednesday 17:00 UTC.",
      "Both campuses. The effective deadline is Wednesday 09:00 local time.",
      "Neither campus. The effective deadline is Thursday 09:00 UTC."
    ],
    "correct": "Pacific only. The later boundary is Wednesday 17:00 UTC.",
    "explanation": "Wednesday 09:00 UTC is earlier than the end of grace. At 17:00 UTC the local times are 09:00 and 11:00. Only the former is inside the window. Next action: Arrange and verify earlier authorized restarts. The calculated boundary is a planning input. Actual enforcement can differ if a machine is offline.",
    "sources": [
      "ring",
      "time",
      "more91",
      "pro28",
      "pro30",
      "fxpatch"
    ]
  },
  {
    "module": 18,
    "id": "investigation-4",
    "lessonIndex": 52,
    "title": "The green dashboard",
    "description": "What is the smallest change that could satisfy the gate?",
    "intro": "The regional lead wants to expand an update this afternoon. Apply the agreed gates to the pilot inventory. Missing devices stay in scope.",
    "records": [
      [
        "Decision rule",
        "Before expansion",
        "At least 96% of the entire pilot must be verified. Each region must reach at least 90%. No critical workflow may be unresolved."
      ],
      [
        "Inventory",
        "100 in scope",
        "East    88 verified of 90 · two offline\nWest     8 verified of 10 · two offline\nNo duplicate IDs or out-of-scope devices."
      ],
      [
        "Service checks",
        "Passed",
        "All required exam and accessibility workflows passed in both regions. The dashboard includes only devices with final outcomes."
      ]
    ],
    "choices": [
      "Verify one additional West device while preserving the other results and service checks.",
      "Verify one additional East device to lift overall coverage above 96%.",
      "Expand immediately. All reporting machines succeeded and the workflow passed."
    ],
    "correct": "Verify one additional West device while preserving the other results and service checks.",
    "explanation": "Overall coverage is 96%. West is 80%. One more West success raises it to 90% and the total to 97%. Next action: Record each denominator. Investigate the other missing observations even after the change lead approves the next wave.",
    "sources": [
      "pilot",
      "report"
    ]
  },
  {
    "module": 22,
    "id": "investigation-5",
    "lessonIndex": 63,
    "title": "Is the update responsible?",
    "description": "Which action best fits the evidence?",
    "intro": "A school reports that printing stopped after maintenance. A proposed emergency action would reverse the Windows update everywhere. Review the matched tests first.",
    "records": [
      [
        "Initial report",
        "6 failures",
        "Six of 120 patched devices show the same symptom. All six use printer model P and driver X. The other 114 devices have a different configuration."
      ],
      [
        "Matched tests",
        "Same model and app",
        "Controlled test on P with driver X\nBefore Windows update    0 failures of 6\nAfter Windows update     6 failures of 6\nNo other change was recorded."
      ],
      [
        "Second test",
        "Driver Y",
        "With the Windows update retained, a supported alternate driver Y passes all six tests on P. No results exist for other driver and model combinations."
      ]
    ],
    "choices": [
      "Hold the affected configuration and validate the alternative under change control.",
      "Conclude every Windows installation is defective and remove the package fleetwide.",
      "Release to all users because the reported failure rate is only five percent."
    ],
    "correct": "Hold the affected configuration and validate the alternative under change control.",
    "explanation": "All six devices in the affected configuration failed. The matched test supports an interaction and the alternate driver suggests a narrower response. Next action: Document the tested combination and the limitations of a small sample. Verify printing and security state together before resuming that group.",
    "sources": [
      "health",
      "pilot",
      "kir",
      "k2",
      "k6"
    ]
  },
  {
    "module": 26,
    "id": "investigation-6",
    "lessonIndex": 77,
    "title": "Reconcile the board packet",
    "description": "How many devices can you verify for both?",
    "intro": "The director wants one number for devices meeting both the Windows and Framework objectives. Every PC in this fictional cohort requires both fixes.",
    "records": [
      [
        "Inventory",
        "60 unique PCs",
        "The signed target inventory contains 60 IDs. Each coverage report has been deduplicated and matched to the target as of the same UTC cutoff."
      ],
      [
        "Windows",
        "56 verified",
        "Four unverified IDs\nE-03    E-12    E-16    E-40"
      ],
      [
        "Framework",
        "55 verified",
        "Five unverified IDs\nE-03    E-10    E-12    E-17    E-45"
      ]
    ],
    "choices": [
      "53 of 60. Seven distinct devices have an evidence gap.",
      "51 of 60. Subtract all nine unverified entries separately.",
      "55 of 60. Use the smaller product total for joint coverage."
    ],
    "correct": "53 of 60. Seven distinct devices have an evidence gap.",
    "explanation": "E-03 and E-12 appear in both lists. Four plus five minus two gives seven unique gaps. The other 53 have both results. Next action: State 88.3% jointly verified and assign the seven gaps for follow-up. Keep missing results distinct from confirmed installation failures.",
    "sources": [
      "graph",
      "report",
      "paging",
      "more90"
    ]
  },
  {
    "module": 2,
    "id": "console-3",
    "lessonIndex": 3,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-CimInstance -ClassName Win32_Service -Filter \"Name='Spooler'\" | Select-Object Name, State, StartMode, ProcessId"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "Name      State    StartMode   ProcessId\nSpooler   Stopped  Auto        0"
      ]
    ],
    "choices": [
      "Auto describes configuration. A stopped service with PID 0 has no current running process to inspect.",
      "Automatic startup proves the service is running; the PID can be ignored.",
      "Process ID 0 proves the machine has no printer driver."
    ],
    "correct": "Auto describes configuration. A stopped service with PID 0 has no current running process to inspect.",
    "explanation": "Auto describes configuration. A stopped service with PID 0 has no current running process to inspect.",
    "sources": [
      "kernel",
      "memory",
      "flow",
      "service",
      "pro36",
      "pro12"
    ]
  },
  {
    "module": 2,
    "id": "console-4",
    "lessonIndex": 4,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-Process -Id 6120 -Module | Where-Object ModuleName -eq 'coreclr.dll' | Select-Object ModuleName, FileName"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "coreclr.dll   C:\\Program Files\\CampusReader\\coreclr.dll"
      ]
    ],
    "choices": [
      "The process loaded a private copy in this example. Match it to the publisher’s packaging and version evidence before closing the finding.",
      "The loaded module must be the globally installed .NET runtime.",
      "This one path proves every modern .NET app on the machine is patched."
    ],
    "correct": "The process loaded a private copy in this example. Match it to the publisher’s packaging and version evidence before closing the finding.",
    "explanation": "The process loaded a private copy in this example. Match it to the publisher’s packaging and version evidence before closing the finding.",
    "sources": [
      "service",
      "kernel",
      "more77",
      "dotDep",
      "pro18",
      "netpolicy"
    ]
  },
  {
    "module": 2,
    "id": "console-5",
    "lessonIndex": 5,
    "title": "Interpret a read-only Command Prompt observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "Command Prompt",
        "reg query HKLM\\Software\\CampusReader /v Version /reg:32\nreg query HKLM\\Software\\CampusReader /v Version /reg:64"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "32-bit    Version    REG_SZ    5.8\n64-bit    Version    REG_SZ    5.6"
      ]
    ],
    "choices": [
      "An inventory rule using a different registry view can report another version. Verify which view the vendor installer maintains.",
      "Both registry query results are invalid because only 64-bit values exist.",
      "Report 5.8 as current in every architecture without checking the vendor."
    ],
    "correct": "An inventory rule using a different registry view can report another version. Verify which view the vendor installer maintains.",
    "explanation": "An inventory rule using a different registry view can report another version. Verify which view the vendor installer maintains.",
    "sources": [
      "reg",
      "service",
      "logs",
      "pro37",
      "pro27",
      "pro38"
    ]
  },
  {
    "module": 5,
    "id": "console-12",
    "lessonIndex": 12,
    "title": "Interpret a read-only Defender XDR · KQL observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "Defender XDR · KQL",
        "DeviceTvmSoftwareVulnerabilities\n| where CveId == \"CVE-2026-105519\"\n| project DeviceId, DeviceName, SoftwareName, SoftwareVersion, RecommendedSecurityUpdateId"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "3 software findings · 2 distinct DeviceId values"
      ]
    ],
    "choices": [
      "For a count of distinct service identities, replace the project line with “| distinct DeviceId | count”. Resolve duplicate physical identities separately.",
      "Three rows prove three unique physical PCs are exposed.",
      "The queried CVE guarantees that two installations completed their fix."
    ],
    "correct": "For a count of distinct service identities, replace the project line with “| distinct DeviceId | count”. Resolve duplicate physical identities separately.",
    "explanation": "For a count of distinct service identities, replace the project line with “| distinct DeviceId | count”. Resolve duplicate physical identities separately.",
    "sources": [
      "msrc",
      "cve",
      "k3",
      "pro2",
      "pro3"
    ]
  },
  {
    "module": 8,
    "id": "console-21",
    "lessonIndex": 21,
    "title": "Interpret a read-only Command Prompt · elevated inspection observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "Command Prompt · elevated inspection",
        "DISM /Online /Get-Packages | findstr /i \"ServicingStack\""
      ],
      [
        "Illustrative output",
        "Captured observation",
        "…ServicingStack…26100.9971…"
      ]
    ],
    "choices": [
      "This filtered excerpt identifies a candidate stack version. Inspect its package state in the full listing before marking the prerequisite satisfied.",
      "This one filtered line proves the servicing stack package is installed and healthy.",
      "The text proves the target monthly quality update is active."
    ],
    "correct": "This filtered excerpt identifies a candidate stack version. Inspect its package state in the full listing before marking the prerequisite satisfied.",
    "explanation": "This filtered excerpt identifies a candidate stack version. Inspect its package state in the full listing before marking the prerequisite satisfied.",
    "sources": [
      "ssu",
      "flow",
      "k4",
      "pro15"
    ]
  },
  {
    "module": 9,
    "id": "console-24",
    "lessonIndex": 24,
    "title": "Interpret a read-only .NET CLI observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        ".NET CLI",
        "dotnet --list-runtimes"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "Microsoft.NETCore.App 8.0.12 [C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App]\nMicrosoft.NETCore.App 8.0.14 [C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App]"
      ]
    ],
    "choices": [
      "Two hypothetical installed runtime versions tell you what this host can see. Check the application configuration and actual running process before deciding which one is active. Use the current support policy to identify patch targets.",
      "The output proves both runtimes are loaded by the same running app.",
      "Always remove the older runtime automatically before identifying app requirements."
    ],
    "correct": "Two hypothetical installed runtime versions tell you what this host can see. Check the application configuration and actual running process before deciding which one is active. Use the current support policy to identify patch targets.",
    "explanation": "Two hypothetical installed runtime versions tell you what this host can see. Check the application configuration and actual running process before deciding which one is active. Use the current support policy to identify patch targets.",
    "sources": [
      "netintro",
      "net",
      "more80",
      "netpatch",
      "pro5",
      "pro6",
      "dotDep",
      "managedRuntime"
    ]
  },
  {
    "module": 9,
    "id": "console-25",
    "lessonIndex": 25,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-ItemPropertyValue -LiteralPath 'HKLM:\\SOFTWARE\\Microsoft\\NET Framework Setup\\NDP\\v4\\Full' -Name Release"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "533509"
      ]
    ],
    "choices": [
      "The value is consistent with .NET Framework 4.8.1 on Windows 11 25H2. It cannot confirm a particular monthly security correction.",
      "The registry value alone proves the current monthly security update is installed.",
      "Release 533509 refers to modern .NET 10, which replaces Framework."
    ],
    "correct": "The value is consistent with .NET Framework 4.8.1 on Windows 11 25H2. It cannot confirm a particular monthly security correction.",
    "explanation": "The value is consistent with .NET Framework 4.8.1 on Windows 11 25H2. It cannot confirm a particular monthly security correction.",
    "sources": [
      "dotKB",
      "fx",
      "k4",
      "net",
      "fxpatch",
      "pro7",
      "net35Win11"
    ]
  },
  {
    "module": 9,
    "id": "console-26",
    "lessonIndex": 26,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-Process -Id 4820 -Module | Where-Object ModuleName -eq 'coreclr.dll' | Select-Object ModuleName, FileName"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "coreclr.dll   D:\\SchoolApps\\Inventory\\coreclr.dll"
      ]
    ],
    "choices": [
      "The module came from an application directory. Investigate the vendor build. Replacing only the centrally installed runtime may leave the running copy untouched.",
      "Servicing the shared runtime has already replaced the DLL at this private path.",
      "The path proves the publisher has shipped a fixed runtime version."
    ],
    "correct": "The module came from an application directory. Investigate the vendor build. Replacing only the centrally installed runtime may leave the running copy untouched.",
    "explanation": "The module came from an application directory. Investigate the vendor build. Replacing only the centrally installed runtime may leave the running copy untouched.",
    "sources": [
      "dotDep",
      "netpatch",
      "k4",
      "dotReleases",
      "pro4",
      "pro18"
    ]
  },
  {
    "module": 10,
    "id": "console-27",
    "lessonIndex": 27,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-MpComputerStatus | Select-Object AMRunningMode, AMProductVersion, AMEngineVersion, AntivirusSignatureVersion, AntivirusSignatureLastUpdated"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "AMRunningMode                    Passive\nAntivirusSignatureLastUpdated    12/10/2026 09:05"
      ]
    ],
    "choices": [
      "A fresh signature timestamp cannot establish which product supplies primary real-time protection. Correlate with the operating mode and device policy.",
      "A fresh signature timestamp proves Microsoft Defender is supplying primary real-time protection.",
      "Passive mode means signatures can never update."
    ],
    "correct": "A fresh signature timestamp cannot establish which product supplies primary real-time protection. Correlate with the operating mode and device policy.",
    "explanation": "A fresh signature timestamp cannot establish which product supplies primary real-time protection. Correlate with the operating mode and device policy.",
    "sources": [
      "def",
      "more81",
      "pro0"
    ]
  },
  {
    "module": 13,
    "id": "console-36",
    "lessonIndex": 36,
    "title": "Interpret a read-only Command Prompt observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "Command Prompt",
        "dsregcmd /status"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "AzureAdJoined    YES\nEnterpriseJoined NO\nDomainJoined     YES\nDeviceAuthStatus SUCCESS"
      ]
    ],
    "choices": [
      "This supports a hybrid-joined directory identity. Inspect the managed-device record separately for enrollment and recent contact.",
      "Hybrid join proves the Intune device record is currently enrolled and recently checked in.",
      "AzureAdJoined YES rules out domain membership."
    ],
    "correct": "This supports a hybrid-joined directory identity. Inspect the managed-device record separately for enrollment and recent contact.",
    "explanation": "This supports a hybrid-joined directory identity. Inspect the managed-device record separately for enrollment and recent contact.",
    "sources": [
      "more89",
      "enroll",
      "more90",
      "pro8"
    ]
  },
  {
    "module": 21,
    "id": "console-60",
    "lessonIndex": 60,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-WinEvent -LogName System -MaxEvents 50 | Select-Object TimeCreated, Id, ProviderName"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "Newest event  09:36 UTC\nOldest event  09:12 UTC\nIncident      08:50 UTC"
      ]
    ],
    "choices": [
      "The sample begins after the incident. An empty match in these 50 rows cannot rule out an earlier failure.",
      "No matching event in the newest 50 events means no incident occurred.",
      "The query output establishes the cause of the earlier failure."
    ],
    "correct": "The sample begins after the incident. An empty match in these 50 rows cannot rule out an earlier failure.",
    "explanation": "The sample begins after the incident. An empty match in these 50 rows cannot rule out an earlier failure.",
    "sources": [
      "ps",
      "logs",
      "pro16"
    ]
  },
  {
    "module": 21,
    "id": "console-62",
    "lessonIndex": 62,
    "title": "Interpret a read-only Command Prompt · elevated inspection observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "Command Prompt · elevated inspection",
        "DISM /Online /Cleanup-Image /CheckHealth"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "No component store corruption detected."
      ]
    ],
    "choices": [
      "The status check found no existing corruption flag. It does not examine every file or establish why a specific package failed.",
      "CheckHealth scanned every Windows system file and repaired all detected issues.",
      "A clean CheckHealth result proves every Windows update is installed."
    ],
    "correct": "The status check found no existing corruption flag. It does not examine every file or establish why a specific package failed.",
    "explanation": "The status check found no existing corruption flag. It does not examine every file or establish why a specific package failed.",
    "sources": [
      "dism",
      "logs",
      "pro26",
      "pro25"
    ]
  },
  {
    "module": 25,
    "id": "console-74",
    "lessonIndex": 74,
    "title": "Interpret a read-only PowerShell observation",
    "description": "This simulated output is abbreviated. No command executes on your system. What conclusion follows from the captured evidence?",
    "records": [
      [
        "Command to inspect",
        "PowerShell",
        "Get-DeliveryOptimizationStatus"
      ],
      [
        "Illustrative output",
        "Captured observation",
        "Peer bytes     125 MB to 165 MB\nHTTP bytes     440 MB to 500 MB"
      ]
    ],
    "choices": [
      "For this single job the interval contains 40 MB from peers and 60 MB from HTTP. Cumulative totals would produce a different ratio.",
      "The last cumulative peer count alone establishes the contribution in this measurement interval.",
      "Add both snapshots together to compute the percentage downloaded from peers."
    ],
    "correct": "For this single job the interval contains 40 MB from peers and 60 MB from HTTP. Cumulative totals would produce a different ratio.",
    "explanation": "For this single job the interval contains 40 MB from peers and 60 MB from HTTP. Cumulative totals would produce a different ratio.",
    "sources": [
      "do",
      "flow",
      "wsus",
      "pro14"
    ]
  }
];
const simulations = [
{...{"module":1,"id":"lab-0","lessonIndex":0,"title":"Try the checkout app","description":"Scan a book before and after the fix. Change the label to see when the error disappears.","fields":[["Label",["0042","0071","1042"]],["App rule",["Treat as quantity","Keep as text"]]],"sources":["intro","types","flow","hardware","memory","k3","k4","dotKB","build","hp"]},run:([a,b])=>[b==='Keep as text'?a:String(+a),b==='Keep as text'?'Every character survives. The catalog can look up the book.':a[0]==='0'?'A quantity loses its leading zeros. This lookup fails.':'This label works even with the bug. Testing 1042 alone would miss it.']},
{...{"module":1,"id":"lab-1","lessonIndex":1,"title":"Will the package fit?","description":"The installer needs 5 GB of temporary disk space.","fields":[["Free disk",["2 GB","5 GB","8 GB"]],["RAM",["8 GB","16 GB","32 GB"]]],"sources":["hardware","memory","more76","about","flow","logs"]},run:([a,b])=>[parseInt(a)<5?'Short by 3 GB':'Space check passed',b+' of RAM is working memory. Only the free drive space satisfies this test. Other prerequisites still apply.']},
{...{"module":3,"id":"lab-7","lessonIndex":7,"title":"Decode an OS build","description":"Compare three Windows 11 standard builds from December 10, 2026.","fields":[["Base build",["26100","26200","26300"]]],"sources":["k4","build","about","life","h1dec"]},run:([a])=>[a+'.10251','Windows 11 '+({26100:'24H2',26200:'25H2',26300:'26H2'})[a]+' · KB5143579. The same revision appears on different releases. Check the edition separately.']},
{...{"module":7,"id":"lab-19","lessonIndex":19,"title":"Which package needs a restart?","description":"Assume a supported and eligible device during a hotpatch month.","fields":[["Baseline",["Current","Missing"]],["Other installer",["Idle","Restart pending"]]],"sources":["restart","hp","more78","k3","dotKB","hpbase"]},run:([a,b])=>[a==='Missing'||b!=='Idle'?'Restart needed':'No restart indicated',a==='Missing'?'The baseline must be installed and restarted before the hotpatch. Check all other installers as well.':b==='Idle'?'The qualifying hotpatch can take effect in memory.':'The Windows hotpatch can succeed while another package still needs a reboot.']},
{...{"module":9,"id":"lab-26","lessonIndex":26,"title":"Who owns the runtime fix?","description":"A security fix was applied to the shared modern .NET installation.","fields":[["Application",["Timetable","Map","Library"]]],"sources":["dotDep","netpatch","k4","dotReleases","pro4","pro18"]},run:([a])=>a==='Timetable'?['Shared runtime','Check that the app starts with a compatible patched runtime.']:a==='Map'?['Bundled runtime','Get the publisher’s updated app package. The shared installation does not replace this copy.']:['.NET Framework','Check the applicable Framework update and restart state separately.']},
{...{"module":15,"id":"lab-43","lessonIndex":43,"title":"Move the offer date","description":"Suppose publication is Monday and all other requirements are met.","fields":[["Deferral",["0 days","1 day","3 days"]],["Device returns",["Monday","Friday"]]],"sources":["ring","time","more91","pro28","pro30","fxpatch"]},run:([a,b])=>[b==='Friday'?'Friday':['Monday','Tuesday','','Thursday'][parseInt(a)],'Earliest discovery in this simplified example. The PC must be online and scan. A deadline is a separate policy.']},
{...{"module":17,"id":"lab-49","lessonIndex":49,"title":"Predict the update path","description":"Assume licensed x64 clients, supported versions, an effective hotpatch policy and no other blocking conditions.","fields":[["VBS",["Running","Off","Unknown"]],["Month",["Hotpatch","Baseline"]]],"sources":["hp","hpbase","ring","hotlog"]},run:([a,b])=>[b==='Baseline'||a==='Off'?'Expect a full update':a==='Unknown'?'Collect more evidence':'Hotpatch possible',b==='Baseline'?'The baseline establishes a new foundation and needs a restart.':a==='Off'?'The VBS requirement is unmet. Check the standard update result.':a==='Unknown'?'A blank value cannot establish eligibility.':'Verify the current baseline and actual installation. An offer alone cannot prove success.']},
{...{"module":19,"id":"lab-56","lessonIndex":56,"title":"Change the denominator","description":"Keep 76 verified installations and four failures. Change the number without a current result.","fields":[["Unknown",["20","10","0","40"]]],"sources":["report","build","pro32","pro30","more90"]},run:([a])=>[(7600/(80+Number(a))).toFixed(1)+'% overall','76 of '+(80+Number(a))+' targeted devices are verified. Among 80 reporting outcomes, the rate stays at 95%.']},
{...{"module":27,"id":"lab-79","lessonIndex":79,"title":"Trace the December releases","description":"Switch between two documented Windows 11 25H2 paths. These are release records, independent of installation history.","fields":[["Path",["Hotpatch","Standard"]],["Date",["Dec 8","Dec 10","Dec 11","Dec 14"]]],"sources":["k3","k4","dotKB","cve","oob","cp"]},run:([a,b])=>{
 let j=['Dec 8','Dec 10','Dec 11','Dec 14'].indexOf(b),k=a==='Hotpatch'?j*2:j*2+1
 return [['26200.10185','26200.10248','26200.10187','26200.10251','26200.10188','26200.10253','26200.10191','No paired entry'][k],k===7?'The December 14 startup release in this exercise is for the hotpatch path.':('KB'+[5135659,5135566,5143587,5143579,5143900,5143899,5144098][k]+' · '+['Monthly security update','IIS security correction','Bluetooth calling correction','Limited startup correction'][j]+'. Check device history separately.')]
 }}
];
const calculations = [
  {
    "module": 4,
    "id": "calc-11",
    "lessonIndex": 11,
    "title": "Reconstruct an installation across time zones",
    "description": "The district reports as of 14:20 UTC. Use the given offsets for this exercise. A restarted device counts only with a subsequent successful result for the target. Which devices qualify at the cutoff?",
    "rows": [
      [
        "East · UTC−5",
        "09:12 restart",
        "09:21 success"
      ],
      [
        "Central · UTC+1",
        "15:09 restart",
        "15:15 success"
      ],
      [
        "West · UTC−8",
        "06:00 restart",
        "06:17 success"
      ],
      [
        "Island · UTC+9",
        "23:15 restart",
        "No fresh result"
      ]
    ],
    "columns": [
      "Device",
      "Local event",
      "Local verification"
    ],
    "fields": [
      [
        "Verified PCs",
        2,
        "Central and West verified at 14:15 and 14:17 UTC. East verified one minute after the reporting cutoff."
      ],
      [
        "Minutes past cutoff for East",
        1,
        "09:21 at UTC−5 converts to 14:21 UTC."
      ]
    ],
    "summary": "Report the snapshot as of 14:20. Preserve the late observation in the next report instead of changing history.",
    "sources": [
      "report",
      "logs",
      "build",
      "k2",
      "k4",
      "about"
    ]
  },
  {
    "module": 7,
    "id": "calc-20",
    "lessonIndex": 20,
    "title": "Audit a build-based detection rule",
    "description": "A dashboard accepts every 25H2 revision at or above 10251 as proof of the IIS fix and rejects all lower values. Use the December 10 IIS build mapping taught in M01.L10 (hotpatch KB5143587 revision 10187 / standard KB5143579 revision 10251) and the records below. The lower 10185 and 10248 revisions are prior releases; use only confirmed applicable completion for coverage. Count a false positive only when the dashboard says verified but the fix is confirmed absent. Keep unconfirmed installs separate.",
    "rows": [
      [
        "Hotpatch · 10187",
        "183",
        "Complete"
      ],
      [
        "Standard · 10251",
        "201",
        "Complete"
      ],
      [
        "Standard · 10248",
        "13",
        "Complete"
      ],
      [
        "Hotpatch · 10185",
        "3",
        "Complete"
      ]
    ],
    "columns": [
      "Path and revision",
      "PCs",
      "Status"
    ],
    "fields": [
      [
        "False negatives",
        183,
        "Revision 10187 includes the target fix in the hotpatch channel. The blanket rule rejects all 183."
      ],
      [
        "Verified coverage (%)",
        96,
        "Count 183 + 201 of the 400 devices, then multiply by 100."
      ]
    ],
    "summary": "For this date, the dashboard understated coverage by 45.75 percentage points. For a new month, rebuild the mapping from current source articles and applicable supersedence.",
    "sources": [
      "k3",
      "k4",
      "oob",
      "k6",
      "more79",
      "hp",
      "hpbase",
      "dotKB",
      "pro16"
    ]
  },
  {
    "module": 9,
    "id": "calc-26",
    "lessonIndex": 26,
    "title": "Count workload exposure, not PCs",
    "description": "Each of 120 computers runs all three applications. All shared modern .NET runtimes have been patched and the timetable app now loads the fixed runtime. The publisher has updated the private bundle on 75 PCs. Framework evidence is available on 90 PCs. Use application instances as the unit.",
    "rows": [
      [
        "Timetable",
        "Shared runtime",
        "120 verified"
      ],
      [
        "Maps",
        "Private bundle",
        "75 verified"
      ],
      [
        "Library",
        "Framework",
        "90 verified"
      ]
    ],
    "columns": [
      "App",
      "Dependency",
      "Result"
    ],
    "fields": [
      [
        "Unverified application instances",
        75,
        "The gaps are 45 map installations and 30 Framework-dependent installations."
      ],
      [
        "Minimum PCs with a gap",
        45,
        "If all 30 Framework gaps fall inside the 45 bundle gaps, only 45 distinct PCs need attention."
      ],
      [
        "Maximum PCs with a gap",
        75,
        "If the gaps are disjoint, 45 + 30 distinct PCs need verification."
      ]
    ],
    "summary": "A device-level join resolves the overlap. A working app does not prove a vulnerable dependency was updated.",
    "sources": [
      "dotDep",
      "netpatch",
      "k4",
      "dotReleases",
      "pro4",
      "pro18"
    ]
  },
  {
    "module": 18,
    "id": "calc-53",
    "lessonIndex": 53,
    "title": "Check a pilot expansion gate",
    "description": "Only distinct pilot devices count. Local rules require at least 97% verified across the pilot, at least 95% in every region, and zero critical workflow failures. Missing results stay in scope. Assume all workflow tests passed.",
    "rows": [
      [
        "Americas",
        "184 of 188",
        "0 failures"
      ],
      [
        "Europe",
        "96 of 100",
        "0 failures"
      ],
      [
        "Pacific",
        "11 of 12",
        "0 failures"
      ]
    ],
    "columns": [
      "Region",
      "Verified",
      "Critical tests"
    ],
    "fields": [
      [
        "Overall verified (%)",
        97,
        "291 of 300 devices have current verified results."
      ],
      [
        "Regions below their gate",
        1,
        "Pacific is at 11 of 12, or 91.7%. The aggregate hides that gap."
      ],
      [
        "Additional Pacific successes needed",
        1,
        "Twelve of twelve is the first whole-device result above 95% in this small cohort."
      ]
    ],
    "summary": "Hold expansion under this policy. Confirm the last result and repeat the gate review after material changes.",
    "sources": [
      "pilot",
      "health",
      "ring",
      "fxpatch"
    ]
  },
  {
    "module": 20,
    "id": "calc-59",
    "lessonIndex": 59,
    "title": "Separate failure rate from missing evidence",
    "description": "Four hundred managed PCs are targeted. A full download is insufficient to close the change. Use each row as a mutually exclusive current state.",
    "rows": [
      [
        "Verified",
        "322",
        "Current"
      ],
      [
        "Install error",
        "14",
        "Current"
      ],
      [
        "Restart pending",
        "24",
        "Current"
      ],
      [
        "No recent check-in",
        "40",
        "Stale"
      ]
    ],
    "columns": [
      "Status",
      "Devices",
      "Evidence"
    ],
    "fields": [
      [
        "Verified coverage (%)",
        80.5,
        "322 divided by all 400 targeted PCs."
      ],
      [
        "PCs with final outcomes",
        336,
        "Only 322 successes and 14 failed installations have a final outcome."
      ],
      [
        "Unresolved or stale PCs",
        64,
        "Pending restart and stale records total 24 + 40."
      ]
    ],
    "summary": "An installation error needs diagnosis. A missing observation needs a fresh report. A pending restart requires a separate follow-up.",
    "sources": [
      "logs",
      "trouble",
      "flow",
      "health"
    ]
  },
  {
    "module": 23,
    "id": "calc-68",
    "lessonIndex": 68,
    "title": "Deduplicate exposure before briefing",
    "description": "A scoped risk review covers three overlapping lists of device IDs. All 18 exposed machines are in the 60-device affected population. A second team flags 11 critical machines within those 60. Six are in both priority groups.",
    "rows": [
      [
        "Affected",
        "60",
        "Unique IDs"
      ],
      [
        "Externally exposed",
        "18",
        "Priority A"
      ],
      [
        "Critical service",
        "11",
        "Priority B"
      ],
      [
        "Both priority groups",
        "6",
        "Overlap"
      ]
    ],
    "columns": [
      "Population",
      "Count",
      "Meaning"
    ],
    "fields": [
      [
        "Unique priority devices",
        23,
        "Add 18 and 11, then remove the six duplicated device IDs."
      ],
      [
        "Remaining affected devices",
        37,
        "All 60 remain in scope. 60 minus 23 need handling outside the priority cohort."
      ]
    ],
    "summary": "Severity, exposure and service criticality carry different information. Keep a plan for both groups even when the first window has limited capacity.",
    "sources": [
      "msrc",
      "pilot",
      "kev",
      "pro2",
      "pro3",
      "report"
    ]
  },
  {
    "module": 26,
    "id": "calc-77",
    "lessonIndex": 77,
    "title": "Reconcile overlapping inventory pages",
    "description": "A reporting job received three successful pages after one retry. Treat the last column as IDs seen on any earlier successful page. The approved target inventory has 500 IDs. All returned IDs are in scope and unique within each page.",
    "rows": [
      [
        "Page one",
        "200",
        "0"
      ],
      [
        "Page two",
        "200",
        "7"
      ],
      [
        "Page three",
        "105",
        "3"
      ]
    ],
    "columns": [
      "Response",
      "Rows",
      "Repeats"
    ],
    "fields": [
      [
        "Distinct device IDs",
        495,
        "505 rows minus ten repeats equals 495 distinct returned identities."
      ],
      [
        "Target IDs unobserved",
        5,
        "500 targets minus 495 observed IDs."
      ],
      [
        "Inventory coverage (%)",
        99,
        "495 / 500 measures collection coverage, independently of patch state."
      ]
    ],
    "summary": "A complete sequence of responses still needs reconciliation to the approved inventory. Record missing IDs and avoid labeling this percentage patch compliance.",
    "sources": [
      "graph",
      "report",
      "paging",
      "more90"
    ]
  }
];
const releases = [
  [
    8,
    "Monthly security release",
    [
      "5135659",
      "10185",
      "k1"
    ],
    [
      "5135566",
      "10248",
      "k2"
    ],
    "Both paths have a monthly release. A completed December 8 deployment alone cannot establish that the later IIS correction is installed."
  ],
  [
    10,
    "Security OOB · IIS",
    [
      "5143587",
      "10187",
      "k3"
    ],
    [
      "5143579",
      "10251",
      "k4"
    ],
    "Both articles address CVE-2026-105519. A rule requiring revision 10251 across both paths would flag a device on the correct hotpatch. Verify the applicable path and completed result."
  ],
  [
    11,
    "Nonsecurity OOB · Bluetooth",
    [
      "5143900",
      "10188",
      "more79"
    ],
    [
      "5143899",
      "10253",
      "k6"
    ],
    "The symptom is hands-free calling. A successful pairing test alone cannot demonstrate recovery. Check both call directions on affected hardware."
  ],
  [
    14,
    "Hotpatch OOB · Startup",
    [
      "5144098",
      "10191",
      "k7"
    ],
    null,
    "This release addresses a startup issue on a limited set of devices. An installed cumulative fix can include earlier corrections without a separate installation event for every earlier release."
  ]
];
const clockSources=[
  "ring",
  "time",
  "more91",
  "pro28",
  "pro30",
  "fxpatch"
];
const releaseSources = [
  "hp",
  "hpbase",
  "types",
  "build",
  "kb517",
  "k1",
  "k2",
  "hotlog",
  "pro39",
  "k3",
  "k4",
  "dotKB",
  "cve",
  "oob",
  "cp",
  "k6",
  "k7",
  "more79"
];
const result=(heading,explanation,pass)=>({result:String(heading),explanation:String(explanation),pass});
function vary(options,id) {
  const seed=Array.from(id).reduce((sum,char)=>((sum*31)+char.charCodeAt(0))>>>0,0);
  const n=seed%options.length;
  return [...options.slice(n),...options.slice(0,n)];
}
function choice(p) {
  const options=vary(p.choices,p.id);
  const records=p.records?.map(([title,subtitle,detail])=>({title,subtitle,detail}));
  add({id:p.id,module:p.module,lessonIndex:p.lessonIndex,title:p.title,
    kind:"choice",description:(p.intro?p.intro+"\n\n":"")+p.description,
    fields:[{label:"Select the strongest conclusion",options}],records,
    reflection:p.reflection,sources:p.sources,evaluate(values=[]){
      if(!options.includes(values[0]))return result("Choose a response","Select one of the provided conclusions before checking.",false);
      const pass=values[0]===p.correct;
      return result(pass?"Correct":"Reconsider your decision",p.explanation,pass);
    }});
}
for(const p of choices)choice(p);
for(const p of simulations) {
  const fields=p.fields.map(([label,options])=>({label,options}));
  add({id:p.id,module:p.module,lessonIndex:p.lessonIndex,title:p.title,description:p.description,kind:"explore",fields,sources:p.sources,
    evaluate(values=[]){
      if(fields.some((f,i)=>!f.options.includes(values[i])))return result("Choose assumptions","Select one value in each field.",null);
      const answer=p.run(values);
      return result(answer[0],answer[1],null);
    }});
}
function number(value) {
  const text=String(value??"").trim().replace(/%$/,"").trim();
  return /^\d+(?:\.\d+)?$/.test(text)?Number(text):NaN;
}
for(const p of calculations) {
  add({id:p.id,module:p.module,lessonIndex:p.lessonIndex,title:p.title,description:p.description,
    kind:"calculate",fields:p.fields.map(([label])=>({label,input:"number"})),
    table:{heading:"Simulated evidence",columns:p.columns,rows:p.rows},
    sources:p.sources,evaluate(values=[]){
      let count=0;
      const detail=p.fields.map(([label,answer,why],i)=>{
        const ok=Math.abs(number(values[i])-answer)<0.00001;
        if(ok)count++;
        return label+" — "+(ok?"Correct":"Recheck")+". "+why;
      });
      const pass=count===p.fields.length;
      return result(count+" of "+p.fields.length+" correct",detail.join("\n")+(pass?"\n"+p.summary:""),pass);
    }});
}
// Preserve the original deadline / grace / exam-window calculator as a choice-driven simulation.
// The modern Windows 11 deadline policy bases enforcement on the later boundary.
const clockOptions=[["Deadline from scan (days)",["1","2","3","4","5"]],["Grace from pending restart (days)",["0","1","2","3"]],["Hours from discovery to pending restart",["2","8","24","32","48","72"]],["Campus time UTC offset (hours)",["-8","-6","-5","0","1","9","10"]]];
add({id:"deadline-clock",module:15,lessonIndex:43,title:"Will the restart enforcement boundary fall during an exam?",
 kind:"explore",description:"Assume Windows 11 25H2 with the separate modern quality deadline and grace policies. The PC discovers the update Monday 09:00 UTC, stays online, and makes no earlier restart. Daily testing runs 09:00 to 11:00 local time at a fixed offset. Calculate when the later deadline arrives and distinguish that time from an actual restart event.",
 fields:clockOptions.map(([label,options])=>({label,options})),sources:clockSources,
 evaluate(values=[]){
   if(clockOptions.some((f,i)=>!f[1].includes(values[i]))) return result("Choose assumptions","Select one value for each assumption.",null);
   const [d,g,h,o]=values.map(Number),deadline=9+d*24,grace=9+h+g*24,utc=Math.max(deadline,grace),local=utc+o;
   const day=(t)=>["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][((Math.floor(t/24)%7)+7)%7]+" "+String(((t%24)+24)%24).padStart(2,"0")+":00";
   const hour=((local%24)+24)%24;
   const overlap=hour>=9&&hour<11;
   return result(day(local)+" campus time", "Discovery plus deadline: "+day(deadline)+" UTC. Pending restart plus grace: "+day(grace)+" UTC. The later boundary is "+day(utc)+" UTC. "+(overlap?"It lies inside the daily testing window.":"It lies outside that daily testing window.")+" This predicts an enforcement boundary; verify actual restart timing and check policy and connectivity.",null);
 }});
// Preserve the original December side-by-side timeline. Real release records from the existing official references.
add({id:"december-release-timeline",module:27,lessonIndex:79,title:"Compare the December release paths",
 kind:"explore",description:"Choose a publication day and examine the published 25H2 builds on both hotpatch and standard paths. Publication is distinct from actual installation. Verify each release against the linked KB articles before applying its conclusions to a device.",
 fields:[{label:"Publication day",options:releases.map(([day])=>"Dec "+day)}],sources:releaseSources,
 evaluate(values=[]){
   const item=releases.find(([day])=>"Dec "+day===values[0]);
   if(!item)return result("Choose a date","Select one of the release dates.",null);
   const [day,title,hotpatch,standard,detail]=item;
   return result(title,"Hotpatch: KB"+hotpatch[0]+", build 26200."+hotpatch[1]+". "+(standard?"Standard: KB"+standard[0]+", build 26200."+standard[1]+".":"No new paired standard record shown; use the most recent applicable release record.")+" "+detail+" Track .NET Framework applicability, package and restart evidence separately.",null);
 }});
const order={explore:0,calculate:1,choice:2};
for(const bucket of catalogue)bucket.sort((a,b)=>a.lessonIndex-b.lessonIndex||(order[a.kind]-order[b.kind]));
return Object.freeze(Object.fromEntries(catalogue.slice(1).map((bucket,i)=>[i+1,Object.freeze(bucket)])));
})();
