# Professional Cybersecurity Portfolio

**Author and project owner:** Gray Gonzalez  
**Project:** AI-Assisted Software Engineering — University Final Project  
**Release status:** Published, December 2026

[Live portfolio](https://nihiladest.github.io/professional-portfolio/) · [Source repository](https://github.com/NihilAdest/professional-portfolio) · [Testing report](docs/testing.md) · [Development evidence](screenshots/)

## 1. Project Overview

The Professional Cybersecurity Portfolio is a multipage web application that presents my technical background, education, professional experience and projects to employers, recruiters, technical hiring managers and academic evaluators. It also serves as a practical demonstration of AI-assisted software engineering: the application was planned, specified, implemented, reviewed, tested and deployed through a structured development process in which I retained responsibility for engineering decisions.

The site provides:

- Home, Projects, Skills, Experience, and About & Contact pages, with dedicated project overview pages and consistent navigation.
- A featured-project carousel that automatically advances one project at a time, includes manual navigation, and mixes technical case studies with interactive applications.
- Project discovery through title-prefix search, multiple tag filters, year filtering and a unified results grid when filtering is active.
- Two independently designed appearance modes: Twilight, with a dark blue and cyan celestial atmosphere, and Sunset, with a warm landscape, animated vegetation and atmospheric effects. A System setting follows the visitor's appearance preference; explicit choices persist locally.
- Animated skill cards, scroll-linked transitions, rotating experience highlights, custom GG24 branding and a theme-aware favicon.
- Standalone browser applications that can be launched directly from the portfolio, each retaining its own interface and functionality.
- Professional contact links to email, GitHub and LinkedIn.

### Project collection

| Project | Purpose | Type |
| --- | --- | --- |
| [Linux Firewall & Port Forwarding](https://nihiladest.github.io/professional-portfolio/projects/linux-firewall/) | Demonstrate default-deny firewall configuration and controlled service access in a virtualized Linux environment. | Technical case study |
| [AWS VPC & Secure Cloud Networking](https://nihiladest.github.io/professional-portfolio/projects/aws-cloud-networking/) | Explain cloud network segmentation, routing and controlled administrative access. | Technical case study |
| [AI-Assisted Professional Portfolio](https://nihiladest.github.io/professional-portfolio/projects/ai-assisted-portfolio/) | Explain the development of this website and its engineering workflow. | Technical case study |
| [Pomodoro Timer](https://nihiladest.github.io/professional-portfolio/apps/pomodoro/) | Support focus and break sessions, task management, archiving and productivity tracking. | Existing coursework application, integrated and hardened |
| [Task Tracker](https://nihiladest.github.io/professional-portfolio/apps/task-tracker/) | Create, complete, restore, filter and delete locally persisted tasks. | Coursework application reconstructed from recovered specifications |
| [Snake](https://nihiladest.github.io/professional-portfolio/apps/snake/) | Provide a playable browser game with selectable difficulty, scoring, saved high scores and keyboard or touch controls. | New application developed during this project |

The final release contains these six projects. An AI-powered flashcard application was considered but deferred because its backend, credential management, hosting and abuse-prevention requirements would increase release risk under the academic deadline. It is a future enhancement rather than an unfinished requirement of this release.

## 2. Architecture Summary

The application uses a static, client-side architecture. HTML provides the document structure and essential content, CSS controls presentation and responsive layouts, and modular vanilla JavaScript provides interactive behavior. There is no application backend, database, framework, build pipeline dependency or external AI API required at runtime. GitHub Pages hosts the application over HTTPS.

```mermaid
flowchart TD
    O[Project owner] --> R[Human-reviewed pull requests]
    A[AI implementation and review] --> R
    R --> M[main branch]
    M --> G[GitHub Pages]
    G --> B[Visitor browser]
    B --> P[Portfolio pages]
    B --> S[Standalone applications]
    P --> L[Browser localStorage]
    S --> L
```

### Repository structure

```text
professional-portfolio/
├── index.html
├── about/                 About and contact page
├── experience/            Professional experience page
├── skills/                Technical skills page
├── projects/              Project listing and individual overviews
├── apps/                  Pomodoro, Task Tracker and Snake
├── assets/                Illustrations, icons and project images
├── css/                   Shared styling, visuals and motion
├── js/                    Theme initialization and interaction modules
├── tests/                 Snake unit tests and local preview server
├── docs/                  Requirements, design, security and evidence records
├── screenshots/           AI interaction and application evidence
├── CLAUDE.md               Coding-agent instructions
└── README.md               Project overview and engineering analysis
```

### Technical decisions

| Decision | Rationale |
| --- | --- |
| Static multipage architecture | Provides direct links to projects, simple deployment and a small runtime attack surface. |
| HTML, CSS and vanilla JavaScript | Keeps the site lightweight and avoids unnecessary runtime dependencies. |
| Progressive enhancement | Essential portfolio content remains available without JavaScript; richer interactions enhance the experience when supported. |
| Modular interactions | Separates theme management, filtering, motion, experience highlights and the project carousel so they can be maintained independently. |
| Independent application directories | Allows future projects to retain different designs or technologies without rebuilding the portfolio. |
| Browser localStorage | Provides client-side persistence without accounts or a database. Application-specific key namespaces prevent accidental collisions, not security isolation. |
| Responsive design tokens | Adjusts content width, type, spacing and artwork placement for different CSS viewport widths without manipulating browser zoom. |
| Security by design | Uses local resources, restrictive per-page meta Content Security Policies, safe text-rendering APIs and Trusted Types where supported. |
| Human-controlled Git workflow | AI changes are isolated in branches and reviewed by the owner before merging. |

The architecture evolved beyond the initial single-page proposal. The final responsive changes in [PR #9](https://github.com/NihilAdest/professional-portfolio/pull/9) address standard laptop layouts by narrowing the content area, adjusting typography and revealing the Sunset tree at smaller desktop widths. The standalone applications remain separate from the portfolio's visual system.

### Run locally

Prerequisites: Git and Node.js. No npm installation is required for the website or its included unit tests.

```bash
git clone https://github.com/NihilAdest/professional-portfolio.git
cd professional-portfolio
node tests/support/static-server.js
```

Open <http://127.0.0.1:8000/professional-portfolio/> in a browser. Stop the preview server with `Ctrl+C`. The server is intended for local development and listens on the loopback interface; production hosting does not execute this Node.js server.

Run the included Snake logic tests from the repository root:

```bash
node --test tests/apps/snake/engine.test.cjs
```

### Deployment and verification

The public release is hosted through GitHub Pages from the `main` branch and repository root, using `.nojekyll` for static publishing. The final responsive implementation was merged in PR #9 (`65de05e`), and the owner subsequently observed the corrected public homepage in both appearance modes. The release was confirmed visually on December 6, 2026, Eastern time.

The independent Snake unit-test run passed all 10 tests before the responsive-only changes. The most recent Claude-reported browser test suite for PR #9 recorded 621 passing regression checks and three outstanding Sunset animation failures, along with passing targeted layout, carousel, application and hover checks. These are not independent reruns of the cloud test suites. See [testing documentation](docs/testing.md) for test scope, observed results, reproducibility limits and unresolved issues.

## 3. AI Models and Tools Used

| AI model or tool | Role in the project |
| --- | --- |
| ChatGPT (GPT-6.2) | Engineering advisor, project planning, requirement clarification, prompt and context preparation, cross-model review, design alternatives, security and testing guidance, reconstruction of Task Tracker, creation of Snake, and final documentation assistance. |
| Claude (Opus 5.5), through Claude Code cloud work threads | Primary implementation agent: repository changes, architecture and specification files, CSS and JavaScript implementation, application integration, automated browser checks, pull requests and iterative corrections. |

Non-AI supporting tools included Git and GitHub for version control, Visual Studio Code for local review, Node.js for the development server and unit tests, Playwright/Chromium in Claude's verification environment, Firefox-based local browser review, and GitHub Pages for publication.

I acted as project owner and decision-maker. The two AI systems had complementary responsibilities rather than both independently changing the same code. ChatGPT helped translate my requests into scoped implementation tasks and evaluate outcomes; Claude performed repository implementation and returned results for my review. I retained control over the scope, visual choices, final acceptance and merges.

## 4. AI Engineering Analysis

### Prompt engineering

The most useful prompts included a clear goal, the repository and branch, existing constraints, requested changes, prohibited changes, test expectations and completion criteria. For example, the static application integration prompt separated the existing portfolio from the three application runtimes and required Claude to preserve each application's functionality and appearance. It also required review of unsafe DOM operations, storage namespaces and relative paths.

Vague aesthetic descriptions were less effective when they did not establish measurable acceptance criteria. During production testing, the first responsive correction moved the profile card and reduced the heading but did not achieve the overall proportions I wanted. The second prompt used actual reference screenshots, specified viewport dimensions, clarified that the whole portfolio scale needed adjustment, and prohibited forced browser zoom. This made the goal more concrete and reduced ambiguity.

### Context engineering

Persistent project instructions and shared context files helped maintain continuity across multiple implementation threads. The project maintained a planning document, requirements, architecture, security specification, decision log and AI interaction history. These files gave Claude the project's constraints and reduced reliance on conversational memory alone.

Context still required maintenance. The original single-page design became a multipage portfolio, the appearance modes evolved, and the release scope changed. Later owner decisions had to take precedence over earlier assumptions. Keeping historical records rather than silently replacing them made it possible to explain why the design changed.

### Specification engineering

Functional and non-functional requirements, personas, user stories and acceptance criteria were established before implementation. One concrete example occurred when the original Task Tracker code could not be located. The recovered requirements specified a 100-character task limit, while a later task document specified 200. The recovered agent instructions established the precedence of requirements, so the reconstructed application used 100 characters. This prevented an implementation detail from overriding the intended specification.

The same approach was used to define the search matching rules, application boundaries, theme persistence, responsive behavior, security restrictions and feature acceptance criteria.

### Loop engineering and human review

The implementation workflow consisted of specification, AI implementation, test reporting, independent review, feedback, correction and owner-controlled merge. The portfolio progressed through a structural foundation, professional content and search, visual redesign, static application integration, branding and carousel refinements, and production responsive corrections. Nine numbered pull requests were merged during the project before final documentation.

The responsive issue illustrates why passing automated checks is not sufficient by itself. PR #8 satisfied Claude's chosen measurements but did not satisfy my actual visual goal on my laptop. I rejected the result in practice even though the first patch had already been merged, clarified the requirement and authorized PR #9. After the second patch, the local and deployed layouts were compared. The public site initially appeared to show the previous composition, but later displayed the corrected layout. This reinforced the distinction between code correctness, owner acceptance and deployment verification.

### Model selection and orchestration

Using separate AI roles made it possible to combine planning and critical review with repository-oriented implementation. ChatGPT prepared the reconstructed Task Tracker and new Snake source and helped specify the integration; Claude integrated those applications alongside the existing Pomodoro application. This division reduced redundant implementation work and gave me a second perspective when assessing AI proposals.

Model outputs were not treated as authoritative merely because two systems agreed. I inspected the application myself, controlled the Git merges, and used observed failures to request corrections.

### Strengths, failures and tradeoffs

AI was particularly effective at turning structured requirements into working code, preparing repetitive documentation, producing alternative UI concepts, integrating application source files and creating automated checks. These capabilities allowed the project to expand beyond a basic portfolio into a more substantial interactive website.

The main difficulties were inconsistent interpretations of visual requirements, outdated or intermittent tests, the need to verify AI-generated claims, and time and usage constraints. An earlier search implementation needed refinement to match the intended title-based behavior. The responsive correction required two passes, and some Sunset animation expectations remained out of date. A Pomodoro timer check and an Experience keyboard check also showed intermittent behavior during development. The final testing report preserves these limitations instead of presenting a misleading all-pass result.

Security decisions involved tradeoffs as well. Reviewing the existing Pomodoro code led to replacing unsafe HTML-writing operations, while the flashcard application introduced credential and hosting concerns. Deferring that application allowed the final website to remain entirely static and removed an unnecessary API exposure from the release. GitHub Pages simplifies hosting but limits control over response headers; browser storage namespaces avoid accidental collisions but are not security boundaries.

The project intentionally prioritized a functional, reviewable release and complete academic evidence over perfect visual polish or unlimited feature expansion.

## 5. Engineering Reflection

Without AI, I would have started with a smaller static portfolio, written the HTML and CSS manually, and gradually added individual JavaScript features. I would still have needed to define the requirements, choose a project structure, review security implications, test the interface and deploy it. The difference would have been the amount of time available for advanced animations, multiple themes, independent applications and supporting documentation. I likely would have limited the initial release to the core pages and a smaller project showcase.

AI helped me turn broad ideas into more specific engineering tasks and iterate through implementation faster. Rather than spending the entire project writing every line of code myself, I could focus on what the application should accomplish, how its architecture should support future projects, which security constraints mattered and whether the finished behavior matched my expectations. The collaboration also made it easier to explore design alternatives before deciding on the final appearance.

At the same time, AI introduced work that I would not have encountered in exactly the same way during manual development. Generated changes needed review, vague requests could lead to the wrong implementation, and large amounts of generated documentation and code increased the amount of material to inspect. Automated results sometimes gave confidence in the wrong acceptance criteria. The first responsive correction demonstrated this clearly: a technically measurable improvement was not the same as solving the experience I was describing.

I learned that effective AI-assisted engineering is not simply asking a model to create a finished application. It requires specifying the problem, maintaining context, establishing boundaries, making deliberate tradeoffs and verifying the result. The AI can accelerate implementation, but the responsibility for deciding whether a requirement has actually been satisfied remains with the engineer. Version control and independent review were especially valuable because they made changes traceable and prevented the implementation agent from having final authority over the release.

The experience also changed how I think about scope management. An additional AI-enabled application sounded attractive, but adding a backend and managing API credentials would have introduced risks disproportionate to the time available. Deferring that feature was an engineering decision, not simply a reduction in ambition. A smaller reliable release was more appropriate than a larger incomplete one.

In future projects, I would establish representative browser and device acceptance tests earlier, preserve reproducible automated test scripts in the repository, and define visual acceptance using reference screenshots and actual viewport measurements before implementation. I would also allocate more time for security verification, accessibility testing and documentation review. AI will remain a useful engineering collaborator, but I would continue to treat its implementation and test reports as evidence to evaluate rather than conclusions to accept without verification.

## 6. Supporting Documentation and Context Files

| File | Purpose |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | Persistent implementation-agent instructions, constraints and Git workflow. |
| [Assignment](docs/assignment.md) | Original academic project requirements. |
| [Project context](docs/project-context.md) | Historical context supplied to the implementation agent. |
| [Planning](docs/planning.md) | Scope, constraints, risks and development roadmap. |
| [Requirements](docs/requirements.md) | Functional and non-functional requirements, personas, stories and acceptance criteria. |
| [Architecture](docs/architecture.md) | System structure, UI/UX design and technical decisions. |
| [Security](docs/security.md) | Threat model, security specification, privacy and residual risks. |
| [Decision log](docs/decisions.md) | Owner decisions and requirement evolution. |
| [Portfolio content](docs/portfolio-content.md) | Public content supplied to the implementation agent. |
| [Image guidelines](docs/image-guidelines.md) | Image usage, organization, licensing and accessibility guidance. |
| [Application documentation](docs/apps/README.md) | Application provenance and individual documentation. |
| [AI interaction log](docs/ai-interaction-log.md) | Historical AI work, iterations, mistakes and owner feedback. |
| [Final release and interaction addendum](docs/release-log.md) | Final independent checks, deployment, acceptance and documentation activity. |
| [Testing report](docs/testing.md) | Test strategy, actual reported and independently observed results, limitations and reproduction instructions. |
| [Screenshots](screenshots/) | AI prompts, development interactions, corrections, testing and completed application evidence; individual capture completeness must be confirmed by the owner. |

The supporting documents retain earlier design decisions and historical status statements. This README, the testing report, the release addendum and the latest approved decisions describe the final release. Screenshot coverage and final evidence upload are subject to the owner's review; the existence of a log entry alone does not prove a screenshot was captured.
