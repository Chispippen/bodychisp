/**
 * BodyChisp — Generador Nativo Offline de Código QR (ISO/IEC 18004)
 * Versión 4-L (33x33, hasta 77 bytes en un solo bloque RS(100,80))
 * Cero dependencias externas, funciona 100% sin internet.
 */

export function renderQrSvg(text, size = 210) {
  const bytes = new TextEncoder().encode(String(text || '').slice(0, 76));
  const matrix = buildQrV4L(bytes);
  const n = matrix.length; // 33
  const quiet = 3;
  const total = n + quiet * 2;

  let paths = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c] === 1) {
        paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }

  return `
    <svg class="bc-qr-svg" width="${size}" height="${size}" viewBox="0 0 ${total} ${total}"
         xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Código QR para abrir BodyChisp en el teléfono">
      <rect width="${total}" height="${total}" rx="2.5" fill="#fbf3df"/>
      <path d="${paths}" fill="#23160c"/>
    </svg>
  `;
}

function buildQrV4L(payloadBytes) {
  const N = 33; // Version 4: 17 + 4*4 = 33
  const DATA_CODEWORDS = 80;
  const EC_CODEWORDS = 20;

  // 1. Construir flujo de bits: Modo Byte (0100) + Longitud (8 bits) + Datos + Terminador + Padding
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4); // Modo Byte
  pushBits(payloadBytes.length, 8);
  for (const b of payloadBytes) pushBits(b, 8);

  const maxBits = DATA_CODEWORDS * 8;
  const term = Math.min(4, maxBits - bits.length);
  pushBits(0, term);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    data.push(byte);
  }

  const pads = [0xec, 0x11];
  let padIdx = 0;
  while (data.length < DATA_CODEWORDS) {
    data.push(pads[padIdx % 2]);
    padIdx++;
  }

  // 2. Calcular 20 bytes Reed-Solomon ECC en GF(256) (polinomio 0x11d)
  const ec = computeReedSolomon(data, EC_CODEWORDS);
  const allCodewords = [...data, ...ec];

  // 3. Inicializar matriz 33x33 y mapa de módulos reservados
  const grid = Array.from({ length: N }, () => Array(N).fill(0));
  const reserved = Array.from({ length: N }, () => Array(N).fill(false));

  const setModule = (r, c, val) => {
    if (r >= 0 && r < N && c >= 0 && c < N) {
      grid[r][c] = val ? 1 : 0;
      reserved[r][c] = true;
    }
  };

  // Patrones de búsqueda (Finder 7x7 + separador blanco)
  const placeFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= N || c < 0 || c >= N) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setModule(r, c, inOuter && (onBorder || inInner));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, N - 7);
  placeFinder(N - 7, 0);

  // Patrón de alineación Version 4 en (26, 26)
  const placeAlignment = (cr, cc) => {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        setModule(cr + dr, cc + dc, dist !== 1);
      }
    }
  };
  placeAlignment(26, 26);

  // Líneas de sincronización (Timing patterns en fila 6 y col 6)
  for (let i = 8; i < N - 8; i++) {
    if (!reserved[6][i]) setModule(6, i, i % 2 === 0);
    if (!reserved[i][6]) setModule(i, 6, i % 2 === 0);
  }

  // Módulo oscuro fijo
  setModule(4 * 4 + 9, 8, 1);

  // Reservar áreas de información de formato
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][N - 1 - i] = true;
    reserved[N - 1 - i][8] = true;
  }

  // 4. Colocar bits de datos en zigzag de 2 columnas de derecha a izquierda
  const stream = [];
  for (const cw of allCodewords) {
    for (let b = 7; b >= 0; b--) stream.push((cw >>> b) & 1);
  }

  let bitPtr = 0;
  let upward = true;
  for (let rightCol = N - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5; // Saltar columna de timing
    for (let step = 0; step < N; step++) {
      const r = upward ? N - 1 - step : step;
      for (let dx = 0; dx <= 1; dx++) {
        const c = rightCol - dx;
        if (!reserved[r][c]) {
          const rawBit = bitPtr < stream.length ? stream[bitPtr++] : 0;
          // Aplicar Máscara 0: (r + c) % 2 === 0
          const masked = (r + c) % 2 === 0 ? rawBit ^ 1 : rawBit;
          grid[r][c] = masked;
        }
      }
    }
    upward = !upward;
  }

  // 5. Escribir los 15 bits de formato para Nivel L (01) + Máscara 0 (000)
  const formatBits = computeFormatBits(0b01, 0b000);
  const fBit = (idx) => (formatBits >>> idx) & 1; // idx 0 = LSB, idx 14 = MSB

  // Alrededor de esquina superior izquierda
  const tlCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];
  for (let i = 0; i < 15; i++) {
    const [r, c] = tlCoords[i];
    grid[r][c] = fBit(14 - i);
  }

  // Esquinas inferior izquierda y superior derecha
  for (let i = 0; i < 7; i++) {
    grid[N - 1 - i][8] = fBit(14 - i);
  }
  for (let i = 7; i < 15; i++) {
    grid[8][N - 15 + i] = fBit(14 - i);
  }

  return grid;
}

function computeFormatBits(ecLevel, mask) {
  const data = ((ecLevel & 0x3) << 3) | (mask & 0x7);
  let rem = data << 10;
  for (let bit = 14; bit >= 10; bit--) {
    if ((rem >>> bit) & 1) {
      rem ^= 0x537 << (bit - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function computeReedSolomon(data, ecLen) {
  const exp = new Uint8Array(512);
  const log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = x;
    log[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];

  const mul = (a, b) => (a === 0 || b === 0 ? 0 : exp[log[a] + log[b]]);

  // Polinomio generador prod_{i=0..ecLen-1} (x - alpha^i)
  let gen = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= mul(gen[j], exp[i]);
    }
    gen = next;
  }

  const msg = new Uint8Array(data.length + ecLen);
  msg.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j++) {
        msg[i + j] ^= mul(gen[j], coef);
      }
    }
  }
  return Array.from(msg.slice(data.length));
}
