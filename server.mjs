/**
 * BodyChisp — Servidor Local y Wi-Fi Móvil (0.0.0.0)
 * Soporta rutas principales y el link limpio de descarga /descargar
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.zip': 'application/zip'
};

function detectLanIp() {
  const nets = os.networkInterfaces();
  const candidates = [];
  for (const [name, list] of Object.entries(nets)) {
    if (!list) continue;
    for (const net of list) {
      if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.254.')) {
        const isWifiPreferred = /wi-?fi|wlan|ethernet/i.test(name) ? 0 : 1;
        candidates.push({ address: net.address, rank: isWifiPreferred });
      }
    }
  }
  candidates.sort((a, b) => a.rank - b.rank);
  return candidates[0]?.address || 'localhost';
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (reqUrl.pathname === '/api/info') {
    const lanIp = detectLanIp();
    const payload = JSON.stringify({
      app: 'BodyChisp',
      port: PORT,
      lanIp,
      localUrl: `http://localhost:${PORT}`,
      lanUrl: `http://${lanIp}:${PORT}`,
      downloadLocalUrl: `http://localhost:${PORT}/descargar`,
      downloadLanUrl: `http://${lanIp}:${PORT}/descargar`
    });
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(payload);
    return;
  }

  let pathname = decodeURIComponent(reqUrl.pathname);
  if (pathname === '/') pathname = '/index.html';
  if (pathname === '/descargar' || pathname === '/descargar/') pathname = '/descargar.html';

  const safePath = path.normalize(path.join(__dirname, pathname));
  if (!safePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 — Recurso no encontrado en BodyChisp');
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(safePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const lanIp = detectLanIp();
  console.log('==========================================================');
  console.log('  BODYCHISP · Codex Vitruviano Interactivo Iniciado');
  console.log(`  -> Abrir App en PC       : http://localhost:${PORT}`);
  console.log(`  -> Link Descarga en PC   : http://localhost:${PORT}/descargar`);
  console.log(`  -> Link Descarga Celular : http://${lanIp}:${PORT}/descargar`);
  console.log('==========================================================');
});
