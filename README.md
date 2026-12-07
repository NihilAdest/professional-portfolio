# Professional Cybersecurity Portfolio

> **Status: In development — Phase 5, v0.4A (static application integration) in review.**
> v0.1 (multi-page structure and styling), v0.2 (content, project search, appearance modes), and v0.3 (Twilight and Sunset redesign) were merged by the owner. v0.4A adds three standalone browser applications (Pomodoro Timer, Task Tracker, Snake) to the Projects section; after the owner's acceptance review it also adds a unified search results grid, slower result motion, skill card hover, a fuller Sunset tree, and the GG24 Checkerboard (every page header) and Split G24 (footer) logos with a theme-aware favicon. These were checked in Chromium during development only. The release scope is six projects (three case studies, three static applications) on a fully static site; the AI Flashcard application is deferred until after the academic submission (D-070). Formal automated tests, cross-browser and screen-reader verification, and deployment have **not** been done yet. The MVP is not complete. This README is a preliminary skeleton containing the six sections required by the assignment. Sections marked *To be completed* will be filled in as the project progresses, based only on actual project events.

An AI-assisted professional cybersecurity portfolio website developed through a structured software development life cycle (SDLC), as a university final project in AI-assisted software engineering.

---

## 1. Project Overview

**Project name:** Professional Cybersecurity Portfolio (working title; final name to be decided)

**Purpose:** A professional portfolio website presenting the owner's education, technical skills, experience, projects, and contact information to recruiters, technical hiring managers, employers, and academic evaluators. The project also demonstrates disciplined, AI-assisted engineering across all six SDLC areas.

**MVP features** (approved scope; implementation status in brackets):

- Multi-page static site (Home, Projects with three case study pages, Skills, Experience, About & Contact) with consistent navigation, breadcrumbs, and back links (D-030, D-031) [implemented, v0.1]
- Introduction, education, experience, technical skills, projects, and contact content from the owner's `docs/portfolio-content.md` [implemented, v0.2]
- Project cards with expandable details; project title search (word-beginning matching), a multi-select tag filter with counts and removable chips, and a year filter (D-032, D-037, revised by D-043) [implemented, v0.3 refinement]
- Interactive applications in the Projects section, each with an overview page and its own standalone page under `apps/`: Pomodoro Timer (existing coursework application), Task Tracker (reconstructed by ChatGPT from its recovered specifications), and Snake (new, created with ChatGPT); per-application CSP with Trusted Types and namespaced storage (D-057 to D-063) [implemented, v0.4A; pending owner review]
- Owner acceptance refinements: one unified results grid whenever a search or filter is active, slower and smoother result motion, skill cards that enlarge on hover, a fuller Sunset tree, and the owner-selected GG24 Checkerboard (every page header, favicon) and Split G24 (footer) logos, with skill cards enlarging to about 1.25 (D-064 to D-071) [implemented, v0.4A; approved by the owner]
- Home Featured projects carousel: all six projects, three at a time on desktop, advancing one card every 5.5 s with Previous and Next buttons, touch swipes, pauses on hover, focus and hidden tabs, and a static grid without JavaScript (D-072, the final authorized feature) [implemented, v0.4A; pending owner review]
- Twilight (default), Sunset, and System appearance modes with a persisted explicit choice (D-040; Light/Dark/System in v0.2, D-034) [implemented, v0.3]
- Progressively enhanced motion: reversible scroll-linked reveals, scroll-linked hero, theme crossfade, rotating experience highlights that link to the Experience page, a continuous atmospheric background (Twilight stars, shooting stars, meteor showers, animated constellation; Sunset warm palette, clouds, breeze, birds, sun shimmer, windswept tree with drifting leaves), search result animation; no pause control at the owner's direction (WCAG 2.2.2 likely not met, no conformance claimed); everything visible without JavaScript and static with reduced motion (D-041, D-042, D-045 to D-052) [implemented, v0.3; pending owner review]
- Responsive and accessible desktop and mobile layouts [implemented; formal verification pending]
- Email (owner-approved public address, D-044), LinkedIn, and GitHub links [implemented]; résumé link only when the owner approves one [not shown]

See [`docs/planning.md`](docs/planning.md) for full scope, deferred features, and milestones.

**Live site:** Not yet deployed.

## 2. Architecture Summary

*Design approved by the owner (PR #3 merged, D-026). v0.1 implemented the static multi-page structure, styles, CSP, and local development server (D-027 to D-031; PR #4 merged). v0.2 adds the JavaScript enhancements and real content (D-033 to D-036).*

Approved direction: a static, client-side site built with HTML5, CSS3, and vanilla JavaScript, hosted on GitHub Pages, with no backend, database, or framework. Essential content is static HTML; JavaScript adds project search, theme switching, and (from v0.3) motion as progressive enhancement. Playwright is planned for automated testing.

As built: ordinary HTML pages in folders (`projects/<slug>/`, `skills/`, `experience/`, `about/`); a shared stylesheet plus `css/visuals.css` (backgrounds, textures, artwork) and `css/motion.css` (v0.3); `js/theme-init.js` applies a saved appearance before first paint (Twilight by default); `js/main.js` (ES module) starts `js/modules/theme-toggle.js` (Twilight/Sunset/System), `js/modules/project-filter.js` (title search, tag filter, and year filter over the static cards), `js/modules/reveal.js` (fallback for scroll reveals), and `js/modules/experience-showcase.js`, `js/modules/ambient.js` independently; original decorative SVGs in `assets/decor/`; the same strict meta CSP with Trusted Types on every page; no inline code. Without JavaScript every page shows all content and no controls. Standalone applications live in `apps/<app>/` with their own HTML, CSS, JavaScript, storage key, and CSP, and are reached by ordinary links from overview pages in `projects/<app>/` (v0.4A). See [`docs/architecture.md`](docs/architecture.md) sections 22.10, 23, and 24.

Originally proposed in Phase 3 ([`docs/architecture.md`](docs/architecture.md), [`docs/security.md`](docs/security.md)): one `index.html`; one stylesheet organized with cascade layers and design tokens; a tiny `theme-init.js` that applies a saved theme before first paint; an ES module entry (`main.js`) that initializes independent theme and project-filter modules; a strict meta Content Security Policy with no inline code, plus Trusted Types as defense in depth (enforcement to be verified); GitHub Pages publishing from `main` root with `.nojekyll`. See [`docs/decisions.md`](docs/decisions.md) (D-025, D-026).

**Local preview (development only):** with Node.js installed, run `node tests/support/static-server.js` from the repository root and open `http://127.0.0.1:8000/professional-portfolio/`. The server needs no packages, listens on the loopback address only, and serves only the site files (the pages' `index.html` files, `css/`, `js/`, `assets/`).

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
| [`docs/portfolio-content.md`](docs/portfolio-content.md) | Owner-supplied public-facing content and content rules for v0.2 (context file) | Supplied by the owner (D-033) |
| [`docs/image-guidelines.md`](docs/image-guidelines.md) | Image organization, licensing, credits register, alternative text | Created in v0.3 |
| [`docs/ai-interaction-log.md`](docs/ai-interaction-log.md) | AI interactions, orchestration, evaluations, corrections, evidence references | Living document |
| [`docs/requirements.md`](docs/requirements.md) | Functional, non-functional, and content requirements; personas; user stories; acceptance criteria; traceability | Approved (PR #2 merged); RC-01 and RC-02 applied (PR #3 merged) |
| [`docs/architecture.md`](docs/architecture.md) | System architecture, UI/UX design, wireframes, extensibility, showcase and deployment architecture | Approved (PR #3 merged) |
| [`docs/security.md`](docs/security.md) | Threat model, Content Security Policy, security and privacy controls, residual risks | Approved (PR #3 merged) |
| `docs/testing.md` | Testing strategy, actual results, production verification | Planned (Phase 6) |
| `screenshots/` | Screenshots of all AI prompts and interactions and of the application, in phase folders `00-setup/` through `08-final-application/` | Planned; no screenshots committed yet |
