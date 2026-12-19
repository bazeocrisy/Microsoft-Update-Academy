# Microsoft Update Academy

An independent course in Windows servicing, .NET updates, Intune policy, deployment troubleshooting and monthly security briefings.

[Start the Practitioner course](https://bazeocrisy.github.io/Microsoft-Update-Academy/) · [Start with Foundations](https://bazeocrisy.github.io/Microsoft-Update-Academy/?track=foundations#lesson/0)

Each track includes 28 modules, 84 sections, questions with worked explanations, and an assessment. Use the Field lab to investigate seven cases, the Briefing room to rehearse a monthly decision, and the capstone to reconcile a fictional 240-device deployment.

## Using the course

- Open the course link in a modern browser with JavaScript enabled. No account or tenant connection is required.
- Each track stores progress, notes and practice responses in the current browser on this site. They do not follow you to another computer. Use the notebook and briefing exports to keep your own copies.
- Use fictional data only. Keep sensitive details out of notes, examples and issue reports.
- The December 2026 exercises are dated teaching examples. Check current official sources before making operational decisions.
- The printable certificate records independent study. Microsoft does not issue or endorse it.

## Project layout

GitHub Pages serves the static files under `docs/` on `main`. The site has no build step. Source articles open separately, keeping the course available in the original tab.

Run the following checks with Node.js from the repository root.

```sh
node verify-academy.cjs
node verify-academy.cjs foundation
node verify-regression.cjs
```

DM Sans is distributed with its [font license](docs/OFL.txt).
