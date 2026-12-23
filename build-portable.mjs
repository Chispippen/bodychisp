/**
 * BodyChisp — Compilador de Versión Portable en 1 Solo Archivo para PC y Teléfono
 * Genera `BodyChisp-Movil-Portable.html` con las láminas HD Da Vinci, la lámina de 20
 * ejercicios de espalda, las 54 zonas anatómicas, asistente de síntomas y WhatsApp.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function readText(rel) {
  return fs.readFileSync(path.join(__dirname, rel), 'utf8');
}

function toDataUri(rel, mime) {
  const b64 = fs.readFileSync(path.join(__dirname, rel)).toString('base64');
  return `data:${mime};base64,${b64}`;
}

function stripModuleSyntax(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*export\s+(async\s+function|const|function|let|var)\s+/gm, '$1 ');
}

const htmlRaw = readText('index.html');
const cssRaw = readText('styles/main.css');

const jsBundle = [
  stripModuleSyntax(readText('js/exercise-illustrations.js')),
  stripModuleSyntax(readText('js/qr.js')),
  stripModuleSyntax(readText('js/telemetry.js')),
  stripModuleSyntax(readText('js/data/anatomy-upper.js')),
  stripModuleSyntax(readText('js/data/anatomy-core.js')),
  stripModuleSyntax(readText('js/data/anatomy-lower.js')),
  stripModuleSyntax(readText('js/data/anatomy-deep.js')),
  stripModuleSyntax(readText('js/data/index.js')),
  stripModuleSyntax(readText('js/data/monetization.js')),
  stripModuleSyntax(readText('js/data/symptom-assistant.js')),
  stripModuleSyntax(readText('js/data/anatomy-circulation.js')),
  stripModuleSyntax(readText('js/app.js'))
].join('\n\n');

const coverUri = toDataUri('assets/vitruvian-cover.jpg', 'image/jpeg');
const frontalUri = toDataUri('assets/vitruvian-frontal.jpg', 'image/jpeg');
const posteriorUri = toDataUri('assets/vitruvian-posterior.jpg', 'image/jpeg');
const laminaUri = toDataUri('assets/lamina-ejercicios-espalda.jpg', 'image/jpeg');
const qrIphoneUri = toDataUri('assets/qr-iphone.png', 'image/png');
const icon180Uri = toDataUri('icons/apple-touch-icon.png', 'image/png');
const fav32Uri = toDataUri('icons/favicon-32.png', 'image/png');

let portable = htmlRaw
  .replace(/<link rel="manifest" href="manifest\.webmanifest(?:\?[^"]*)?" \/>/, '')
  .replace('href="icons/favicon-32.png"', `href="${fav32Uri}"`)
  .replace('href="icons/apple-touch-icon.png"', `href="${icon180Uri}"`)
  .replace(/<link rel="stylesheet" href="styles\/main\.css(?:\?[^"]*)?" \/>/, () => `<style>\n${cssRaw}\n</style>`)
  .replace('src="assets/vitruvian-cover.jpg"', () => `src="${coverUri}"`)
  .replace('src="assets/vitruvian-frontal.jpg"', () => `src="${frontalUri}"`)
  .replace('src="assets/vitruvian-posterior.jpg"', () => `src="${posteriorUri}"`)
  .replace('src="assets/lamina-ejercicios-espalda.jpg"', () => `src="${laminaUri}"`)
  .replace('src="assets/qr-iphone.png"', () => `src="${qrIphoneUri}"`)
  .replace('href="descargar.html" id="btn-cover-download"', 'href="#descargar" id="btn-cover-download" onclick="document.getElementById(\'btn-cover-phone\').click();return false;"')
  .replace(/<script type="module" src="js\/app\.js(?:\?[^"]*)?"><\/script>/, () => `<script>\n(function(){\n${jsBundle}\n})();\n</script>`);

const outPath = path.join(__dirname, 'BodyChisp-Movil-Portable.html');
fs.writeFileSync(outPath, portable, 'utf8');

const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`Portable v5 actualizado con éxito: ${outPath} (${sizeKb} KB)`);
