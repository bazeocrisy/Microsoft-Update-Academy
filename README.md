# Microsoft Update Academy

An independent, unified course in Windows servicing, .NET updates, Intune policy, deployment troubleshooting and monthly security briefings.

[Start the course](https://bazeocrisy.github.io/Microsoft-Update-Academy/#M01/M01.L1) · [Learning Hub](https://bazeocrisy.github.io/PowerShell-Architecture-Academy/?view=academy-v2)

The curriculum contains 28 modules, 172 lessons, 549 lesson knowledge checks, 28 workshops with 122 graded exercises, and 290 module assessment questions. Progress through a fictional enterprise deployment capstone, a 100-question final assessment and a technical briefing with a scoring rubric. Alternate questions appear on retakes. The certificate records successful independent study, including the required practical and briefing activities.

## Using the course

- Open the course in a modern browser with JavaScript enabled. No account, Windows installation or tenant connection is required.
- The course uses browser-local storage to keep progress, notes and practice responses. They do not automatically follow you to another browser or computer. Export a progress backup regularly; import it on another device to continue. Keep only one active course tab at a time to avoid conflicting changes.
- Use fictional data only. Keep sensitive details out of notes, examples and issue reports.
- The December 2026 exercises are dated teaching examples. Check current official sources before making operational decisions.
- The printable certificate records independent study. Microsoft does not issue or endorse it.
- Use PowerShell Academy for command practice and Patch Intelligence to apply learning against current Microsoft release information; follow their links from the Learning Hub.

## Project layout

GitHub Pages serves the static files under `docs/` on `main`. The site has no build step. Source articles open separately, keeping the course available in the original tab.

Run the unified-app regression with Node.js from the repository root:

```sh
node current-audit.cjs
```

The regression loads the same script list that the current `docs/index.html` uses. It exercises lesson routes and quiz feedback, graded workshops, module and final exam gates, retake variants, capstone reconciliation, briefing and certificate eligibility, source-key resolution and persisted progress. It uses mocked browser DOM events and expected-answer data to verify the app logic; it is not a live browser accessibility audit, independent semantic review of every question, or real Windows/Intune execution test. The seven numeric workshop examples and capstone counts are independently calculated in the test.

Earlier `verify-academy.cjs` and `verify-regression.cjs` scripts pertain to the previous two-track implementation. Consult the audit documents for prior reviews:

- [Expert depth audit](EXPERT-DEPTH-AUDIT.md)
- [Qualification audit](QUALIFICATION-AUDIT.md)
- [Advanced diagnostics audit](ADVANCED-DIAGNOSTICS-AUDIT.md)

DM Sans is distributed with its [font license](docs/OFL.txt).
