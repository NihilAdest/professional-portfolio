'use strict';

/*
 * Local development and test server (security.md section 8.3, SC-16).
 *
 * Development only. The page never loads this file. Because it is committed, GitHub Pages may
 * publish it as a static text file like any other committed file, but GitHub Pages never executes
 * it: Pages serves static files only and runs no server-side code.
 * Built on Node's standard library only (no dependencies).
 *
 * - Listens on 127.0.0.1 only (loopback). The address is not configurable.
 * - Serves the site under /professional-portfolio/ to mirror GitHub Pages.
 * - Serves only an allow-list: the home page (index.html), the index.html of each page
 *   folder (projects/, skills/, experience/, about/, and their subfolders), the
 *   asset folders css/, js/, assets/, and the runtime files of each standalone application
 *   inside its own folder below apps/ (apps/<app>/..., v0.4A). Everything else (.git,
 *   dotfiles, docs, tests, node_modules, package files, screenshots, other files inside page
 *   folders, files directly in apps/, file types outside the MIME map such as .md and .cjs,
 *   anything outside the repository) returns 404.
 * - A directory URL ending in "/" maps to its index.html; without the slash it redirects
 *   (301) to the slash form, as GitHub Pages does, so relative links resolve correctly.
 * - Rejects malformed encoding, null bytes, backslashes, and dot segments,
 *   checks containment after resolving, and repeats the check after resolving
 *   symbolic links, so a link cannot point outside the repository.
 * - GET and HEAD only; no directory listings; fixed MIME-type map.
 * - Sends no CSP header: the page's meta CSP is the policy visitors receive.
 *
 * Usage:   node tests/support/static-server.js
 * Port:    8000 by default; override with the PORT environment variable.
 * Open:    http://127.0.0.1:8000/professional-portfolio/
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOST = '127.0.0.1';
const DEFAULT_PORT = 8000;
const BASE_PATH = '/professional-portfolio/';
const REPO_ROOT = path.resolve(__dirname, '..', '..');

// Top-level entries that may be served.
// ASSET_DIRS: any file below them with a known type. PAGE_DIRS: only files named index.html below them.
const ALLOWED_FILES = new Set(['index.html']);
const ASSET_DIRS = new Set(['css', 'js', 'assets']);
const PAGE_DIRS = new Set(['projects', 'skills', 'experience', 'about']);
// APP_DIRS: standalone applications (architecture.md section 24). Any file with a known type inside
// an application's own folder (apps/<app>/...), because an app may have several pages (Pomodoro has
// index.html, archive.html and settings.html). Nothing directly inside apps/ is served.
const APP_DIRS = new Set(['apps']);
const PAGE_FILE = 'index.html';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

function parsePort(value) {
  if (value === undefined || value === '') {
    return DEFAULT_PORT;
  }
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT value: ${JSON.stringify(value)}`);
  }
  return port;
}

// Returns true when every segment of a relative POSIX path is allowed and none is a dot segment or dotfile.
function isAllowedRelativePath(relative) {
  if (relative === '' || relative === 'index.html') {
    return true;
  }
  const segments = relative.split('/');
  if (segments.some((segment) => segment === '' || segment.startsWith('.'))) {
    return false;
  }
  if (segments.length === 1) {
    return ALLOWED_FILES.has(segments[0]);
  }
  if (ASSET_DIRS.has(segments[0])) {
    return true;
  }
  if (APP_DIRS.has(segments[0])) {
    return segments.length >= 3;
  }
  return PAGE_DIRS.has(segments[0]) && segments[segments.length - 1] === PAGE_FILE;
}

function isInside(parent, child) {
  return child === parent || child.startsWith(parent + path.sep);
}

/*
 * Maps a raw request target to a file path inside the repository, or returns
 * an object with an HTTP status when the request must be refused.
 */
function resolveRequest(rawUrl, realRoot) {
  // Origin-form only; strip the query string and any fragment. The URL parser is not used,
  // so no normalization happens before these checks.
  if (typeof rawUrl !== 'string' || !rawUrl.startsWith('/')) {
    return { status: 400 };
  }
  const rawPath = rawUrl.split('?')[0].split('#')[0];

  if (rawPath === '/' || rawPath === BASE_PATH.slice(0, -1)) {
    return { redirect: BASE_PATH };
  }

  let decoded;
  try {
    decoded = decodeURIComponent(rawPath); // Decoded exactly once.
  } catch {
    return { status: 400 };
  }

  if (decoded.includes('\0') || decoded.includes('\\')) {
    return { status: 400 };
  }
  if (!decoded.startsWith(BASE_PATH)) {
    return { status: 404 };
  }

  const relativeRaw = decoded.slice(BASE_PATH.length);
  // Reject any "." or ".." segment outright, before normalization could hide it.
  if (relativeRaw.split('/').some((segment) => segment === '.' || segment === '..')) {
    return { status: 400 };
  }

  const normalized = path.posix.normalize(relativeRaw === '' ? '.' : relativeRaw);
  if (normalized.startsWith('/') || normalized.startsWith('..')) {
    return { status: 400 };
  }

  let relative = normalized === '.' ? '' : normalized;
  // A directory URL ("/" at the end) maps only to that directory's index.html.
  if (relative === '' || relative.endsWith('/')) {
    relative += PAGE_FILE;
  } else if (!path.posix.extname(relative) && isAllowedRelativePath(`${relative}/${PAGE_FILE}`)) {
    // A page folder named without its trailing slash: redirect, as GitHub Pages does.
    return { redirect: `${BASE_PATH}${relative}/`, permanent: true };
  }
  if (!isAllowedRelativePath(relative)) {
    return { status: 404 };
  }

  const candidate = path.resolve(realRoot, ...relative.split('/'));
  if (!isInside(realRoot, candidate)) {
    return { status: 404 };
  }
  return { file: candidate };
}

// Resolves symbolic links and repeats the containment and allow-list checks on the real path.
async function checkRealFile(candidate, realRoot) {
  let realPath;
  try {
    realPath = await fs.promises.realpath(candidate);
  } catch {
    return null;
  }
  if (!isInside(realRoot, realPath)) {
    return null;
  }
  const relative = path.relative(realRoot, realPath).split(path.sep).join('/');
  if (!isAllowedRelativePath(relative)) {
    return null;
  }
  let stats;
  try {
    stats = await fs.promises.stat(realPath);
  } catch {
    return null;
  }
  if (!stats.isFile()) {
    return null; // No directory listings.
  }
  return { realPath, size: stats.size };
}

function sendStatus(res, status, extraHeaders = {}) {
  const body = `${status} ${http.STATUS_CODES[status] || ''}\n`;
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(res.req.method === 'HEAD' ? undefined : body);
}

function createServer() {
  const realRoot = fs.realpathSync(REPO_ROOT);

  return http.createServer(async (req, res) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendStatus(res, 405, { Allow: 'GET, HEAD' });
        return;
      }

      const result = resolveRequest(req.url, realRoot);
      if (result.redirect) {
        res.writeHead(result.permanent ? 301 : 302, { Location: result.redirect, 'Content-Length': 0, 'Cache-Control': 'no-store' });
        res.end();
        return;
      }
      if (result.status) {
        sendStatus(res, result.status);
        return;
      }

      const type = MIME_TYPES[path.extname(result.file).toLowerCase()];
      if (!type) {
        sendStatus(res, 404); // Unknown file types are refused.
        return;
      }

      const real = await checkRealFile(result.file, realRoot);
      if (!real) {
        sendStatus(res, 404);
        return;
      }

      res.writeHead(200, {
        'Content-Type': type,
        'Content-Length': real.size,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(real.realPath);
      stream.on('error', () => res.destroy());
      stream.pipe(res);
    } catch (error) {
      console.error('static-server: unexpected error:', error.message);
      if (!res.headersSent) {
        sendStatus(res, 500);
      } else {
        res.destroy();
      }
    }
  });
}

function start() {
  const port = parsePort(process.env.PORT);
  const server = createServer();
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`static-server: port ${port} is already in use. Set PORT to another value.`);
    } else {
      console.error('static-server:', error.message);
    }
    process.exitCode = 1;
  });
  server.listen(port, HOST, () => {
    console.log(`Serving the portfolio at http://${HOST}:${port}${BASE_PATH} (loopback only). Press Ctrl+C to stop.`);
  });
}

if (require.main === module) {
  start();
}

module.exports = { createServer, resolveRequest, isAllowedRelativePath, HOST, BASE_PATH };
