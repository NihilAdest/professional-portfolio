> **Document status — read this first (added 2026-12-06, Phase 1)**
>
> Everything below the horizontal rule is the **original Phase 0 project context, preserved verbatim** as it was uploaded to the Claude project. It is a **preliminary baseline**: many of the features, technologies, file names, and milestones it describes were proposals that have since been **refined, superseded, or deferred** by owner-approved decisions.
>
> Where this file conflicts with later approved decisions, the later decisions win. Use these files as the current authority:
>
> - [`decisions.md`](decisions.md) — approved engineering decisions and outstanding decisions
> - [`planning.md`](planning.md) — approved MVP scope, deferred features, roadmap, and risks
> - [`../CLAUDE.md`](../CLAUDE.md) — repository-level instructions for AI coding agents
> - [`assignment.md`](assignment.md) — authoritative academic requirements
>
> Main changes since this baseline (details in `decisions.md`):
>
> - A submission deadline is now set (target December 6, 2026; contingency through December 8), and an MVP-first strategy with three implementation iterations was adopted (D-002).
> - Project content is **static HTML project cards** enhanced by JavaScript filtering. **JSON-based rendering of project data is deferred** (D-004).
> - Project search, separate project pages, CI, axe-core, custom domains, analytics, and blogging are **deferred** (D-005, D-012).
> - Documentation is consolidated (D-013): `user-stories.md` is merged into `requirements.md`, `ui-design.md` into `architecture.md`, the AI workflow into `CLAUDE.md`, and deployment instructions into `README.md`. Separate `user-stories.md`, `ui-design.md`, `ai-workflow.md`, and `deployment.md` files will not be created. This file is kept as a historical preliminary baseline.
> - The owner authorized Claude to commit to feature branches, push them, and open pull requests; the owner retains approval and merge authority (D-014). This replaces the "owner controls commits, pushes" step in section 7 below.
> - `CLAUDE.md` was intentionally created in Phase 1 rather than Phase 4 as originally proposed, and will be refined in Phase 4 (D-015).
> - Screenshot folders and naming are approved in D-022.

---

# Project Context — AI-Assisted Professional Portfolio

**Status:** Initial planning baseline; preliminary proposals pending approval  
**Current phase:** Phase 0 — Project Setup  
**Project owner:** Gray Gonzalez  
**Academic reference:** `assignment.md`

## 1. Purpose and background

The project owner is completing a university final project in AI-assisted software engineering. The intended application is a professional personal portfolio website focused on cybersecurity and technical experience. It must be a complete, functional web application that satisfies the academic assignment while providing a realistic foundation for a professional website that can be maintained after graduation.

The owner is a Computer Science student with a concentration in Cybersecurity at the University of North Carolina at Charlotte. Professional interests include security engineering, network security, systems administration, cloud infrastructure, endpoint security, security operations, and digital forensics.

Intended audiences include recruiters, technical hiring managers, prospective employers, professional connections, and the course instructor. The portfolio should communicate technical capabilities and experience clearly without becoming an unnecessarily complex application or a generic AI-generated template.

Personal content, project accomplishments, certifications, employment details, and contact information must be supplied or approved by the owner. Do not infer or fabricate them. Use clearly marked placeholders during development when necessary; replace or remove them before final release.

## 2. Decision status and authority

### Owner-established direction

- Build a professional personal portfolio website that also satisfies the university assignment.
- Use ChatGPT as the primary planning, explanation, and engineering advisor.
- Use Claude as the primary implementation agent, responsible for the heavy lifting.
- Use additional AI tools only when they offer a clear engineering benefit.
- Preserve the owner's authority over scope, architecture, implementation approval, and submission.
- Work sequentially through the project rather than initiating all phases at once.

### Academic constraints

The original instructions in `assignment.md` govern the academic requirements. In particular, the project must cover all six SDLC areas, use more than one AI model and tool, document all AI prompts and interactions with screenshots, and provide a public GitHub repository containing the application, assets, README, screenshots, and supporting documentation/context files.

### Preliminary proposals (not approved specifications)

The features, technologies, architecture, hosting choice, file organization, and milestones described below are starting proposals. They may be refined after technical evaluation and owner approval. Do not interpret their inclusion here as authorization to implement them.

If the assignment, approved specifications, project instructions, or task prompts conflict, report the conflict to the owner rather than silently selecting a resolution. Later owner-approved decisions supersede earlier preliminary proposals; update the relevant context documents to keep them consistent.

## 3. AI collaboration and responsibilities

| Participant | Primary responsibilities |
| --- | --- |
| Project owner | Defines goals, approves scope and decisions, supplies authentic portfolio content, reviews changes, validates results, captures evidence, and submits the project. |
| ChatGPT | Explains engineering concepts, leads planning and requirements development, proposes architecture and UI direction, prepares task specifications and prompts for Claude, reviews results, and checks alignment with the rubric. |
| Claude | Evaluates technical feasibility, implements authorized tasks, creates and edits files, generates and refactors code, troubleshoots issues, writes and runs tests when tools permit, and maintains accurate technical documentation. |
| Gemini or another AI tool (optional) | Independent architecture, UI/UX, security, accessibility, testing, or rubric review when useful. |

Claude should identify flawed or impractical recommendations from any source and propose alternatives with reasons and tradeoffs. It should not silently override approved decisions. ChatGPT's recommendations do not themselves constitute owner approval.

Record the actual AI tool and model used for each meaningful interaction. The current proposed combination is ChatGPT and Claude; additional tools are not required unless justified. Do not claim that an AI tool or model was used unless it actually was.

## 4. Preliminary application scope

### Proposed content sections

| Section | Intended content |
| --- | --- |
| Home | Professional introduction and clear navigation to relevant content. |
| About | Academic background and professional interests. |
| Education | University education and relevant academic information. |
| Experience | Owner-approved internship and professional experience. |
| Technical skills | Security, networking, cloud, systems, tools, and programming capabilities. |
| Projects | Technical project summaries, technologies, objectives, results, and approved supporting evidence. |
| Résumé | View and download a public-safe PDF résumé. |
| Contact | Approved professional contact information and external profile links. |

### Proposed functional behavior

- Responsive navigation across desktop and mobile layouts.
- Data-driven project presentation and category filtering.
- Project search, potentially combined with category filtering.
- Detailed project views, either expandable or on dedicated pages.
- Light/dark theme switching with persistent preferences using local storage.
- Résumé viewing and downloading.
- Keyboard-accessible interactive elements, visible focus states, and clear navigation.
- Appropriate empty states and recovery behavior for interactive features.

### Scope boundaries

A dedicated backend, database, authentication system, contact-form processing service, and administrative dashboard are not proposed for the initial version. Do not add them without an approved requirement and justification. A simple static-hosted architecture can still support meaningful client-side application functionality.

MVP features, optional enhancements, and exclusions will be formally defined in Phase 1 and translated into testable requirements in Phase 2. There is no approved feature priority or finalized visual style yet.

## 5. Preliminary technical direction

| Technology | Proposed use |
| --- | --- |
| HTML5 | Semantic page structure and accessible content. |
| CSS3 | Responsive layouts, typography, visual design, and themes. |
| JavaScript | Navigation, project rendering, filtering, search, and theme management. |
| JSON | Structured portfolio/project content where appropriate. |
| localStorage | Non-sensitive visitor theme preferences. |
| VS Code | Local development and code review. |
| Git | Incremental version control and change tracking. |
| GitHub | Public project repository and academic deliverable. |
| GitHub Pages | Preferred preliminary static hosting platform. |
| Playwright | Proposed browser automation and regression testing. |
| Markdown | Specifications, context, decision records, and documentation. |

The proposed architecture separates presentation (HTML/CSS), client-side application logic (JavaScript modules), structured content (JSON or an approved alternative), browser preferences, and static assets. A lightweight approach is preferred to reduce dependency, maintenance, and deployment complexity. Evaluate whether a framework, build system, or alternate architecture offers concrete benefits before recommending it.

GitHub Pages is preferred because the assignment already requires a public GitHub repository, it supports a client-side website, and it avoids dependence on university hosting after graduation. Confirm suitability during architecture and deployment planning. VS Code is an editor and development environment, not the production host.

Potential technical issues to evaluate include repository-relative URLs, local HTTP serving for fetched JSON and modules, safe DOM rendering, behavior when storage is unavailable, accessibility, responsive layouts, and automated testing of the production deployment.

## 6. Preliminary development roadmap

| Phase | Objective | Proposed outputs / exit criteria |
| --- | --- | --- |
| 0 — Project Setup | Establish shared context, tools, repository, workspace, evidence conventions, and AI workflow. | Context files and instructions configured; environment verified; initial repository and evidence process established. |
| 1 — Project Planning | Define purpose, scope, MVP, constraints, assumptions, risks, milestones, and completion criteria. | Owner-approved `planning.md`. |
| 2 — Requirements Engineering | Define functional and non-functional requirements, user personas, user stories, and measurable acceptance criteria. | Approved `requirements.md` and `user-stories.md`. |
| 3 — System and UI/UX Design | Evaluate architecture and technology choices; define components, data structures, navigation, wireframes, accessibility, and security. | Approved `architecture.md`, `security.md`, `ui-design.md`, and relevant design evidence. |
| 4 — AI Context and Specification Engineering | Establish repository-level agent rules, authoritative specifications, and task/feedback procedures. | `CLAUDE.md` or equivalent, `ai-workflow.md`, and approved implementation specifications. |
| 5 — Iterative Implementation | Build and refine the application in scoped, reviewable increments. | Working source code, incremental Git history, documented iterations, and feature-level verification. |
| 6 — Testing and Validation | Execute the approved testing strategy, resolve defects, and verify requirements. | `testing.md`, test files where applicable, actual results, and documented limitations. |
| 7 — Deployment | Publish the application and verify production behavior. | Public URL, deployment documentation, and live-site checks. |
| 8 — Documentation and Final Submission | Finalize README, supporting documents, evidence, and rubric compliance. | Complete public repository, working application, screenshots, and owner-approved reflection. |

Planning, testing, documentation, security, and AI context maintenance are continuous activities, not tasks to postpone until their dedicated phase. The phase order is a coordination mechanism; iterations may revisit earlier decisions with owner approval.

## 7. Implementation and review loop

For each authorized development task:

1. The owner and ChatGPT define the objective, scope, constraints, and acceptance criteria.
2. Claude receives a task-specific prompt and the relevant approved context files.
3. Claude inspects the applicable files and implements only the authorized changes.
4. Claude reports files changed, design decisions, actual verification performed, and remaining concerns.
5. The owner and ChatGPT evaluate the result against the specification; independent AI review may be used when justified.
6. Failed checks and review feedback become targeted corrective prompts.
7. The owner approves verified changes and controls commits, pushes, and advancement to the next milestone.
8. Record the prompt, result, decision, and screenshot references in the AI interaction log.

Proposed implementation increments: basic structure and navigation; visual styling; portfolio content; project filtering/search and detail views; theme functionality; mobile and accessibility refinements; security/refactoring; and tested release. These increments are provisional and depend on the approved MVP.

## 8. Proposed repository organization

The following is a proposed layout, not an instruction to create files now. Adjust after architecture approval.

```text
professional-portfolio/
  index.html
  README.md
  CLAUDE.md
  .gitignore
  package.json                 # If needed for testing/tooling
  css/
    styles.css
    responsive.css
  js/
    main.js
    projects.js
    theme.js
  data/
    projects.json
  assets/
    images/
    resume.pdf
  docs/
    assignment.md
    project-context.md
    planning.md
    requirements.md
    user-stories.md
    architecture.md
    security.md
    ui-design.md
    ai-workflow.md
    ai-interaction-log.md
    decisions.md
    testing.md
    deployment.md
  tests/
    portfolio.spec.js
  screenshots/
    00-setup/
    01-planning/
    02-requirements/
    03-design/
    04-context-engineering/
    05-implementation/
    06-testing/
    07-deployment/
    08-final-application/
```

Add `AGENTS.md` only if a shared cross-agent instruction file is useful; avoid conflicting or duplicated authoritative instructions. Keep the actual repository and uploaded Claude project context synchronized after approved changes. No repository, file structure, dependencies, or environment should be assumed to exist until verified.

## 9. Preliminary verification and security expectations

Testing should be traceable to approved functional and non-functional requirements. Candidate test areas include navigation, combined filtering/search, empty results, project details, theme persistence, résumé links, keyboard accessibility, responsive layout, external links, data loading failures, and production asset paths. Manual and automated tests should complement each other. Report pass/fail/not-run accurately; do not fabricate results or assume a feature works because code was generated.

Because the repository and eventual website are public:

- Do not publish credentials, secrets, private keys, tokens, personal addresses, confidential employer information, nonpublic infrastructure details, or sensitive forensic data.
- Use sanitized, owner-approved project screenshots and a public-safe résumé.
- Do not place secrets in JavaScript, JSON, or localStorage. Publicly served assets are readable by visitors.
- Prefer safe DOM APIs for content rendering; avoid interpreting untrusted data as HTML.
- Review dependencies and avoid unnecessary third-party services.
- Review screenshots and Git changes for sensitive information before publication. Do not delete or falsify legitimate evidence; use appropriately redacted copies when needed.
- Request owner approval for destructive operations, expanded permissions, significant architecture changes, public deployment, commits, and pushes.

The formal security requirements and testing strategy will be established in later phases.

## 10. Evidence and documentation process

Capture screenshots of **all AI prompts and interactions**, including planning and persistent instructions, not merely implementation milestones. Also capture the completed application and meaningful intermediate results. Preserve genuine examples of useful AI output, errors, rejected recommendations, corrections, test failures, and successful refinements. Do not manufacture mistakes or claim hypothetical incidents occurred.

Proposed naming convention: `<phase>-<sequence>-<tool>-<topic>.png`, with multiple captures or suffixes when a prompt does not fit into one screenshot.

Examples (illustrative filenames, not evidence already captured):

- `00-001-chatgpt-project-setup.png`
- `00-002-claude-project-instructions.png`
- `01-001-chatgpt-scope-planning.png`
- `05-001-claude-navigation-implementation.png`
- `05-002-chatgpt-navigation-review.png`

The interaction log should record an ID, date, SDLC phase, actual model/tool, objective, prompt/evidence references, result, owner evaluation, decision, and any follow-up or verification. The owner remains responsible for capturing and reviewing screenshots; Claude must not claim screenshots were saved unless verified.

The final README must contain the six sections required by `assignment.md`: Project Overview; Architecture Summary; AI Models and Tools Used; AI Engineering Analysis; Engineering Reflection; Supporting Documentation and Context Files. Reflections must be grounded in actual project events and reviewed by the owner.

## 11. Open decisions and dependencies

- Final project name, visual identity, and desired aesthetic.
- MVP feature set, feature priorities, and scope exclusions.
- Approved résumé, biography, technical projects, contact details, and public-safe assets.
- Final architecture, framework decision, data format, and hosting configuration.
- Development workspace, repository URL, Git access, Claude execution environment, and tool availability.
- Testing tools, target browsers/devices, acceptance thresholds, and deployment procedure.
- Submission deadline and available development time; neither is established in this context.

Resolve these at the appropriate phase rather than inventing values or blocking all planning on information that is not yet necessary.

## 12. Current authorization

Phase 0 is in progress. Claude's initial task is to read the persistent project instructions and supplied context, summarize its understanding, evaluate preliminary technical direction and risks, and identify recommendations and dependencies. The task-specific starter prompt governs the requested response.

No application code, repository changes, project file creation, terminal commands, dependency installations, hosting configuration, or delegated implementation threads are authorized by this context file. Wait for explicit owner authorization before advancing to implementation or another phase.
