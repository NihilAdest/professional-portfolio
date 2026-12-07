# Snake — Arcade

A standalone browser game created with ChatGPT (GPT-6.2) during Phase 5, Iteration 4 of Gray Gonzalez's AI-assisted professional portfolio. New implementation, not a recovered earlier project. Independent forest-green arcade styling; no third-party assets, packages, backend, API credentials or network requests.

## Run
Open `index.html` in a browser, or serve this directory with a local static HTTP server. For consistent localStorage behavior, use HTTP rather than a file URL. With Python installed, run `python -m http.server 8001 --bind 127.0.0.1` from this directory and open `http://127.0.0.1:8001/`. Stop the server with Ctrl+C.

## Play
Choose Easy, Normal or Hard, then Start game. Use arrow keys, WASD, the on-screen direction pad or swipes on the board. Food adds ten points and one segment. Hitting walls or your own body ends the round. Filling the board wins. Pause/resume using the buttons (or Space when not focused on a form control); Reset returns to the ready state. Switching away from the tab pauses the game. High scores are stored per difficulty on the current browser; if storage is unavailable, they remain in memory during the page session.

## Structure
- `index.html`: semantic controls and canvas.
- `style.css`: independent responsive arcade design.
- `engine.js`: pure rules (movement, food, collisions, scoring).
- `script.js`: browser rendering, timing, input, and storage.
- `tests/engine.test.cjs`: dependency-free Node test suite.

## Verification
`node --check engine.js`, `node --check script.js`, and `node --test tests/engine.test.cjs` passed during generation (10 tests). Browser automation was blocked in the generation environment; actual keyboard/touch input, rendering, storage persistence and mobile layout need owner acceptance testing. No full accessibility compliance claim: the game is visually oriented, though controls have accessible names, keyboard operation and a live phase status.

## Integration
Place runtime files under `apps/snake/` in the portfolio feature branch. Keep tests in the repository test area if preferred and adjust their relative engine import. Add a dedicated portfolio overview with a launch link. Keep the app's CSS independent of the main site. No inline code; the page includes a restrictive meta CSP. Namespaced browser storage is not origin isolation. Do not weaken portfolio CSP or expose development files in the deployment artifact. Retest after integration, including links and the application-specific CSP.
