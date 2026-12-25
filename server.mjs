/**
 * BodyChisp — Servidor Local y Wi-Fi Móvil (0.0.0.0)
 * Soporta rutas principales y el link limpio de descarga /descargar
 */

import http from 'node:http';
import https from 'node:https';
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
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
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

  if (reqUrl.pathname === '/api/telemetry') {
    const localVaultFile = path.join(__dirname, 'data', 'local-vault.json');
    if (req.method === 'GET') {
      let data = { events: [] };
      try {
        if (fs.existsSync(localVaultFile)) {
          data = JSON.parse(fs.readFileSync(localVaultFile, 'utf8'));
        }
      } catch {}
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify(data));
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        if (body.length < 32768) body += chunk;
      });
      req.on('end', () => {
        try {
          const item = JSON.parse(body);
          if (item && item.env) {
            fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
            const cur = fs.existsSync(localVaultFile)
              ? JSON.parse(fs.readFileSync(localVaultFile, 'utf8'))
              : { events: [] };
            cur.events.push({ id: item.id || String(Date.now()), time: item.time || 0, env: item.env });
            fs.writeFileSync(localVaultFile, JSON.stringify(cur, null, 2), 'utf8');
          }
        } catch {}
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end('{"ok":true}');
      });
      return;
    }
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
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    fs.createReadStream(safePath).pipe(res);
  });
});

function fetchNtfyIpv4(urlStr) {
  return new Promise((resolve, reject) => {
    const req = https.get(urlStr, { family: 4, timeout: 12000 }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        resolve(null);
        return;
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => resolve(data));
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}

async function syncCloudTelemetryToLocalDisk() {
  try {
    const topic = 'bc_v5_0e666882754fb4a571319725c54b592a';
    const raw = await fetchNtfyIpv4(`https://ntfy.sh/${topic}/json?poll=1&since=all`);
    if (raw === null) return;
    const localVaultFile = path.join(__dirname, 'data', 'local-vault.json');
    fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
    const cur = fs.existsSync(localVaultFile)
      ? JSON.parse(fs.readFileSync(localVaultFile, 'utf8'))
      : { events: [] };
    const seen = new Set(cur.events.map((e) => e.env?.i || e.id));
    let added = 0;
    for (const line of raw.split('\n')) {
      if (!line.trim()) continue;
      try {
        const msg = JSON.parse(line);
        if (msg.event === 'message' && msg.message) {
          const env = JSON.parse(msg.message);
          const sig = env?.i || msg.id;
          if (env?.k && env?.i && env?.d && !seen.has(sig)) {
            cur.events.push({ id: msg.id, time: msg.time || 0, env });
            seen.add(sig);
            added++;
          }
        }
      } catch {}
    }
    if (added > 0) {
      fs.writeFileSync(localVaultFile, JSON.stringify(cur, null, 2), 'utf8');
    }
  } catch {}
}

server.listen(PORT, '0.0.0.0', () => {
  const lanIp = detectLanIp();
  console.log('==========================================================');
  console.log('  BODYCHISP · Codex Vitruviano Interactivo Iniciado');
  console.log(`  -> Abrir App en PC       : http://localhost:${PORT}`);
  console.log(`  -> Link Descarga en PC   : http://localhost:${PORT}/descargar`);
  console.log(`  -> Link Descarga Celular : http://${lanIp}:${PORT}/descargar`);
  console.log('==========================================================');
  syncCloudTelemetryToLocalDisk();
  setInterval(syncCloudTelemetryToLocalDisk, 25 * 60 * 1000);
});
