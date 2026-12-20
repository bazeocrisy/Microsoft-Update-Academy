# Microsoft Update Academy — WCAG 2.2 AA remediation and verification
December 19, 2026 (Eastern Time). Candidate assessed locally before deployment.

## Scope and standards
Independent implementation review of the current unified Academy: dashboard, all 172 lessons, all 28 workshops, all 28 module-assessment routes, final exam, capstone, briefing, certificate, navigation, glossary and confirmation dialog. Target WCAG 2.2 AA using the official [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) and [W3C evaluation methodology](https://www.w3.org/WAI/test-evaluate/conformance/). This is a scoped automated-and-manual engineering audit, not a declaration of full formal conformance.

## Changes
| Criterion | Remediation |
|---|---|
| 1.1.1 Non-text content | Preserved all existing alt text; added expandable, resizable HTML transcripts to the 21 original technical diagrams, including 42 total photographic/diagram appearances. |
| 1.3.1 Relationships; 4.1.2 Name, role, value | Named glossary and confirmation dialogs, course navigation, code scroll regions and evidence table scroll regions; current assessment question gets aria-current; explicit text Passed/Done replaces ambiguous sidebar checkmark-only feedback; certificate learner name is no longer a competing H1. |
| 1.4.4 Resize text; 1.4.10 Reflow; 1.4.12 Text spacing | Flexible mobile header, narrower screen dashboard statistics, wrapping long words and narrower input sizing; scrolling retained only within inherently two-dimensional evidence and code. |
| 1.4.11 Non-text contrast; 2.4.7 Focus visible | Darkened interactive borders; visible high-contrast focus rings and current state indicators, including forced-colors support. |
| 2.1.1 Keyboard; 2.4.3 Focus order; 2.4.11 Focus not obscured | Focusable evidence tables/scrollable code, intentional feedback focus after question/briefing/capstone replacement, correct focus on assessment transitions, mobile navigation and dialog Escape/return; section navigation retains lesson. Non-sticky narrow header avoids focus obstruction. |
| 2.4.2 Page titled | Descriptive page title follows current course route. |
| 2.5.8 Target size (minimum) | Enforced 24 CSS px minimum on stand-alone interactive controls; larger side-rail controls. |
| 3.3.1 Error identification; 4.1.3 Status messages | Validation results get focus and are identifiable in text; progress counts and glossary search results announce status; unchanged storage message does not repeatedly announce on input. |

A footer links the shared Academy accessibility statement and feedback route. Lesson content, quiz answer keys, grading logic, source citations, scheduling, training records and original images remain unchanged.

## Retest evidence
- Browser: headless Chromium 158, Playwright, axe-core with WCAG 2.0 A/AA, 2.1 A/AA and 2.2 AA tags. Production font files and all 24 unique image filenames fetched and Git SHA-verified from the current repository.
- Baseline: 38 representative state/viewport records; 1 axe scrollable-region violation at narrow capstone table; manually reviewed supplementary incomplete ARIA and symbol-contrast findings and keyboard focus behavior.
- Full route run: **480 records** — 233 core route states at 1280px axe and 320px overflow checks, plus extra reachable seeded capstone, final (including active and submitted), certificate, expanded table, glossary and confirmation dialog states. **0 axe violations, 0 incomplete findings, 0 document-level horizontal overflows** among tested records.
- Asset-backed representative retest: **38 records**, axe at 1280px and 320px, **0 violations, 0 incomplete findings, 0 document overflow**. No changes to font/image binaries.
- Additional 1.4.12 and 1.4.4 checks: 320px viewport with WCAG text-spacing overrides and 640px with 200% base font size; **410 page/configuration records, 0 document overflow or measured clipped-text failures** in tested elements.
- Keyboard: **16 checks** passed in live headless browser, including actual Tab/Enter/Space/Arrow/Escape interactions on skip/section links, wrong/empty/correct quiz feedback, glossary and confirmation, mobile navigation, workshop error, exam question transitions, briefing, horizontal evidence-table scrolling, capstone and certificate.
- Regression: existing comprehensive current-audit.cjs checked 172 lessons, 549 knowledge checks, 122 graded workshops, 290 module assessment items, 100 final items, alternates and persistence. All passed; existing storage-repro.cjs conflict checks passed.

## Limitations and next validation
Actual assistive technologies (NVDA, Windows Narrator, VoiceOver), physical mobile devices, people with disabilities, every closed disclosure's unique fully expanded state, all possible exam feedback combinations, external Microsoft documentation, third-party browsers and assistive tools, and generated print/PDF tagging were not independently tested. Keyboard/axe evidence is not proof of all success criteria. This audit sampled actual interactive transitions; seeded eligibility only unlocked views for browser testing while the separate full logic regression exercised every answer/workshop gate. Decorative/diagram contacts were visually reviewed, but raster image text was not instrumentally measured pixel-by-pixel for color contrast; HTML alternatives preserve the information. A formal WCAG 2.2 AA conformance declaration remains withheld until these gaps are covered.

## Manifest
| File | Original Git blob | Candidate Git blob |
|---|---|---|
| docs/index.html | cbce0506ba96fc211418984263901aae062a21c6 | 2c5d5acc3af7d95a3708869eb4bbb9aba4fedf5e |
| docs/app.js | 9b4683656fc78e1af7271eec67b5f12d21cbd61b | cae10e3c4d44edbbfa54fb85ae10fbe6eb5b6e45 |
| docs/style.css | fc037108e01c01c6de1240826543c9257ced7158 | 50e07f85a512973833d4c1104fabeeaba2a93733 |

Test evidence in candidate working directory: release-route-results.json, asset-backed-results.json, keyboard-results.txt, regression-results.txt, storage-results.txt, spacing.log, and three test scripts wcag-browser.cjs, wcag-keyboard.cjs, wcag-spacing.cjs. Use suitable Chromium/axe installation and environment paths when repeating.
