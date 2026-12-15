// ═══════════════════════════════════════════════════════════════════════════════
// Rewild — Suelo & Biodiversidad Unificado (Puerto 7779)
// Unifica los 3 modales interactivos de Exploración (Horizontes A-B-C,
// Fototrampeo, Protocolos) + 3 Asesores CON la app de terreno PWA (GoWild).
// ═══════════════════════════════════════════════════════════════════════════════
const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 7779);
const CORE_PORT = Number(process.env.AGRITWIN_CORE_PORT || 7777);
const REWILD_DIR = __dirname;
const AGRITWIN_DIR = path.resolve(__dirname, '..', 'agritwin');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.geojson': 'application/geo+json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp'
};

function renderRewildShell() {
  let html = fs.readFileSync(path.join(REWILD_DIR, 'shell.html'), 'utf8');
  const boot = `<head>
    <script>
      window.AGRITWIN_PRODUCT = "rewild";
      window.AGRITWIN_LAUNCHER_URL = "http://localhost:${CORE_PORT}/";
      window.AGRITWIN_GEMELO_URL = "http://localhost:${CORE_PORT}/gemelo/";
      document.documentElement.setAttribute('data-product', 'rewild');
    </script>`;
  html = html.replace('<head>', boot);
  return html;
}

function proxyToCore(req, res) {
  const opts = {
    hostname: '127.0.0.1', port: CORE_PORT, path: req.url, method: req.method,
    headers: Object.assign({}, req.headers, { host: `localhost:${CORE_PORT}` })
  };
  const pReq = http.request(opts, pRes => { res.writeHead(pRes.statusCode || 502, pRes.headers); pRes.pipe(res); });
  pReq.on('error', err => {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Servidor base :7777 no disponible', detail: err.message }));
  });
  req.pipe(pReq);
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const parsed = new URL(req.url, `http://localhost:${PORT}`);
  const urlPath = decodeURI(parsed.pathname);

  if (urlPath.startsWith('/api/') || urlPath.startsWith('/tiles/')) {
    proxyToCore(req, res);
    return;
  }

  if (urlPath === '/' || urlPath === '/rewild' || urlPath === '/rewild/' || urlPath === '/index.html') {
    const html = renderRewildShell();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
    return;
  }

  const MEDIA_CACHE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf']);
  const cacheHeader = (ext) => MEDIA_CACHE_EXTS.has(ext) ? 'public, max-age=86400' : 'no-store';

  // 1) Prioridad a los archivos propios de la PWA de terreno en rewild/ (gowild-survey.html, rewilding-field-suite.html, app.js, etc.)
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  const localFile = path.join(REWILD_DIR, safePath);
  if (localFile.startsWith(REWILD_DIR) && fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
    const ext = path.extname(localFile).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cacheHeader(ext) });
    fs.createReadStream(localFile).pipe(res);
    return;
  }

  // 2) Fallback a recursos compartidos (assets, js/hub/*) de agritwin/
  const sharedFile = path.join(AGRITWIN_DIR, safePath);
  if (sharedFile.startsWith(AGRITWIN_DIR) && fs.existsSync(sharedFile) && fs.statSync(sharedFile).isFile()) {
    const ext = path.extname(sharedFile).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cacheHeader(ext) });
    fs.createReadStream(sharedFile).pipe(res);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found: ' + urlPath);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🧭  Rewild Unificado (3 Modales + App Terreno GoWild PWA) activo en http://localhost:${PORT}/`);
});
