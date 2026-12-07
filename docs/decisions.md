# Engineering Decision Log

| | |
| --- | --- |
| **Status** | Living document; updated in Phase 5, Iteration 4A (static application integration and final owner acceptance refinements, v0.4A) |
| **Owner** | Gray (`NihilAdest`) — sole approval authority |
| **Maintained by** | Claude (implementation agent), updated with each authorized task |
| **Last updated** | 2026-12-07 |

This log records engineering decisions, the alternatives considered, and the rationale. A decision is **Approved** only when the owner approved it. AI recommendations, including ChatGPT's and Claude's, are not approvals. Outstanding decisions are listed in section 3 and must not be treated as approved.

Dates are recorded in UTC, taken from the project chat timestamps. "Phase 0 chat" refers to the project conversation between the owner and Claude on 2026-12-05.

## 1. Decision index

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D-001 | Owner authority and AI role division | Approved | 2026-12-05 |
| D-002 | MVP-first strategy, deadline, and three implementation iterations | Approved | 2026-12-05 |
| D-003 | Single-page site with anchor navigation | **Superseded by D-030** | 2026-12-05 |
| D-004 | Static HTML project cards enhanced by JavaScript, replacing JSON-based rendering | Approved | 2026-12-05 |
| D-005 | Category filtering as the primary interactive project feature | Approved | 2026-12-05 / 2026-12-06 |
| D-006 | Native `<details>` elements for project details | Approved | 2026-12-05 |
| D-007 | Persistent light/dark theme with defensive `localStorage` handling | Approved | 2026-12-05 / 2026-12-06 |
| D-008 | Email and profile links for contact; résumé as a conditional PDF link | Approved | 2026-12-05 |
| D-009 | Static client-side stack without framework, build step, or backend | Approved | 2026-12-05 |
| D-010 | GitHub Pages hosting | Approved | 2026-12-05 |
| D-011 | Playwright testing plus manual accessibility verification | Approved | 2026-12-05 |
| D-012 | Deferred features | Approved | 2026-12-05 / 2026-12-06 |
| D-013 | Documentation consolidation | Approved | 2026-12-05 / 2026-12-06 |
| D-014 | Version control workflow | Approved | 2026-12-05 |
| D-015 | Context management strategy | Approved | 2026-12-05 / 2026-12-06 |
| D-016 | Accessibility approach | Approved | 2026-12-05 / 2026-12-06 |
| D-017 | Windows npm execution-policy workaround (local environment) | Recorded | 2026-12-06 |
| D-018 | Keep Claude's commit and pull request attribution | Approved | 2026-12-06 |
| D-019 | Defer GitHub branch protection until after MVP completion | Approved | 2026-12-06 |
| D-020 | No repository license at this time | Approved | 2026-12-06 |
| D-021 | Additional AI tools optional, introduced only when justified | Approved | 2026-12-06 |
| D-022 | Screenshot organization and naming | Approved | 2026-12-06 |
| D-023 | Phase 2 functional requirement baseline and non-functional requirement areas | Approved | 2026-12-06 |
| D-024 | Phase 2 requirements proposals, review corrections, and stable `CLAUDE.md` phase wording | Approved; `requirements.md` baseline effective (PR #2 merged 2026-12-06 03:26) | 2026-12-06 |
| D-025 | Phase 3 system architecture, UI/UX design, and security design | Approved by the owner with refinements (D-026); effective (PR #3 merged 2026-12-06 09:53) | 2026-12-06 |
| D-026 | Phase 3 design review: approvals, requirement clarifications, Trusted Types, security corrections, enhancement priorities | Approved; effective (PR #3 merged 2026-12-06 09:53) | 2026-12-06 |
| D-027 | Phase 4 implementation readiness and Iteration 1 scope | Approved | 2026-12-06 |
| D-028 | Neutral card borders with restrained accent color | Approved; dark hover token accepted with the merge of PR #4. Palette **superseded by D-040** (v0.3); the neutral-border principle is kept | 2026-12-06 |
| D-029 | Iteration 1 implementation decisions | Accepted by the owner's merge of PR #4 (items 2, 4, 5 later changed by D-033 and D-034) | 2026-12-06 |
| D-030 | Multi-page static site (supersedes D-003); separate project pages no longer deferred | Approved; navigation amended by D-031; **effective** (PR #4 merged) | 2026-12-06 |
| D-031 | Navigation refinements: no Home link; breadcrumbs and back links on every non-home page | Approved; **effective** (PR #4 merged) | 2026-12-06 |
| D-032 | Project keyword search promoted to Iteration 2 (amends D-012) | Approved; design accepted with PR #4; implemented in Iteration 2 (D-036) | 2026-12-06 |
| D-033 | Owner-approved professional content and presentation (`portfolio-content.md`) | Approved | 2026-12-06 |
| D-034 | Appearance modes: Light, Dark, and System (clarifies FR-08) | Approved; effective with PR #5. **Superseded by D-040** (Twilight, Sunset, System; Twilight default) | 2026-12-06 |
| D-035 | Revised implementation roadmap v0.1 to v1.0 | Approved | 2026-12-06 |
| D-036 | Iteration 2 implementation decisions | Items 1 and 2 superseded by D-037; item 6 role wording replaced by the owner (D-037); others accepted with the merge of PR #5 (D-039). Item 4 labels changed by D-040 | 2026-12-06 |
| D-037 | Search refinement after owner acceptance testing: title-focused token search, Include tags, year filter; category buttons removed (supersedes the category-button UI of D-005/D-036 and FR-06/FR-07) | Approved; **effective** (PR #5 merged) | 2026-12-06 |
| D-038 | v0.3 visual direction: Twilight and Sunset themes, reveals, photography | Approved as direction; specified by the owner's v0.3 authorization (D-040); implemented in v0.3, pending PR review | 2026-12-06 |
| D-039 | Iteration 2 closed: owner merge of PR #5; v0.3 authorized | Recorded (owner) | 2026-12-06 |
| D-040 | v0.3 theme model and visual identity: Twilight (default) and Sunset, System as an explicit stored choice, legacy migration (supersedes D-034; resolves OD-24) | Approved (owner instruction); implementation pending PR review | 2026-12-06 |
| D-041 | v0.3 implementation decisions: tokens, textures, hero artwork, motion architecture, page layouts, image guidelines | Proposed by Claude; pending owner review of the v0.3 PR | 2026-12-06 |
| D-042 | Motion performance, theme crossfade, and reversible scroll reveals (owner acceptance review of v0.3) | Approved (owner instruction); implementation pending PR review | 2026-12-06 |
| D-043 | Title search prefix matching and multi-select tag filter | Approved (owner instruction) | 2026-12-06 |
| D-044 | Public email address approved | Approved (owner) | 2026-12-06 |
| D-045 | Rotating experience highlights on Home | Approved as a requirement; **controls superseded by D-051** | 2026-12-06 |
| D-046 | Ambient atmosphere, Sunset tree, pause control | **Partly superseded by D-047 to D-050** (placement, pause control) | 2026-12-06 |
| D-047 | Continuous homepage atmospheric background (owner rejected section-confined backgrounds) | Approved (owner instruction); implementation pending PR review | 2026-12-06 |
| D-048 | Windswept tree in the far-left Home hero with leaves crossing the hero (owner rejected the Experience band placement) | Approved (owner instruction); Claude's sizing and width threshold pending review | 2026-12-06 |
| D-049 | Richer Sunset atmospheric palette (Sunset only) | Approved (owner instruction); Claude's values pending review | 2026-12-06 |
| D-050 | Background animation control removed; accessibility implication recorded (resolves OD-25) | Approved (owner instruction) | 2026-12-06 |
| D-051 | Experience highlights without controls; cards link to the Experience page | Approved (owner instruction) | 2026-12-06 |
| D-052 | Performance simplifications in the atmospheric layer (constellation float removed, sun effects outside the mask, cropped foliage images) | Proposed by Claude; pending owner review | 2026-12-06 |
| D-053 | Twilight approved and frozen; final refinements limited to Sunset | Approved (owner instruction) | 2026-12-06 |
| D-054 | Sunset atmospheric refinement: richer palette and patterns, fuller tree with ground vegetation, stronger layered wind, refined clouds, more varied birds | Approved (owner instruction); Claude's values pending review | 2026-12-06 |
| D-055 | Heat lines replaced by a heat haze over the sun's lower edge (sliced shimmer approximation, no filters) | **Approved by the owner** (approximation accepted, D-064) | 2026-12-06 |
| D-056 | Sunset muted and accent text deepened to keep contrast over the richer background | **Approved by the owner** (D-064) | 2026-12-06 |
| D-057 | Iteration 3 closed; Iteration 4A (static application integration) authorized | Approved (owner) | 2026-12-06 |
| D-058 | Static applications separated from the AI-dependent Flashcard application (4B) | Approved (owner); **Iteration 4B cancelled by D-070** | 2026-12-06 |
| D-059 | Independent application architecture under `apps/`, overview pages under `projects/` | Approved (owner); implementation choices pending review | 2026-12-06 |
| D-060 | Provenance of the three applications | Recorded from the owner's authorization | 2026-12-06 |
| D-061 | Task Tracker length limit: 100 characters | Approved (owner) | 2026-12-06 |
| D-062 | Security and compatibility corrections; per-application storage and CSP | Required by the owner; implementation pending review | 2026-12-06 |
| D-063 | Projects page: two collections, application cards, shared search | Required by the owner; layout pending review | 2026-12-06 |
| D-064 | Owner acceptance of the v0.4A integration; final refinements authorized; D-055 and D-056 approved; Pomodoro year 2026 and Task Tracker December 2026 confirmed (resolves OD-27) | Approved (owner) | 2026-12-06 |
| D-065 | Slower, smoother search result motion with fading copies of leaving cards (RC-13) | Required by the owner; values by Claude, pending review | 2026-12-07 |
| D-066 | Unified search results grid while any search or filter is active, with project-type labels (RC-13) | Required by the owner; technique by Claude, pending review | 2026-12-07 |
| D-067 | Skill cards enlarge on hover (1.06, 440 ms) | Required by the owner; values by Claude; **scale superseded by D-071** | 2026-12-07 |
| D-068 | Fuller Sunset tree: six more foliage groups, larger base bush, two more grass groups | Required by the owner; artwork by Claude, pending review | 2026-12-07 |
| D-069 | Dual-logo identity: GG24 Grid (Home header, favicon) and Split G24 (other headers, footer); theme-aware favicon | Designs selected by the owner; drawing and implementation by Claude; **colours and header placement superseded by D-071** | 2026-12-07 |
| D-070 | AI Flashcard application deferred until after the academic submission; Iteration 4B cancelled; final release is six projects, entirely static | Approved (owner) | 2026-12-07 |
| D-071 | Final targeted corrections: GG24 Checkerboard in every page header and as favicon, Sunset Split G24 colours, skill hover 1.25 with overlap (supersedes parts of D-067 and D-069) | Approved (owner, 2026-12-07 01:23 UTC, including Claude's adjustments) | 2026-12-07 |
| D-072 | Home Featured Projects becomes an automatically advancing one-card-per-step carousel of all six projects (final authorized feature) | Approved (owner merged PR #7) | 2026-12-07 |
| D-073 | Production responsive correction: laptop and standard-desktop hero composition (64em–100em) and responsive tree sizing replacing the 100em threshold | Merged by the owner (PR #8), then **not approved** after testing; the hero composition is superseded by D-074 | 2026-12-07 |
| D-074 | Responsive portfolio scaling on laptops and standard desktops (64em–120em): narrower content, smaller type scale, compact header, shorter hero, tree and artwork sized from the side space | Required by the owner; values by Claude, pending review | 2026-12-07 |

## 2. Decisions

### D-001 — Owner authority and AI role division

- **Decision:** Gray is the project owner, lead engineer, and final decision-maker. ChatGPT is the primary engineering advisor (concepts, scope, requirements, architecture and UI planning, implementation instructions, review, rubric alignment). Claude is the primary implementation agent (implementation, files, code, debugging, tests, feasibility evaluation, documentation). Gemini or other tools may be added for independent review or specialized tasks when there is a clear engineering benefit. Neither AI has unilateral authority.
- **Rationale:** The assignment requires more than one AI tool with clearly defined responsibilities, and evidence that the owner stayed in control.
- **Expectation:** Claude must critically evaluate instructions from any source, explain significant concerns, give alternatives, and recommend a solution rather than follow flawed recommendations.
- **Source:** Owner's project initialization message and project instructions (Phase 0).

### D-002 — MVP-first strategy, deadline, and three iterations

- **Decision:** Target submission December 6, 2026, before midnight; extended availability through December 8 is contingency only. Adopt an MVP-first strategy. Keep all SDLC phases but streamline them. Implement in three iterations: foundation, functionality, and release.
- **Priorities:** Mandatory academic requirements; a functional, professional, secure, maintainable foundation; minimal complexity; essential features before optional ones; continuous documentation; future expandability. Testing, security, accessibility, documentation, and human oversight are not sacrificed for speed.
- **Alternatives considered:** The broader preliminary scope in `project-context.md` (search, data-driven rendering, possible separate project pages). Rejected for the MVP because of the deadline.
- **Related recommendation (Claude):** Time-box Phases 1–4 to one draft-and-review cycle each, and use December 7–8 as buffer. Recorded as a recommendation; adopted in `planning.md` section 8 subject to owner review of this plan.
- **Source:** Owner's "Updated Project Constraints and Priorities" and "Revised Scope and Technical Direction" messages.

### D-003 — Single-page site with anchor navigation

> **Superseded by D-030 (2026-12-06):** the owner replaced the single page with a multi-page static site after reviewing the implemented v0.1. The original decision is kept unchanged below.

- **Decision:** One page with semantic HTML sections and anchor navigation.
- **Alternatives considered:** Multiple pages; dedicated static pages per project (recommended as optional by Claude in its initial evaluation); client-side routing.
- **Rationale:** Least complexity for the deadline; no routing; content remains accessible without JavaScript.
- **Source:** Claude's scope-reduction proposal; approved by the owner after review with ChatGPT.

### D-004 — Static HTML project cards enhanced by JavaScript (replaces JSON-based rendering)

- **Decision:** Project cards are written as static HTML with category data attributes. JavaScript enhances the existing cards by filtering them; it does not generate essential content. JSON-based content management is deferred until there is a demonstrated need.
- **Alternatives considered:**
  1. Render all content from JSON with JavaScript (the preliminary `project-context.md` direction). Rejected: blank or broken content without JavaScript or when a fetch fails; more complexity.
  2. Core content in static HTML, with project data loaded from JSON as progressive enhancement (Claude's initial evaluation). Not adopted.
  3. "Project data in JSON with rendering and filtering" (Claude's later iteration plan). Rejected as inconsistent with option 2 and with the progressive enhancement goal.
- **Rationale:** Consistent with progressive enhancement; reduces MVP complexity; no fetch, no local server needed to view content, and no HTML rendering of data.
- **History:** Claude recommended progressive enhancement, then proposed JSON rendering in its iteration plan. ChatGPT identified the inconsistency during the owner's review, and the owner issued the corrective decision. Claude acknowledged it as a genuine AI inconsistency. See `ai-interaction-log.md`, entry AI-004.
- **Source:** Owner's "Architectural Correction" in the "Revised Scope and Technical Direction" message.

### D-005 — Category filtering as the primary interactive project feature

- **Decision:** JavaScript category filtering with an **All** option and accessible result announcements. Filter controls stay hidden until JavaScript initializes, so visitors without JavaScript see all projects and no non-working controls.
- **Alternatives considered:** Combined search and filtering (preliminary scope). Search deferred.
- **Rationale:** Demonstrates meaningful client-side behavior and gives automated tests real functionality, at low complexity.
- **Source:** Approved scope (2026-12-05); the All option, announcements, and hidden-until-initialized controls were suggested by Claude in its acknowledgment and included in the owner's approved MVP list (2026-12-06).

### D-006 — Native `<details>` elements for project details

- **Decision:** Project details expand inline using native HTML `<details>`/`<summary>`.
- **Alternatives considered:** Modal dialogs; separate project pages.
- **Rationale:** Built-in keyboard and assistive-technology support; works without JavaScript; no extra code.
- **Source:** Claude's scope-reduction proposal; approved by the owner.

### D-007 — Persistent light/dark theme with defensive `localStorage`

- **Decision:** Light and dark themes with the visitor's preference saved in `localStorage`. Storage access is handled defensively so the site still works if storage is unavailable or blocked.
- **Rationale:** A small feature that exercises client-side state, accessibility, and testing. Only a non-sensitive preference is stored.
- **Pending detail:** Claude's Phase 0 evaluation also recommended defaulting to the operating-system color preference and applying the theme before first paint. These are design details for Phase 3 and are **not yet approved**.
- **Source:** Approved scope; "defensive localStorage handling" in the owner's Phase 1 MVP list.

### D-008 — Contact links and conditional résumé link

- **Decision:** Email and professional profile links instead of a contact form. A résumé PDF link is included only if a public-safe résumé is available.
- **Alternatives considered:** Contact form via a third-party service (GitHub Pages has no server-side processing); embedded résumé viewer.
- **Rationale:** No backend, no third-party data processing, less attack surface; the browser's own PDF viewer is sufficient.
- **Source:** Claude's scope-reduction proposal; approved by the owner.

### D-009 — Static client-side stack without framework, build step, or backend

- **Decision:** HTML5, CSS3, vanilla JavaScript, `localStorage` (theme only), Git/GitHub, GitHub Pages, Playwright (development only), Markdown. No backend, database, or authentication. JSON removed from the MVP stack (D-004).
- **Alternatives considered:** Front-end frameworks or site generators such as React or Astro. Claude's initial evaluation concluded they would add tooling without a requirement that needs them.
- **Rationale:** Simple, fast, few dependencies, easy to maintain after graduation; makes AI-written and owner-reviewed code easy to inspect.
- **Source:** Owner's preliminary technical direction; Claude's evaluation; owner approval of the revised direction.

### D-010 — GitHub Pages hosting

- **Decision:** Deploy on GitHub Pages.
- **Rationale:** The assignment already requires a public GitHub repository; Pages hosts static sites at no cost; the owner keeps ownership and access after graduation and avoids dependence on university hosting.
- **Known limitations (Claude's evaluation):** No control over HTTP security headers (a `<meta>` content security policy can cover part of this); no server-side processing; the site is served from a repository subpath, so relative URLs are needed; file names are case-sensitive.
- **Constraint:** Claude must not configure GitHub Pages or production deployment. The owner enables Pages in Phase 7.
- **Source:** Owner's preliminary direction and approved scope.

### D-011 — Playwright testing plus manual accessibility verification

- **Decision:** Automated browser tests with Playwright; manual accessibility verification. Automated accessibility testing with axe-core is deferred.
- **Rationale:** Playwright tests real browser behavior. Manual checks cover keyboard and screen-reader use that automated tests miss.
- **Open item:** Whether Playwright runs in the Claude cloud environment is not yet confirmed. It is a development dependency and must be approved when introduced.
- **Source:** Approved scope.

### D-012 — Deferred features

- **Decision:** Deferred until the MVP is complete and explicitly authorized: JSON-based content management, project search, separate project pages, contact forms, backend services, databases, CI pipelines, axe-core integration, analytics, blogging, custom domains, and other nonessential enhancements.
- **Rejected or deferred AI recommendations:** Claude's initial evaluation listed axe-core checks, GitHub Actions CI, a custom domain, and static project detail pages as optional improvements. The owner deferred all four.
- **Update (D-032, 2026-12-06):** "project search" was removed from this list; project keyword search is an approved Iteration 2 feature. Global site search, autocomplete, and fuzzy search remain deferred.
- **Update (D-030, 2026-12-06):** "separate project pages" was removed from this list when the owner authorized project case study pages as part of the multi-page site. The other deferred items are unchanged.
- **Source:** Owner's "Revised Scope and Technical Direction" message and Phase 1 authorization.

### D-013 — Documentation consolidation

- **Decision (approved document set, confirmed 2026-12-06):**

  | File | Contents |
  | --- | --- |
  | `docs/planning.md` | Project planning, scope, constraints, milestones, risk assessment |
  | `docs/requirements.md` | Functional and non-functional requirements, personas, user stories, acceptance criteria |
  | `docs/architecture.md` | System architecture and UI/UX design |
  | `docs/security.md` | Security and privacy requirements |
  | `CLAUDE.md` | Authoritative agent instructions and AI development workflow |
  | `docs/decisions.md` | Engineering decisions and rationale |
  | `docs/ai-interaction-log.md` | AI interactions, orchestration, evaluations, corrections, evidence references |
  | `docs/testing.md` | Testing strategy, actual results, production verification |
  | `README.md` | Required academic sections, application documentation, deployment instructions, links to supporting documents |

- **Supersedes:** The separate `user-stories.md`, `ui-design.md`, `ai-workflow.md`, and `deployment.md` proposed in `project-context.md`. The owner confirmed these are not necessary. `project-context.md` is preserved as a historical preliminary baseline; later approved decisions supersede its conflicting proposals.
- **Rationale:** Fewer files to keep consistent under the deadline while still covering every SDLC area. The assignment names `architecture.md`, `security.md`, and `CLAUDE.md` explicitly, so those remain.
- **Source:** Claude's proposal; approved by the owner.

### D-014 — Version control workflow

- **Decision:** During explicitly authorized tasks, Claude may create descriptive feature branches from the latest `main`, modify files within the task scope, run necessary development and test commands, commit to feature branches, push them, and open pull requests for owner review. Pull requests must summarize changes, testing results, limitations, and unresolved issues.
- **Prohibited for Claude:** Pushing implementation changes directly to `main`; merging its own pull requests; force-pushing or rewriting history; destructive operations without authorization; exposing sensitive information; configuring production deployment without authorization; advancing phases independently.
- **Owner retains:** Pull request approval, merging, architectural decisions, and production deployment.
- **Alternative considered:** The owner approves every individual commit (the `project-context.md` workflow, and an option Claude presented in Phase 0). Claude recommended the branch-and-PR model for a cleaner audit trail; the owner chose it.
- **Notes:** Commits carry a Claude co-author line and PR descriptions an attribution line (kept, D-018). The "no direct push to `main`" rule is procedural, not technically enforced (branch protection deferred, D-019).
- **Source:** Owner's "Repository Configuration and Version Control Workflow" message.

### D-015 — Context management strategy

- **Decision:**
  - The original `assignment.md` is the authoritative academic reference.
  - The original `project-context.md` is preserved in `docs/` as a preliminary baseline, marked as superseded where later decisions differ.
  - Approved decisions are recorded in `decisions.md`; repository-level agent rules live in `CLAUDE.md`. Agents must read the applicable context files before implementation.
  - Conflicts between context files or task instructions are reported to the owner, not silently resolved.
- **Rationale:** Claude project memory is off, and each cloud work thread starts from the repository and its prompt. Decisions not written into the repository would be lost.
- **Timing change:** `project-context.md` planned `CLAUDE.md` for Phase 4. The owner confirmed that creating it in Phase 1 is intentional; it will be refined in Phase 4 when implementation specifications are finalized.
- **Source:** Owner's project instructions and Phase 1 authorization; Claude's Phase 0 notes on memory and committing context files to `docs/`.

### D-016 — Accessibility approach

- **Decision:**
  - Semantic HTML and native interactive elements (`<details>`, anchor links) wherever possible.
  - Essential content available without JavaScript (progressive enhancement).
  - Filter with an All option, accessible result announcements, and controls hidden until JavaScript initializes.
  - Accessible, keyboard-operable navigation and controls on desktop and mobile.
  - Manual accessibility verification in testing; automated axe-core checks deferred.
- **Pending detail:** Specific criteria (for example, a WCAG conformance target, contrast in both themes, focus visibility, reduced motion, mobile menu behavior) are Phase 2–3 decisions.
- **Source:** Approved scope and Phase 1 MVP list.

### D-017 — Windows npm execution-policy workaround (local environment)

- **Context:** On the owner's Windows machine, PowerShell blocks `npm.ps1` under its current execution policy.
- **Decision:** Run `npm.cmd` instead. The system's execution policy is not changed.
- **Rationale:** Resolves the issue without weakening a local security setting.
- **Diagnosis:** ChatGPT (GPT-6.2) diagnosed the issue and recommended `npm.cmd` (see `ai-interaction-log.md`, AI-006).
- **Verification:** The owner confirmed `npm.cmd` returned version 11.19.0.
- **Status:** Recorded as reported by the owner; affects local commands only, not the application.

### D-018 — Keep Claude's commit and pull request attribution

- **Decision:** Commits keep the Claude co-author line and pull requests keep the attribution line.
- **Rationale:** Provides an auditable record of AI involvement for the academic submission.
- **Source:** Owner's PR #1 review corrections (2026-12-06). Resolves OD-14.

### D-019 — Defer GitHub branch protection until after MVP completion

- **Decision:** Do not enable branch protection on `main` before the MVP is complete. The workflow restrictions (no direct pushes to `main`, no self-merges) remain procedural, enforced through `CLAUDE.md` and owner review rather than technically.
- **Alternative considered:** Enable branch protection now (Claude's optional Phase 0 suggestion).
- **Accepted risk:** Planning risk R13.
- **Source:** Owner's PR #1 review corrections. Resolves OD-05 for the MVP period.

### D-020 — No repository license at this time

- **Decision:** Do not add a license file now.
- **Note:** Without a license, the public repository is viewable but default copyright applies. This can be revisited later.
- **Source:** Owner's PR #1 review corrections. Resolves OD-13.

### D-021 — Additional AI tools optional

- **Decision:** ChatGPT and Claude are the current tools. Gemini or other tools remain optional and will be introduced only when there is a justified engineering benefit.
- **Note:** The assignment's "more than one AI model and tool" requirement is already met by ChatGPT (GPT-6.2) and Claude (Opus 5.5).
- **Source:** Owner's PR #1 review corrections. Resolves OD-11.

### D-022 — Screenshot organization and naming

- **Decision:** Screenshots go in these folders:
  `screenshots/00-setup/`, `01-planning/`, `02-requirements/`, `03-design/`, `04-context-engineering/`, `05-implementation/`, `06-testing/`, `07-deployment/`, `08-final-application/`.
- **Naming:** Descriptive filenames containing the phase number, a sequential identifier, the AI tool or activity, and the subject (for example, the pattern `<phase>-<sequence>-<tool>-<topic>.png` from `project-context.md`).
- **Coverage:** All AI prompts must be captured, including ChatGPT prompts, Claude coordinator prompts, work-thread interactions where visible, follow-up prompts, and corrective prompts.
- **Status rule:** Screenshot status stays **Unverified** until the owner explicitly confirms the evidence was captured.
- **Source:** Owner's PR #1 review corrections. Resolves OD-09.

### D-023 — Phase 2 functional requirement baseline and non-functional requirement areas

- **Decision (approved):** The owner supplied FR-01 to FR-15 as the approved functional requirement baseline, and the non-functional requirement areas (responsive layout from 320 to 1920 px, browser compatibility, WCAG 2.2 AA as a design target, keyboard and focus, contrast, Lighthouse mobile performance of at least 90, HTTPS, sensitive-information protection, minimal third-party runtime dependencies, separation of concerns, reliability without JavaScript or storage, consistent navigation and typography, no tracking, static GitHub Pages compatibility). The owner also required that JavaScript-dependent controls not appear as working controls without JavaScript, that mandatory and conditional requirements be distinguished, and that engineering targets not be presented as verified compliance.
- **Detailed criteria:** Claude drafted the acceptance criteria, thresholds, personas, user stories, and traceability. The owner's review and approval of them is recorded in D-024.
- **Source:** Owner's Phase 2 authorization (2026-12-06 02:59).

### D-024 — Phase 2 requirements proposals, review corrections, and stable `CLAUDE.md` wording

- **Decision (approved by the owner, 2026-12-06 03:13):** All eight proposals from Claude's Phase 2 report are approved:
  1. Lighthouse mobile performance is measured as the median of three runs against the deployed site (`requirements.md` NFR-06, I-01).
  2. Playwright WebKit is used for compatibility testing; actual Safari is recorded as unverified unless directly tested (NFR-02, I-02).
  3. Mobile navigation links remain available without JavaScript (FR-11.3, I-04).
  4. Applicable WCAG 2.2 AA criteria are design targets, not a verified conformance claim (NFR-03, section 3.1, I-05).
  5. Projects may belong to multiple categories; only categories that contain projects are offered (FR-04.2, FR-06.2, I-06).
  6. Project titles, summaries, and technologies stay visible; extended details are collapsed by default (FR-04.1, FR-05.2, I-07).
  7. Inline scripts, inline styles, and inline event handlers are prohibited; pre-paint theme initialization is resolved in Phase 3 (NFR-10, I-08).
  8. `CLAUDE.md` is updated to remove stale phase information (I-12).
- **Review corrections (identified by ChatGPT, GPT-6.2, in the owner's independent review):** repair the NFR-04 and US-14 table rows; make FR-01.2 a strict maximum of 100 words; separate verification of website links from `mailto:` links without sending email (FR-12.3, FR-12.4); limit NFR-09 to runtime loading and separate it from what GitHub Pages publishes (OD-17); align planned tests with the corrected criteria.
- **Context management:** `CLAUDE.md` no longer hardcodes the current phase. It refers to the owner's latest explicit authorization and to `planning.md` for phase status, so it does not go stale after each merge. Approved Phase 2 rules (no inline code, navigation without JavaScript, accessibility criteria, test traceability) are referenced from `CLAUDE.md`.
- **Effective:** `requirements.md` becomes the approved requirements baseline when the owner merges PR #2.
- **Source:** Owner's "Phase 2 — Requirements Review and Approval" message. Resolves OD-04, OD-15, OD-16.

### D-025 — Phase 3 system architecture, UI/UX design, and security design

- **Status:** Initially proposed by Claude. **Approved by the owner with refinements** in the Phase 3 design review (D-026); takes effect when the owner merges PR #3. Items changed by the review are noted in D-026.
- **Proposed decisions** (details in `architecture.md` and `security.md`):
  1. **Structure:** the owner's proposed file structure with four adjustments: `main.js` as an ES module entry importing `js/modules/theme-toggle.js` and `js/modules/project-filter.js`; `assets/` subfolders created only when needed; a dependency-free `node:http` static server in `tests/support/` that serves the site under `/professional-portfolio/`; a `.gitignore` for `node_modules/`, `test-results/`, `playwright-report/` (`architecture.md` section 3).
  2. **Enhancement pattern:** every JavaScript-dependent control carries the HTML `hidden` attribute and is revealed by its own module after its handlers are attached; each module is initialized in its own `try`/`catch` (section 8).
  3. **Visual identity (OD-01):** the proposed palette unchanged; all intended text and control combinations calculated to meet NFR-05; added tokens for borders (`#334155`/`#64748B` dark, `#E2E8F0`/`#64748B` light) and light accent hover (`#115E59`); system fonts; rem-based type scale; 1200 px container (section 9).
  4. **Section names:** `h2` headings equal navigation labels: About (with Education), Experience, Skills, Projects, Contact; brand link to the introduction (section 10.2).
  5. **Theme (OD-08):** default follows the OS preference through CSS (works without JavaScript); explicit choice stored under `professional-portfolio:theme`; stored theme applied before first paint by an external classic script `js/theme-init.js` placed before the stylesheet; no inline script and no CSP exception. Complete elimination of theme flashes is not claimed (section 14).
  6. **Mobile navigation:** Option A, a wrapping navigation with no JavaScript and no toggle; header sticky only at 48em and wider. Option B (JavaScript disclosure menu) documented as an alternative (section 12).
  7. **Project filter:** `data-category` holds space-separated lowercase slugs; static filter buttons with `aria-pressed`; empty categories pruned; cards hidden with the `hidden` attribute; visible `role="status"` count (section 13).
  8. **Deployment (OD-06, OD-17):** GitHub Pages from `main` root with `.nojekyll`; no Actions workflow; all committed content is treated as public (section 19; wording corrected in D-026). Pages is enabled only by the owner in Phase 7.
  9. **CSP (OD-07):** the owner's proposed meta CSP adopted unchanged; meta-versus-header limits documented; Trusted Types directives proposed separately and then approved (D-026) (`security.md` section 4).
  10. **Extensions:** signature enhancement recommended (skills-to-projects network) and showcase approach recommended (Showcase section plus app subdirectories), both post-MVP and requiring explicit authorization (`architecture.md` sections 17 and 18).
- **Proposed requirement clarifications (later decided in D-026: RC-01 and RC-02 applied, RC-03 conditional):** RC-01 (US-02 wording), RC-02 (NFR-12 minimum size for secondary labels), RC-03 (future WCAG criteria for motion) in `architecture.md` section 21.1.
- **Alternatives considered:** see the option tables in `architecture.md` sections 3.1, 12.1, 14.3, 17.2, 18.1, 19.3 and `security.md` section 4.1.
- **Source:** Owner's Phase 3 authorization (2026-12-06 04:22 UTC) and visual references prepared with ChatGPT (GPT-6.2); Claude's design documents.

### D-026 — Phase 3 design review: approvals, clarifications, and corrections

- **Decision (owner, 2026-12-06 04:43 UTC, after reviewing PR #3 with ChatGPT, GPT-6.2):** the architecture, visual direction, extensibility strategy, and security design are acceptable subject to the refinements below. Effective when the owner merges PR #3.
- **Approved design decisions:** light and dark palettes including the added border and hover tokens; navigation labels equal section headings; native system fonts and reusable CSS design tokens; OS-based default theme with defensive `localStorage` persistence; external `theme-init.js`; modular JavaScript with separate theme and project-filter modules; dependency-free Node.js HTTP server for local development and testing; wrapping mobile navigation without JavaScript; static HTML project cards and progressive enhancement; GitHub Pages from `main` root with `.nojekyll`; restrictive meta CSP; the interactive skills-to-projects network as a potential signature enhancement; an interactive showcase section with independently maintained application subdirectories.
- **Requirement clarifications:** RC-01 (US-02) and RC-02 (NFR-12) approved and applied to `requirements.md` with consistent acceptance criteria and traceability (FR-02 adds T-A-11; NFR-12 adds planned test T-A-23). RC-03 approved **conditionally**: motion accessibility criteria are evaluated against the actual animations when animated enhancements are authorized.
- **Trusted Types:** `require-trusted-types-for 'script'; trusted-types 'none';` added to the core portfolio CSP as a defense-in-depth control (`security.md` SC-01a). Enforcement must be verified per browser; universal support and successful enforcement are not claimed before testing; safe DOM practices (SC-02) remain mandatory regardless.
- **Security documentation corrections (identified by ChatGPT in the owner's review):**
  1. Referrer policy: `strict-origin-when-cross-origin` sends the full URL on same-origin requests and only the origin on cross-origin HTTPS requests; the earlier statement that destinations never receive the full URL was too broad and was corrected.
  2. Publication: all committed content is treated as public through the repository and **potentially** through GitHub Pages; the documents no longer guarantee that every committed file is published as a site resource.
  3. Isolation: separate application documents and namespaced storage are distinguished from security isolation; same-origin applications can access shared origin storage, and separate repositories under the same `github.io` hostname do not solve this.
  4. Local server: the development server binds to `127.0.0.1` by default, serves only allow-listed site paths, prevents directory traversal (including encoded and symlink cases), and never exposes `.git`, credentials, unrelated local files, or development directories (`security.md` section 8.3, SC-16).
  5. Status distinction: proposed controls, expected browser behavior, calculated values, and verified results are distinguished explicitly (`security.md` section 1); every control is "Proposed; not verified".
- **Enhancement priorities (to evaluate after the MVP is complete and verified; not an authorization):** (1) scroll-triggered section reveals that respect reduced motion and never make essential content depend on JavaScript; (2) a static, network-inspired hero graphic; (3) integration of the existing flashcard and Pomodoro applications into the showcase; (4) the interactive skills-to-projects network; (5) an enhanced experience timeline; (6) more sophisticated scroll-driven storytelling. The order may change after the existing applications are inspected (`architecture.md` section 17.4).
- **Visual references:** the written mobile and light-mode specifications are authoritative; designs derived from them rather than from additional wireframe screenshots are acceptable; wireframes are conceptual, not pixel-perfect.
- **Recorded finding:** Claude's shared-origin finding (all GitHub Pages project sites of the account share `https://nihiladest.github.io`, so storage and CSP `'self'` are shared) was accepted and is reflected in the storage, showcase, and residual-risk sections.
- **Restrictions kept:** no application code, no dependencies, no showcase import, no deployment configuration, no Phase 4; Claude does not merge.
- **Source:** Owner's "Phase 3 — System Design Review and Approval" message.

### D-027 — Phase 4 implementation readiness and Iteration 1 scope

- **Decision (owner, 2026-12-06 10:32 UTC, after reviewing Claude's readiness assessment with ChatGPT):** Phase 4 is complete and application development is authorized, starting with Phase 5, Iteration 1 — visual and structural foundation (v0.1), on branch `feature/portfolio-foundation`.
- **Readiness assessment (Claude, 2026-12-06 10:04 UTC, read-only):** the approved specifications were sufficient to start Iteration 1 with no blockers; missing personal content can be marked placeholders until Iteration 2; gaps raised: the iteration split for `<details>`, where Iteration 1 results are recorded before `testing.md` exists, card top-border colors and a dark hover color (no calculated values), and that a distinctive look must come from type, layout, and detailing without the unauthorized hero graphic.
- **Iteration 1 scope (authorized):** semantic structure; header with responsive anchor navigation; skip link; hero and introduction; About with Education; Experience; categorized Skills; static project cards with native `<details>`; Contact; a conditional placement for a future résumé link; footer; responsive CSS; light and dark styling; reusable tokens and components; the approved CSP and referrer policy; local favicon; relative paths; hardened local development server. Theme and filter controls stay hidden until Iteration 2. Excluded: filtering, theme persistence, showcase or existing applications, advanced animation, dependencies, Playwright installation, Pages configuration.
- **Changes to earlier plans:** native `<details>` moves from Iteration 2 to Iteration 1 (`planning.md` section 8.1). Iteration 1 verification results are recorded in the pull request and `ai-interaction-log.md`; `testing.md` is created with the formal tests in Iteration 3 (readiness default, not contested by the owner).
- **Personal content approved for use:** name Gray Gonzalez; professional focus cybersecurity, network security, systems administration, and IT infrastructure; Computer Science degree with a Cybersecurity concentration at the University of North Carolina at Charlotte, expected completion December 2026 (not yet awarded). Everything else is a marked placeholder; the owner will supply consolidated content in Iteration 2.
- **Source:** Owner's "Phase 4 — AI Context and Implementation Specification Engineering" and "Phase 5 — Iteration 1" messages.

### D-028 — Neutral card borders with restrained accent color

- **Decision (owner, Iteration 1 authorization):** ordinary cards use subtle neutral borders (`--color-border`), not accent-colored borders. The accent is reserved for selected states, calls to action, interactive elements, and important emphasis.
- **Effect on the design:** replaces the "thin category-colored top border" in `architecture.md` section 13.1 (V-5). No category colors are introduced, which also removes the need to calculate contrast for new category colors. Project cards strengthen their border to `--color-border-strong` on hover and focus-within; the accent appears on eyebrows, links, the `<summary>` text and marker, the primary call to action, focus rings, the selected filter chip (Iteration 2), and the brand mark's nodes.
- **New color introduced by Claude (recorded for review):** a dark-theme `--color-accent-hover: #5EEAD4`, because the approved palette defined a hover color only for light. Calculated contrast (WCAG 2.x formula): `#0F172A` text on `#5EEAD4` fill 12.07:1; `#5EEAD4` text on `#0F172A` 12.07:1 and on `#1E293B` 9.89:1. All meet NFR-05. Calculations, not rendered measurements.
- **Status:** card-border rule approved by the owner; the dark hover token is Claude's implementation choice pending the owner's review of the pull request.

### D-029 — Iteration 1 implementation decisions

Claude's implementation choices within the approved design, pending the owner's review of the Iteration 1 pull request:

1. **No JavaScript files yet.** `js/theme-init.js`, `js/main.js`, and the modules are created in Iteration 2 with their behavior, so Iteration 1 has no empty modules and the page makes no requests that would 404. The theme follows the OS preference through CSS only.
2. **Controls in markup, hidden.** The theme button and the filter group are written in `index.html` with the `hidden` attribute, as `architecture.md` sections 10.1 and 13.3 specify, so Iteration 2 adds behavior without restructuring. A base rule `[hidden] { display: none !important; }` keeps them hidden even when component CSS sets `display`. No nonfunctional control is visible.
3. **Hero.** A two-column hero at 64em and above: name, focus, a factual one-sentence summary from the approved content, and the calls to action on the left; a "Profile" panel (definition list of focus, study, school, expected completion) on the right. A static, decorative CSS grid texture (two gradients, masked, no animation, no image request) sits behind the hero. It is not the network graphic (enhancement priority 2), which remains unauthorized.
4. **Provisional skill headings.** The four skill-category headings use the owner's stated focus areas (cybersecurity, network security, systems administration, IT infrastructure) and are labeled provisional on the page; every skill item is a placeholder.
5. **Placeholders.** All missing content uses text beginning `[PLACEHOLDER:` (`requirements.md` section 4), so a single search finds every item before release (T-R-03). Contact entries are plain text, not links, until each destination is approved. The résumé location is an HTML comment only (FR-13.3).
6. **Footer link** to the public source repository, as specified in `architecture.md` section 15.6. It is the only external link on the page.
7. **Mobile navigation** tightened after the first screenshot review: smaller link padding and no row gap, keeping every link target at least 44 × 44 px.
8. **Local server:** port 8000 by default (`PORT` override); the listen address is fixed at `127.0.0.1` and not configurable; dot segments are rejected outright rather than normalized; `/` and `/professional-portfolio` redirect to `/professional-portfolio/`; unknown file types return 404. It exports `createServer` for the Playwright configuration planned for Iteration 3.
9. **Document title:** "Gray Gonzalez | Cybersecurity Portfolio", provisional until the site name (OD-01) is decided.

### D-030 — Multi-page static site (supersedes D-003)

- **Decision (owner, 2026-12-06 11:05 UTC, after previewing the v0.1 single page locally):** replace the single-page information architecture with a multi-page static website: Home, Projects (with a case study page per project), Skills, Experience, and About & Contact. Ordinary HTML pages and links; no framework, backend, database, or client-side routing. Global navigation identical on every page with a current-page indicator (`aria-current="page"`); the owner's name or logo returns to Home; a Showcase link is reserved but not shown until the showcase exists.
- **Kept from v0.1 (owner's explicit direction):** color palette, typography, background grid, card styling, spacing, scrolling experience, overall layout, the hero and profile card. Also kept: static HTML content, progressive enhancement, the CSP and security architecture, GitHub Pages compatibility.
- **Home order:** introduction and profile; featured projects (immediately after the introduction); skills highlights; experience highlights; About and contact invitation; footer. Calls to action link to pages instead of scrolling.
- **Pages:** Projects keeps the static card architecture, `data-category`, native `<details>`, and the future filter; three case study pages for the initial entries. Skills covers cybersecurity, networking, systems administration, cloud computing, programming and scripting, digital forensics, and certifications and professional training (no credential listed until supplied; empty section may be omitted at release). Experience supports employment, internships, responsibilities, technologies, and professional development. About & Contact combines biography, interests and motivations, education, career direction, approved contact links, an optional photograph, and the conditional résumé link.
- **Rationale (owner):** the site should work as a complete professional website rather than primarily as a single-page online résumé, with room for detailed case studies and growth.
- **Claude's evaluation:** technically sound and low-risk for a static host: no new dependency or runtime code; GitHub Pages serves folder `index.html` files natively. Costs and how they are handled: (1) header and footer markup repeats in each page because there is no build step; accepted and checked by planned test T-A-25 (`architecture.md` section 22.3); (2) relative paths differ by page depth; verified for every page; (3) more pages to test and keep consistent; (4) the meta CSP must be repeated on every page (`security.md` section 4.2); (5) the local server's allow-list had to name the page folders. The theme design already works across pages because the storage key is origin-wide.
- **Effect on earlier decisions:** **D-003 is superseded** (kept below as history). D-012: "separate project pages" is no longer deferred; the owner authorized project case study pages. D-029 items about the single page (2: hidden controls; 3: hero; 5: placeholders) still apply per page.
- **Documents updated:** `requirements.md` (RC-04: FR-01, FR-10, FR-14, NFR-12, NFR-14, US-13 revised; FR-16 added; planned tests T-A-24 to T-A-26), `architecture.md` (new section 22; superseded notes on sections 2.3, 3.2, 10, 11, 12, 15.4), `security.md` (CSP on every page; server allow-list; "published versus executed" correction), `planning.md`, `CLAUDE.md` section 4, `README.md`.
- **Significance:** an example of stakeholder feedback from a working increment leading to requirements evolution and architectural refinement under human control.
- **Status:** Approved by the owner; **effective** since the owner merged PR #4 (merge commit `7a5e2aa`). The Home navigation link and case-study-only breadcrumbs were later amended by D-031.
- **Source:** Owner's "Phase 5 — Iteration 1: Owner Visual Review and Navigation Redesign" message.

### D-031 — Navigation refinements: no Home link, breadcrumbs and back links on every non-home page (amends D-030)

- **Decision (owner, 2026-12-06 11:37 UTC, after independently previewing the multi-page site):** the owner approved the visual identity, palette, Home organization, dedicated pages, case study layout, and information architecture, and made three navigation refinements:
  1. **Remove the Home link** from the primary navigation as redundant. The name and logo in the upper-left corner remain the primary link to Home. Navigation: Projects, Skills, Experience, About & Contact, keeping the active-page styling and `aria-current`, with room for a future Showcase link and the theme control.
  2. **Breadcrumbs on every non-home page** (previously only on case studies): Home / Projects; Home / Projects / project; Home / Skills; Home / Experience; Home / About & Contact. Semantic `nav` with an accessible label, current-page semantics, clickable ancestors, extensible to deeper pages and showcase apps.
  3. **An explicit back link on every non-home page**: "Back to home", or "Back to projects" on case studies. Ordinary links to the parent page, not browser history, so they work without JavaScript and after arriving from another website.
- **Implementation choices (Claude):** on Home, the brand link carries `aria-current="page"` because no navigation link is current there. The breadcrumb stays at the top of the page header; the back link sits in a thin band at the end of the page, above the footer, so the two are not adjacent. The case study "All projects" link was replaced by the same "Back to projects" component for consistency. No new colors or tokens.
- **Superseded:** the Home navigation item and the case-study-only breadcrumb of D-030 (D-030 otherwise stands). `requirements.md` RC-05 revises FR-10.1, FR-10.3, FR-10.4 and adds FR-10.8 and FR-10.9; `architecture.md` sections 22.4 and 22.8 document the distinction between breadcrumbs, parent links, and browser history.
- **Status:** Approved by the owner; **effective** since the owner merged PR #4.
- **Source:** Owner's "Phase 5 — Iteration 1: Final Owner Navigation Refinements" message.

### D-032 — Project keyword search promoted to Iteration 2 (amends D-012)

- **Decision (owner, same message):** project keyword search moves from the deferred list to an approved Iteration 2 feature. Not implemented in Iteration 1.
- **Requirements:** search titles, summaries, technologies, and categories; case-insensitive keyword matching; works together with category filtering; a clear-search control; displays and announces the number of matches; a meaningful no-results message; keyboard interaction and accessible labeling; hidden until its JavaScript is ready; all project content preserved without JavaScript. Implemented by extending the planned `project-filter.js` module, with the static cards as the only data source; no database, external search API, JSON duplication, or dependency.
- **Still deferred:** global website search, autocomplete, fuzzy search.
- **Specification (Claude, for review in PR #4):** `requirements.md` FR-17 (FR-17.1 to FR-17.10), US-15, planned tests T-A-27 to T-A-29; `architecture.md` section 22.9 (markup inside the existing hidden filter group, `role="search"`, no `<form>`, all-keywords AND matching with plain substring checks, one shared `applyFilters()`, debounced announcements); `security.md` section 8.5 (query handled only as text, no `RegExp` from input, nothing stored or sent). The choice of AND matching for several keywords and the debounce are Claude's proposals within the owner's requirements.
- **Status:** Approved by the owner (feature and requirements); detailed design pending review in PR #4.
- **Source:** Owner's "Phase 5 — Iteration 1: Final Owner Navigation Refinements" message.

### D-033 — Owner-approved professional content and presentation

- **Decision (owner, 2026-12-06 12:09 UTC, Phase 5 Iteration 2 authorization):** the owner supplied `portfolio-content.md` as the authorized public-facing content and stated the presentation rules. Stored in the repository as `docs/portfolio-content.md` (public-safe; the original résumé and private source materials are not committed).
- **Presentation:** Gray Gonzalez is presented as a Computer Science graduate pursuing professional opportunities, not as a current student or as someone expecting to graduate. Education, used consistently and without qualifiers: University of North Carolina at Charlotte; Bachelor's degree in Computer Science; concentration Cybersecurity; graduation December 2026; GPA 3.45/4.00. Career interests: cybersecurity, security engineering, network security, systems administration, IT infrastructure. This replaces the D-027 wording "expected completion December 2026 (not yet awarded)".
- **Contact:** LinkedIn `https://www.linkedin.com/in/gg24/` and GitHub `https://github.com/NihilAdest` only. No phone number, private email, home address, original résumé, photograph, or placeholder/disabled links. Email is deferred until the owner approves a public address (RC-06, FR-12.1).
- **Projects:** three initial projects with meaningful slugs (`linux-firewall`, `aws-cloud-networking`, `ai-assisted-portfolio`); the AWS project is presented as guided AWS Academy coursework, not a production system; no unsupported metrics, grades, security claims, or deployment results; the portfolio case study describes only milestones actually completed.
- **Skills:** presented as skills, hands-on experience, or fundamentals, with coursework distinguished from professional work; no proficiency ratings; no certifications displayed (none supplied), with a maintainable place left for them.
- **Omitted for lack of content:** the Experience page's Professional development section, the certifications section, the résumé link, and a photograph.
- **Source:** Owner's "Phase 5 — Iteration 2" message and `portfolio-content.md`.

### D-034 — Appearance modes: Light, Dark, and System

- **Decision (owner, Iteration 2 authorization):** shared appearance controls on every page supporting Light, Dark, and System. System uses the operating-system preference and is the behavior when no explicit preference exists; explicit choices are stored under `professional-portfolio:theme`; returning to System clears the explicit override. To be documented as a clarification of the earlier appearance requirements.
- **Effect:** requirements RC-06 adds FR-08.5; `architecture.md` section 14.1 item 4 and section 14.4 are superseded by section 22.10. FR-09.3 is unchanged because System is represented by the absence of the key, not a third stored value.
- **Source:** Owner's Iteration 2 message, section 6.

### D-035 — Revised implementation roadmap

- **Decision (owner, Iteration 2 authorization):** v0.1 completed visual and structural foundation; **v0.2** professional content and interactive functionality (current); **v0.3** visual enhancement iteration (scroll-triggered reveals, staggered skill cards, restrained slide-in effects, enhanced visual presentation, optional owner-provided photography); **v0.4** interactive showcase integration, subject to source review and available time; **v1.0** formal testing, security verification, deployment, and final documentation. The optional enhancements (v0.3, v0.4) must not prevent completion of the mandatory application and academic deliverables.
- **Effect:** replaces the three-iteration plan of D-002 and `planning.md` section 8.1 (Iteration 3 "Release" becomes v1.0). RC-03 (motion accessibility criteria) becomes applicable when v0.3 is authorized.
- **Source:** Owner's Iteration 2 message, section 10.

### D-036 — Iteration 2 implementation decisions

Claude's implementation choices within the owner's requirements, pending the owner's review of the Iteration 2 pull request:

1. *(Superseded by D-037: the category buttons were removed.)* **Derived category buttons.** The owner asked that available categories be derived from existing projects. The module creates one button per category found on the cards (slug from `data-category`, label from a marked `<span data-category-label>` in the visible categories line), in order of first appearance, with `createElement` and `textContent`. This replaces the static buttons plus pruning of `architecture.md` section 13.3. Category content stays in the static HTML; only the control is generated.
2. *(Count from load kept in D-037; the debounce kept.)* **Status count from load** ("Showing all 3 projects"), written while the group is hidden; debounced (400 ms) only while typing (FR-15.1 clarified in RC-06).
3. **Reset control:** a "Reset search and filters" button that clears the query, selects All, and focuses the search field; Clear search keeps the category.
4. **Appearance control** as a segmented group of three `aria-pressed` buttons (icons with visible text from 64em), consistent with the filter chips; the header wraps so the control fits from 320 px. A `<select>` was considered and not used, because the toggle-button pattern already exists on the site and shows all three options at once.
5. **Diagrams as HTML/CSS nested lists** rather than SVG or raster images: no image request, theme-aware, responsive, and readable without CSS. Only the two networking case studies have one; the portfolio architecture is stated in text.
6. *(Role replaced by the owner in D-037: "Project Owner & Lead Developer"; OD-23 resolved.)* **Wording adjustments to the supplied content, without changing facts:** project 3 role "Project owner and lead engineer (university final project)" instead of "...software engineering student (role during the academic project)" (owner confirmation requested, OD-23); the project 1 results sentence "the unapproved test connection" rewritten as "a test connection to a port that the rules did not allow"; the firewall implementation's SSH-server sentence split for readability; a one-sentence note on the Skills page explaining that items marked "academic labs" or "concepts" come from coursework.
7. **Contact links** open in the same tab (architecture section 15.5), so no `target="_blank"` or `rel` handling is needed; link text names the destination ("LinkedIn linkedin.com/in/gg24").
8. **Page titles:** Home keeps "Gray Gonzalez | Cybersecurity Portfolio"; other pages use "<Page> | Gray Gonzalez"; case studies "<Project> | Case study | Gray Gonzalez". Footer reads "Gray Gonzalez · Cybersecurity Portfolio".

### D-037 — Search refinement after owner acceptance testing

- **Finding (owner, 2026-12-06 14:27 UTC, independent local preview of v0.2):** searching "AI" returned both AI-Assisted Professional Portfolio and Linux Firewall & Port Forwarding, because the substring search matched "ai" inside "container". Recorded as a genuine usability defect found in owner acceptance testing; the search otherwise worked as specified, and the specification itself (FR-17 as of RC-05, which Claude proposed) was broader than the owner intended.
- **Owner approvals in the same review:** populated content, multi-page architecture, project pages, layout, and theme persistence. Project 3 role: "Project Owner & Lead Developer". Public email stays optional; LinkedIn and GitHub remain the contact methods; no email link or résumé download.
- **Decision (owner):** replace the search with title-focused keyword matching (case-insensitive; whitespace ignored; punctuation and hyphens as separators; one- or two-character terms match whole tokens; longer terms match word prefixes; all terms must match). Remove the row of category buttons; keep categories and technologies on cards and case studies. New interface: title search field, "Include tags" checkbox (off by default; adds technology tags and category metadata), year filter with "All years" derived from accurate timeframe metadata, clear search, reset, count, no-results message, one consistent state. Never search summaries, details, case study text, or other page content. No external libraries or services.
- **Implementation choices (Claude, pending PR review):** (1) tokens split on the fixed pattern `/[^\p{L}\p{N}]+/u`, identical for text and query; (2) "short" means one or two characters, as the owner specified; (3) the year comes from a `<time datetime>` timeframe now shown on each card (the same value as the case study), not a separate `data-year` attribute, so there is one source; (4) native checkbox and `<select>`, no custom widgets; (5) Clear keeps Include tags and Year, Reset restores all three; (6) the `data-category` attribute is kept on cards as unused metadata for future features.
- **Accepted consequence:** a three-letter or longer term matches any word that starts with it, so "port" returns both "Port Forwarding" and "Portfolio". This follows the owner's rule; "port forwarding" narrows the result.
- **Supersedes:** the category-button interface (D-005 as implemented in D-036 item 1; FR-06, FR-07) and the RC-05 substring search across summaries (FR-17 original; architecture section 22.9). Kept as history in each document. Requirements RC-07; architecture section 22.11.
- **Source:** Owner's "Phase 5 — Iteration 2: Owner Acceptance Review and Search Refinement" message.

### D-038 — v0.3 visual direction (recorded, not implemented)

- **Decision (owner, same message):** v0.3 will introduce two complementary themes. **Twilight:** default for first-time visitors; deep midnight navy and near-black backgrounds; cyan-green accents; subtle gradients and stippled transitions; abstract technical and geometric patterns; desaturated light-blue typography; restrained illumination. **Sunset:** warm tan, brown, peach, muted orange, and dusty pink; no stark white backgrounds or green-dominant palette; tasteful retro-inspired photographic treatments; subtle film grain and atmospheric gradients; professional editorial appearance. Also: scroll-triggered reveals, staggered card animations, more expressive backgrounds, photographic elements, page-specific refinements.
- **Not implemented in v0.2.** Color values, image assets, animation behavior, and design specifications will be supplied with the v0.3 authorization. The current architecture (CSS tokens in one layer, `data-theme` on `<html>`, external pre-paint script) is meant to let new palettes replace the token values without restructuring.
- **Open questions recorded for v0.3:** OD-24 (how Twilight-by-default relates to System mode and stored preferences; contrast recalculation); RC-03 motion criteria and `prefers-reduced-motion` apply once animations are authorized; photographs need owner approval and metadata review before commit.
- **Source:** Owner's acceptance review message, section 6.

### D-039 — Iteration 2 closed; v0.3 authorized

- **Recorded (owner, 2026-12-06 14:47 UTC, v0.3 authorization):** the owner reviewed the corrected v0.2 functionality, merged PR #5 (merge commit `1670549`), and synchronized the local repository. The multi-page architecture, professional content, title-focused project search, optional tag searching, year filtering, navigation, and theme persistence are approved as the functional foundation.
- **Authorized:** Phase 5, Iteration 3 (v0.3), a visual and motion redesign on branch `feature/portfolio-visual-redesign`, with one pull request. Not authorized: the interactive application showcase, GitHub Pages configuration, release deployment, merging.
- **Source:** Owner's "Phase 5 — Iteration 3: Twilight & Sunset Visual Redesign (v0.3)" message.

### D-040 — v0.3 theme model and visual identity

- **Decision (owner):** the dark theme is renamed **Twilight** and becomes the default appearance; the light theme is renamed **Sunset**. The appearance control offers Twilight, Sunset, and System. Twilight is the default for first-time visitors regardless of the operating-system setting, and also when JavaScript is disabled. System remains an explicit preference that follows the operating-system light or dark setting, and must be distinguishable from the absence of a stored preference. Saved v0.2 preferences stay compatible (safe migration of `light` and `dark`). Defensive storage handling and cross-tab synchronization are kept; the appearance is applied as early as possible.
- **Owner's starting tokens:** Twilight `#080D16`, `#101C2C`, `#16313C`, accent `#39C5B5`, secondary text `#9EB4C5`, primary text `#DCE8ED`; Sunset `#E4D5C2`, `#D8B29D`, dusty rose `#B47E76`, terracotta `#99563D`, secondary text `#654C40`, primary text `#382820`. Individual tokens may be adjusted for contrast.
- **Implementation (Claude, within the owner's rules):**
  1. Stored values: `twilight`, `sunset`, `system` under the same key `professional-portfolio:theme`. No key means "no explicit preference" and shows Twilight. `system` is now stored (in v0.2, System was the absence of the key); this changes FR-09.3 (RC-08).
  2. Migration: `dark` is read as `twilight` and `light` as `sunset` by `theme-init.js` before first paint; the appearance module then rewrites the stored value once to the new name.
  3. CSS: Twilight tokens on `:root` (so no attribute, no JavaScript, and blocked storage all give Twilight); Sunset on `[data-theme="sunset"]` and on `[data-theme="system"]` inside `prefers-color-scheme: light`.
  4. **Contrast adjustments** (calculated, `architecture.md` section 23.3): Twilight uses all six starting values unchanged. Sunset secondary text `#654C40` → `#5C4438` (so it also passes on the warm `#D8B29D` tone); terracotta `#99563D` stays as the button and selected-option fill (4.91:1 with `#F7EFE5` text), but accent **text** uses `#723A25`, because `#99563D` as text is 3.89:1 on the background. Dusty rose is decorative only.
- **Effect:** supersedes D-034 (Light, Dark, System with System as default) and the v0.1 palette of D-025 item 3 and D-028 (kept as history). Resolves OD-24. Requirements RC-08; architecture section 23.2.
- **Source:** Owner's v0.3 message, sections 3 to 5.

### D-041 — v0.3 implementation decisions

Claude's choices within the owner's v0.3 specification, pending the owner's review of the pull request:

1. **Files.** Two new stylesheets join the existing cascade layers: `css/visuals.css` (layer `decor`: backgrounds, textures, hero artwork, page components) and `css/motion.css` (layer `motion`). Two new modules: `js/modules/reveal.js` (scroll reveals and staggers) and `js/modules/hero-parallax.js` (scroll-responsive hero). The search and theme modules were not given motion logic; `project-filter.js` is unchanged.
2. **Textures without CSP changes.** Gradients, stipple, and halftone are CSS; contour lines, particles, film grain, and project motifs are original local SVG files in `assets/decor/`, used as CSS masks so one file serves both themes in token colors. No `data:` URLs, no remote images, no inline styles.
3. **Theme-specific decoration through switch tokens** (`--show-twilight`, `--show-sunset`, `--grain-opacity` ...) set with each palette, so `visuals.css` never repeats the theme selectors.
4. **Typography.** System fonts only (no downloaded fonts). Twilight headings use the sans stack; Sunset headings use a system serif stack (`Iowan Old Style`, `Palatino`, `Georgia` ...) for an editorial character. Rendering differs by operating system.
5. **Hero artwork.** One inline SVG composition in three layers (orbit lines and contours; network edges; nodes and three lit nodes for Twilight; a low sun, ridgelines, and a halftone foreground for Sunset). A striped "retro sun" was considered and rejected as too close to synthwave. The layers drift apart on scroll (`--hero-progress`); the edge lines draw once on load. No continuous animation.
6. **Reveal strategy.** Content is pre-hidden only by CSS under `(scripting: enabled)` and `prefers-reduced-motion: no-preference`, with a CSS failsafe that shows it after 1.5 s if the module never starts; the module then reveals each element once. A first version hid content only after the module ran, which would have shown content, hidden it, then animated it in (a visible flash on slow paints); it was replaced before commit.
7. **Search results.** The first search or filter interaction marks every card revealed; cards shown again after filtering get a 320 ms entrance animation instead of the scroll reveal, so a filtered card can never stay invisible.
8. **Skills.** One, two, then three columns; `align-items: start` so each card keeps its own height; document order kept (no masonry). Category icons are inline SVG (`aria-hidden`).
9. **Experience.** A vertical timeline: rail, milestone markers, and a decorative year (`aria-hidden`); dates stay in each card after the role and organization, so reading order is unchanged. (Moving the dates before the heading was tried and reverted for that reason.)
10. **About.** Numbered editorial sections, a larger lead paragraph, the career direction as a highlighted statement, and the contact card sticky on wide screens. Reusable photograph components (`media-figure`, `media-split`, `media-crossfade`, `data-reveal="photo"`) exist in CSS and as a commented template; nothing is rendered without an approved photograph.
11. **Case studies.** Numbered sections with dividers, a sticky Project facts panel from 64em, and a larger "blueprint" diagram panel. Diagram content unchanged.
12. **Image guidelines** in `docs/image-guidelines.md`, with a credits register listing only the original SVG assets. The `assets/images/` folders are documented, not created, because empty folders cannot be committed and placeholder files are avoided.

### D-042 — v0.3 owner acceptance review: approvals, motion performance, theme crossfade, reversible reveals

**Approved by the owner (2026-12-06, acceptance review of PR #6):** the current v0.3 visual design (palettes, typography, backgrounds, textures, decorative graphics, layouts, cards, hero, navigation, content, diagrams), the revised Sunset colors (#5C4438 muted text, #723A25 accent text), and the theme-specific heading typography (serif in Sunset). The owner reported that animations stuttered and asked for a performance investigation before further animation was added; reveals are now to be reversible (supersedes the "once, never re-hidden" rule of D-041 item 6 and FR-18.1 of RC-08).

Claude's implementation, pending the owner's review: (1) profiled the branch before changing it (headless Chromium, software rendering; indicative only). The theme switch transitioned colors on many elements for 500 ms, so every frame repainted large areas (about 170 ms of style recalculation per switch); the hero parallax wrote a custom property on the hero each scroll frame, restyling all its descendants. (2) Scroll reveals moved to CSS scroll-driven animations (`animation-timeline: view()`) so the scroll position drives them with no script per frame; `reveal.js` is now only a fallback for browsers without that feature (reversible IntersectionObserver toggle); `hero-parallax.js` was removed and the hero drift uses a named view timeline. (3) The theme change uses the View Transitions API (one snapshot and a 420 ms compositor crossfade), instant under reduced motion or without support. (4) Hover shadow transitions removed (only transform and border color animate). Measured results are in PR #6 and `architecture.md` section 23.11; frame-interval figures from headless software rendering are not representative of real devices and the owner's own check on hardware is needed.

### D-043 — Search refinement: prefix matching for every term, multi-select tag filter (supersedes D-037 matching rules)

**Approved by the owner (2026-12-06):** every title search term matches word beginnings whatever its length (no whole-word rule for one- or two-character terms), titles only by default, AND between terms, no substring matching; a multi-select tag dropdown replaces the Include tags checkbox (tags from technologies and categories, sorted by project count then alphabetically with static order, counts, checkboxes, optional tag search, removable chips, Clear tags, OR between tags, AND between title, tags, and year). Claude's choices: a disclosure button and panel (not an ARIA combobox), generated from the static cards with safe DOM APIs; Escape, outside click, and focus leaving close the panel; Arrow keys move between options.

### D-044 — Public email address approved (supersedes the email restriction of D-033)

**Approved by the owner (2026-12-06):** "This email address is explicitly approved for public portfolio use and supersedes the earlier restriction against publishing an email address." The About & Contact page lists Email (`mailto:graygonzalez.24@proton.me`), LinkedIn, and GitHub with consistent styling. Icons are original generic line icons (envelope, briefcase card, branch); official LinkedIn and GitHub logos were not used because they are third-party artwork that has not been approved. No phone number, home address, contact form, backend, or third-party email service. The Home About section now has one "About & Contact" button (replacing "Contact me" and "More about me"); the hero "Contact me" button is kept.

### D-045 — Rotating experience highlights on Home

**Approved by the owner (2026-12-06)** as a requirement (FR-19). Claude's choices: both highlights are static HTML (visible without JavaScript); the module stacks them in one grid cell for a stable height; 6 s interval; inert inactive slide; `aria-live` off during automatic rotation and polite after manual changes (WAI-ARIA carousel pattern); a short forced style flush per change positions the incoming slide on its entry side. The ThorsmexUSA summary condenses the approved Experience page bullets; nothing is added.

### D-046 — Ambient atmosphere: Twilight night sky, Sunset tree, pause control

*Partly superseded (2026-12-06) by D-047 (continuous background), D-048 (tree placement and shape), and D-050 (pause control removed). Kept as history.*

**Approved by the owner (2026-12-06)** as a requirement (FR-20), with the owner's explicit rejection of simplistic geometric trees (circles or ellipses as foliage, thick branches, icon or cartoon style). Claude's choices, pending review: (1) the night sky is one fixed layer created by `js/modules/ambient.js` on every page (static star image plus 18 twinkling stars and one shooting star at a time through the Web Animations API), shown only in Twilight; the top band under the sticky header is left empty so nothing animates behind its backdrop blur. (2) The tree is original procedurally generated SVG (`assets/decor/tree/`, a trunk image and five crown images, each crown its own composited image so swaying needs no repaint). **Placement differs from the brief's implied hero position:** in the Home hero the profile card covers the artwork at common desktop widths, so the tree stands in the empty right side of the Experience highlights band, under its warm glow, on screens 75em and wider; it is hidden (and not downloaded) on narrower screens. Owner to confirm. (3) Optional bird and drifting cloud layer not implemented (kept out to limit motion and cost). (4) A "Pause background animation" toggle in every header; the choice is **not stored**, because only the theme preference may be stored (NFR-13) — see OD-25.

### D-047 — Continuous homepage atmospheric background

**Approved by the owner (2026-12-06, Iteration 3 final corrections).** Owner acceptance feedback: the atmospheric backgrounds were confined to individual sections, with abrupt boundaries, and animations did not continue across the page. This is recorded as **owner rejection of section-confined backgrounds**. Implementation (Claude's choices, pending review): the existing fixed ambient layer (`js/modules/ambient.js`) becomes the shared atmosphere for both themes (Twilight night half, Sunset dusk half; only the active half is displayed), placed behind every section at `z-index: -2`, under the Sunset grain. On Home only (`body.page-home`), the section bands keep soft tints that fade out before their edges instead of full-width backgrounds, the 1px separators fade toward both sides, the contour lines fade vertically and overlap neighbouring sections, the footer is translucent, and the hero clips only horizontally so its artwork fades over the next section instead of being cut. Cards, containers, and spacing are unchanged. The layer is also on inner pages (as the Twilight sky already was), so the Sunset wash and clouds appear there too; this can be limited to Home with one CSS rule if the owner prefers.

### D-048 — Windswept tree in the far-left Home hero

**Approved by the owner (2026-12-06):** remove the tree from the Experience highlights, recreate it as a minimalist windswept silhouette from the owner's shape reference (not embedded), and place it in the far-left decorative area of the Home hero opposite the sun, with swaying foliage and leaves crossing the whole hero to beyond the right edge. This records the **owner's rejection of the tree placement beside the Experience highlights** (D-046 item 2). Claude's choices, pending review: (1) original procedurally generated SVG (seeded script outside the repository): a trunk image and seven foliage images, each cropped to its own group so swaying composites only small areas; (2) the tree is sized to the space left of the content column, `min(36rem, gutter − 0.75rem)`, so it never overlaps the introduction; (3) **it is shown only at 100em (about 1600 px) and wider**, because below that the left space is too narrow for a recognizable tree (about 80 px at 1280 px); hidden and not downloaded on narrower screens, as the brief allows ("adapt the positioning, scale and visibility"). At the owner's apparent viewport (about 2400 px) the tree is 576 px wide. Leaves (at most two) start at stored canopy positions, cross the full hero on a curved, fluttering path at about 130–180 px/s, and leave past the right edge.

### D-049 — Richer Sunset atmospheric palette

**Approved by the owner (2026-12-06, Final Design Addendum),** Sunset only; Twilight unchanged; the owner's color values are illustrative. Claude's values: sun gradient `#E6AE72` (golden amber) to `#C4827C` (dusty rose) at 0.86 opacity; ridges in dusty rose, terracotta, and deep umber; a static warm wash in the shared layer (golden amber near the sun, dusty rose, warm peach, muted orange, terracotta) at strengths that keep text contrast (pixel-sampled check: no text below 4.5:1 or 3:1 for large text at 390, 768, 1440, and 2400 px); clouds in soft cream, peach, and dusty rose; breeze lines in terracotta and rose; birds and leaves in umber and terracotta. Text, surface, accent, and border tokens are unchanged, so typography, cards, and navigation keep their approved colors.

### D-050 — Background animation control removed

**Approved by the owner (2026-12-06, Final Design Addendum):** "Remove the circular pause button … I do not want a dedicated background-animation control in the navigation bar or anywhere else on the website." The header toggle, its styles, handlers, `.ambient-paused` state, and tests are removed; the theme selector is exactly Twilight, Sunset, System; storage remains theme-only. Animations still stop under reduced motion, in hidden tabs, when their theme is inactive, and (hero) off screen. **Accessibility implication** (owner asked for it to be documented): WCAG 2.2.2 Pause, Stop, Hide is likely not satisfied for visitors without a reduced-motion setting; no conformance is claimed (`requirements.md` section 3.1). Resolves OD-25.

### D-051 — Experience highlights without controls

**Approved by the owner (2026-12-06):** remove Previous/Next, the pause button, and the indicator; alternate the two highlights every five to six seconds (Claude: 5.5 s); each card is a link to the Experience page; keep "View full experience"; pause on hover, keyboard focus, and reduced motion. Claude's choice: the hidden highlight stays in the tab order and the accessibility tree (transparent, ignores the pointer) and is shown at once when it receives keyboard focus, so keyboard and screen reader users reach both highlights without controls. Supersedes the control parts of D-045.

### D-052 — Performance simplifications in the atmospheric layer

**Proposed by Claude, pending owner review.** Measurement (headless Chromium, software rendering) showed that animating anything large inside the hero artwork, which has a CSS fade mask, made the browser re-composite the whole masked area every frame. Changes: (1) the planned slow float of the whole constellation was **removed** (it alone produced about 30–60 slow frames in 3–4 s at 1280 px); node movement is reduced to the pulse lights drifting a pixel or two; (2) the sun's glow and heat lines sit in a separate box with the artwork's geometry but no mask, and the glow animates opacity only; (3) the foliage images are cropped to their groups. Remaining cost at 2400 × 1300 px is reported in PR #6 and `architecture.md` 23.16 as measured, without a frame-rate claim.

### D-053 — Twilight approved and frozen

**Approved by the owner (2026-12-06, Phase 5 Iteration 3 final Sunset refinements):** "I also approve the current Twilight theme. Do not make further visual changes to Twilight." and "Do not change Twilight to accommodate any Sunset implementation." Every change of D-054 to D-056 is scoped to Sunset (Sunset token blocks, Sunset-only selectors, or elements shown only through `--show-sunset`). Verification: reduced-motion viewport screenshots of six pages at 390, 1280, and 2400 px compared pixel by pixel with the previous commit (968913b), random stars, shooting stars, and meteors hidden: 0 differing pixels in all 18 cases. A first comparison found small differences caused by a new body background rule that applied in both themes (an extra `none` layer); the rule was then scoped to Sunset.

### D-054 — Sunset atmospheric refinement

**Approved by the owner (2026-12-06)** as a requirement; Claude's values pending review. Sunset only. (1) *Palette:* the shared wash has six radial concentrations (golden amber near the sun, rose and terracotta on the left and middle, deeper reddish brown toward the bottom) over a linear base; a page-length gradient on `<body>` deepens slightly toward the bottom of each page; the base gradient, glow, and decoration tokens are warmer and the hero stippling, particles, and contour lines more visible. Strengths were reduced after the contrast check (D-056). (2) *Patterns:* new flowing contour lines (`sunset-flow.svg`) and warm stippling in the shared layer, each concentrated in a few areas by a mask (no full-width panels). (3) *Tree:* regenerated from the same seeded generator with a fuller canopy (15 foliage clusters instead of 7, more small branches, smoother branch joins), split into a rooted lower trunk and an upper part; low bushes and three grass tufts anchor the base (faded toward the bottom, outside the text column). (4) *Wind:* the upper trunk and branches bend slightly (0.2–1.4°) around a point on the trunk, each cluster sways on one of three gust patterns with its own duration (4.6–8.4 s) and phase, and the grass sways with its own rhythm; the lower trunk and bushes stay still. Leaves keep crossing the whole hero. (5) *Clouds:* redrawn as irregular silhouettes with soft but recognizable edges (lighter baked blur), cream to peach to muted rose, at the same opacity; one new shape. (6) *Birds:* singles, pairs, and groups of three or four, at varied heights (6–78 % of the viewport), speeds (14–30 s), sizes, opacity, and wing beat; a new group every 7–16 s, at most two at a time (previously one flock of two to four every 16–34 s). Two more breeze lines (eight). Everything moves left to right; only transform and opacity are animated.

### D-055 — Heat haze replaces the heat lines

**Requirement approved by the owner (2026-12-06):** remove the squiggly heat lines; create a heat haze or atmospheric refraction at the sun's lower part, localized and lightweight, without distorting text or cards and without expensive full-screen filters; report any approximation. **Technique (Claude, pending review):** the sun's lower edge fades through a static SVG mask; two copies of the sun's lower part, cut into interleaved 3 px horizontal slices by a CSS mask, drift 1.5–3 px left and right out of phase (3.8 s and 4.6 s), so the lower edge and surface appear to ripple; a soft warm haze breathes where the sun meets the ridges. **Approximation reported:** real refraction would need an SVG displacement filter animated every frame (a per-frame filter repaint); this sliced shimmer imitates it with transform and opacity only. Seen still (for example in a screenshot), faint horizontal slices are visible across the lower sun. The sun's position, size, and gradient are unchanged. The owner's attached images were not used as references for the haze (they did not show heat distortion) and nothing from them is embedded. `heat-line.svg` was deleted.

### D-056 — Sunset text tokens deepened for contrast

**Proposed by Claude, pending owner review.** The richer, deeper background lowered measured contrast for muted and accent text placed directly on it (a new viewport-by-viewport check found lead paragraphs, eyebrows, and back links falling from about 4.4–4.7:1 to 3.9–4.2:1). The background strengths were first reduced; the rest was recovered by deepening two Sunset tokens slightly: muted text `#5C4438` → `#503A2F` and accent text `#723A25` → `#66331F` (button fills unchanged). Typography, sizes, and layout are unchanged. Alternative for the owner: keep the earlier text colors and use a lighter background.

### D-057 — Iteration 3 closed; Iteration 4A (static application integration, v0.4A) authorized

**Approved by the owner (2026-12-06 20:48 UTC):** "Iteration 3 is complete. I approved the Twilight and Sunset visual designs and merged PR #6." The same message authorized Phase 5, Iteration 4A: integrate three standalone static applications (Pomodoro Timer, Task Tracker, Snake) into the Projects section on branch `feature/static-app-showcase`, with one pull request, without merging it and without configuring GitHub Pages. The approved portfolio design (palettes, atmosphere, motion, typography, navigation, Home layout, case studies, content, theme persistence, accessibility and security behavior) is to stay unchanged outside the Projects additions.

### D-058 — Static applications separated from the AI-dependent Flashcard application

**Approved by the owner (2026-12-06, Iteration 4A authorization).** Only the three static applications are integrated now. The AI Flashcard application is excluded from this iteration because it needs separate hosting and API-key security; it is planned for Iteration 4B. No AI API, backend, external hosting, or external request is introduced. This narrows OD-21. *Update (D-070): Iteration 4B was cancelled for the current release; the Flashcard application is a potential future enhancement after the academic submission.*

### D-059 — Independent application architecture (supersedes `architecture.md` section 18.2 and the storage prefix of 18.3)

**Approved by the owner (2026-12-06, Iteration 4A authorization):** application runtime files under `apps/<app>/`, each independently reachable by its own URL, launched by ordinary relative links (no iframes), keeping its own visual identity and loading none of the portfolio's CSS or scripts; a small "Back to portfolio project" link in each app (on all three Pomodoro pages); no separate navigation tab, the apps belong to the Projects section; dedicated overview pages `projects/<app>/`. **Implementation choices (Claude, for owner review):**
- Runtime only in `apps/<app>/`; original documentation in `docs/apps/<app>/` (Pomodoro and Snake READMEs; the Task Tracker `AGENTS.md` and `specs/`, kept unchanged as historical documentation, not instructions for this repository); tests in `tests/apps/<app>/` (only the Snake test file's import path changed).
- The return link sits above each app in a `nav` labelled "Portfolio", styled in the app's own stylesheet, outside the app's own navigation.
- The local development server serves any known file type inside an application's own folder (`apps/<app>/…`, needed for Pomodoro's three HTML pages) and nothing directly in `apps/`; `.md` and `.cjs` are outside the MIME map and refused.
- **Superseded (history):** section 18.2 proposed a `showcase/` folder with a Showcase navigation link and a Home section, and section 18.3 and `security.md` 8.4 proposed keys prefixed `professional-portfolio:showcase:<app>:`. The owner's instruction (apps inside Projects; Task Tracker and Snake keep their existing `professional-portfolio:<app>:…` keys) takes precedence. Recorded here rather than resolved silently.

### D-060 — Provenance of the three applications

**Recorded from the owner's authorization and the source bundle (2026-12-06):**
- **Pomodoro Timer:** an existing application developed during the owner's software engineering coursework, supplied from the owner's archive (local `.claude` settings excluded). Reused, not rewritten; changes are limited to D-062.
- **Task Tracker:** the original implementation files were unavailable; the original requirements, design, and task specifications were recovered, and **ChatGPT reconstructed** the application from them. Not presented as the original implementation.
- **Snake:** a **new** application created with ChatGPT (GPT-6.2, according to its README) during this portfolio project, with 10 Node.js game-logic tests that passed during source preparation. Not an earlier project.
- **Claude's role:** inspected the bundle (all 22 files matched their SHA-256 values), integrated the applications, made the security and compatibility corrections of D-062, built the overview pages and Projects integration, extended the search, ran the verification, and updated the documentation.
The cards and overview pages state each provenance; none describes all three as developed before this project.

### D-061 — Task Tracker length limit: 100 characters

**Approved by the owner (2026-12-06):** the recovered requirements (REQ-2: at most 100 characters) take precedence over the historical task list (Task 3: up to 200 characters), consistent with the authority order in the app's own `AGENTS.md`. The supplied implementation already enforces 100 (`maxlength="100"` and a script check, including validation of stored tasks); no code change was needed. Both specifications are kept unchanged as history.

### D-062 — Security and compatibility corrections; per-application storage and CSP

**Required by the owner (do not weaken the CSP or Trusted Types; namespace storage; safe migration); implementation by Claude, for owner review.**
- **Pomodoro DOM sinks:** the four `innerHTML` assignments were replaced: three clearing assignments with `replaceChildren()`, and `"Working on: <strong></strong>"` with a created `<strong>` element filled by `textContent`. No other HTML sink exists in any of the three apps (checked by search: no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, or string timers). Appearance and behavior unchanged.
- **Pomodoro storage:** key `pomodoro-data` → `professional-portfolio:pomodoro:v1`. If the new key is absent, data under `pomodoro-data` is imported once (read only; the old key is left untouched, so nothing is deleted). Everything loaded is now validated with defaults for anything malformed: durations (whole minutes 1–120 and 1–60), theme (`light`/`dark`), tasks and archive entries (type checks), history (only `YYYY-MM-DD` keys with non-negative numbers, which also excludes keys such as `__proto__`), timer state (an end time at most one longest session ahead), and the selected task (must exist). Previously, an object with a non-array `tasks` value, for example, stopped the Timer page.
- **Storage keys:** Pomodoro `professional-portfolio:pomodoro:v1`; Task Tracker `professional-portfolio:task-tracker:v1` (unchanged); Snake `professional-portfolio:snake:best:v1:<difficulty>` (unchanged). None reads or writes the portfolio theme key or another app's key (verified). Namespacing prevents accidental collisions only; it is not isolation between applications that share the `github.io` origin (`security.md` section 6).
- **CSP per application** (meta element, second in `<head>`): each app keeps or receives a policy at least as strict as the portfolio's, with `require-trusted-types-for 'script'; trusted-types 'none'` added to all three and a `strict-origin-when-cross-origin` referrer policy. Pomodoro (which had none) and Task Tracker: `default-src 'none'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'`; Snake keeps its supplied `img-src 'self'`. Differences from the portfolio: no `img-src` or `font-src` for Pomodoro and Task Tracker (they load no images or fonts), so those fall back to `'none'`. No exception was needed; Pomodoro's CSSOM writes to the progress ring's `strokeDasharray` and `strokeDashoffset` are not inline-style sources under `style-src 'self'`.

### D-063 — Projects page: two collections, application cards, shared search

**Required by the owner; layout choices by Claude, for owner review.** The Projects page has two titled groups, "Technical case studies" (the three existing case studies, unchanged except that card titles became `h3` and quick-details headings `h4` under the new group `h2`) and "Interactive applications" (Pomodoro Timer, Task Tracker, Snake). Application cards reuse the project card design with an original line-art motif (`motif-pomodoro.svg`, `motif-tasks.svg`, `motif-snake.svg`), technologies, categories, timeframe, quick details with provenance, a "Launch application" or "Play Snake" button, and a "Project overview" link. `project-filter.js` reads the cards of every `[data-project-list]` into one state, so tags are counted across all six projects and the search, tag, and year rules are unchanged; a group whose cards are all filtered out is hidden with its heading. A new card or group needs no script change. Home's featured projects are unchanged. **Screenshots:** four WebP screenshots captured by Claude from the running applications with sample tasks entered by the verification script (`assets/images/projects/`), shown without the photographic filter; they need the owner's approval under `image-guidelines.md` rule 1 (OD-22). **Timeframes:** Snake and the Task Tracker reconstruction are December 2026; Pomodoro is shown as 2026, inferred from dates in its source and README, **pending owner confirmation** (OD-27).

### D-064 — Owner acceptance of the v0.4A integration and final refinements

**Approved by the owner (2026-12-06 23:38 UTC, "Final Owner Acceptance Refinements").** The owner previewed PR #7 independently and is satisfied with the application integration, the application designs, and the overall portfolio appearance. The owner authorized five targeted refinements on the same branch and pull request (D-065 to D-069). Recorded owner approvals:
- "I accept the existing Sunset heat haze approximation and the darker Sunset text colors proposed in D-056." D-055 and D-056 are approved.
- "Pomodoro was developed in 2026." This resolves OD-27; the card already shows 2026.
- "December 2026 is appropriate for the Task Tracker reconstruction, provided its original coursework origins remain accurately documented." The card and overview page now also state that the Task Tracker began as a coursework assignment (Assignment 6, as recorded in the source bundle).
- "Application screenshots must still receive my explicit approval before public deployment." OD-22 stays open.

Restrictions repeated by the owner: no AI Flashcard work; no new applications, dependencies, hosting services or unrelated functionality; no weaker security policy; no redesign of other parts of the site; no push to `main` and no merge of PR #7.

### D-065 — Slower, smoother search result motion (RC-13)

**Required by the owner:** noticeably longer and smoother motion of about 500–650 ms; results still immediate; no flicker, build-up or stale results. **Values and technique by Claude, for owner review.** `js/modules/results-motion.js` animates the inner article with FLIP and the Web Animations API, using transform and opacity only:
- *Entering cards* fade and rise over 560 ms, with a 55 ms stagger of at most four steps.
- *Staying cards* glide to their new position over 600 ms.
- *Leaving cards* are hidden at once, so the result and the accessibility tree change immediately. An `aria-hidden`, `inert` copy without ids fades out in place over 500 ms and is then removed.
- *Easing:* `cubic-bezier(0.22, 1, 0.36, 1)`, and `cubic-bezier(0.4, 0, 0.6, 1)` for leaving copies.

Rapid typing works like this:
- Each change first reads what is drawn on screen, including positions and opacities of animations still running.
- It then cancels every running animation and removes every copy.
- It starts the new animations from that on-screen state, so only the newest result is animated towards.
- A card that comes back while its copy is still visible continues from the copy instead of fading in again.

Nothing animates under reduced motion or without the Web Animations API.

*Alternative rejected:* delaying the result update until an exit animation finished. The owner ruled out artificial delays, and the status and accessibility tree would lag behind the input.

### D-066 — Unified search results grid (RC-13)

**Required by the owner; technique by Claude, for owner review.**
- While the query is not blank or any tag or year is selected, `project-filter.js` adds `.is-unified` to a new `[data-project-collections]` wrapper.
- CSS makes the wrapper the one results grid, with one, two or three columns as before. The groups and their lists get `display: contents`, so every matching card is a direct grid item and case studies and applications share rows.
- The group headings and the separation between groups disappear.
- Each card carries a small project-type label ("Case study" or "Interactive application"), shown only in the unified grid. The result count is unchanged.
- Clearing the query, tags and year removes the class and restores both titled collections.

*Why CSS instead of moving cards in the DOM:* no node moves. Keyboard focus, reading order, the scroll reveals and the no-JavaScript page are untouched, and the existing hide logic keeps working.

*Trade-off:* assistive technology still meets the cards as two lists inside the two labelled regions, whose names come from the hidden headings. The type label on each card gives the same information visually. Current Chromium handles `display: contents` on lists and sections correctly. Older WebKit versions removed such elements from the accessibility tree; this was not tested here (limitation).

### D-067 — Skill cards enlarge on hover

*Superseded in part by D-071: the hover now scales to 1.25 with intentional overlap; the 1.06 value below is kept as history.*

**Required by the owner; values by Claude, for owner review.** On devices with a fine hovering pointer, a hovered skill card:
- grows to 1.06 with the individual `scale` property, which composes with the scroll reveal's `transform`;
- is drawn above its neighbours (`z-index` 2, lowered only after it has shrunk back);
- gains the theme's lift shadow and an extra glow in the active theme's accent;
- shrinks back on pointer leave.

Timing is 440 ms with an even ease-out (`cubic-bezier(0.33, 1, 0.68, 1)`) in both directions.

Scaling does not change layout. Verified: no card moves, the growth of about 3 % per side stays inside the grid gap, and there is no horizontal overflow. Under reduced motion only the border and glow change.

This effect replaces the earlier 4 px lift of skill cards; project, experience and milestone cards are unchanged. There is no new focusable or clickable behaviour, and the skill text is unchanged.

### D-068 — Fuller Sunset tree

**Required by the owner; artwork by Claude, for owner review.**
- *Canopy:* six more foliage groups (`tree-crown-16` to `tree-crown-21`) fill the larger gaps of the canopy:
  - the left side, between the top crown and the left cluster;
  - inside the crown, between the two upper limbs;
  - below the long limb;
  - above the right-hand clusters;
  - low, between the trunk and the lower branch;
  - below the top crown.

  Short twigs join each group to the nearest existing branch, so the branch structure stays visible.
- *Base:* a larger low bush (`tree-bush-base.svg`) sits at the base of the trunk, and two more grass groups (`tree-grass-4`, `tree-grass-5`) surround it.
- *Generation:* a seeded script (`tree_more.py`, kept with the previews) draws in the tree's coordinate system with the same three fills and leaf shapes.
- *Motion:* each new foliage and grass group sways with the existing keyframes on its own duration and phase; the bush is still. Three of the new groups are added as origins of the drifting leaves.

Nothing else changed: the colour palette, sun, heat haze, clouds, birds, continuous background and every Twilight visual are untouched. The existing optimizations stay: the tree shows only in Sunset at 100em and wider, its lazy images are not downloaded otherwise, and it pauses off screen and in hidden tabs. Frame timing did not change measurably (`architecture.md` 24.5).

### D-069 — Dual-logo identity: GG24 Grid and Split G24

*Superseded in part by D-071: the GG24 Grid became the two-colour GG24 Checkerboard, it now appears in every portfolio header, Split G24 is used only in secondary placements (the footer), and the Sunset Split G24 colours changed. The text below is kept as history.*

**Designs selected by the owner:** two related marks in heavy, slightly geometric sans-serif lettering. GG24 Grid is for the favicon and the Home header; Split G24 is for every other existing logo placement, including the footer "wherever applicable". **Drawing and implementation by Claude, for owner review.**

*Lettering:* original geometric glyphs drawn as stroked SVG paths, with no font file or text element, so the shapes are identical on every system.
- G is an elliptical arc with a horizontal bar.
- 2 is a bowl with a straight diagonal and a base.
- 4 has a diagonal, a crossbar and a stem.
- Ends are butt and corners mitred (bevelled where acute).
- One script (`brand.py`, kept with the previews) generates every variant, so all share one geometry.

*GG24 Grid:*
- 120 × 120 view box with a 104 × 104 frame (radius 16) and thin dividers through the centre.
- Characters are 40 units tall (about a 54-unit font size) with a stroke of 8.6.
- G's are in the accent and numerals in the text colour.
- There are at least about 3 units between every character and the dividers or frame.

*Split G24:*
- 134 × 80 frame (radius 15).
- A filled section of 40 % of the width holds the G in the on-accent colour.
- "24" is in the accent on the page background.
- All characters are 48 units tall.

*Theme variants:* the inline marks in the headers and footer use CSS classes bound to theme tokens (`--color-accent-fill`, `--color-text`, `--color-on-accent`, `--color-border-strong`). Twilight, Sunset and System therefore share exactly the same geometry and switch with the theme crossfade. Standalone files: `assets/icons/gg24-grid-{twilight,sunset}.svg` and `split-g24-{twilight,sunset}.svg`.

*Favicon:*
- `favicon.svg` (Twilight, the default) and `favicon-sunset.svg` show the GG24 Grid at an optical size for 16 and 32 px. They have a filled background for light and dark tab strips, the frame at the icon edge, heavier strokes, and characters 44 units tall.
- `theme-toggle.js` swaps the SVG link between the two names to follow the active theme. Under System it follows the operating-system setting live.
- Without JavaScript, or where a browser ignores favicon changes, the Twilight icon remains.
- `favicon-32.png` is a raster fallback for browsers without SVG favicons.
- There is no simplified 24-only favicon.

*Placement:*
- GG24 Grid (40 px) sits next to the name in the Home header.
- Split G24 (36 px tall) sits next to the name in the header of every other portfolio page.
- A small Split G24 (about 21 px tall) sits before the footer text on every page. The footer had no mark before; it was added because the owner named the footer.
- The marks are decorative (`aria-hidden`). The brand link keeps its text "Gray Gonzalez, home" and its href, and the nav layout is unchanged.
- The three applications keep their own branding and favicons.

*Contrast, computed from the tokens:*
- Twilight: accent on background 9.1:1, numerals 15.6:1, on-accent G 9.1:1.
- Sunset: accent on background 3.9:1 (4.4:1 on surfaces), numerals 9.8:1, on-accent G 4.9:1.

Logos are exempt from WCAG contrast minimums, and every part is above 3:1.

*Alternatives considered:*
- Text set in a system font inside the SVG: rejected, because shapes would differ per operating system and no web font may be loaded.
- Filled outline glyphs: a possible later refinement. Strokes give exact, editable geometry at a much smaller file size.
- A simplified 24-only favicon: ruled out by the owner.
- GG24 everywhere: the owner chose the compact Split G24 for secondary placements.

The previous three-node triangle mark is retired.


### D-070 — AI Flashcard application deferred; Iteration 4B cancelled; final release scope

**Approved by the owner (2026-12-07 00:30 UTC):** "I have decided to defer the AI Flashcard application until after the academic project submission due to its additional hosting, backend, API security and deployment complexity. Cancel the planned Iteration 4B for the current release. The final portfolio will contain six projects: three technical case studies and three interactive static applications."
- **Rationale (owner):** scope management, deadline prioritization, reduced deployment complexity, and reduced security exposure.
- **Consequences:**
  - The final release contains six projects: Linux Firewall & Port Forwarding, AWS VPC & Secure Cloud Networking, and AI-Assisted Professional Portfolio (case studies), plus Pomodoro Timer, Task Tracker, and Snake (static applications).
  - The portfolio remains entirely static and deployable through GitHub Pages. No backend, AI API, API key, external hosting, or server-side code is planned for this release.
  - The Flashcard application is **not** an incomplete release requirement. It is recorded as a potential future enhancement after the submission, and would need its own authorization, hosting and security design (API-key protection, backend, deployment).
  - Its history is kept: the Phase 3 showcase design (`architecture.md` section 18), D-026's priority 3, D-058 and OD-21 stay as written, with notes pointing here.
- **Next steps (owner):** finish the five authorized refinements on PR #7 with no additional features. After owner acceptance and merge, go directly to formal testing (Phase 6), security verification, deployment (Phase 7), and final documentation (Phase 8). No v0.4B iteration.

### D-071 — Final targeted corrections: GG24 Checkerboard, consistent header branding, Sunset Split G24 colours, larger skill hover

**Approved by the owner (2026-12-07 00:57 UTC, "Final Targeted Corrections"):** the owner reviewed the implementation and was satisfied with everything except the branding and the skill cards, and gave exact colours and behaviour. This decision supersedes parts of D-067 and D-069 as listed below. The owner attached reference images of the intended branding and hover.

- **GG24 Checkerboard (replaces the GG24 Grid colour treatment of D-069):**
  - The lettering, the four equal quadrants, the rounded corners and the 120 × 120 geometry are kept.
  - The dividers are replaced by filled quadrants. Upper-left and lower-right have a light background with dark lettering; upper-right and lower-left have a dark background with light lettering.
  - Colours are the owner's exact values. Twilight: cyan `#49C8BD` and dark navy `#10212D`. Sunset: peach `#F1BA91` and terracotta `#974E34`. There is no white lettering.
  - A continuous dark frame of 3 units (navy or terracotta) unifies the quadrants in both themes.
  - *Claude's adjustments:* the characters are 39 units tall and centred in the part of each quadrant the frame leaves visible, to keep clear separation from the frame and the quadrant edges.
  - Files: `assets/icons/gg24-checkerboard-{twilight,sunset}.svg`. They replace `gg24-grid-*.svg`, which were added earlier in this PR and never merged.
- **Consistent header branding:**
  - The GG24 Checkerboard now sits next to the name in the main navigation header on every portfolio page: Home, Projects, the case study and application overview pages, Skills, Experience and About & Contact.
  - Split G24 is used only for secondary placements, which today means the footer.
  - The favicon remains the GG24 Checkerboard. The favicons are redrawn in the new colours at the same optical size, and theme switching (including System) is unchanged. `favicon-32.png` is re-rendered from the Twilight SVG.
  - The applications' own branding is unchanged.
- **Sunset Split G24:**
  - The left section is terracotta with a peach G; the right section is peach with a terracotta "24"; the frame is terracotta.
  - The shape, lettering and proportions are unchanged, and the Twilight Split G24 is unchanged.
  - The logo colours are separate branding tokens (`--logo-*` in `css/styles.css`, set for Twilight, Sunset and System). The website theme palette is unchanged.
- **Skill card hover (supersedes the 1.06 scale of D-067):**
  - On devices with a precise hovering pointer, a hovered card grows to **1.25** over 440 ms (the same even ease-out) and intentionally covers parts of its neighbours. The growth uses the `scale` property, so the layout and the neighbours do not move.
  - *Stacking:* every card has `z-index: 1`. A hovered card jumps to 4. On leaving, the z-index counts down to 1 over the same 440 ms, so the shrinking card stays above its untouched neighbours but below a newly hovered card, which avoids flicker between them.
  - *No clipping or overflow:* cards in the outer grid columns grow inwards (`transform-origin` on their outer edge) and the middle column grows from its centre. No ancestor clips vertically, and no card extends past the content edge.
  - *Claude's adjustment:* in the single-column layout (below 40em) a card already spans the content width, so it grows only to 1.04. The owner allowed minor adjustments to avoid clipping.
  - Reduced motion: no scaling; only the border and glow change.
- **Unchanged, as the owner required:** search motion and unified results, the Sunset tree and its vegetation, atmospheric backgrounds and animations, layouts and content, project functionality, the three applications, security policies, and the six-project scope. The AI Flashcard application remains deferred (D-070).

### D-072 — Home Featured Projects carousel (final authorized feature)

**Required by the owner (2026-12-07 01:23 UTC, "Final Homepage Project Carousel").** The owner approved the D-071 branding and skill-card refinements and requested one final feature, after which development is frozen for Phase 6. The static Featured Projects grid on Home becomes an automatically advancing horizontal carousel of all six projects (the three case studies and the three applications, mixed). Required behaviour:
- three cards at once at desktop widths; each automatic or manual step moves exactly one card with a continuous slide; seamless looping;
- timing and lifecycle of the Experience highlights (D-049, FR-19): one step every 5.5 s, paused while hovered, while keyboard focus is inside, while the tab is hidden; a manual step restarts the interval;
- small previous and next chevron buttons outside the cards at the far left and right;
- reduced-motion support, accessible labels, keyboard operation, responsive layouts, touch navigation;
- no clipping, horizontal page overflow, duplicate focusable elements or layout shift;
- the heading and View all projects link kept; the Projects page, its search, the Experience carousel, branding, atmosphere, skill hover, applications and other sections unchanged; the AI Flashcard application stays deferred (D-070).

**Implementation by Claude, for owner review** (`js/modules/project-carousel.js`, `css/styles.css`, `css/motion.css`, `index.html`; architecture.md section 24.8):
- *No clones:* the six cards exist once in the DOM, in the order listed by the owner. The loop changes each card's CSS `order`; the row slides by one card (transform only), and at the end of the slide the card that left takes the last position while the offset returns to zero in the same frame. Clones would have duplicated every link for keyboard and screen reader users.
- *Keyboard:* the tab and reading order stay Linux Firewall → Snake, then the Next button. When focus reaches a card outside the visible window, that card is shown at once (the Experience highlights do the same), so focus is never on something invisible. A Next or Previous button focused by a mouse click does not pause rotation; keyboard focus does.
- *Announcements:* automatic steps are silent; a button press or swipe announces the visible project titles through a polite status message.
- *Responsive:* three cards from 64em, two from 48em, one on phones; touch swipes move one card (horizontal movement of at least 40 px), and vertical scrolling stays with the browser.
- *Also pauses when the carousel is off screen*, like the Experience highlights.
- *Reduced motion:* no automatic advance; the buttons and swipes change cards without sliding.
- *Without JavaScript:* all six cards appear as the ordinary project grid (two rows of three) and the buttons stay hidden.
- *Card content:* each Home card reuses the Projects page card design and content (motif, title, summary, technologies, links); application cards keep their Launch and Project overview links. Each card shows the existing project-type label (Case study, Interactive application), the label used when the two collections are mixed in search results (D-066), because the carousel mixes them too. Timeframes, categories and quick details stay on the Projects page, as on the previous Home cards.
- *Duration:* the slide uses the incoming Experience highlight's 620 ms and easing.

### D-073 — Production responsive correction of the Home hero (laptop and standard desktop)

*Superseded in part by D-074: the owner tested the merged result and did not approve it. The stacked card arrangement and the 75em tree rules described below were replaced; the replacement of the 100em tree threshold and the verification approach carry forward.*

**Required by the owner (2026-12-07 02:01 UTC), after public deployment:** at 100 % browser zoom on the owner's laptop the hero content was too large for the screen. The profile card covered the Sunset sun and the Twilight constellation, and the Sunset tree was not shown at all (it appeared only from 100em). At 50 % zoom the intended composition was visible. The owner asked for:
- the intended composition to be recognizable at 100 % zoom on standard laptop and desktop displays;
- smaller hero typography, spacing and content width where appropriate;
- space reserved for the tree and for the sun or constellation;
- the 100em tree threshold replaced by responsive sizing and placement;
- readable content and mobile layouts, artwork, animations, colours and functionality, and the wide-screen composition all preserved;
- no forced browser zoom, no CSS `zoom` and no global scaling;
- verification at 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080;
- strictly a layout correction on a new branch, `fix/responsive-hero-layout`, and a new pull request.

**Cause (Claude's analysis):** from 64em the 75rem content container fills almost the whole width of a laptop screen. The profile card's column therefore occupied the same place as the artwork, whose sun sits at its horizontal centre. The tree was only allowed in the gutter beside the container, which is wider than about 13rem only from 100em (1600 px).

**Implementation by Claude, for owner review** (`css/visuals.css` only; architecture.md section 24.9):
- *Scope:* between 64em and 100em (about 1024–1599 px) the hero keeps the same order: tree, introduction, profile card, then sun or constellation.
- *Spacing and type:* hero padding 2rem top and bottom (was 6rem and 8rem). The heading is `clamp(2.75rem, 1rem + 3.4vw, 4.5rem)`, about 60–65 px on these screens (was 80 px).
- *Right column:* a fixed 25rem column. Its upper part is reserved for the sun or constellation; the profile card starts below the sun's upper three quarters and below the lit constellation nodes. It overlaps only the part of the artwork where the sun already fades into the ridgelines and the outer constellation nodes sit. The card's details use the small text size (14 px).
- *Artwork:* a 34rem box centred on that column, so the sun's centre is the column's centre.
- *Tree:* from 75em (1200 px) the tree is 15–19rem wide (`clamp(15rem, 19vw, 19rem)`), at the bottom left, and the copy starts after it. The strip it needs is reserved partly in the gutter beside the container. Between 64em and 75em there is no room beside the copy, so the tree is not shown.
- *Wide screens:* from 100em the earlier rules apply unchanged. Below 64em (tablets and phones) nothing changed.
- *Twilight:* the copy's start is the same as in Sunset, where the meteor showers run on the left, so switching themes never moves the text.

### D-074 — Responsive portfolio scaling on laptops and standard desktops (second pass)

**Required by the owner (2026-12-07 02:20 UTC; branch and pull request named at 02:27 UTC).** The owner tested PR #8 independently at normal zoom and did not approve it. The site still looked substantially oversized, the Sunset tree was missing, and the composition did not resemble the intended design. Moving the card down and slightly shrinking the heading did not address the fundamental problem. The owner supplied two screenshots of the live site at 60 % browser zoom (described in the request as 50 %) as the visual reference for proportions, surrounding atmosphere, spacing and artwork visibility, at normal zoom.

The owner required:
- a significantly narrower maximum content width, with real space on both sides;
- a more compact, centred navigation bar;
- smaller headings, body text, cards, padding and vertical spacing, while staying readable;
- a substantially shorter hero with a smaller profile card;
- the tree restored on ordinary laptops, including below 1200 px where feasible, through responsive sizing and placement rather than only a breakpoint;
- the sun and constellation substantially visible;
- Featured Projects starting much earlier;
- consistent sizing on the other portfolio pages, with the applications left untouched;
- no CSS `zoom`, forced browser scaling, global transforms or JavaScript zoom;
- verification with full-viewport screenshots at 1024 × 768, 1152 × 768, 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080, compared with the reference;
- a new branch, `fix/responsive-portfolio-scaling`, from the latest `main` and PR #9, building on PR #8 without reverting it, and no merge.

**Claude's analysis:** the reference is the wide-screen composition, which the site shows from 1600 px, scaled down. In the reference:
- the 1200 px content occupies about 57 % of the window;
- the tree fills the left space;
- the card sits beside the sun and covers only its inner edge.

At 100 % on a laptop, every rem-based size was the same as on a 1920 px monitor, so content filled the screen. PR #8 kept those proportions and only rearranged the hero, which is why it did not help.

**Implementation by Claude, for owner review** (CSS only; nothing changes below 64em or from 120em):

| Area | Change between 64em and 120em (about 1024–1919 px) |
| --- | --- |
| Type scale | Root font size 93.75 % (15 px by default; a percentage, so a visitor's own font setting still applies). Every rem-based size follows: text, cards, padding, gaps. Hero heading `clamp(2.5rem, 1rem + 3vw, 3.75rem)` (about 46–56 px, was 80 px); page titles `clamp(2.25rem, 1rem + 2.4vw, 3rem)`; section titles slightly smaller; the two largest spacing steps reduced to 4.5rem and 5.5rem |
| Content width | `clamp(52rem, 100vw − 2 × clamp(9rem, 17vw, 16rem), 75rem)`: 780 px at 1024–1152 px, 845 px at 1280, 902 px at 1366 and 960 px at 1440, leaving about 12–17 % of the width free on each side |
| Header | One line, centred: its container may be up to 60rem wide; tighter gaps, link and switcher padding; the name in the base text size; targets at least 2.5rem high |
| Hero | Padding 3rem top and bottom (was 6rem and 8rem); copy and card columns 1.5fr and at least 16rem with a 2rem gap; a compact card (narrower terms, small detail text, less padding). The card stays beside the sun, as in the reference, instead of being pushed below it (PR #8) |
| Artwork | Sized and placed from the side space: the sun's centre is 70 % of the side space in from the right edge and its radius about 69 % of it, so the card covers only the sun's inner edge (18–28 %). In Twilight the box sits slightly further right (theme token `--hero-art-shift`, 0.12 of the side space) so two of the four lit constellation nodes stay clear, as in the reference |
| Tree | Shown from 64em instead of 75em (PR #8) or 100em (before), sized from the left space with the existing wide-screen rule (at most 36rem): about 133 px wide at 1024, 197 px at 1152, 229 px at 1280 and 251 px at 1440. It never overlaps the text |
| Featured projects | Start closer below the shorter hero, at about 590–612 px instead of below the first screen. The carousel shows two cards up to 85em and three from 85em, because three would be too narrow in the 845 px content at 1280 px |
| Other pages | Follow the same tokens (container, type scale, header, spacing); their layouts are unchanged |

What is kept from PR #8: the replacement of the 100em tree threshold, the documentation, and the verification approach. What changes: its 64em–100em stacked hero arrangement and its 75em tree rules, which the owner rejected. They are replaced in place, not reverted with Git.

## 3. Outstanding decisions

None of the open items is approved. Each needs an owner decision at the indicated phase. Resolved items are kept for traceability.

| ID | Decision needed | Phase |
| --- | --- | --- |
| OD-01 | ~~Site name, visual identity, and aesthetic~~ — **Resolved:** visual identity (D-026); site name "Gray Gonzalez \| Cybersecurity Portfolio" supplied in `portfolio-content.md` (D-033) | — |
| OD-02 | Authentic content. **Resolved for v0.2** (D-033): all content supplied in `portfolio-content.md`. Still open: a public email address (FR-12.1), certifications (none supplied), an optional photograph | 5 / later |
| OD-03 | Whether a public-safe résumé PDF is available (controls the résumé link). **Not authorized in v0.2** (D-033): no résumé link is shown | Later |
| OD-04 | ~~Target browsers and devices; accessibility target and thresholds~~ — **Resolved** (D-024; `requirements.md` NFR-02, NFR-03) | — |
| OD-05 | ~~Whether to enable branch protection on `main`~~ — **Resolved:** deferred until after MVP (D-019) | — |
| OD-06 | ~~GitHub Pages publishing source~~ — **Resolved** (D-026): branch `main`, root, `.nojekyll`, no Actions. The live-site testing procedure is still to be defined in `testing.md` (Phase 6/7) | 7 |
| OD-07 | ~~Security measures given GitHub Pages header limits~~ — **Resolved** (D-026; `security.md`) | — |
| OD-08 | ~~Theme defaults and pre-paint application~~ — **Resolved** (D-026) | — |
| OD-09 | ~~Screenshot folder structure and naming~~ — **Resolved** (D-022) | — |
| OD-10 | ~~Where deployment and AI-workflow documentation lives~~ — **Resolved:** deployment instructions in `README.md`, AI workflow in `CLAUDE.md` (D-013) | — |
| OD-11 | ~~Whether Gemini or another AI tool will be used~~ — **Resolved:** optional, only when justified (D-021) | — |
| OD-12 | Whether the project instructions should become a short pointer to `CLAUDE.md` (Claude's Phase 0 recommendation) | 1 |
| OD-13 | ~~Repository license~~ — **Resolved:** none at this time (D-020) | — |
| OD-14 | ~~Whether commits and PRs keep Claude's attribution lines~~ — **Resolved:** kept (D-018) | — |
| OD-15 | ~~Approval of the Phase 2 draft criteria in `requirements.md`, including the recommended alternatives I-01 to I-11 (Lighthouse measurement method, Safari verification, mobile navigation without JavaScript, WCAG target wording, project category model, card presentation, inline-script rule, email exposure)~~ — **Resolved** (D-024) | — |
| OD-16 | ~~Update `CLAUDE.md` for Phase 2~~ — **Resolved:** authorized and updated in PR #2 (D-024) | — |
| OD-17 | ~~Publication boundary~~ — **Resolved** (D-026): all committed content is treated as public through the repository and potentially through GitHub Pages | — |
| OD-18 | ~~Trusted Types directives in the CSP~~ — **Resolved:** approved as defense in depth; enforcement to be verified per browser (D-026) | — |
| OD-19 | ~~Requirement clarifications RC-01 and RC-02~~ — **Resolved:** approved and applied; RC-03 approved conditionally (D-026) | — |
| OD-20 | Signature visual enhancement: skills-to-projects network approved as a *potential* signature enhancement; owner priority order recorded in D-026. Implementation needs a separate authorization after the MVP | After MVP |
| OD-21 | ~~Interactive showcase~~ — **Resolved for this release** (D-058, D-059, D-070): the three static applications are integrated under `apps/` inside the Projects section (v0.4A). The AI Flashcard application is deferred until after the academic submission as a potential future enhancement; Iteration 4B is cancelled | After submission |
| OD-22 | *v0.4A update (still open; D-064: the owner must approve the screenshots before public deployment):* four application screenshots captured from the running apps are proposed in `assets/images/projects/` and need owner approval (D-063). Project images: whether any owner-approved, public-safe project images are used. v0.3 uses original abstract SVG motifs on the cards and HTML/CSS diagrams in the case studies; photographs and screenshots follow `docs/image-guidelines.md` once supplied (D-041) | Later |
| OD-27 | ~~Pomodoro Timer year~~ — **Resolved** (D-064): the owner confirmed 2026 and accepted December 2026 for the Task Tracker reconstruction, with its coursework origin documented | — |
| OD-25 | ~~Whether the Pause background animation choice should persist~~ — **Resolved** (D-050): the control is removed; nothing is stored | — |
| OD-26 | ~~Sunset tree placement and optional birds or clouds~~ — **Resolved** (D-048, D-047): tree in the far-left hero; clouds, breeze, and birds added. Still for owner review: the 100em visibility threshold for the tree | v0.3 review |
| OD-24 | ~~v0.3 theme model~~ — **Resolved** (D-040): Twilight replaces Dark and is the default even with a light OS; Sunset replaces Light; System is an explicit stored choice. Original question: Twilight is to be the default for first-time visitors (D-038), while v0.2 makes System (the operating-system preference) the default (D-034). To decide with the v0.3 authorization: whether Twilight replaces Dark and Sunset replaces Light, what System means afterwards, and whether a first visit ignores the OS preference. Contrast (NFR-05) must be recalculated for both new palettes | v0.3 |
| OD-23 | ~~Project 3 role wording~~ — **Resolved** (D-037): "Project Owner & Lead Developer". Original question: the content file proposes "Project owner and software engineering student (role during the academic project)"; the site uses "Project owner and lead engineer (university final project)" to respect the instruction not to describe the owner as a current student (D-036 item 6). Owner to confirm or replace | v0.2 review |
