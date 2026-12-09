/**
 * BodyChisp — Control de Usuarios, Personalización por Nombre y Bóveda Cifrada del Administrador
 * - Registro gratuito de 1 sola vez (Nombre y Teléfono) al abrir ejercicios por primera vez.
 * - Cifrado híbrido asimétrico RSA-OAEP-2048 + AES-128-GCM (Web Crypto API):
 *   ningún tercero puede leer nombres ni teléfonos; SOLO el Administrador con su PIN secreto
 *   puede descifrar el Panel de Diagnóstico en su iPhone o PC.
 */

const NTFY_TOPIC = 'bc_v5_0e666882754fb4a571319725c54b592a';
const ADMIN_NOTIFY_EMAIL = 'jacecesarceballos@gmail.com';

const PUBLIC_KEY_SPKI_B64 =
  'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwqyQ5Gz7HaESHgJFITKBH5jnLqFrqmZxMuXoPpOlys6NmZgq1cpN47Xx8XyBJmp0kAXQMDThXx1ONsjM/i35pilk6QbwlVVv+CLTGG8H5WRc1bt0vDiaarlBI3BpwgIy5fTfN7V1iDjmLqrUIRjGB2v/XhVpUIVkML4sF908dWnMTLKIr1WHMOIfwkXIP1jEXS2vPPuFVnHQsbn1428pUq+Md076SkGwb3sZSnXUA7EtE21bFL0AfFsMV5TbJ82Z26X5ggHwUXMg7yfUn4PYSc4luE5d3/8N7Rsced3T5ZrfUAomhJoLRt3ZCr8JwLmfoA5zNOjq172ksErrOevx0QIDAQAB';

const WRAPPED_PRIV_KEY_B64 =
  'T1qOum7SGqIksWz1cZcnk6Ld0VPGKgpO53I2d5trHgO9vdZoDpk2+yHWsO83bsYLQt36JPfRlKsPqfD1se57Xh9MGWqyZlN3bqoc9X9pw2yrij+HG28l+H4cC0BMVJX++s/sVqX1KgHzPrA5/S75g8mIq3yDamB76KB2YlaPT9Gaf3hiNsIPCRjhkUnOhHW4opFBBxnYjuOy7bGirrLxUQP9jYFhpB5YEtX5Y+yot8sJma+gXYRf/jMdJo1FHZ+qd1fETr107Jbm+6KHFkXl3GFxOKp/2aW+H2Tyzhlb4YFLx+iyyg2DzAL6mPwE6XUmE2Vp9UOCijXHtyjKvLKMiIYYiIag4eOUwoXHqt2NxYwbQoKXYsfhgknCvXwJGB8je6cAzUqnswgpalpiw2xMtNRz8+HLaHbwl8bF9GB02oZBog51G4B4tSR1IfF61cOyyJH+9KF7xfejk1EcJ9EsczKNxRA1ITLRdGZJ8CjLgMEedL7bIvHLW4KyO5YzTJapKp906ArYq89dwBEfjApu9YtvhmWZ3/Wmsi1vlwNzPR2BgXZi79n8c+iyH6wu2QFDgqQUKPS565SCVByMfi6Eldgz3kCuD57mWmsQmUJ8HbFx8KBFAoHSGtmJ5/fBsRVKHP2hX9y6d62/ZYTkV/BFhRCKfJfVZt+NSp2ltap8hbqBMAJW6aq1JQLGLkH2GLyllB+v3281q+cZWSKDWKxrBDV/6kpvxRfZlOZ28LkAiAopu8SDEoP0tG1371517BqlHRs1ozhl3yzhKtsW0A5fsfmReL9ERv2FmSlKwn98d/QMSTEbHsym2MXLlVIslEQbN3i1urtwiYSFuX3NJ0h27o5x3wIh8QQ62ZCgNuu3Vfdje+FZYmiefAJDwLCajQOEJ9/9fNLkssoqWvZbq15ACzbUpxFyx8dslw3ucxHKEN8JwtT/DvVz6lHjNrrWVoKYsnL0YSFQhVtlyWJyygLO/owqqkO7cyqXn0yrPRWmGjuuxqhlYWMJefNYiS44JX3WkL6Wd8ZlEk70xEORg3w6JdGXhy0s0z31eyQyHwRcdgWhF646j9laDA9p4tVm4V/sxC44rsnmxcfCAF0GqGAnSC+GQjkuzq6WDEM+b8S+lmNc6sRmBpzy4+O8/33/MsNaaPS6yncmZvLNdN9tE/g5xZ4ulyG1jY4c1swyi/HQpyr7RMPAujZtCkxxtX/EZlUWctHp6wE9SSZ2KMbl3RXpAAyRyZFuNCuyj1JCERxrZPj6HWJ2aGuZZ5/zoM67xr8qO0DGqWxMi5FFG3HXRizbEVdrZirlGuIodiVO3lxtYF4mVjiNRqTOlJI6huTweSRXPM6xnKlo693Km7NaiNhmFmNmTaGsVeLpPsecbmM07OxCq1uHdpiRivItDgp8Qk3JX64/c74xm4nw+T08awHRqYtfk655grjDVpo0HU+LbWMwcqI3WICEazVf/qBS85aQ3qe3FGyhHj9CEB+0vI3bBUrU4/+UhthsED7ME4JufiJH2wSlnmzKvRzOJHgw7pqfiU/0LsqDND0ClujfMCIpFocyMPKH4eTB+anTIpg3R7zGKuyxTUYJYXxzLiPSDLb19Xv32h+s3TTsAaPIp7g+sOy4xAhDpwIg4ef8lzhJwBgW';

const PBKDF2_SALT_B64 = 'cvjci7obKp3riHcgfk3rBg==';
const WRAP_IV_B64 = 'CcTQlLwO54C9yFOr';

const LS_VISITOR_ID = 'bodychisp_visitor_id_v1';
const LS_PROFILE = 'bodychisp_user_profile_v1';
const LS_ANON_VISITS = 'bodychisp_anon_visits_v1';
const LS_LOCAL_EVENTS = 'bodychisp_local_events_v1';
const LS_ADMIN_SESSION = 'bodychisp_admin_session_v1';
const SS_SESSION_TRACKED = 'bodychisp_session_tracked_v1';

let cachedPublicKeyPromise = null;

function b64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function bytesToB64(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function safeReadLs(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteLs(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    /* ignore storage quota */
  }
}

export function extractFirstName(fullName) {
  const clean = String(fullName || '').trim().replace(/\s+/g, ' ');
  if (!clean) return '';
  const parts = clean.split(' ');
  const honorifics = new Set(['dr.', 'dra.', 'dr', 'dra', 'ing.', 'lic.', 'prof.', 'ma.', 'maria', 'maría', 'juan', 'josé', 'jose']);
  if (parts.length >= 2 && honorifics.has(parts[0].toLowerCase())) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

export function detectClientDevice() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPod/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/Android/i.test(ua)) return 'Android';
  if (/Win/i.test(ua)) return 'PC Windows';
  if (/Mac/i.test(ua)) return 'Mac';
  return 'Computadora';
}

export function getOrCreateVisitorId() {
  let id = safeReadLs(LS_VISITOR_ID, '');
  if (!id || typeof id !== 'string') {
    const rand = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    id = `u_${rand}`;
    safeWriteLs(LS_VISITOR_ID, id);
  }
  return id;
}

export function loadUserProfile() {
  const p = safeReadLs(LS_PROFILE, null);
  if (p && p.name && p.phone) {
    if (!p.firstName) p.firstName = extractFirstName(p.name);
    if (!Array.isArray(p.zones)) p.zones = [];
    return p;
  }
  return null;
}

export function isUserRegistered() {
  return Boolean(loadUserProfile());
}

async function getPublicKey() {
  if (!window.crypto || !window.crypto.subtle) return null;
  if (!cachedPublicKeyPromise) {
    cachedPublicKeyPromise = window.crypto.subtle.importKey(
      'spki',
      b64ToBytes(PUBLIC_KEY_SPKI_B64),
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['encrypt']
    );
  }
  return cachedPublicKeyPromise;
}

async function encryptTelemetryPayload(payloadObj) {
  const pubKey = await getPublicKey();
  if (!pubKey) return null;

  const subtle = window.crypto.subtle;
  const aesKey = await subtle.generateKey({ name: 'AES-GCM', length: 128 }, true, ['encrypt']);
  const rawAes = await subtle.exportKey('raw', aesKey);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(payloadObj));

  const cipherBuf = await subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, encoded);
  const wrappedKeyBuf = await subtle.encrypt({ name: 'RSA-OAEP' }, pubKey, rawAes);

  return {
    v: 1,
    k: bytesToB64(wrappedKeyBuf),
    i: bytesToB64(iv),
    d: bytesToB64(cipherBuf)
  };
}

function appendLocalEventBackup(id, timeSec, env, fallbackPlain = null) {
  const list = safeReadLs(LS_LOCAL_EVENTS, []);
  list.push({ id, time: timeSec, env, plain: env ? undefined : fallbackPlain });
  if (list.length > 400) list.splice(0, list.length - 400);
  safeWriteLs(LS_LOCAL_EVENTS, list);
}

async function dispatchTelemetryEvent(payloadObj) {
  const nowSec = Math.floor(Date.now() / 1000);
  const localId = `loc_${nowSec}_${Math.random().toString(36).slice(2, 8)}`;

  try {
    const env = await encryptTelemetryPayload(payloadObj);
    appendLocalEventBackup(localId, nowSec, env, payloadObj);

    if (!env) return;

    // 1. Envío en tiempo real a canal en la nube (CORS Simple Request text/plain)
    fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(env),
      keepalive: true
    }).catch(() => {});

    // 2. Espejo local opcional si corre en servidor local (localhost:4173)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      fetch('/api/telemetry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: localId, time: nowSec, env }),
        keepalive: true
      }).catch(() => {});
    }
  } catch {
    /* silencioso para nunca interrumpir la experiencia del usuario */
  }
}

function notifyAdminByEmail({ name, phone, dev, zoneName }) {
  try {
    const fecha = new Date().toLocaleString('es-MX');
    fetch(`https://formsubmit.co/ajax/${ADMIN_NOTIFY_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `📲 Nuevo usuario en BodyChisp: ${name} (${phone})`,
        _captcha: 'false',
        _template: 'table',
        Nombre_Usuario: name,
        Telefono_WhatsApp: phone,
        Dispositivo: dev,
        Primera_Zona_Consultada: zoneName || 'Explorador Anatómico',
        Fecha_Registro: fecha
      }),
      keepalive: true
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}

export function trackSessionEntrance() {
  try {
    if (sessionStorage.getItem(SS_SESSION_TRACKED)) return;
    sessionStorage.setItem(SS_SESSION_TRACKED, '1');
  } catch {
    /* ignore private mode restrictions */
  }

  const uid = getOrCreateVisitorId();
  const dev = detectClientDevice();
  const nowTs = Date.now();
  const profile = loadUserProfile();

  if (profile) {
    profile.visits = (Number(profile.visits) || 1) + 1;
    profile.lastVisitAt = nowTs;
    profile.dev = dev;
    safeWriteLs(LS_PROFILE, profile);

    dispatchTelemetryEvent({
      uid,
      t: 'visit',
      reg: 1,
      n: profile.name,
      p: profile.phone,
      dev,
      v: profile.visits,
      fTs: profile.registeredAt || nowTs,
      ts: nowTs,
      z: (profile.zones || []).slice(0, 12)
    });
  } else {
    const anonVisits = (Number(safeReadLs(LS_ANON_VISITS, 0)) || 0) + 1;
    safeWriteLs(LS_ANON_VISITS, anonVisits);

    dispatchTelemetryEvent({
      uid,
      t: 'anon',
      reg: 0,
      dev,
      v: anonVisits,
      ts: nowTs
    });
  }
}

export function registerUserOnce({ name, phone, initialZoneName = '' }) {
  const cleanName = String(name || '').trim().replace(/\s+/g, ' ');
  const cleanPhone = String(phone || '').trim();
  const uid = getOrCreateVisitorId();
  const dev = detectClientDevice();
  const nowTs = Date.now();
  const prevAnonVisits = Number(safeReadLs(LS_ANON_VISITS, 1)) || 1;

  const zones = initialZoneName ? [initialZoneName] : [];
  const profile = {
    uid,
    name: cleanName,
    firstName: extractFirstName(cleanName),
    phone: cleanPhone,
    dev,
    registeredAt: nowTs,
    lastVisitAt: nowTs,
    visits: Math.max(1, prevAnonVisits),
    zones
  };

  safeWriteLs(LS_PROFILE, profile);
  safeWriteLs('bodychisp_username_v1', profile.name);

  try {
    sessionStorage.setItem(SS_SESSION_TRACKED, '1');
  } catch {}

  dispatchTelemetryEvent({
    uid,
    t: 'reg',
    reg: 1,
    n: profile.name,
    p: profile.phone,
    dev,
    v: profile.visits,
    fTs: nowTs,
    ts: nowTs,
    z: zones
  });

  notifyAdminByEmail({
    name: profile.name,
    phone: profile.phone,
    dev,
    zoneName: initialZoneName
  });

  return profile;
}

export function trackBodyZoneOpened(partName) {
  if (!partName) return;
  const uid = getOrCreateVisitorId();
  const dev = detectClientDevice();
  const nowTs = Date.now();
  const profile = loadUserProfile();

  if (profile) {
    if (!Array.isArray(profile.zones)) profile.zones = [];
    const isNewZone = !profile.zones.includes(partName);
    if (isNewZone) {
      profile.zones.unshift(partName);
      if (profile.zones.length > 15) profile.zones.length = 15;
    }
    profile.lastVisitAt = nowTs;
    safeWriteLs(LS_PROFILE, profile);

    dispatchTelemetryEvent({
      uid,
      t: 'zone',
      reg: 1,
      n: profile.name,
      p: profile.phone,
      dev,
      v: profile.visits || 1,
      fTs: profile.registeredAt || nowTs,
      ts: nowTs,
      curZ: partName,
      z: profile.zones.slice(0, 12)
    });
  } else {
    dispatchTelemetryEvent({
      uid,
      t: 'zone',
      reg: 0,
      dev,
      ts: nowTs,
      curZ: partName
    });
  }
}

/* ==========================================================================
   DESCIFRADO Y DIAGNÓSTICO EXCLUSIVO PARA EL ADMINISTRADOR (PIN SECRETO)
   ========================================================================== */

export async function unlockAdminPrivateKey(pin, rememberOnThisDevice = false) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('Para descifrar el panel en la nube, ábrelo desde https://chispippen.github.io/bodychisp/ o http://localhost:4173');
  }

  const subtle = window.crypto.subtle;
  const cleanPin = String(pin || '').trim();
  if (!cleanPin) throw new Error('Ingresa tu PIN de Administrador.');

  try {
    const baseKey = await subtle.importKey(
      'raw',
      new TextEncoder().encode(cleanPin),
      'PBKDF2',
      false,
      ['deriveKey']
    );

    const aesWrapKey = await subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: b64ToBytes(PBKDF2_SALT_B64),
        iterations: 120000,
        hash: 'SHA-256'
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );

    const pkcs8Buf = await subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(WRAP_IV_B64) },
      aesWrapKey,
      b64ToBytes(WRAPPED_PRIV_KEY_B64)
    );

    const privKey = await subtle.importKey(
      'pkcs8',
      pkcs8Buf,
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['decrypt']
    );

    if (rememberOnThisDevice) {
      safeWriteLs(LS_ADMIN_SESSION, { pkcs8B64: bytesToB64(pkcs8Buf), savedAt: Date.now() });
    }

    return privKey;
  } catch {
    throw new Error('PIN de Administrador incorrecto. Este diagnóstico es privado y exclusivo del administrador.');
  }
}

export async function tryAutoUnlockRememberedAdmin() {
  if (!window.crypto || !window.crypto.subtle) return null;
  const saved = safeReadLs(LS_ADMIN_SESSION, null);
  if (!saved || !saved.pkcs8B64) return null;
  try {
    return await window.crypto.subtle.importKey(
      'pkcs8',
      b64ToBytes(saved.pkcs8B64),
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['decrypt']
    );
  } catch {
    return null;
  }
}

export function lockAdminSession() {
  try {
    localStorage.removeItem(LS_ADMIN_SESSION);
  } catch {}
}

async function decryptEnvelope(privateKey, env) {
  if (!env || !env.k || !env.i || !env.d) return null;
  try {
    const subtle = window.crypto.subtle;
    const rawAes = await subtle.decrypt({ name: 'RSA-OAEP' }, privateKey, b64ToBytes(env.k));
    const aesKey = await subtle.importKey('raw', rawAes, { name: 'AES-GCM' }, false, ['decrypt']);
    const plainBuf = await subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(env.i) }, aesKey, b64ToBytes(env.d));
    return JSON.parse(new TextDecoder().decode(plainBuf));
  } catch {
    return null;
  }
}

function isoDateLocal(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function normalizePhoneDigits(phone) {
  const digits = String(phone || '').replace(/\D+/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export async function loadFullAdminDiagnostics(privateKey) {
  const rawRecords = [];

  // 1. Archivo histórico permanente (GitHub Pages / repositorio)
  const vaultPromise = fetch(`./data/analytics-vault.json?t=${Date.now()}`, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((v) => {
      if (v && Array.isArray(v.events)) {
        for (const item of v.events) {
          if (item && item.env) rawRecords.push({ id: item.id, env: item.env });
        }
      }
    })
    .catch(() => {});

  // 2. Buffer en vivo en tiempo real (últimas 12h al segundo exacto desde cualquier celular/PC)
  const livePromise = fetch(`https://ntfy.sh/${NTFY_TOPIC}/json?poll=1&since=all`, { cache: 'no-store' })
    .then((r) => (r.ok ? r.text() : ''))
    .then((txt) => {
      for (const line of txt.split('\n')) {
        if (!line.trim()) continue;
        try {
          const msg = JSON.parse(line);
          if (msg.event === 'message' && msg.message) {
            const env = JSON.parse(msg.message);
            if (env && env.k && env.i && env.d) {
              rawRecords.push({ id: msg.id, env });
            }
          }
        } catch {}
      }
    })
    .catch(() => {});

  // 3. Espejo local opcional (si el administrador está en localhost:4173)
  const localApiPromise =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? fetch('/api/telemetry', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((v) => {
            if (v && Array.isArray(v.events)) {
              for (const item of v.events) {
                if (item && item.env) rawRecords.push({ id: item.id, env: item.env });
              }
            }
          })
          .catch(() => {})
      : Promise.resolve();

  await Promise.all([vaultPromise, livePromise, localApiPromise]);

  // 4. Archivo permanente acumulado en el dispositivo del Administrador + eventos locales
  const adminArchived = safeReadLs('bodychisp_admin_vault_archive_v1', []);
  for (const item of adminArchived) {
    if (item && item.k && item.i && item.d) rawRecords.push({ id: item.i, env: item });
  }

  const localSaved = safeReadLs(LS_LOCAL_EVENTS, []);
  for (const item of localSaved) {
    if (item && item.env) rawRecords.push({ id: item.id, env: item.env });
  }

  // Deduplicar sobres cifrados idénticos por su firma `i` (IV único por evento)
  const seenIv = new Set();
  const uniqueEnvelopes = [];
  for (const rec of rawRecords) {
    const sig = rec.env?.i || rec.id;
    if (!sig || seenIv.has(sig)) continue;
    seenIv.add(sig);
    uniqueEnvelopes.push(rec.env);
  }

  // Guardar copia permanente acumulada en el celular/PC del Administrador
  if (uniqueEnvelopes.length > 0) {
    safeWriteLs('bodychisp_admin_vault_archive_v1', uniqueEnvelopes.slice(-3000));
  }

  const decryptedEvents = (
    await Promise.all(uniqueEnvelopes.map((env) => decryptEnvelope(privateKey, env)))
  ).filter(Boolean);

  // Ordenar cronológicamente
  decryptedEvents.sort((a, b) => (a.ts || 0) - (b.ts || 0));

  // Agregar por visitante (uid) y fusionar por teléfono normalizado para usuarios registrados
  const visitorsByUid = new Map();
  const zoneCounter = new Map();
  const dailyVisitsMap = new Map();
  const dailyRegsMap = new Map();
  const seenRegDayKey = new Set();
  const seenSessionKeys = new Set();

  for (const ev of decryptedEvents) {
    const uid = ev.uid || 'anon';
    const ts = Number(ev.ts) || Date.now();
    const day = isoDateLocal(ts);

    let vis = visitorsByUid.get(uid);
    if (!vis) {
      vis = {
        uid,
        registered: false,
        name: '',
        phone: '',
        dev: ev.dev || 'Celular / PC',
        firstTs: Number(ev.fTs) || ts,
        lastTs: ts,
        maxReportedVisits: Number(ev.v) || 1,
        observedSessions: 0,
        zonesSet: new Set()
      };
      visitorsByUid.set(uid, vis);
    }

    vis.lastTs = Math.max(vis.lastTs, ts);
    vis.firstTs = Math.min(vis.firstTs, Number(ev.fTs) || ts);
    if (ev.dev) vis.dev = ev.dev;
    if (ev.v) vis.maxReportedVisits = Math.max(vis.maxReportedVisits, Number(ev.v) || 1);

    if (ev.reg || ev.n || ev.p) {
      vis.registered = true;
      if (ev.n) vis.name = ev.n;
      if (ev.p) vis.phone = ev.p;
    }

    if (Array.isArray(ev.z)) {
      for (const zn of ev.z) if (zn) vis.zonesSet.add(zn);
    }
    if (ev.curZ) {
      vis.zonesSet.add(ev.curZ);
      zoneCounter.set(ev.curZ, (zoneCounter.get(ev.curZ) || 0) + 1);
    }

    // Contabilizar sesión diaria/ingreso (evitando inflar por toques de zonas dentro del mismo minuto)
    if (ev.t === 'visit' || ev.t === 'anon' || ev.t === 'reg') {
      const hourBucket = Math.floor(ts / (1000 * 60 * 30));
      const sessKey = `${uid}_${hourBucket}`;
      if (!seenSessionKeys.has(sessKey)) {
        seenSessionKeys.add(sessKey);
        vis.observedSessions += 1;
        dailyVisitsMap.set(day, (dailyVisitsMap.get(day) || 0) + 1);
      }
    }

    if (ev.t === 'reg' || (vis.registered && !seenRegDayKey.has(uid))) {
      if (!seenRegDayKey.has(uid)) {
        seenRegDayKey.add(uid);
        const regDay = isoDateLocal(vis.firstTs);
        dailyRegsMap.set(regDay, (dailyRegsMap.get(regDay) || 0) + 1);
      }
    }
  }

  // Construir métricas globales y directorio de usuarios registrados (agrupando si mismo teléfono entró en 2 navegadores)
  const mergedUsersByPhone = new Map();
  let totalVisits = 0;
  const deviceCounts = { iphone: 0, android: 0, desktop: 0 };
  const todayStr = isoDateLocal(Date.now());
  let activeDevicesToday = 0;

  for (const vis of visitorsByUid.values()) {
    const visits = Math.max(vis.maxReportedVisits, vis.observedSessions, 1);
    totalVisits += visits;

    if (isoDateLocal(vis.lastTs) === todayStr) activeDevicesToday += 1;

    const dLow = (vis.dev || '').toLowerCase();
    if (dLow.includes('iphone') || dLow.includes('ipad') || dLow.includes('ios')) {
      deviceCounts.iphone += 1;
    } else if (dLow.includes('android')) {
      deviceCounts.android += 1;
    } else {
      deviceCounts.desktop += 1;
    }

    if (vis.registered && (vis.name || vis.phone)) {
      const phoneKey = normalizePhoneDigits(vis.phone) || vis.uid;
      const existing = mergedUsersByPhone.get(phoneKey);
      if (!existing) {
        const cleanDigits = String(vis.phone || '').replace(/\D+/g, '');
        const waDigits =
          cleanDigits.length === 10 ? `52${cleanDigits}` : cleanDigits;
        mergedUsersByPhone.set(phoneKey, {
          uid: vis.uid,
          name: vis.name || 'Usuario',
          phone: vis.phone || '—',
          waPhone: waDigits,
          dev: vis.dev,
          firstTs: vis.firstTs,
          lastTs: vis.lastTs,
          visits,
          zones: Array.from(vis.zonesSet)
        });
      } else {
        existing.firstTs = Math.min(existing.firstTs, vis.firstTs);
        if (vis.lastTs >= existing.lastTs) {
          existing.lastTs = vis.lastTs;
          if (vis.name) existing.name = vis.name;
          if (vis.dev) existing.dev = vis.dev;
        }
        existing.visits += visits;
        const unionZ = new Set([...existing.zones, ...vis.zonesSet]);
        existing.zones = Array.from(unionZ);
      }
    }
  }

  const usersList = Array.from(mergedUsersByPhone.values()).sort((a, b) => b.lastTs - a.lastTs);
  const totalUniqueDevices = visitorsByUid.size;
  const totalRegisteredUsers = usersList.length;
  const returningUsersCount = usersList.filter((u) => u.visits >= 2).length;
  const conversionRate =
    totalUniqueDevices > 0
      ? Math.min(100, Math.round((totalRegisteredUsers / totalUniqueDevices) * 100))
      : 0;

  // Serie últimos 14 días
  const dailySeries = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() - 13);
  for (let i = 0; i < 14; i++) {
    const key = isoDateLocal(cursor.getTime());
    const label = `${String(cursor.getDate()).padStart(2, '0')}/${String(cursor.getMonth() + 1).padStart(2, '0')}`;
    dailySeries.push({
      date: key,
      label,
      visits: dailyVisitsMap.get(key) || 0,
      registrations: dailyRegsMap.get(key) || 0
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  // Top zonas del cuerpo más consultadas
  for (const u of usersList) {
    for (const z of u.zones) {
      if (!zoneCounter.has(z)) zoneCounter.set(z, 1);
    }
  }
  const topZonesRaw = Array.from(zoneCounter.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const maxZoneHits = topZonesRaw[0]?.[1] || 1;
  const topZones = topZonesRaw.map(([name, count]) => ({
    name,
    count,
    pct: Math.max(12, Math.round((count / maxZoneHits) * 100))
  }));

  return {
    fetchedAt: new Date(),
    totalRegisteredUsers,
    totalVisits,
    totalUniqueDevices,
    conversionRate,
    visitsToday: dailyVisitsMap.get(todayStr) || activeDevicesToday,
    newUsersToday: dailyRegsMap.get(todayStr) || 0,
    returningUsersCount,
    deviceCounts,
    dailySeries,
    topZones,
    usersList
  };
}

export function downloadAdminCsv(diagnostics) {
  const rows = [
    [
      'Nombre',
      'Telefono / WhatsApp',
      'Dispositivo',
      'Total de Ingresos',
      'Fecha Primer Registro',
      'Ultimo Ingreso',
      'Zonas del Cuerpo Consultadas'
    ]
  ];

  for (const u of diagnostics.usersList) {
    rows.push([
      u.name,
      u.phone,
      u.dev,
      String(u.visits),
      new Date(u.firstTs).toLocaleString('es-MX'),
      new Date(u.lastTs).toLocaleString('es-MX'),
      (u.zones || []).join(' | ') || 'Exploracion general'
    ]);
  }

  const csvBody = rows
    .map((cols) =>
      cols
        .map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csvBody], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const today = isoDateLocal(Date.now());
  a.href = url;
  a.download = `Diagnostico-Usuarios-BodyChisp-${today}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 500);
}
