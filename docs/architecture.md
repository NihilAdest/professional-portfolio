# System Architecture and UI/UX Design — Professional Cybersecurity Portfolio

| | |
| --- | --- |
| **Status** | **Approved design** (owner merged PR #3 on 2026-12-06). Reviewed by the owner with ChatGPT (GPT-6.2); the design decisions in section 21.2 were approved and the review corrections applied (D-026). Implementation started in Phase 5, Iteration 1 (D-027); the card-border refinement in D-028 applies to section 13.1. **After reviewing the implemented v0.1, the owner replaced the single-page architecture with a multi-page static site (D-030, section 22), effective when PR #4 is merged.** Sections 2.3, 3.2, 10, 11, 12, and 15.4 are superseded where section 22 differs; they are kept unchanged below as the design history. **Final owner navigation refinements (D-031, D-032):** no Home link in the navigation, breadcrumbs and back links on every non-home page, and project keyword search planned for Iteration 2 (sections 22.4, 22.8, 22.9). PR #4 was merged by the owner, so section 22 is in effect. **Owner acceptance review of v0.2 (D-037):** the category buttons and broad substring search were replaced by title-focused token search, an Include tags option, and a year filter (section 22.11). **Iteration 2 (v0.2) implementation** is described in section 22.10 (theme with a System mode, D-034; derived category buttons, D-036; conceptual diagrams; renamed case study slugs). **v0.3 (D-040, D-041):** Twilight and Sunset themes, Twilight as the default, motion, and page-specific visual design are described in section 23, which supersedes sections 9.1, 9.2, 9.5, 14.1, and the theme part of 22.10 once the v0.3 pull request is merged. **v0.4A (D-057 to D-063):** three standalone static applications integrated under `apps/` with overview pages in `projects/`, section 24, which supersedes section 18.2 and the storage prefix in 18.3. **Home featured projects carousel (D-072):** section 24.8. **Production hero layout correction (D-073):** section 24.9, superseded in part by **responsive portfolio scaling (D-074):** section 24.10. **Final targeted corrections (D-071):** GG24 Checkerboard in every portfolio header and as favicon, Sunset Split G24 colours, and a 1.25 skill hover with overlap, section 24.7. **Release scope (D-070):** six projects, entirely static; the AI Flashcard application is deferred beyond the submission (sections 18 and 24.6). **Owner acceptance refinements (D-064 to D-069):** unified search results, slower result motion, skill card hover, fuller Sunset tree and the GG24 Grid and Split G24 logos, section 24.5. Approval of the design does not authorize implementation; enhancements in sections 17 and 18 remain prioritized extensions that need separate authorization. |
| **Owner** | Gray (`NihilAdest`) — sole approval authority |
| **Prepared by** | Claude (Opus 5.5), implementation agent, from the owner's Phase 3 task specification, approved decisions, `requirements.md`, and the owner's visual references (prepared with ChatGPT) |
| **Last updated** | 2026-12-06 |
| **Related** | [`requirements.md`](requirements.md) · [`security.md`](security.md) · [`decisions.md`](decisions.md) · [`planning.md`](planning.md) · [`../CLAUDE.md`](../CLAUDE.md) |

This document specifies **how** the MVP will be structured, presented, and deployed, and how it can grow. It covers system architecture, component design, UI/UX design (visual identity, layout, wireframes, interaction behavior), deployment architecture, extensibility, and traceability to `requirements.md`. Security and privacy design is in [`security.md`](security.md).

*Originally written before implementation:* "Nothing in this document has been implemented or tested." **Updated in Iteration 2:** the static site (Iteration 1) and the theme, filter, and search scripts (Iteration 2) now exist; section 22.10 records what was actually built and how it was checked. Formal verification is still Phase 6, so "will" statements below remain design intent until then. Contrast ratios in section 9.2 are calculated from the hexadecimal values with the WCAG 2.x relative-luminance formula; they are design calculations, not measurements of a rendered page.

---

## Contents

1. [Inputs, conventions, and visual references](#1-inputs-conventions-and-visual-references)
2. [Architecture overview](#2-architecture-overview)
3. [Application structure](#3-application-structure)
4. [Component responsibilities](#4-component-responsibilities)
5. [Application boundaries](#5-application-boundaries)
6. [Browser execution and loading order](#6-browser-execution-and-loading-order)
7. [Data and state flow](#7-data-and-state-flow)
8. [Progressive enhancement and failure behavior](#8-progressive-enhancement-and-failure-behavior)
9. [Visual identity and design tokens](#9-visual-identity-and-design-tokens)
10. [Page structure, landmarks, and headings](#10-page-structure-landmarks-and-headings)
11. [Wireframes](#11-wireframes)
12. [Navigation design](#12-navigation-design)
13. [Project card and category filter](#13-project-card-and-category-filter)
14. [Theme design](#14-theme-design)
15. [Other components](#15-other-components)
16. [Responsive behavior](#16-responsive-behavior)
17. [Extensibility and visual enhancements](#17-extensibility-and-visual-enhancements)
18. [Interactive application showcase (extension)](#18-interactive-application-showcase-extension)
19. [Deployment architecture](#19-deployment-architecture)
20. [Requirements traceability and verification](#20-requirements-traceability-and-verification)
21. [Requirement clarifications and owner decisions](#21-requirement-clarifications-and-owner-decisions)
22. [Multi-page architecture (D-030)](#22-multi-page-architecture-d-030)

---

## 1. Inputs, conventions, and visual references

### 1.1 Inputs

- Owner's Phase 3 authorization (2026-12-06), including the visual direction, palette, layout, project component, theme, deployment, security, extensibility, and showcase direction.
- Approved baseline: `requirements.md` (merged in PR #2), `decisions.md` (D-001 to D-024), `planning.md`, `CLAUDE.md`.
- Seven visual references the owner attached, developed in the owner's design discussion with ChatGPT: the proposed palette and design-element table; a desktop dark-mode wireframe; a conceptual showcase design; a preliminary client-side architecture diagram; an "optional visual inspiration" note; ChatGPT's showcase integration and folder proposal; and ChatGPT's foundation structure and enhancement priority table. They are not committed to the repository (screenshots are committed only after owner review, `CLAUDE.md` section 6).

### 1.2 Conventions

- Requirement IDs (`FR-`, `NFR-`, `CR-`, `US-`) and planned test IDs (`T-A-`, `T-M-`, `T-T-`, `T-R-`) refer to `requirements.md`.
- Security controls (`SC-`) are defined in `security.md`.
- **Placeholders:** wireframes use bracketed labels such as `[Owner name]` and `[Project title]`. Personal and professional content is pending owner approval (CR-01 to CR-08, OD-02) and is not invented here. The owner's name appears in the reference wireframe; it is still shown as a placeholder because CR-01 is not yet approved for publication.
- **Breakpoints** are given in `em` (with the pixel equivalent at the default 16 px font size) so layouts respond to text zoom.

### 1.3 How the visual references were used, and discrepancies

The references are treated as conceptual direction. The overall aesthetic is kept: dark navy and slate surfaces, teal accent, large confident name in the hero, eyebrow text, rounded cards, pill-shaped filter chips, and a compact centered contact block. Where a reference conflicts with a written requirement, the written requirement wins:

| # | Reference shows | Conflict or gap | Design resolution |
| --- | --- | --- | --- |
| V-1 | Navigation labels "About", "Skills", "Projects", "Contact" next to headings "About & Education", "Technical Skills", "Featured Projects", "Let's Connect" | NFR-12: navigation labels match the headings they point to | Each `h2` uses the navigation label (section 10.2). Descriptive phrases such as "Featured work" may appear as a short eyebrow line above the heading. |
| V-2 | Technical Skills as four category tiles with no skills inside | FR-03.2: every skill shown as text | Each category tile is a card with a heading and a text list of skills (section 15.3). |
| V-3 | Selected filter chip distinguished only by teal fill | FR-06.4: selected state not by color alone | Selected chip adds a check mark and `aria-pressed="true"`; fill color is a secondary cue (section 13.4). |
| V-4 | Theme toggle as an unlabeled circle | FR-08.1: accessible name or state identifies the mode | Native `<button>` with a visually hidden name and `aria-pressed` (section 14.4). |
| V-5 | Image area at the top of each project card | No approved project images; images add weight (NFR-06) and screenshot review (NFR-08) | No image area by default. A project may show an owner-approved, public-safe image with alt text; otherwise the card uses a thin category-colored top border (section 13.1). |
| V-6 | "Project details +" link-style text | FR-05: native `<details>` | Styled `<summary>`; the "+" becomes a CSS marker that rotates when open (no motion under reduced motion). |
| V-7 | Architecture diagram with a JavaScript "Navigation — mobile controls" component | FR-11.3, FR-14: links must work without JavaScript | Recommended MVP navigation needs no JavaScript (section 12). The alternative with a JavaScript toggle is documented for the owner's choice. |
| V-8 | The authorization mentions mobile and light-mode wireframes | Only the desktop dark-mode wireframe was among the attachments (one attachment is a note suggesting that missing wireframe screenshots be added) | Mobile and light-mode designs below were derived from the written specification and the desktop reference. **Owner clarification (D-026):** this is acceptable; the written mobile and light-mode specifications are authoritative, and wireframes are conceptual, not pixel-perfect requirements. |
| V-9 | Showcase "Launch application" links with an external-link icon | Opening new tabs needs `rel="noopener"` (FR-12.6) and warns users of context change | Showcase apps open in the same tab and each app links back (section 18). |

---

## 2. Architecture overview

The application is a **static, client-side, single-page website**. GitHub Pages serves files from the repository; the browser renders static HTML and CSS; small JavaScript modules enhance the page. There is no server-side code, database, authentication, external API, third-party script, or runtime package (D-009, NFR-09, NFR-13).

### 2.1 System context

```mermaid
flowchart LR
    visitor["Visitor<br/>(recruiter, hiring manager, evaluator)"]
    browser["Visitor's browser<br/>desktop or mobile"]
    pages["GitHub Pages<br/>static HTTPS hosting<br/>nihiladest.github.io/professional-portfolio/"]
    repo["GitHub repository<br/>NihilAdest/professional-portfolio<br/>branch main, root folder"]
    owner["Owner<br/>reviews and merges PRs"]
    claude["Claude<br/>feature branches and PRs"]
    ext["External destinations<br/>(email client, GitHub, LinkedIn)<br/>visitor navigates only"]

    visitor --> browser
    browser -- "HTTPS GET (same origin only)" --> pages
    pages -- "publishes" --> repo
    claude -- "pull request" --> repo
    owner -- "review and merge" --> repo
    browser -. "user-activated navigation" .-> ext
```

### 2.2 Component architecture

```mermaid
flowchart TB
    subgraph doc["index.html — structure and all essential content"]
        head["head: meta CSP, viewport, title,<br/>theme-init.js, styles.css, main.js (module)"]
        hdr["header: skip link, brand, primary nav, theme toggle"]
        main["main: intro, about, experience, skills, projects, contact"]
        ftr["footer"]
    end

    subgraph css["css/styles.css — presentation"]
        tokens["@layer tokens: colors, type, spacing, motion"]
        base["@layer base: element defaults, focus, hidden"]
        layout["@layer layout: container, grid, header, sections"]
        comps["@layer components: buttons, cards, chips, tags, details"]
        utils["@layer utilities: visually-hidden"]
    end

    subgraph js["js/ — behavior (enhancement only)"]
        init["theme-init.js<br/>classic script, runs before paint"]
        entry["main.js<br/>ES module entry point"]
        theme["modules/theme-toggle.js"]
        filter["modules/project-filter.js"]
    end

    subgraph assets["assets/ — local static files"]
        icons["icons (SVG), favicon"]
        img["approved images (optional)"]
        pdf["resume PDF (conditional, FR-13)"]
    end

    storage[("localStorage<br/>key: professional-portfolio:theme")]

    head --> init
    head --> css
    head --> entry
    entry --> theme
    entry --> filter
    init -- "read (defensive)" --> storage
    theme -- "read / write (defensive)" --> storage
    init -- "sets data-theme on html" --> doc
    theme -- "toggles data-theme, aria-pressed" --> hdr
    filter -- "hidden attribute, aria-pressed, status text" --> main
    main -- "links" --> pdf
    hdr -- "uses" --> icons
```

### 2.3 Architectural principles

> **Note (D-030):** after the multi-page change, "`index.html`" in these principles means every page's HTML file (section 22). The principles are otherwise unchanged.

1. **Content first.** Every piece of essential content is static HTML in `index.html` (FR-04.3, FR-14). JavaScript never generates essential content.
2. **Enhancement is additive and isolated.** Each JavaScript feature is a separate module that finds its own elements, reveals its own controls only after its handlers are attached, and fails without affecting other features (section 8).
3. **Strict separation of concerns.** No inline scripts, inline styles, or inline event handlers (NFR-10). This also allows a strict content security policy without `'unsafe-inline'` (`security.md` SC-01).
4. **One source of truth per piece of state.** Theme state lives on `<html data-theme>`; filter state lives in `aria-pressed` on the filter buttons and the `hidden` attribute on cards. No duplicated state objects.
5. **Design tokens, not literal values.** Colors, type sizes, spacing, radii, and motion come from CSS custom properties (NFR-12 "single defined set").
6. **No speculative infrastructure.** Files are created only when a feature needs them. Extension points are documented conventions (section 17), not empty modules.

---

## 3. Application structure

### 3.1 Evaluation of the proposed structure

The proposed structure is sound and is adopted with four justified adjustments:

| Proposed | Assessment | Adjustment |
| --- | --- | --- |
| `index.html` | Correct: single page (D-003). | None. |
| `css/styles.css` | One stylesheet is right for the MVP: one render-blocking request, no build step. | Organize it with CSS cascade layers (`@layer tokens, base, layout, components, utilities`) so later files such as `css/enhancements.css` can join a defined layer without specificity conflicts. Do not split into several files now. |
| `js/theme-init.js` | Correct mechanism for applying a stored theme before first paint without inline script (section 14.3). | Keep it a **classic** (non-module) script, under 1 KB, with no dependencies. |
| `js/main.js` | A single file would mix theme and filter logic. | **Adjustment 1:** `main.js` becomes a small ES module entry point that imports feature modules from `js/modules/`: `theme-toggle.js` and `project-filter.js`. Both modules have real MVP responsibilities; no empty modules are created. |
| `assets/` | Correct. | **Adjustment 2:** use subfolders only when files exist: `assets/icons/` (SVG, favicon), `assets/images/` (approved images), `assets/documents/` (résumé PDF, FR-13). All file names lowercase with hyphens (NFR-14 case sensitivity). |
| `tests/` | Correct. | Use `tests/e2e/` for Playwright specs and `tests/support/` for helpers. |
| `package.json`, `package-lock.json` | Correct for a development-only dependency. | `"private": true`; `@playwright/test` as the only `devDependency`; no `dependencies` section (NFR-09). Added only when Phase 5/6 authorizes it. |
| `playwright.config.js` | Required: it defines browsers (NFR-02), the base URL, and the web server for tests. | **Adjustment 3:** serve the site under the `/professional-portfolio/` subpath during tests (NFR-14, T-A-22) using a small static server written with Node's built-in `node:http` module in `tests/support/static-server.js`. This avoids adding a second package (for example `http-server`) and reproduces the GitHub Pages path structure. The server binds to `127.0.0.1`, serves only an allow-list of site paths, and rejects directory traversal; it never exposes `.git`, dotfiles, `node_modules`, tests, documentation, or anything outside the repository (`security.md` section 8.3, SC-16). |
| `.nojekyll` | Correct (section 19). | None. |
| (missing) | `node_modules/`, `test-results/`, and `playwright-report/` must never be committed (they would be published, section 19.3). | **Adjustment 4:** add a `.gitignore` with those entries when the test tooling is added. |

### 3.2 Target structure (MVP)

> **Superseded in part by section 22 (D-030, multi-page architecture).** The current file structure, with page folders and case study pages, is in section 22.2. The original text below is kept as the design history.

Files marked † are created only when their condition is met. Nothing here is created during Phase 3.

```text
professional-portfolio/
├── index.html                  # Structure and all essential content
├── .nojekyll                   # Disable Jekyll processing on GitHub Pages
├── .gitignore                  # node_modules/, test-results/, playwright-report/
├── css/
│   └── styles.css              # Tokens, base, layout, components, utilities (cascade layers)
├── js/
│   ├── theme-init.js           # Classic script in <head>: apply stored theme before paint
│   ├── main.js                 # ES module entry: initializes each feature in isolation
│   └── modules/
│       ├── theme-toggle.js     # Theme button, storage write, OS-change sync
│       └── project-filter.js   # Category filter, card visibility, status announcements
├── assets/
│   ├── icons/                  # favicon.svg, sun/moon/check icons (or inline SVG in HTML)
│   ├── images/                 # † Owner-approved, public-safe images only
│   └── documents/              # † resume.pdf, only if FR-13 condition holds
├── tests/                      # Development only (never loaded by the page, NFR-09)
│   ├── e2e/                    # Playwright specs, named by requirement area
│   └── support/
│       └── static-server.js    # node:http, 127.0.0.1 only, allow-listed site paths at /professional-portfolio/
├── package.json                # † private; devDependencies: @playwright/test only
├── package-lock.json           # † committed for reproducible installs
├── playwright.config.js        # † browsers, base URL, webServer
├── docs/                       # Project documentation (public)
├── screenshots/                # † Owner-reviewed evidence (public)
├── README.md
└── CLAUDE.md
```

### 3.3 Why ES modules for `main.js`

| Consideration | Effect |
| --- | --- |
| Modularity | Each feature in its own file with explicit imports and exports; no globals (extensibility requirement). |
| Loading | `type="module"` scripts are deferred by default: they run after the document is parsed, so they never block rendering. |
| Security | Module scripts are same-origin and allowed by `script-src 'self'`; module code always runs in strict mode. |
| Requests | Three small files instead of one. GitHub Pages serves over HTTP/2, so the cost is small; it will be measured by Lighthouse (NFR-06). If it ever matters, modules can be preloaded with `<link rel="modulepreload">` (no build step). |
| Limitation | Browsers block ES modules on `file://` URLs. Opening `index.html` directly from disk still shows all content (progressive enhancement) but without the filter and theme toggle. Local review and tests use the static server (section 3.1). This is documented for the owner's local workflow. |

---

## 4. Component responsibilities

| Component | Responsibility | Must not | Requirements |
| --- | --- | --- | --- |
| `index.html` | Document structure, landmarks, headings, all essential content (intro, about and education, experience, skills, project cards with `<details>`, contact links, conditional résumé link), filter and theme controls in markup with the `hidden` attribute, meta CSP, metadata | Contain `style` attributes, `<style>`, inline `<script>` code, or `on*` attributes; reference development files | FR-01 to FR-05, FR-10, FR-12 to FR-14, NFR-10, NFR-12, NFR-14 |
| `css/styles.css` | Design tokens for both themes, typography, spacing, layout grid, responsive behavior, component styles, focus styles, reduced-motion handling, print basics | Hide essential content unconditionally; depend on JavaScript to show content | FR-08.3, FR-11, NFR-01, NFR-04.4, NFR-05, NFR-12 |
| `js/theme-init.js` | Before first paint: read the stored theme defensively; if it is exactly `light` or `dark`, set `data-theme` on `<html>`. Nothing else | Write storage; show controls; touch the DOM beyond one attribute; throw | FR-09, FR-08.4, NFR-11 |
| `js/main.js` | Import and initialize each feature module inside its own `try`/`catch`, so one failure does not stop others | Contain feature logic; create global variables | NFR-11 |
| `js/modules/theme-toggle.js` | Resolve the effective theme; reveal the theme button; toggle `data-theme`; update `aria-pressed`; write the preference defensively; follow operating-system changes while no explicit preference is stored | Store anything other than the theme preference; reveal the button before its handler is attached | FR-08, FR-09, NFR-13 |
| `js/modules/project-filter.js` | Read categories from existing cards; remove filter buttons for empty categories; reveal the filter; apply selection by toggling `hidden` on cards; update `aria-pressed` and the status text | Create or modify project content; use `innerHTML`; move focus | FR-06, FR-07, FR-15 |
| `assets/` | Local icons, optional approved images, conditional résumé PDF | Contain unreviewed screenshots, metadata-bearing documents, or third-party-hosted files | FR-13, NFR-08, NFR-09 |
| `tests/`, `package*.json`, `playwright.config.js` | Development-only verification | Be loaded or referenced by the page | NFR-02, NFR-09 |
| `.nojekyll` | Tell GitHub Pages to serve files as-is | — | NFR-14 |

---

## 5. Application boundaries

```mermaid
flowchart TB
    subgraph runtime["Runtime boundary: what the page loads"]
        r1["index.html"]
        r2["css/styles.css"]
        r3["js/theme-init.js, js/main.js, js/modules/*.js"]
        r4["assets/icons/*, assets/images/* (approved)"]
    end
    subgraph linked["Linked, loaded only when a visitor activates a link"]
        l1["assets/documents/resume.pdf (conditional)"]
        l2["External profiles (https://)"]
        l3["mailto: address"]
        l4["showcase/* apps (future extension)"]
    end
    subgraph published["Publication boundary: committed content is public in the repository and may be reachable on GitHub Pages"]
        p1["docs/*.md, README.md, CLAUDE.md"]
        p2["tests/*, package.json, playwright.config.js"]
        p3["screenshots/*"]
    end
    subgraph excluded["Never committed"]
        x1["node_modules/, test-results/, playwright-report/"]
        x2["secrets, credentials, private data"]
    end
    runtime --> linked
```

| Boundary | Definition | Controls |
| --- | --- | --- |
| **Runtime** | Files the page requests during normal loading. All same-origin. | NFR-09 (zero third-party resources); CSP `default-src 'none'` with `'self'` allowances (`security.md`); T-A-19 records every request. |
| **Linked** | Destinations fetched only after a visitor's action. | `https://` only (FR-12.3); new-tab links need `rel="noopener"` (FR-12.6); the design opens links in the same tab by default (section 15.5). |
| **Publication** | All committed content is public in the repository and its history, and files on the publishing branch and folder (`main`, root) may also be reachable by URL on the live site, linked or not. | Treated as public whether or not GitHub Pages actually serves a given file. All committed content must be approved for public disclosure. See section 19.3 and `security.md` SC-10 (OD-17). |
| **Excluded** | Files that must never enter Git. | `.gitignore`; diff review (NFR-08); `security.md` SC-08. |

---

## 6. Browser execution and loading order

### 6.1 Document head order

The order matters for security (the CSP must come before anything it governs) and for avoiding a theme flash:

1. `<meta charset="utf-8">`
2. `<meta http-equiv="Content-Security-Policy" content="…">` (`security.md` section 4)
3. `<meta name="viewport" content="width=device-width, initial-scale=1">` (no `maximum-scale` or `user-scalable=no`, WCAG 1.4.4)
4. `<title>` (WCAG 2.4.2) and `<meta name="description">`
5. `<meta name="color-scheme" content="light dark">` (lets the browser render default form controls and scrollbars for either scheme before CSS loads)
6. `<script src="js/theme-init.js"></script>`: classic, synchronous, **before** the stylesheet so it does not wait for CSS to download
7. `<link rel="stylesheet" href="css/styles.css">`
8. `<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">`
9. `<script type="module" src="js/main.js"></script>` (deferred automatically)

All paths are relative with no leading `/` (NFR-14).

### 6.2 Load sequence

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant GP as GitHub Pages
    participant TI as theme-init.js
    participant LS as localStorage
    participant M as main.js and modules

    B->>GP: GET /professional-portfolio/ (HTTPS)
    GP-->>B: index.html
    Note over B: Parse head: CSP meta takes effect
    B->>GP: GET js/theme-init.js (blocking, tiny)
    GP-->>B: theme-init.js
    B->>TI: execute
    TI->>LS: getItem("professional-portfolio:theme") inside try/catch
    LS-->>TI: "light", "dark", null, or exception
    TI->>B: set html data-theme only if value is valid
    B->>GP: GET css/styles.css (render-blocking)
    B->>GP: GET js/main.js (module, deferred, fetched in parallel)
    GP-->>B: styles.css
    Note over B: First paint: all content visible, correct theme tokens applied, enhancement controls still hidden
    GP-->>B: main.js, modules/theme-toggle.js, modules/project-filter.js
    Note over B: Document parsed: deferred modules execute
    B->>M: init theme toggle (try/catch)
    M->>B: attach handler, then remove hidden from theme button
    B->>M: init project filter (try/catch)
    M->>B: prune empty categories, attach handlers, then remove hidden from filter group
```

### 6.3 Execution rules

- `theme-init.js` does one thing and cannot fail visibly: all storage access is in `try`/`catch`, and invalid values are ignored (FR-09.3).
- Modules run after parsing; they never use `document.write`, never block rendering, and never insert content as HTML strings (`security.md` SC-02).
- Each module's init function receives nothing global, queries its own root element (for example `document.querySelector('[data-component="project-filter"]')`), returns early if the element is missing, and reveals its controls **only after** all handlers are attached (FR-06.6, FR-08.4).
- `main.js` wraps each init in `try`/`catch` and reports failures with `console.error`, which makes Playwright's console check fail visibly in testing (NFR-11) while leaving visitors with the full static content.

---

## 7. Data and state flow

The site has no data store other than one `localStorage` key. All other state is derived from the DOM.

| State | Source of truth | Written by | Read by | Persistence |
| --- | --- | --- | --- | --- |
| Explicit theme preference | `localStorage["professional-portfolio:theme"]` = `light` or `dark` | `theme-toggle.js` on activation | `theme-init.js`, `theme-toggle.js` | Across visits, when storage is available (FR-09) |
| Effective theme | `<html data-theme>` if set; otherwise `prefers-color-scheme` | `theme-init.js`, `theme-toggle.js` | CSS token selectors | Page view only |
| Selected category | `aria-pressed="true"` on exactly one filter button | `project-filter.js` | `project-filter.js`, CSS, assistive technology | Page view only (not stored, not in the URL) |
| Card visibility | `hidden` attribute on each project card | `project-filter.js` | Browser rendering, accessibility tree, focus order | Page view only |
| Filter announcement | Text content of the status element | `project-filter.js` (via `textContent`) | Screen readers (polite live region), sighted users | Page view only |
| Project details open/closed | Native `open` attribute on each `<details>` | Browser | Browser | Page view only |

### 7.1 Theme resolution

```mermaid
flowchart TD
    start["Page load"] --> js{"JavaScript runs?"}
    js -- "no" --> os1["CSS follows prefers-color-scheme<br/>(light if no preference)"]
    js -- "yes" --> read{"Stored value readable<br/>and exactly light or dark?"}
    read -- "yes" --> set["theme-init.js sets html data-theme = stored value"]
    read -- "no / storage blocked / invalid" --> os2["No attribute: CSS follows prefers-color-scheme"]
    set --> paint["First paint"]
    os2 --> paint
    os1 --> paintNoJs["First paint, no theme button"]
    paint --> toggle["theme-toggle.js reveals button<br/>aria-pressed reflects effective theme"]
    toggle --> activate{"Visitor activates button"}
    activate --> flip["Set data-theme to the other theme<br/>update aria-pressed, keep focus"]
    flip --> save{"setItem succeeds?"}
    save -- "yes" --> persisted["Preference persists (FR-09.1)"]
    save -- "no" --> session["Theme applies for this page view only<br/>no uncaught error (FR-09.2)"]
```

### 7.2 Filter state

```mermaid
stateDiagram-v2
    [*] --> Static: HTML parsed, filter group hidden, all cards visible
    Static --> Ready: project-filter.js initializes<br/>prunes empty categories, attaches handlers,<br/>reveals group, All pressed, status empty
    Static --> Static: JavaScript disabled or module fails<br/>(all projects remain visible, no controls)
    Ready --> Filtered: activate category C<br/>show cards whose data-category contains C,<br/>hide others, announce count
    Filtered --> Filtered: activate another category
    Filtered --> Ready: activate All<br/>show every card, announce total
    Ready --> Ready: activate All again (no change, re-announce)
```

---

## 8. Progressive enhancement and failure behavior

| Condition | Content | Navigation | Project details | Filter | Theme | Requirements |
| --- | --- | --- | --- | --- | --- | --- |
| Full support | All | Anchor links; sticky header at desktop widths | Native `<details>` | Shown after init | Button shown; preference persisted | All FRs |
| JavaScript disabled | All | All links visible (no toggle exists) | Works (native) | Not shown; all projects visible | No button; OS preference via CSS | FR-14, FR-06.6, FR-08.4, FR-11.3 |
| Script request blocked or 404 | All | Same | Works | Not shown | No button; if `theme-init.js` loaded, a stored preference still applies | NFR-11, FR-14 |
| One module throws | All | Same | Works | Not shown if the filter failed | Not shown if the toggle failed | Each control is revealed only after its own successful init |
| Storage blocked or throws | All | Same | Works | Works | Button works for the page view; nothing persisted; no uncaught error | FR-09.2 |
| CSS fails to load | All, in document order with browser defaults | Links work | Works | Hidden by the `hidden` attribute (no CSS needed) | Same | FR-14 (degraded presentation only) |
| Older browser without ES module support | All | Same | Works | Not shown (module never runs) | `theme-init.js` may apply the stored preference; no button | Graceful; not a target browser (NFR-02) |

The key design choice: **controls carry the HTML `hidden` attribute in the markup and are revealed by the module that owns them.** They are not hidden by a generic `.js` class, because a generic class would reveal controls even when the module that makes them work failed to load. A base CSS rule `[hidden] { display: none !important; }` guarantees that component styles never override `hidden`.

---

## 9. Visual identity and design tokens

### 9.1 Direction

Professional, minimalist, technical. Clean hierarchy, generous whitespace, native system fonts, subtle borders, restrained decoration, teal accent. No stereotypical "hacker" imagery (no green-on-black terminal effects, hooded figures, matrix rain, padlock clip art, or glitch text). A technical character comes from a monospace eyebrow and tag style, precise spacing, and, later, network-inspired line work (section 17).

### 9.2 Color tokens and contrast validation

The proposed palette is adopted **without changing any proposed color**. Every intended text and control combination meets NFR-05. Supporting tokens are added for borders and states, because the proposed palette has no border colors and the light surface (`#FFFFFF`) is almost indistinguishable from the light background (`#F8FAFC`, ratio 1.04:1).

Contrast ratios are calculated with the WCAG 2.x relative-luminance formula. They are design calculations; rendered contrast will be verified with a contrast checker in Phase 6 (T-T-02).

**Dark theme**

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#0F172A` | Page background |
| `--color-surface` | `#1E293B` | Cards, header, chips |
| `--color-text` | `#F1F5F9` | Primary text, headings |
| `--color-text-muted` | `#94A3B8` | Secondary text, metadata |
| `--color-accent` | `#2DD4BF` | Links, eyebrow, focus ring, selected chip fill, primary button fill |
| `--color-on-accent` | `#0F172A` | Text and icons on accent fill |
| `--color-border` *(added)* | `#334155` | Decorative card and divider borders |
| `--color-border-strong` *(added)* | `#64748B` | Outlined control boundaries (secondary button, unselected chip outline) |

**Light theme**

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#F8FAFC` | Page background |
| `--color-surface` | `#FFFFFF` | Cards, header, chips |
| `--color-text` | `#0F172A` | Primary text, headings |
| `--color-text-muted` | `#475569` | Secondary text, metadata |
| `--color-accent` | `#0F766E` | Links, eyebrow, focus ring, selected chip fill, primary button fill |
| `--color-on-accent` | `#FFFFFF` | Text and icons on accent fill |
| `--color-accent-hover` *(added)* | `#115E59` | Hover state for accent fill and links |
| `--color-border` *(added)* | `#E2E8F0` | Decorative card and divider borders (needed: surface vs. background is 1.04:1) |
| `--color-border-strong` *(added)* | `#64748B` | Outlined control boundaries |

**Calculated contrast (text: 4.5:1 normal, 3:1 large; non-text: 3:1)**

| Combination | Dark | Light | Requirement | Result |
| --- | --- | --- | --- | --- |
| Primary text on background | 16.30:1 | 17.06:1 | 4.5:1 | Meets |
| Primary text on surface | 13.35:1 | 17.85:1 | 4.5:1 | Meets |
| Muted text on background | 6.96:1 | 7.24:1 | 4.5:1 | Meets |
| Muted text on surface | 5.71:1 | 7.58:1 | 4.5:1 | Meets |
| Accent text (links, eyebrow) on background | 9.59:1 | 5.23:1 | 4.5:1 | Meets |
| Accent text on surface | 7.86:1 | 5.47:1 | 4.5:1 | Meets |
| On-accent text on accent fill (primary button, selected chip) | 9.59:1 | 5.47:1 | 4.5:1 | Meets |
| Focus ring (accent) against background | 9.59:1 | 5.23:1 | 3:1 | Meets (NFR-04.4) |
| Focus ring (accent) against surface | 7.86:1 | 5.47:1 | 3:1 | Meets |
| Strong border against background | 3.75:1 | 4.55:1 | 3:1 | Meets |
| Strong border against surface | 3.07:1 | 4.76:1 | 3:1 | Meets (dark is close to the limit; do not lighten the dark surface) |
| Accent hover fill with white text | — | 7.25:1 (`#F8FAFC` on `#115E59`) | 4.5:1 | Meets |
| Decorative border against background | 1.72:1 | 1.18:1 | None (decorative) | Not required |

**Rules that keep these results valid**

1. Text uses only `--color-text`, `--color-text-muted`, `--color-accent`, or `--color-on-accent` on the backgrounds listed. Combinations not in the table must be calculated before use.
2. Never use the dark accent (`#2DD4BF`) in the light theme: it is 1.78:1 on the light background. Tokens are scoped per theme so this cannot happen by accident.
3. Light accent text must not sit on a `#E2E8F0` fill (4.44:1, fails). Unselected chips therefore use `--color-surface` with primary text.
4. The focus indicator is an outline with an offset (`outline: 2px solid var(--color-accent); outline-offset: 2px`) so it is always adjacent to the background or surface, never to an accent-filled button.
5. No information is conveyed by color alone (WCAG 1.4.1): selected chips add a check mark; links in body text are underlined.

### 9.3 Typography

- **Families:** `--font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; `--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` (eyebrows, technology tags). No web fonts are downloaded (NFR-06, NFR-09).
- **Scale (rem, so it follows browser text size):**

| Token | Size | Use |
| --- | --- | --- |
| `--text-sm` | 0.875rem (14 px) | Tags, eyebrow, footer metadata (secondary labels, not paragraph text; allowed by NFR-12 as clarified by RC-02) |
| `--text-base` | 1rem (16 px) | Body text minimum (NFR-12) |
| `--text-lg` | 1.25rem (20 px) | Hero subtitle, lead paragraphs |
| `--text-xl` | 1.5rem (24 px) | `h3` (card titles) |
| `--text-2xl` | 2rem (32 px) | `h2` section headings |
| `--text-hero` | `clamp(2.5rem, 1.5rem + 4vw, 4rem)` | `h1` name in the hero |

- **Line height:** 1.6 for body, 1.2 for headings. **Measure:** prose limited to about 65 characters (`max-inline-size: 65ch`).
- **Weights:** 400 body, 600 headings and buttons, 700 hero name.
- The hero `clamp()` grows with `rem`, so text zoom still enlarges it (WCAG 1.4.4); this will be checked at 200% zoom (T-M-08).

### 9.4 Spacing, shape, and elevation

- **Spacing scale:** `--space-1` 0.25rem, `--space-2` 0.5rem, `--space-3` 0.75rem, `--space-4` 1rem, `--space-5` 1.5rem, `--space-6` 2rem, `--space-7` 3rem, `--space-8` 4rem, `--space-9` 6rem. Section vertical padding uses `--space-8` (mobile) and `--space-9` (desktop).
- **Radii:** `--radius-sm` 0.375rem (tags), `--radius-md` 0.75rem (cards, buttons), `--radius-pill` 999px (filter chips).
- **Borders:** 1px `--color-border` on cards; 1px `--color-border-strong` on outlined controls.
- **Elevation:** no heavy shadows. Cards are separated by surface color and border; hover adds a border-color change, not motion.
- **Container:** `--container-max: 75rem` (1200 px) with `--space-5` inline padding (`--space-4` below 40em).

### 9.5 Motion

- `--duration-fast: 150ms`, `--duration-base: 250ms`, `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`.
- MVP motion is limited to color and border transitions on hover and focus, the `<details>` marker rotation, and smooth anchor scrolling.
- Under `@media (prefers-reduced-motion: reduce)`, durations become effectively zero and `scroll-behavior` is `auto`. Smooth scrolling is enabled only inside `@media (prefers-reduced-motion: no-preference)`.
- No animation runs automatically or loops in the MVP, so WCAG 2.2.2 (Pause, Stop, Hide) is not triggered. Section 17 explains when it would be.

---

## 10. Page structure, landmarks, and headings

> **Superseded in part by section 22 (D-030, multi-page architecture).** Landmarks, the skip link, and heading rules still apply to every page; the section-per-page outline and the fragment-based navigation do not. See sections 22.3 and 22.4. The original text below is kept as the design history.

### 10.1 Landmarks and outline

```text
<body>
  <a class="skip-link" href="#main">Skip to main content</a>          ← first focusable element (NFR-04.6, WCAG 2.4.1)
  <header class="site-header">                                          ← banner landmark
    <nav aria-label="Primary">                                          ← navigation landmark
      <a class="brand" href="#intro">[Owner name]</a>                    ← link to Introduction (FR-10.1)
      <ul> About · Experience · Skills · Projects · Contact </ul>
    </nav>
    <button class="theme-toggle" type="button" aria-pressed hidden>      ← FR-08
  </header>
  <main id="main" tabindex="-1">                                        ← main landmark; skip-link target
    <section id="intro" aria-labelledby="intro-title">                  ← h1 [Owner name]          (FR-01)
    <section id="about" aria-labelledby="about-title">                  ← h2 About; h3 Education   (FR-02, CR-01/02)
    <section id="experience" aria-labelledby="experience-title">        ← h2 Experience; h3 per role (FR-02, CR-03)
    <section id="skills" aria-labelledby="skills-title">                ← h2 Skills; h3 per category (FR-03)
    <section id="projects" aria-labelledby="projects-title">            ← h2 Projects; h3 per project (FR-04 to FR-07, FR-15)
    <section id="contact" aria-labelledby="contact-title">              ← h2 Contact (FR-12, FR-13)
  </main>
  <footer class="site-footer">                                          ← contentinfo landmark
</body>
```

- `<html lang="en">` (WCAG 3.1.1).
- Exactly one `h1`: the owner's name in the introduction (FR-01.3). The header brand is a link, not a heading.
- Headings never skip levels (NFR-12): `h1` → `h2` per section → `h3` per item → `h4` only inside project details if needed.
- Every section `id` is unique and lowercase (FR-10.2). `aria-labelledby` makes each section a named region for assistive technology.
- `tabindex="-1"` on `<main>` lets the skip link move focus reliably across browsers.

### 10.2 Section names and navigation labels

Each navigation label equals its target heading (NFR-12). Final names are proposed here and approved on merge.

| Requirement term (`requirements.md` 1.3) | Section `id` | Navigation label = heading | Reference wireframe heading |
| --- | --- | --- | --- |
| Introduction | `intro` | Brand link `[Owner name]` = `h1` `[Owner name]` | Hero with name |
| Education and Experience | `about` | About (`h3` Education inside) | About & Education |
| Education and Experience | `experience` | Experience | Experience |
| Skills | `skills` | Skills | Technical Skills |
| Projects | `projects` | Projects | Featured Projects |
| Contact | `contact` | Contact | Let's Connect |

The reference wireframe's longer phrases may be used as eyebrow text above a heading (for example "Featured work" above "Projects") without changing the heading. Splitting "Education and Experience" into About and Experience follows the owner's Phase 3 layout list; the related user-story wording was clarified by RC-01 (approved and applied to `requirements.md`).

---

## 11. Wireframes

> **Superseded in part by section 22 (D-030, multi-page architecture).** The hero, profile card, card styles, spacing, and responsive behavior shown here are kept (the owner asked to preserve them); the single-page section sequence is replaced by the Home page order and the separate pages in section 22.5. The original text below is kept as the design history.

Labels in brackets are placeholders for owner-approved content. Both themes use the same layout; only tokens change. ▢ marks a control that is hidden until its JavaScript module initializes.

### 11.1 Desktop (≥ 64em / 1024 px; container max 1200 px)

```text
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ [Skip to main content]  ← visible only on keyboard focus                                 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ HEADER (sticky, surface color, bottom border)                                            │
│  [Owner name]          About   Experience   Skills   Projects   Contact          ▢ ◐     │
│  brand link → #intro   primary nav links (≥ 24×24 px targets)                 theme btn  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ INTRO #intro                                                                             │
│  CYBERSECURITY & TECHNOLOGY            ← eyebrow, mono, accent, --text-sm                │
│  [Owner name]                          ← h1, --text-hero, 700                            │
│  [Focus: e.g. Security • Networking • Systems]   ← subtitle, muted, --text-lg            │
│  [Summary ≤ 100 words, max 65ch]                                                         │
│  ( View projects )  [ Contact me ]     ← primary (accent fill) and secondary (outlined)  │
│                                           both are links to #projects and #contact       │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│  ABOUT #about                                   │  EXPERIENCE #experience                │
│  h2 About                                       │  h2 Experience                         │
│  ┌───────────────────────────────────────────┐  │  ┌──────────────────────────────────┐  │
│  │ [About paragraph]                         │  │  │ h3 [Role] · [Organization]       │  │
│  │ h3 Education                              │  │  │ [Dates]                          │  │
│  │ [Degree] · [Institution]                  │  │  │ • [Responsibility]               │  │
│  │ [Concentration] · [Dates / expected]      │  │  │ • [Responsibility]               │  │
│  └───────────────────────────────────────────┘  │  └──────────────────────────────────┘  │
│  (two sections side by side in one grid row; each keeps its own h2 and nav link)         │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ SKILLS #skills       h2 Skills                                                           │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                     │
│  │ h3 [Security]│ │h3 [Networking]│ │ h3 [Systems] │ │ h3 [Cloud]   │  ← auto-fit grid   │
│  │ • [skill]    │ │ • [skill]     │ │ • [skill]    │ │ • [skill]    │    min 14rem       │
│  │ • [skill]    │ │ • [skill]     │ │ • [skill]    │ │ • [skill]    │                    │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘                     │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ PROJECTS #projects   h2 Projects                                                         │
│  ▢ Filter projects by category                                                           │
│  ▢ (✓ All) ( [Category A] ) ( [Category B] ) ( [Category C] )   ← chips, aria-pressed    │
│  ▢ Showing all 6 projects                                        ← visible role="status" │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐              │
│  │▔▔▔ category border ▔▔│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│  3 columns   │
│  │ h3 [Project title]   │ │ h3 [Project title]   │ │ h3 [Project title]   │              │
│  │ [1–2 sentence summ.] │ │ [summary]            │ │ [summary]            │              │
│  │ [Tech] [Tech] [Tech] │ │ [Tech] [Tech]        │ │ [Tech] [Tech]        │  ← mono tags │
│  │ Categories: [A], [B] │ │ Categories: [B]      │ │ Categories: [C]      │              │
│  │ ▸ Project details    │ │ ▸ Project details    │ │ ▸ Project details    │  ← <summary> │
│  └──────────────────────┘ └──────────────────────┘ └──────────────────────┘              │
│  (cards align to the top; opening one grows only that card, FR-05.4)                     │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ CONTACT #contact     h2 Contact   (centered)                                             │
│  [One-line invitation]                                                                   │
│  Email: [address]  ·  GitHub: [profile]  ·  LinkedIn: [profile]                          │
│  † Résumé (PDF, [size])         ← only if FR-13 condition holds; otherwise nothing       │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ FOOTER   [Owner name] — Professional Portfolio · Source on GitHub                        │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 11.2 Tablet (48em–63.99em / 768–1023 px)

Same as desktop except: projects in **2 columns**; skills in 2 columns; About and Experience remain side by side; header remains one row and sticky.

### 11.3 Mobile (< 48em / 768 px; designed down to 320 px)

```text
┌──────────────────────────────┐
│ [Skip to main content]       │  ← on focus only
├──────────────────────────────┤
│ HEADER (not sticky on mobile)│
│ [Owner name]           ▢ ◐   │  ← brand + theme button
│ About  Experience  Skills    │  ← all links visible, wrap to
│ Projects  Contact            │    a second row if needed
├──────────────────────────────┤  (no menu toggle, no JavaScript
│ CYBERSECURITY & TECHNOLOGY   │   needed; recommended option A,
│ [Owner name]                 │   section 12)
│ [Focus]                      │
│ [Summary]                    │
│ ( View projects )            │  ← buttons stack full width
│ [ Contact me ]               │    below 30em (480 px)
├──────────────────────────────┤
│ h2 About                     │
│ ┌──────────────────────────┐ │
│ │ [About] · h3 Education   │ │
│ └──────────────────────────┘ │
│ h2 Experience                │
│ ┌──────────────────────────┐ │
│ │ h3 [Role] …              │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ h2 Skills                    │
│ ┌──────────────────────────┐ │  ← one column of category cards
│ │ h3 [Category] • [skill]… │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ h2 Projects                  │
│ ▢ (✓ All) ([A]) ([B])        │  ← chips wrap onto several rows;
│ ▢ ([C])                      │    no horizontal scrolling (NFR-01)
│ ▢ Showing all 6 projects     │
│ ┌──────────────────────────┐ │
│ │ h3 [Project title]       │ │  ← one column
│ │ [summary] [tags]         │ │
│ │ ▸ Project details        │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ h2 Contact                   │
│ Email · GitHub · LinkedIn    │  ← stacked list, ≥ 24 px targets
│ † Résumé (PDF)               │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

### 11.4 Light and dark appearance

| Element | Dark | Light |
| --- | --- | --- |
| Page | Navy `#0F172A` | Off-white `#F8FAFC` |
| Header, cards, chips | Slate `#1E293B`, border `#334155` | White `#FFFFFF`, border `#E2E8F0` |
| Headings and body | `#F1F5F9` | `#0F172A` |
| Subtitle, metadata | `#94A3B8` | `#475569` |
| Eyebrow, links, focus ring | Teal `#2DD4BF` | Deep teal `#0F766E` |
| Primary button, selected chip | `#2DD4BF` fill, `#0F172A` text | `#0F766E` fill, `#FFFFFF` text |
| Secondary button | Transparent, `#64748B` border, `#F1F5F9` text | Transparent, `#64748B` border, `#0F172A` text |

---

## 12. Navigation design

> **Superseded in part by section 22 (D-030, multi-page architecture).** Wrapping navigation without JavaScript (option A) is kept; links now load pages instead of scrolling to sections, and the current page is indicated (section 22.4). The original text below is kept as the design history.

### 12.1 Options for mobile navigation (FR-11, I-04)

| Option | Description | Without JavaScript | Risks |
| --- | --- | --- | --- |
| **A. Wrapping navigation (recommended)** | Below 48em the header becomes two rows: brand and theme button on row 1; all five links on row 2, wrapping as needed. No toggle. | Identical (nothing depends on JavaScript) | Header is taller on mobile (about 2 extra lines); solved by making it non-sticky on mobile. |
| B. Non-modal disclosure menu | Below 48em a "Menu" `<button aria-expanded aria-controls>` collapses the link list. `js/modules/nav-menu.js` adds a `data-enhanced` attribute to the header after attaching handlers; the collapsed style applies only under that attribute. Escape closes the menu and returns focus to the button (NFR-04.1). No focus trap. | All links visible; no toggle (FR-11.3) | Links appear expanded briefly and then collapse when the deferred module runs (layout shift on mobile, which may affect Lighthouse CLS, NFR-06); one more module and more tests. |

**Recommendation: Option A.** Five short labels fit in two rows at 320 px with 16 px text and 24 px targets. Option A has no JavaScript failure mode, no layout shift, and no extra tests, and satisfies FR-11.1 to FR-11.3 directly. Option B remains a documented alternative if the owner prefers the conventional menu or if a future Showcase link makes the list too long (decision D-025 item 6; section 21).

### 12.2 Header and anchor behavior

- **Desktop (≥ 48em):** header is `position: sticky; top: 0`. `html { scroll-padding-top: <header height + space> }` ensures anchor targets and focused elements are not hidden under it (FR-10.3, NFR-04.5, WCAG 2.4.11).
- **Mobile (< 48em), and at 200% zoom on most desktops:** header is static (not sticky), so it never covers focused content and uses no permanent vertical space.
- **Active section indicator:** not in the MVP (it would need scroll tracking). Hover and focus styles only. Could be added later with `IntersectionObserver` (section 17).
- **Skip link:** first element in `<body>`, visually hidden until focused, then shown at the top left with high contrast; targets `#main` (NFR-04.6).
- **Targets:** links have padding that gives at least 44 × 44 px on mobile (exceeds the 24 × 24 px minimum in FR-11.2).
- **Smooth scroll:** only under `prefers-reduced-motion: no-preference` (section 9.5).

---

## 13. Project card and category filter

### 13.1 Card markup contract

Each project is one list item. The list item carries the categories; the `<article>` carries the content.

```html
<ul class="project-list" role="list">
  <li class="project-card" data-category="network-security cloud">
    <article aria-labelledby="project-firewall-title">
      <h3 id="project-firewall-title">[Project title]</h3>
      <p class="project-summary">[One or two sentence summary]</p>
      <ul class="tag-list" aria-label="Technologies">
        <li>[Technology]</li>
        <li>[Technology]</li>
      </ul>
      <p class="project-categories">Categories: [Network Security], [Cloud]</p>
      <details class="project-details">
        <summary>Project details<span class="visually-hidden">: [Project title]</span></summary>
        <div class="project-details-body">
          <!-- [Extended details: problem, role, approach, outcome, public link] -->
        </div>
      </details>
    </article>
  </li>
</ul>
```

- **Always visible:** title, summary, technologies, and categories (FR-04.1, I-07). Categories are shown as text so the filter's meaning is visible without JavaScript.
- **Details:** native `<details>`, closed by default (no `open` attribute), with a `<summary>` whose accessible name includes the project title (FR-05.1 to FR-05.4). The visible text "Project details" starts the accessible name, which satisfies WCAG 2.5.3 (Label in Name).
- **`role="list"`** is kept on lists whose bullets are removed by CSS, because some screen readers (Safari VoiceOver) drop list semantics when `list-style: none` is applied.
- **Images (optional, V-5):** only owner-approved, public-safe, local images with meaningful `alt` text, explicit `width` and `height` (prevents layout shift), and `loading="lazy"` below the first screen.
- **IDs:** `project-<slug>-title`, lowercase and unique.

### 13.2 `data-category` format

| Rule | Specification |
| --- | --- |
| Attribute | `data-category` on each `li.project-card` |
| Value | One or more category **slugs** separated by single spaces (an HTML token list) |
| Slug syntax | Lowercase ASCII letters, digits, and hyphens; starts with a letter; regex `^[a-z][a-z0-9-]*$` |
| Required | At least one slug per card (FR-04.2) |
| Vocabulary | Each slug must match exactly one filter button's `data-filter` value; the owner defines the vocabulary from approved project content (CR-05, OD-02) |
| Reserved | `all` is reserved for the All button and is never used on a card |
| JavaScript parsing | `card.dataset.category.trim().split(/\s+/)`, compared by exact string equality; no regular expressions are built from content |
| CSS use | Space-separated values allow `[data-category~="cloud"]` selectors, for example to color the card's top border by its first category |

Example vocabulary (illustrative only; final categories come from the owner's projects): `security`, `networking`, `systems`, `cloud`, `forensics`, `programming`.

### 13.3 Filter markup contract

The filter group is written in static HTML with the `hidden` attribute, so button labels are authored content rather than strings in JavaScript:

```html
<div class="project-filter" data-component="project-filter" hidden>
  <p id="project-filter-label" class="filter-label">Filter projects by category</p>
  <div role="group" aria-labelledby="project-filter-label">
    <button type="button" data-filter="all" aria-pressed="true">All</button>
    <button type="button" data-filter="networking" aria-pressed="false">[Networking]</button>
    <!-- one button per category in the vocabulary -->
  </div>
  <p class="filter-status" role="status"></p>
</div>
```

> **Iteration 2 (D-036):** the category buttons other than All are no longer static markup; `project-filter.js` creates them from the categories on the cards (section 22.10). F-1 therefore never needs to remove a button. F-2 changed: the status shows "Showing all N projects" from initialization (FR-15.1, RC-06).

### 13.4 Behavior specification

| # | Behavior | Requirement |
| --- | --- | --- |
| F-1 | On init, the module collects every slug used by any card. Any button (other than All) whose `data-filter` matches no card is **removed** from the DOM, so no category can return zero projects. A card slug with no matching button triggers `console.warn` during development (a content error); the card still shows under All. | FR-06.2 |
| F-2 | Handlers are attached to the group (one delegated `click` listener), then `hidden` is removed from the filter container. All is pressed and every card is visible. The status region is empty at load, so nothing is announced on page load. | FR-06.6, FR-07.1, FR-15.1 |
| F-3 | Activating a category button (click, tap, Enter, or Space; native `<button>` behavior) sets `aria-pressed="true"` on it and `"false"` on all others; each card is shown if its slug list contains the category and given the `hidden` attribute otherwise. | FR-06.1, FR-06.3, FR-06.4 |
| F-4 | Activating All removes `hidden` from every card. | FR-07.2 |
| F-5 | After every activation, including All and re-activating the current selection, the status text is set with `textContent` to `Showing N of T projects: <button label>` or, for All, `Showing all T projects`. | FR-15.2 |
| F-6 | Focus stays on the activated button; the page does not scroll or reload. | FR-06.5, FR-15.3 |
| F-7 | Hidden cards use the `hidden` attribute, which removes them from rendering, the focus order, and the accessibility tree. `<details>` inside hidden cards keep their open/closed state. | FR-06.3 |
| F-8 | The selected chip is indicated by `aria-pressed`, a check-mark icon (`aria-hidden="true"` SVG) before the label, heavier font weight, and the accent fill. Unselected chips have a strong-border outline. | FR-06.4, NFR-05 |
| F-9 | Filter state is not saved to storage or the URL (NFR-13; avoids conflicts with anchor navigation). Reloading returns to All. | FR-07.1, FR-09.3 |
| F-10 | The status line is visible text below the chips (not visually hidden), so sighted users get the same count. | FR-15, WCAG 4.1.3 |

**Why `aria-pressed` buttons and not tabs or radio buttons:** the controls filter one list rather than switching panels (so tabs would misrepresent them), and toggle buttons are native, require no arrow-key handling, and match FR-06.1 and FR-06.4 directly.

---

## 14. Theme design

### 14.1 Behavior

1. **Default:** follow the operating-system preference (`prefers-color-scheme`); light if the system has no preference. This works without JavaScript because it is pure CSS (resolves OD-08, D-026; FR-08.4 still holds: one readable mode is shown).
2. **Explicit choice:** the theme button switches to the other theme and stores `light` or `dark` under `professional-portfolio:theme` (FR-09.3). The key is namespaced because every GitHub Pages project site of the account shares the origin `https://nihiladest.github.io` and therefore one `localStorage` (`security.md` section 6).
3. **Following system changes:** while no explicit preference is stored, the CSS media query keeps the page in sync with system changes automatically; the module listens to `matchMedia('(prefers-color-scheme: dark)')` only to keep `aria-pressed` accurate.
4. **Returning to the system default:** the MVP toggle is two-state; once a visitor chooses, the choice persists. A three-state control (Light, Dark, System) is a possible later refinement; not required by FR-08 or FR-09. **Superseded in Iteration 2 (D-034, FR-08.5):** the owner required Light, Dark, and System modes. System removes the stored key and the `data-theme` attribute, so the CSS media query applies again; see section 22.10.

### 14.2 CSS token selection

```css
/* Illustrative structure only; not implementation */
@layer tokens {
  :root { color-scheme: light; /* light tokens */ }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) { color-scheme: dark; /* dark tokens */ }
  }
  :root[data-theme="dark"] { color-scheme: dark; /* dark tokens */ }
}
```

The dark token block appears twice (about ten declarations). This small duplication is accepted because the alternative, the CSS `light-dark()` function, would need a separate fallback path for browsers that predate it. It can be revisited later.

### 14.3 Pre-paint initialization: evaluation of `theme-init.js`

| Approach | Theme flash | Separation of concerns and CSP | Cost |
| --- | --- | --- | --- |
| Apply theme in the deferred module only | A visitor whose stored choice differs from the OS preference sees the OS theme first, then a switch (likely visible) | Clean | None |
| Inline `<script>` in `<head>` | Prevented in practice | Violates NFR-10; needs a CSP hash or `'unsafe-inline'` | None |
| **External classic script in `<head>` before the stylesheet (`theme-init.js`) — recommended** | Prevented in typical conditions, because the attribute is set before the stylesheet is applied and before first paint | Clean: external file allowed by `script-src 'self'`; no exception to NFR-10 | One extra small, render-blocking request on first visit (cached afterwards for GitHub Pages' cache lifetime) |

**Recommendation:** adopt `theme-init.js` as specified in section 4. It needs no NFR-10 exception and no CSP exception.

**Tradeoffs and limits (not promises):**
- It adds a small render-blocking request. Its effect on Lighthouse performance (NFR-06) will be measured, not assumed.
- A flash can still occur if the script fails to load, if storage is blocked (the OS default is shown, which is the intended fallback), or in unusual browser loading conditions. Complete elimination of theme flashes is **not claimed**; it will be checked manually in Phase 6 by reloading with a stored preference that differs from the OS setting in Chromium, Firefox, and WebKit.
- Visitors who never choose a theme get no flash at all, because CSS alone selects their theme.

### 14.4 Theme button

> **Superseded in Iteration 2 (D-034):** the single toggle button below was replaced by a three-option appearance control; see section 22.10. Kept as the design history.

- Native `<button type="button" class="theme-toggle" aria-pressed="false|true" hidden>` placed at the end of the header.
- Accessible name: visually hidden text **"Dark theme"**; `aria-pressed="true"` when dark is active. Screen readers announce, for example, "Dark theme, toggle button, pressed" (FR-08.1).
- Visible content: a sun or moon SVG icon (`aria-hidden="true"`, `focusable="false"`), 24 px, in the accent color; a 44 × 44 px target; a `title`-free design (tooltips are not relied on).
- Activation changes colors without reload and without moving focus (FR-08.2). Color transitions are disabled under reduced motion.

---

## 15. Other components

### 15.1 Buttons and calls to action

- Hero calls to action are **links** styled as buttons (they navigate to `#projects` and `#contact`), so they work without JavaScript. Primary: accent fill. Secondary: outlined with `--color-border-strong`.
- True `<button>` elements are used only for in-page actions (filter chips, theme toggle).

### 15.2 About, education, and experience

- About and Experience are two sections that sit side by side in one grid row at ≥ 48em and stack below it.
- Experience entries use a semantic list; each entry: `h3` role and organization (or an owner-approved generic description, FR-02.2), dates in `<time>` elements where exact dates are approved, responsibilities as a list. No confidential details (FR-02.3, `security.md` SC-12).
- The visual structure leaves room for the future animated timeline (section 17) without changing the markup.

### 15.3 Skills

- Category cards in an auto-fit grid (`repeat(auto-fit, minmax(14rem, 1fr))`), each with an `h3` category heading and a text list of skills (FR-03.1, FR-03.2).
- No progress bars, star ratings, or logos as the only representation.
- Each category card gets `data-skill-category="<slug>"` so a future visualization can read the categories from the DOM (section 17).

### 15.4 Contact and résumé

> **Superseded in part by section 22 (D-030, multi-page architecture).** Contact and the conditional résumé link now live on the About & Contact page (`about/`), section 22.5. The original text below is kept as the design history.

- A short list of links: email (`mailto:` with exactly the approved address, FR-12.4), GitHub, LinkedIn, and other approved profiles. Link text names the destination, for example "Email: [address]", "GitHub: [handle]" (FR-12.2).
- No phone number, address, or form (FR-12.5).
- **Résumé (conditional, FR-13):** if approved, a link `assets/documents/resume.pdf` with text "Résumé (PDF, [size])". The PDF opens in the browser's viewer in the same tab. If not approved, nothing is rendered: no placeholder, no disabled link (FR-13.3). The hero does not include a résumé button in the MVP, to keep one location to maintain.

### 15.5 External links

- Same-tab navigation by default (no `target="_blank"`), which keeps behavior predictable and removes the reverse-tabnabbing risk. If the owner wants a link to open a new tab, it must include `rel="noopener noreferrer"` and text or an icon with an accessible label indicating "opens in a new tab" (FR-12.6, `security.md` SC-07).

### 15.6 Footer

- Owner name, a one-line description, and a link to the public source repository (supports P3, the academic evaluator). No copyright year that needs manual updates unless the owner wants one.

---

## 16. Responsive behavior

Mobile-first CSS with `min-width` media queries.

| Range | Header | Intro CTAs | About / Experience | Skills grid | Projects grid |
| --- | --- | --- | --- | --- | --- |
| < 30em (< 480 px) | Static, two rows, links wrap | Stacked, full width | Stacked | 1 column | 1 column |
| 30em–47.99em (480–767 px) | Static, two rows | Inline | Stacked | auto-fit (1–2) | 1 column |
| 48em–63.99em (768–1023 px) | Sticky, one row | Inline | Side by side | auto-fit (2–3) | 2 columns |
| ≥ 64em (≥ 1024 px) | Sticky, one row | Inline | Side by side | auto-fit (up to 4) | 3 columns |

- **Container:** `max-inline-size: 75rem` centered; content never exceeds about 1200 px.
- **Overflow protection (NFR-01):** `overflow-wrap: anywhere` on long tokens (email address, URLs, technology names); flexible grids with `minmax(0, 1fr)`; images `max-inline-size: 100%`; chips and tags wrap. No component scrolls horizontally.
- **Zoom (WCAG 1.4.4, 1.4.10, 1.4.12):** sizes in `rem` and `em`; no fixed heights on text containers; at 200% zoom on a 1280 px window the layout falls to the tablet or mobile range.
- **Print (optional, low cost):** a small `@media print` block makes the header static and hides the theme and filter controls. Closed `<details>` print closed; forcing them open would need JavaScript and is not planned.

---

## 17. Extensibility and visual enhancements

### 17.1 Extension principles

1. **Essential and decorative layers are separate.** Essential content and behavior live in `index.html`, `styles.css`, and the MVP modules. Visual enhancements live in their own files and can be deleted without affecting any FR.
2. **Enhancements read the DOM; they never own content.** A visualization or animation reads existing semantic HTML (for example `data-skill-category`, `data-category`, experience list items) and adds a visual layer. No content moves into JavaScript or JSON (D-004).
3. **Motion is opt-in by preference.** Animation code and styles are gated by `prefers-reduced-motion: no-preference`; content is fully visible without them.
4. **Hidden-until-revealed states are applied by the enhancement itself** (as with controls, section 8), never by default CSS, so content is never left invisible when a script fails.
5. **Lazy loading of heavy enhancements.** `main.js` can load a future enhancement with dynamic `import()` after the core features initialize, and only when the browser supports what it needs. The core page weight is unchanged.
6. **One file per enhancement, created only when built.** Expected names: `css/enhancements.css` (shared enhancement styles, joining a new `@layer enhancements`) and `js/modules/<feature>.js` (for example `reveal.js`, `skills-network.js`, `timeline.js`). No empty placeholder files.
7. **Security and accessibility rules do not relax for enhancements:** same CSP, safe DOM APIs (`createElement`, `createElementNS` for SVG, `textContent`, `classList`, `setAttribute`), keyboard operability, focus visibility, contrast. Because the CSP includes `trusted-types 'none'`, any enhancement or vendored library that assigns strings to HTML sinks (for example `innerHTML`) will fail in browsers that enforce Trusted Types; such code must be rewritten with safe DOM APIs, or a named Trusted Types policy must be proposed and approved as a CSP change.

**Extension points already present in the MVP design** (no extra code): section `id`s and `aria-labelledby` (scroll storytelling anchors), `data-component` roots (module discovery), `data-category` and `data-skill-category` (data for visualizations), design tokens including motion tokens, and cascade layers.

**CSP compatibility of future techniques:** CSS animations, scroll-driven animations, the Web Animations API, setting styles through the CSSOM (`element.style.setProperty`), inline SVG created with `createElementNS`, and `<canvas>`/WebGL drawing all work under the proposed CSP. Adding `style="…"` attributes in markup, `setAttribute('style', …)`, CSS or images from other origins, Web Workers (would need `worker-src`), and `data:` image URLs would not, and would need a documented CSP change.

**Accessibility criteria that become applicable when motion is added:** WCAG 2.2.2 Pause, Stop, Hide (any automatic movement lasting more than five seconds next to other content needs a pause control, even when reduced motion is not requested) and 2.3.1 Three Flashes. These are not applicable to the MVP (section 9.5) and would be added to `requirements.md` section 3.1 when such an enhancement is authorized.

### 17.2 Evaluation of near-term visual enhancements

| Opportunity | Visual and professional value | Complexity | Dependencies | Accessibility | Performance | Architecture fit |
| --- | --- | --- | --- | --- | --- | --- |
| **1. Scroll-triggered section reveals** | Moderate: adds polish, but common on templates; does not show technical skill on its own | Low: about 30 lines CSS plus a 30-line `IntersectionObserver` module, or **CSS-only** with scroll-driven animations (`animation-timeline: view()`, Baseline since October 2026: Chrome/Edge 115, Safari 26, Firefox 159) inside `@supports` | None | Low risk if content starts visible and the reveal applies only under `no-preference`; avoid hiding content from in-page search and printing | Negligible if limited to `opacity` and `transform` | Excellent: no markup changes |
| **2. Animated network-inspired hero background** | Moderate to high first impression; on-theme; risk of looking like a stock "cyber" effect | Low–medium (static SVG plus CSS animation) to medium–high (canvas particle system) | None | Continuous motion triggers WCAG 2.2.2 (pause control needed); must stop under reduced motion; purely decorative (`aria-hidden`) | Canvas animation costs CPU and battery on phones and can lower Lighthouse performance (NFR-06); an SVG with a few CSS-animated strokes is cheap | Good as a separate decorative layer |
| **3. Interactive cybersecurity skills network (SVG + CSS + JS)** | **High and distinctive:** connects the owner's skills to the projects that use them, which turns a list into evidence; directly relevant to the audience (P2) | Medium: about 150–250 lines; layout can be a fixed radial arrangement (no physics engine) | None (hand-written SVG via `createElementNS`) | The text skills list stays the canonical, accessible content (FR-03.2). The network is a supplementary view: category nodes are real `<button>` elements (keyboard operable, `aria-pressed`), lines and decorative nodes are `aria-hidden`. Activating a category highlights its skills and related projects. | Small: one SVG with dozens of elements; no animation loop | Very good: reads `data-skill-category` and project `data-category`; can reuse the project filter's public behavior instead of duplicating it |
| **4. Animated education and experience timeline** | Moderate: clear chronology helps recruiters (P1); animation adds little information | Low: CSS vertical line and markers on the existing list; optional draw-on-scroll with scroll-driven animations | None | Low risk; the list stays a list; animation decorative only | Negligible | Excellent: pure CSS on existing markup |

### 17.3 Recommendation: signature feature

**Recommend the interactive skills network (opportunity 3) as the signature feature, scoped as a "skills-to-projects map":**

- **Why:** it is the only option that is both original and informative. It shows the owner's actual skill coverage and how skills connect to projects, which is what a technical hiring manager is looking for, and it demonstrates real client-side engineering (DOM reading, SVG generation, accessible interaction) rather than decoration. It also agrees with ChatGPT's preferred signature feature in the owner's references.
- **Scope cap for the deadline:** fixed radial layout (no force simulation), categories as the inner ring and skills as the outer ring, no zoom or pan, no continuous animation, one 250 ms highlight transition (disabled under reduced motion). Hidden on narrow screens below 48em, where the text list alone is clearer.
- **Prerequisite:** consistent skill names between the Skills section and project technology tags (an owner content task). Without it, the map can only connect categories, which reduces its value.
- **Sequencing:** only after the MVP is merged, tested, and deployed, and only with explicit authorization (D-012). If time remains before submission, the lower-cost items can come first: (a) the CSS timeline styling (opportunity 4 without animation) and (b) CSS-only scroll reveals (opportunity 1), each under an hour, then the network.
- **Not recommended before submission:** an animated canvas hero background (performance and WCAG 2.2.2 risk for limited information value). A static SVG network motif in the hero, which visually foreshadows the skills map, is a cheap alternative.
- **Stretch goals for after submission:** sticky scroll storytelling for one flagship project; Apple-style pinned sections. These need careful focus and reduced-motion handling and are not near-term.

### 17.4 Owner-approved enhancement priorities (D-026)

After reviewing section 17.3, the owner set the order in which enhancements will be **evaluated** once the mandatory MVP is complete and verified. This is a priority order, not an authorization to implement, and it may change after the existing applications are inspected:

| Order | Enhancement | Notes from this design |
| --- | --- | --- |
| 1 | Scroll-triggered section reveals | Must respect `prefers-reduced-motion` and must never make essential content depend on JavaScript: content starts visible, the hidden-until-revealed state is applied only by the enhancement (17.1, principle 4). CSS-only scroll-driven animations inside `@supports` are a candidate. |
| 2 | Static, network-inspired hero graphic | Decorative SVG (`aria-hidden`), local file or inline SVG, no animation loop; foreshadows the skills network. |
| 3 | Integration of the existing flashcard and Pomodoro applications into the interactive showcase | Per section 18, after source inspection. *Outcome:* Pomodoro, Task Tracker and Snake integrated in v0.4A (section 24); the flashcard application deferred until after the submission as a potential future enhancement (D-070). |
| 4 | Interactive skills-to-projects network | The signature feature as scoped in 17.3 (approved as a potential signature enhancement). |
| 5 | Enhanced professional experience timeline | Opportunity 4. |
| 6 | More sophisticated scroll-driven storytelling | Stretch goal. |

When any motion is introduced, the motion accessibility criteria are evaluated against the actual animations (RC-03, approved conditionally; `requirements.md` section 3.1).

---

## 18. Interactive application showcase (extension)

*Historical design (Phase 3). Implemented in a revised form by section 24 for the three static applications; the AI Flashcard application is not part of the current release and is deferred until after the academic submission as a potential future enhancement (D-070).*

The showcase is a **high-priority post-MVP extension**, not part of the MVP. Nothing here authorizes creating files or importing applications. The existing applications have **not been inspected**; their compatibility is unknown.

### 18.1 Integration options

| Option | Isolation | Fit | Assessment |
| --- | --- | --- | --- |
| Embed each app inside `index.html` | None: shared CSS, JavaScript, and DOM | Poor | Rejected: style and script conflicts; violates separation from essential functionality. |
| Embed apps in `<iframe>` on the portfolio page | Document isolation, but same origin | Fair | Not recommended: needs `frame-src 'self'` (CSP change), complicates accessibility, keyboard focus, and responsive sizing. |
| Separate repository per app, linked | Separate files and deployment; **same origin** on github.io | Good | Viable for apps with their own build or history; no origin isolation gained. |
| **Subdirectories in this repository, linked from a Showcase section (recommended)** | Separate files, CSS, JavaScript, and tests; **same origin** | Good | Recommended for small static apps: one deployment, relative links, independent code. |

**Important origin fact:** all GitHub Pages project sites of the account are served from `https://nihiladest.github.io`, so apps in subdirectories **and** apps in other repositories share the same origin, `localStorage`, and CSP `'self'` scope with the portfolio. Separate application documents and namespaced storage keys are **maintainability conventions that prevent accidental collisions; they are not security isolation.** Any script on the origin can read and change any storage key, and moving an app to a separate repository under the same `github.io` hostname does not change that. Real isolation would need a different origin (for example, a different hostname). Because the owner writes or reviews all code on the origin, this is acceptable for the planned apps; it is recorded in `security.md` section 6 and RR-4.

### 18.2 Recommended structure

```text
showcase/
├── flashcards/   index.html + own css/ js/ assets/ (and a README with provenance)
├── pomodoro/     index.html + own files
└── mini-game/    index.html + own files
```

- **Entry point:** a Showcase section in `index.html` (a new `h2`, a new navigation link, static cards reusing the project card component) rather than a separate `showcase/index.html` landing page. This keeps the single-page architecture (D-003) and avoids a separate page, which D-012 defers. A landing page can be added later if the number of apps grows.
- **Launch:** same-tab links (`showcase/pomodoro/`), with a description and technology list on the card. Each app has a visible "Back to portfolio" link to `../../` (relative).
- **Preview images:** owner-approved screenshots of the actual apps, never mockups presented as real.

### 18.3 Rules for each showcase app

| Concern | Rule |
| --- | --- |
| Paths | Only relative URLs; works under `/professional-portfolio/showcase/<app>/`; lowercase file names. |
| CSS and JavaScript | Self-contained in the app folder. Must not link the portfolio's `js/` modules. May copy design tokens for visual consistency; must not depend on `css/styles.css`. |
| Storage | Keys prefixed `professional-portfolio:showcase:<app>:`; defensive access; never read or write the portfolio's theme key unless intentionally sharing the theme (documented). Must not use cookies (NFR-13). |
| CSP | Each app's `index.html` carries its own meta CSP, at least as strict as the portfolio's. Apps with inline scripts, inline styles, `eval`, or third-party resources must be refactored or explicitly approved with a documented exception. |
| Build step | Preferred: plain static files. If an app requires a build (for example a framework app), commit only its built static output in the app folder, keep the build tool out of the portfolio's `package.json`, and document how to rebuild. This needs owner approval because it introduces build tooling (D-009). |
| Dependencies | No CDN or third-party runtime resources. Any library must be vendored locally with its license file, reviewed, and approved. |
| Accessibility | Keyboard operable, visible focus, reduced motion, labeled controls; the game must have keyboard controls and a pause. Each app gets its own accessibility notes. |
| Testing | Own Playwright spec file under `tests/e2e/showcase/` (smoke test: loads without console errors, back link works, storage keys namespaced). The portfolio's tests must not depend on the apps. |
| Ownership and licensing | The owner confirms authorship and the right to publish. Third-party code, assets, fonts, or sounds need compatible licenses and attribution. The repository has no license (D-020), so reuse rights for visitors are not granted. |
| Provenance | Each card and app README states accurately whether the app was developed **before** this course project or **during** it, and what was changed for integration. Previously developed apps are not presented as new final-project work. |

### 18.4 Incremental path

1. Owner shares each app's source; Claude inspects dependencies, build needs, storage, inline code, external resources, and licensing, and reports compatibility (no import).
2. Owner approves which apps to include and the requirements for the showcase (new requirements in `requirements.md`).
3. Add one app at a time in its own PR: app folder, app tests, then the Showcase section and navigation link.

The core portfolio needs no structural changes: the Showcase section is one more `<section>`; the nav gets one more link (which may justify navigation option B, section 12).

---

## 19. Deployment architecture

### 19.1 Configuration (to be enabled by the owner in Phase 7; not configured in this task)

| Setting | Value |
| --- | --- |
| Source | Deploy from a branch |
| Branch and folder | `main`, `/ (root)` |
| Jekyll | Disabled by a committed, empty `.nojekyll` file |
| HTTPS | "Enforce HTTPS" enabled (NFR-07) |
| URL | `https://nihiladest.github.io/professional-portfolio/` |
| Custom domain | None (deferred, D-012) |
| Pipeline | None: no GitHub Actions workflow (CI deferred, D-012; resolves OD-06 for the MVP, D-026) |

```mermaid
flowchart LR
    dev["Feature branch<br/>(Claude)"] -- "pull request" --> review["Owner review"]
    review -- "owner merges" --> main["main branch"]
    main -- "GitHub Pages build<br/>(static copy, no Jekyll)" --> site["https://nihiladest.github.io/<br/>professional-portfolio/"]
    site -- "HTTPS, cache up to about 10 min" --> visitors["Visitors"]
    owner["Owner"] -. "enables Pages, Enforce HTTPS<br/>(Phase 7)" .-> site
```

### 19.2 Why `.nojekyll`

Without it, GitHub Pages runs Jekyll, which ignores files and folders that begin with `_` or `.`, may process Markdown and front matter unexpectedly, and adds build time. With it, files are published exactly as committed, which matches the "no build step" decision (D-009) and keeps behavior identical between local testing and production.

### 19.3 Publication boundary (OD-17, approved by the owner, D-026)

With `main` and root as the source, committed files such as `docs/*.md`, `README.md`, `CLAUDE.md`, `tests/`, `package.json`, `playwright.config.js`, and `screenshots/` **may be reachable on the live site** even though the page never links or loads them (NFR-09 is about runtime loading only). Whether GitHub Pages serves a particular file depends on its build behavior and is not guaranteed either way. The rule is therefore simple: **treat all committed content as public through the repository and potentially through GitHub Pages**, and never rely on a file being unpublished.

| Option | Effect | Assessment |
| --- | --- | --- |
| **Publish `main` root and treat all committed content as public (approved)** | Docs, tests, and screenshots may be reachable at site URLs | Adds no new exposure: the repository is already public with full history. Simple; no pipeline. |
| Publish from `main` `/docs` folder | Only `docs/` is published | Would require moving the site into `docs/` and the documentation elsewhere; conflicts with the established structure. Rejected. |
| GitHub Actions workflow deploying only site files | Clean boundary | Introduces CI, which is deferred (D-012). Possible post-MVP improvement. |

Consequences the owner should know:
- Unlinked does not mean private. A screenshot or document committed by mistake is public in the repository and possibly on the site, and can be indexed by search engines.
- `robots.txt` cannot be used to discourage indexing: crawlers read it only at the origin root (`nihiladest.github.io/robots.txt`), which belongs to a different repository. Exclusion from search is not a security control anyway.
- `node_modules/`, `test-results/`, and `playwright-report/` must be ignored by Git (section 3.1); otherwise they would become public.

### 19.4 Hosting characteristics that affect the design

- **Subpath:** all URLs relative, no leading `/` (a root-relative `/css/styles.css` would resolve to `nihiladest.github.io/css/styles.css` and fail). Verified by T-A-22 under the test server's subpath.
- **Case sensitivity:** lowercase hyphenated file names; references must match exactly (NFR-14).
- **No custom headers:** security headers cannot be set; see `security.md` section 4.4.
- **Caching:** GitHub Pages sets a short cache lifetime (about 10 minutes at the time of writing). After a deployment, some visitors may briefly receive older files; manual cache-busting is not used in the MVP. Production verification (Phase 7) waits for the deployment to finish and uses a hard reload.

---

## 20. Requirements traceability and verification

Planned verification only. **No test has been written or run.** Test IDs refer to `requirements.md` section 7.

| Design element (section) | Requirements | Planned verification |
| --- | --- | --- |
| Static content in `index.html`; enhancement-only JavaScript (2.3, 8) | FR-04.3, FR-14, NFR-11 | T-A-06, T-A-15 (JavaScript disabled and script blocked); T-R-05 |
| Head order, meta CSP, relative paths (6.1, 19.4) | NFR-09, NFR-10, NFR-14 | T-A-19 (all requests same-origin), T-A-20 (no inline code), T-A-22 (subpath) |
| Module isolation in `main.js` (6.3) | NFR-11 | Console-error check in every automated test; T-A-15 |
| Landmarks, single `h1`, heading levels, skip link (10) | FR-01.3, NFR-04.6, NFR-12, WCAG 1.3.1, 2.4.1 | T-A-01, T-A-18, T-M-06 |
| Section ids and navigation labels (10.2, 12) | FR-10, NFR-12 | T-A-11, T-M-01 |
| Wrapping mobile navigation (12.1) | FR-11.1–FR-11.3, NFR-01 | T-A-12 (320 and 375 px), T-A-17, T-M-02 |
| Sticky header with `scroll-padding-top`; static on mobile (12.2) | FR-10.3, NFR-04.5 | T-A-11 (heading not obscured), T-M-01 |
| Project card contract (13.1) | FR-04, FR-05 | T-A-03, T-A-04, T-M-01 |
| `data-category` format and pruning (13.2, F-1) | FR-04.2, FR-06.2 | T-A-03, T-A-05 |
| Filter behavior F-2 to F-10 (13.4) | FR-06, FR-07, FR-15 | T-A-05, T-A-06, T-A-07, T-A-16, T-M-04 (NVDA or Narrator) |
| Theme tokens and contrast (9.2) | FR-08.3, NFR-05, NFR-04.4 | T-T-02 (contrast checker, both themes, including focus ring) |
| `theme-init.js` and theme toggle (14) | FR-08, FR-09 | T-A-08, T-A-09, T-A-10, T-A-21; manual flash check in three engines (Phase 6, recorded as observed) |
| Responsive grid and overflow rules (16) | NFR-01, WCAG 1.4.4, 1.4.10, 1.4.12 | T-A-17 (seven widths), T-M-08 (200% zoom, text spacing) |
| Type scale: paragraph and list text 16 px, secondary labels 14 px (9.3) | NFR-12 (as clarified by RC-02) | T-A-23 (computed font sizes) |
| Meta CSP including Trusted Types (6.1; `security.md` 4) | NFR-09, NFR-10 | SC-01 and SC-01a checks in `security.md` section 9 (per-engine results; enforcement not claimed before testing) |
| Hardened local test server (3.1; `security.md` 8.3) | NFR-14 | SC-16 negative tests (traversal, dotfiles, non-site paths, loopback binding) |
| Reduced-motion handling (9.5) | NFR-03 (design target) | Manual check with the OS reduced-motion setting; Playwright `reducedMotion: 'reduce'` emulation |
| Contact and résumé (15.4) | FR-12, FR-13 | T-A-13, T-M-03, T-A-14, T-R-02 |
| Same-tab external links (15.5) | FR-12.6 | T-A-13 |
| No web fonts, no third-party resources, small JS (9.3, 3.3) | NFR-06, NFR-09 | T-T-03 (Lighthouse mobile median of three on the deployed URL), T-A-19 |
| GitHub Pages configuration (19) | NFR-07, NFR-14 | T-M-07 (HTTPS and redirect on the live site), T-A-22; production verification in `testing.md` |
| Browser matrix (Chromium, Firefox, WebKit; desktop Chrome, Edge, Firefox) | NFR-02 | Automated suite in three engines; T-M-05; desktop Safari recorded as not verified unless tested (I-02) |
| Accessibility checklist overall | NFR-03 | T-M-06 (per-criterion manual results); Lighthouse accessibility for information only (T-T-01). No conformance claim. |

Security controls and their verification are traced in `security.md` section 9.

---

## 21. Requirement clarifications and owner decisions

### 21.1 Requirement clarifications

Proposed in the first version of this design; the owner's decisions from the Phase 3 review (D-026) are recorded here.

| ID | Requirement | Issue | Clarified wording | Owner decision |
| --- | --- | --- | --- | --- |
| RC-01 | US-02 acceptance criteria | "Education and experience are reachable by one navigation link" can be read as one link for both. The approved layout places Education in About and Experience in its own section, so each has its own link. | "Education and experience are each reachable by a single navigation link (one activation)." | **Approved and applied** to `requirements.md` (US-02, traceability for FR-02). |
| RC-02 | NFR-12 "body text is at least 16 CSS px" | Tags, eyebrows, and footer metadata are designed at 14 px (0.875rem). | "Paragraph and list text is at least 16 CSS px; secondary labels (technology tags, eyebrow text, footer metadata) are at least 14 CSS px." | **Approved and applied** to `requirements.md` (NFR-12; new planned test T-A-23). |
| RC-03 | NFR-03 section 3.1 (future) | Motion accessibility criteria only matter if animated enhancements are added. | Evaluate the motion criteria made applicable by the actual animations (at minimum 2.2.2 and 2.3.1) when they are authorized. | **Approved conditionally**; recorded in `requirements.md` section 3.1; no change to the MVP criteria. |

### 21.2 Design decisions

| # | Decision | Outcome (owner, Phase 3 review, D-026) |
| --- | --- | --- |
| 1 | Palette and added border/hover tokens (OD-01) | Approved |
| 2 | Section names equal navigation labels | Approved |
| 3 | Theme: OS default via CSS, defensive storage, external `theme-init.js` (OD-08) | Approved |
| 4 | Native system fonts and reusable CSS design tokens | Approved |
| 5 | Modular JavaScript: `main.js` entry plus theme and project-filter modules | Approved |
| 6 | Dependency-free `node:http` server for local development and testing | Approved, with the hardening in `security.md` section 8.3 |
| 7 | Mobile navigation: wrapping links, no JavaScript | Approved |
| 8 | Static HTML project cards and progressive enhancement | Approved |
| 9 | GitHub Pages from `main` root with `.nojekyll`; all committed content treated as public (OD-06, OD-17) | Approved |
| 10 | Restrictive meta CSP (OD-07) | Approved, with Trusted Types directives added as defense in depth (OD-18) |
| 11 | Interactive skills-to-projects network | Approved as a potential signature enhancement; priority 4 in section 17.4 |
| 12 | Interactive showcase section with independently maintained app subdirectories | Approved as the extension approach; flashcard and Pomodoro integration is priority 3 |

All outcomes take effect when the owner merges PR #3. None authorizes implementation.

---

## 22. Multi-page architecture (D-030)

**Status:** owner-directed architectural change, 2026-12-06, made after the owner previewed the implemented v0.1 single page locally. Effective when the owner merges PR #4. It supersedes the single-page decision D-003 and the parts of sections 2.3, 3.2, 10, 11, 12, and 15.4 noted there. Everything else in this document, including the visual identity (section 9), progressive enhancement (section 8), theme design (section 14), extensibility (section 17), showcase (section 18), and deployment (section 19), still applies.

### 22.1 Rationale

The owner wanted the portfolio to work as a complete professional website rather than a one-page online résumé: a short Home page that previews the most important information, and dedicated pages with room to grow (project case studies, a fuller experience history, certifications later). The owner kept the palette, typography, background grid, card styling, spacing, and scrolling experience of v0.1 and asked that they be preserved.

What does **not** change: static HTML, CSS, and vanilla JavaScript; no framework, build step, backend, database, or client-side routing; ordinary HTML pages and links; GitHub Pages from `main` root; progressive enhancement; the meta CSP with Trusted Types on every page; no inline code.

### 22.2 Site map and files

```text
professional-portfolio/
├── index.html                    # Home
├── projects/
│   ├── index.html                # Projects: full collection, cards, filter (Iteration 2)
│   ├── linux-firewall/index.html         # Case study (slugs renamed in Iteration 2; were project-1 to project-3)
│   ├── aws-cloud-networking/index.html
│   └── ai-assisted-portfolio/index.html
├── skills/index.html             # Skills, including certifications and training
├── experience/index.html         # Experience
├── about/index.html              # About & Contact (contact block at about/#contact)
├── css/styles.css                # One shared stylesheet for every page
├── js/                           # Iteration 2: theme-init.js, main.js, modules/ (shared by every page)
├── assets/icons/favicon.svg
└── tests/support/static-server.js
```

- **Folder URLs** (`projects/`, `skills/`) instead of `.html` file names: clean URLs that do not change if the implementation changes. GitHub Pages serves a folder's `index.html` and redirects a folder URL without its trailing slash to the slash form; the local server does the same (section 22.7).
- **Case study slugs** were placeholders (`project-1` to `project-3`) in Iteration 1 and were renamed in Iteration 2 to `linux-firewall`, `aws-cloud-networking`, and `ai-assisted-portfolio` (the slugs suggested in `portfolio-content.md`). The local server's allow-list covers any `index.html` below `projects/`, so it needed no change; the old URLs now return 404. Renaming a slug means renaming its folder and updating the links that point to it (Home featured cards, the Projects card); all are relative.
- **A future Showcase** fits as `showcase/index.html` plus one navigation link and, if wanted, a Home preview section. Comments in the markup mark both places. No restructuring is needed.

### 22.3 Shared page template

Every page has the same document head and shell:

1. `<meta charset>`, then the approved meta CSP as the second element (`security.md` section 4.2), then the referrer meta, viewport, page-specific `<title>` and description, `color-scheme`, the shared stylesheet, and the favicon. In Iteration 2, `js/theme-init.js` (before the stylesheet) and `js/main.js` (module) are added to every page's head in the same positions.
2. Skip link → `header` (brand, primary `nav`, hidden theme button) → `main#main` → `footer`.
3. Exactly one `h1` per page; headings never skip levels.

**Relative paths by depth.** Pages reference shared files relative to their own location: root page `css/styles.css`; one level down (`projects/`, `skills/`, `experience/`, `about/`) `../css/styles.css`; case studies `../../css/styles.css`. No root-relative (`/…`) URLs, so the site works under `/professional-portfolio/` on GitHub Pages and locally.

**Duplication, and why it is accepted.** Without a build step, server-side includes, or JavaScript-rendered content (all excluded: D-009, D-004, FR-14), the header and footer markup is repeated in each HTML file. This is the standard cost of a static multi-page site. It is limited by keeping the shell small, by having one shared stylesheet and (from Iteration 2) one shared set of scripts, and by keeping Home's previews short so content is maintained mainly on its own page. Consistency across pages is checked by planned test T-A-25. If the number of pages grows substantially, a build step or static-site generator could be reconsidered; that would need owner approval (D-009).

### 22.4 Navigation

- Global navigation, identical on every page: **Projects, Skills, Experience, About & Contact** (`requirements.md` FR-10, revised by RC-05). Each label equals the `h1` of the page it loads (NFR-12). *Superseded (D-030 as first implemented): the list began with a Home link; the owner removed it as redundant with the brand link (D-031).*
- **Current page:** `aria-current="page"` on the matching link (Projects on case study pages), shown with a heavier weight and a 3 px accent bar under the link, so it is not indicated by color alone. On Home no navigation link is current; the brand link carries `aria-current="page"` (no visual change).
- **Brand:** the owner's name and mark are one link to Home on every page and the primary way back to Home; its accessible name ends with ", home".
- **Responsive behavior** unchanged from section 12 option A: wrapping links, no JavaScript, 44 × 44 px targets, header sticky from 48em.
- **Breadcrumb and back link** on every non-home page; see section 22.8 (originally only on case study pages, with an "All projects" link, D-030).
- **Showcase and theme control:** no Showcase link until the showcase exists; a comment reserves its position after About & Contact. The hidden theme button keeps its place at the end of the header. With four links instead of five, the desktop header has room for both.

### 22.5 Pages

| Page | Content | Notes |
| --- | --- | --- |
| Home (`index.html`) | 1. Introduction and Profile card (unchanged hero). 2. Featured projects (cards with title, summary, technologies, and a case study link). 3. Skills highlights (one card listing the skill areas). 4. Experience highlights (most recent role). 5. About me and contact invitation. 6. Footer. | Featured projects come immediately after the introduction. Every section has a "View all …" link to its page. Calls to action link to `projects/` and `about/#contact`. A comment marks where a Showcase preview can be inserted. |
| Projects (`projects/`) | Hidden filter group (Iteration 2), full project cards with `data-category`, native `<details>` quick details, and a case study link | The card contract of section 13 applies; card titles are `h2` because they sit directly under the page `h1`. |
| Case study (`projects/<slug>/`) | Breadcrumb, title, summary; a "Project facts" card (role, timeframe, categories, technologies); sections Overview, Problem, Architecture (with a reserved diagram area), Implementation, Results, Lessons learned; back link | FR-16. Diagrams only if owner-approved and public-safe, as local images with alt text. |
| Skills (`skills/`) | Six category cards: Cybersecurity, Networking, Systems administration, Cloud computing, Programming and scripting, Digital forensics (`data-skill-category` kept for the future skills network); a Certifications and professional training section | Certifications: a commented entry template and an empty list hidden by CSS while empty. No credential is listed until the owner supplies it; the section is removed at release if still empty. |
| Experience (`experience/`) | An ordered list of position cards (type, role, organization, dates, responsibilities, technologies) and a Professional development section | `ol.experience-timeline` leaves room for the timeline enhancement (section 17). |
| About & Contact (`about/`) | Biography, interests and motivations, education (approved content), career direction; a Contact card (`#contact`) with approved links only; a commented place for an optional photograph and the conditional résumé link | Contact entries stay plain text until each destination is approved (FR-12); the résumé link appears only under FR-13. |

### 22.6 Theme and scripts across pages (Iteration 2)

The theme preference is stored under one origin-wide key (`professional-portfolio:theme`, section 14), so a choice made on any page applies on every page of the site once `theme-init.js` is included in each page's head. All pages load the same `js/main.js`; the project filter module returns early on pages without a `[data-component="project-filter"]` root, so no page-specific script files are needed. Cross-page persistence is planned test T-A-26.

### 22.7 Local server

The development server's allow-list (`security.md` section 8.3) now names the page folders explicitly: it serves `index.html` at the root, only files named `index.html` inside `projects/`, `skills/`, `experience/`, and `about/` (and their subfolders), and any known file type inside `css/`, `js/`, and `assets/`. A folder URL with a trailing slash maps to its `index.html`; without it, the server redirects (301) to the slash form, as GitHub Pages does, so relative links resolve the same way locally and in production. A new page folder must be added to the allow-list deliberately.

### 22.8 Breadcrumbs, parent links, and browser history (D-031)

Three different mechanisms answer three different questions; the site uses the first two and deliberately not the third.

| Mechanism | Question it answers | Implementation | Works without JavaScript and on direct entry |
| --- | --- | --- | --- |
| **Breadcrumb** | Where am I in the site's hierarchy, and how do I jump to any ancestor? | At the top of every non-home page, inside the page header: `<nav aria-label="Breadcrumb"><ol>` from Home to the current page. Ancestors are links; the last item is a link to the current page with `aria-current="page"` (the common accessible pattern). Separators are drawn in CSS, so nothing extra is announced. | Yes: fixed relative links |
| **Parent (back) link** | What is the one obvious "go up" action from here? | At the end of every non-home page, in a `.page-back` band above the footer: "Back to home" (Projects, Skills, Experience, About & Contact) or "Back to projects" (case studies), with a drawn back arrow. An ordinary link to the parent page's folder. | Yes: fixed relative link |
| **Browser history** (`history.back()`) | Where was I before this page? | **Not used.** The visitor's Back button already provides it. A scripted "back" would fail without JavaScript, would leave the site if the visitor arrived from a search engine or another website, and would do nothing on a first page view. | No |

**Placement rationale:** the breadcrumb sits at the top for orientation; the parent link sits at the end, where a visitor who finished reading needs a next step, so the two do not compete visually. Both use existing styles (breadcrumb text size, the `.text-link` component), so no new colors or tokens were added.

**Extensibility:** the breadcrumb is a plain ordered list whose length is the page depth, so deeper pages (for example a future `showcase/flashcards/` page: Home / Showcase / Flashcards) add one item and one `../` per level. The parent link always points one level up.

### 22.9 Project keyword search (Iteration 2, D-032)

Designed in Iteration 1; **implemented in Iteration 2** as described here, with the differences listed in section 22.10. **Superseded by section 22.11 (D-037)** after owner acceptance testing: this design searched summaries and matched substrings, which produced incidental matches. Kept as the design history. Requirement FR-17.

- **Placement and markup:** inside the existing hidden `[data-component="project-filter"]` group on the Projects page, above the category chips, so one `hidden` attribute still hides every enhancement control until the module is ready. A `role="search"` wrapper holds a `<label for="project-search">Search projects</label>`, an `<input type="search" id="project-search" autocomplete="off" spellcheck="false">`, and a `<button type="button">Clear search</button>`. No `<form>` element (nothing is submitted; the CSP also sets `form-action 'none'`), so Enter never reloads the page. A `<p>` for the no-results message, `hidden` by default, follows the project list. The existing `role="status"` element announces counts for both search and category.
- **Module:** search extends `js/modules/project-filter.js` (no new module or dependency). On init it reads each card once and builds an in-memory list of `{ card, text }`, where `text` is the lower-cased `textContent` of the card's title, summary, technology list, and categories line, joined by spaces. The static cards remain the only source of content (D-004).
- **Matching:** `query.trim().toLocaleLowerCase()` split on whitespace into keywords; a card matches if `text.includes(keyword)` for every keyword (AND). Plain substring checks only: no regular expression is built from visitor input, which also avoids regular-expression denial of service. Fuzzy matching and autocomplete are deferred.
- **Combination with categories:** one `applyFilters()` function computes visibility as *category matches* AND *query matches* and sets the `hidden` attribute on each card; the chip handler and the `input` handler both call it, so neither undoes the other.
- **Status and announcements:** the visible count updates immediately; the text written to the status region is debounced (about 500 ms after typing stops) so screen readers are not flooded. Message forms: `Showing N of T projects` with `matching "<query>"` and/or `in <Category>` appended as applicable. The query is inserted only with `textContent`.
- **No results:** the no-results paragraph is shown ("No projects match your search. Clear the search or choose All.") and the status announces zero matches. Focus stays in the search field.
- **Clear:** the Clear button empties the field, re-applies the category, hides the no-results message, announces the new count, and moves focus back to the field. The native search-field clear (Escape) is handled through the same `input` event.
- **Progressive enhancement:** without JavaScript, or if the module fails, the group stays hidden and every card is visible (FR-14, FR-17.8). The query is not stored, not added to the URL, and never sent anywhere (NFR-13).
- **Tests (planned):** T-A-27 to T-A-29 and updated T-A-16, T-M-04 (`requirements.md` section 7).

### 22.10 Iteration 2 implementation (v0.2)

What was actually built in Iteration 2, and where it differs from the earlier design. Decisions D-033 to D-036.

**Scripts on every page.** Every page's `<head>` now loads `js/theme-init.js` (classic, before the stylesheet) and `js/main.js` (module, after the favicon), with `../` prefixes by depth, exactly as sections 6.1 and 22.3 specified. `main.js` imports `modules/theme-toggle.js` and `modules/project-filter.js` and starts each in its own `try`/`catch`. No new dependency, no inline code, and the CSP is unchanged.

**Appearance control (D-034, FR-08.5).** A segmented group (`role="group"`, accessible name "Appearance") of three native toggle buttons, Light, Dark, and System, replaces the single toggle of section 14.4, at the end of the header on every page and `hidden` until the module has attached its handler.

| Mode | `<html data-theme>` | `localStorage["professional-portfolio:theme"]` | Colors |
| --- | --- | --- | --- |
| System (default) | absent | absent (key removed) | CSS `prefers-color-scheme`, follows OS changes live |
| Light | `light` | `light` | light tokens |
| Dark | `dark` | `dark` | dark tokens |

- `theme-init.js` is unchanged in purpose: it applies a stored `light` or `dark` before first paint and ignores anything else.
- The module marks the active mode with `aria-pressed`, writes or removes the key inside `try`/`catch` (if storage is blocked, the mode applies to the current page view only), and listens for the `storage` event so other open tabs stay in step.
- Visible text labels appear from 64em; below that the buttons show icons, and the text stays as the accessible name. The pressed option uses the accent fill and a heavier weight. Targets are 40 × 40 px inside the group (above the 24 px minimum of FR-11.2).
- The header now wraps (`flex-wrap`), so at narrow widths the control moves to its own row under the navigation instead of overflowing.

**Search and filter (FR-06, FR-07, FR-15, FR-17).** *Superseded by section 22.11 after the owner's acceptance review; this is what the first v0.2 commit built.* Implemented as section 22.9 describes, with these differences:

1. **Derived category buttons (D-036).** Each card keeps `data-category` (slugs) and its visible categories line marks each label, for example `<span data-category-label="cloud">Cloud</span>`. At start the module collects the slugs in document order, validates them with the fixed pattern `^[a-z][a-z0-9-]*$`, takes each label from the card, and creates one `<button class="chip" aria-pressed="false">` per category with `createElement` and `textContent`. Only categories that some project uses can therefore appear (FR-06.2).
2. **One state, one update function.** State is `{ category, query }`; the chips, the search field, Clear search, and "Reset search and filters" all call `applyFilters()`, which sets `hidden` on each card, `aria-pressed` on each chip, the no-results message, and the status.
3. **Status from initialization.** The visible `role="status"` paragraph reads "Showing all 3 projects" from start (written while the group is still hidden). Chip, clear, and reset actions update it at once; while typing, the cards update at once and the status text 400 ms after the last keystroke.
4. **Reset.** A "Reset search and filters" text button (a real `<button>`) clears the query, selects All, and returns focus to the search field. Clear search keeps the category.
5. **No results.** A dashed message below the list: "No projects match the current search and category. Try other keywords, choose All, or reset the search and filters."

**Conceptual diagrams.** The firewall and AWS case studies have architecture diagrams built from nested HTML lists styled by CSS (`.diagram`, `.diagram-node`, `.diagram-zone`, `.diagram-link`). Containment shows network zones (VM inside host connection, container inside bridge; subnets inside the VPC). They need no image request (so `img-src 'self'` is not involved), follow the theme tokens, reflow to 320 px, and read as nested lists to assistive technology and without CSS. Captions state that they are conceptual and contain no real addresses or identifiers. The portfolio case study has no diagram; its architecture is short enough to state in text.

**Content.** All placeholders were replaced from `portfolio-content.md` (D-033). The Experience page's Professional development section and the Skills page's certifications section were removed because no content was supplied; the Skills page keeps the certification markup as an HTML comment template.

### 22.11 Title search, Include tags, and year filter (owner acceptance review, D-037)

**Why it changed.** During independent acceptance testing of v0.2 the owner searched "AI" and got both the portfolio and the Linux firewall project: the first implementation (sections 22.9 and 22.10) matched plain substrings across title, summary, technologies, and categories, so "ai" matched inside "cont**ai**ner". The search worked as specified, but the specification was broader than the owner intended. The owner also simplified the interface by removing the category buttons. Requirements RC-07 (FR-17 revised; FR-06 and FR-07 superseded).

**Markup (Projects page, inside the existing hidden `[data-component="project-filter"]` group).** A `role="search"` wrapper with the "Search project titles" label and field, a Clear search button, a hint, an "Include tags" checkbox, and a "Year" `<select>` with a static "All years" option; below it the `role="status"` count and a "Reset search and filters" button. The no-results paragraph follows the list. Each card now shows its timeframe as `<span class="project-timeframe"><time datetime="2026-11">November 2026</time></span>` (Fall 2026 uses `datetime="2026"`), the same value as on its case study. Category labels stay on the cards (`data-category-label`) and on the case studies; the `data-category` attribute is kept as metadata for future use.

**Index (built once at start from the static cards).** For each card: title tokens; tag tokens from the technology list and the category labels; the year, the first four digits of the timeframe's `datetime`. Year options are created with `createElement` and `textContent`, one per distinct year, newest first.

**Tokenizing.** `toLocaleLowerCase()`, then split on the fixed pattern `/[^\p{L}\p{N}]+/u` (any run of non-letters and non-digits). The same function tokenizes the query, so "AI-Assisted", "aws-vpc", "node.js", and "secure,cloud" behave predictably.

**Matching.** Every query term must match one searchable token: terms of one or two characters by equality with a whole token, longer terms by `token.startsWith(term)`. Titles only by default; titles plus tags when Include tags is checked. This is deliberately simple and predictable; one consequence is that "port" matches both "Port Forwarding" and "Portfolio" (a word-prefix match, as the owner's rules specify), while "port forwarding" narrows to the firewall project.

| Query | Include tags off | Include tags on |
| --- | --- | --- |
| `AI`, `ai` | AI-Assisted Professional Portfolio | same |
| `fire` | Linux Firewall & Port Forwarding | same |
| `JavaScript` | none (no-results message) | AI-Assisted Professional Portfolio |
| `security` | none (not in any title) | Linux Firewall, AWS VPC (category label) |
| `nginx` | none | Linux Firewall |

**State and update.** One state `{ query, includeTags, year }`; the field (`input`), checkbox and select (`change`), Clear, and Reset all call the same `applyFilters()`. Clear keeps tags and year; Reset restores all three defaults; both focus the field. Status text forms: "Showing all N projects"; "Showing X of N projects matching “q” in titles" or "… in titles and tags"; "… from 2026". Typing updates cards at once and the status 400 ms later.

**Extensibility.** A new project with a new year adds a year option automatically; new technologies or categories become searchable when they are written on the card. Nothing else needs editing.

**Unchanged:** progressive enhancement (controls hidden until initialized, all cards visible without JavaScript), safe DOM APIs, CSP, no dependency.


## 23. v0.3 visual redesign: Twilight and Sunset (D-040, D-041)

**Status:** implemented in Phase 5, Iteration 3, pending the owner's review of the v0.3 pull request. Effective when the owner merges it. Supersedes the visual identity of section 9.1 and 9.2 (palette), the theme behavior of sections 14.1 and 22.10 (System as default), and the "no animation" statement of section 9.5. Sections 17.1 to 17.4 (extension principles and priorities) are followed, not changed. Everything else, including the static multi-page architecture, search, navigation, CSP, and deployment design, is unchanged.

### 23.1 Direction

The owner judged v0.2 functionally solid but visually too minimalist and template-like, and asked for a cinematic, editorial identity with atmospheric backgrounds, layered textures, and tasteful motion, while keeping the site suitable for recruiters and hiring managers: "architectural simplicity must not be confused with visual simplicity". No framework, build step, dependency, font download, or CSP exception was added. Stereotypical hacker imagery, Matrix effects, heavy neon, and stock graphics are avoided; every decorative asset is original.

- **Twilight** (default): near-black midnight navy, cyan-green accent used sparingly for illumination (edge highlights, lit nodes, focus), cool desaturated light-blue text, stippled and halftone transitions, fine particles, topographic contour lines. The page stays genuinely dark; no large bright surfaces.
- **Sunset**: warm parchment and sand surfaces, terracotta, dusty rose, and peach washes, film grain behind content, a low sun over layered ridgelines on the hero, and serif display headings for an editorial, slightly nostalgic character. No white surfaces, no green, no striped synthwave sun.

### 23.2 Theme model

| Situation | `<html data-theme>` | Stored value (`professional-portfolio:theme`) | Appearance |
| --- | --- | --- | --- |
| First visit, no JavaScript, or storage blocked | absent | none | **Twilight** (CSS default on `:root`) |
| Explicit Twilight | `twilight` | `twilight` | Twilight |
| Explicit Sunset | `sunset` | `sunset` | Sunset |
| Explicit System | `system` | `system` | Sunset if the OS prefers light, otherwise Twilight; follows OS changes live |
| v0.2 value `dark` / `light` | `twilight` / `sunset` | rewritten once to `twilight` / `sunset` | Twilight / Sunset |
| Any other stored value | absent | ignored | Twilight |

- `js/theme-init.js` (classic script before the stylesheets) maps legacy values and sets the attribute before first paint; `js/modules/theme-toggle.js` renders `aria-pressed`, writes the choice, migrates legacy values, follows the `storage` event for other tabs, and adds a short-lived `theme-changing` class so a deliberate switch crossfades colors (no-preference only, never on load).
- The `<meta name="color-scheme">` now reads `dark light`; the CSS `color-scheme` property on `:root` decides the final value per theme.
- Sunset tokens appear twice in `styles.css` (for `[data-theme="sunset"]` and for `[data-theme="system"]` inside `prefers-color-scheme: light`), the same accepted duplication as section 14.2.

### 23.3 Tokens and calculated contrast

Starting values from the owner; adjusted values are marked. Ratios are calculated with the WCAG 2.x formula from the hexadecimal values (design calculations).

| Token | Twilight | Sunset |
| --- | --- | --- |
| `--color-bg` | `#080D16` | `#E4D5C2` |
| `--color-surface` | `#101C2C` | `#EEE3D4` (added: parchment, lighter than the background, not white) |
| `--color-surface-raised` | `#16313C` | `#F3EADF` (added) |
| warm tone (decorative bands, washes) | — | `#D8B29D` |
| `--color-text` | `#DCE8ED` | `#382820` |
| `--color-text-muted` | `#9EB4C5` | `#5C4438` (adjusted from `#654C40`: 4.05:1 on `#D8B29D` → 4.61:1) |
| `--color-accent` (text, links, focus ring) | `#39C5B5` | `#723A25` (adjusted: `#99563D` as text is 3.89:1 on the background) |
| `--color-accent-fill` (buttons, selected option) | `#39C5B5` | `#99563D` (owner's terracotta) |
| `--color-on-accent` | `#080D16` | `#F7EFE5` |
| `--color-border-strong` (control boundaries) | `#5F7E94` (added) | `#7E6152` (added) |
| decorative only | glow `rgb(57 197 181 / .35)`, `#2A6F86` | dusty rose `#B47E76`, peach `#E3B79B` |

| Combination | Twilight | Sunset | Requirement |
| --- | --- | --- | --- |
| Text on background / surface / raised | 15.57 / 13.73 / 10.92 | 9.78 / 11.10 / 11.82 (7.22 on `#D8B29D`) | 4.5 |
| Muted text on background / surface / raised | 9.07 / 7.99 / 6.36 | 6.24 / 7.09 / 7.54 (4.61 on `#D8B29D`) | 4.5 |
| Accent text on background / surface / raised | 9.10 / 8.03 / 6.39 | 6.22 / 7.06 / 7.52 (4.59 on `#D8B29D`) | 4.5 |
| On-accent text on accent fill (hover fill) | 9.10 | 4.91 (6.72 on `#7F432D`) | 4.5 |
| Strong border on background / surface / raised | 4.54 / 4.00 / 3.18 | 3.92 / 4.46 / 4.74 | 3.0 |
| Focus ring (accent) on background | 9.10 | 6.22 | 3.0 |

Rule kept from section 9.2: text uses only text, muted, accent, or on-accent tokens; dusty rose, peach, glow, and texture colors never carry text. A rendered check (section 23.10) found no text element below its threshold in either theme, treating gradients as their base colors.

**Typography:** system fonts only. Display headings use `--font-display`: the sans stack in Twilight, a system serif stack in Sunset. The hero name grows to 5rem; section titles use a fluid `clamp()`; small uppercase monospace labels carry the technical character.

### 23.4 Motion architecture

| Piece | File | Behavior |
| --- | --- | --- |
| Pre-hidden state and failsafe | `css/motion.css` | Under `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)`, `[data-reveal]` starts at opacity 0 with a `reveal-failsafe` animation that shows it after 1.5 s. Pre-hiding in CSS avoids a flash of content that disappears and then animates in. |
| Reveals and stagger | `js/modules/reveal.js` | Adds `motion-ready` (cancels the failsafe), sets `--reveal-index` per child of `[data-reveal-group]` through the CSSOM, and adds `is-revealed` once per element via `IntersectionObserver` (`threshold 0.08`, bottom margin −8%). Variants: up (default), `left`, `right`, `fade`, `photo`. Delay = index × 70 ms, capped at index 8. |
| Opt-outs | `reveal.js` | Adds `motion-off` (everything visible) under reduced motion, without `IntersectionObserver`, when nothing is marked, or when it starts later than 1.3 s (the failsafe has then already shown content). Turning reduced motion on mid-visit reveals all and stops. |
| Safety nets | `reveal.js` | `focusin` reveals the focused element's hidden ancestor; `beforeprint` reveals all; the first search or filter interaction reveals every card and enables `.results-animate`, a 320 ms entrance replayed whenever a card is shown again. |
| Hero parallax | `js/modules/hero-parallax.js` | Writes `--hero-progress` (0–1) on the hero from passive scroll events, batched in `requestAnimationFrame`, only while the hero intersects the viewport and only under no-preference; removed when reduced motion is turned on. |
| Hover and controls | `css/motion.css` | Cards rise 2–4 px with transform; borders and an accent glow change for everyone (not motion). Buttons, inputs, and theme options transition colors; focus rings on inputs get a soft glow. |
| One-time hero drawing | `css/motion.css` | The Twilight network lines draw once (2.4 s, `pathLength="1"`), lit nodes fade in, the Sunset sun rises; nothing loops. |

Animated properties are opacity and transform (plus `stroke-dashoffset` and `clip-path` on decorative SVG and future photographs). `main` uses `overflow-x: clip` so horizontal entrance offsets never cause horizontal scrolling while sticky panels keep working. The global reduced-motion rule from v0.1 still shortens any remaining transition.

### 23.5 Home hero composition

Four layers inside `section.hero` (`data-component="hero-parallax"`): (1) a particle field (CSS mask with `particles.svg`, fading toward the text); (2) the inline SVG artwork in three `svg.hero-layer` elements, `aria-hidden`, each containing a Twilight group (orbit ellipses and a sweep line; network edges; nodes with three lit nodes using an SVG blur filter) and a Sunset group (gradient sun with rings; two ridgelines; a near ridge and a halftone dot field), switched with `--show-twilight` and `--show-sunset`; (3) the content, with a translucent, blurred profile panel lit on its top edge; (4) a stippled halftone strip that dissolves the hero into the next section. The artwork is masked toward the text column so it never sits behind body copy at full strength; on phones it shrinks to a faint corner composition.

### 23.6 Page-specific design

| Page | Treatment |
| --- | --- |
| Home | Hero above; numbered sections (01–04) with different backgrounds: featured work on a raised tint with stretched cards and project motifs; skills as icon tiles beside the copy over contour lines; experience highlight on a deep band with a side glow and an accent rule; a closing band with particles and a horizon glow. |
| Projects | Contour-line page header; search panel as a translucent card; cards with an abstract motif header (firewall, cloud, layered windows), staggered entrances, hover elevation. |
| Case studies | "Blueprint" header (the only page type with a grid, plus faint contours); numbered sections with dividers; Project facts panel sticky from 64em; the diagram in a dotted plan-like panel with corner marks and lit node borders. Diagram content and captions unchanged. |
| Skills | Particle header; one, two, then three columns with independent card heights; icon, title, divider, and an accent tick on each card; a bordered note. |
| Experience | Strata-line header; vertical timeline with a fading rail, milestone markers, decorative years (from 64em), and date chips; dates stay after role and organization in the DOM. |
| About & Contact | Editorial washes in the header; numbered sections, a larger lead paragraph, the career direction as a highlighted statement; sticky contact card with a lit edge. |

Every page header has a different backdrop, so the v0.1 grid is no longer repeated on every page.

### 23.7 Reusable components added

`.project-visual[data-motif]`, `.skill-area`, `.skill-card-head` with `.skill-icon`, `.timeline-item` / `.timeline-marker` / `.timeline-year` / `.entry-dates`, `.editorial-section` / `.editorial-index` / `.editorial-lead` / `.editorial-quote`, `.case-section` / `.case-index`, `.diagram-feature`, `.split-feature`, `.eyebrow-index`, band variants (`.band-featured`, `.band-contours`, `.band-raised`, `.band-closing`), header variants (`.hero-contours`, `.hero-particles`, `.hero-lines`, `.hero-editorial`, `.hero-blueprint`), and the photograph components in 23.8. Data attributes: `data-reveal`, `data-reveal-group`, `data-component="hero-parallax"`.

### 23.8 Photography strategy

Owner photographs and freely licensed atmospheric photographs may come later. Components are ready (`.media-figure`, `.media-split`, `.media-split-reverse`, `.media-crossfade`, `data-reveal="photo"`, theme-dependent `--photo-filter`) and a markup template is commented in `about/index.html`, but nothing renders without an approved image. Organization, licensing, credits, optimization, and alternative-text rules are in [`image-guidelines.md`](image-guidelines.md).

### 23.9 Accessibility and performance considerations

- Content order, headings, landmarks, and accessible names are unchanged; decorative SVG is `aria-hidden` and non-focusable; icons repeat no text; no generated CSS text is used.
- Focus indicators are unchanged (accent outline with offset) and meet 3:1 in both themes.
- Motion criteria of `requirements.md` section 3.1 (RC-08) are met by design: no automatic motion over five seconds, no flashing, scroll effects off under reduced motion.
- Performance: two extra small stylesheets and two small modules (render cost not yet measured with Lighthouse); SVG assets total about 33 KB uncompressed (`contours.svg` 27 KB is the largest); textures are masks or backgrounds rather than DOM nodes; the fixed grain layer is a single tiled background; `backdrop-filter` is limited to the header and hero panel. The NFR-06 Lighthouse measurement remains a Phase 6 task on the deployed site.

### 23.10 Verification performed (development checks, not formal Phase 6 testing)

Run in the cloud environment with the pre-installed Chromium through Playwright, against the local server, using ad-hoc scripts kept outside the repository (copies in the project files, `iteration-3-previews/`):

- **Regression and v0.3 suite:** 364 checks, final run 364 passed, 0 failed, no console errors or warnings. Covers every page (HTTP 200, one `h1`, heading levels, CSP position, no inline code in the served source, approved external links only, internal links), search (all RC-07 examples, Include tags, year, Clear, Reset, keyboard order, text-only rendering of markup), theme (Twilight on first visit with a light OS; Sunset and System; persistence across reloads and pages; System stored and following the OS live; legacy `dark` and `light` migrated; invalid values ignored; cross-tab sync; attribute set before DOM ready; storage only holds the theme key), storage blocked, Trusted Types blocking an HTML sink, no JavaScript (Twilight, all content and cards visible, controls hidden), script blocked, motion (stagger indexes, below-fold cards wait, filtered cards visible after restore and reset, reveals stay after scrolling back, focus reveals a hidden card, reduced motion mid-visit, reduced motion from start on every page, no `IntersectionObserver`, failsafe when `main.js` is blocked, hero progress on scroll, no scroll hijacking), horizontal overflow at 320, 375, 768, 1024, 1280, 1440, 1920 px in both themes on every page, target sizes at 320 px, and local server refusals.
- **Rendered contrast:** 554 text elements per theme across all pages: minimum 7.99:1 (Twilight) and 4.91:1 (Sunset), none below its threshold (gradients approximated by base colors).
- **Previews:** desktop (1280, 1920) and mobile (320, 375) screenshots of both themes, captured with reduced motion so content is in its final state.
- **Not performed:** Firefox and WebKit, real Safari and mobile devices, screen readers, 200% zoom and text-spacing checks, Lighthouse, a manual review of motion comfort, and GitHub Pages. `(scripting: enabled)` support was observed in Chromium only; in browsers without it, content is not pre-hidden (it may then appear and animate once).

### 23.11 Owner acceptance refinements: performance, theme crossfade, reversible reveals (D-042)

- **Investigation first.** The branch was profiled before any change (Chrome DevTools Protocol metrics and traces in headless Chromium). Findings: color transitions on hundreds of elements during a theme switch repainted large areas every frame; the hero parallax wrote `--hero-progress` on the hero every scroll frame, restyling every descendant; masked decorative layers dominated raster time when repainted.
- **Scroll-driven reveals.** `[data-reveal]` elements animate opacity and a small translation on `animation-timeline: view()`, from the moment the top edge enters to `min(60%, 8rem)` inside, plus a per-sibling offset (0.75rem, capped at five) for the stagger. Because the scroll position is the clock, the effect plays down, reverses up, and replays, with no script per frame. Gated by `prefers-reduced-motion: no-preference`, `(scripting: enabled)`, and `@supports (animation-timeline: view())`. `:focus-within` cancels the animation. The opening screen (hero and page heroes) uses a one-time 520 ms entrance instead. A percentage of the entry range is always reachable, so the last element on a page is never left translucent (checked on every page).
- **Fallback.** Where scroll-driven animations are unsupported (for example, Firefox without the feature), `js/modules/reveal.js` toggles `.is-revealed` with an IntersectionObserver: reveal on entering, hide again only after leaving through the bottom edge. The CSS failsafe and `motion-off` behavior of 23.4 remain for this path.
- **Hero drift.** `.hero` defines a named view timeline (`--hero`); the three artwork layers animate on its exit range. Each layer is promoted (`will-change: transform`). `js/modules/hero-parallax.js` was removed.
- **Theme crossfade.** `theme-toggle.js` wraps a deliberate change in `document.startViewTransition()`; `motion.css` sets the root crossfade to 420 ms and makes the transition overlay ignore the pointer. The `theme-changing` color transitions were removed. Reduced motion, missing support, page load, and the storage event without support change instantly; a new click during a crossfade finishes the previous one.
- **Measured before and after** (indicative only):

| Scenario (1280x800, headless Chromium, software rendering) | Before (bc5229b) | After |
| --- | --- | --- |
| Theme switch x4: style recalculation | 0.69–0.71 s | 0.10–0.11 s |
| Theme switch x4: main-thread task time | 1.07–1.10 s | 0.27–0.34 s |
| Theme switch (trace): raster time per switch | 945–985 ms | 240–249 ms |
| Theme switch x4: frames over 20 ms | 22–27 | 57–62 (see note) |
| Home scroll (trace): raster time | 357–385 ms | 46–48 ms |
| Home scroll: frames over 20 ms of about 180 | 3–4 | 0–2 |
| Skills scroll: frames over 20 ms | 0 | 0 |
| Idle 3 s with ambient motion running | 0 work (no ambient motion before) | 0.07–0.10 s task time; about 0.15 ms style work per frame; 0–1 frames over 20 ms |

Note: the crossfade composites two full-page snapshots per frame; in this software-rendered headless browser that is slow, so frame intervals during the 420 ms crossfade got longer even though main-thread and raster work fell by about 75–85 %. These numbers are indicative, not real-device frame rates; no frame rate is claimed. The owner's check on real hardware is needed.

### 23.12 Project search: prefix matching and the tag filter (D-043)

`project-filter.js` keeps one state `{ query, tags, year }` and one `applyFilters()`. Title terms match word beginnings at every length. The tag panel is a disclosure (`aria-expanded`, `aria-controls`) with a "Find a tag" field and native checkboxes generated from the cards (technology list items and `[data-category-label]` text), ordered by project count then alphabetically (an `Intl.Collator`, computed once). Selected tags are shown as chip buttons; Clear tags and Reset are separate. Generated text is written with `textContent` only.

### 23.13 Rotating experience highlights (D-045)

`js/modules/experience-showcase.js`: static list of highlights in the HTML; when enhanced, the slides share one grid area (stable height), the inactive slide is `inert` and `aria-hidden`, and the controls (Previous, Next, indicators with `aria-current`, Pause/Resume) are revealed. A single `setTimeout` (6 s) is rescheduled on every state change and runs only when not paused by the visitor, the pointer, focus, visibility, being off screen (IntersectionObserver), or reduced motion. Slides move with opacity and transform transitions; the incoming slide is placed on its entry side through a `--slide-offset` custom property.

### 23.14 Ambient atmosphere (D-046)

- **Shared layer.** `js/modules/ambient.js` prepends one `aria-hidden` `.ambient` element to `<body>` on every page: fixed, `z-index: -1`, `contain: strict`, `pointer-events: none`, `display` bound to the Twilight switch token. Inside: `.ambient-sky` (static `assets/decor/stars.svg`, rasterized once) and 18 `.star` elements whose size, color, brightness range, duration, and delay are random custom properties; they twinkle with an opacity and scale keyframe animation (compositor). One `.shooting-star` at a time is animated with the Web Animations API (transform and opacity), at random intervals (7–16 s), positions, and down-left or down-right angles, and removed on finish.
- **Sunset tree.** Generated once by a seeded script (kept outside the repository) into `assets/decor/tree/`: a trunk image with a faint ground shadow and five crown images (irregular lobed foliage masses and small pointed leaves along tapered, curved branches; no circles or ellipses). Each crown is an `<img>` stacked in `.sunset-tree`; three uneven "gust" keyframe sets with different durations and offsets rotate them by at most 1.6 degrees around their branch base. Placed in the Experience highlights band from 75em (see D-046); `loading="lazy"` plus `display: none` elsewhere means no download where it is not shown. A leaf (inline SVG created with `createElementNS`) starts at a stored branch-tip position, rocks along a curved path while drifting left, rotates, and fades out before the ground, every 9–17 s, one at a time.
- **Pausing.** The header toggle sets `.ambient-paused` on `<html>` (CSS animations paused) and pauses running Web Animations; spawners check pause, reduced motion, `document.hidden`, the layer's computed display (theme), and, for the tree, an IntersectionObserver (`.is-offscreen` also pauses the sway). Under reduced motion all of this is inactive, the static sky remains, and the toggle is hidden.

### 23.15 Verification performed for the refinements

Chromium only, ad-hoc scripts outside the repository (copies in `iteration-3-previews/refinement-scripts/` in the project files): **491 checks, 491 passed, no console errors or warnings** (previous suite updated for the new search, contact, reveal, and theme behavior, plus new tag-filter, showcase, ambient, fallback-path, and reachability checks). Rendered contrast: 568 (Twilight) and 562 (Sunset) text elements, minimum 7.99:1 and 4.91:1, none below threshold (the closed tag panel was not included; its colors are existing token pairs). Compositor check: tracing showed no failed compositing for the star and crown animations (only the one-time line drawing and the slide visibility switch). Not performed: Firefox, WebKit, real devices, screen readers, a human review of motion comfort, Lighthouse, GitHub Pages.

### 23.16 Iteration 3 final corrections: continuous atmosphere (D-047 to D-052)

*Section 23.13 (controls) and 23.14 (placement of the tree, pause control) are superseded where they differ; kept as history.*

**Owner acceptance feedback recorded:** the owner rejected section-confined atmospheric backgrounds (abrupt boundaries, animations that stopped at section edges) and the tree's placement beside the Experience highlights, and asked for the pause control to be removed.

**Continuous background.** `js/modules/ambient.js` prepends one `aria-hidden` `.ambient` layer to `<body>` on every page: `position: fixed`, `z-index: -2` (under the Sunset grain at −1), `contain: strict`, `pointer-events: none`. It holds two halves bound to the theme switch tokens: `.ambient-night` (static star image, 26 twinkling stars, shooting stars) and `.ambient-dusk` (static warm wash, five clouds, six breeze lines, birds). Because the layer is fixed to the viewport and behind every section, its elements cross section boundaries and keep moving while the page scrolls. On Home (`body.page-home`) the bands lose their full-width backgrounds and hard edges: soft radial tints that fade before the edges, `border-image` separators that fade toward both sides, contour lines extended 6rem into the neighbouring sections with a vertical fade, a translucent footer, and `overflow-x: clip; overflow-y: visible` on the hero so its artwork fades through its own mask over the next section.

**Twilight.** Stars: random size (bright ones up to 3px), color, opacity range, period (2.6–9 s), and phase, as CSSOM custom properties; CSS keyframes animate opacity and scale. Shooting stars: two independent self-rescheduling loops, each spawning a streak (11–20rem trail, 14–36°, mostly down-right) that travels 42–72 % of the viewport width over 2.6–3.8 s with the Web Animations API (translate, rotate, scaleX, opacity) and then waits 0.6–3.2 s; at most two exist. Meteor showers: every 11–22 s while the hero is on screen, four to six parallel streaks (one shared angle of 24–32°) staggered by 140–560 ms in `.hero-meteors`, the empty area left of the text column (at least a third of the hero). Constellation: nine pulse lights on existing nodes and three glints on the existing chain of key edges (each glint box starts at a node, is as long as the edge, and is rotated to its angle; a gradient pseudo-element travels along it). The existing scroll-linked drift stays; the glints layer drifts with the front layer.

**Sunset.** Warm wash: five radial gradients (golden amber near the sun, dusty rose, warm peach, muted orange, terracotta) painted once. Clouds: original SVG images with a baked blur, `left: 0`, animated from `translate3d(-102%)` to `translate3d(100vw)` over 150–240 s with negative delays; the loop restarts off screen on the left. Breeze: thin gradient lines that travel 42vw while fading in and out (invisible at the loop). Birds: a flock of two to four every 16–34 s, moved across the viewport in 19–28 s with the Web Animations API; each bird's wings beat with a CSS `scaleY`. Sun: warmer gradient; `.hero-art-fx`, a second box with the artwork's geometry but no mask, holds a breathing glow (opacity only) and four heat lines that rise and fade; hidden below 48em.

**Tree and leaves.** `.hero-tree` (trunk plus seven cropped foliage images, lazy) is absolutely placed in the hero's left gutter, `inline-size: min(36rem, gutter − 0.75rem)`, bottom-aligned above the stippled edge, `z-index: -2`; shown from 100em in Sunset only. Foliage groups pivot at their branch joints with three uneven gust keyframe sets (0.2–2.4°, positive, so the foliage leans right with a breeze from the left), each with its own duration and phase. Leaves: an SVG leaf created with `createElementNS` in `.hero-leaves` (full hero, `z-index: -1`, behind content) at a stored canopy position; a 13-keyframe path to 48px beyond the hero's right edge (the viewport edge) with a gentle drop, waves, rotation, and a flutter (`scale(x, 1)`), every 5–11 s, at most two.

**Experience highlights.** No controls; each card is `<a class="card … showcase-link" href="experience/">`. The hidden slide is transparent and `pointer-events: none` but stays in the tab order and accessibility tree; `focusin` on it shows it at once (no transition). Rotation every 5.5 s, always forward.

**Search result motion.** `js/modules/results-motion.js` (used by `project-filter.js`): measure visible cards before the update, apply it immediately, then animate entering cards (fade and rise, stagger 45 ms, at most 4 steps) and moved cards (FLIP glide); nothing under reduced motion. The former CSS `results-animate` class and its reveal.js hook were removed.

**Suspension.** Spawners check reduced motion, `document.hidden`, the computed display of their layer (theme), and for the hero an IntersectionObserver (`.hero.is-offscreen` pauses the hero's CSS animations). There is no visitor control (D-050).

**Performance (headless Chromium 1280 × 800 and 2400 × 1300, software rendering, DPR 1; before = commit fb1a26b, after = this change; frames over 20 ms out of about 180 in 3 s unless noted).**

| Scenario | 1280 before → after | 2400 before → after |
| --- | --- | --- |
| Twilight, Home idle (hero in view) | 0 → 2 | 18 → 67 (average interval 18.5 → 29.4 ms) |
| Sunset, Home idle (hero in view) | 0 → 2 | 1 → 68 (16.8 → 28.0 ms) |
| Twilight, Home scroll down and up | 0 → 2 | 10 → 46 |
| Sunset, Home scroll down and up | 0 → 3 | 10 → 54 |
| Twilight / Sunset, idle at Experience band | 0 / 0 → 0 / 0 | 0 / 0 → 0 / 1 |
| Theme switch ×4 (Twilight / Sunset) | 60 / 54 → 67 / 66 | 50 / 52 → 40 / 45 (average 66 / 64 → 95 / 80 ms) |

Interpretation: at 1280 px the new atmosphere costs almost nothing measurable in this environment. At 2400 px with the hero in view, frame intervals roughly doubled; isolation tests showed no single cause (each of stars, sun effects, tree, clouds, and the profile card's backdrop blur contributes), consistent with a software compositor redrawing large damaged areas. With the hero scrolled away (Experience band) the full atmosphere runs at the 16.7 ms cadence at both sizes. A GPU-composited browser was not measured, so no frame rate is claimed. Simplifications made because of these measurements: D-052.

### 23.17 Final Sunset atmospheric refinement (D-053 to D-056)

*Twilight is frozen (D-053); every change below is Sunset-only. Section 23.16 is superseded where it differs.*

**Shared layer.** `.ambient-dusk` now holds `.dusk-wash` (six radial concentrations plus a linear base; lighter, 0.6 opacity, below 48em), `.dusk-flow` (`sunset-flow.svg`, masked to three areas), and `.dusk-stipple` (two offset dot patterns, masked), then five clouds, eight breeze lines, and birds. A Sunset-only rule adds `--page-depth` to `<body>`, a page-length gradient that deepens slightly toward the bottom.

**Tree.** `.hero-tree` contains the static trunk (`tree-trunk.svg`, clipped below the split), the static bushes and three grass images (`.tree-ground`, faded toward the bottom), and `.tree-upper` (upper trunk and branches plus fifteen `.tree-crown` images). `.tree-upper` bends 0.2–1.4° around a point on the trunk (9.5 s); crowns use three gust keyframe sets with individual durations (4.6–8.4 s) and negative delays, nested inside the bend; grass skews to the right on three rhythms (3.1–4.3 s). All pause with the hero off screen. Assets: about 523 KB uncompressed, about 161 KB gzip, loaded lazily and only where the tree is shown.

**Heat haze (D-055).** The sun circle uses a static SVG mask that fades its lower edge. `.sun-shimmer-a` and `-b` repeat the sun's gradient and geometry in the unmasked fx box, each masked to the lower band and to alternating 3 px slices; they translate ±1.5–3 px out of phase. `.sun-haze` breathes over the base. Transform and opacity only; no filter. Hidden below 48em with the rest of the fx box.

**Birds.** `flock()` in `ambient.js`: 35 % singles, 35 % pairs, otherwise three or four birds; per-bird size, opacity, flap period, phase, and depth as custom properties; height 6–78 %; 14–30 s; next group in 7–16 s; at most two groups.

**Contrast (D-056).** A viewport-by-viewport check (each page scrolled in 60 % steps at 390, 768, 1440, and 2400 px; text made transparent; 10th-percentile contrast of each text box) replaced the full-page method for this change, because full-page screenshots stretch fixed layers and `100vh` gradients. After tuning: 1,474 Sunset text boxes, none below threshold that was not also below it before (17 flagged items remain, versus 38 in the previous version; they are measurement artifacts such as chip borders, cards captured mid-reveal, and figure overlays).

**Performance (headless Chromium, software rendering, DPR 1; before = 968913b).** At 1280 × 800 (tree hidden) the Sunset and Twilight scenarios are unchanged within noise (Sunset idle with the hero in view: 1 → 0 frames over 20 ms of about 180). At 2400 × 1300 with the hero in view, Sunset idle produced about 8 % fewer frames (172 → 158 frames in 5 s, mean of three runs each); single runs vary by about ±15 % (Twilight, with identical code, measured 115 and 107 frames in two runs). Isolation tests attribute most of the Sunset difference to the tree layers. No GPU-composited browser was measured, so no frame rate is claimed.

## 24. Static application integration (v0.4A, D-057 to D-063)

*Authorized by the owner on 2026-12-06 (D-057). Supersedes section 18.2 (a `showcase/` folder with its own navigation link and Home section) and the storage prefix in section 18.3 (D-059); the rest of section 18.3 (relative paths, self-contained code, own CSP, no third-party resources, provenance) is applied as written.*

### 24.1 Structure

```text
apps/
├── pomodoro/       index.html (Timer), archive.html, settings.html, app.js, archive.js, settings.js, storage.js, styles.css
├── task-tracker/   index.html, script.js, style.css
└── snake/          index.html, engine.js, script.js, style.css
projects/
├── pomodoro/index.html       # overview pages in the portfolio template (Twilight and Sunset)
├── task-tracker/index.html
└── snake/index.html
docs/apps/<app>/              # original READMEs; Task Tracker AGENTS.md and specs/ (historical)
tests/apps/snake/engine.test.cjs
assets/decor/motif-{pomodoro,tasks,snake}.svg
assets/images/projects/*.webp # screenshots captured from the running apps (pending owner approval)
```

- **Independence:** each app is its own set of documents with its own stylesheet, scripts, storage key, and meta CSP. No app loads `css/styles.css`, `visuals.css`, `motion.css`, `theme-init.js`, or `main.js`, and the portfolio loads nothing from `apps/`. An app can be developed, replaced, or removed by changing its folder, its overview page, and its card. Future apps may use other technologies or aesthetics under the same contract (a build output would still need owner approval, section 18.3).
- **Navigation:** Projects card → overview page (`projects/<app>/`, breadcrumb Home / Projects / App, Back to projects) → "Launch application" or "Play Snake" (same tab, `../../apps/<app>/`) → the app's "Back to portfolio project" link (`../../projects/<app>/`). Pomodoro's link is on its Timer, Archive, and Settings pages, above and outside its own navigation. No iframe, so `frame-src 'none'` stays. All links are relative, so they work under `/professional-portfolio/` and on direct entry or refresh of any nested page.
- **Projects page:** two `section.project-group` elements ("Technical case studies", "Interactive applications"), each with an `h2` and its own `ul[data-project-list]`; card titles are `h3`. One filter state covers both lists (section 24.2).

### 24.2 Search and filtering across groups

`project-filter.js` collects the cards of every `[data-project-list]` in document order, derives title tokens, tags, and years exactly as before (section 23.12), and applies one `applyFilters()`. After the cards' `hidden` states change, each `[data-project-group]` with no visible card is hidden as well, heading included; the no-results message covers the page. Tags are counted over all six projects (HTML, CSS, JavaScript, and Web Development now lead with four each). Matching is unchanged: word-beginning prefixes, every term must match, case-insensitive, no substring matching. Result motion (`results-motion.js`) receives all cards; its stagger cap (four steps) now applies to six cards. Adding a card or a group needs only markup.

### 24.3 Security and storage

Per-application CSPs, the Pomodoro DOM-sink corrections, storage keys, the one-time import from `pomodoro-data`, and validation of stored data are recorded in D-062 and `security.md` section 8.9.

### 24.4 Verification performed (development checks, not formal Phase 6 testing)

Chromium through Playwright against the local server (`tests/support/static-server.js`), 2026-12-06. Scripts are kept outside the repository, as in earlier iterations.

| Check | Result |
| --- | --- |
| Snake game-logic tests, `node --test tests/apps/snake/engine.test.cjs` (Node 22) | 10 of 10 passed (also 10 of 10 on the unmodified bundle before integration) |
| Portfolio regression (the v0.3 check script, updated for six projects, two groups, and three new pages) | 625 passed, 3 failed. The same 3 checks fail on unmodified `main` (506 passed, 3 failed): they predate the final Sunset refinement (heat lines removed, tree regenerated) and test features that no longer exist in that form. No new failure |
| Unchanged pages: Home, three case studies, Skills, Experience, About at 1280 and 390 px, Twilight and Sunset, reduced motion, compared pixel by pixel with `main` | 28 cases, 0 differing pixels (the comparison detects the changed Projects page) |
| Applications and integration (257 checks): cards, groups, links, overview pages, search and tags across groups; Pomodoro timer, modes, durations, shortcuts, tasks, archive, restore, statistics, cross-page and refresh persistence, appearance independence, legacy import, corrupted and blocked storage, safe task text; Task Tracker add, Enter, empty and whitespace rejection, 100-character limit, complete, restore, delete, filters, counter, persistence, stored-data validation, blocked storage, safe text; Snake speed per difficulty, arrow, WASD, button and swipe input, reversal prevention, pause, Space, auto-pause on hidden tab, wall collision, reset, food and scoring, high score per difficulty and after reload; Trusted Types enforcement in each app; no horizontal overflow, CSP violations, console errors, failed or external requests at 1280, 375, and 320 px; server allow-list | 257 of 257 passed in four consecutive runs. One earlier run failed one check (the cross-page timer reading under Playwright's fake clock); it did not recur and was not diagnosed further |

**Not verified:** Firefox, WebKit, real touch devices (swipes were tested with mouse-driven pointer events), screen readers, GitHub Pages. The apps' own accessibility was not reviewed beyond the checks above, and no conformance is claimed.

### 24.5 Owner acceptance refinements (D-064 to D-069, RC-13)

After previewing PR #7 the owner accepted the integration and asked for five refinements on the same branch. Design details and alternatives are in the decisions; this section names the parts and records the verification.

- **Result motion (D-065):** `js/modules/results-motion.js` now takes the cards and an overlay host (`[data-project-collections]`). Enter 560 ms (stagger 55 ms, at most four steps), move 600 ms, leave 500 ms through `aria-hidden`, inert copies (class `result-ghost`, absolutely positioned in the wrapper). Every change measures what is on screen, cancels running animations and removes copies before starting new ones.
- **Unified grid (D-066):** `projects/index.html` wraps both groups in `<div class="project-collections" data-project-collections>`; each card has a `<p class="project-type" data-project-type>` label. `project-filter.js` toggles `.is-unified` whenever the query, tags or year are active; `css/styles.css` turns the wrapper into the grid and the groups and lists into `display: contents`.
- **Skill cards (D-067):** `css/motion.css` (inside the no-preference block, `@media (hover: hover) and (pointer: fine)`) scales hovered skill cards to 1.06 over 440 ms; the glow is in the layer's always-on part.
- **Sunset tree (D-068):** `assets/decor/tree/tree-crown-16.svg` to `tree-crown-21.svg`, `tree-bush-base.svg`, `tree-grass-4.svg`, `tree-grass-5.svg`; positions in `css/visuals.css`, sway timings in `css/motion.css`, images in the Home hero markup.
- **Logos (D-069):** inline SVG in every header (`.brand-logo-grid` on Home, `.brand-logo-split` elsewhere) and footer (`.footer-logo`), coloured by the `.logo-*` classes in `css/styles.css`; files in `assets/icons/` (`gg24-grid-*.svg`, `split-g24-*.svg`, `favicon.svg`, `favicon-sunset.svg`, `favicon-32.png`); favicon swap in `js/modules/theme-toggle.js` (`updateFavicon`). The old `.brand-mark` styles were removed. *Superseded by section 24.7 (D-071): `.brand-logo-checker` in every header and `gg24-checkerboard-*.svg`.*
- **Content (D-064):** the Task Tracker card and overview page state its coursework origin (Assignment 6).

**Verification (2026-12-07, Chromium through Playwright, local server; development checks, not formal Phase 6 testing).** Scripts and outputs are kept with the previews, outside the repository.

| Check | Result |
| --- | --- |
| Refinement checks (`verify-refine.js`): unified grid for a single result, mixed types (a case study and applications in the same desktop row), several results, year only, no results, rapid typing and reset, at 1440 and 390 px in both themes; transitions 500–650 ms; fading copies hidden from assistive technology and removed; no animation build-up; reduced motion; no JavaScript; skill hover growth, timing, return, no layout shift, unchanged text, reduced motion; tree parts loaded, animated and left of the content, no tree download in Twilight; GG24 Grid or Split G24 on each of the 11 pages in both themes, Home link and accessible name, footer mark, favicon per theme, System following a live OS change, no-JavaScript default, assets served; apps without portfolio branding | 179 of 179 passed (one earlier run failed 10 checks because the test script clicked the wrong tag label; the script was corrected, the page was not changed) |
| Portfolio regression (v0.3 script for six projects; its stagger expectation updated for the 55 ms steps of D-065) | Before the expectation update: 623 passed, 5 failed. After it: **624 passed, 4 failed**. The 4: the **3 known Sunset checks that also fail on `main`** (foliage sway, breeze lines, sun glow and heat lines; stale since the final Sunset refinement), and "a small flock of birds appears (1)", which expects two to four birds although `ambient.js` (unchanged in this round) sends a single bird about 35 % of the time since D-054, so it depends on chance (it passed in the previous round). None of these is resolved; they are stale checks, not regressions of this round |
| Applications (257 checks, unchanged script) | 257 of 257 passed. The **intermittent Pomodoro cross-page timer check** reported earlier (one failure under Playwright's fake clock) did not recur in this run; it remains undiagnosed and is not claimed as resolved |
| Snake game-logic tests | 10 of 10 passed |
| Pixel comparison with `main`, reduced motion, header brand, footer text and the Sunset tree hidden in both: Home, three case studies, Skills, Experience, About, at 1280 and 390 px, both themes | 28 cases, 0 differing pixels (Twilight visuals unchanged; Sunset unchanged outside the tree). The four v0.4A pages do not exist on `main` |
| The same comparison with the previous commit of this branch (81cd74a) for Projects, the three overview pages, Home and Skills | 24 cases, 1 to 3 differing depending on the run, always an overview page and never the same one: lazy-loaded screenshots decoding during the full-page capture. With the (unchanged) screenshot images also hidden, 0 differing pixels in two runs. In the browsing state the Projects page is identical apart from the logo |
| Frame timing, Home at 2400 × 1300, 5 s of requestAnimationFrame, three runs each, headless software rendering | Sunset before 168–171 frames, after 163–173; Twilight before 223–245, after 224–254. No measurable change; headless rendering is far slower than a real GPU, so no frame rate is claimed |
| Contrast of logo colours (computed from tokens) | All parts above 3:1 in both themes (D-069) |

**Not verified:** Firefox, WebKit (including how older WebKit exposes `display: contents` to assistive technology), real touch devices, screen readers, real browser tabs showing the favicon (rendered at 16 and 32 px instead), GitHub Pages.

### 24.6 Release scope: no Iteration 4B (D-070)

The owner cancelled Iteration 4B for the current release. The released Projects page has six projects: three technical case studies and three static applications. Nothing in the architecture depends on a seventh project, and no backend, AI API, API key, serverless function, or external host is part of the design. The site remains a static GitHub Pages site under the CSP of section 22 and `security.md`.

The AI Flashcard application stays documented as a potential future enhancement after the academic submission. If it is ever authorized, it would need its own design for hosting, a backend that keeps the API key off the client, the CSP changes that a `connect-src` to that backend would require, and deployment. That work would be a new decision, not a continuation of this release. The application structure of section 24.1 (`apps/<app>/`, an overview page in `projects/<app>/`, a card in the Interactive applications collection) would accommodate it without changing the search, filter or page model.

### 24.7 Final targeted corrections (D-071, RC-15)

**Logos.**

- The GG24 Checkerboard is drawn in a 120 × 120 view box: four quadrant paths (only the outer corners rounded, radius 16), the characters G, G, 2 and 4 as round-capped strokes 39 units tall, centred in the visible part of each quadrant, and a 3-unit frame rectangle inset by half its stroke.
- Upper-left and lower-right quadrants use the light colour with dark strokes; upper-right and lower-left use the dark colour with light strokes. The favicon uses the same design at a larger optical size (frame 4, characters 45 units) so it stays readable at 16–32 px.
- Inline copies in the eleven portfolio pages use classes (`logo-light`, `logo-dark`, `logo-on-light`, `logo-on-dark`, `logo-frame`, and the `logo-split-*` classes for the footer wordmark) bound to branding tokens: `--logo-light`, `--logo-dark`, `--logo-split-fill`, `--logo-split-right`, `--logo-split-g` and `--logo-split-num`.
- These tokens are defined for Twilight, Sunset and System-light in `css/styles.css`. They are separate from the theme palette, which is unchanged. The Twilight Split G24 tokens resolve to the previous colours.
- The header logo is `.brand-logo-checker` (2.5 rem) on every page; the footer keeps the Split G24 wordmark. Both are `aria-hidden` and the brand link's text and Home link are unchanged.
- Standalone files: `assets/icons/gg24-checkerboard-{twilight,sunset}.svg`, `split-g24-{twilight,sunset}.svg`, `favicon.svg`, `favicon-sunset.svg` and `favicon-32.png`. The favicon swap in `theme-toggle.js` is unchanged.

**Skill hover** (`css/motion.css`, inside `prefers-reduced-motion: no-preference`):

- Every `.skill-card` has `z-index: 1` and transitions `scale`, `box-shadow` and `border-color` over 440 ms with `cubic-bezier(0.33, 1, 0.68, 1)`, plus `z-index` over 440 ms linear.
- On `(hover: hover) and (pointer: fine)` the hovered card gets `z-index: 4` immediately (0 s towards hover) and scales to 1.25 from 40em. On leaving, the z-index counts down from 4 to 1 during the shrink, so the card stays above untouched neighbours but below a newly hovered card.
- `transform-origin` follows the grid column: outer columns grow inwards and the middle column of the three-column layout grows from its centre, so a card never extends past the content edge.
- Below 40em the grid is one column and the card already spans the content width, so the scale is 1.04.
- `scale` is an individual transform property, so it composes with the scroll-reveal `transform` without overriding it. No ancestor of the grid clips its overflow.

**Verification performed** (Chromium, development checks only; not formal Phase 6 testing):

| Check | Result |
| --- | --- |
| Refinement checks (checkerboard colours in both themes on every page header, footer Split G24 colours, favicon switching Twilight/Sunset/System, hover scale 1.25, z-index 4 on hover, z-index above 1 150 ms after leaving and 1 at the end) | 205 of 205 passed |
| Skill hover geometry: 6 cards × 1440, 1024, 800 and 600 px × both themes (no clipping ancestor, document width equals viewport, layout and neighbours unchanged, returns to its original scale and z-index) | 48 of 48 passed |
| Hovered card covers points just outside its original edge (overlap) | 6 of 6 |
| Pixel comparison with commit eb2e855 (logos, footer text and screenshot images masked), 9 pages × 1280 and 390 px × both themes | 36 cases, 0 differing |
| v0.3/v0.4A regression script | 625 passed, 3 failed: the three Sunset animation checks (foliage sway, breeze lines, sun glow and heat lines) that also fail on `main` |
| Application checks (Pomodoro, Task Tracker, Snake) | 257 of 257 passed |
| Snake engine unit tests | 10 of 10 passed |

Not tested: Firefox, WebKit, touch devices, screen readers, real browser tabs, and GitHub Pages.

### 24.8 Home featured projects carousel (D-072, RC-16)

**Markup (`index.html`).** The Featured projects section keeps its header and View all projects link. Below it, `.project-carousel[data-component="project-carousel"]` holds:
- a Previous button;
- a viewport containing the ordinary `ul.project-list` with all six cards;
- a Next button;
- a visually hidden polite status paragraph.

The buttons are native `<button type="button">` elements with `aria-label` ("Previous project", "Next project"), `aria-controls` pointing to the list, an inline decorative chevron SVG, and the `hidden` attribute until the module starts. The cards reuse the Projects page card design and links, plus the project-type label.

**Layout (`css/styles.css`, components layer).** Before enhancement the list is the normal responsive project grid. With `.is-enhanced`:
- the root is a three-column grid: button, viewport, button;
- the viewport clips only horizontally (`overflow-x: clip`). It does not create a scroll container, so the scroll-driven reveals and card hover lifts are unaffected and the page cannot scroll sideways;
- the viewport bleeds 0.75 rem (0.5 rem on narrow phones) into the button columns so card shadows are not cut, which is less than the card gap;
- the list is one flex row in which every card has the height of the tallest, so the section never changes height;
- `--carousel-per-view` is 1, 2 from 48em and 3 from 64em, and each card's `flex-basis` is computed from it;
- the row is offset by `translate3d(calc(var(--carousel-shift) * (100% + gap) / per-view), 0, 0)`.

**Behaviour (`js/modules/project-carousel.js`, a separate module started from `main.js`).**
- Each card's visual position is its `order`, set through the custom property `--carousel-order` to `(index − start) mod 6`.
- Forward: the shift goes to −1 with the transition. When the transition ends (or after a timeout fallback), the start moves on and the shift returns to 0 with `.is-instant`, so the step looks continuous.
- Backward: the start moves back and the shift is set to −1 instantly, then animated to 0.
- A new step first completes any step in progress.
- Automatic steps use the Experience highlights' 5.5 s interval and pause conditions: pointer over the carousel (not touch), keyboard focus inside (a mouse-focused button does not count), hidden tab, carousel off screen, or reduced motion.
- `focusin` on a card outside the visible window sets `start` so that card is the last visible one, without animation.
- A touch swipe with at least 40 px of mostly horizontal movement steps once and suppresses the click that follows; the viewport has `touch-action: pan-y`.
- Manual steps write "Showing A, B and C." to the status element using `textContent`.
- The module writes only CSSOM custom properties (`--carousel-order` and `--carousel-shift`), classes, `hidden` and `textContent`, so the CSP and Trusted Types policy are unchanged.

**Motion (`css/motion.css`, inside `prefers-reduced-motion: no-preference`).** The row transitions `transform` over 620 ms with `--ease-out-soft`, the incoming Experience highlight's timing. `.is-instant` disables the transition.

**Verification performed** (Chromium, development checks only; not formal Phase 6 testing):

| Check | Result |
| --- | --- |
| Carousel script (`/tmp` development script, not committed). Both themes at 1440, 1280, 1024, 800 and 390 px, checking: cards visible per width; no overflow; equal heights; buttons outside cards; one-card steps that slide; Previous wrapping to Snake; a six-step seamless loop; no layout shift; no duplicate links. Also: automatic 5.5 s timing with a fake clock; hover, keyboard-focus, hidden-tab and off-screen pauses and resumption; a mouse click on Next restarting the interval; Tab order and visibility of every focused card; Enter on Next; touch swipes; reduced motion; the no-JavaScript grid; all nine card links returning 200; heading and View all projects link; console errors | 224 of 224 passed |
| Pixel comparison with commit a98aae4 (logos, footer text and screenshot images masked), 9 pages × 1280 and 390 px × both themes | Only Home differs (4 cases, expected: the section's size changed); the other 32 cases have 0 differing pixels |
| Regression script (all pages, search, filters, themes, motion, Experience highlights, security checks) | 624 passed, 4 failed: the three Sunset animation checks that also fail on `main`, and the Experience highlights' reduced-motion keyboard check, a timing check that passed in the previous run and passed 6 of 15 isolated runs both on this branch and on commit a98aae4 (it is flaky, not caused by the carousel). In the first run the inline-style check failed because the carousel wrote the standard `order` property; it now writes the custom property `--carousel-order`, and that check passes |
| Application checks (Pomodoro, Task Tracker, Snake) | 257 of 257 passed (the first run had 256 and 1 failure: the intermittent Pomodoro cross-page timer check already recorded in section 24.4) |
| Refinement checks (D-071) and skill hover geometry | 205 of 205 and 48 of 48 passed |

Limitations: not tested in Firefox, WebKit, on real touch devices or with screen readers. The swipe was checked with synthetic pointer events, and the hidden-tab pause with a simulated `visibilitychange`.

### 24.9 Production hero layout correction (D-073, RC-17)

*Superseded in part by section 24.10: the owner did not approve this layout after testing. The stacked 64em–100em hero composition and the 75em tree rules below were replaced.*

**Problem.** At 100 % zoom on laptop and standard-desktop screens (64em–100em), the 75rem content container filled almost the whole width. The profile card's column lay over the artwork (the sun is at its horizontal centre), and the tree was shown only from 100em. The 1600 px and wider composition was correct.

**Rules** (`css/visuals.css`, section 3a and section 13; no HTML or JavaScript change):

| Range | Hero |
| --- | --- |
| below 64em | unchanged (tablets and phones) |
| 64em–74.99em | Laptop composition (below) without the tree; the copy uses the full width left of the right column |
| 75em–99.99em | Laptop composition with the tree strip reserved on the left |
| from 100em | unchanged wide-screen composition (tree in the gutter, 80 px heading) |

The laptop composition (custom properties on `.hero`) is:
- `--hero-pad-top: 2rem`, with padding of 2rem at the top and bottom;
- a heading of `clamp(2.75rem, 1rem + 3.4vw, 4.5rem)` with slightly tighter heading and subtitle margins;
- a grid of `minmax(0, 1fr) 25rem` with a 3rem gap. The copy is centred vertically. The profile card starts `34rem × 620 / 660 × 0.56 − 1.5rem` below the grid top (about 17rem), its rows use a 6rem term column and small text, and its padding is 1rem by 1.5rem;
- an artwork box (`.hero-art`, which also moves the sun-glow layer `.hero-art-fx`) that is 34rem wide and starts 1.5rem above the grid. It is centred horizontally on the 25rem column: `inset-inline-end: max(0px, (100% − 75rem) / 2) + container padding + 12.5rem − 17rem`. Its vertical translate is removed;
- from 75em, `.intro-grid` gets `padding-inline-start: max(container padding, tree width + 1rem − gutter)`, so the tree strip is reserved but uses the gutter first;
- the tree is `clamp(15rem, 19vw, 19rem)` wide, bottom-left, 1.5rem above the hero's bottom edge.

The card overlaps only the lower quarter of the sun, where its fade mask and the ridgelines already soften it, and the outer constellation nodes below the four lit nodes.

**Verification performed** (Chromium, deviceScaleFactor 1, no CSS `zoom`; development checks only):

| Check | Result |
| --- | --- |
| Hero layout script, both themes at 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080 | 79 of 81 passed |
| The 2 failures, both at 1920 × 1080 (the unchanged wide-screen composition) | The profile card covers the left edge of the sun (about 74 px of a 335 px sun) and two of the four lit constellation nodes. This was already the case on `main`. The owner asked to keep the wide-screen composition, so it was not changed |
| Laptop sizes, checks that passed | Sun clear of the card except its lower quarter; lit nodes visible; tree shown, loaded, 247–278 px wide, fully on screen and not overlapping the text; drifting leaves; hero fits the first screen (it ends at 667 px); no horizontal overflow; heading 60–65 px, summary 16 px, card details 14 px; sun-glow layer aligned with the artwork; no console errors |
| Geometry comparison with `main`: hero, copy, title, summary, card, artwork, sun, tree, next section and page size at 390 × 844, 800 × 1000, 1000 × 800, 1600 × 900, 1920 × 1080 and 2560 × 1440, both themes | 12 of 12 identical |
| Regression script (its expectation that the tree is hidden at 1440 px removed, because D-073 changes that behaviour on purpose; still hidden and not downloaded at 390 and 1024 px) | 623 passed, 3 failed: the three Sunset animation checks that also fail on `main` |
| Carousel, application and D-071 refinement checks | 224 of 224, 257 of 257 and 205 of 205 passed |

Limitations: Chromium only, and laptop sizes as CSS viewports. Not verified on the owner's physical laptop, with operating-system display scaling (for example 125 % or 150 %), in Firefox or WebKit, or with classic scrollbars, which make the layout area about 17 px narrower.

### 24.10 Responsive portfolio scaling on laptops and standard desktops (D-074, RC-18)

**Ranges.**

| Range | Behaviour |
| --- | --- |
| below 64em | unchanged (phones and tablets) |
| 64em–119.99em (about 1024–1919 px) | laptop and standard-desktop proportions (below) |
| from 120em | unchanged wide-screen composition |

**Tokens (`css/styles.css`, tokens layer, `@media (min-width: 64em) and (max-width: 119.99em)` on `:root`).**
- `font-size: 93.75%`: rem is 15 px by default, so every rem-based size is about 6 % smaller.
- `--container-max: clamp(52rem, 100vw − 2 × clamp(9rem, 17vw, 16rem), 75rem)`.
- `--text-hero: clamp(2.5rem, 1rem + 3vw, 3.75rem)` and `--text-2xl: clamp(1.75rem, 1rem + 1.2vw, 2.25rem)` (section, group and contact titles).
- `--text-page-title: clamp(2.25rem, 1rem + 2.4vw, 3rem)`, read by `.page-title` with its previous clamp as the fallback.
- `--space-9: 4.5rem` and `--space-10: 5.5rem`.

**Header (layout and components layers).**
- `.site-header-inner.container` may be up to `max(var(--container-max), 60rem)` wide, so the row stays on one line and centred.
- `.site-nav` column gap 1rem, link padding 0.5rem, theme option padding 0.4rem.
- The brand name is at the base text size.

**Hero (`css/visuals.css`, section 3a, same range).**
- `.hero` padding 3rem; the featured band's top padding is 3rem.
- `.intro-grid` columns `minmax(0, 1.5fr) minmax(16rem, 1fr)` with a 2rem gap.
- The profile card has 1rem by 1.5rem padding, 5.5rem term columns and small detail text.
- `.hero-art` (which also moves the sun-glow layer):
  - `--hero-side = (100% − min(100%, container)) / 2 + container padding`;
  - width `min(46rem, 3.04 × side)`;
  - `inset-inline-end = side × (0.7 − --hero-art-shift) − width / 2`.
- `--hero-art-shift` is a theme token: 0.12 for Twilight, 0 for Sunset and System-light.

**Tree (`css/visuals.css`, section 13).** The wide-screen rule (`min(36rem, gutter − 0.75rem)`, bottom left) now starts at 64em instead of 100em. Because the container leaves space on both sides, the gutter rule alone gives a recognizable tree on laptops. The 75em rules and `--hero-tree-w` from section 24.9 were removed.

**Carousel.** Three cards from 85em (was 64em); two up to 85em.

**Verification performed** (Chromium, deviceScaleFactor 1, no CSS `zoom`; development checks only).

Full-viewport screenshots in both themes at the six owner-specified sizes are in `/mnt/project-files/responsive-hero/second-pass/` (Unverified until the owner approves them).

| Size | Root | Content | Side space | Hero heading | Header | Hero ends | Featured starts | Artwork |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1024 × 768 | 15 px | 780 px | 122 px each | 46 px | 67 px, one line | 558 px | 604 px | sun 72 % clear of card, tree 133 px; 2 of 4 lit nodes visible |
| 1152 × 768 | 15 px | 780 px | 186 px | 50 px | 67 px | 562 px | 608 px | sun 76 % clear, tree 197 px; 2 of 4 nodes |
| 1280 × 720 | 15 px | 845 px | 218 px | 53 px | 67 px | 566 px | 612 px | sun 79 % clear, tree 229 px; 2 of 4 nodes |
| 1366 × 768 | 15 px | 902 px | 232 px | 56 px | 67 px | 544 px | 590 px | sun 81 % clear, tree 243 px; 2 of 4 nodes |
| 1440 × 900 | 15 px | 960 px | 240 px | 56 px | 67 px | 544 px | 590 px | sun 82 % clear, tree 251 px; 2 of 4 nodes |
| 1920 × 1080 (unchanged) | 16 px | 1200 px | 360 px | 80 px | 71 px | 702 px | 799 px | sun 81 % clear, tree 372 px; 2 of 4 nodes |

Layout checks (header on one line, no horizontal overflow, hero and featured start inside the first screen, open side space, no text overlap, readable sizes, sun and tree visibility, console errors): 127 of 127 passed.

The other results:

| Check | Result |
| --- | --- |
| Geometry comparison with `main` at 390 × 844, 768 × 1024, 800 × 1000 and 1000 × 800 (phones and tablets), both themes | 8 of 8 identical |
| Geometry at 2560 × 1440 | identical to `main` after the artwork rule was limited to below 120em |

Limitations: Chromium only, and CSS viewports rather than the owner's physical laptop or operating-system display scaling. The reference was compared by eye and by measured proportions, not by pixel comparison. At 1024 px the tree is small (about 133 px), because the content needs most of the width there.
