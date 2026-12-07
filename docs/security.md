# Security and Privacy Design — Professional Cybersecurity Portfolio

| | |
| --- | --- |
| **Status** | Reviewed by the owner with ChatGPT (GPT-6.2); approved decisions and corrections applied (D-026). **Approved security specification** (owner merged PR #3 on 2026-12-06). **v0.3:** section 8.6 records how the visual and motion layer stays within the unchanged CSP, and the revised stored theme values (D-040). Iteration 1 implemented SC-01 (meta CSP with Trusted Types) and SC-16 (local server); see `ai-interaction-log.md` AI-017 for the Chromium-only checks run so far. Iteration 2 implemented SC-02 and SC-05 in the theme and project-filter scripts and the search control of section 8.5 (AI-021); the CSP is unchanged. |
| **Owner** | Gray (`NihilAdest`) — sole approval authority |
| **Prepared by** | Claude (Opus 5.5), implementation agent, from the owner's Phase 3 task specification, `requirements.md`, `decisions.md`, and `CLAUDE.md` |
| **Last updated** | 2026-12-06 |
| **Related** | [`architecture.md`](architecture.md) · [`requirements.md`](requirements.md) · [`decisions.md`](decisions.md) · [`../CLAUDE.md`](../CLAUDE.md) |

This document is the practical threat model and security specification for the MVP and its planned extensions. It defines security controls (`SC-nn`), traces them to requirements, and states residual risks honestly.

**Nothing here has been implemented or verified.** Controls describe intended design. Browser behavior statements are based on the relevant specifications and documentation at the time of writing and will be checked in Phase 6; results will be recorded in `testing.md` as they actually occur. No conformance or compliance is claimed.

**How to read statements in this document:**

| Kind of statement | Meaning | Example |
| --- | --- | --- |
| **Proposed control** | A design rule the implementation must follow. Approved when PR #3 is merged; not yet built. | "All storage access is wrapped in `try`/`catch`." |
| **Expected browser behavior** | What specifications and browser documentation say should happen. Not observed in this project yet. | "`frame-ancestors` is ignored in a meta policy." |
| **Calculated value** | Derived arithmetically from design values, not measured on a rendered page. | Contrast ratios in `architecture.md` section 9.2. |
| **Verified result** | Observed by running a test or check. **There are none yet.** Each will be recorded in `testing.md` with the browser and version used. | — |

Every control in section 9 has the status "Proposed; not verified" until `testing.md` records an actual result.

---

## 1. Security objectives and context

The site is a static, public portfolio (a single page in the original design; a small multi-page static site since D-030) with no backend, no accounts, no forms, and no visitor data collection. Its main security exposures are therefore not classic server attacks but:

1. **Publishing something that should not be public** (personal data, confidential employer or academic information, secrets, metadata), in the site **or** in the public Git history.
2. **Integrity of the code that reaches visitors** (a malicious or careless change, a compromised dependency, script injection into the page).
3. **Trust and professionalism:** a security portfolio that loads trackers, third-party scripts, or insecure content undermines the owner's credibility (persona P2 in `requirements.md`).

Principles: least functionality, least privilege, defense in depth, safe defaults, and human control over every change that reaches `main` (D-014).

## 2. Assets

| ID | Asset | Security property | Notes |
| --- | --- | --- | --- |
| A-1 | Integrity of served code (`index.html`, CSS, JavaScript) | Integrity | Compromise would let an attacker run script in visitors' browsers under the owner's name. |
| A-2 | Owner's reputation and professional identity | Integrity, authenticity | Defacement, false claims, or careless exposure damage it. |
| A-3 | Owner's personal information (email, profiles, résumé contents, name) | Confidentiality (limit to what the owner approves) | Only owner-approved content is published (CR-01 to CR-08). |
| A-4 | Third-party confidential information (internship employer, academic projects, classmates) | Confidentiality | Must not appear in content, screenshots, or history (FR-02.3, NFR-08). |
| A-5 | Credentials and tokens (GitHub account, any API keys, local environment) | Confidentiality | None are needed by the site; they must never be committed. |
| A-6 | Repository and Git history | Integrity; confidentiality of anything committed by mistake | Public, permanent, copied by forks and archives. |
| A-7 | Visitor privacy | Confidentiality | The site collects nothing; only the theme preference is stored locally (NFR-13). |
| A-8 | Availability of the site | Availability | Provided by GitHub Pages; low business impact. |

## 3. Trust boundaries and threat actors

```mermaid
flowchart LR
    subgraph dev["Development (trusted, human-controlled)"]
        owner["Owner<br/>(approves and merges)"]
        claude["Claude cloud thread<br/>(feature branches, PRs)"]
        local["Owner's Windows machine<br/>(VS Code, npm.cmd, Playwright)"]
        npm[("npm registry<br/>@playwright/test")]
    end
    subgraph gh["GitHub (third-party platform)"]
        repo["Public repository<br/>and full history"]
        pages["GitHub Pages<br/>static HTTPS hosting"]
    end
    subgraph client["Visitor's browser (untrusted environment)"]
        page["Portfolio page<br/>CSP-restricted"]
        ls[("localStorage<br/>shared by all *.github.io<br/>project sites of the account")]
        ext["Extensions, other tabs"]
    end
    links["External sites<br/>(GitHub, LinkedIn, mail client)"]

    claude -- "TB-1: PR (owner review)" --> repo
    owner -- "TB-1: merge" --> repo
    npm -- "TB-2: dev dependency download" --> local
    repo -- "TB-3: publish" --> pages
    pages -- "TB-4: HTTPS" --> page
    page -- "TB-5: read/write theme key" --> ls
    page -- "TB-6: user-activated navigation" --> links
    ext -. "outside our control" .-> page
```

| Boundary | Crossing | Main concern |
| --- | --- | --- |
| TB-1 | Changes entering `main` | Unreviewed, malicious, or sensitive content reaching production (branch protection is deferred, D-019) |
| TB-2 | Development dependency installation | Supply-chain compromise of the developer environment or test tooling |
| TB-3 | Repository to GitHub Pages | All committed content is public in the repository and may also be reachable on the site (publication boundary) |
| TB-4 | Network delivery | Tampering or eavesdropping (mitigated by HTTPS) |
| TB-5 | Page to browser storage | Storage is untrusted input; it is shared with every project site on the same origin |
| TB-6 | Page to external sites | Reverse tabnabbing, phishing look-alike links, tracking via referrer |

**Threat actors considered:** opportunistic attackers and bots (scraping email addresses, scanning repositories for secrets); a compromised dependency or maintainer account; an attacker who obtains the owner's GitHub credentials; careless mistakes by the owner or an AI agent (the most likely source of harm); malicious browser extensions on a visitor's machine (out of scope to control).

---

## 4. Content Security Policy

### 4.1 Evaluation of the proposed policy

Proposed by the owner (evaluated below):

```text
default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self';
connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none';
```

**Result:** every approved feature works within the proposed policy, so no directive needed to be relaxed. The owner approved it and also approved adding two Trusted Types directives as defense in depth (section 4.3, D-026). **Approved policy for the core portfolio:**

```text
default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self';
connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none';
require-trusted-types-for 'script'; trusted-types 'none';
```

| Directive | Needed by | Assessment |
| --- | --- | --- |
| `default-src 'none'` | — | Correct deny-by-default baseline. Covers `media-src`, `manifest-src`, `worker-src`, `child-src`, and others not listed. |
| `script-src 'self'` | `theme-init.js`, `main.js`, `js/modules/*.js` | Required and sufficient. ES module scripts and their static imports are same-origin. No `'unsafe-inline'`, no `'unsafe-eval'`, no hashes, no nonces: the design has no inline script (NFR-10). |
| `style-src 'self'` | `css/styles.css` | Required and sufficient. Blocks `<style>` blocks and `style="…"` attributes, which enforces NFR-10. Note: style changes made through the CSSOM from allowed scripts (for example `element.style.setProperty`) are not blocked by CSP; the MVP design does not need them, but future animation code may use them (`architecture.md` section 17). |
| `img-src 'self'` | Favicon, local SVG and raster images | Required and sufficient. Blocks `data:` images, so icons are SVG files or inline `<svg>` elements in the HTML (inline SVG markup is part of the document, not an image request). |
| `font-src 'self'` | Nothing (system fonts only) | Not needed by the MVP. Kept as proposed because it allows a self-hosted font later without editing the policy, and permits only same-origin files. Setting it to `'none'` would also be valid. |
| `connect-src 'none'` | — | Correct: the site makes no `fetch`, XHR, WebSocket, or beacon requests. This also blocks data exfiltration by injected script through those APIs. |
| `object-src 'none'` | — | Correct: no `<object>` or `<embed>`. The résumé PDF is opened by **navigation** (a normal link), which CSP does not restrict; it is not embedded. |
| `base-uri 'none'` | — | Correct: prevents an injected `<base>` element from redirecting relative URLs. Allowed in a meta policy. |
| `form-action 'none'` | — | Correct: there are no forms (FR-12.5). Allowed in a meta policy. |
| `frame-src 'none'` | — | Correct: no iframes. Redundant with `default-src 'none'` but explicit, which aids review. |

Other directives considered and **not added**:

| Directive | Reason not added |
| --- | --- |
| `upgrade-insecure-requests` | All resources are relative URLs served over HTTPS, so there is nothing to upgrade. Harmless but unnecessary. |
| `frame-ancestors` | **Ignored in a meta policy** by specification. Cannot be enforced on GitHub Pages (see 4.4). |
| `report-uri` / `report-to` | Ignored in meta policies, and reporting would need an external collection endpoint, which conflicts with NFR-13 and the no-backend decision. |
| `sandbox` | Ignored in meta policies. |
| `script-src` limited to a path (for example `https://nihiladest.github.io/professional-portfolio/js/`) | Would narrow scripts to this project's folder (see section 6), but would break local testing on `localhost`. `'self'` is kept; the residual risk is documented. |

### 4.2 Placement and syntax rules

- The policy is delivered with `<meta http-equiv="Content-Security-Policy" content="…">` as the **second** element in `<head>`, immediately after `<meta charset>`. A meta policy applies only to content that comes after it, so nothing that loads a resource may precede it.
- Exactly one CSP meta element **in every HTML page**, identical on every page (D-030: originally "in `index.html` only", written for the single-page design). A meta policy covers only its own document, so a page without it would be unprotected. Each future showcase app page carries its own, section 8.4.
- No inline scripts, styles, or event handlers anywhere, including in SVG markup (`style` attributes inside inline SVG would be blocked; use presentation attributes such as `fill` or CSS classes).
- Changing the policy is an architectural change that requires owner approval and an entry in `decisions.md`.

### 4.3 Trusted Types (approved defense-in-depth control)

```text
require-trusted-types-for 'script'; trusted-types 'none';
```

- **Effect:** in supporting browsers, every DOM XSS "sink" that turns a string into HTML or script (`innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, string `setTimeout`, and similar) throws an error unless given a Trusted Type, and `trusted-types 'none'` allows no policies at all. This turns the "no `innerHTML`" coding rule (SC-02) into a browser-enforced rule.
- **Support (documentation, not tested):** the web-features data at the time of writing lists Trusted Types as Baseline newly available since February 2026 (Chrome and Edge 83, Safari 26, Firefox 148). Support is **not universal**: older browser versions ignore the directives, and enforcement in each engine has not been observed in this project. Where unsupported, nothing breaks, but nothing is enforced either.
- **Compatibility with the design:** the MVP modules use only `textContent`, `classList`, `setAttribute`, `hidden`, and `createElement`/`createElementNS`, which are not Trusted Types sinks.
- **Unverified:** delivery of these directives through a meta element is expected to work but must be confirmed in Phase 6 in each engine the tests cover (for example, a Playwright test that assigning a string to `innerHTML` throws a `TypeError` and raises a `securitypolicyviolation` event). Results are recorded per browser, including any engine where it is not enforced. No claim of successful enforcement is made before that test runs.
- **Not a substitute:** SC-02 (safe DOM APIs only) remains mandatory in all code, whether or not a browser enforces Trusted Types. Trusted Types is a second layer that catches mistakes; it is not the primary control.
- **Decision:** approved by the owner in the Phase 3 review (D-026) and included in the policy in section 4.1. Future showcase apps adopt it unless an app's code requires a documented exception.

### 4.4 Meta-delivered CSP versus HTTP response headers

GitHub Pages does not allow custom response headers (D-010). A meta policy is the only CSP available. Its limits:

| Capability | HTTP header | Meta element on GitHub Pages |
| --- | --- | --- |
| `script-src`, `style-src`, `img-src`, `connect-src`, `object-src`, `base-uri`, `form-action`, `frame-src`, Trusted Types | Enforced | Enforced for content after the meta element |
| `frame-ancestors` (clickjacking protection) | Enforced | **Not enforced** (ignored by specification) |
| `report-uri` / `report-to` | Enforced | **Not supported** |
| `sandbox` | Enforced | **Not supported** |
| Protects resources before the meta element is parsed | Yes | No (mitigated by placing it second in `<head>`) |
| Applies to non-HTML responses (PDF, images, Markdown files) | Yes, per response | No: each meta policy covers only its own HTML document |
| `X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, `Cross-Origin-Opener-Policy` | Settable | **Not settable** by the site |

Partial substitutes available without headers:
- **Referrer policy:** `<meta name="referrer" content="strict-origin-when-cross-origin">` is supported as a meta element. It is already the default in current browsers; adding it makes the intent explicit (SC-07). What it does: **same-origin** requests send the full URL (path and query) as the referrer; **cross-origin** requests from HTTPS to HTTPS send only the origin (`https://nihiladest.github.io/`); requests from HTTPS to HTTP send no referrer. Because the site has no query strings or private paths, the full same-origin referrer reveals nothing sensitive.
- **HSTS:** GitHub Pages' "Enforce HTTPS" redirects HTTP to HTTPS. Whether GitHub sends an HSTS header for `github.io` is controlled by GitHub, not the site; it will be observed and recorded in Phase 7, not assumed.
- **Clickjacking:** no mitigation is available. The impact is low because the page has no state-changing actions; an attacker framing it could only show the portfolio inside their page (residual risk RR-2).

---

## 5. Threat model

Likelihood (L) and impact (I): High / Medium / Low, judged for this specific static site.

| ID | Threat | Category | L | I | Controls | Residual |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | Cross-site scripting through unsafe DOM manipulation (for example, inserting text as HTML) | Tampering / XSS | L | H | SC-01 CSP without inline allowances; SC-02 safe DOM APIs only; no external data inputs; SC-01a Trusted Types where the browser enforces it | Very low: there is no untrusted input source except `localStorage`, which is validated (SC-05) |
| T-02 | Injection of a malicious third-party script or tracker (by a careless change or a "helpful" library) | Tampering / privacy | L | H | SC-01 (`'self'` only); SC-03 no third-party resources; owner review of every PR (SC-14); T-A-19 records every request | Low |
| T-03 | Publishing sensitive personal information (phone, address, private email, résumé metadata) | Information disclosure | M | H | SC-09 content approval; SC-11 résumé review; FR-12.5; pre-release search (T-R-04) | Low to medium: depends on human review |
| T-04 | Publishing confidential employer or academic information (internship details, internal tools, hostnames, client names, graded work) | Information disclosure | M | H | SC-12 confidentiality rules; SC-10 screenshot sanitization; owner review | Medium: judgment-dependent; the owner is the only person who knows what is confidential |
| T-05 | Committing secrets (tokens, keys, `.env`, credentials in screenshots or logs) | Information disclosure | L | H | SC-08 secret management; `.gitignore`; diff review; GitHub secret scanning (platform feature, owner may enable) | Low; if it happens, rotation is mandatory (section 10) |
| T-06 | Unredacted screenshots revealing browser tabs, account names, email addresses, tokens, file paths, or private chats | Information disclosure | M | M | SC-10 screenshot checklist; screenshots stay Unverified until the owner reviews them (D-022) | Medium: many screenshots are required (all AI prompts) |
| T-07 | Reverse tabnabbing or phishing through external links | Spoofing | L | L | SC-07: same-tab links by default; `rel="noopener noreferrer"` if `target="_blank"`; HTTPS only; owner-verified destinations (FR-12.3) | Very low |
| T-08 | Abuse of `localStorage`: tampered value, storage disabled, or another same-origin page writing the key | Tampering / availability | L | L | SC-05 allow-list validation and `try`/`catch`; namespaced key; only a non-sensitive value is stored | Very low |
| T-09 | Supply-chain compromise of a development dependency (Playwright or its transitive packages, browser downloads) | Tampering (developer environment) | L | M | SC-13: one dev dependency, lockfile committed, `npm ci`, no runtime dependency, nothing from `node_modules` is served | Low: does not reach visitors, but could affect the developer machine |
| T-10 | Unauthorized or unreviewed change reaching `main` (compromised account, mistaken direct push, AI agent overreach) | Tampering / elevation | L | H | SC-14 human-controlled workflow; Claude never pushes to `main` or merges; owner account security (2FA recommended) | Low to medium: branch protection deferred (D-019, R13) |
| T-11 | Network tampering or mixed content | Tampering | L | M | SC-06 HTTPS enforced; relative URLs only; no `http://` resources (NFR-07) | Very low |
| T-12 | Clickjacking (framing the site) | Spoofing | L | L | None available (no headers); no state-changing actions exist | Accepted (RR-2) |
| T-13 | Email address harvesting and spam | Information disclosure | H | L | Owner chooses the address (I-09), for example a dedicated professional address | Accepted; obfuscation through JavaScript is not used because it breaks FR-14 and adds little |
| T-14 | Visitor tracking or data collection | Privacy | L | M | SC-04: no analytics, cookies, pixels, or forms; no external requests on load | Very low. GitHub, as the host, receives standard request logs (IP address, user agent); this is outside the site's control |
| T-15 | Search engines indexing documentation, tests, or screenshots in the repository or on the live site | Information disclosure | M | L | SC-10 publication rule: all committed content is treated as public, whether or not it is published as a site resource | Accepted: these files are already public in the repository |

---

## 6. Browser storage and the shared origin

- **Origin fact:** every GitHub Pages project site of the account (`https://nihiladest.github.io/<repository>/`) shares one origin. They share `localStorage` and are all `'self'` for CSP. Any page the owner publishes in another repository could read or overwrite this site's storage key and would be allowed to serve scripts that this page's `script-src 'self'` accepts (only if this page referenced them, which it never does).
- **Consequences for the design:**
  1. Store only the non-sensitive theme preference (FR-09.3, NFR-13). Never store personal data, tokens, or anything that matters if read or changed.
  2. Use the namespaced key `professional-portfolio:theme` (Iteration 2: System mode is represented by removing the key, never by a third stored value, D-034; *superseded in v0.3 by D-040: `system` is stored explicitly so it differs from "no preference"*) to avoid collisions with other sites on the origin and with future showcase apps (`professional-portfolio:showcase:<app>:…`).
  3. Treat the stored value as untrusted input: accept only the exact strings `light` or `dark`; ignore everything else (SC-05). *v0.3 (D-040):* accepted values are `twilight`, `sunset`, and `system`, plus the legacy `dark` and `light`, which are migrated; see section 8.6.
  4. Wrap every storage call (`getItem`, `setItem`) in `try`/`catch`. Access to the `localStorage` property itself can throw when storage is disabled (for example, blocked site data), so the property access is inside the `try` too.
  5. No cookies, `sessionStorage`, IndexedDB, or cache storage are used.
- **Namespacing is not isolation.** Prefixed keys and separate application documents (separate HTML pages, CSS, and JavaScript per app) prevent **accidental** collisions and keep code maintainable. They are **not** a security boundary: any script running on `https://nihiladest.github.io`, whether in this repository, a showcase subdirectory, or a different repository, can read, change, or delete every `localStorage` key on that origin, regardless of prefix. Moving an app to a separate repository under the same `github.io` hostname does **not** change this. Real isolation would need a different origin (for example, a different hostname such as a custom subdomain, or a different account's Pages site); that is out of scope for the MVP and not required while all same-origin code is written or reviewed by the owner.
- **Residual:** the owner should not publish untrusted third-party code in any repository served from the same account's Pages origin (RR-4).

---

## 7. Content and repository protection

### 7.1 Sensitive information exposure (NFR-08)

Never commit or publish: credentials, tokens, keys, `.env` files, phone numbers, physical addresses, private email addresses not approved for publication, student ID numbers, dates of birth, confidential employer information, private infrastructure details (internal hostnames, IP addresses, network diagrams, VPN names, ticket numbers), sensitive forensic data (case evidence, disk images, real indicators from employer incidents), and unapproved personal content.

### 7.2 Credentials and secrets (SC-08)

- The site needs **no** secrets: no API keys, no tokens, no service accounts. Any appearance of one in a diff is a defect.
- `.gitignore` (added with the test tooling) excludes `node_modules/`, `test-results/`, `playwright-report/`, and `.env*`.
- Claude's cloud environment and the owner's GitHub authentication stay outside the repository. No command output containing tokens is pasted into documentation or the interaction log.
- Before each commit, the diff is reviewed for secrets and sensitive data (`CLAUDE.md` section 6). Before release, the full repository and history are searched for common secret patterns and personal data patterns (T-R-04). If the owner wishes, GitHub's secret scanning and push protection for public repositories can be enabled (an account setting; not configured by Claude).

### 7.3 Screenshot sanitization (SC-10)

Screenshots are required evidence (all AI prompts, D-022) and are public once committed. Before committing any screenshot, the owner checks:

| Check | Look for |
| --- | --- |
| Browser chrome | Other tabs' titles, bookmarks bar, extensions, signed-in account avatars and email addresses |
| Chat and tool content | Personal messages, other projects, uploaded private files, account or organization identifiers, URLs with session or share tokens |
| Terminal and editor | Tokens, environment variables, usernames in file paths if unwanted, hostnames, IP addresses, `.env` contents |
| Desktop and OS | Notifications, file names, taskbar, clock if it reveals anything unwanted |
| Third-party data | Employer systems, classmates' names, instructor communications, graded materials |
| File metadata | Screenshot files can contain metadata (for example, creation software or, for photos, location). Use the OS screenshot tool's PNG output and avoid photographing screens with a phone. |

Rules: crop rather than blur where possible (blur can sometimes be reversed; solid boxes are safer); keep originals outside the repository; status stays **Unverified** until the owner confirms capture and review (D-022). Claude flags screenshots for owner review and never marks them captured.

### 7.4 Résumé privacy and PDF metadata (SC-11, FR-13)

- The résumé is published only if the owner provides a **public-safe** version (OD-03). Public-safe means: no phone number, no street address (city and state only, if any), no references, no confidential employer details, no student ID.
- **Metadata:** PDFs can carry author name, title, subject, keywords, creator application, producer, creation and modification dates, XMP metadata, embedded file names, comments, form fields, earlier revisions (incremental saves), and hidden text layers. Before commit, the owner reviews the document properties (for example, in a PDF reader's Document Properties dialog) and the visible content; exporting a fresh PDF from the source document ("Save as PDF" rather than editing an existing PDF) avoids incremental-save remnants.
- Claude can inspect a supplied PDF's metadata on request and report findings, but the owner's confirmation is the approval (FR-13.2).
- File name: `assets/documents/resume.pdf` (lowercase, no personal identifiers beyond what the owner approves).
- The PDF is opened by navigation, not embedded, so no CSP relaxation is needed.
- Once committed, a PDF remains in Git history even if later replaced. A correction requires the history-rewrite procedure in section 10 (owner authorization).

### 7.5 Confidential internship and academic information (SC-12)

- Experience entries describe responsibilities and skills at a level the owner is comfortable defending publicly and that the employer would not consider confidential: no internal tool names unless public, no customer or client names, no incident details, no metrics or screenshots from employer systems, no internal network architecture.
- Where the owner prefers, the organization is replaced by an approved generic description (FR-02.2).
- Academic projects: only work the owner is permitted to publish. Do not publish solutions to assignments that are reused in later course offerings, private course materials, or classmates' work without permission. Group projects state the owner's role accurately.
- Forensics and security projects: use only synthetic or public datasets in descriptions and screenshots; never real evidence, credentials, or malware samples.
- No claims beyond what the owner supplied (`CLAUDE.md` section 6).

### 7.6 Public repository and Git history (SC-15)

- The repository and its **entire history** are public, cached by GitHub, and may be copied by forks, mirrors, and archives. Deleting a file in a new commit does **not** remove it from history.
- Therefore: review before commit, not after. Personal content is committed only after owner approval.
- Pull request descriptions, commit messages, issue comments, and branch names are public too.
- The interaction log and decision log describe events without including private data (no email addresses, tokens, or private URLs).

### 7.7 External link safety (SC-07)

- Only `https://` website links (FR-12.3) and one `mailto:` link (FR-12.4).
- Destinations typed exactly and verified by visiting them at verification time (T-M-03), to avoid look-alike domains or typos that someone else could register.
- Same-tab navigation by default; any `target="_blank"` link includes `rel="noopener noreferrer"` (FR-12.6) and announces that it opens a new tab.
- `<meta name="referrer" content="strict-origin-when-cross-origin">`: cross-origin HTTPS destinations (GitHub, LinkedIn) receive only the origin; same-origin requests (the site's own files, a showcase app) receive the full URL; HTTP destinations receive nothing. See section 4.4.
- No URL shorteners, no tracking parameters.

---

## 8. Dependencies, supply chain, and future extensions

### 8.1 Runtime

- **Zero runtime dependencies** and zero third-party resources (NFR-09). No CDN, web fonts, analytics, embedded widgets, or icon kits. Icons are local SVG.
- If a future feature ever needs a library, it must be vendored locally with its license, reviewed, pinned to a version, and approved by the owner. Subresource Integrity is not needed for same-origin files.

### 8.2 Development (SC-13)

- One development dependency: `@playwright/test`, added only when Phase 5 or 6 authorizes it (D-011).
- `package.json` has `"private": true` (prevents accidental publishing to npm) and no `dependencies` section.
- `package-lock.json` is committed; installs use `npm ci` (on Windows, `npm.cmd ci`, D-017) so the exact reviewed versions are installed.
- Playwright downloads browser binaries from its own distribution servers during installation; this happens on the developer machine only.
- `npm audit` may be run for information; findings in development-only packages are evaluated, not blindly "fixed" with `--force`.
- Tests and tooling are never loaded by the page (NFR-09); they are public in the repository (and may be reachable on the site) but contain no secrets.
- No GitHub Actions workflows (CI deferred, D-012), so no workflow tokens or third-party actions are involved.

### 8.3 Local development and test server (SC-16)

The approved test setup serves the site with a small server built on Node's `node:http` module (`tests/support/static-server.js`, `architecture.md` section 3.1). It is development-only and must not become a way to expose the developer's machine.

**Published versus executed (corrected 2026-12-06, D-030).** The earlier wording "never deployed" was imprecise. Because the file is committed to `main`, GitHub Pages **may publish it as a static file** (anyone could download its source by URL, like any other committed file; section 19.3 of `architecture.md`). GitHub Pages **never executes it**: Pages serves static files only and runs no server-side code. The server runs only when a developer starts it with Node.js on their own machine. Its source contains no secrets, so publication exposes nothing sensitive.

Requirements:

1. **Loopback only:** listen on `127.0.0.1` by default, never `0.0.0.0` or `::`. Another address only if the owner explicitly requires it for a documented reason.
2. **Allow-list, not a whole-folder mount:** serve only the site's runtime paths: `index.html` at the root; **only files named `index.html`** inside the page folders `projects/`, `skills/`, `experience/`, and `about/` and their subfolders (added for the multi-page site, D-030); any file with a known type inside `css/`, `js/`, and `assets/`; and, since v0.4A (D-059), any file with a known type inside an application's own folder, `apps/<app>/…` (nothing directly inside `apps/`; `.md` and `.cjs` are outside the MIME map and refused). Any other file inside a page folder returns 404. A new page folder is added to the allow-list deliberately, never by widening it to the whole repository. Everything else returns 404: `.git/`, dotfiles such as `.env` and `.gitignore`, `node_modules/`, `tests/`, `docs/`, `screenshots/`, `package*.json`, `playwright.config.js`, and any path outside the repository.
3. **Directory traversal prevention:** decode the URL path once (reject malformed encoding with 400), reject null bytes and backslashes, normalize with `path.posix.normalize`, resolve against the repository root with `path.resolve`, and serve only if the resolved path is inside the allowed directory (compare with the root plus a path separator). Resolve symbolic links with `fs.realpath` and apply the same check, so a link cannot point outside the root.
4. **Subpath:** requests must begin with `/professional-portfolio/` (mirroring GitHub Pages); `/` redirects there; other prefixes return 404.
5. **Minimal behavior:** `GET` and `HEAD` only (others 405); no directory listings (a directory URL ending in `/` maps only to its `index.html`; a page folder named without the trailing slash is redirected with 301 to the slash form, as GitHub Pages does, so relative links resolve the same way); a fixed MIME-type map for the file types the site uses, with unknown types refused; no request bodies, uploads, or write operations; no logging of request headers.
6. **No production drift:** the server does not add security headers that GitHub Pages cannot send (such as a header CSP), so tests see the same policy visitors get: the meta CSP. `X-Content-Type-Options: nosniff` may be sent for local safety; tests must not depend on it.
7. **Lifecycle:** started and stopped by Playwright's `webServer` setting for test runs; a fixed default port that can be overridden by an environment variable.

### 8.4 Showcase applications (future)

*v0.4A: applied to the three static applications in section 8.9. Item 3's prefix is superseded by the owner's instruction (D-059): keys are `professional-portfolio:<app>:…`.*

The showcase (`architecture.md` section 18) adds code to the same origin. Security requirements to adopt when it is authorized:

1. Each app page has its own meta CSP, at least as strict as the portfolio's; any exception (for example, inline scripts in an existing app) is refactored or explicitly approved and documented.
2. No third-party runtime resources; vendored libraries need licenses and review.
3. Storage keys namespaced `professional-portfolio:showcase:<app>:`; no sensitive data stored; defensive access. Namespacing avoids collisions only; it does not isolate apps from each other or from the portfolio (section 6).
4. Apps are launched by navigation, not embedded in iframes, so the portfolio's `frame-src 'none'` stays.
5. Source code is inspected before import for secrets, hard-coded endpoints, external API calls (would need `connect-src`), `eval`, and `innerHTML` with untrusted data.
6. Ownership, licensing, and attribution are confirmed by the owner before publication.

### 8.5 Project keyword search (Iteration 2, D-032)

**Implemented in Iteration 2** (`js/modules/project-filter.js`); checked in Chromium (AI-021): a query containing markup is shown as text and creates no element, regular-expression characters are matched literally, nothing is stored or added to the URL. Control for FR-17 (`architecture.md` section 22.9). The search query is untrusted visitor input that stays in the visitor's own browser, so the risks are DOM injection and pathological matching, not data exposure:

- The query is read with `input.value` and is only ever written back to the page with `textContent` (status and no-results text), never as HTML (SC-02; Trusted Types would also block HTML sinks, SC-01a).
- Matching uses plain `String.prototype.includes` on lower-cased text. No `RegExp` is constructed from the query, which avoids both regular-expression injection and catastrophic backtracking (ReDoS). *Revised (RC-07, D-037):* matching is now token equality or `startsWith`; the only regular expressions are two fixed literals (the token separator `/[^\p{L}\p{N}]+/u` and a four-digit year pattern applied to authored `datetime` values), neither built from input and neither prone to backtracking.
- The query is not stored (`localStorage` still holds only the theme key, SC-05), not placed in the URL, and not sent anywhere (`connect-src 'none'`).
- No `<form>` is used, consistent with `form-action 'none'` and FR-12.5.

### 8.6 v0.3 visual and motion layer (D-040, D-041)

**No change to the CSP** and no new exception. The owner required that the policy not be weakened for visual effects; every technique was chosen to fit it:

- **Textures and artwork:** CSS gradients; original SVG files in `assets/decor/` loaded as CSS `mask-image` or `background-image` (same-origin images, `img-src 'self'`); an inline SVG composition in `index.html` that uses presentation attributes and classes only (no `style` attributes, no scripts, no external references; its blur filter and gradient are defined inside the same SVG). No `data:` URLs, no remote images, no web fonts.
- **Script-driven styling:** `reveal.js` and `hero-parallax.js` (removed in the refinement, section 8.7) set only CSS custom properties (`--reveal-index`, `--hero-progress`) through `element.style.setProperty`, and toggle classes. The CSSOM is not restricted by `style-src` (section 4.1), and no `style` attribute string is ever written. The served HTML still contains no inline style, script, or handler (checked on every page).
- **No new data:** the modules read layout positions and class names only, create no content, and use no HTML sinks, so Trusted Types is unaffected.
- **Storage (SC-05 revised):** the theme key now holds `twilight`, `sunset`, or `system`; legacy `dark` and `light` are accepted and rewritten. Every other value, including prototype names such as `__proto__`, is ignored; values are compared against fixed lists, never used to build selectors, URLs, or markup.
- **Assets are reviewed public content:** the SVG files are original, contain no metadata, text, identifiers, or links, and are listed in `image-guidelines.md`. Future photographs follow that document and SC-10 (metadata stripped, owner approval before commit).

---

## 9. Security controls and traceability

| Control | Description | Requirements | Planned verification |
| --- | --- | --- | --- |
| **SC-01** Content Security Policy | Approved meta CSP from section 4.1, second element in `<head>`; no inline code anywhere | NFR-09, NFR-10 | T-R-05 (source review); T-A-20 (no inline code); Playwright check that no `securitypolicyviolation` event occurs during normal use; manual check that an injected inline script is blocked (Phase 6) |
| **SC-01a** Trusted Types (defense in depth) | `require-trusted-types-for 'script'; trusted-types 'none'` (section 4.3); does not replace SC-02 | NFR-10 | Per-engine Playwright check that a string assignment to `innerHTML` is rejected; results recorded per browser, including engines where it is not enforced |
| **SC-02** Safe DOM APIs | JavaScript uses `textContent`, `classList`, `setAttribute`, `hidden`, `createElement`/`createElementNS`; never `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, or string timers | NFR-10, FR-14 | T-R-05 (search the source for these APIs); SC-01a test |
| **SC-03** No third-party resources | All resources same-origin and relative | NFR-09 | T-A-19 (record every request; all same-origin) |
| **SC-04** No tracking or collection | No analytics, cookies, pixels, forms, or beacons | NFR-13, FR-12.5 | T-A-21 (no cookies; storage holds only the theme key); T-R-05 |
| **SC-05** Defensive storage | Namespaced key; allow-list `light`/`dark`; all access in `try`/`catch`; theme preference only | FR-09.2, FR-09.3, NFR-11, NFR-13 | T-A-09, T-A-10 (storage blocked), T-A-21; test with an invalid stored value |
| **SC-06** HTTPS and no mixed content | GitHub Pages "Enforce HTTPS" (owner, Phase 7); only relative and `https://` URLs | NFR-07 | T-M-07 (HTTPS and redirect on the live site); T-A-19 (no insecure requests) |
| **SC-07** External link safety | HTTPS destinations verified; same tab by default; `noopener noreferrer` with `_blank`; referrer meta | FR-12.2, FR-12.3, FR-12.6 | T-A-13, T-M-03 |
| **SC-08** Secret management | No secrets needed; `.gitignore`; diff review; pre-release search | NFR-08 | Diff review per PR; T-R-04 |
| **SC-09** Content approval | Only owner-approved personal content; placeholders marked and removed before release | NFR-08, CR-01 to CR-08 | T-R-01, T-R-03 |
| **SC-10** Publication boundary and screenshot sanitization | All committed content is treated as public (repository, history, and possibly the site); screenshot checklist (7.3); owner review before commit | NFR-08, US-14.2 | T-R-04; owner confirmation recorded in the interaction log |
| **SC-11** Résumé review | Public-safe content; metadata review; fresh export | FR-13.2, NFR-08 | T-R-02 |
| **SC-12** Confidentiality of employer and academic information | Rules in 7.5 | FR-02.3, NFR-08 | T-R-01 (owner content approval) |
| **SC-13** Dependency hygiene | One dev dependency; lockfile; `npm ci`; nothing served from `node_modules` | NFR-09 | T-R-05 (dependency review) |
| **SC-14** Human-controlled changes | Feature branches and PRs; owner reviews and merges; Claude never pushes to `main`, merges, force-pushes, or configures Pages (D-014, `CLAUDE.md` section 5) | Process (D-014) | PR history (public); interaction log |
| **SC-15** History awareness | Review before commit; history rewrite only with owner authorization (section 10) | NFR-08 | T-R-04 includes history |
| **SC-16** Local development server hardening | Requirements in section 8.3 | NFR-08, NFR-14 | T-R-05 (source review of `tests/support/static-server.js`); automated negative tests: traversal attempts (`../`, encoded `%2e%2e%2f`, backslashes), requests for `.git/`, `.env`, `node_modules/`, `tests/`, `docs/` return 403 or 404; server listens on `127.0.0.1` only |

**Status of every control above: Proposed; not verified.** Results will be recorded in `testing.md`.

---

## 10. If something sensitive is committed

1. **Stop and tell the owner** immediately; do not try to hide it with a new commit.
2. **Secrets:** revoke or rotate the credential first. A rotated secret is harmless even though it stays in history; this is the only reliable fix.
3. **Personal or confidential content:** remove it in a new commit, then the owner decides whether to rewrite history (for example, with `git filter-repo`) and force-push. History rewriting is a destructive operation that only the owner can authorize (`CLAUDE.md` section 5). Even after rewriting, copies may persist in forks, caches, or archives; GitHub support can be asked to purge cached views.
4. Record what happened and the correction in `ai-interaction-log.md` or `decisions.md` without repeating the sensitive data.

---

## 11. Residual risks and GitHub Pages limitations

| ID | Residual risk | Why it remains | Mitigation or acceptance |
| --- | --- | --- | --- |
| RR-1 | No HTTP security headers (HSTS, `X-Frame-Options`, `Permissions-Policy`, `X-Content-Type-Options`, header CSP) | GitHub Pages does not allow custom headers; no proxy or other host is used for the MVP (owner instruction) | Accepted for the MVP (R10). Meta CSP and meta referrer cover part of it. A custom domain with a header-capable host or proxy is deferred. |
| RR-2 | Clickjacking (`frame-ancestors` unavailable) | Not enforceable through meta | Accepted: the page performs no state-changing actions. |
| RR-3 | Meta CSP does not protect non-HTML files or anything before the meta element | Specification behavior | Meta placed second in `<head>`; non-HTML files contain no active content. |
| RR-4 | Shared `github.io` origin: other project sites of the account share storage and `'self'` | GitHub Pages hosting model | Store nothing sensitive; namespace keys; owner avoids publishing untrusted code on the account's Pages sites. |
| RR-5 | Human error in content, screenshots, or the résumé | Many manual artifacts under deadline pressure | Checklists (7.3, 7.4), owner review, pre-release search (T-R-04). Not eliminable. |
| RR-6 | Direct push to `main` is not technically prevented | Branch protection deferred (D-019) | Procedural controls (SC-14); accepted risk R13. Recommend enabling branch protection after the MVP. |
| RR-7 | Owner GitHub account compromise would allow site defacement | Platform account security is outside the repository | Recommend two-factor authentication and reviewing authorized applications; outside the site's control. |
| RR-8 | Email address scraping | Required public contact (FR-12) | Owner chooses a suitable address (I-09). |
| RR-9 | Browser support differences (for example, Trusted Types or future CSS features) | Older browsers ignore newer directives | Policies degrade safely; core controls (no inline code, no third parties) do not depend on newer features. |
| RR-10 | Hosting provider logs and terms | GitHub processes request logs | Outside the site's control; the site itself adds no tracking. |
| RR-11 | Development supply chain | Playwright and transitive packages are third-party code | Lockfile, `npm ci`, single dependency; affects the developer machine, not visitors. |

**What this design does not claim:** it does not claim the site is "secure" in an absolute sense, does not claim compliance with any standard, and does not claim that controls have been verified. Verification results will be recorded in `testing.md`.

### 8.7 v0.3 refinements (D-042 to D-046)

**No change to the CSP.** Scroll-driven animations and the View Transitions API are CSS and DOM features that need no policy change; the Web Animations API (`element.animate`) and CSSOM custom properties (`style.setProperty('--…')`) are not inline-style sources under `style-src 'self'`. Every runtime style the modules set is a custom property (checked). New content created at runtime (tag options, chips, indicator buttons, stars, leaves) uses `createElement`/`createElementNS`, attributes, and `textContent`; tag labels come from the static cards. Tree and star images are original same-origin SVG files with no scripts, links, or metadata. The public email address is published with the owner's explicit approval (D-044); it may attract spam (requirements issue I-09), which the owner accepted. No phone number, address, form, or third-party service. Storage is unchanged: only the theme key (the ambient pause is not stored).

### 8.8 Iteration 3 final corrections (D-047 to D-052)

**No change to the CSP or Trusted Types.** New runtime elements (stars, shooting stars, meteors, clouds, breeze lines, birds, leaves) are created with `createElement`/`createElementNS` and classes; their positions and timings are CSSOM custom properties (`style.setProperty('--…')`), and motion uses CSS animations or the Web Animations API, none of which is an inline style source under `style-src 'self'`. No HTML is inserted, nothing is read from page content, and no input reaches the new code. New images (tree, clouds, breeze, bird, heat line) are original same-origin SVG files with no scripts, links, external references, or metadata. The pause control was removed; storage is unchanged (only the theme key). No new dependency, third-party script, remote asset, or service.


### 8.9 Static applications (v0.4A, D-059, D-062)

**Portfolio CSP unchanged.** The portfolio pages keep the policy of section 4.1; the overview pages use it unchanged.

**Inspection of the supplied code** (all 22 files, SHA-256 verified): no credentials, API keys, endpoints, network calls (`fetch`, XHR, WebSocket, beacons), third-party resources, `eval`, `new Function`, string timers, inline scripts, inline styles, or inline event handlers. HTML sinks: four `innerHTML` assignments in Pomodoro (three clearing a container, one inserting fixed markup whose task text was already set with `textContent`), none in Task Tracker or Snake. Pomodoro uses `confirm()` before deleting an archived task and the Web Audio API for its chime; neither needs a CSP directive.

**Corrections (D-062):** the four sinks were replaced with `replaceChildren()` and created elements; every application page carries a meta CSP (second element in `<head>`) with `require-trusted-types-for 'script'; trusted-types 'none'`, and a referrer policy. Trusted Types was observed to be enforced in Chromium in each app (a string assigned to `innerHTML` throws a `TypeError`); other engines were not tested.

| Application | Policy | Difference from the portfolio policy |
| --- | --- | --- |
| Pomodoro Timer (3 pages) | `default-src 'none'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types 'none'` | Stricter: no `img-src` or `font-src` (it loads neither). It had no policy before |
| Task Tracker | Same as Pomodoro (its supplied policy plus Trusted Types) | Same |
| Snake | Its supplied policy (`… img-src 'self' …`) plus Trusted Types | Equivalent: `img-src 'self'` as in the portfolio, no `font-src` |

`form-action 'none'` blocks a native submission of the apps' forms; both apps handle submit events in JavaScript with `preventDefault()`, so nothing is ever submitted. Pomodoro's CSSOM writes to the progress ring are not inline-style sources.

**Storage:** keys `professional-portfolio:pomodoro:v1`, `professional-portfolio:task-tracker:v1`, and `professional-portfolio:snake:best:v1:<easy|normal|hard>`. All access is in `try`/`catch`; each app keeps working when storage is blocked (Task Tracker shows its notice; Snake keeps scores in memory) and treats stored values as untrusted input: Pomodoro validates every field (D-062), Task Tracker accepts only tasks with a unique string id, non-empty text of at most 100 characters, and a boolean state, Snake accepts only safe integers from 0 to 3970. Pomodoro imports data from its original `pomodoro-data` key once and leaves that key in place. No app reads or writes the portfolio's theme key or another app's key (verified in Chromium). **Namespacing prevents accidental collisions only; it is not a security boundary** between applications that share the `github.io` origin (section 6, RR-4). The apps store only task text, timer settings, statistics, and scores the visitor creates; nothing personal is sent anywhere.

**Content:** no personal information was added. The application screenshots contain only sample tasks entered by the verification script and the apps' own interface (SC-10 review: no names, paths, accounts, or system details); they still need owner approval (OD-22).
