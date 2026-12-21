// ═══════════════════════════════════════════════════════════════════════════════
// BioMercado · Comunidad & Vecinos — Servidor Independiente (Puerto 7780)
// Sirve la aplicación React + TailwindCSS compilada en comunidad/dist/
// y mantiene proxy /api/* hacia :7777 para el almacén compartido.
// ═══════════════════════════════════════════════════════════════════════════════
const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 7780);
const CORE_PORT = Number(process.env.AGRITWIN_CORE_PORT || 7777);
const DIST_DIR = path.resolve(__dirname, 'dist');
const AGRITWIN_ASSETS_DIR = path.resolve(__dirname, '..', 'agritwin', 'assets');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
};

function proxyToCore(req, res) {
  const opts = {
    hostname: '127.0.0.1',
    port: CORE_PORT,
    path: req.url,
    method: req.method,
    headers: Object.assign({}, req.headers, { host: `localhost:${CORE_PORT}` }),
  };
  const pReq = http.request(opts, (pRes) => {
    res.writeHead(pRes.statusCode || 502, pRes.headers);
    pRes.pipe(res);
  });
  pReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Servidor base :7777 no disponible', detail: err.message }));
  });
  req.pipe(pReq);
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsed = new URL(req.url, `http://localhost:${PORT}`);
  const urlPath = decodeURI(parsed.pathname);

  if (urlPath.startsWith('/api/') || urlPath.startsWith('/tiles/')) {
    proxyToCore(req, res);
    return;
  }

  // Acceso de solo lectura a imágenes existentes de agritwin/assets/
  if (urlPath.startsWith('/shared-assets/')) {
    const rel = path.normalize(urlPath.slice('/shared-assets/'.length)).replace(/^(\.\.[/\\])+/, '');
    const assetFile = path.join(AGRITWIN_ASSETS_DIR, rel);
    if (assetFile.startsWith(AGRITWIN_ASSETS_DIR) && fs.existsSync(assetFile) && fs.statSync(assetFile).isFile()) {
      const ext = path.extname(assetFile).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'public, max-age=3600' });
      fs.createReadStream(assetFile).pipe(res);
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Asset not found');
    return;
  }

  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('dist/index.html no encontrado. Ejecuta "npm run build" en comunidad/.');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🌱 BioMercado O’Higgins activo en http://localhost:${PORT}/`);
});
