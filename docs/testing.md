# Final Testing and Verification Report

**Project:** Professional Cybersecurity Portfolio  
**Owner:** Gray Gonzalez  
**Release implementation:** `65de05e` (merge of PR #9)  
**Release date:** December 6, 2026 (Eastern time; GitHub records some events on December 7 UTC)

## 1. Purpose and strategy

Testing was performed throughout development rather than postponed until deployment. The strategy combined unit testing, AI-assisted browser automation, regression testing, visual comparisons, security-oriented checks, human acceptance testing and production smoke testing. The goal was to verify both functional behavior and the actual visitor experience while preserving an accurate record of failures.

This report separates results observed by the project owner from results reported by Claude. It does not claim exhaustive verification or that all tests passed.

| Test level | Scope | Method |
| --- | --- | --- |
| Unit | Snake state transitions and rules | Node.js built-in test runner |
| Browser integration | Portfolio navigation, filtering, themes and interactive applications | Claude's Playwright/Chromium environment |
| Regression | Existing behavior after implementation and corrections | Claude's browser scripts and comparisons |
| Visual and responsive | Layout, artwork, branding, motion and viewport behavior | Screenshots, measured geometry and owner review |
| Security | Credential patterns, repository integrity, DOM safety, storage and policies | Git inspection and Claude-reported browser checks |
| Production acceptance | Public hosting and corrected homepage | Owner browser review and deployment evidence |

## 2. Test environments and reproducibility

The owner used Windows, VS Code, PowerShell, Node.js and a Firefox-based browser. Claude ran browser automation with Chromium through Playwright in its cloud environment. Its final responsive checks used six desktop CSS viewport sizes, 100% browser zoom and device scale factor 1. Emulated dimensions do not reproduce every physical device or OS scaling configuration.

The repository includes `tests/apps/snake/engine.test.cjs` and `tests/support/static-server.js`. The additional browser automation scripts used in Claude's work environment were not found in the local `tests/` directory during the owner's inspection; their results are recorded in pull requests and the AI interaction log. They cannot be represented as independently reproducible from this checkout without obtaining those scripts. No npm package manifest was present; `npm.cmd run` returned ENOENT. This was a test-discovery limitation, not an application runtime failure.

## 3. Independent owner verification

The following checks were executed before the final CSS-only production corrections, on the merged PR #7 implementation (`ce1acbb`). The owner later synchronized PR #9 and visually verified the corrected public website. No independent rerun of the entire browser suite after PR #9 is claimed.

| Check | Observed result |
| --- | --- |
| `git status` and `git log -1 --oneline` | Local branch synchronized with remote main at the time of the check; working tree clean. |
| `git fsck --full` | Completed without reported integrity errors. |
| Git history filename screening | No matching sensitive-file names returned by the selected patterns. |
| Git history common credential-pattern screening | No matches returned by the selected patterns. |
| Targeted AI API credential-pattern screening | No matches returned by the selected patterns. |
| `node --test tests/apps/snake/engine.test.cjs` | 10 passed, 0 failed; approximately 67.4 ms. |
| `npm.cmd run` | No package manifest; not applicable as a project test command. |
| Local preview server | Started successfully; owner reviewed the rendered portfolio. |
| Final synchronization after PR #9 | `main` and `origin/main` at `65de05e`; local screenshot folder remained untracked at that time. |
| Final public homepage | Owner observed both Twilight and Sunset; revised layout and Sunset tree visible. |

The owner expressed satisfaction with the integrated applications and portfolio before release. This is general acceptance, not a separately recorded pass for every individual manual checklist item.

### Snake unit test results

| Test | Result |
| --- | --- |
| Initial state and safe food placement | Pass |
| Normal movement without growth | Pass |
| Food consumption, growth and scoring | Pass |
| Rejection of invalid and reverse directions | Pass |
| Ordered and limited queued turns | Pass |
| Wall collision | Pass |
| Body collision | Pass |
| Legal movement into the vacated tail cell | Pass |
| Food placement in the final free cell | Pass |
| Win condition when the board fills | Pass |

Reproduction from the repository root:

```powershell
node --test tests/apps/snake/engine.test.cjs
node tests/support/static-server.js
```

With the server running, visit `http://127.0.0.1:8000/professional-portfolio/`.

## 4. Claude-reported automated results

The latest results below come from [PR #9](https://github.com/NihilAdest/professional-portfolio/pull/9), the final responsive correction, and AI-033 in the [AI interaction log](ai-interaction-log.md). The responsive changes did not modify application runtime code. Counts represent the individual suites as reported; overlapping suites and repeated iterations should not be added together as unique tests.

| Suite | Passed | Failed | Scope / qualification |
| --- | ---: | ---: | --- |
| Responsive layout | 127 | 0 | Both themes at six desktop viewport sizes |
| Portfolio regression | 621 | 3 | Three known Sunset animation failures, also reported on the previous main baseline |
| Featured-project carousel | 224 | 0 | Includes revised responsive card counts |
| Application and integration | 257 | 0 | Pomodoro, Task Tracker, Snake and their integration |
| Branding and refinement | 205 | 0 | Existing refinement checks |
| Skill hover geometry | 48 | 0 | Layout and overlap checks |
| Phone/tablet geometry comparisons | 8 | 0 | Reported unchanged compared with previous main; not real-device testing |

The last independently run Snake unit tests passed 10/10. Earlier [PR #7](https://github.com/NihilAdest/professional-portfolio/pull/7) also reports 10/10 Snake unit tests and repeated 257/257 application runs. Those browser runs tested timer state, task handling, game interaction, storage failure behavior, responsive layouts, HTML-like input rendered as text, and policy enforcement in Chromium.

The regression count changed between iterations because the intended responsive behavior changed. In PR #9, an expectation that the tree was hidden at 1024 px was removed because the approved requirement now calls for it to be visible. Carousel card-count expectations were also updated to reflect the new layout. These changes are tied to owner-approved requirements, not evidence that the three outstanding Sunset checks have been fixed.

### Responsive coverage (PR #9)

| CSS viewport | Reported check coverage |
| --- | --- |
| 1024 × 768 | Both themes, compact navigation and tree visibility |
| 1152 × 768 | Both themes, content fit and artwork placement |
| 1280 × 720 | Both themes, responsive hero and carousel |
| 1366 × 768 | Both themes, responsive hero and carousel |
| 1440 × 900 | Both themes, content width and artwork visibility |
| 1920 × 1080 | Both themes, preserved wide-screen composition |

Claude reported the targeted 127 checks passed. The owner subsequently observed the corrected composition on the actual public website. A separate full cross-browser and device matrix was not performed.

## 5. Manual acceptance and production smoke testing

The following matrix documents what is supported by the available evidence and identifies additional checks for a future full release audit. A proposed manual test is not a passing test unless its result was recorded.

| Feature | Manual acceptance procedure | Evidence / status |
| --- | --- | --- |
| Home and appearance modes | Load home, select Twilight and Sunset, inspect the header and atmosphere. | Owner verified both modes on the public site. |
| Responsive hero | View at normal zoom and inspect tree, sun/constellation, content width and featured section. | Initial failure observed; second correction accepted visually. |
| Project carousel | Verify mixed projects, one-card advancement, previous/next and links. | Claude reported 224/224; owner reviewed the portfolio, but no separate final production result for each control was recorded. |
| Project discovery | Search by title prefix, apply tag/year filters and clear the query. | Owner requested and reviewed refinements; Claude reported browser checks. Individual production results not recorded. |
| Skills | Hover cards and move the pointer away. | Owner reviewed the implementation; targeted geometry suite reported passing. |
| Pomodoro | Start/pause/reset; switch modes and pages; create a task and test persistence. | Claude-reported integration checks; separate final production checklist not recorded. |
| Task Tracker | Add, complete, restore, filter, delete and refresh. | Claude-reported integration checks; separate final production checklist not recorded. |
| Snake | Start a game, move, collect food, collide, restart, test scores. | Independent logic tests and Claude browser checks; separate final production gameplay result not recorded. |
| Public access and HTTPS | Open the deployed URL in a browser and verify the site renders. | Owner screenshots show the public Pages site. Independent HTTPS header/redirect audit not performed. |
| Application navigation, direct URLs and return links | Open each application and overview from a public browser session. | Development integration checks reported; comprehensive production link audit not recorded. |

Public URL: <https://nihiladest.github.io/professional-portfolio/>.

## 6. Security verification and residual risk

The release is static and does not require application accounts, a backend or AI API credentials. The [security specification](security.md) describes intended controls and historical verification states. The results here supersede blanket preliminary statements that no testing had occurred, but do not certify every security control.

### Preliminary repository checks

The owner executed Git history searches for selected filenames and credential patterns. Representative commands used during verification are shown below; none returned matches in the captured terminal output.

```powershell
git log --all --format= --name-only | Sort-Object -Unique | Where-Object { $_ -match '(^|/)(\.env[^/]*|node_modules|\.next|credentials[^/]*|[^/]+\.(pem|key|pfx|p12|zip))($|/)' }
git log --all -G 'sk-[A-Za-z0-9_-]{20,}|AIza[A-Za-z0-9_-]{35}|AKIA[A-Z0-9]{16}|ghp_[A-Za-z0-9]{30,}|-----BEGIN .*PRIVATE KEY-----' --format= --name-only
git log --all -G 'AI_GATEWAY_API_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|VERCEL_OIDC_TOKEN|vck_[A-Za-z0-9_-]+|github_pat_[A-Za-z0-9_]+' --format= --name-only | Sort-Object -Unique
```

These are targeted searches over available Git references and changes, not a comprehensive secret scanner. They do not establish that every secret format, image, archive, history object or external copy is safe. A new review is required for screenshots and documentation added after these checks.

| Control | Evidence and limitations |
| --- | --- |
| Safe DOM rendering | Claude reported replacing four unsafe Pomodoro HTML-writing operations and testing HTML-like input as text. |
| Content Security Policy / Trusted Types | Claude reported enforcement checks in Chromium; no cross-browser or comprehensive production security-policy audit is claimed. |
| Storage handling | Application-specific key namespaces and validation were implemented and reportedly exercised under corrupted or unavailable storage conditions. Shared-origin storage is not isolated by namespaces. |
| Local preview server | Owner verified local startup. Its allowlist and traversal protections are specified in the security document; an independent negative-test suite was not executed in the captured final session. |
| Publication privacy | Credential pattern checks passed preliminarily. All public evidence and history must still be reviewed for confidential information. |
| Flashcard API credentials | A credential was identified in separate source materials during preparation. The AI Flashcard application was excluded from the release. Revocation/rotation of the original credential has not been independently confirmed. No credential value is reproduced here. |
| GitHub Pages | Meta CSP is used because custom response-header configuration is limited. Header-level protection, including framing restrictions, is not established by this report. |

## 7. Defects, corrections and unresolved limitations

| Finding | Resolution / current status |
| --- | --- |
| Initial title-search behavior did not match the intended search semantics. | Owner requested title-prefix matching and revised filter behavior; addressed during earlier iterations. |
| Task Tracker implementation unavailable and recovered specifications disagreed about maximum length. | Reconstructed from specifications, applying the 100-character authoritative requirement. |
| Unsafe DOM operations and damaged stored-data handling in Pomodoro. | Claude reported refactoring and validation changes in PR #7. |
| Three Sunset animation regression checks. | Remain failing in the latest reported suite. Claude attributes them to older expectations; not independently investigated or declared resolved. |
| Intermittent Pomodoro cross-page timer check under simulated time. | Observed during prior browser runs; later suites passed. Cause not conclusively resolved. |
| Intermittent Experience reduced-motion keyboard check. | Reported during carousel development; not present among the three final failures, but no conclusive fix established. |
| Oversized normal-zoom desktop layout and missing Sunset tree. | PR #8 provided a partial correction that failed owner acceptance. PR #9 revised the overall responsive composition and was accepted visually. |
| Local/public layout mismatch immediately after final merge. | Corrected public layout was later observed. Earlier deployment/cache timing was a suspected explanation; root cause not independently established. |
| Accessibility and compatibility gaps. | No full screen-reader, real-device, Firefox/WebKit automated or WCAG audit. Continuous motion without a dedicated pause control remains a potential WCAG 2.2.2 issue; no conformance claim. |
| Reproducibility of browser automation. | Cloud test scripts not present in the owner's observed local tests directory. Preserve this as a future engineering improvement. |

## 8. Release assessment and evidence

The release is published and has undergone iterative development testing, independent unit testing, preliminary repository security screening and owner visual acceptance. The final responsive correction was merged and observed on the public website. The remaining limitations should be disclosed rather than concealed or treated as passed tests.

Evidence sources:

- [PR #7: applications, branding and carousel](https://github.com/NihilAdest/professional-portfolio/pull/7)
- [PR #8: initial production correction](https://github.com/NihilAdest/professional-portfolio/pull/8)
- [PR #9: revised responsive layout and latest automated results](https://github.com/NihilAdest/professional-portfolio/pull/9)
- [Historical AI interaction log](ai-interaction-log.md)
- [Final release and interaction addendum](release-log.md)
- [Owner screenshot evidence](../screenshots/), subject to final review and upload.

The reported pass counts are not a security certification, a measure of full requirements coverage or an assignment grade. The highest-priority future verification tasks are reproducing browser automation locally, diagnosing the remaining animation and intermittent test failures, cross-browser testing, accessibility review and a stronger secret/publication audit.
