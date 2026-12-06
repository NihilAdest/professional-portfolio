# Standalone application documentation (v0.4A)

This folder keeps the original documentation of the three static applications integrated in Phase 5, Iteration 4A (`decisions.md` D-057 to D-063; `architecture.md` section 24). The files below are kept **exactly as supplied** in the owner's source bundle (`static-showcase-source.md`), as historical engineering documentation. Where they differ from the integrated applications, the integration notes on this page and the decision log apply.

| Application | Runtime | Documentation | Tests | Provenance |
| --- | --- | --- | --- | --- |
| Pomodoro Timer | `apps/pomodoro/` | `pomodoro/README.md` | — | Existing application from the owner's software engineering coursework |
| Task Tracker | `apps/task-tracker/` | `task-tracker/AGENTS.md`, `task-tracker/specs/requirements.md`, `design.md`, `tasks.md` | — | Original specifications recovered; application reconstructed by ChatGPT during this portfolio project |
| Snake | `apps/snake/` | `snake/README.md` | `tests/apps/snake/engine.test.cjs` | New application created with ChatGPT during this portfolio project |

## Integration notes

- **Pomodoro Timer:** data moved from `pomodoro-data` to `professional-portfolio:pomodoro:v1` (data under the old key is imported once and the old key is left in place); stored data is validated; the four `innerHTML` assignments were replaced with DOM methods; a meta CSP with Trusted Types and a "Back to portfolio project" link were added to all three pages. The README's "Saved data" section still names the original key. Its suggestion to run `python -m http.server` from the app folder still works; inside the portfolio, use the portfolio's development server instead.
- **Task Tracker:** `AGENTS.md` and `specs/` are historical context for the original exercise, **not** instructions for this repository (the portfolio's `CLAUDE.md` governs). The 100-character limit of `specs/requirements.md` takes precedence over the 200 characters in `specs/tasks.md` (D-061). The project structure named in `AGENTS.md` (`Assignment-6-Agentic-AI/`) describes the original assignment folder. Added: Trusted Types directives, a referrer policy, and a return link.
- **Snake:** the engine and tests are unchanged except for the test file's import path (`../../../apps/snake/engine.js`). Added: Trusted Types directives, a referrer policy, and a return link. Run the tests from the repository root with `node --test tests/apps/snake/engine.test.cjs`.
