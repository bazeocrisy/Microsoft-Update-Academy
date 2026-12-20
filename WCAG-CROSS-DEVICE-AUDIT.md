# Microsoft Update Academy cross-device WCAG 2.2 AA release audit
Date: 2026-12-20 (Eastern Time). Baseline: 39a58bae5e9079f80d57c41f684c471e28bc1f7d. Candidate is not a formal accessibility conformance certification.

## Release disposition
Staged for QA, not approved for production publication until actual-device and assistive-technology checks are completed or the owner expressly accepts the documented residual scope. No course content, answer keys, progress schema, tenant connections, or production device settings changed.

## Defect and resolution
- **MUA-CD-01 — High, resume consistency:** WebKit iPhone portrait and landscape stress tests (233 consecutive course route visits) could exhaust the History API update budget. The previous app silently ignored history exceptions; a stale hash could override the current lesson saved in browser storage on reload. The correct answer remained stored but the student was returned to an unrelated lesson. A fallback fragment-navigation experiment was also unreliable under stress. Fixed by separately recording the current route in sessionStorage per tab, prioritizing that validated route only on a genuine reload, and correcting a stale valid URL hash when possible. Normal deep links remain authoritative when opening a new document; initial keyboard focus and section anchors remain unchanged. No answer or score migration.
- **MUA-CD-02 — Medium, WCAG 1.3.5:** Certificate learner name lacked a programmatic personal-data input purpose. Added autocomplete=name for the learner, and conditionally identify the reviewer as the learner only in self-review mode; mentor review explicitly does not autofill the learner name. Eight profile workflows verify both modes and the certificate field.
- Firefox axe initially reported indeterminate contrast on offscreen sidebar items after scrolling to the export/reset controls. DOM measurement confirmed these were scrolled out of the visible internal sidebar, not overlapped visible text. Retest at the top of the scroll container found zero indeterminate results. No unnecessary CSS patch was made.
- Five external links initially returned transient HTTP 503 responses. All 219 unique discovered documentation/navigation URLs returned 2xx on retry. No source replacements were needed. This is reachability only, not renewed technical accuracy verification.

## Candidate verification results
| Test | Result |
|---|---|
| Desktop Chromium 1366×768, Firefox 1280×800 | 236 route-state checks and 6 workflows per profile; no failures |
| Android Pixel 7 emulated, portrait/landscape, Chromium | Same; no failures |
| iPhone 13 emulated, portrait/landscape, Playwright WebKit | Same; no failures |
| iPad gen 7 emulated, portrait/landscape, Playwright WebKit | Same; no failures |
| All eight profiles combined | 1,888 route-state checks; 48 workflow groups; 128 representative axe checks; no violations, indeterminate checks, document overflow, or captured app errors |
| Forced History API failure | 8/8 profile groups; refresh on correct lesson, correct hash repair, distinct new-tab deep link and per-tab reload preservation |
| Expanded state checks | 464 Chromium page/configuration records at 320 and 1280 CSS pixels; all lesson disclosures expanded, graded workshops, unlocked active assessments, capstone, briefing, certificate; zero axe violations, incomplete checks, overflows, or undersized measured main buttons/summary targets |
| Existing baseline WCAG sweep | 480 records; no violations or document overflow (before patch); prior 410 spacing/200% checks also rerun before final navigation-only adjustment |
| Keyboard suite | 16/16 actual keyboard workflow checks on final code; skip link, quiz feedback, glossary, reset, mobile menu, exam focus, evidence table scroll, briefing, capstone, certificate |
| Full logic regression | 172 lessons, 549 quizzes, 28 workshops, 122 graded exercises, 290 module questions, 100 final questions, 56 alternate variants; zero errors; 252 reference keys resolved; all 28 modules and certification eligibility verified; mock reload persistence passed |
| Storage conflict | Stale-tab overwrite prevention passed |
| External links | 219/219 HTTP 2xx after retry; Graph API endpoint shown as instructional code was not called |

Route-state tests use the real app on isolated localhost and browser engines, not production user data. Seeded mastery is used only to access UI states; the separate logic regression actually exercises the grading gates. Touch emulation includes tapping the lesson check and phone menu. Browser workflows use local synthetic progress, exported/imported backups, and reset cancellation. No physical device farm credentials, OS-native screen reader, actual Intune/Windows systems, or paid resources were used.

## WCAG 2.2 A/AA criterion coverage and limitations
Reference: https://www.w3.org/TR/WCAG22/ . Coverage labels: **E** engineering evidence (not a formal conformance result); **NA** no applicable content in inspected course; **P** pending manual verification.
| Criterion(s) | Coverage | Evidence / outstanding work |
|---|---|---|
| 1.1.1 | E/P | Alt text and text alternatives present; axis/figure meaning reviewed in prior audit; actual screen reader and raster visual equivalence review pending. |
| 1.2.1–1.2.5 | NA | No synchronized audio/video learning media or live streams in the inspected course. |
| 1.3.1, 1.3.2, 1.3.3 | E/P | Structural headings, labelled groups, disclosures, evidence tables and meaningful content order; AT reading-order confirmation pending. |
| 1.3.4 | E | Both mobile orientations tested on two engines, no orientation lock. |
| 1.3.5 | E/P | Certificate learner name and self-review reviewer have autocomplete=name; mentor reviewer is not assumed to be the learner. Eight profile checks passed; OS-native autofill and AT pending. |
| 1.4.1, 1.4.2 | E/NA | Text feedback and status labels supplement color; no auto audio. |
| 1.4.3, 1.4.11 | E/P | axe contrast, measured controls and focus treatment; manually examine raster diagram text and OS forced colors. |
| 1.4.4, 1.4.10, 1.4.12 | E/P | 200% base-font and 320px spacing/reflow checks, portrait/landscape, no document-level overflow. Check physical device OS text scaling and browser zoom. |
| 1.4.5 | E/P | Technical diagrams retain selectable text alternatives. Review whether all image text is essential versus available as equivalent styled HTML. |
| 1.4.13 | E/P | No hover-only essential workflow identified; manually confirm all tooltip/hover states. |
| 2.1.1, 2.1.2, 2.1.4 | E/P | 16 keyboard workflows; native dialog dismissal and focus return; no single-character shortcuts found. Exhaustive keyboard tab traversal with AT pending. |
| 2.2.1, 2.2.2 | NA | No timed assessment or auto-advancing content found. |
| 2.3.1 | NA | No flashing or auto animation found. |
| 2.4.1–2.4.7, 2.4.11 | E/P | Skip link, meaningful route titles, focus order, descriptive links, dashboard and module nav, headings/labels, visible focus; actual screen-reader and complete focus-obscuration walkthrough pending. |
| 2.5.1–2.5.4 | E/P | Single-point native controls, visible labels and no motion activation; physical gestures/pointer cancellation pending. |
| 2.5.7 | NA | No drag-only task; code/table scroll with keyboard support. |
| 2.5.8 | E/P | No undersized visible main buttons/disclosure summaries in 464 records; assess all inline target-spacing exceptions and physical touch. |
| 3.1.1, 3.1.2 | E/P | Document language English; manually review phrases in other languages, if introduced. |
| 3.2.1–3.2.4, 3.2.6 | E/P | Consistent menu, footer/help, no change of context from focus alone, native dialogs/quiz and form behaviors; manual AT verification pending. |
| 3.3.1–3.3.4, 3.3.7, 3.3.8 | E/P/NA | Text validation, form labels, explanations, reset confirmation; no login or financial/legal submission. Review redundant entry and input suggestions on real forms. |
| 4.1.2, 4.1.3 | E/P | axe name/role/value, status announcements and focus on feedback; actual spoken announcement, VoiceOver/TalkBack/NVDA verification pending. |

WCAG Level AA requires all applicable Level A and AA success criteria, across complete pages and complete processes. Automated coverage is not a certification. 4.1.1 Parsing was removed from WCAG 2.2. Remaining gates: actual iPhone Safari/iPad Safari/Android Chrome hardware including zoom, virtual keyboard, backup/share/import, VoiceOver/TalkBack; Windows desktop NVDA/Narrator and keyboard; real printed certificate readability; raster alternative fidelity and manual review of remaining criterion items above. Any defect must be corrected on branch and all affected tests rerun before production release.

## Candidate file manifest
- docs/app.js: 8d952ff8c86a0f66cbc64e508087d5ce7c785839
- docs/index.html: 122564d034ba865f1c09fb722e0cbfe75f3a9464
- docs/style.css unchanged: 50e07f85a512973833d4c1104fabeeaba2a93733

## Reproducible QA
Install Playwright and axe-core in an isolated test environment (npx playwright install chromium firefox webkit). From repository root run node cross-device-audit.cjs, node resume-regression.cjs, and node expanded-audit.cjs; optionally set CHROMIUM_PATH and AXE_PATH to verified local installations. Scripts host a temporary localhost copy and only modify isolated synthetic browser data. Comparison scripts and machine-readable results are attached to the QA branch.
