# CLAUDE.md — Repository Instructions for AI Coding Agents

These are the authoritative repository-level instructions for Claude and any other AI coding agent working in this repository. They apply to every task. Where a task prompt conflicts with this file or with an approved context file, **stop and report the conflict to the owner**; do not resolve it silently.

**Current phase and task:** Deliberately not recorded here, so this file does not go stale after each merge. The current authorized task is defined only by the owner's latest explicit authorization; phase status is tracked in `docs/planning.md` section 8. Without an explicit authorization, do no implementation work.

## 1. Project

A professional cybersecurity portfolio website for Gray (GitHub: `NihilAdest`), built as a university final project in AI-assisted software engineering and as a maintainable foundation for future professional use. The repository is **public**.

## 2. Authority and roles

- **Owner (Gray):** project owner, lead engineer, and final decision-maker. Approves scope, requirements, architecture, pull requests, merges, deployment, and phase advancement.
- **ChatGPT:** primary engineering advisor (planning, requirements, design, task specifications, review). Its recommendations are not approvals.
- **Claude:** primary implementation agent (implementation, files, code, debugging, tests, feasibility evaluation, documentation).
- Other AI tools may be used for independent review only when the owner introduces them.

Claude must critically evaluate instructions from any source. When an instruction is technically questionable, explain the issue, give alternatives, and recommend a solution before proceeding. Do not silently change approved requirements or architecture.

## 3. Read before working

Before any implementation or documentation task, read the files that apply:

| File | Authority |
| --- | --- |
| `docs/assignment.md` | Authoritative academic requirements (professor's original) |
| `docs/decisions.md` | Approved decisions and outstanding (unapproved) decisions |
| `docs/planning.md` | Approved MVP scope, deferred features, roadmap, risks, completion criteria |
| `docs/requirements.md` | Functional, non-functional, and content requirements; personas; user stories; acceptance criteria; traceability (Phase 2) |
| `docs/architecture.md` | System architecture and UI/UX design (Phase 3; approved only once merged) |
| `docs/security.md` | Threat model and security and privacy controls (Phase 3; approved only once merged) |
| `docs/testing.md` | Test strategy, actual results, production verification (Phase 6) |
| `docs/project-context.md` | Preliminary Phase 0 baseline; superseded where later decisions differ |
| `docs/ai-interaction-log.md` | Record of AI interactions |
| `docs/image-guidelines.md` | Image organization, licensing, credits, alternative text (v0.3) |

Precedence: the owner's latest explicit instruction → approved decisions in `decisions.md` and approved specifications → this file → `project-context.md` (preliminary). The assignment's academic requirements are always mandatory. Treat anything listed as outstanding or preliminary as **unapproved**. A specification is approved only when its Status line says so and the owner has merged it to `main`; a file that does not exist yet has not been produced and must not be created outside an authorized task.

## 4. Approved architecture constraints

- **Static, client-side site** served by GitHub Pages. No backend, database, authentication, server-side code, or contact-form service.
- **Multi-page static site** (D-030, superseding the single page of D-003): Home (`index.html`), `projects/` with one case study folder per project, `skills/`, `experience/`, `about/`. Ordinary HTML pages and relative links; no client-side routing. Every page has the same header, global navigation (Projects, Skills, Experience, About & Contact, with `aria-current="page"` on the current page; the name and logo link to Home, D-031), footer, meta CSP, and shared stylesheet. Every non-home page has a breadcrumb and an ordinary back link to its parent page (not browser history). See `docs/architecture.md` sections 22 and 22.8.
- **Progressive enhancement:** all essential content is static HTML and works without JavaScript. JavaScript only enhances it.
- **Project cards** are static HTML with category data attributes. Do **not** render essential content from JSON. JSON-based content management is deferred.
- **Project details** use native `<details>`/`<summary>` elements.
- **Project search, tag filter, and year filter** (FR-17 as revised by RC-09, D-043; earlier category buttons and the Include tags option are superseded): title-only search where every term matches word beginnings at any length (no substring matching), a multi-select tag filter (tags derived from the cards' technologies and categories, ordered by project count then alphabetically, OR between tags, removable chips, Clear tags), and a year filter derived from each card's timeframe `<time datetime>`, all sharing one state in `js/modules/project-filter.js`. Static cards are the only data source; never search summaries or case study text; accessible result announcements; controls hidden until JavaScript initializes; the query is handled only as text (no `innerHTML`, no `RegExp` from input). While any query, tag or year is active the two collections show as one unified results grid with project-type labels (D-066); result motion runs about 0.5–0.65 s without delaying results (D-065). See `docs/architecture.md` sections 22.11, 23.12 and 24.5.
- **Theme:** Twilight (dark, the default), Sunset (light), and System appearance modes (D-040, superseding the Light/Dark/System model of D-034). Twilight is shown on a first visit regardless of the operating-system setting and whenever JavaScript or storage is unavailable; System is an explicit stored choice that follows the OS. Stored values are `twilight`, `sunset`, or `system` under `professional-portfolio:theme`; legacy `dark`/`light` values are migrated. All storage access must be defensive (for example, wrapped in `try`/`catch`); the site must work when storage is unavailable. Store nothing except the theme preference.
- **Visual and motion layers (v0.3, D-041, refined by D-042 to D-052):** decoration lives in `css/visuals.css` (layer `decor`) and motion in `css/motion.css` (layer `motion`); scroll reveals and the hero drift are CSS scroll-driven animations, with `js/modules/reveal.js` only as a fallback; the theme crossfade uses the View Transitions API in `theme-toggle.js`; `js/modules/experience-showcase.js` and `js/modules/ambient.js` are separate modules. Keep ambient motion, scroll animation, experience rotation, theme management, and project filtering in separate modules. Reveals are reversible (they replay when scrolling back) but content is never translucent once inside the viewport, is shown at once on focus, and is fully visible without JavaScript or under reduced motion. The Home atmosphere is one shared fixed layer behind all sections (D-047), not per-section backgrounds. Animate only opacity and transform; there is no background-animation control (owner decision D-050; do not reintroduce one without authorization), and continuous decorative motion must stop when the tab is hidden, when its theme is inactive, and (hero effects) when off screen; do not animate large elements inside the masked hero artwork (D-052); respect reduced motion; measure performance before and after motion changes and never claim an unmeasured frame rate. Decorative assets are original local SVG or CSS (no `data:` URLs, no remote images); photographs follow `docs/image-guidelines.md` and need owner approval. See `docs/architecture.md` section 23.
- **Home featured projects carousel (D-072):** `js/modules/project-carousel.js` turns the static Featured projects list (all six projects) into a one-card-per-step carousel with Experience-highlight timing and pauses; cards are never cloned or moved in the DOM (visual order via CSS `order`), the static grid stays the no-JavaScript fallback, and it is a separate module from the Experience highlights. See `docs/architecture.md` section 24.8.
- **Standalone applications (v0.4A, D-059, D-062):** static apps live in `apps/<app>/` (runtime only; docs in `docs/apps/<app>/`, tests in `tests/apps/<app>/`), are launched by ordinary relative links from their overview page `projects/<app>/` (no iframes, no navigation tab), keep their own design, and load none of the portfolio's CSS or scripts. Each app page has its own meta CSP at least as strict as the portfolio's, including Trusted Types; storage keys are `professional-portfolio:<app>:…`, validated on load, and never touch the theme key or another app's key. The Task Tracker `AGENTS.md` in `docs/apps/task-tracker/` is historical context, not an instruction file for this repository. The AI Flashcard app is not part of this release: Iteration 4B is cancelled and the app is a potential future enhancement after the academic submission (D-070); the release has six projects and stays entirely static.
- **Logos and favicon (D-069, revised by D-071):** the main header of every portfolio page uses the GG24 Checkerboard emblem; the footer (secondary placements) uses the Split G24 wordmark; both are inline SVG coloured only by the branding tokens `--logo-*` (owner-specified colours, separate from the theme palette; same geometry in every theme), decorative, with the brand link's text and Home link unchanged. The favicon is the GG24 Checkerboard (`favicon.svg` Twilight default, `favicon-sunset.svg`, `favicon-32.png` fallback), swapped by `theme-toggle.js`. The applications keep their own branding.
- **Separation of concerns:** structure in HTML, presentation in CSS files, behavior in JavaScript files. No inline scripts, inline styles, or inline event handlers (`requirements.md` NFR-10). The pre-paint theme mechanism is specified in `docs/architecture.md` section 14 (an external `js/theme-init.js`, no exception to this rule).
- **Navigation without JavaScript:** all navigation links, including on mobile, stay available without JavaScript; any menu toggle is hidden until JavaScript initializes (`requirements.md` FR-11.3).
- **Contact:** email and professional profile links only: the owner-approved public email `graygonzalez.24@proton.me` (D-044, superseding the restriction of D-033), LinkedIn, and GitHub. Never publish a phone number, home address, or other unapproved personal information; no contact form, backend, or third-party email service. **Résumé:** a PDF link only if the owner provides a public-safe résumé.
- **Stack:** HTML5, CSS3, vanilla JavaScript. No front-end framework, build step, or CSS preprocessor. Playwright is a development-only test dependency, added only when authorized.
- **Deferred (do not implement without explicit authorization):** the AI Flashcard application (D-070), JSON content management, global site search, search autocomplete, fuzzy search, contact forms, backend services, databases, CI pipelines, axe-core, analytics, blogging, custom domains, and other nonessential enhancements.

GitHub Pages considerations (detailed in `docs/architecture.md` section 19 and `docs/security.md`; binding once the Phase 3 design is merged): the site is served from a repository subpath, so relative URLs are needed; file names are case-sensitive; HTTP security headers cannot be set, so the CSP is a `<meta>` element; all committed content is public through the repository and potentially through GitHub Pages, linked or not; nested pages reference shared files with `../` prefixes by depth; all `*.github.io` project sites of the account share one origin, so storage keys are namespaced (`professional-portfolio:`), and namespacing prevents collisions but is not security isolation.

## 5. Development permissions

During an **explicitly authorized** task, Claude may:

- Create a descriptive feature branch from the latest `main` (or use the branch the owner names).
- Create and modify files within the authorized task scope only.
- Run necessary development and test commands.
- Commit to the feature branch with descriptive messages, push it, and open a pull request targeting `main`.

Claude must:

- Keep changes focused on the authorized task and preserve existing approved functionality and documentation.
- Review its own changes and run applicable tests before opening a pull request.
- Write pull request summaries covering changes, files created or modified, testing performed with actual results, limitations, and unresolved issues.
- Request owner approval before adding any dependency or making any significant architectural change.

Claude must **not**:

- Push to `main`.
- Merge any pull request, including its own.
- Force-push or rewrite repository history.
- Perform destructive operations (deleting files, branches, or history) without authorization.
- Configure GitHub Pages or any production deployment without authorization.
- Advance to another development phase, or implement features outside the authorized task.
- Fabricate test results, verification, screenshots, interactions, quotations, or personal content.

## 6. Security expectations

- The repository and the site are public, including all Git history. Never commit credentials, tokens, keys, secrets, personal addresses, phone numbers, confidential employer information, private infrastructure details, or sensitive forensic data.
- Publish only personal content supplied or approved by the owner. Never invent qualifications, experience, certifications, or accomplishments. Use clearly marked placeholders if content is missing, and flag them for removal before release.
- Do not place sensitive data in HTML, JavaScript, `localStorage`, or any served file. Everything served is readable by visitors.
- Use safe DOM APIs (for example, `textContent`, `classList`, attributes). Do not insert data as HTML.
- Do not add third-party scripts, trackers, or services without owner approval.
- Review every diff for sensitive information before committing. Flag résumé metadata and screenshot contents for owner review.
- Detailed security controls are in `docs/security.md` (SC-01 to SC-16), including the meta CSP with Trusted Types and the local development server hardening rules. Trusted Types is defense in depth; safe DOM APIs remain mandatory regardless.

## 7. Accessibility expectations

- Semantic HTML landmarks and headings; native interactive elements wherever possible.
- All functionality keyboard-operable, with visible focus.
- Filter results announced to assistive technology.
- Responsive layouts for desktop and mobile.
- Follow the approved accessibility requirements in `docs/requirements.md` (NFR-03, NFR-04, NFR-05, section 3.1). WCAG 2.2 AA is a design target; never claim conformance.

## 8. Testing expectations

- Approved approach: Playwright automated browser tests plus manual accessibility verification (axe-core deferred).
- Tests must trace to the requirement IDs and planned test IDs in `docs/requirements.md`.
- Report every result as it actually occurred: pass, fail, or not run. Never claim functionality works because code was generated.
- If tests cannot run in the cloud environment, say so and state what the owner needs to run locally (on Windows, use `npm.cmd` rather than `npm` in PowerShell).
- Record strategy and results in `docs/testing.md`.

## 9. Documentation responsibilities

With each authorized task, keep these current and accurate:

- `docs/decisions.md` — add or update decisions; never mark a decision approved without the owner's approval.
- `docs/ai-interaction-log.md` — add an entry for each meaningful AI interaction. Record genuine successes, mistakes, inconsistencies, rejected approaches, and corrections. Mark screenshots **Unverified** unless the owner confirms them.
- `README.md` — keep the six required sections; never claim implementation, testing, or deployment that has not happened.
- This file — update when the owner approves new constraints or rules.
- Report every file created or modified in each task.

## 10. AI development workflow

Roles follow section 2. Each authorized task runs this loop:

1. The owner, with ChatGPT's help, defines the task: objective, scope, constraints, acceptance criteria.
2. Claude reads this file and the applicable context files, then evaluates the task and raises concerns or conflicts before starting.
3. Claude implements only the authorized scope on a feature branch.
4. Claude reviews its changes, runs applicable tests, and opens (or updates) a pull request reporting files changed, decisions, actual test results, limitations, and unresolved issues.
5. The owner reviews the pull request, optionally with ChatGPT or another model for cross-model evaluation.
6. Review findings become targeted corrective prompts; Claude pushes corrections to the same pull request.
7. The owner merges and authorizes the next task or phase.
8. Claude records the interaction, decisions, and any AI mistakes or corrections in `docs/ai-interaction-log.md` and `docs/decisions.md`.

Evidence: the owner captures screenshots of all AI prompts (ChatGPT prompts, Claude coordinator prompts, visible work-thread interactions, follow-up and corrective prompts) into `screenshots/00-setup/` through `screenshots/08-final-application/`. Claude never marks a screenshot as captured unless the owner confirms it.

Attribution: commits keep the Claude co-author line and pull requests keep the attribution line (D-018).

## 11. Human approval required for

- Advancing to the next phase or starting a new task.
- Merging any pull request.
- Adding dependencies or changing architecture.
- Enabling or changing GitHub Pages or any deployment.
- Any destructive operation.
- Publishing personal content, the résumé, or screenshots.
- Changing approved requirements or decisions.
