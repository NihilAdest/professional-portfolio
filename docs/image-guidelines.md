# Image Asset Guidelines and Credits

| | |
| --- | --- |
| **Status** | Created in Phase 5, v0.3 (D-041); pending owner review with the v0.3 pull request |
| **Owner** | Gray (`NihilAdest`) — approves every image before it is committed |
| **Related** | [`security.md`](security.md) (SC-10, SC-11, section 7) · [`architecture.md`](architecture.md) section 23.8 · [`decisions.md`](decisions.md) D-041 |

This document says how images are organized, sourced, credited, licensed, optimized, and described on the site. It also holds the credits register. **No photograph is published in v0.3**, so the register below lists only the original decorative SVG files created for this iteration.

## 1. Rules

1. **Owner approval first.** No image is committed without the owner's explicit approval. Everything committed is public, including Git history (`security.md` section 7.6).
2. **No stock photographs of "the owner".** Never publish a stock or generated image that depicts, or could be taken to depict, the owner or the owner's personal life.
3. **No third-party images without verified licensing.** A third-party image (for example a freely licensed atmospheric photograph) is added only after the owner approves it and its license, source URL, and creator are verified and recorded in section 4.
4. **No hotlinking.** Every image is a local file in this repository. The CSP (`img-src 'self'`) blocks remote images anyway.
5. **No `data:` URLs.** The CSP blocks them; use files.
6. **No empty placeholders.** A page never shows an empty frame, a "photo coming soon" box, or a decorative image that pretends to show the owner's life. The photograph components exist in CSS only and appear when an approved image is added.
7. **Strip metadata.** Remove EXIF and other metadata (camera, GPS location, dates, device serials, editing history) before committing. Check screenshots and photographs for visible sensitive details (SC-10).

## 2. Organization

```text
assets/
├── decor/            # Original decorative SVGs used by css/visuals.css (exists, v0.3)
├── icons/            # Favicon (exists)
└── images/           # Created only when the first approved image is added (no empty folders)
    ├── photos/       # Owner-supplied personal photographs (About page)
    ├── atmosphere/   # Freely licensed atmospheric photographs, after license verification
    └── projects/     # Project screenshots or diagrams, owner-approved and public-safe
```

- File names: lowercase, hyphen-separated, descriptive, no personal data (for example `about-portrait-2026.webp`, not `IMG_2041.jpg`). GitHub Pages is case-sensitive.
- The local development server already serves any known image type under `assets/` (`tests/support/static-server.js`), so no server change is needed.

## 3. Preparation and markup

- **Format:** WebP (or AVIF) for photographs, with a JPEG only if a fallback is needed; SVG for line art. Keep photographs under about 200 KB at the largest displayed size.
- **Dimensions:** export at about twice the largest rendered width (for example 1600 px wide for a half-width image at 1280 px) and always write `width` and `height` attributes so the layout does not shift.
- **Loading:** `loading="lazy"` and `decoding="async"` for images below the first screen.
- **Alternative text:** describe what the image shows and why it is there, in one sentence, written or approved by the owner. A purely decorative image gets `alt=""` (and CSS-only decoration is preferred for that case).
- **Decorative imagery:** abstract textures and illustrations stay in CSS or in `assets/decor/` as masks or backgrounds, are `aria-hidden` when inline, and are never used to stand in for real photographs.
- **Treatment:** photographs get a light theme-dependent treatment through the `--photo-filter` token (slightly desaturated for Twilight, a warm photographic tone for Sunset). Do not alter photographs in ways that misrepresent them.
- **Components** (`css/visuals.css` section 9; markup template commented in `about/index.html`):
  - `figure.media-figure` with `img` and an optional `figcaption`;
  - `div.media-split` for an image beside text (add `media-split-reverse` to swap sides on wide screens), for alternating sections;
  - `div.media-crossfade` with two figures: the second fades in on hover or keyboard focus only, never on a timer;
  - `data-reveal="photo"` on a figure for a one-time unmasking when it scrolls into view (motion allowed only; content is visible without it).

## 4. Credits register

Every image file in the repository has one row. A third-party image row must name the creator, the source URL, the license with its URL, and the date the license was checked.

| File | Source | Creator | License | Notes |
| --- | --- | --- | --- | --- |
| `assets/icons/favicon.svg`, `favicon-sunset.svg`, `favicon-32.png` | Original, v0.4A refinements (replaces the v0.1 network mark) | Claude (Opus 5.5), from the owner-selected GG24 design (D-069) in the owner's checkerboard colours (D-071) | Same terms as the repository (no license file, D-020) | GG24 Checkerboard favicon: Twilight (default), Sunset, and a 32 px PNG rendered from the Twilight SVG |
| `assets/icons/gg24-checkerboard-twilight.svg`, `gg24-checkerboard-sunset.svg`, `split-g24-twilight.svg`, `split-g24-sunset.svg` | Original geometric lettering drawn as SVG strokes, generated by a parametric script (no font) | Claude (Opus 5.5), designs selected by the owner (D-069), checkerboard and colours specified by the owner (D-071) | Same terms as the repository | Reusable standalone logo files; the headers and footer use the same geometry inline, coloured by theme tokens |
| `assets/decor/contours.svg` | Original, generated from a deterministic script during v0.3 | Claude (Opus 5.5) | Same terms as the repository | Topographic contour lines, used as a CSS mask |
| `assets/decor/particles.svg` | Original, generated during v0.3 | Claude (Opus 5.5) | Same terms as the repository | Fine particle field tile, CSS mask |
| `assets/decor/grain.svg` | Original (SVG `feTurbulence` noise) | Claude (Opus 5.5) | Same terms as the repository | Film grain texture, Sunset only |
| `assets/decor/motif-firewall.svg`, `motif-cloud.svg`, `motif-portfolio.svg` | Original line art | Claude (Opus 5.5) | Same terms as the repository | Abstract project card motifs, CSS masks; conceptual, not architecture diagrams |
| `assets/decor/stars.svg` | Original, generated from a seeded script during the v0.3 refinement | Claude (Opus 5.5) | Same terms as the repository | Static faint star field for the Twilight night sky (D-046) |
| `assets/decor/tree/tree-trunk.svg`, `tree-upper.svg`, `tree-crown-1.svg` to `tree-crown-15.svg`, `tree-bushes.svg`, `tree-grass-1.svg` to `tree-grass-3.svg` | Original, procedurally generated from a seeded script during the Iteration 3 final corrections and regenerated in the final Sunset refinement (D-054). Shape direction from the owner's reference image of a windswept tree; the reference was **not** copied, traced, or embedded (D-048) | Claude (Opus 5.5) | Same terms as the repository | Sunset windswept tree in the far-left Home hero: rooted lower trunk, bending upper trunk and branches, fifteen foliage clusters, bushes, and three grass tufts, each cropped so it can move separately |
| `assets/decor/cloud-1.svg` to `cloud-4.svg`, `breeze.svg`, `bird.svg` | Original, written for this site (irregular cloud silhouettes with a light baked blur, simple paths); clouds redrawn and `cloud-4.svg` added in the final Sunset refinement | Claude (Opus 5.5) | Same terms as the repository | Sunset clouds, breeze lines, and distant birds (D-047, D-049, D-054). `heat-line.svg` was removed (D-055) |
| `assets/decor/sunset-flow.svg` | Original, generated from a script during the final Sunset refinement | Claude (Opus 5.5) | Same terms as the repository | Flowing wind and contour lines in the Sunset background (D-054) |
| `assets/decor/motif-pomodoro.svg`, `motif-tasks.svg`, `motif-snake.svg` | Original line art, v0.4A | Claude (Opus 5.5) | Same terms as the repository | Abstract card motifs for the three interactive applications, CSS masks; not screenshots |
| `assets/decor/tree/tree-crown-16.svg` to `tree-crown-21.svg`, `tree-bush-base.svg`, `tree-grass-4.svg`, `tree-grass-5.svg` | Original, generated by a seeded script in the tree's coordinate system, v0.4A refinements (D-068) | Claude (Opus 5.5) | Same terms as the repository | Six more Sunset foliage groups, a larger bush at the base, and two more grass groups around the trunk |
| `assets/images/projects/pomodoro-timer.webp`, `pomodoro-archive-dark.webp`, `task-tracker.webp`, `snake.webp` | Screenshots of the integrated applications, captured with Playwright (Chromium) from the local server during v0.4A verification, cropped, saved as WebP (no metadata) | Claude (Opus 5.5); the applications' own interfaces | Same terms as the repository | Sample tasks and scores were entered by the verification script. Shown without the photographic filter. **Pending owner approval (rule 1, OD-22)** |
| Contact icons (inline SVG in `about/index.html`) | Original generic line icons (envelope, briefcase card, branch); not the LinkedIn or GitHub logos | Claude (Opus 5.5) | Same terms as the repository | Decorative, `aria-hidden` (D-044) |
| Home hero artwork (inline SVG in `index.html`) | Original, generated during v0.3 | Claude (Opus 5.5) | Same terms as the repository | Abstract network (Twilight) and sun with ridgelines (Sunset); decorative, `aria-hidden` |

**Photographs:** none. **Screenshots:** the four application screenshots above (v0.4A, pending owner approval). **Third-party images:** none.
