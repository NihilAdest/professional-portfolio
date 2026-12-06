# Professional Cybersecurity Portfolio

> **Status: In development — Phase 2 (Requirements Engineering).**
> The application has **not** been implemented, tested, or deployed yet. This README is a preliminary skeleton containing the six sections required by the assignment. Sections marked *To be completed* will be filled in as the project progresses, based only on actual project events.

An AI-assisted professional cybersecurity portfolio website developed through a structured software development life cycle (SDLC), as a university final project in AI-assisted software engineering.

---

## 1. Project Overview

**Project name:** Professional Cybersecurity Portfolio (working title; final name to be decided)

**Purpose:** A professional portfolio website presenting the owner's education, technical skills, experience, projects, and contact information to recruiters, technical hiring managers, employers, and academic evaluators. The project also demonstrates disciplined, AI-assisted engineering across all six SDLC areas.

**Planned MVP features** (approved scope, not yet implemented):

- Single-page site with semantic HTML and anchor navigation
- Introduction, education, experience, technical skills, projects, and contact sections
- Project cards with expandable details and category filtering
- Persistent light/dark theme
- Responsive and accessible desktop and mobile layouts
- Professional contact and profile links; résumé PDF link if a public-safe résumé is available

See [`docs/planning.md`](docs/planning.md) for full scope, deferred features, and milestones.

**Live site:** Not yet deployed.

## 2. Architecture Summary

*To be completed after Phase 3 (System and UI Design).*

Approved direction so far: a static, client-side site built with HTML5, CSS3, and vanilla JavaScript, hosted on GitHub Pages, with no backend, database, or framework. Essential content is static HTML; JavaScript adds category filtering and theme switching as progressive enhancement. Playwright is planned for automated testing. See [`docs/decisions.md`](docs/decisions.md).

## 3. AI Models and Tools Used

*To be completed as the project progresses. Only tools actually used will be listed.*

| Tool | Role so far |
| --- | --- |
| ChatGPT (GPT-6.2) | Primary engineering advisor: initial project planning and roadmap; drafting the persistent Claude project instructions, `assignment.md`, `project-context.md`, the starter prompt, and task specifications; cross-model evaluation (including review of PR #1); diagnosing the local PowerShell npm issue |
| Claude (Opus 5.5) | Primary implementation agent: technical evaluation, planning and requirements documentation, agent instructions; later implementation and testing |

Additional AI tools are optional and will be added only when justified.

## 4. AI Engineering Analysis

*To be completed. This section will be grounded in the entries recorded in [`docs/ai-interaction-log.md`](docs/ai-interaction-log.md), including AI successes, mistakes, corrections, tradeoffs, and prompting strategies.*

## 5. Engineering Reflection

*To be completed by the owner at the end of the project.*

## Deployment

*To be completed in Phase 7.* Deployment instructions for GitHub Pages will be documented here once deployment has been performed and verified.

## 6. Supporting Documentation and Context Files

| File | Purpose | Status |
| --- | --- | --- |
| [`CLAUDE.md`](CLAUDE.md) | Authoritative agent instructions and AI development workflow | Draft (Phase 1; refined in Phase 4) |
| [`docs/assignment.md`](docs/assignment.md) | Original assignment instructions (authoritative academic requirements) | Original |
| [`docs/project-context.md`](docs/project-context.md) | Original Phase 0 project context (historical preliminary baseline) | Original, with status note |
| [`docs/planning.md`](docs/planning.md) | Project plan and risk assessment | Approved (Phase 1) |
| [`docs/decisions.md`](docs/decisions.md) | Engineering decision log | Living document |
| [`docs/ai-interaction-log.md`](docs/ai-interaction-log.md) | AI interactions, orchestration, evaluations, corrections, evidence references | Living document |
| [`docs/requirements.md`](docs/requirements.md) | Functional, non-functional, and content requirements; personas; user stories; acceptance criteria; traceability | Reviewed; approved baseline upon owner merge of PR #2 |
| `docs/architecture.md` | System architecture and UI/UX design | Planned (Phase 3) |
| `docs/security.md` | Security and privacy requirements | Planned (Phase 3) |
| `docs/testing.md` | Testing strategy, actual results, production verification | Planned (Phase 6) |
| `screenshots/` | Screenshots of all AI prompts and interactions and of the application, in phase folders `00-setup/` through `08-final-application/` | Planned; no screenshots committed yet |
