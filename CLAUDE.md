# ProcessMind Audit Tool — Claude Context
**Last updated:** June 2026
**Version:** 1.0.0

## What This Is
A standalone 7-step guided discovery tool for ProcessMind LLC client engagements. Runs the audit interview flow, captures notes at each step, and generates a formatted PDF-ready report. Built in React/Vite, deployed to GitHub Pages.

## Current Status
- **Live:** https://mysterwolf.github.io/processmind-audit/
- **Deployed from:** gh-pages branch
- **Repo:** https://github.com/MysterWolf/processmind-audit

## Tech Stack
| Layer | Choice | Notes |
|-------|--------|-------|
| Framework | React/Vite | Single file component — all logic in App.jsx |
| Hosting | GitHub Pages | gh-pages branch, subdirectory path |
| Fonts | Cormorant Garamond, DM Mono, DM Sans | Google Fonts via @import |

## Key Files
| File | Purpose |
|------|---------|
| `src/App.jsx` | Entire application — steps, report view, all state |
| `vite.config.js` | `base: '/processmind-audit/'` — required for GH Pages subdirectory |
| `package.json` | `predeploy` + `deploy` scripts; `homepage` field |

## Architecture
Single-component app — no router, no external state library.

Three phases managed by `phase` state:
- `opening` — client/industry/problem intake form
- `steps` — 7-step guided interview (Map → Fail → Fit → Separate → Backend → Own → Extend)
- `report` — auto-generated report with critical findings, what becomes possible, next step

Step data stored in `data.steps` keyed by step id. `draft` holds the current textarea value between saves.

## The 7 Steps
| # | Name | Question |
|---|------|---------|
| 01 | Map | What are the actual rules? |
| 02 | Fail | Where does it break? |
| 03 | Fit | What do they already use? |
| 04 | Separate | What's intake vs output? |
| 05 | Backend | Where does knowledge live? |
| 06 | Own | Who needs to feel invested? |
| 07 | Extend | What becomes possible? |

## Invariants — Never Change These
- **`vite.config.js` base must be `'/processmind-audit/'`** — GitHub Pages subdirectory path; changing breaks all asset loading
- **Single-component architecture** — all logic lives in App.jsx; do not split without a clear reason
- **Brand palette** — `#1A1714` ink, `#F4F0E8` background, `#C4A962` gold, `#8A8278` muted — matches ProcessMind LLC identity

## Deploy
```bash
npm run deploy   # builds then publishes to gh-pages branch
```

## Claude Code Session Starter
"I'm working on the ProcessMind audit tool at github.com/MysterWolf/processmind-audit. Read CLAUDE.md. The vite.config.js base must stay as '/processmind-audit/'. All logic is in src/App.jsx — single component, three phases (opening/steps/report). Confirm before making any changes."
