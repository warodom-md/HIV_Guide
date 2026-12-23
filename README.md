# HIV Guide
### คู่มือเอชไอวี

A bedside reference for HIV care in Thailand, by Warodom Phaenthong, M.D. It follows the Thai HIV guideline 2021/2022
(Division of AIDS and STIs, Department of Disease Control) and, for PrEP, the Thailand National Guidelines for PrEP 2025.
It is one self-contained HTML page (`hiv-guide.html`, opened by `index.html`) that runs in the browser, in English and Thai,
with no installation. Nothing you type is saved or sent anywhere.

It is decision support for healthcare professionals, not a substitute for the guidelines, product labels or clinical judgement.

**Open it:** https://sirmarkthemighty-ctrl.github.io/HIV_Guide/

## What it contains

- **Patient Planner**: enter age, ART start, last CD4 and viral load, creatinine clearance and hepatitis results; it writes a
  plan from the guideline rules in the app, with the source pages on each line. Six sample (made-up) cases are included.
- **Diagnosis Guide**: testing algorithms and result tables (guideline section 1), pregnancy, repeat testing, infants.
- **Regimens Guide**: first-line, special populations (TB, hepatitis B, kidney, pregnancy), PEP and PrEP summaries, failure
  and second-line switches.
- **Follow-up Guide**: lab timetable by visit (baseline, 6, 12, 18, 24 months), adherence, IRIS.
- **OI Guide**, **Drug Interactions**, **Renal Adjuster**.
- **PrEP Guide** (Thai PrEP guideline 2025) and **PEP Guide** (Thai HIV guideline, section 6.3.2).
- The 24 antiretroviral drugs as cards, list or table, with filters by country (Thailand, US, UK, EU, Japan), registration status,
  GPO, NLEM, class and clinical properties, side-by-side comparison, and sources on each block (printed page numbers).

Tap the version badge next to the title for the changelog. Anything the sources do not cover is shown as N/A, not guessed.

## Source

Edit `hiv-guide.src.html`, then run `npm install` (once) and `npm run build`. That writes `hiv-guide.html`, the published page, with
React and the Tailwind styles inside it, so it loads no outside scripts (only the web fonts, which have fallbacks). Do not edit
`hiv-guide.html` by hand: the next build replaces it.

The audit scripts in
`.claude/` walk every screen in both languages at the current window width: serve the folder
(`node .claude/serve-static.js 8765`), open `http://localhost:8765/hiv-guide.html`, load `/.claude/ui-audit.js` and
`/.claude/ui-audit-hiv.js` in the page, and run `__hivAudit()`.

## Licence

Copyright (c) 2026 Warodom Phaenthong, M.D. The app's code and text are licensed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): share and adapt for non-commercial use,
with credit, under the same licence. The guideline content, drug brand names and registers belong to their owners;
see `NOTICE`.
