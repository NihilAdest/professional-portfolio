# Project Plan — AI-Assisted Professional Cybersecurity Portfolio

| | |
| --- | --- |
| **Status** | Approved by the owner (PR #1 merged 2026-12-06); maintained as phases progress. Current phase: 5 — Implementation. v0.1 (visual and structural foundation, multi-page, D-030) **completed**: PR #4 merged by the owner (merge commit `7a5e2aa`) and synchronized locally. v0.2 (professional content and interactive functionality) **completed**: PR #5 merged by the owner (merge commit `1670549`) and synchronized locally (D-039). v0.3 (Twilight and Sunset visual redesign) **completed**: PR #6 approved and merged by the owner (D-057). **v0.4A (static application integration) in review** (D-057 to D-069). **Iteration 4B cancelled** (D-070): the final release has six projects and stays entirely static; the AI Flashcard application is a potential future enhancement after the academic submission. Roadmap revised by the owner (D-035, section 8.1) |
| **Owner** | Gray (GitHub: `NihilAdest`) — project owner, lead engineer, final decision-maker |
| **Prepared by** | Claude (Opus 5.5), implementation agent, from owner-approved decisions |
| **Last updated** | 2026-12-06 |
| **Related** | [`assignment.md`](assignment.md) · [`decisions.md`](decisions.md) · [`project-context.md`](project-context.md) · [`ai-interaction-log.md`](ai-interaction-log.md) · [`../CLAUDE.md`](../CLAUDE.md) |

This plan consolidates the project plan and risk assessment (decision D-013). It describes *what* will be built, *why*, *in what order*, and *how completion is judged*. Detailed requirements (Phase 2) and system/UI design (Phase 3) are intentionally **not** specified here.

---

## 1. Overview and purpose

**Purpose:** Develop a professional cybersecurity portfolio website that satisfies the university AI-assisted software engineering final project and provides a maintainable foundation for future professional use.

The website presents the owner — a Computer Science student with a concentration in Cybersecurity at the University of North Carolina at Charlotte — to recruiters and technical reviewers. The project also serves as evidence of disciplined, AI-assisted software engineering across the full Software Development Life Cycle (SDLC).

The product has two jobs, and both must succeed:

1. **Professional:** a credible, fast, accessible, secure, and maintainable personal website the owner can keep using after graduation.
2. **Academic:** a complete record of how multiple AI tools were planned, directed, evaluated, and corrected under human control.

## 2. Objectives

| # | Objective | Measured by |
| --- | --- | --- |
| O1 | Satisfy every mandatory requirement in `assignment.md`. | Requirements checklist in section 4.1 complete at submission. |
| O2 | Deliver a functional, professional, multi-page static portfolio (approved MVP, section 5; single-page until D-030). | MVP features implemented, tested, and deployed to GitHub Pages. |
| O3 | Demonstrate owner control over AI-assisted engineering. | Decision log, interaction log, screenshots, PR history showing review and correction. |
| O4 | Keep the site secure, accessible, and maintainable. | No secrets or sensitive data in the repo; manual accessibility checks recorded; no unnecessary dependencies. |
| O5 | Preserve the ability to expand the site after submission. | Deferred features recorded; simple, documented structure; owner retains hosting. |

## 3. Intended audience

| Audience | What they need |
| --- | --- |
| Recruiters | Quick, skimmable overview, often on a phone; easy access to résumé and contact links. |
| Technical hiring managers | Credible evidence of security, networking, systems, and cloud skills; project details; clean, readable source. |
| Potential employers and professional connections | Professional presentation and reliable contact information. |
| Course instructor (academic evaluator) | Complete SDLC evidence, AI orchestration, critical reflection, and a working application. |

Formal user personas and user stories are defined in [`requirements.md`](requirements.md) (Phase 2; approved, PR #2 merged).

## 4. Academic requirements vs. chosen engineering approach

The plan distinguishes what the **assignment requires** from what **we chose** to meet it. Only the first is fixed by the professor; the second is owner-approved and can be revised with owner approval.

### 4.1 Academic requirements (from `assignment.md`)

| Requirement | Source section |
| --- | --- |
| Complete, functional web, mobile, or desktop application | 1.A |
| Demonstrate prompt, context, spec, and loop engineering, model selection, and related practices | 1.A |
| Use more than one AI model and tool, with clearly coordinated roles | 1.B |
| Cover and document all six SDLC areas: planning; requirements (functional and non-functional requirements, personas, user stories); system and UI design; implementation through multiple iterations; testing (strategy, manual and/or automated tests); documentation | 1.C |
| Screenshots of **all** AI prompts and interactions, including planning | 2, 3.B |
| Evidence of useful AI results, AI mistakes or misleading output, and owner corrections/rejections | 2 |
| Public GitHub repository with all source, assets, `/screenshots`, `README.md`, and supporting documentation and AI context files | 3.A |
| `/screenshots` folder with prompt screenshots and completed-application screenshots, organized and clearly named | 3.B |
| `README.md` with six sections: Project Overview; Architecture Summary; AI Models and Tools Used; AI Engineering Analysis; Engineering Reflection; Supporting Documentation and Context Files | 3.C |
| Context files such as `architecture.md`, `security.md`, `CLAUDE.md` | 3.C.6 |

### 4.2 Chosen engineering approach (owner-approved)

| Choice | Decision |
| --- | --- |
| Application type: static, client-side web application | D-009 |
| MVP-first delivery in three implementation iterations | D-002 |
| Multi-page static site with ordinary links (replaced the single page with anchor navigation, D-003 → D-030); static HTML content enhanced by JavaScript | D-030, D-004 |
| GitHub Pages hosting | D-010 |
| Playwright automated tests plus manual accessibility verification | D-011 |
| ChatGPT as planning advisor, Claude as implementation agent, owner as decision-maker | D-001 |
| Feature-branch and pull-request workflow with owner review and merge | D-014 |
| Consolidated documentation set | D-013 |

## 5. Scope

### 5.1 Approved MVP

- Multi-page static website (Home, Projects with project case study pages, Skills, Experience, About & Contact) using semantic HTML and consistent global navigation with a current-page indicator (D-030; originally a single page with anchor navigation, D-003).
- Professional introduction, education, experience, technical skills, projects, and contact sections.
- Static HTML project cards with category data attributes.
- Native expandable project details using `<details>` elements.
- ~~JavaScript category filtering with an **All** option~~ (superseded by RC-07, D-037) and accessible result announcements.
- Project title search on the Projects page with a multi-select tag filter (D-043, replacing the Include tags option) and a year filter, a clear control, a reset control, result counts, and a no-results message (D-032, revised by D-037; `requirements.md` FR-17).
- Filter controls hidden until JavaScript initializes.
- Persistent appearance preference with Twilight (default), Sunset, and System modes (D-040, superseding the Light/Dark/System model of D-034) and defensive `localStorage` handling.
- Responsive desktop and mobile layouts.
- Accessible navigation and interaction controls.
- Professional contact and profile links.
- Résumé PDF link, **only if** public-safe content is available.
- GitHub Pages deployment.

How each item is specified, laid out, and verified is defined in Phase 2 (`requirements.md`) and Phase 3 (`architecture.md`, `security.md`).

### 5.2 Deferred (out of MVP scope)

JSON-based content management · global site search, search autocomplete, and fuzzy search (project keyword search was promoted to the MVP, D-032) · contact forms · backend services · databases · CI pipelines · axe-core integration · analytics · blogging · custom domains · other nonessential enhancements.

Deferred items may be reconsidered only after the MVP is complete and only with explicit owner authorization (D-012).

### 5.3 Prioritized post-MVP extensions (owner direction, Phase 3)

The owner asked that the architecture support more ambitious visual interactions and an interactive showcase of previously developed applications. These are **prioritized extensions, not MVP prerequisites**, and each needs explicit authorization after the core MVP is complete and verified (D-012 still applies). Evaluation order set by the owner (D-026; details in `architecture.md` section 17.4):

1. Scroll-triggered section reveals (reduced motion respected; content never depends on JavaScript).
2. A static, network-inspired hero graphic.
3. Integration of the existing flashcard and Pomodoro applications into the interactive showcase (`architecture.md` section 18), after source inspection. *v0.4A: Pomodoro, Task Tracker, and Snake integrated (D-057 to D-063); Flashcard deferred to v0.4B (D-058); v0.4B then cancelled for this release, and the Flashcard application recorded as a potential future enhancement after the submission (D-070).*
4. The interactive skills-to-projects network (potential signature enhancement).
5. An enhanced professional experience timeline.
6. More sophisticated scroll-driven storytelling.

The order may change after the existing applications are inspected. These items are the first to drop under the scope-reduction order in section 8.2 and never displace academic requirements, testing, security, or accessibility.

### 5.4 Content dependency

All personal and professional content (introduction, education, experience, skills, projects, contact links, résumé) must be supplied or approved by the owner. AI tools must not invent it. If content is not ready when needed, clearly marked placeholders may be used during development and must be replaced or removed before release.

## 6. Constraints and assumptions

### 6.1 Constraints

| Type | Constraint |
| --- | --- |
| Schedule | Target completion and submission: **December 6, 2026, before midnight**. Extended submission through December 8 is a contingency only. |
| Academic | All requirements in section 4.1 are mandatory. |
| Public repository | Everything committed is public, including Git history. No credentials, secrets, sensitive personal data, confidential employer information, or private infrastructure details. |
| Hosting | GitHub Pages serves static files only: no server-side code, and no control over HTTP response headers. |
| Dependencies | Avoid unnecessary dependencies. Playwright is the only planned development dependency; it is test tooling and is not shipped to visitors. Significant new dependencies require owner approval. |
| Authority | The owner approves scope, architecture, pull requests, merges, deployment, and phase advancement. |
| Quality | Testing, security, accessibility, documentation, and human oversight are not traded for speed. |

### 6.2 Assumptions

These are working assumptions, not verified facts. Each should be confirmed or corrected by the owner.

- A1. "Midnight" on December 6 means the end of December 6 in the owner's local time zone.
- A2. The owner will supply authentic content in time for Iteration 2, or accept placeholders that are removed before release.
- A3. The owner will capture screenshots of AI prompts and interactions continuously; AI tools cannot capture the owner's screen.
- A4. Playwright can run either in the Claude cloud environment or locally in VS Code (Node.js v24.21.0 and npm 11.19.0 verified locally). Cloud execution is not yet confirmed.
- A5. GitHub Pages is available for this public repository; the owner will enable it during Phase 7.
- A6. Modern evergreen desktop and mobile browsers are the target. Exact browsers and devices are proposed in `requirements.md` (NFR-02), pending owner approval.

## 7. Technology selection and rationale

| Technology | Role | Rationale |
| --- | --- | --- |
| HTML5 | Semantic structure and all essential content | Content works without JavaScript, is accessible by default, and is indexable. |
| CSS3 | Layout, responsive design, light/dark themes | No preprocessor or build step needed; one shared stylesheet serves every page. |
| JavaScript (vanilla, no framework) | Progressive enhancement: category filtering, theme toggle | Small feature set; no framework or build pipeline justified; nothing to maintain beyond the code itself. |
| `localStorage` | Persist the visitor's theme preference only | Non-sensitive data; handled defensively in case storage is unavailable. |
| Git / GitHub | Version control, PR review, public academic deliverable | Required by the assignment; PR history documents review and iteration. |
| GitHub Pages | Static hosting | Already tied to the required public repo; free; owner keeps control after graduation. |
| Playwright | Automated browser tests (development only) | Tests real browser behavior (filtering, theme persistence, navigation, responsive layout). |
| Markdown | All documentation and AI context files | Readable on GitHub; versioned with the code. |
| Visual Studio Code | Owner's local inspection and verification | Editor only; not part of the product. |

**Removed from the preliminary stack:** JSON as a content source (deferred, D-004).

**Alternatives not adopted:** front-end frameworks or static-site generators such as React or Astro (tooling without a requirement that needs it, per Claude's Phase 0 evaluation); a backend or third-party form service (no requirement; adds attack surface and dependencies). See `decisions.md`.

## 8. SDLC roadmap and milestones

Phases follow the approved sequence. Phases 1–4 are time-boxed to one draft-and-review cycle each. Each phase ends with owner approval before the next begins.

| Phase | Objective | Deliverables | Exit criteria |
| --- | --- | --- | --- |
| 0 — Setup | Shared context, repository, tools, workflow | Project instructions; context files; repo connected; local tools verified | **Complete** (confirmed by the owner in the Phase 1 authorization) |
| 1 — Planning | Purpose, scope, MVP, constraints, risks, milestones | `planning.md`, `decisions.md`, `CLAUDE.md`, `ai-interaction-log.md`, README skeleton, context files in `docs/` | **Complete** — owner reviewed and merged PR #1 (2026-12-06) |
| 2 — Requirements | Functional and non-functional requirements, personas, user stories, acceptance criteria | `requirements.md` (all four in one file) | **Complete** — owner reviewed and merged PR #2 (2026-12-06) |
| 3 — Design | System architecture, UI/UX design, security and privacy design | `architecture.md` (includes UI/UX design), `security.md` (security and privacy) | **Complete** — owner reviewed and merged PR #3 (2026-12-06 09:53 UTC) and synchronized the local repository |
| 4 — Context and specification engineering | Refine agent instructions and AI workflow; write implementation specs | Refined `CLAUDE.md` (created in Phase 1 by design, D-015); iteration specifications | **Complete** — implementation readiness assessment reviewed by the owner with ChatGPT; iteration scope finalized in the Iteration 1 authorization (D-027) |
| 5 — Implementation | Build the MVP in versioned iterations (v0.1 to v0.4, D-035) | Source code via reviewed PRs | Each iteration's PR reviewed and merged by owner — **in progress**: v0.1 merged (PR #4); v0.2 merged (PR #5); v0.3 merged (PR #6); v0.4A pull request open for review |
| 6 — Testing | Execute test strategy; fix defects | `testing.md` (strategy and actual results), Playwright tests, manual accessibility results | Actual results recorded; MVP tests pass or failures documented |
| 7 — Deployment | Publish and verify the live site | GitHub Pages site; deployment instructions in `README.md`; production verification recorded in `testing.md` | Owner enables Pages; live checks recorded |
| 8 — Final documentation and submission | README, screenshots, reflection, rubric check | Complete public repository | Owner submits |

### 8.1 Implementation iterations (Phase 5)

> **Revised by the owner in Iteration 2 (D-035).** The original three-iteration table is kept below as history. Current roadmap:
>
> | Version | Status | Focus |
> | --- | --- | --- |
> | v0.1 | **Completed** (PR #4 merged) | Visual and structural foundation: multi-page structure, navigation, breadcrumbs, back links, styling, CSP, local server |
> | v0.2 | **Completed** (PR #5 merged, D-039) | Professional content (D-033) and interactive functionality: title search with Include tags and a year filter (D-037), Light/Dark/System appearance with persistence |
> | v0.3 | **Completed** (PR #6 approved and merged by the owner, D-057; authorized 2026-12-06, D-039 to D-041) | Visual redesign and enhancement (owner direction, D-038): two themes, **Twilight** (default for first-time visitors; deep midnight navy and near-black backgrounds, cyan-green accents, subtle gradients and stippled transitions, abstract technical and geometric patterns, desaturated light-blue typography, restrained illumination) and **Sunset** (warm tan, brown, peach, muted orange, dusty pink; no stark white backgrounds or green-dominant palette; tasteful retro-inspired photographic treatments; subtle film grain and atmospheric gradients; professional editorial look); scroll-triggered reveals, staggered card animations, more expressive backgrounds, photographic elements, page-specific refinements. Refined after two owner acceptance reviews on the same PR #6 (RC-09, D-042 to D-046; RC-10 final targeted corrections, D-047 to D-052: continuous Home atmosphere, windswept tree in the hero, richer Sunset palette, no pause control, controls removed from the experience highlights). Implemented as specified in the owner's v0.3 authorization: Twilight default for first-time visitors and without JavaScript, System as an explicit stored choice, legacy preference migration, layered backgrounds and textures, a scroll-responsive hero, reveals and staggered cards, a three-column skills grid, an experience timeline, editorial About page, case study refinements, image guidelines (`architecture.md` section 23). RC-03 motion criteria applied as RC-08. The interactive showcase is not part of v0.3 |
> | v0.4A | **Current** (in review; authorized 2026-12-06, D-057) | Static application integration: Pomodoro Timer (existing coursework app), Task Tracker (reconstructed by ChatGPT from recovered specifications), and Snake (new, created with ChatGPT) under `apps/`, with overview pages and two collections on the Projects page sharing one search and filter (D-058 to D-063; `architecture.md` section 24). Owner acceptance refinements on the same PR (D-064 to D-069): unified results grid, slower result motion, skill card hover, fuller Sunset tree, GG24 Grid and Split G24 logos |
> | v0.4B | **Cancelled for this release** (D-070; planned by D-058) | AI Flashcard application, which needs separate hosting, a backend and API-key security. Deferred until after the academic submission as a potential future enhancement, not an incomplete requirement |
> | v1.0 | Planned | Formal testing (Playwright, manual accessibility), security verification, deployment, final documentation |
>
> **Final release scope (D-070):** six projects, three technical case studies and three interactive static applications, entirely static on GitHub Pages. After the owner accepts and merges v0.4A, work proceeds directly to v1.0 (Phase 6 testing, security verification, Phase 7 deployment, Phase 8 final documentation).
>
> v0.3 and v0.4 are optional and must not prevent completion of the mandatory application and academic deliverables (v1.0). Under time pressure they are cut first.

*Original plan (superseded by D-035):*

| Iteration | Focus | Indicative content |
| --- | --- | --- |
| 1 — Foundation (v0.1) | Visual and structural foundation | Multi-page structure after the owner's v0.1 review (D-030): Home, Projects, three case study pages, Skills, Experience, About & Contact; skip link, header and wrapping navigation with a current-page indicator (Home reached through the name and logo; breadcrumbs and back links on every non-home page, D-031), all content with marked placeholders, static project cards **with native `<details>` project details** (moved from Iteration 2, D-027), design tokens, responsive layouts, light and dark styling following the OS preference, meta CSP and referrer policy, local favicon, relative paths, `.nojekyll`, hardened local development server. Theme and filter controls are in the markup but stay `hidden` |
| 2 — Functionality | Interactive features and real content | Category filtering (All option, announcements, controls hidden until JS runs), project keyword search combined with the filter (D-032), theme toggle with persistence and early theme initialization, owner-supplied content, contact and profile links, conditional résumé link |
| 3 — Release | Verification and publication readiness | Playwright tests, manual accessibility pass, security review, deployment preparation, README completion |

Exact task breakdown and acceptance criteria are set in Phases 2–4. The Iteration 1 scope above is the one the owner authorized on 2026-12-06 (D-027); the Phase 4 readiness assessment found that native `<details>` belonged with the static cards in Iteration 1, and the owner's authorization confirmed it.

### 8.2 Schedule

Planning started the evening before the target date, so the schedule is compressed into one working day with a two-day contingency.

| Milestone | Target |
| --- | --- |
| M1 — Planning approved (Phase 1) | December 6, early |
| M2 — Requirements and design approved (Phases 2–4, one review cycle each) | December 6, morning |
| M3 — Iterations 1–2 merged | December 6, afternoon |
| M4 — Iteration 3, testing, and deployment complete | December 6, evening |
| M5 — README, screenshots, and submission | December 6, before midnight |
| Contingency | December 7–8: finish incomplete items; MVP and academic requirements take priority over any refinement |

**Scope-reduction order if time runs short** (cut later items first, never academic requirements, security, or accessibility): visual polish → résumé link (if no public-safe résumé is ready) → breadth of project content → additional test cases beyond core MVP behavior.

Continuous activities in every phase: updating `ai-interaction-log.md` and `decisions.md`, capturing screenshots of all AI prompts into the approved phase folders (D-022), and checking for sensitive information.

## 9. Risk assessment and mitigation

Likelihood (L) and impact (I): High / Medium / Low.

| # | Risk | L | I | Mitigation |
| --- | --- | --- | --- | --- |
| R1 | Deadline missed because of a compressed schedule | H | H | MVP-first; one review cycle per planning phase; scope-reduction order (8.2); December 7–8 contingency. |
| R2 | Screenshots of AI prompts not captured for every interaction | H | H | Capture immediately after each exchange; interaction log lists required captures; screenshot status marked unverified until the owner confirms. |
| R3 | Owner content not ready when needed | M | H | Request content before Iteration 2; marked placeholders removed before release; release check for leftover placeholders. |
| R4 | Sensitive information published (contact details, résumé metadata, screenshot contents, infrastructure details) | M | H | Owner reviews résumé and screenshots before commit; Claude reviews diffs for secrets; public-safe content only (see `security.md`, Phase 3). |
| R5 | AI context drift: approved decisions lost between sessions or threads (Claude project memory is off) | M | H | Decisions recorded in `decisions.md` and `CLAUDE.md`; agents must read context files before work; owner reviews every PR. |
| R6 | AI-generated inconsistencies or errors accepted without review (as with the JSON rendering inconsistency) | M | M | Cross-check with ChatGPT; owner review; record inconsistencies and corrections in the interaction log. |
| R7 | Scope creep from deferred features | M | M | Deferred list (5.2); new features need explicit owner authorization. |
| R8 | Accessibility defects in custom controls (filter, theme toggle, mobile navigation) | M | M | Native elements where possible; accessible announcements; manual keyboard and screen-reader checks; contrast checked in both themes. |
| R9 | Deployment defects (repository subpath URLs, case-sensitive file names, cached assets) | M | M | Relative paths; consistent lowercase file names; verify on the live site after deployment. |
| R10 | GitHub Pages cannot set HTTP security headers | H | L | Accepted limitation for MVP; mitigations decided in Phase 3 (`security.md`); custom domain deferred. |
| R11 | Playwright cannot run in the cloud environment | M | M | Run tests locally in VS Code and record actual results; report failures accurately. |
| R12 | AI usage limits or long-session summarization interrupt work | M | M | Small, focused tasks; repository files as the source of truth rather than chat history. |
| R13 | Direct pushes to `main` (rule is procedural, not technically enforced) | L | M | `CLAUDE.md` prohibition and owner review of every PR. Branch protection is deferred until after MVP completion (D-019); accepted risk. |
| R14 | Continuous decorative motion without a pause control (owner decision D-050) fails WCAG 2.2.2 and costs frame time on large screens without GPU compositing (measured in software rendering at 2400 px, `architecture.md` 23.16) | M | M | Reduced-motion static version; suspension when hidden, inactive, or off screen; composited properties only; no conformance claimed; owner can restore a control or reduce effects; real-device check in Phase 6 |

## 10. Definition of project completion

The project is complete when **all** of the following are true and verified by the owner:

1. Every MVP item in section 5.1 is implemented and merged to `main` through reviewed pull requests, or any omission (for example, the résumé link) is explicitly approved and documented.
2. The site is deployed on GitHub Pages, live-site checks have been performed and recorded in `testing.md`, and deployment instructions are in `README.md`.
3. The Playwright tests and manual accessibility checks in `testing.md` have been run, with actual results recorded. Any failures are fixed or documented as known limitations.
4. No placeholder content, credentials, secrets, or sensitive personal information remain in the repository or the deployed site.
5. All six SDLC areas are documented: `planning.md`, `requirements.md`, `architecture.md`, `security.md`, `testing.md`, `decisions.md`, `ai-interaction-log.md`, `CLAUDE.md`.
6. `README.md` contains the six required sections, with analysis and reflection grounded in actual project events and approved by the owner.
7. `/screenshots` contains screenshots of all AI prompts and interactions and of the completed application, organized in the approved phase folders and named per D-022, each confirmed by the owner.
8. The repository is public and the owner has submitted the project.
