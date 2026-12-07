# Requirements Specification — Professional Cybersecurity Portfolio (MVP)

| | |
| --- | --- |
| **Status** | **Approved requirements baseline** (owner merged PR #2 on 2026-12-06). **RC-18 (2026-12-07, owner responsive scaling correction, D-074):** FR-20.9 and FR-20.11 revised again; NFR-15 added (laptop and standard-desktop proportions); takes effect when PR #9 is merged. **RC-17 (2026-12-07, owner production layout correction, D-073):** FR-20.9 revised (the tree is sized responsively and shown from 75em instead of 100em); FR-20.11 added (laptop and standard-desktop hero composition); takes effect when the correction pull request is merged. **RC-16 (2026-12-07, final owner-requested feature, D-072):** FR-22 (Home featured projects carousel) added; takes effect when PR #7 is merged. **RC-15 (2026-12-07, owner final targeted corrections, D-071):** FR-18.11 skill hover revised to about 1.25 with intentional overlap; FR-21.8 revised (GG24 Checkerboard in every portfolio header and as favicon, Split G24 in the footer, Sunset Split G24 colours); takes effect when PR #7 is merged. **RC-14 (2026-12-07, owner scope decision D-070):** FR-21.10 fixes the release scope at six projects; the AI Flashcard application is a potential future enhancement, not a release requirement; Iteration 4B is cancelled. **RC-13 (2026-12-06, owner acceptance refinements of v0.4A, D-064 to D-069):** FR-17.15 result motion slowed (about 0.5–0.65 s, fading copies of leaving cards), FR-17.18 unified results grid, FR-18.11 skill card hover, FR-20.10 fuller Sunset tree, FR-21.8 and FR-21.9 (logo identity and favicon, Task Tracker provenance); takes effect when PR #7 is merged. **RC-12 (2026-12-06, Iteration 4A, D-057 to D-063):** FR-21 (interactive applications) added; takes effect when the v0.4A pull request is merged. RC-08 to RC-11 took effect with PR #6. **RC-09 (2026-12-06, owner acceptance review of v0.3, D-042 to D-046):** FR-17 revised again (prefix matching for every term length; multi-select tag filter replaces Include tags); FR-12.1 email link activated with the owner-approved public address; FR-18 revised (reversible scroll-linked reveals, theme crossfade, performance criteria); FR-19 (rotating experience highlights) and FR-20 (ambient decorative motion with a pause control) added; takes effect when the v0.3 pull request (PR #6) is merged. **RC-08 (2026-12-06, owner v0.3 authorization, D-040):** appearance modes renamed Twilight, Sunset, and System, with Twilight as the default (FR-08.6); stored values revised (FR-09.3, FR-09.4); motion requirements added (FR-18) and the motion accessibility criteria of RC-03 applied (section 3.1); takes effect when the v0.3 pull request is merged. RC-07 took effect with PR #5. **RC-07 (2026-12-06, owner acceptance review of v0.2, D-037):** FR-17 revised to title-focused token search with an Include tags option and a year filter; the category buttons of FR-06 and FR-07 are superseded. **RC-06 (2026-12-06, Iteration 2, D-033, D-034):** System appearance mode clarified (FR-08.5); email link deferred until the owner approves a public address (FR-12.1); content requirements CR-01 to CR-06 supplied by the owner in `portfolio-content.md`; category buttons derived from the cards (FR-06.1); the status shows the count from initialization (FR-15.1). RC-04 and RC-05 took effect when the owner merged PR #4. Earlier: with clarifications RC-01 and RC-02 approved by the owner in the Phase 3 design review (D-026) and applied here (PR #3 merged). RC-03 is approved conditionally (section 3.1). **RC-05 (2026-12-06, D-031, D-032):** Home link removed from the navigation; breadcrumbs and back links on every non-home page; project keyword search added as FR-17 for Iteration 2. **RC-04 (2026-12-06, D-030):** the owner replaced the single-page architecture with a multi-page static site after reviewing the v0.1 implementation; the terms, FR-01, FR-10, FR-14, NFR-12, NFR-14, and US-13 were revised and FR-16 added (section 11). These revisions take effect when the owner merges the Iteration 1 pull request (PR #4). |
| **Owner** | Gray (`NihilAdest`) — sole approval authority |
| **Prepared by** | Claude (Opus 5.5), implementation agent, from the owner's Phase 2 task specification and approved decisions |
| **Last updated** | 2026-12-06 (Phase 5, Iteration 1: RC-04 multi-page revision; earlier RC-01 to RC-03; see section 11) |
| **Related** | [`architecture.md`](architecture.md) · [`security.md`](security.md) · [`planning.md`](planning.md) · [`decisions.md`](decisions.md) · [`assignment.md`](assignment.md) · [`ai-interaction-log.md`](ai-interaction-log.md) · [`../CLAUDE.md`](../CLAUDE.md) |

This document is the single source for the MVP's functional and non-functional requirements, content requirements, user personas, user stories, acceptance criteria, and requirements traceability (D-013). It specifies **what** the site must do and how each requirement will be judged. It does **not** specify layout, visual design, file structure, or code; those belong to Phase 3 (`architecture.md`, `security.md`).

---

## 1. Conventions

### 1.1 Status of this document

- The functional requirement baseline **FR-01 to FR-15** and the list of non-functional requirement areas were supplied by the owner as the approved baseline (D-023).
- The acceptance criteria, measurable thresholds, personas, user stories, and traceability below were drafted by Claude, reviewed by the owner with ChatGPT (GPT-6.2), and corrected. The owner approved the eight proposals in section 9 (D-024). This document becomes the **approved requirements baseline when the owner merges PR #2**; until then it is not approved.
- Nothing in this document claims that any requirement has been implemented, tested, or verified. Application code now exists (Iterations 1 and 2); the checks run so far are development checks in Chromium recorded in `ai-interaction-log.md`, not the formal Phase 6 tests. Browser compatibility, accessibility, security, and performance are **engineering targets**, not verified compliance. Verification results will be recorded only in `testing.md` (Phase 6) as they actually occur.

### 1.2 Requirement classification

| Class | Meaning |
| --- | --- |
| **Mandatory** | Must be met for the MVP to be complete. |
| **Mandatory (enhancement)** | Must be met when JavaScript runs. Depends on JavaScript, so it must degrade as FR-14 and NFR-11 require. |
| **Conditional** | Applies only if a stated condition holds. If the condition does not hold, the stated alternative behavior is required instead. |

### 1.3 Terms

| Term | Meaning |
| --- | --- |
| Main pages (RC-04) | Home, Projects, Skills, Experience, and About & Contact: the pages in the global navigation (`architecture.md` section 22). Home is `index.html` at the site root; each other main page is the `index.html` of its own folder. |
| Main sections (superseded by RC-04) | Originally the sections of the single page: Introduction (`#intro`), About (with Education), Experience, Skills, Projects, and Contact. Their content now lives on the main pages. Kept for traceability. |
| Case study page (RC-04) | A page dedicated to one project, at `projects/<slug>/`, linked from its project card (FR-16). |
| Project card | One project entry on the Projects page (and as a shorter preview in Home's featured projects), written as static HTML. |
| JavaScript-dependent control | Any control that works only with JavaScript: the category filter, the theme toggle, and a mobile menu toggle if one is used. |
| Approved content | Personal or professional content supplied or approved by the owner (section 4). |
| Viewport width | Width of the browser viewport in CSS pixels. |
| Release | The state of `main` deployed to GitHub Pages for submission. |

### 1.4 Verification methods

| Code | Method | Description |
| --- | --- | --- |
| **A** | Automated | Playwright browser test (planned; development-only dependency, added only when authorized). |
| **M** | Manual | Hands-on check by the owner or Claude in a real browser, including keyboard-only and screen-reader checks. |
| **T** | Tool-assisted | Measurement with a browser-built tool that adds no project dependency: Chrome DevTools Lighthouse, DevTools device mode, a contrast checker. |
| **R** | Review | Inspection of source, content, repository, or diff. |

Planned test identifiers use the forms `T-A-nn` (automated), `T-M-nn` (manual), `T-T-nn` (tool-assisted), and `T-R-nn` (review). They are reserved for Phase 6 and may be renamed there. **No test exists yet.**

---

## 2. Functional requirements

### 2.1 Summary

| ID | Requirement | Class |
| --- | --- | --- |
| FR-01 | Display a professional introduction. | Mandatory |
| FR-02 | Display educational background and professional experience. | Mandatory |
| FR-03 | Display categorized technical skills. | Mandatory |
| FR-04 | Display technical projects, descriptions, and technologies. | Mandatory |
| FR-05 | Support native expandable and collapsible project details. | Mandatory |
| FR-06 | ~~Support JavaScript project category filtering.~~ Superseded by RC-07: category buttons removed; categories stay on cards and are searchable through Include tags (FR-17.2). | Superseded |
| FR-07 | ~~Provide an All filter that restores every project.~~ Superseded by RC-07: "All years" and Reset restore every project (FR-17.5, FR-17.8). | Superseded |
| FR-08 | Support light and dark appearance modes (RC-08: Twilight and Sunset, plus System; Twilight is the default). | Mandatory (enhancement) |
| FR-09 | Persist theme preferences across visits when browser storage is available. | Conditional (storage available) |
| FR-10 | Provide navigation between the site's pages (originally anchor-based navigation between sections; revised by RC-04). | Mandatory |
| FR-11 | Provide responsive mobile navigation. | Mandatory |
| FR-12 | Provide approved professional contact and profile links. | Mandatory |
| FR-13 | Provide a résumé PDF link if a public-safe résumé is available. | Conditional (owner provides a public-safe résumé) |
| FR-14 | Preserve essential content when JavaScript is unavailable. | Mandatory |
| FR-15 | Announce updated project filtering results to assistive technologies. | Mandatory (enhancement) |
| FR-16 | Provide a case study page for each project (added by RC-04). | Mandatory |
| FR-17 | Support project title search combined with a multi-select tag filter and a year filter (added by RC-05; revised by RC-07 and RC-09). | Mandatory (enhancement) |
| FR-19 | Rotate the Home experience highlights automatically; each highlight links to the Experience page (added by RC-09; revised by RC-10: no visible controls). | Optional enhancement |
| FR-20 | Provide a continuous atmospheric background per theme behind all Home sections, plus hero atmosphere (added by RC-09; revised by RC-10: continuous shared layer, richer Sunset palette, no pause control; revised by RC-11: Sunset refinement). | Optional enhancement |
| FR-18 | Provide progressively enhanced motion: reversible scroll-linked reveals, a scroll-linked hero, and a theme crossfade, never at the cost of content visibility or performance (added by RC-08; revised by RC-09). | Optional enhancement |
| FR-21 | Present standalone interactive applications in the Projects section, each with an overview page and an independently reachable application (added by RC-12). | Mandatory (v0.4A) |

### 2.2 Acceptance criteria

Each criterion is written to be checked as pass or fail. Originally "the page" meant the single page, `index.html`; after RC-04 a criterion applies to every page of the site unless it names a page.

**FR-01 — Professional introduction** (Mandatory)
- FR-01.1 The introduction is the first section of the Home page after the site header and navigation (RC-04).
- FR-01.2 It contains the owner's approved name, a professional focus or title, and a summary of at most 100 words, all from approved content.
- FR-01.3 Every page has exactly one `h1`. On Home it is in the introduction (RC-04).

**FR-02 — Education and experience** (Mandatory)
- FR-02.1 Education entries show, from approved content: degree, institution, concentration, and dates or expected graduation.
- FR-02.2 Experience entries show, from approved content: role, organization (or an owner-approved generic description), dates, and responsibilities.
- FR-02.3 No entry contains confidential employer information or details the owner has not approved (NFR-08).

**FR-03 — Categorized skills** (Mandatory)
- FR-03.1 Skills are grouped under at least two category headings, from approved content (for example: security, networking, systems administration, cloud, programming).
- FR-03.2 Every skill is shown as text. Skills are not represented only by images, icons, or graphical ratings such as progress bars.

**FR-04 — Projects** (Mandatory)
- FR-04.1 Each project card shows, without expanding: a title, a summary of one or two sentences, and a list of technologies used.
- FR-04.2 Each project card has at least one category, written in the HTML as a data attribute. A card may have more than one category.
- FR-04.3 All project content is written in the HTML. No project content is loaded from JSON or generated by JavaScript (D-004).

**FR-05 — Expandable project details** (Mandatory)
- FR-05.1 Each project's extended details are inside a native `<details>` element whose `<summary>` identifies the project.
- FR-05.2 Details are collapsed when the page loads.
- FR-05.3 Each `<details>` element opens and closes with a mouse click, a tap, and the Enter or Space key, with and without JavaScript.
- FR-05.4 Opening one project's details does not open, close, or hide any other project's details.

**FR-06 — Category filtering** (Mandatory, enhancement) — **Superseded by RC-07 (D-037).** The owner removed the category buttons after acceptance testing; category labels remain on cards and case studies and are searchable with Include tags (FR-17.2). FR-06.3 (hidden cards) and FR-06.6 (hidden until initialized) carry over as FR-17.13 and FR-17.11. Original criteria kept as history:
- FR-06.1 Filter controls are native `<button>` elements, one for each category plus All (FR-07). *RC-06:* the category buttons are derived at initialization from the categories written on the static project cards (slug in `data-category`, visible label in the card's categories line), so adding a project with a new category needs no separate button markup. The All button is static markup.
- FR-06.2 Only categories assigned to at least one project are offered, so no category returns zero projects.
- FR-06.3 Selecting a category shows every card that has that category and hides every card that does not. Hidden cards are not visible, not focusable, and not exposed to assistive technology.
- FR-06.4 The selected control is indicated programmatically (for example, `aria-pressed="true"`) and visually by a means other than color alone.
- FR-06.5 Filtering happens without reloading the page and without moving keyboard focus away from the control that was activated.
- FR-06.6 Filter controls are not present or not visible until the filtering script has initialized. If JavaScript is disabled or the script fails to load, no filter control is shown and all projects are visible (FR-14).

**FR-07 — All filter** (Mandatory, enhancement) — **Superseded by RC-07**; replaced by All years and Reset (FR-17.5, FR-17.8). Original criteria kept as history:
- FR-07.1 An All control is selected when the page loads, and every project is visible.
- FR-07.2 After any category is selected, selecting All shows every project card. The number of visible cards equals the total number of cards.

**FR-08 — Light and dark modes** (Mandatory, enhancement)
- FR-08.1 A native `<button>` switches between light and dark modes. Its accessible name or state identifies the current or target mode.
- FR-08.2 Switching changes the page's colors without a reload and without moving focus.
- FR-08.3 Both modes meet the contrast requirements in NFR-05.
- FR-08.4 Without JavaScript, the page displays in one readable default mode and the theme toggle is not shown. (Whether the default follows the operating-system preference is open decision OD-08.) *Resolved (D-026): the default follows the operating-system preference through CSS.*
- FR-08.5 *(RC-06, clarification, D-034)* The appearance control offers three modes: **Light**, **Dark**, and **System**, as native toggle buttons in one labelled group with `aria-pressed` on the active mode. System is the default when no explicit choice is stored; it follows the operating-system preference and keeps following it if that preference changes. Choosing System removes the stored preference, so FR-09.3 (only `light` or `dark` is ever stored) still holds. The control is on every page and usable at 320 px. This clarifies FR-08.1 ("switches between light and dark modes"): the two explicit modes are still the ones switched between; System represents "no explicit choice".

- FR-08.6 *(RC-08, D-040; supersedes the defaults of FR-08.4 and FR-08.5)* The appearance control offers **Twilight** (dark), **Sunset** (light), and **System**, as native toggle buttons in one labelled group with `aria-pressed` on the active mode. With no stored preference, and without JavaScript, Twilight is shown, whatever the operating-system setting. System is an explicit choice: it shows Sunset when the operating system prefers light and Twilight otherwise, and follows changes live. FR-08.1 to FR-08.3 apply to Twilight and Sunset as the two modes. *Superseded RC-06 wording:* System was the default and was represented by the absence of a stored value.

**FR-09 — Theme persistence** (Conditional: browser storage available)
- FR-09.1 When storage is available: after the visitor selects a mode, reloading the page or opening it again in the same browser profile shows the selected mode.
- FR-09.2 When storage is unavailable or throws an error: the toggle still switches modes for the current page view, no uncaught error is reported in the console, and all content remains available.
- FR-09.3 The site stores only the theme preference, under a single key, with a value of either light or dark. Any other stored value is ignored and the default applies. *RC-08:* the stored values are `twilight`, `sunset`, and `system`, so an explicit System choice is distinguishable from no preference.
- FR-09.4 *(RC-08)* Values saved by v0.2 remain compatible: `dark` is applied as Twilight and `light` as Sunset, and the stored value is rewritten once to the new name. A choice made in one open tab is applied in the site's other open tabs.

**FR-10 — Site navigation between pages** (Mandatory; revised by RC-04, originally "anchor-based navigation between website sections")
- FR-10.1 Every page has the same global navigation, in the same position, with one link to each main page in this order: Projects, Skills, Experience, About & Contact (RC-05: the separate Home link was removed; the owner's name and logo are the link to Home, FR-10.4). A future Showcase link is added only when the showcase exists.
- FR-10.2 Each navigation link loads its page (an ordinary link to the page's folder, relative URL); no link depends on client-side routing.
- FR-10.3 The navigation link to the current page carries `aria-current="page"` and is visibly marked by more than color alone. On a case study page, Projects is marked. On Home, no navigation link is marked; the brand link carries `aria-current="page"` instead (RC-05).
- FR-10.4 The owner's name and logo in the header form one link to Home on every page and are the primary way back to Home; its accessible name identifies Home (for example "Gray Gonzalez, home").
- FR-10.5 Navigation works with JavaScript disabled.
- FR-10.6 Every page loads correctly when opened directly by its URL (not only through navigation), including nested pages, and all of its stylesheets, icons, and links resolve.
- FR-10.7 In-page targets that remain (for example `about/#contact`) are not hidden behind a fixed or sticky header (WCAG 2.4.11).
- FR-10.8 Every page except Home has breadcrumb navigation (RC-05): a `nav` element with the accessible name "Breadcrumb" containing an ordered list from Home to the current page (Projects: Home / Projects; case study: Home / Projects / project title; Skills: Home / Skills; Experience: Home / Experience; About & Contact: Home / About & Contact). Ancestors are links to their pages; the last item identifies the current page with `aria-current="page"`. Home has no breadcrumb.
- FR-10.9 Every page except Home has a visible back link to its parent page (RC-05): "Back to home" on Projects, Skills, Experience, and About & Contact; "Back to projects" on case study pages. It is an ordinary link with a fixed relative destination, not browser history, so it works without JavaScript and when the page was opened directly from another website. It has the same placement and style on every page, is keyboard operable, and shows the standard focus indicator.
- *Superseded RC-04 wording (FR-10.1, FR-10.3):* the navigation began with a Home link, and on Home that link carried `aria-current="page"`.
- *Superseded original (single page):* FR-10.1 link to each main section; FR-10.2 fragment links matching one element; FR-10.3 heading not hidden after scrolling; FR-10.4 works without JavaScript.

**FR-11 — Responsive mobile navigation** (Mandatory)
- FR-11.1 At every viewport width from 320 to 767 px, every navigation link is reachable and operable by touch and by keyboard, without causing horizontal page overflow (NFR-01).
- FR-11.2 Each navigation link's target area is at least 24 × 24 CSS px, or meets the spacing exception of WCAG 2.5.8.
- FR-11.3 If a collapsible menu is used, its toggle is a native `<button>` that exposes its state (`aria-expanded`), opens and closes with the keyboard, and is not shown without JavaScript. Without JavaScript, all navigation links are visible.
- FR-11.4 The 768 px threshold is a planning value; Phase 3 may set a different breakpoint, and the criteria then apply below that breakpoint.

**FR-12 — Contact and profile links** (Mandatory)
- FR-12.1 The Contact section contains an email link (`mailto:`) and the profile links the owner approves (for example, GitHub and LinkedIn). *RC-09 (D-044, superseding the RC-06 condition):* the owner approved `graygonzalez.24@proton.me` for public portfolio use; the About & Contact page lists Email, LinkedIn, and GitHub with consistent styling and decorative icons. No phone number, home address, contact form, backend, or third-party email service. *History (RC-06, D-033):* the email link was conditional on owner approval of a public address; until then only LinkedIn and GitHub were shown.
- FR-12.2 Each link has descriptive text or an accessible name that identifies the destination (not "click here", not an icon alone).
- FR-12.3 Every website link (for example, a profile URL) uses `https://` and, when opened at verification time, loads the intended, owner-approved page.
- FR-12.4 The email link's `href` is `mailto:` followed by exactly the owner-approved address, with no other parameters unless approved, and the visible or accessible text identifies it as email. Verification inspects the address and link format only: no email is sent, and email delivery is not tested or claimed.
- FR-12.5 The site contains no phone number, physical address, or contact form.
- FR-12.6 Any link that opens a new tab or window includes `rel="noopener"`.

**FR-13 — Résumé link** (Conditional: the owner provides and approves a public-safe résumé PDF)
- FR-13.1 If the condition holds: the page contains a link to the PDF using a relative URL; the file exists in the repository at that path with matching case; and the link text identifies the file as a PDF.
- FR-13.2 Before the PDF is committed, the owner reviews its visible content and document metadata (for example, author, title, and authoring software) and confirms they are public-safe.
- FR-13.3 If the condition does not hold at release: the page contains no résumé link, no placeholder, and no broken link.

**FR-14 — Content without JavaScript** (Mandatory)
- FR-14.1 With JavaScript disabled, on every page, all content is present and readable: every project card with its summary, technologies, and `<details>` content, every case study, and every contact link (RC-04: applies to every page).
- FR-14.2 With JavaScript disabled, no JavaScript-dependent control is shown (filter controls, theme toggle, menu toggle).
- FR-14.3 With JavaScript disabled, no loading indicator or "requires JavaScript" message replaces content.

**FR-15 — Filter result announcements** (Mandatory, enhancement)
- FR-15.1 A status region (`role="status"` or `aria-live="polite"`) exists in the page when filtering initializes, before any selection. *RC-06:* it shows the current count from initialization ("Showing all 3 projects"); the text is written while the control group is still hidden, so it is not intended to be announced on page load (screen-reader behavior on load is unverified, T-M-04).
- FR-15.2 After each filter selection, including All, the region's text states the number of projects shown and the selected category (for example, "Showing 3 of 8 projects: Networking").
- FR-15.3 The announcement does not move focus.
- FR-15.4 With a screen reader (NVDA or Windows Narrator on the owner's Windows machine), the announcement is spoken after a selection.

**FR-16 — Project case study pages** (Mandatory; added by RC-04)
- FR-16.1 Each project on the Projects page has a dedicated case study page at `projects/<slug>/`, and its card links to it with link text that identifies the project.
- FR-16.2 A case study page shows the project title, summary, role, timeframe, categories, technologies, and sections for overview, problem, architecture, implementation, results, and lessons learned, from approved content; sections without approved content are removed before release.
- FR-16.3 A case study page offers a way back to the Projects page (breadcrumb and a back link).
- FR-16.4 Project cards keep a short summary and native `<details>` (FR-04, FR-05); the extended description lives on the case study page.

**FR-17 — Project search, tag filter, and year filter** (Mandatory, enhancement; added by RC-05; revised by RC-07; **revised by RC-09** after owner acceptance review of v0.3, D-043)
- FR-17.1 The Projects page has a search field labelled "Search project titles" (native `<input type="search">` with a `<label>`), operable with the keyboard.
- FR-17.2 The search covers **project titles only**. Technologies and categories are filtered with the tag filter (FR-17.15), not by typing. Summaries, expanded details, case study text, and other page content are never searched. The static cards are the only data source: no JSON copy, database, external search service, or library.
- FR-17.3 Text and query are compared case-insensitively and split into tokens at any character that is not a letter or digit, so whitespace, punctuation, and hyphens separate words ("AI-Assisted" gives "ai" and "assisted"). Leading, trailing, and repeated spaces are ignored; an empty query (or one with no letters or digits) matches every card. Results update live while typing.
- FR-17.4 *Revised by RC-09:* every query term, **whatever its length**, matches a title word that **starts with** it. A card matches when **every** term matches (AND; order does not matter). There is no substring matching inside words ("ai" does not match "container"). *History (RC-07):* terms of one or two characters had to equal a whole word.
- FR-17.5 A "Year" filter (native `<select>`) offers "All years" (selected at load) and one option per year derived from the cards' timeframe `<time datetime>`, newest first.
- FR-17.6 Title search, tags, and year share one filtering state and one update function: a card is shown only if it matches the title query **and** (when any tag is selected) at least one selected tag **and** the year. Changing one keeps the others.
- FR-17.7 Clear search empties the query, keeps tags and year, and returns focus to the search field.
- FR-17.8 "Reset search and filters" empties the query, clears every tag, selects All years, closes the tag panel, and returns focus to the search field.
- FR-17.9 The status region (FR-15) shows the count from initialization and after every change, naming the query, the selected tags, and the year when applicable (for example "Showing 1 of 3 projects with titles matching “aws”, tagged EC2 or Nginx from 2026"). Typing updates cards at once; the announcement is debounced.
- FR-17.10 When nothing matches, a visible message says so and suggests other keywords, different tags or All years, or reset.
- FR-17.11 All search controls are hidden until the script has initialized. Without JavaScript every project is visible (FR-14).
- FR-17.12 The query and the tag search are treated as plain text: never inserted as HTML, never used to build a regular expression, not stored, not placed in the URL, not sent anywhere.
- FR-17.13 Hidden cards are not visible, not focusable, and not exposed to assistive technology.
- FR-17.15 *Added by RC-10 (revised by RC-13 below; kept as history):* result motion. Results still change immediately on every keystroke and change (no delay, no loading state); cards that appear fade and rise in with a restrained stagger (at most four steps of 45 ms), and cards that stay visible but move glide to their new position (about 0.3 s, transform and opacity only). Nothing animates under reduced motion. Matching rules, tags, and year filter are unchanged.
- FR-17.15 *Revised by RC-13 (D-065):* result motion is slower and smoother. Results still change immediately (no delay, no loading state). Entering cards fade and rise in over about 0.56 s with a stagger of at most four 55 ms steps; staying cards glide to their new position over about 0.6 s; leaving cards are hidden at once while a decorative, `aria-hidden`, inert copy fades out in place over about 0.5 s. Successive changes cancel running animations and continue from what is on screen: no flicker, no build-up, no stale result. Nothing animates under reduced motion. *Note:* the identifier FR-17.15 is also used below for the tag filter (an earlier numbering duplication, kept unchanged so existing references stay valid).
- FR-17.18 *Added by RC-13 (D-066):* unified results. With no query, tag or year the page shows the two titled collections (FR-21.1). While the query is not blank or any tag or year is selected, all matching projects appear in one responsive grid (one, two or three columns as before) where case studies and applications can share a row; the group headings and the gap between groups are not shown, and each card shows its project type ("Case study" or "Interactive application"). The result count is unchanged. Clearing everything restores the collections. Without JavaScript the collections are shown and no type labels appear.
- FR-17.14 Owner acceptance examples (RC-09): "a" shows AWS VPC & Secure Cloud Networking and AI-Assisted Professional Portfolio; "aw" shows AWS; "ai" shows AI-Assisted; "l", "lin", and "fire" show Linux Firewall & Port Forwarding; "port" shows Linux Firewall and AI-Assisted Portfolio; "ai" never matches "container".
- FR-17.15 A tag filter replaces the Include tags checkbox: a button ("Filter by tag", showing the number selected) opens a panel of native checkboxes, one per tag derived from the cards' technology lists and category labels. Tags are ordered by the number of projects that carry them (most first), then alphabetically; the order is computed once for the whole collection and does not change while filtering. Each option shows its project count, also in its accessible name. The panel has an optional "Find a tag" field (prefix matching).
- FR-17.16 Selected tags combine with OR; they appear as removable chips (buttons named with the tag and "remove tag"); a "Clear tags" button clears tags only.
- FR-17.17 Keyboard: the button opens and closes the panel (Enter or Space), focus moves to the tag search on opening, Arrow Up and Arrow Down move between the search and visible options, Space toggles an option, Escape closes the panel and returns focus to the button; clicking or tabbing outside closes it. Removing a chip moves focus to the next chip, or to the button when none is left. The panel fits within the viewport on small screens.

*FR-17 as revised by RC-07 (superseded by RC-09, kept as history):* title-only search with an "Include tags" checkbox; one- and two-character terms matched whole words only.

<details><summary>FR-17 text from RC-07 (history)</summary>

**FR-17 — Project search and year filter** (Mandatory, enhancement; added by RC-05; **revised by RC-07** after owner acceptance testing of v0.2, D-037)
- FR-17.1 The Projects page has a search field labelled "Search project titles" (native `<input type="search">` with a `<label>`), operable with the keyboard.
- FR-17.2 By default the search covers **project titles only**. An "Include tags" checkbox (native, labelled, unchecked at load) extends it to the card's technology tags and category labels. Summaries, expanded details, case study text, and other page content are never searched. The static cards are the only data source: no JSON copy, database, external search service, or library.
- FR-17.3 Text and query are compared case-insensitively and split into tokens at any character that is not a letter or digit, so whitespace, punctuation, and hyphens separate words ("AI-Assisted" gives "ai" and "assisted"). Leading, trailing, and repeated spaces are ignored; an empty query (or one with no letters or digits) matches every card.
- FR-17.4 A query term of one or two characters matches only a **whole token**; a term of three or more characters matches a token that **starts with** it. A card matches when **every** term matches one of its searchable tokens (order does not matter). There is no substring matching inside words.
- FR-17.5 A "Year" filter (native `<select>`) offers "All years" (selected at load) and one option per year that appears in at least one card's timeframe (`<time datetime>` in the card), newest first. Years are derived from that metadata, never entered separately or invented; a card without a timeframe year appears only under All years. Adding a project with a new year needs no change to the filter markup.
- FR-17.6 Search, Include tags, and Year share one filtering state: a card is shown only if it matches the query in the selected fields **and** the selected year. Changing one keeps the others.
- FR-17.7 A Clear search button empties the query, keeps Include tags and Year, and returns focus to the search field.
- FR-17.8 A "Reset search and filters" button empties the query, unchecks Include tags, selects All years, and returns focus to the search field.
- FR-17.9 The status region (FR-15) shows the matching count from initialization ("Showing all 3 projects") and after every change, naming the query, the fields, and the year when applicable (for example "Showing 1 of 3 projects matching “JavaScript” in titles and tags from 2026"). While typing, the cards update at once and the announcement is debounced.
- FR-17.10 When nothing matches, a visible message says so and suggests other keywords, Include tags, All years, or reset.
- FR-17.11 All search controls are hidden until the script has initialized. Without JavaScript, or if the script fails, no control is shown and every project is visible (FR-14).
- FR-17.12 The query is treated as plain text: never inserted as HTML, never used to build a regular expression (`security.md` section 8.5), not stored, not placed in the URL, not sent anywhere.
- FR-17.13 Hidden cards are not visible, not focusable, and not exposed to assistive technology; focus stays in the field while typing.
- FR-17.14 Owner acceptance examples (RC-07): "AI" and "ai" show only AI-Assisted Professional Portfolio; "fire" shows Linux Firewall & Port Forwarding; "JavaScript" shows no project with Include tags off and AI-Assisted Professional Portfolio with it on; year filtering works with title and tag searches.
- *Not included (remain deferred):* global site search, autocomplete or suggestions, fuzzy or typo-tolerant matching, searching summaries or case study text.
- *Superseded RC-05 wording (kept as history; replaced by RC-07 because owner acceptance testing found that substring matching gave incidental matches, for example "ai" inside "container"):*
  - FR-17.1 The Projects page has a search field with a visible label (native `<input type="search">` and `<label>`), operable with the keyboard.
  - FR-17.2 The search matches each project's title, summary, technologies, and categories, as written in the static project cards. The cards are the only data source: no JSON copy, database, external search service, or dependency.
  - FR-17.3 Matching is case-insensitive. A card matches when it contains every whitespace-separated keyword of the query (keyword order does not matter). Leading and trailing spaces are ignored; an empty query matches every card.
  - FR-17.4 Search combines with category filtering: a card is shown only if it matches the selected category (All matches every category) **and** the query. Changing either one keeps the other.
  - FR-17.5 A clear-search control (a native `<button>` with an accessible name) empties the query, shows the cards that match the current category again, and returns focus to the search field. Clearing does not change the selected category.
  - FR-17.6 After each change of query or category, the status region of FR-15 states the number of matching projects (for example "Showing 2 of 6 projects matching “firewall” in Networking"). Announcements while typing are debounced so a screen reader is not interrupted on every keystroke.
  - FR-17.7 When nothing matches, a visible message says so and suggests clearing the search or choosing All; the message is also announced.
  - FR-17.8 The search control, like the filter, is hidden until its script has initialized (FR-06.6). Without JavaScript, no search control is shown and every project is visible (FR-14).
  - FR-17.9 The query is treated as plain text: it is never inserted into the page as HTML and never used to build a regular expression (`security.md` section 8.5); it is not stored or sent anywhere.
  - FR-17.10 Hidden cards follow FR-06.3 (not visible, not focusable, not exposed to assistive technology); focus stays in the search field while typing.
  - *Not included (remain deferred):* global site search, autocomplete or suggestions, fuzzy or typo-tolerant matching, searching case study page text.

---

</details>

**FR-18 — Motion and visual enhancement** (Optional enhancement; added by RC-08; **revised by RC-09**, D-042)
- FR-18.1 *Revised by RC-09:* marked content (Home sections, featured project cards, skill cards, experience milestones, About sections, case study sections) fades and slides in as it enters the viewport while scrolling down, reverses when it leaves through the bottom edge while scrolling up, and plays again on the next pass. Translations are small (at most 1.5rem); sibling cards are staggered by a short scroll distance. Content is fully visible once a short distance (at most 8rem, or 60 % of the element) inside the viewport, so it is never translucent while being read; leaving through the top edge changes nothing. *History (RC-08):* reveals played once and never reversed.
- FR-18.2 Only opacity and transform are animated; no animation moves the page, intercepts or smooths scrolling, or requires interaction. Scroll-linked effects use CSS scroll-driven animations where supported, with no script running per scroll frame.
- FR-18.3 With JavaScript disabled or under `prefers-reduced-motion: reduce`, all content is visible at once and nothing is animated. In browsers without scroll-driven animations, a fallback script reproduces the reversible reveal; if it fails to load, content is visible within about 1.5 s (CSS failsafe).
- FR-18.4 Turning on reduced motion during a visit shows all content and stops scroll effects.
- FR-18.5 Keyboard focus inside a not-yet-revealed element shows it at once, fully opaque and in place.
- FR-18.6 Search and filter results never stay hidden because of animation state.
- FR-18.7 The Home hero has a layered decorative composition that drifts with scrolling (scroll-linked, `aria-hidden`), plus a one-time line drawing on load lasting under five seconds; disabled under reduced motion.
- FR-18.8 No page has horizontal overflow because of animation offsets (NFR-01).
- FR-18.9 *Added by RC-09:* a deliberate change between Twilight, Sunset, and System crossfades the page (about 0.4 s) instead of transitioning colors element by element; the control responds at once, rapid switching ends in the last choice, there is no flash of the wrong theme on load, and under reduced motion or without browser support the change is instant. Twilight default, explicit System, persistence, legacy migration, and cross-tab sync are unchanged (FR-08, FR-09).
- FR-18.10 *Added by RC-09:* performance. Animations are compositor-friendly (opacity and transform), avoid per-frame style recalculation and layout, pause when hidden or inactive, and target about 60 frames per second on typical hardware. Measured results are reported only as measured (PR #6, `architecture.md` 23.11); no frame rate is claimed without measurement.
- FR-18.11 *Added by RC-13 (D-067):* on devices with a hovering pointer, a skill card smoothly enlarges to about 1.05–1.07 with the theme's elevation and glow and shrinks back when the pointer leaves (about 0.35–0.45 s both ways), without layout shift, neighbour movement, clipping or new clickable behaviour; under reduced motion only the border and glow change.
  - *Revised by RC-15 (D-071):* on devices with a precise hovering pointer, a hovered skill card scales to about 1.25 (1.04 in the single-column layout, where the card already fills the content width) over about 440 ms eased both ways, is drawn above its neighbours and intentionally overlaps them, and stays above them while it shrinks back. Neighbours do not move, no ancestor clips the card, no horizontal overflow appears, and the contents stay legible. Under reduced motion only the border and glow change.

<details><summary>FR-18 text from RC-08 (history)</summary>

**FR-18 — Motion and visual enhancement** (Optional enhancement; added by RC-08, D-040, D-041)
- FR-18.1 Marked content (introduction, page headers, cards, sections) fades or slides in when it first enters the viewport, once; scrolling back never hides it again. Project and skill cards enter one after another, with a total stagger delay of at most about 0.6 s.
- FR-18.2 Only opacity and transform are animated for entrances; no animation moves the page, intercepts scrolling, or requires interaction.
- FR-18.3 With JavaScript disabled, under `prefers-reduced-motion: reduce`, or without `IntersectionObserver`, all content is visible at once. If the motion script fails to load, content is visible within about 1.5 s (CSS failsafe).
- FR-18.4 Turning on reduced motion during a visit shows all content and stops the scroll effects.
- FR-18.5 Keyboard focus never lands on hidden content: focusing inside a not-yet-revealed element reveals it at once.
- FR-18.6 Search and filter results never stay hidden because of animation state: after any search or filter interaction every project card is revealed, and a card shown again after filtering is visible.
- FR-18.7 The Home hero has a layered decorative composition that responds to scrolling; it is `aria-hidden`, does not move without scrolling (apart from a one-time line drawing on load lasting under five seconds), and is disabled under reduced motion.
- FR-18.8 No page has horizontal overflow because of animation offsets (NFR-01).

</details>

**FR-19 — Rotating experience highlights** (Optional enhancement; added by RC-09, D-045; **revised by RC-10**, D-051)
- FR-19.1 The Home "Experience highlights" area shows the Crystal Window & Door internship first and, after about five to six seconds (5.5 s), the IT Assistant role at ThorsmexUSA, then alternates. Wording is taken from the approved experience content; nothing is invented.
- FR-19.2 The change slides and crossfades within the existing card area; the area keeps the height of the tallest highlight, so nothing below moves; the window never scrolls.
- FR-19.3 *Revised by RC-10:* there are **no visible controls** (no Previous/Next, no pause button, no indicators, no position number). **Each highlight card is one link to the Experience page**; the "View full experience" link stays. Rotation pauses while the pointer is over the area, while keyboard focus is inside it, while it is off screen, and while the tab is hidden.
- FR-19.4 *Revised by RC-10:* both highlights stay in the accessibility tree and the tab order (the hidden one is only transparent and ignores the pointer); when keyboard focus reaches the hidden highlight it is shown at once. Automatic changes are not announced.
- FR-19.5 Under reduced motion there is no automatic rotation (the first highlight is a static preview; the second is still reachable by keyboard and by screen reader). Without JavaScript both highlights are listed in full. The Experience page is unchanged.
- *History (RC-09):* Previous, Next, indicator buttons, and Pause/Resume controls; inactive highlight inert and hidden from assistive technology; manual changes announced politely.

**FR-20 — Atmospheric background and hero atmosphere** (Optional enhancement; added by RC-09, D-046; **revised by RC-10**, D-047 to D-050, after the owner rejected section-confined backgrounds and the tree's placement)
- FR-20.1 *Continuous background (RC-10):* one shared atmospheric layer runs behind all Home sections (and every other page), fixed to the viewport, so its elements are never confined to a section and keep animating while scrolling. On Home the section bands no longer paint full-width backgrounds or hard edges: each keeps only a soft tint that fades out before its edges, the separating rules fade toward both sides, and the contour lines fade in and out across section boundaries. Containers, cards, and spacing are unchanged; useful separation remains.
- FR-20.2 *Twilight (RC-10):* stars throughout the background (static faint field plus 26 twinkling stars with varied size, opacity, brightness, and period; pale blue, cyan, cool white; never in step; the theme stays mostly dark). Shooting stars cross large parts of the viewport (about 40–70 % of its width), stay visible for about 2.6–3.8 s with long trails that fade gradually, start at varied positions and times, and at most two are in flight, so one or two are visible most of the time. The hero constellation is kept and animated subtly: slow pulses on existing nodes and light travelling along the existing key edges (the existing scroll-linked drift remains). Occasional meteor showers (four to six parallel streaks at staggered intervals) appear in the empty upper-left hero area, behind content.
- FR-20.3 *Sunset (RC-10):* a warm wash (golden amber, dusty rose, warm peach, muted orange, terracotta) in the shared layer; soft warm clouds drifting left to right across the viewport at different speeds, never visibly resetting; thin breeze lines flowing left to right; an occasional small, distant flock of birds flying left to right with a wing beat. The sun keeps its position, with a warmer orange to dusty pink gradient, a slowly breathing warm glow, and heat lines rising over its lower half.
- FR-20.3a *Sunset refinement (RC-11, D-054, D-055):* the Sunset background is richer and deeper (golden near the sun, rose and terracotta elsewhere, deeper warm tones lower down) while remaining one continuous background; flowing contour lines and warm stippling appear in parts of it; clouds have irregular, recognizable silhouettes at the same subtlety; birds appear more often as singles, pairs, and small groups (at most two groups at a time) at varied heights, speeds, and wing beats. The heat lines are **removed**; instead the sun's lower edge fades and shimmers slowly as if seen through rising warm air (a transform-and-opacity approximation, D-055), without distorting text or cards. Twilight is unchanged (D-053).
- FR-20.4 *Removed by RC-10 (owner direction):* there is **no** background-animation control anywhere (the header Pause background animation button is removed; nothing is stored). Motion still stops under `prefers-reduced-motion: reduce` (static version), when the tab is hidden, when its theme is inactive, and (hero effects) when the hero is off screen. See the accessibility implication in section 3.1. *History (RC-09):* a header toggle paused ambient motion for the page view.
- FR-20.5 *Tree (RC-10):* a minimalist windswept tree silhouette (curved slender trunk, asymmetric branches mostly to the right, irregular foliage clusters with open space, dark umber; original local SVG recreated from the owner's shape reference) stands in the far-left decorative area of the Home hero, opposite the sun (left to right: tree, introduction, profile card, sun). It is not in the Experience highlights band. The trunk stays still; seven foliage groups sway independently, leaning with a breeze from the left. *Revised by RC-11:* a fuller canopy (15 clusters) with smaller branches; low bushes and grass tufts anchor the base; the upper trunk and branches bend slightly while the lower trunk stays rooted, and clusters and grass move with different timing and intensity.
- FR-20.6 *Leaves (RC-10):* now and then (at most two at a time) a leaf detaches from the canopy and travels across the whole hero from left to right on a curved, fluttering, rotating path, behind the introduction and the profile card and across the sun, and leaves past the right edge of the viewport. Leaves never interfere with reading or interaction.
- FR-20.7 All atmospheric elements are `aria-hidden`, ignore the pointer, cause no overflow, use only original local SVG or CSS, never flash, and animate only opacity and transform.
- FR-20.8 Text contrast is kept at 4.5:1 or more (3:1 for large text) over the rendered background, including the warm wash and clouds at rest (pixel-sampled check).
- FR-20.9 *Narrower screens (RC-10):* the tree is shown only where the space left of the content column can hold it (100em, about 1600 px, and wider); below that it and the leaves are hidden and not downloaded, without changing the layout. Below 48em the sun's animated glow is not shown, because the artwork sits behind the text there.
  - *Revised by RC-17 (D-073):* the tree is sized and placed responsively instead of using the 100em threshold. From 100em it fills the gutter beside the content as before; from 75em to 100em it has a reserved strip on the left of the hero (the copy starts after it) and is about 15–19rem wide. Below 75em there is no room beside the content, so it and the leaves are hidden and not downloaded.
- FR-20.11 *Added by RC-17 (D-073):* at 100 % browser zoom on standard laptop and desktop screens (verified at 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080), the hero composition is recognizable: from left to right the tree (Sunset), the introduction, and the profile card below a reserved area for the sun or constellation. The profile card does not cover the sun's upper three quarters or the lit constellation nodes between 64em and 100em, the hero fits the first screen, and the content stays readable. No forced zoom, CSS `zoom` or global scaling is used. The wide-screen composition from 100em and the layouts below 64em are unchanged.
  - *Revised by RC-18 (D-074):* the tree is shown from 64em (about 1024 px), sized from the space left of the content (at most 36rem; about 130–250 px wide on laptops). The card stays beside the sun or constellation and covers at most about 30 % of the sun, and at least two of the four lit constellation nodes stay visible. The hero and the start of Featured Projects fit inside the first screen at 1024 × 768, 1152 × 768, 1280 × 720, 1366 × 768 and 1440 × 900. The wide-screen composition from 120em and the layouts below 64em are unchanged.
- NFR-15 *Added by RC-18 (D-074):* on laptops and standard desktops (64em–120em) at 100 % browser zoom, the portfolio pages use a narrower content area with open space on both sides (at least 10 % of the width each), a one-line compact header, and a smaller type and spacing scale, while body text stays at least 15 px. No CSS `zoom`, forced browser scaling, global transform or script-based zoom is used. The standalone applications keep their own designs.
- FR-20.10 *Added by RC-13 (D-068):* the Sunset tree has a fuller canopy (larger gaps between clusters filled while the branch structure stays visible), more grass around the trunk and a larger, fuller low bush at its base; wind, foliage sway and drifting leaves are kept; the Sunset palette, sun, heat haze, clouds, birds, continuous background and all Twilight visuals are unchanged.
- *History (RC-09):* FR-20.1 one twinkling night sky with a single occasional shooting star; FR-20.2 a deciduous tree beside the Home experience highlights with single falling leaves; FR-20.4 the pause toggle.

**FR-21 — Interactive applications** (Mandatory for v0.4A; added by **RC-12**, D-057 to D-063)
- FR-21.1 The Projects page shows two titled collections, "Technical case studies" (the three case studies) and "Interactive applications" (Pomodoro Timer, Task Tracker, Snake), using the project card design. No separate navigation tab; Home's featured projects are unchanged.
- FR-21.2 Each application card shows the title, a concise description, technologies, categories (tags), the timeframe as `<time datetime>`, an original motif graphic, quick details with provenance, a "Project overview" link, and a launch link ("Launch application", or "Play Snake").
- FR-21.3 Each application has an overview page at `projects/<app>/` in the portfolio template (both themes) with breadcrumb, Back to projects, overview, purpose and intended users, features, technologies, implementation details, accurate provenance, previews, and a prominent launch link.
- FR-21.4 Each application runs from `apps/<app>/` by an ordinary relative link (no iframe), keeps its own design and storage, loads none of the portfolio's CSS or scripts, and has a "Back to portfolio project" link on every page, outside its own navigation.
- FR-21.5 The project search, tag filter, and year filter (FR-17) cover both collections with one state; tag counts include every project; a collection with no matching project is hidden with its heading.
- FR-21.6 The applications keep their original functionality (owner list, D-057): Pomodoro timers, durations, ring, tasks, archive and restore, statistics, streaks, cross-page timer, independent light and dark modes, shortcuts, three pages; Task Tracker add (button and Enter), validation, 100-character limit (D-061), complete and restore, delete, filters, counter, persistence; Snake gameplay, three difficulties, scores and per-difficulty high scores, keyboard, buttons and swipes, start, pause, resume, reset, auto-pause, collisions, food, win condition.
- FR-21.7 Security (D-062): each application page has its own meta CSP at least as strict as the portfolio's, including Trusted Types; no HTML sinks; namespaced storage keys validated on load; each app works when storage is blocked or corrupted and never touches the portfolio theme key or another app's key.
- FR-21.8 *Added by RC-13 (D-069):* logo identity. The Home header shows the GG24 Grid emblem beside the name; every other portfolio page header and the footer show the Split G24 wordmark. Both are local SVG with the same geometry in Twilight and Sunset, coloured by theme tokens, decorative (`aria-hidden`) with the brand link's accessible name and Home link unchanged. The favicon is the GG24 Grid (no 24-only variant), shown in the active theme where supported, with the Twilight icon and a 32 px PNG as fallbacks. The applications keep their own branding.
  - *Revised by RC-15 (D-071):* the GG24 Checkerboard (two-colour checkerboard quadrants with a continuous dark frame; Twilight `#49C8BD`/`#10212D`, Sunset `#F1BA91`/`#974E34`; no white lettering) appears beside the name in the main header of every portfolio page and is the favicon, switched with the theme. Split G24 is used in secondary placements (the footer). The Sunset Split G24 has a terracotta left section with a peach G, a peach right section with a terracotta "24" and a terracotta frame; the Twilight Split G24 is unchanged. Logo colours are branding tokens only; the theme palette is unchanged.
- FR-21.9 *Added by RC-13 (D-064):* timeframes and provenance. Pomodoro Timer shows 2026 (owner confirmed). Task Tracker shows December 2026 as its reconstruction and states that it began as a coursework assignment.
- FR-21.10 *Added by RC-14 (D-070):* release scope. The released portfolio contains exactly six projects: three technical case studies and three interactive static applications (Pomodoro Timer, Task Tracker, Snake). The site stays entirely static on GitHub Pages: no backend, AI API, API key, or external hosting. The AI Flashcard application considered earlier (D-058) is **not** a requirement of this release; it is a potential future enhancement after the academic submission.

### FR-22 Home featured projects carousel *(added by RC-16, D-072)*

- FR-22.1 Home's Featured projects section presents all six projects (the three case studies and the three applications) in one horizontal carousel, reusing the project card design, content and links; the heading and View all projects link are kept.
- FR-22.2 Three cards are visible at desktop widths (two on tablets, one on phones). Each step, automatic or manual, moves exactly one card with a continuous horizontal slide, and the carousel loops seamlessly.
- FR-22.3 Automatic advance follows the Experience highlights (FR-19): one step every 5.5 s, paused while the pointer is over the carousel, while keyboard focus is inside it, while the tab is hidden and while it is off screen; after a manual step the full interval restarts.
- FR-22.4 Previous and Next chevron buttons, outside the cards at the far left and right, move exactly one card; they are native buttons with accessible names, operable by keyboard, and hidden until JavaScript initializes. A horizontal touch swipe moves one card.
- FR-22.5 Every card and link exists once (no clones); the keyboard and reading order follow the listed order, and keyboard focus on a card outside the visible window shows it. Manual steps are announced politely; automatic steps are not.
- FR-22.6 No clipping of visible cards, no horizontal page overflow and no layout shift while the carousel turns. Under reduced motion nothing advances automatically and manual steps do not slide. Without JavaScript all six cards appear as a static grid.

## 3. Non-functional requirements

All NFRs are **Mandatory engineering targets**. They are verified in Phases 6 and 7; none is verified now.

| ID | Area | Measurable requirement | Verification |
| --- | --- | --- | --- |
| NFR-01 | Responsive layout | At each viewport width of 320, 375, 768, 1024, 1280, 1440, and 1920 px: the page's scroll width does not exceed the viewport width (no horizontal page scrolling); no text or control is clipped or overlapping; all content is reachable. Intentional horizontal scrolling inside a single component (for example, a code sample) is allowed only if approved in Phase 3. | A, M |
| NFR-02 | Browser compatibility | All FRs pass and no uncaught console error occurs in the latest stable desktop Chrome, Edge, and Firefox at verification time, and in Playwright's Chromium, Firefox, and WebKit engines, including mobile viewport emulation (one phone-sized and one tablet-sized profile). Desktop Safari: see issue I-02. | A, M |
| NFR-03 | Accessibility target | The page is designed to meet the applicable WCAG 2.2 Level A and AA success criteria listed in section 3.1. This is a design target; the project does not claim conformance. Each listed criterion is checked manually and recorded as pass, fail, or not verified. | M, T, A (partial) |
| NFR-04 | Keyboard and focus | Keyboard operation, focus order, and visible focus; criteria NFR-04.1 to NFR-04.6 in section 3.2. | M, A (partial) |
| NFR-05 | Contrast | In both light and dark modes: normal text at least 4.5:1; large text (at least 24 px, or 18.66 px bold) at least 3:1; meaningful non-text graphics and the visual boundaries and states of controls at least 3:1. | T |
| NFR-06 | Performance | Lighthouse mobile Performance score of at least 90, measured as the median of three runs in Chrome DevTools Lighthouse (mobile mode, default throttling) against the deployed GitHub Pages URL. Accessibility, Best Practices, and SEO scores are recorded for information only. A pre-deployment measurement against a local static server may be used as an early indicator, not as verification. | T |
| NFR-07 | HTTPS | The deployed site loads over `https://`; a request over `http://` redirects to HTTPS (GitHub Pages "Enforce HTTPS", enabled by the owner); every resource the page loads uses HTTPS or a relative URL, so there is no mixed content. | M, A (after deployment) |
| NFR-08 | Sensitive information | The repository (including history) and every served file contain no credentials, tokens, keys, phone numbers, physical addresses, confidential employer information, private infrastructure details, sensitive forensic data, or personal content the owner has not approved. Every diff is reviewed before commit; the résumé PDF and screenshots are reviewed by the owner before commit; the repository is searched for these patterns before release. | R |
| NFR-09 | Third-party and development dependencies | (1) The page loads zero resources (scripts, stylesheets, fonts, images, frames) from origins other than its own; navigation to external links the visitor activates is not counted. (2) No runtime package dependency exists. (3) The application never requests or references development-only files (for example, Playwright tests and configuration, package manifests, `node_modules`). This requirement covers runtime loading only: files in the published source may still be publicly reachable by URL on GitHub Pages even if the page never loads them. Which files are published (the publication boundary) is decided in Phase 3 (OD-17). | A, R |
| NFR-10 | Separation of concerns | Structure is in HTML files, presentation in CSS files, and behavior in JavaScript files. The HTML contains no `style` attributes, no `<style>` blocks, no inline `<script>` code, and no inline event-handler attributes (such as `onclick`). Any exception (for example, a pre-paint theme script, OD-08) requires owner approval in Phase 3. | R, A |
| NFR-11 | Reliability without JavaScript or storage | With JavaScript disabled, and with the script request blocked (simulating a failed load), FR-14 passes. With storage blocked, FR-09.2 passes. During the automated test run, no uncaught JavaScript error is reported. | A |
| NFR-12 | Navigation and typography | One global navigation, in the same position on every page, containing every main page; navigation labels match the `h1` of the page they load (RC-04; originally "section headings"); header, footer, and styling are consistent across pages; the heading structure has one `h1` and no skipped levels; paragraph and list text is at least 16 CSS px, and secondary labels (technology tags, eyebrow text, footer metadata) are at least 14 CSS px (RC-02); text can be zoomed to 200% with no loss of content or function (WCAG 1.4.4); WCAG 1.4.12 text-spacing overrides cause no loss of content; type sizes and spacing come from a single defined set (specified in Phase 3). | R, M, A (partial) |
| NFR-13 | Privacy | No analytics, tracking scripts, tracking pixels, cookies, forms, or other collection of visitor information. The only data the site stores in the browser is the theme preference (FR-09.3). | A, R |
| NFR-14 | Static hosting compatibility | Every served file is static; no server-side code, build step, or server configuration is required; every internal URL is relative (no root-relative `/` paths) so the site works from the `/professional-portfolio/` subpath, including from nested pages such as `projects/<slug>/` (RC-04); every file reference matches the file name's case exactly; the site works when served from a subpath by a local static server and from GitHub Pages. | A, R, M (after deployment) |

### 3.1 Applicable WCAG 2.2 success criteria (NFR-03)

Applicable to this site (A and AA): 1.1.1 Non-text Content · 1.3.1 Info and Relationships · 1.3.2 Meaningful Sequence · 1.4.1 Use of Color · 1.4.3 Contrast (Minimum) · 1.4.4 Resize Text · 1.4.10 Reflow · 1.4.11 Non-text Contrast · 1.4.12 Text Spacing · 2.1.1 Keyboard · 2.1.2 No Keyboard Trap · 2.4.1 Bypass Blocks · 2.4.2 Page Titled · 2.4.3 Focus Order · 2.4.4 Link Purpose (In Context) · 2.4.6 Headings and Labels · 2.4.7 Focus Visible · 2.4.11 Focus Not Obscured (Minimum) · 2.5.8 Target Size (Minimum) · 3.1.1 Language of Page · 3.2.3 Consistent Navigation · 4.1.2 Name, Role, Value · 4.1.3 Status Messages.

**RC-10 accessibility implication (owner decision, D-050):** the atmospheric background now moves continuously alongside content (twinkling, shooting stars, clouds, breeze, birds, tree sway, leaves) and, at the owner's direction, there is **no control to pause, stop, or hide it**. **2.2.2 Pause, Stop, Hide is therefore likely not satisfied** for visitors who have not set `prefers-reduced-motion: reduce` (the criterion's exception for essential motion does not apply to decoration). The rotating highlights pause on hover and focus but also have no pause control. The site does not claim WCAG conformance; reduced-motion support, the hidden-tab and inactive-theme suspension, no flashing (2.3.1), keyboard access, focus visibility, and contrast are kept. Recommended alternative recorded for the owner: restore a pause control (it could be placed outside the navigation bar) if conformance with 2.2.2 becomes a goal.

**Applied (RC-08, v0.3):** the v0.3 animations make these criteria applicable, and they are added to the list above as design targets: **2.2.2 Pause, Stop, Hide** (satisfied by design: no automatic motion lasts more than five seconds; the hero line drawing lasts under three seconds and nothing loops), **2.3.1 Three Flashes or Below Threshold** (no flashing content), and **2.3.3 Animation from Interactions** (AAA, design target only: motion triggered by scrolling is disabled under `prefers-reduced-motion: reduce`). None has been verified with assistive technology.

**Conditional (RC-03, approved conditionally, D-026; now applied by RC-08):** if animated enhancements are later authorized, the motion-related criteria that the actual animations make applicable are added here and verified, at minimum evaluating 2.2.2 Pause, Stop, Hide (any automatic motion lasting more than five seconds alongside other content) and 2.3.1 Three Flashes or Below Threshold, plus `prefers-reduced-motion` behavior as a design target. They do not apply to the MVP, which has no automatic or looping animation.

Expected not applicable to the MVP as scoped (no media, forms, time limits, or authentication): time-based media (1.2.x), input assistance (3.3.x, including 3.3.8 Accessible Authentication), timing (2.2.x), and pointer gestures (2.5.1). If Phase 3 adds content of these kinds, the matching criteria become applicable.

Because axe-core is deferred (D-012), verification is manual, supported by Lighthouse's accessibility audit for information. Lighthouse and manual checks can show failures; they cannot prove conformance.

### 3.2 Keyboard and focus criteria (NFR-04)

- NFR-04.1 Every interactive element is reachable and operable with the keyboard alone, using Tab, Shift+Tab, Enter, and Space. If a menu is used, Escape closes it.
- NFR-04.2 Focus order follows the visual reading order.
- NFR-04.3 There is no keyboard trap.
- NFR-04.4 Every focused element has a visible focus indicator in both modes, with at least 3:1 contrast against adjacent colors.
- NFR-04.5 A focused element is not entirely hidden by fixed or sticky content (WCAG 2.4.11).
- NFR-04.6 A skip link or equivalent lets keyboard users bypass the navigation.

---

## 4. Content requirements

All personal and professional content is **pending owner approval** (OD-02). AI tools must not invent it. During development, missing content may be represented only by clearly marked placeholders (for example, text beginning `[PLACEHOLDER:`), and every placeholder must be removed or replaced before release.

| ID | Content | Used by | Status |
| --- | --- | --- | --- |
| CR-01 | Professional introduction: name, focus, summary | FR-01 | **Supplied** by the owner (`portfolio-content.md` section 2, D-033) and implemented in Iteration 2 |
| CR-02 | Education: Computer Science with a Cybersecurity concentration, institution, dates | FR-02 | **Supplied** (D-033): Bachelor's degree in Computer Science, Cybersecurity concentration, University of North Carolina at Charlotte, December 2026, GPA 3.45/4.00 |
| CR-03 | Experience: Security Operations experience; role, organization or generic description, dates, responsibilities | FR-02 | **Supplied** (D-033): two positions with responsibilities and technologies; no confidential details |
| CR-04 | Skills in security, networking, systems administration, cloud, and programming; final categories and items | FR-03 | **Supplied** (D-033): six categories; no certifications supplied, so none are shown |
| CR-05 | Academic and technical projects: titles, summaries, technologies, categories, extended details; public-safe only | FR-04–FR-07 | **Supplied** (D-033): three projects and case studies; categories Security, Networking, Systems, Cloud, Software Engineering, Web Development |
| CR-06 | Contact email and profile links | FR-12 | **Supplied** (D-033, D-044): LinkedIn, GitHub, and the public email address graygonzalez.24@proton.me approved (RC-09) |
| CR-07 | Public-safe résumé PDF | FR-13 | Pending; OD-03 |
| CR-08 | No placeholder text remains at release | All | Verified at release (T-R-03) |

Acceptance for content: the owner confirms in writing (PR approval or project message) that each item is approved for publication, and no published claim exceeds what the owner supplied.

---

## 5. User personas

The three personas below are **hypothetical**. They were written from the project's intended audience in `planning.md` section 3. They are not based on user research, interviews, or real participants.

### P1 — Recruiter conducting initial candidate screening

| | |
| --- | --- |
| **Goals** | Decide within a few minutes whether the candidate fits an open role; find education, experience, and key skills; get a résumé or contact route. |
| **Needs** | A clear introduction at the top; skimmable sections; recognizable skill terms; visible contact links; a résumé if one exists. |
| **Typical usage context** | Follows a link from a résumé, application, or profile; often on a phone between other tasks; may use either light or dark mode; little time per candidate. |
| **Frustrations or barriers** | Slow pages on mobile data; text that requires zooming or sideways scrolling; contact details buried at the bottom; jargon with no summary; broken links. |
| **Relevant requirements** | FR-01, FR-02, FR-03, FR-10, FR-11, FR-12, FR-13; NFR-01, NFR-02, NFR-06, NFR-12 |

### P2 — Technical hiring manager evaluating practical cybersecurity capabilities

| | |
| --- | --- |
| **Goals** | Judge practical ability in security, networking, systems administration, and cloud; see what the candidate actually built and with which tools; judge engineering care. |
| **Needs** | Project details with technologies and the candidate's role; projects grouped by area; a link to the public repository and source; evidence of security awareness in the site itself. |
| **Typical usage context** | Desktop browser, often after a recruiter referral; reads project details closely; may navigate with the keyboard; may inspect source, network requests, and the repository. |
| **Frustrations or barriers** | Vague or inflated claims; projects without technical detail; unnecessary third-party scripts or trackers on a security portfolio; inaccessible or broken interactive controls. |
| **Relevant requirements** | FR-03, FR-04, FR-05, FR-06, FR-07, FR-12, FR-15; NFR-04, NFR-08, NFR-09, NFR-10, NFR-13 |

### P3 — Academic evaluator reviewing the application and AI-assisted engineering process

| | |
| --- | --- |
| **Goals** | Confirm the application is complete and functional; confirm every assignment requirement is met; judge prompt quality, engineering rigor, AI orchestration, system completeness, and critical reflection. |
| **Needs** | A working deployed site; a README with the six required sections; requirements, design, testing, decisions, and AI interaction documentation; screenshots of all prompts; traceability from requirements to tests. |
| **Typical usage context** | Desktop browser; reads the GitHub repository and documents alongside the live site; may check behavior with JavaScript disabled or at small widths; evaluates many submissions. |
| **Frustrations or barriers** | Missing or disorganized evidence; documentation that claims more than was done; requirements that cannot be traced to tests; a site that does not load or is not public. |
| **Relevant requirements** | All FRs (functional completeness); NFR-02, NFR-03, NFR-07, NFR-10, NFR-14; academic documentation in `assignment.md` (US-14) |

---

## 6. User stories

Format: *As a [user], I want [capability], so that [benefit].* Each story's acceptance criteria are measurable; where a criterion repeats a requirement's criterion, the requirement is referenced instead of restated.

| ID | Persona | Story | Acceptance criteria | Requirements |
| --- | --- | --- | --- | --- |
| US-01 | P1 | As a recruiter, I want to see who the candidate is and their professional focus as soon as the page opens, so that I can decide quickly whether to keep reading. | The introduction's heading and the start of its summary are visible without scrolling at 375 × 667 px and at 1280 × 800 px; FR-01.1–FR-01.3 pass. | FR-01 |
| US-02 | P1 | As a recruiter, I want to find the candidate's education and experience quickly from the navigation, so that I can check basic qualifications. | Education and experience are each reachable by a single navigation link (one activation) (RC-01); FR-02.1–FR-02.3 pass. | FR-02, FR-10 |
| US-03 | P1, P2 | As a hiring manager, I want skills grouped by area, so that I can quickly see coverage in security, networking, systems, cloud, and programming. | FR-03.1–FR-03.2 pass; each group has a heading readable by a screen reader. | FR-03 |
| US-04 | P2 | As a hiring manager, I want to expand a project to read its details and technologies, so that I can judge practical ability without leaving the page. | FR-04.1 and FR-05.1–FR-05.4 pass; expanding a project does not navigate away from the page. | FR-04, FR-05 |
| US-05 | P2 | As a hiring manager, I want to narrow the projects to an area or a year and return to all projects, so that I can focus on the areas relevant to my role. | *Revised by RC-07:* with Include tags on, a category name (for example "networking") shows the projects in that category; the Year filter shows one year's projects; Reset shows every project (FR-17.2, FR-17.5, FR-17.8). *Originally:* FR-06.1–FR-06.5 and FR-07.1–FR-07.2 pass. | FR-17 (FR-06, FR-07 superseded) |
| US-06 | P1, P2 | As a visitor, I want to choose light or dark mode and have it remembered, so that the site is comfortable to read each time I return. | FR-08.1–FR-08.3 pass; FR-09.1 passes when storage is available and FR-09.2 when it is not. | FR-08, FR-09 |
| US-07 | P1 | As a recruiter on a phone, I want navigation that fits my screen, so that I can jump to any section without zooming or sideways scrolling. | FR-11.1–FR-11.3 pass at 320 and 375 px; NFR-01 passes at 320 and 375 px. | FR-10, FR-11 |
| US-08 | P2 | As a keyboard user, I want to reach and operate every link and control with the keyboard and see where focus is, so that I can use the whole site without a mouse. | NFR-04.1–NFR-04.6 pass in both modes; the skip link moves focus past the navigation. | NFR-04, FR-05, FR-06, FR-08, FR-10 |
| US-09 | P1, P2 | As a recruiter or hiring manager, I want clear email and profile links, so that I can contact the candidate or review their public work. | FR-12.1–FR-12.6 pass; the Contact section is reachable by one navigation link. | FR-12, FR-10 |
| US-10 | P1 | As a recruiter, I want to open the candidate's résumé as a PDF when one is offered, so that I can save it or share it with my team. | If a public-safe résumé is approved: FR-13.1–FR-13.2 pass and the PDF opens in the browser. If not: FR-13.3 passes. | FR-13 |
| US-11 | P2, P3 | As a visitor whose browser has JavaScript disabled or failing, I want all content still to be readable, so that I do not miss information. | FR-14.1–FR-14.3 pass with JavaScript disabled and with the script request blocked. | FR-14, NFR-11 |
| US-12 | P2 | As a screen-reader user, I want to hear how many projects are shown after I filter, so that I know the filter worked without searching the page. | FR-15.1–FR-15.4 pass. | FR-15, FR-06 |
| US-13 | P2 | As a hiring manager, I want to move between pages from the navigation, so that I can go straight to what I need. | FR-10.1–FR-10.7 pass; every main page is one activation away from the navigation on every page (RC-04; originally "between sections"). | FR-10 |
| US-14 | P3 | As an academic evaluator, I want to review the repository, documentation, and AI evidence alongside the live site, so that I can assess the application and the AI-assisted engineering process. | US-14.1 to US-14.4 in section 6.1. | NFR-07, NFR-14, all (traceability) |
| US-15 | P2 | As a hiring manager, I want to search projects by title, and by technology when I choose, so that I can find relevant work without unrelated matches. | FR-17.1–FR-17.14 pass (RC-07); search, Include tags, and Year work together; clearing the search keeps the other filters. | FR-17, FR-15 |

### 6.1 Acceptance criteria for US-14

- US-14.1 The public repository contains `README.md` with the six sections required by the assignment, and `requirements.md`, `architecture.md`, `security.md`, `testing.md`, `decisions.md`, `ai-interaction-log.md`, and `CLAUDE.md`.
- US-14.2 The repository contains the `/screenshots` phase folders (D-022), with each screenshot's status recorded as the owner actually confirmed it.
- US-14.3 Every FR and NFR appears in the traceability matrix with a verification method, and `testing.md` records an actual result (pass, fail, or not run) for each planned test.
- US-14.4 The README links to the live site over HTTPS.

---

## 7. Requirements traceability matrix

Planned test IDs are placeholders for Phase 6. **No test has been written or run.** The "Result" column of the final matrix will live in `testing.md`.

| Requirement | User stories | Verification | Planned tests |
| --- | --- | --- | --- |
| FR-01 | US-01 | A, R | T-A-01 (introduction position, single `h1`, summary word count of at most 100), T-R-01 (content approval) |
| FR-02 | US-02 | A, R | T-A-02 (sections present), T-A-11 (education and experience each one navigation activation away; RC-01), T-R-01 |
| FR-03 | US-03 | A, R | T-A-02, T-R-01 |
| FR-04 | US-04 | A, R | T-A-03 (card structure and categories), T-R-01 |
| FR-05 | US-04, US-08 | A, M | T-A-04 (details toggle, keyboard), T-M-01 (keyboard pass) |
| FR-06 | US-05 | — | Superseded by RC-07. T-A-05 (filter by category) withdrawn; category matching is covered by T-A-28 (Include tags); T-A-06 (controls hidden without JS) kept |
| FR-07 | US-05 | — | Superseded by RC-07. T-A-07 withdrawn; replaced by T-A-31 (All years and Reset restore every project) |
| FR-08 | US-06, US-08 | A, T | T-A-08 (*RC-08:* Twilight on first visit even with a light OS and without JavaScript; Sunset; System stored and following the OS live; *RC-06 originally:* Light, Dark, System with the key removed), T-T-02 (contrast in Twilight and Sunset) |
| FR-09 | US-06 | A | T-A-09 (persistence across reload), T-A-10 (storage blocked), T-A-32 (RC-08: legacy `dark`/`light` migration, invalid values ignored, cross-tab synchronization), T-A-26 (Iteration 2: a theme chosen on one page applies on every other page, including nested pages; RC-04) |
| FR-10 | US-02, US-09, US-13 | A, M | T-A-30 (RC-05: no Home navigation link; brand returns Home from every page; breadcrumbs on every non-home page with correct links and `aria-current`; back link destinations, with and without JavaScript and after direct entry), T-A-11 (revised by RC-04: each navigation link loads the right page from every page, brand returns Home, exactly one `aria-current="page"`), T-A-24 (every page and case study loads directly by URL, including nested pages, with stylesheet and favicon), T-A-25 (header, navigation, footer, CSP, and stylesheet identical across pages), T-M-01 |
| FR-16 | US-04, US-13 | A, R | T-A-03 (card links to its case study), T-A-24, T-R-01 |
| FR-17 | US-15, US-05, US-12 | A, M | *Revised by RC-07:* T-A-27 (title-only token matching: "AI"/"ai" only the portfolio, "fire" the firewall project, short terms whole-token only, longer terms prefix, punctuation and hyphens as separators, several terms, case and whitespace), T-A-28 (Include tags: "JavaScript" no match when off and the portfolio when on; categories searchable; summaries never searched), T-A-31 (year options derived from card timeframes; year combined with title and tag search; Clear keeps year and tags; Reset restores everything; no-results message), T-A-29 (controls hidden without JavaScript and when the script fails; all projects visible), T-A-16 (status text), T-M-04 (screen reader announcement after typing pauses), T-R-05 (no `innerHTML`, no regex built from the query). *Superseded RC-05 plan:* T-A-27 (keyword matching: each field, case-insensitive, several keywords, empty query), T-A-28 (search combined with category, clear button keeps category and returns focus, no-results message), T-A-29 (search control hidden without JavaScript and when the script fails; all projects visible), T-A-16 (status text includes search), T-M-04 (screen reader announcement after typing pauses), T-R-05 (no `innerHTML`, no regex built from the query) |
| FR-18 | US-07, US-08, US-11 | A, M | T-A-33 (reveals once, stagger, no-JS/reduced-motion/no-IntersectionObserver/script-failure visibility, focus reveal, filtered cards visible, no overflow), T-A-34 (hero parallax only on scroll, off under reduced motion, no scroll hijacking), T-M-09 (manual review of motion comfort and reduced-motion setting on a real device); RC-09: reversible reveal, reachability at page bottom, focus, fallback path, theme crossfade, performance measurement (`architecture.md` 23.11) |
| FR-19 | US-07, US-08 | A, M | Showcase checks (RC-10: starts on Crystal Window & Door; no buttons, indicators, or position; both cards link to the Experience page; automatic rotation about 5.5 s; stable height; no window scrolling; not announced; hover and focus pause; Tab reaches and shows the second highlight; click and Enter open the Experience page; off screen pause; reduced motion static with keyboard reach; no-JS lists both) |
| FR-20 | US-07 | A, M | Ambient checks (RC-10: shared layer decorative and fixed behind content; Twilight/Sunset halves; star variety; up to two shooting stars with long paths; meteor showers parallel; constellation pulses and glints; tree in the hero far left in order tree, intro, profile, sun; seven foliage groups sway, trunk still; leaves from the tree past the right edge; clouds, breeze, birds, sun glow and heat lines; no pause control; off-screen pause; reduced motion static; not downloaded where hidden; no overflow; pixel-sampled contrast) |
| FR-21 | US-15, US-12 | A, M | *RC-13:* refinement checks (`architecture.md` 24.5): unified grid, motion timing and rapid typing, skill hover, tree parts, logos and favicon on every page in both themes. v0.4A application checks (`architecture.md` 24.4): groups and cards, links and overview pages, search and tags across groups, each app's functions, storage blocked and corrupted, Trusted Types, overflow, CSP violations, console errors; Snake game-logic tests (`tests/apps/snake/`); unchanged-page pixel comparison |
| FR-11 | US-07 | A, M | T-A-12 (mobile navigation at 320 and 375 px), T-M-02 (touch on phone viewport) |
| FR-12 | US-09 | A, M, R | T-A-13 (link presence, accessible names, `https://` and `mailto:` format, approved address; FR-12.1, .2, .4–.6), T-M-03 (website links load the intended page; no email sent; FR-12.3), T-R-01 |
| FR-13 | US-10 | A, R | T-A-14 (résumé link present and file exists, or absent), T-R-02 (PDF metadata review) |
| FR-14 | US-11 | A | T-A-06, T-A-15 (content with JS disabled and script blocked, on every page) |
| FR-15 | US-12 | A, M | T-A-16 (status region text), T-M-04 (screen reader announcement) |
| NFR-01 | US-07 | A, M | T-A-17 (no horizontal overflow at seven widths, on every page) |
| NFR-02 | All | A, M | Automated suite on Chromium, Firefox, WebKit; T-M-05 (desktop Chrome, Edge, Firefox) |
| NFR-03 | US-08, US-12 | M, T | T-M-06 (WCAG 2.2 checklist, section 3.1), T-T-01 (Lighthouse accessibility, information only) |
| NFR-04 | US-08 | M, A, T | T-M-01 (keyboard-only pass; NFR-04.1–.5), T-A-18 (focus order and skip link; NFR-04.2, .6), T-T-02 (focus indicator contrast; NFR-04.4) |
| NFR-05 | US-06 | T | T-T-02 |
| NFR-06 | US-01, US-07 | T | T-T-03 (Lighthouse mobile, median of three, deployed URL) |
| NFR-07 | US-14 | M, A | T-M-07 (HTTPS and redirect on live site), T-A-19 (no insecure requests) |
| NFR-08 | US-14 | R | T-R-04 (repository and history search), T-R-02, diff review per PR |
| NFR-09 | US-14 | A, R | T-A-19 (all requests same-origin; no request for development-only files), T-R-05 (dependency review; no page reference to development files) |
| NFR-10 | US-14 | R, A | T-R-05, T-A-20 (no inline styles, scripts, or handlers) |
| NFR-11 | US-11 | A | T-A-10, T-A-15, console-error check in every automated test |
| NFR-12 | US-02, US-13 | R, M, A | T-A-01, T-A-23 (computed font sizes: paragraph and list text at least 16 px, secondary labels at least 14 px; RC-02), T-M-08 (zoom 200% and text spacing) |
| NFR-13 | US-14 | A, R | T-A-21 (no cookies; storage holds only the theme key), T-R-05 |
| NFR-14 | US-14 | A, R, M | T-A-22 (served from a subpath, including nested pages), T-A-24, T-M-07 (live site) |
| CR-01–CR-08 | US-01–US-03, US-09, US-10 | R | T-R-01 (owner content approval), T-R-03 (no placeholders at release) |
| US-14 (academic evidence) | US-14 | R | T-R-06 (repository, documentation, screenshot status, and traceability completeness; US-14.1–US-14.4) |

Coverage check: every FR and NFR above has at least one user story and at least one verification method. FR-01 to FR-15 are each covered by at least one user story's acceptance criteria.

---

## 8. Out of scope

Not required for the MVP and not to be implemented without explicit owner authorization (D-012): JSON-based content management, global site search, search autocomplete, fuzzy search (project keyword search was promoted to FR-17 by RC-05), contact forms, backend services, databases, CI pipelines, axe-core, analytics, blogging, and custom domains.

---

## 9. Issues identified and recommended alternatives

These are issues found while turning the baseline into testable requirements. **Owner decision (2026-12-06, D-024):** the recommendations below were approved as presented (the eight proposals in the Phase 2 report), and the `CLAUDE.md` update (I-12) was authorized and made in PR #2.

| ID | Issue | Recommendation (reflected in the draft unless the owner decides otherwise) |
| --- | --- | --- |
| I-01 | **Lighthouse scores vary between runs** and between local and deployed environments, so a single "≥ 90" is not reproducible as stated. | Measure the median of three mobile runs in Chrome DevTools Lighthouse, default throttling, against the deployed URL (NFR-06). Local runs are indicators only. |
| I-02 | **Desktop Safari cannot be tested on Windows.** The owner works on Windows; Safari runs only on Apple devices. Playwright's WebKit engine is related to Safari but is not Safari. | Verify with Playwright WebKit (desktop and mobile emulation). If the owner has access to an Apple device, add a manual Safari check; otherwise record desktop Safari as **not verified** in `testing.md` rather than claiming compatibility. |
| I-03 | **"Current" browser versions** change over time. | Define as the latest stable version at verification time, and record the exact versions tested in `testing.md`. |
| I-04 | **Mobile navigation vs. no-JavaScript requirement.** A typical collapsible ("hamburger") menu needs JavaScript; if its links were hidden until JavaScript runs, FR-14 would fail, and if the toggle were shown without JavaScript, it would be a non-working control. | Without JavaScript, all navigation links must be visible; any menu toggle is hidden until initialized (FR-11.3). Phase 3 chooses between a CSS-only wrapping navigation (no toggle) and a JavaScript-enhanced toggle. |
| I-05 | **WCAG 2.2 AA cannot be fully verified** with the approved tooling (axe-core deferred; manual checks; no expert audit). | Treat as a design target with a listed set of applicable criteria (section 3.1), checked manually and reported per criterion. Make no conformance claim. |
| I-06 | **Project category model is undefined.** Whether a project can belong to several categories affects filtering behavior and tests. Categories depend on owner content (OD-02). | Allow one or more categories per project (FR-04.2); offer only categories that have at least one project (FR-06.2), so an empty result is impossible. |
| I-07 | **Project card presentation.** "Display descriptions" and "expandable details" overlap. | Title, short summary, and technologies are always visible; extended details sit in a `<details>` element collapsed by default (FR-04.1, FR-05.2). Keeps cards skimmable for P1 and detailed for P2. |
| I-08 | **Separation of concerns vs. pre-paint theme.** Applying the saved theme before first paint (OD-08) is usually done with a small inline script, which NFR-10 forbids and a future content security policy (OD-07) would need to allow. | Keep the no-inline rule; decide in Phase 3 whether to accept a brief flash of the default theme, use an external blocking script in `<head>`, or approve a documented exception. |
| I-09 | **Publishing an email address** exposes it to scraping and spam. | Owner chooses which address to publish (a dedicated professional address is an option). No phone number or physical address (FR-12.5). |
| I-10 | **HTTPS and live-site checks depend on deployment** (Phase 7), which only the owner can enable. | NFR-06, NFR-07, and the live part of NFR-14 are verified only after the owner enables GitHub Pages; until then they are recorded as not run. |
| I-11 | **Playwright execution environment** is still unconfirmed in the cloud (A4, R11). | No change to requirements. If it cannot run in the cloud, the owner runs the suite locally (`npm.cmd` on Windows, D-017) and actual results are recorded. |
| I-12 | **`CLAUDE.md` is now stale** (it says "Current phase: Phase 1" and that `requirements.md` is "not yet created"). It is outside this task's authorized files. | **Resolved:** authorized and updated in PR #2. `CLAUDE.md` no longer hardcodes the current phase; it points to the owner's latest authorization and `planning.md`. |

---

## 10. Approval

This document became the approved requirements baseline when the owner merged PR #2. Changes after approval require owner approval and an entry in `decisions.md`.

## 11. Change history

| Date | Change | Approval |
| --- | --- | --- |
| 2026-12-07 | **RC-18 (owner responsive scaling correction):** FR-20.9 and FR-20.11 revised (tree from 64em, card beside the sun, hero and featured start inside the first screen); NFR-15 added (laptop and standard-desktop proportions). | Owner (D-074); takes effect when PR #9 is merged |
| 2026-12-07 | **RC-17 (owner production layout correction):** FR-20.9 revised (responsive tree sizing from 75em replacing the 100em threshold); FR-20.11 added (laptop and standard-desktop hero composition at 100 % zoom). | Owner (D-073); takes effect when the correction pull request is merged |
| 2026-12-07 | **RC-16 (final owner-requested feature):** FR-22 Home featured projects carousel added (six projects, one card per step, Experience-highlight timing and pauses, chevron buttons, touch, reduced motion, no clones). | Owner (D-072); takes effect when PR #7 is merged |
| 2026-12-07 | **RC-15 (owner final targeted corrections):** FR-18.11 revised (skill hover about 1.25 with intentional overlap, no clipping or neighbour movement); FR-21.8 revised (GG24 Checkerboard in every portfolio header and as favicon, Split G24 in the footer, Sunset Split G24 colours). | Owner (D-071); takes effect when PR #7 is merged |
| 2026-12-07 | **RC-14 (owner scope decision):** FR-21.10 added: release scope fixed at six projects, entirely static; the AI Flashcard application moved from planned Iteration 4B to a potential future enhancement after the submission; Iteration 4B cancelled. | Owner (D-070); takes effect when PR #7 is merged |
| 2026-12-06 | **RC-13 (owner acceptance refinements of v0.4A):** FR-17.15 result motion revised (slower, fading copies of leaving cards); FR-17.18 unified results grid added; FR-18.11 skill card hover added; FR-20.10 fuller Sunset tree added; FR-21.8 logo identity and favicon and FR-21.9 timeframes and provenance added. | Owner, final acceptance refinements (D-064 to D-069); takes effect when PR #7 is merged |
| 2026-12-06 | **RC-12 (v0.4A static application integration):** FR-21 added (interactive applications: two collections on the Projects page, overview pages, independent apps under `apps/`, shared search, preserved functionality, per-app security). FR-17 applies across both collections; its acceptance examples remain valid. | Owner, Iteration 4A authorization (D-057 to D-063); takes effect when the v0.4A PR is merged |
| 2026-12-06 | **RC-01:** US-02 now reads "each reachable by a single navigation link (one activation)", matching the approved layout in which Education sits in About and Experience has its own section. Story wording adjusted from "in one place" to "quickly from the navigation". Traceability: FR-02 adds T-A-11. | Owner, Phase 3 design review (D-026); effective on merge of PR #3 |
| 2026-12-06 | **RC-02:** NFR-12 minimum text size split into paragraph and list text (16 px) and secondary labels (14 px). Traceability: NFR-12 adds planned test T-A-23. | Owner, Phase 3 design review (D-026); effective on merge of PR #3 |
| 2026-12-06 | **RC-03 (conditional):** motion accessibility criteria (section 3.1) apply only when animated enhancements are authorized, evaluated against the actual animations introduced. No change to the MVP criteria. | Owner, conditional approval (D-026) |
| 2026-12-06 | Main-section names recorded in section 1.3 from the approved design. | Owner, Phase 3 design review (D-026) |
| 2026-12-06 | **RC-04 (multi-page architecture):** after reviewing the implemented v0.1 site, the owner replaced the single-page information architecture with a multi-page static site (Home, Projects with case study pages, Skills, Experience, About & Contact). Revised: terms (section 1.3), FR-01.1, FR-01.3, FR-10 (anchor navigation → navigation between pages, current-page indicator, direct page access), FR-14.1, NFR-12, NFR-14, traceability. Added FR-16 (case study pages) and planned tests T-A-24 (direct access and nested paths), T-A-25 (cross-page consistency), T-A-26 (cross-page theme persistence, Iteration 2). "Separate project pages" removed from the out-of-scope list. Superseded wording is kept beside the revised criteria. | Owner, Iteration 1 visual review (D-030); effective when PR #4 is merged |
| 2026-12-06 | **RC-08 (v0.3 visual redesign):** FR-08.6 (Twilight, Sunset, System; Twilight default even without JavaScript and with a light OS), FR-09.3 revised and FR-09.4 added (stored values `twilight`, `sunset`, `system`; legacy migration; cross-tab sync), FR-18 added (motion), section 3.1 motion criteria applied (2.2.2, 2.3.1, 2.3.3 as design target). Traceability: T-A-08 revised; T-A-32, T-A-33, T-A-34, T-M-09 added. | Owner, v0.3 authorization (D-040); takes effect when the v0.3 PR is merged |
| 2026-12-06 | **RC-07 (owner acceptance testing of v0.2):** the owner found that searching "AI" also returned the firewall project because substring matching found "ai" inside "container". FR-17 rewritten: title-only search by default, Include tags option, token matching (whole token for one- or two-character terms, word prefix for longer terms, punctuation and hyphens as separators), year filter derived from card timeframes, one shared state, Clear and Reset. FR-06 and FR-07 superseded (category buttons removed); US-05, US-15, and traceability (T-A-05 and T-A-07 withdrawn, T-A-27 and T-A-28 revised, T-A-31 added) updated. | Owner, v0.2 acceptance review (D-037); takes effect when PR #5 is merged |
| 2026-12-06 | **RC-06 (Iteration 2 clarifications):** FR-08.5 added (Light, Dark, System; System clears the stored preference); FR-08.4 OD-08 note resolved; FR-12.1 email link made conditional on an approved public address; FR-06.1 category buttons derived from the cards; FR-15.1 status shows the count from initialization; content requirements CR-01 to CR-06 marked supplied; section 1.1 no longer says no code exists. | Owner, Iteration 2 authorization (D-033, D-034); takes effect when the Iteration 2 PR is merged |
| 2026-12-06 | **RC-05 (navigation refinements and project search):** after independently previewing the multi-page site, the owner removed the Home link from the global navigation (the name and logo are the Home link), required breadcrumbs and an explicit back link to the parent page on every non-home page, and promoted project keyword search from deferred to an Iteration 2 requirement. Revised: FR-10.1, FR-10.3, FR-10.4; added FR-10.8, FR-10.9, FR-17, US-15, planned tests T-A-27 to T-A-30; out-of-scope list now defers only global search, autocomplete, and fuzzy search. | Owner, final Iteration 1 navigation review (D-031, D-032); effective when PR #4 is merged |
| 2026-12-06 | **RC-10 (owner's final targeted visual and motion corrections for v0.3, with the Final Design Addendum):** FR-20 revised (continuous shared atmospheric background behind all Home sections; richer Twilight stars, shooting stars, constellation animation, hero meteor showers; Sunset warm wash, clouds, breeze, birds, sun atmosphere; windswept tree moved to the far-left hero with leaves crossing the whole hero; pause control removed, FR-20.4, with the 2.2.2 implication in section 3.1); FR-19 revised (no visible controls; cards link to the Experience page; 5.5 s); FR-17.15 result motion added; Home About preview text replaced with the owner's exact wording (`portfolio-content.md`). Earlier wording kept as history. | Owner instruction (D-047 to D-052); effective when PR #6 is merged |
| 2026-12-06 | **RC-11 (owner's final Sunset atmospheric refinements):** FR-20.3a added (richer Sunset palette and patterns, heat haze replacing the heat lines, clouds, birds); FR-20.5 revised (fuller tree, ground vegetation, layered wind motion). Twilight frozen (D-053). | Owner instruction (D-053 to D-055); effective when PR #6 is merged |
| 2026-12-06 | **RC-09 (owner acceptance review of v0.3):** FR-17 revised (prefix matching for every term length; multi-select tag filter with counts, chips, Clear tags; status wording); FR-12.1 email link activated with the owner-approved public address (D-044); FR-18 revised (reversible scroll-linked reveals; theme crossfade FR-18.9; performance FR-18.10); FR-19 (rotating experience highlights) and FR-20 (ambient motion and pause control) added; CR-06 fully supplied. Earlier wording kept as history. | Owner acceptance review (D-042 to D-046); effective when PR #6 is merged |
