# Advanced diagnostics release audit — December 19, 2026

## Scope and result
Release candidate compared against qualification release 8e529c648d255e2ba88413755bd868648aa3cd80. All 28 modules and 172 lessons remain. Every original lesson block is preserved in order, and all 527 prior lesson questions are unchanged. Existing module assessments (290), final assessment (100) and alternate bank (56) remain unchanged. Added 11 field guides, 17 code/log exhibits, 22 knowledge checks, and 11 graded practical cases (47 response fields). New graded work participates in module mastery and certificate eligibility; existing assessment scores remain.

| Lesson | Added field guide |
|---|---|
| M07.L6 | Hotpatch provider discovery and time-window investigation |
| M08.L6 | Catalog/checkpoint prerequisites and DISM evidence |
| M09.L6 | .NET runtimeconfig, architecture and loaded runtime |
| M10.L6 | Defender event interpretation and source fallback |
| M19.L5 | WUfB reports schemas, KQL and observation timestamps |
| M19.L6 | KQL roster left join, deduplication and coverage |
| M20.L3 | WU, USO, CBS timelines and source errors |
| M20.L5 | SetupDiag feature-upgrade failure analysis |
| M21.L6 | CBS, DISM and SFC evidence, inspection versus repair |
| M26.L5 | Read-only Graph paging, throttling and retry |
| M27.L6 | December mixed servicing-path case and coverage adjudication |

## Verification before publication
- Baseline regression: all 172 lessons, 549 lesson checks, 290 module exam items, 100 final items, 56 alternate items; no failures.
- Diagnostic regression: 1,889 assertions, zero failures; 11 added labs pass with independently specified correct responses. Every added response field tested wrong and blank; rejected. Verified lesson content precedes knowledge checks, sources resolve within the course data, previous assessment data retained, and new mastery requirements cannot be bypassed through old course progress alone.
- Reference calculations independently computed using SQLite's window and left-join semantics for the supplied KQL datasets: lesson 5 targets, 2 verified, 1 failed, 2 unknown, 40%; lab 6 targets, 3 verified, 1 failed, 2 unknown, 50%. This is not native Kusto execution.
- Browser candidate walkthrough: keyboard and pointer selection through M19.L6; wrong and correct knowledge check; workshop evidence clicked, incorrect numeric response rejected (4/5), corrected response accepted, reload retains passed case. A pre-existing global sticky aside rule obscured interactive controls and hid sources at mobile widths. Scoped sidebar CSS to direct layout child and retested desktop clicks successfully.
- Microsoft documentation consulted for new material: Windows Update log files, SetupDiag, CBS servicing repair, official reporting table schemas, Kusto operators, checkpoint cumulative updates, .NET runtime selection, Defender update sources/events, Graph paging and throttling. Course references are available beside applicable concepts. Source registry has 212 unique URLs; not all historical URLs were HTTP-tested in this release.

## Boundaries
Authentic short Microsoft-published SetupDiag and CBS examples are identified as such. Other records are labeled synthetic or normalized instructional evidence, not actual government/workplace logs. The KQL examples and Graph pseudocode do not run against a live tenant. No access to a Windows endpoint, real Azure Kusto workspace or Intune tenant was used. No production settings, policies or devices were changed. WUfB reports availability caveats for government clouds remain. Automated regression and sampled browser testing do not constitute independent human certification or exhaustive visual/accessibility testing.
