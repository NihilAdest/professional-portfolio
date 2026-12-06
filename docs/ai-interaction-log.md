# AI Interaction Log

| | |
| --- | --- |
| **Status** | Living document; entries added after each meaningful AI interaction |
| **Owner** | Gray (`NihilAdest`) — reviews and approves every entry |
| **Maintained by** | Claude (implementation agent), from the actual project conversation record |
| **Last updated** | 2026-12-06 |

This log records genuine AI interactions, their results, the owner's evaluation, and resulting decisions. It supports the assignment's requirement to show *how* AI was used, including useful results, mistakes, and owner corrections.

**Rules for this log**

- Entries describe only interactions that actually happened. Nothing is invented or staged.
- Summaries paraphrase the conversation. Short quotations are used only where the exact wording is in the record.
- Times are UTC, taken from the Claude project chat timestamps. ChatGPT interactions are recorded as reported by the owner; their exact times and model version are not in the Claude record.
- **Screenshot status is "Unverified" unless the owner has explicitly confirmed the capture.** Claude cannot capture the owner's screen.

## Participants

| Participant | Role | Model / version |
| --- | --- | --- |
| Gray (owner) | Project owner, lead engineer, final decision-maker; captures screenshots; approves and merges | — |
| ChatGPT | Primary engineering advisor: planning, requirements, architecture and UI planning, preparing prompts, reviewing results, rubric alignment | Not recorded — **owner to fill in** |
| Claude | Primary implementation agent: evaluation, implementation, files, tests, documentation. Runs as a Claude project (project chat) that starts cloud work threads against the GitHub repository | Claude Opus 5.5 (as stated by Claude in its Phase 0 reply) |

## Summary

| ID | Date (UTC) | Phase | Tools | Topic | Outcome | Screenshots |
| --- | --- | --- | --- | --- | --- | --- |
| AI-001 | 2026-12-05 (before 11:58) | 0 | Claude (project setup) | Initial context engineering | Instructions and context files configured | Unverified |
| AI-002 | 2026-12-05 11:58 | 0 | Claude | Initialization prompt and technical evaluation | Evaluation delivered; recommendations pending approval | Unverified |
| AI-003 | 2026-12-05 12:14 | 0 | Claude | Revised deadline and MVP scope reduction | Scope cuts and three iterations proposed; concerns raised | Unverified |
| AI-004 | 2026-12-05 12:14–12:21 | 0 | ChatGPT, Claude | JSON rendering inconsistency and correction | AI inconsistency identified, corrected by owner, acknowledged by Claude | Unverified |
| AI-005 | 2026-12-05 12:36 | 0 | Claude | Version control workflow and cloud limitations | Workflow acknowledged; seven limitations reported | Unverified |
| AI-006 | Reported 2026-12-06 02:26 | 0 | None recorded | Local environment verification; PowerShell npm issue | Workaround: `npm.cmd` | Not applicable unless captured |
| AI-007 | 2026-12-06 02:27 | 1 | Claude | Phase 1 planning and documentation initialization | Branch, docs, and pull request created | Unverified |

---

## AI-001 — Initial context engineering

- **Date:** 2026-12-05, before the initialization prompt (the Claude project was created 2026-12-04).
- **Phase:** 0 — Project Setup
- **Tools:** Claude project configuration. Whether ChatGPT helped draft these files is not recorded — **owner to confirm**.
- **Objective:** Give Claude persistent, authoritative context before any work.
- **What was done:** The owner configured:
  1. **Persistent project instructions** defining Claude's role and responsibilities, development rules (follow approved specs, do not advance phases, challenge questionable decisions, do not fabricate content or results), academic requirements, and context-management rules.
  2. **`assignment.md`** — the professor's original assignment, as the authoritative academic reference.
  3. **`project-context.md`** — a preliminary baseline describing purpose, authority, AI roles, preliminary scope and stack, roadmap, review loop, proposed repository layout, security expectations, evidence process, and open decisions. It explicitly labeled its proposals as unapproved.
- **Practice demonstrated:** Context engineering; separation of authoritative requirements from preliminary proposals.
- **Screenshots:** Unverified. Suggested captures: project instructions, uploaded context files.

## AI-002 — Initialization prompt and Claude's initial technical evaluation

- **Date:** 2026-12-05 11:58 (prompt), 11:59 (response)
- **Phase:** 0
- **Tool:** Claude (Opus 5.5), project chat
- **Prompt (owner):** A structured initialization prompt: project background, professional direction, AI roles, preliminary scope and stack, academic requirements, phased approach. It requested sections A–F (understanding, AI collaboration, technical evaluation, risk assessment, recommendations, information needed) and prohibited code, files, commands, and threads.
- **Result (Claude):**
  - Summarized purpose, audience, and academic requirements, noting that the rubric weights process heavily.
  - Described roles and noted that Claude's implementation work runs in separate cloud threads, which also need screenshots.
  - **Technical evaluation:** Agreed with static HTML/CSS/vanilla JS without a framework (React or Astro would add tooling without a requirement). Recommended **core content in static HTML with project data from JSON as progressive enhancement**, rather than rendering everything from JSON. Recommended defensive `localStorage` handling, OS theme default, and applying the theme before paint. Found GitHub Pages suitable, with limits: no HTTP security headers, no server-side processing (suggested email and LinkedIn links instead of a form), repository-subpath URLs. Found Playwright suitable as development-only tooling.
  - **Risks:** Missing prompt screenshots (rated most likely failure), scope creep, privacy leaks in résumé and screenshots, accessibility of custom controls, context drift, AI usage limits.
  - **Recommendations:** Necessary — static core content, safe DOM APIs and meta CSP, defensive theme code, local HTTP serving, `CLAUDE.md` as the single authoritative agent file, a decision log. Optional — axe-core, GitHub Actions CI, custom domain, static project detail pages.
  - **Information requested:** Deadline and time available; GitHub connection and repo name; where implementation runs; commit/PR authority.
- **Owner evaluation:** Reviewed with ChatGPT before the next approval (see AI-004).
- **Outcome:** Recommendations remained proposals. Several were later approved (static stack, contact links, branch and PR workflow, decision log); several were deferred (axe-core, CI, custom domain, project pages); some remain open (see `decisions.md` section 3).
- **Practice demonstrated:** Prompt engineering (structured, scoped prompt with explicit restrictions); critical evaluation requested of the AI.
- **Screenshots:** Unverified.

## AI-003 — Revised deadline and MVP scope reduction

- **Date:** 2026-12-05 12:14 (owner prompt, edited 12:16), 12:14 and 12:16 (Claude responses)
- **Phase:** 0
- **Tool:** Claude (Opus 5.5)
- **Prompt (owner):** Due date December 6, 2026 at midnight, with extended availability through December 8; MVP-first strategy; keep all SDLC phases but streamline; three iterations; do not trade testing, security, accessibility, documentation, or oversight for speed; identify scope reductions; confirm understanding and raise concerns only.
- **Result (Claude):**
  - **Scope reductions proposed:** single page with anchor navigation; inline `<details>` project details; category filter only (search deferred); résumé as a link; `mailto:` and profile links instead of a form; keep the theme toggle; consolidate documentation; defer search, CI, axe, custom domain, analytics, blog.
  - **Three iterations proposed:** Foundation; Functionality — which stated "project data in JSON with rendering and filtering"; Release.
  - **Concerns raised:** very tight schedule (use December 7–8 as buffer); owner content on the critical path; risk of batching documentation at the end; blocking setup (GitHub, repo, workflow); time-box Phases 1–4 to one draft-and-review cycle.
- **Outcome:** Most proposals were approved in AI-004. The Iteration 2 JSON wording contained an inconsistency, identified in AI-004.
- **Practice demonstrated:** Specification engineering (scope and constraints), planning under constraints.
- **Screenshots:** Unverified.

## AI-004 — JSON rendering inconsistency: identification, correction, acknowledgment

- **Date:** ChatGPT review between 2026-12-05 12:16 and 12:20 (exact time not recorded); owner correction 12:20:50; Claude acknowledgment 12:20:57.
- **Phase:** 0
- **Tools:** ChatGPT (review), Claude (Opus 5.5)
- **What happened:**
  1. **Claude's inconsistency:** In AI-002, Claude recommended progressive enhancement so essential content remains available without JavaScript. In AI-003, Claude's iteration plan proposed "project data in JSON with rendering and filtering," which contradicts that recommendation.
  2. **ChatGPT's identification:** The owner reviewed Claude's recommendations with ChatGPT, which identified the inconsistency (as reported by the owner).
  3. **Owner's corrective instruction ("Architectural Correction"):** Use static HTML project cards with category data attributes; JavaScript enhances them with filtering rather than generating essential content from JSON; defer JSON-based content management until there is a demonstrated need. The same message approved the revised scope, documentation consolidation, and deferred features.
  4. **Claude's acknowledgment:** Claude agreed the correction was right, called it "a genuine AI inconsistency" worth recording, and added two consequences: filter controls should be added by JavaScript or hidden until it runs, and the filter needs an "All" option and a screen-reader announcement. Claude also noted that project memory is off, so decisions must be written into `decisions.md` and `CLAUDE.md`.
- **Outcome:** Decision D-004. Claude's two follow-up details were later included in the owner's approved MVP list (D-005).
- **Significance:** A genuine example of an AI producing internally inconsistent recommendations, a second AI catching it, and the owner making the corrective decision.
- **Practice demonstrated:** Critical evaluation of AI output; AI orchestration (cross-model review); owner control.
- **Screenshots:** Unverified. Suggested captures: Claude's iteration plan, the ChatGPT review, the owner's correction, Claude's acknowledgment.

## AI-005 — Version control workflow and cloud environment limitations

- **Date:** 2026-12-05 12:36:31 (owner), 12:36:41 (Claude)
- **Phase:** 0
- **Tool:** Claude (Opus 5.5)
- **Prompt (owner):** Repository details (`NihilAdest/professional-portfolio`, public, `main`, Claude cloud work threads, VS Code for local inspection, GitHub Pages) and the approved workflow: what Claude may do, must do, and must not do, with the owner retaining approval, merge, architecture, and deployment authority. Asked Claude to identify limitations.
- **Result (Claude):** Acknowledged the workflow and reported nothing blocking it, with seven limitations:
  1. Repository access not verified until the first authorized task.
  2. Playwright in the cloud likely but unconfirmed (browser installation goes through a network proxy); fallback is running tests locally.
  3. Live-site testing waits until the owner enables GitHub Pages.
  4. "Never push to `main`" is instruction-enforced, not GitHub-enforced; branch protection suggested as optional.
  5. `assignment.md` and `project-context.md` were not yet in the repository; suggested committing them to `docs/`.
  6. Commits carry a Claude co-author line and PRs an attribution line; the owner may opt out.
  7. Screenshots must be captured by the owner.
- **Outcome:** Decision D-014. Item 5 was adopted in the Phase 1 authorization. Items 4 and 6 remain open (OD-05, OD-14).
- **Practice demonstrated:** Loop engineering (defined review loop), human approval gates.
- **Screenshots:** Unverified.

## AI-006 — Local environment verification and PowerShell npm issue

- **Date:** Reported by the owner on 2026-12-06 02:26 (Phase 1 authorization message). Exact time of the local work not recorded.
- **Phase:** 0
- **Tools:** None recorded. Whether an AI tool helped diagnose the issue is not recorded — **owner to confirm**.
- **What happened (as reported by the owner):** The owner cloned and verified the repository locally in VS Code. Verified versions: Git 2.56.0.windows.2, Node.js v24.21.0, npm 11.19.0. PowerShell blocked `npm.ps1` under its current execution policy. Running `npm.cmd` resolved the issue without changing the system's security policy.
- **Outcome:** Decision D-017. Phase 0 closed by the owner.
- **Screenshots:** Not applicable unless the owner captured them.

## AI-007 — Phase 1: planning and repository documentation initialization

- **Date:** 2026-12-06 02:26:59 (owner authorization); work began 02:27.
- **Phase:** 1 — Project Planning
- **Tool:** Claude (Opus 5.5). The project chat started one cloud work thread, which received the original `assignment.md` and `project-context.md` files, the owner's Phase 0 messages, and a summary of Claude's Phase 0 replies.
- **Prompt (owner):** Authorized one cloud work thread to create branch `docs/project-planning` from the latest `main`, verify repository access, and create or update only: `docs/assignment.md`, `docs/project-context.md`, `docs/planning.md`, `docs/decisions.md`, `CLAUDE.md`, `docs/ai-interaction-log.md`, and `README.md`. Restrictions: documentation only; no application code, dependencies, GitHub Pages configuration, requirements engineering, or system design; no push to `main`; no merge.
- **Result (Claude):**
  - **Repository access:** Clone, fetch, and branch creation succeeded; the GitHub API reported push permission on the public repository.
  - **Context transfer:** The exact original uploaded files were available. `docs/assignment.md` is a byte-for-byte copy. `docs/project-context.md` is the byte-for-byte original preceded by a status note that marks it as preliminary and points to the approved decisions.
  - **Branch name:** The cloud environment supplied its own default branch name for the thread; Claude used the owner-specified `docs/project-planning` instead.
  - Created the remaining documents and opened [pull request #1](https://github.com/NihilAdest/professional-portfolio/pull/1) to `main` for owner review.
  - **Conflicts identified and recorded, not silently resolved:** `project-context.md` proposed separate `user-stories.md`, `ui-design.md`, `ai-workflow.md`, and `deployment.md` files and placed `CLAUDE.md` in Phase 4; the commit workflow in its section 7 predates D-014. See `decisions.md` (D-013, D-015, OD-10).
- **Testing:** None. This task contains no application code.
- **Owner evaluation:** Pending pull request review.
- **Screenshots:** Unverified.

---

## Screenshot checklist (owner)

Mark each item only after the screenshot exists in `/screenshots`.

| Entry | Capture | Status |
| --- | --- | --- |
| AI-001 | Claude project instructions; uploaded context files | Unverified |
| AI-002 | Initialization prompt; Claude's evaluation (may need several captures) | Unverified |
| AI-003 | Updated constraints prompt; Claude's scope proposal; Claude's concerns | Unverified |
| AI-004 | ChatGPT review identifying the inconsistency; owner correction; Claude acknowledgment | Unverified |
| AI-005 | Workflow prompt; Claude's limitations reply | Unverified |
| AI-007 | Phase 1 authorization prompt; Claude's report; pull request | Unverified |
| ChatGPT sessions | All ChatGPT planning prompts and responses used so far | Unverified |
