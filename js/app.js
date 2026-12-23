/**
 * BodyChisp — Motor Principal HD Multi-Nivel, PWA Móvil y Monetización
 * Inspirado en el Hombre de Vitruvio de Leonardo da Vinci.
 */

import {
  ALL_ANATOMY,
  ANATOMY_BY_ID,
  FRONTAL_PINS,
  POSTERIOR_PINS,
  VECTOR_LIGAMENT_BANDS,
  QUICK_REGIONS,
  MEDICAL_DISCLAIMER
} from './data/index.js';
import { COMMERCIAL_CONFIG, SPORT_FILTERS } from './data/monetization.js';
import { SYMPTOM_ZONES } from './data/symptom-assistant.js';
import { ANATOMY_CIRCULATION_FLOWS } from './data/anatomy-circulation.js';
import { renderExerciseSVG } from './exercise-illustrations.js';
import { renderQrSvg } from './qr.js';
import {
  extractFirstName,
  loadUserProfile,
  isUserRegistered,
  trackSessionEntrance,
  registerUserOnce,
  trackBodyZoneOpened,
  unlockAdminPrivateKey,
  tryAutoUnlockRememberedAdmin,
  lockAdminSession,
  loadFullAdminDiagnostics,
  downloadAdminCsv
} from './telemetry.js';

const MAX_ZOOM = 5.8;

const HISTORY_TYPES = [
  {
    id: 'ninguno',
    icon: '✨',
    label: 'Sin antecedentes (molestia reciente)',
    advice: ''
  },
  {
    id: 'lesion_antigua',
    icon: '⏳',
    label: 'Lesión de años anteriores / mal cuidada',
    advice:
      '⏳ Antecedente de lesión antigua: suele existir rigidez fibrosa o compensación muscular. Prioriza constancia diaria, movilidad controlada sin rebotes y fase excéntrica lenta (3–4 s) para remodelar el tejido.'
  },
  {
    id: 'operacion_previa',
    icon: '🏥',
    label: 'Operación o cirugía previa en esta zona',
    advice:
      '🏥 Antecedente quirúrgico / operación previa: respeta siempre los rangos autorizados por tu cirujano, evita palancas extremas o impactos bruscos sobre el injerto/material y avanza carga de forma estrictamente gradual.'
  },
  {
    id: 'recaida',
    icon: '🔁',
    label: 'Recaída frecuente o inestabilidad',
    advice:
      '🔁 Recaídas o inestabilidad: no te quedes solo en quitar el dolor; cuando baje a ≤2/10 pasa a la pestaña Fortalecer para blindar ligamentos y propiocepción y cortar el ciclo de recaídas.'
  }
];

/* ==========================================================================
   ESTADO GLOBAL DE BODYCHISP
   ========================================================================== */
const initialUserProfile = loadUserProfile();

const state = {
  screen: 'cover',
  view: 'frontal',
  filter: 'all',
  activeSportId: null,
  hoveredPartId: null,
  zoom: 1.0,
  panX: 0,
  panY: 0,
  selectedPartId: null,
  selectedMode: null, // null | 'pain_gate' | 'rehab' | 'strength'
  expandedExerciseIdx: 0,
  pausedPoses: {},
  // Semáforo del dolor (1-10) + Antecedentes de años anteriores / operación
  sessionPainByPart: {},
  historyByPart: loadJson('bodychisp_history_v1', {}),
  draftPainScore: 4,
  draftHistoryType: 'ninguno',
  draftHistoryNote: '',
  // Asistente "¿No sabes exactamente dónde te duele?" (máximo 3 opciones)
  symptomZoneId: SYMPTOM_ZONES[0].id,
  selectedSymptomOptionIds: [],
  // Perfil registrado (1 sola vez) y Nombre personalizado de cada usuario
  userProfile: initialUserProfile,
  userName: initialUserProfile?.name || loadJson('bodychisp_username_v1', ''),
  editingUserName: false,
  pendingRegistrationCallback: null,
  // Sesión privada del Administrador (solo desbloqueable con PIN secreto)
  adminPrivateKey: null,
  adminDiagnosticsCache: null,
  // Bitácora opcional de evolución del dolor
  painLogs: loadJson('bodychisp_pain_logs_v1', []),
  savedPlan: loadJson('bodychisp_plan_v1', []),
  completedSets: loadJson('bodychisp_sets_v1', {}),
  nightMode: loadJson('bodychisp_night_v1', false),
  commercialOverride: sanitizeCommercialOverride(loadJson('bodychisp_commercial_v1', {})),
  deferredInstallPrompt: null,
  lanUrl: window.location.href,
  activeTimer: null
};

function sanitizeCommercialOverride(ov) {
  if (!ov || typeof ov !== 'object') return {};
  if (ov.contactEmail === 'contacto@bodychisp.app' || !ov.contactEmail) {
    ov.contactEmail = 'jacecesarceballos@gmail.com';
  }
  if (!ov.whatsappNumber) {
    ov.whatsappNumber = '524771299840';
  }
  return ov;
}

function getPersonalName() {
  if (state.userProfile?.firstName) return state.userProfile.firstName;
  if (state.userName) return extractFirstName(state.userName);
  return '';
}

/* Referencias DOM */
const dom = {
  coverScreen: document.getElementById('cover-screen'),
  explorerScreen: document.getElementById('explorer-screen'),
  coverGreeting: document.getElementById('cover-codex-greeting'),
  coverSubtitle: document.getElementById('cover-subtitle-text'),
  coverFigureTrigger: document.getElementById('cover-figure-trigger'),
  btnEnterExplorer: document.getElementById('btn-enter-explorer'),
  btnCoverShare: document.getElementById('btn-cover-share'),
  btnCoverPhone: document.getElementById('btn-cover-phone'),
  btnCoverSponsor: document.getElementById('btn-cover-sponsor'),
  btnCoverBannerAd: document.getElementById('btn-cover-banner-ad'),
  btnCoverAdmin: document.getElementById('btn-cover-admin'),
  coverSportDetails: document.getElementById('cover-sport-details'),
  btnCoverWarmup: document.getElementById('btn-cover-warmup'),
  coverSportGrid: document.getElementById('cover-sport-grid'),
  btnBackCover: document.getElementById('btn-back-cover'),
  btnViewFrontal: document.getElementById('btn-view-frontal'),
  btnViewPosterior: document.getElementById('btn-view-posterior'),
  btnBottomSymptom: document.getElementById('btn-bottom-symptom'),
  btnOpenSearch: document.getElementById('btn-open-search'),
  btnOpenPlan: document.getElementById('btn-open-plan'),
  btnOpenSponsor: document.getElementById('btn-open-sponsor'),
  btnOpenPhone: document.getElementById('btn-open-phone'),
  btnOpenAdmin: document.getElementById('btn-open-admin'),
  btnToggleTheme: document.getElementById('btn-toggle-theme'),
  themeIcon: document.getElementById('theme-icon'),
  planCountBadge: document.getElementById('plan-count-badge'),
  focusBanner: document.getElementById('focus-banner'),
  focusBannerText: document.getElementById('focus-banner-text'),
  activeSportBanner: document.getElementById('active-sport-banner'),
  activeSportLabel: document.getElementById('active-sport-label'),
  btnSportWarmup: document.getElementById('btn-sport-warmup'),
  btnClearSport: document.getElementById('btn-clear-sport'),
  btnBackLamina: document.getElementById('btn-back-lamina'),
  preloadBackLamina: document.getElementById('preload-back-lamina'),
  btnOpenJournal: document.getElementById('btn-open-journal'),
  journalStreakPill: document.getElementById('journal-streak-pill'),
  viewport: document.getElementById('zoom-viewport'),
  stage: document.getElementById('zoom-stage'),
  imgFrontal: document.getElementById('img-frontal'),
  imgPosterior: document.getElementById('img-posterior'),
  circulationSvg: document.getElementById('anatomy-circulation-svg'),
  leadersSvg: document.getElementById('anatomy-leaders-svg'),
  pinsLayer: document.getElementById('anatomy-pins-layer'),
  quickRegionsRow: document.getElementById('quick-regions-row'),
  tissueFiltersRow: document.getElementById('tissue-filters-row'),
  zoomSlider: document.getElementById('zoom-slider'),
  zoomReadout: document.getElementById('zoom-readout'),
  btnZoomIn: document.getElementById('btn-zoom-in'),
  btnZoomOut: document.getElementById('btn-zoom-out'),
  btnZoomReset: document.getElementById('btn-zoom-reset'),
  anatomyModal: document.getElementById('anatomy-modal'),
  anatomyTissueBadge: document.getElementById('anatomy-tissue-badge'),
  anatomySheetTitle: document.getElementById('anatomy-sheet-title'),
  anatomySheetLatin: document.getElementById('anatomy-sheet-latin'),
  anatomySheetBody: document.getElementById('anatomy-sheet-body'),
  btnSavePlan: document.getElementById('btn-save-plan'),
  btnCloseAnatomy: document.getElementById('btn-close-anatomy'),
  utilityModal: document.getElementById('utility-modal'),
  utilitySheetTitle: document.getElementById('utility-sheet-title'),
  utilitySheetSub: document.getElementById('utility-sheet-sub'),
  utilitySheetBody: document.getElementById('utility-sheet-body'),
  btnCloseUtility: document.getElementById('btn-close-utility'),
  registrationModal: document.getElementById('registration-modal'),
  regModalTitle: document.getElementById('reg-modal-title'),
  regModalSub: document.getElementById('reg-modal-sub'),
  regModalBody: document.getElementById('reg-modal-body'),
  btnCloseRegistration: document.getElementById('btn-close-registration'),
  toast: document.getElementById('bc-toast')
};

let activePinNodes = [];
let vectorBandNodes = [];
let circulationNodes = [];
let spotlightTimeout = null;
let cameraAnimFrame = null;
let toastTimeout = null;

const BACK_PART_IDS = new Set([
  'cervical',
  'trapecio',
  'romboides',
  'espalda_dorsal_toracica',
  'dorsal_ancho',
  'cuadrado_lumbar',
  'zona_lumbar',
  'discos_lumbares_ciatica',
  'sacroiliaca'
]);

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
function ensureUpdatedCoverHeaderDom() {
  document
    .querySelectorAll(
      '#cover-screen .cover-bottom-share-stack, #cover-screen .cover-footer-wrap .cover-whatsapp-btn, #cover-screen .cover-footer-wrap .cover-easy-install-btn, #cover-screen .cover-footer-wrap .cover-share-link-btn'
    )
    .forEach((node) => node.remove());

  const topBar = document.querySelector('#cover-screen .cover-topbar');
  if (!topBar) return;
  let actions = topBar.querySelector('.cover-top-actions');
  if (!actions) {
    actions = document.createElement('div');
    actions.className = 'cover-top-actions';
    topBar.appendChild(actions);
  }

  if (!actions.querySelector('#btn-cover-share-link') || actions.querySelector('#btn-cover-download')) {
    actions.innerHTML = `
      <button type="button" id="btn-cover-share-link" class="bc-pill-btn top-pill-copy-link">
        <span>🔗</span>
        <span id="cover-share-link-label">Copiar link para compartir</span>
      </button>
      <button type="button" id="btn-cover-whatsapp-share" class="bc-pill-btn top-pill-whatsapp">
        <span>💬</span>
        <span>Compartir por medio de WhatsApp</span>
      </button>
      <button type="button" id="btn-cover-easy-add-phone" class="bc-pill-btn top-pill-easy-install">
        <span>📲</span>
        <span>Compartir / Agregar App al celular fácilmente</span>
      </button>
    `;
  }
}

function init() {
  ensureUpdatedCoverHeaderDom();
  saveJson('bodychisp_commercial_v1', state.commercialOverride);
  applyTheme(state.nightMode);
  syncUserNameUI();
  updatePlanBadge();
  updateJournalStreakBadge();
  renderCoverSports();
  syncCoverBannerText();
  renderQuickRegions();
  renderAnatomicalPins();
  bindEvents();
  detectNetworkInfo();
  registerServiceWorker();
  trackSessionEntrance();

  const params = new URLSearchParams(window.location.search);
  const isStandalone =
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches;
  if (params.get('install') === '1' && !isStandalone) {
    setTimeout(() => openPhoneModal({ autoFromLink: true }), 260);
  }
}

function syncUserNameUI() {
  const pName = getPersonalName();
  if (dom.coverGreeting) {
    dom.coverGreeting.textContent = pName
      ? `¡Hola de nuevo, ${pName}! · Codex BodyChisp`
      : 'Codex Vitruvianus · BodyChisp';
  }
  if (dom.coverSubtitle) {
    dom.coverSubtitle.textContent = pName
      ? `${pName}, explora tu cuerpo para rehabilitar o fortalecer`
      : 'El Cuerpo de Vitruvio · Rehabilitar y Fortalecer';
  }
  if (dom.btnEnterExplorer) {
    dom.btnEnterExplorer.textContent = pName
      ? `Explorar mi Cuerpo, ${pName}`
      : 'Explorar Cuerpo Libremente';
  }
  const brandMini = dom.btnBackCover?.querySelector('.bc-brand-mini');
  if (brandMini) {
    brandMini.textContent = pName ? `BodyChisp · ${pName}` : 'BodyChisp';
  }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota */
  }
}

function todayIsoDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getEffectiveCommercial() {
  const ov = state.commercialOverride || {};
  const email =
    ov.contactEmail && ov.contactEmail !== 'contacto@bodychisp.app'
      ? ov.contactEmail
      : COMMERCIAL_CONFIG.contactEmail;
  return {
    ...COMMERCIAL_CONFIG,
    whatsappNumber: ov.whatsappNumber !== undefined ? ov.whatsappNumber : COMMERCIAL_CONFIG.whatsappNumber,
    contactEmail: email,
    placements: {
      rehabProduct: {
        ...COMMERCIAL_CONFIG.placements.rehabProduct,
        ...(ov.rehabProduct || {})
      },
      strengthProduct: {
        ...COMMERCIAL_CONFIG.placements.strengthProduct,
        ...(ov.strengthProduct || {})
      },
      coverBanner: {
        ...COMMERCIAL_CONFIG.placements.coverBanner,
        ...(ov.coverBanner || {})
      }
    }
  };
}

function syncCoverBannerText() {
  const cfg = getEffectiveCommercial();
  if (dom.btnCoverBannerAd && cfg.placements.coverBanner?.text) {
    dom.btnCoverBannerAd.textContent = cfg.placements.coverBanner.text;
  }
}

/* ==========================================================================
   FILTROS OPCIONALES: DEPORTES, GOLF, VIDA COTIDIANA Y DOLORES DE ESPALDA
   ========================================================================== */
function renderCoverSports() {
  if (!dom.coverSportGrid) return;
  dom.coverSportGrid.innerHTML = SPORT_FILTERS.map(
    (s) => `
      <button type="button" class="sport-preset-btn" data-sport-id="${s.id}">
        <span>${s.icon}</span>
        <span>${s.label}</span>
      </button>
    `
  ).join('');

  dom.coverSportGrid.querySelectorAll('[data-sport-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sport = SPORT_FILTERS.find((s) => s.id === btn.dataset.sportId);
      if (!sport) return;
      state.activeSportId = sport.id;
      if (dom.coverSportDetails) dom.coverSportDetails.open = false;
      enterExplorer(sport.defaultView);
      syncSportBanner();
      renderAnatomicalPins();
      if (sport.id === 'dolores_espalda') {
        animateCameraTo(2.45, 50, 42);
      }
      applyTransformAndBlur();
      showToast(`${sport.icon} Zonas de ${sport.label} iluminadas en dorado`);
    });
  });
}

function clearSportFilter() {
  state.activeSportId = null;
  syncSportBanner();
  renderAnatomicalPins();
  applyTransformAndBlur();
}

function syncSportBanner() {
  const sport = SPORT_FILTERS.find((s) => s.id === state.activeSportId);
  if (!sport) {
    dom.activeSportBanner.classList.add('is-hidden');
    return;
  }
  dom.activeSportLabel.textContent = `${sport.icon} ${sport.label}`;
  dom.activeSportBanner.classList.remove('is-hidden');
}

function openWarmupModal(requestedSportId = null) {
  stopActiveTimer();
  const sport =
    SPORT_FILTERS.find((s) => s.id === requestedSportId) ||
    SPORT_FILTERS.find((s) => s.id === state.activeSportId) ||
    SPORT_FILTERS.find((s) => s.id === 'padel_tenis') ||
    SPORT_FILTERS[0];
  if (!sport) return;

  const pName = getPersonalName();
  const safePName = escapeHtml(pName);

  dom.utilitySheetTitle.textContent = pName
    ? `🔥 ${pName}, Calentamiento de 3 Minutos`
    : '🔥 Calentamiento Exprés de 3 Minutos';
  dom.utilitySheetSub.textContent = `${sport.icon} ${sport.label} · 3 movimientos sencillos (1 minuto cada uno) antes de empezar`;

  const chipsHtml = SPORT_FILTERS.map(
    (s) => `
      <button type="button"
              class="warmup-sport-chip ${s.id === sport.id ? 'is-active' : ''}"
              data-warmup-sport="${s.id}">
        <span>${s.icon}</span>
        <span>${s.label}</span>
      </button>
    `
  ).join('');

  const items = sport.warmup || [];
  const cardsHtml = items
    .map(
      (item, idx) => `
        <div class="warmup-simple-card">
          <div class="exercise-thumb-box" style="width:78px;height:78px;" title="Movimiento ${idx + 1}">
            ${renderExerciseSVG(item.pose, { large: false, paused: false, mode: 'strength' })}
          </div>
          <div class="exercise-info">
            <div class="exercise-top-line">
              <span class="exercise-num">Minuto ${idx + 1}</span>
              <span class="exercise-dose" style="color:var(--accent-sanguine);">1 minuto</span>
            </div>
            <h4 class="exercise-title">${item.title}</h4>
            <p class="exercise-short-desc">${item.desc}</p>
          </div>
          <button type="button"
                  class="timer-btn"
                  style="flex-shrink:0;"
                  data-warmup-timer="wu_${sport.id}_${idx}"
                  data-timer-sec="${item.timerSec || 60}">
            ⏱ Cronómetro ${item.timerSec || 60}s
          </button>
        </div>
      `
    )
    .join('');

  dom.utilitySheetBody.innerHTML = `
    <div style="font-size:0.77rem;font-weight:700;margin-bottom:6px;color:var(--ink-secondary);">
      ${safePName ? `${safePName}, elige` : 'Elige'} tu deporte o actividad:
    </div>
    <div class="warmup-sport-chips">
      ${chipsHtml}
    </div>

    <div class="exercise-list" style="margin-bottom:14px;">
      ${cardsHtml}
    </div>

    <button type="button" id="btn-warmup-go-body" class="bc-primary-cta" style="width:100%;">
      ${sport.icon} Ver zonas de ${sport.label} en el cuerpo →
    </button>
  `;

  dom.utilitySheetBody.querySelectorAll('[data-warmup-sport]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openWarmupModal(btn.dataset.warmupSport);
    });
  });

  dom.utilitySheetBody.querySelectorAll('[data-warmup-timer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleExerciseTimer(btn);
    });
  });

  document.getElementById('btn-warmup-go-body')?.addEventListener('click', () => {
    stopActiveTimer();
    state.activeSportId = sport.id;
    if (dom.coverSportDetails) dom.coverSportDetails.open = false;
    dom.utilityModal.classList.remove('is-open');
    enterExplorer(sport.defaultView);
    syncSportBanner();
    renderAnatomicalPins();
    if (sport.id === 'dolores_espalda') {
      animateCameraTo(2.45, 50, 42);
    }
    applyTransformAndBlur();
  });

  dom.utilityModal.classList.add('is-open');
}

/* ==========================================================================
   NAVEGACIÓN PORTADA <-> EXPLORADOR ANATÓMICO HD
   ========================================================================== */
function enterExplorer(forcedView = null) {
  if (forcedView && forcedView !== state.view) {
    state.view = forcedView;
    const isFrontal = forcedView === 'frontal';
    dom.btnViewFrontal.classList.toggle('is-active', isFrontal);
    dom.btnViewPosterior.classList.toggle('is-active', !isFrontal);
    dom.imgFrontal.classList.toggle('is-hidden-view', !isFrontal);
    dom.imgPosterior.classList.toggle('is-hidden-view', isFrontal);
  }
  state.screen = 'explorer';
  dom.coverScreen.classList.add('is-hidden');
  dom.explorerScreen.classList.remove('is-hidden');
  requestAnimationFrame(() => {
    renderAnatomicalPins();
    applyTransformAndBlur();
  });
}

function returnToCover() {
  state.screen = 'cover';
  dom.explorerScreen.classList.add('is-hidden');
  dom.coverScreen.classList.remove('is-hidden');
}

function switchBodyView(view) {
  if (state.view === view) return;
  state.view = view;
  const isFrontal = view === 'frontal';

  dom.btnViewFrontal.classList.toggle('is-active', isFrontal);
  dom.btnViewFrontal.setAttribute('aria-selected', String(isFrontal));
  dom.btnViewPosterior.classList.toggle('is-active', !isFrontal);
  dom.btnViewPosterior.setAttribute('aria-selected', String(!isFrontal));

  dom.imgFrontal.classList.toggle('is-hidden-view', !isFrontal);
  dom.imgPosterior.classList.toggle('is-hidden-view', isFrontal);

  renderAnatomicalPins();
  applyTransformAndBlur();
}

function setSpotlightPart(partId, autoClearMs = 0) {
  clearTimeout(spotlightTimeout);
  state.hoveredPartId = partId || null;
  for (const cn of circulationNodes) {
    if (cn.isFilteredOut) continue;
    const isMatch = Boolean(partId && cn.flow.id === partId);
    cn.group.classList.toggle('is-spotlight', isMatch);
    cn.group.classList.toggle('is-dimmed', Boolean(partId && !isMatch && state.zoom >= 1.25));
  }
  if (partId && autoClearMs > 0) {
    spotlightTimeout = setTimeout(() => setSpotlightPart(null), autoClearMs);
  }
}

/* ==========================================================================
   RENDERIZADO MULTI-NIVEL HD: MÚSCULOS + LIGAMENTOS + CIRCULACIÓN ROJA/AZUL
   ========================================================================== */
function renderAnatomicalPins() {
  const pins = state.view === 'frontal' ? FRONTAL_PINS : POSTERIOR_PINS;
  const vectorPaths = VECTOR_LIGAMENT_BANDS[state.view] || [];
  const circFlows = ANATOMY_CIRCULATION_FLOWS[state.view] || [];
  const activeSport = SPORT_FILTERS.find((s) => s.id === state.activeSportId);
  const sportSet = activeSport ? new Set(activeSport.partIds) : null;

  if (dom.circulationSvg) dom.circulationSvg.innerHTML = '';
  dom.leadersSvg.innerHTML = '';
  dom.pinsLayer.innerHTML = '';
  activePinNodes = [];
  vectorBandNodes = [];
  circulationNodes = [];

  const svgNS = 'http://www.w3.org/2000/svg';

  // 0. Circulación dinámica Roja con Azul (Origen ↔ Inserción en todas las partes del cuerpo)
  if (dom.circulationSvg) {
    for (const flow of circFlows) {
      const part = ANATOMY_BY_ID[flow.id];
      const isFilteredOut = state.filter !== 'all' && part && part.category !== state.filter;
      const isSportMatch = sportSet ? sportSet.has(flow.id) : false;

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute(
        'class',
        `bc-circ-group scale-${flow.scale} ${isFilteredOut ? 'bc-pin-filtered-out' : ''}`
      );
      g.setAttribute('data-circ-id', flow.id);

      for (const d of flow.paths) {
        const sheath = document.createElementNS(svgNS, 'path');
        sheath.setAttribute('d', d);
        sheath.setAttribute('class', 'bc-circ-sheath');
        g.appendChild(sheath);

        const redFlow = document.createElementNS(svgNS, 'path');
        redFlow.setAttribute('d', d);
        redFlow.setAttribute('class', 'bc-circ-red');
        g.appendChild(redFlow);

        const blueFlow = document.createElementNS(svgNS, 'path');
        blueFlow.setAttribute('d', d);
        blueFlow.setAttribute('class', 'bc-circ-blue');
        g.appendChild(blueFlow);
      }

      // Puntos de unión ósea / tendinosa (compensados 4:3 para verse 100% circulares)
      const outerRx = flow.scale === 'micro' ? 0.22 : flow.scale === 'medium' ? 0.27 : 0.32;
      const outerRy = Number((outerRx * 0.748).toFixed(3));
      const innerRx = Number((outerRx * 0.48).toFixed(3));
      const innerRy = Number((outerRy * 0.48).toFixed(3));

      const anchorNodes = [];
      for (const [ax, ay] of flow.anchors) {
        const ring = document.createElementNS(svgNS, 'ellipse');
        ring.setAttribute('cx', String(ax));
        ring.setAttribute('cy', String(ay));
        ring.setAttribute('rx', String(outerRx));
        ring.setAttribute('ry', String(outerRy));
        ring.setAttribute('class', 'bc-circ-anchor-ring');
        g.appendChild(ring);

        const core = document.createElementNS(svgNS, 'ellipse');
        core.setAttribute('cx', String(ax));
        core.setAttribute('cy', String(ay));
        core.setAttribute('rx', String(innerRx));
        core.setAttribute('ry', String(innerRy));
        core.setAttribute('class', 'bc-circ-anchor-core');
        g.appendChild(core);

        anchorNodes.push({ ring, core, baseOuterRx: outerRx, baseOuterRy: outerRy, baseInnerRx: innerRx, baseInnerRy: innerRy });
      }

      dom.circulationSvg.appendChild(g);
      circulationNodes.push({ flow, group: g, isFilteredOut, isSportMatch, anchorNodes });
    }
  }

  // 1. Trazos vectoriales HD de ligamentos (nitidez infinita al acercarse al brazo, espalda o rodilla)
  for (const d of vectorPaths) {
    const halo = document.createElementNS(svgNS, 'path');
    halo.setAttribute('d', d);
    halo.setAttribute('class', 'bc-vector-ligament-halo');
    dom.leadersSvg.appendChild(halo);

    const core = document.createElementNS(svgNS, 'path');
    core.setAttribute('d', d);
    core.setAttribute('class', 'bc-vector-ligament-core');
    dom.leadersSvg.appendChild(core);

    vectorBandNodes.push({ halo, core });
  }

  // 2. Líneas guía, puntos y etiquetas multi-nivel
  for (const pin of pins) {
    const part = ANATOMY_BY_ID[pin.id];
    if (!part) continue;

    const isFilteredOut = state.filter !== 'all' && part.category !== state.filter;
    const isSportMatch = sportSet ? sportSet.has(part.id) : false;
    const isDeepTier = pin.tier === 'deep';

    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(pin.px));
    line.setAttribute('y1', String(pin.py));
    line.setAttribute('x2', String(pin.lx));
    line.setAttribute('y2', String(pin.ly));
    line.setAttribute('class', `bc-leader-line type-${part.category} ${isFilteredOut ? 'bc-pin-filtered-out' : ''}`);
    dom.leadersSvg.appendChild(line);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `bc-pin-dot type-${part.category} ${isDeepTier ? 'tier-deep' : ''} ${isSportMatch ? 'is-sport-target' : ''} ${isFilteredOut ? 'bc-pin-filtered-out' : ''}`;
    dot.style.left = `${pin.px}%`;
    dot.style.top = `${pin.py}%`;
    dot.setAttribute('aria-label', part.name);
    dot.addEventListener('mouseenter', () => setSpotlightPart(part.id));
    dot.addEventListener('mouseleave', () => setSpotlightPart(null));
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      handlePinInteraction(pin, part);
    });

    const label = document.createElement('button');
    label.type = 'button';
    label.className = `bc-body-label align-${pin.align} type-${part.category} ${isDeepTier ? 'tier-deep' : ''} ${isSportMatch ? 'is-sport-target' : ''} ${isFilteredOut ? 'bc-pin-filtered-out' : ''}`;
    label.style.left = `${pin.lx}%`;
    label.style.top = `${pin.ly}%`;
    label.innerHTML = `<span class="bc-label-tag"></span><span>${part.shortLabel}</span>`;

    label.addEventListener('mouseenter', () => {
      dot.classList.add('is-highlighted');
      setSpotlightPart(part.id);
    });
    label.addEventListener('mouseleave', () => {
      dot.classList.remove('is-highlighted');
      setSpotlightPart(null);
    });
    label.addEventListener('click', (e) => {
      e.stopPropagation();
      handlePinInteraction(pin, part);
    });

    dom.pinsLayer.appendChild(dot);
    dom.pinsLayer.appendChild(label);

    activePinNodes.push({ pin, part, line, dot, label, currentBlur: 4.2, isSportMatch, isDeepTier });
  }
}

/**
 * Transformación 2D sin bloqueo de textura GPU (mantiene nitidez HD en los músculos al hacer zoom)
 * + circulación dinámica Roja con Azul que muestra de dónde a dónde va cada músculo y ligamento.
 */
function applyTransformAndBlur() {
  clampPan();

  // Transformación 2D pura para que el navegador re-rasterice textos, vectores y músculos 1792x2400 con nitidez total
  dom.stage.style.transform = `translate(${state.panX.toFixed(1)}px, ${state.panY.toFixed(1)}px) scale(${state.zoom.toFixed(4)})`;
  dom.zoomSlider.value = String(state.zoom.toFixed(2));
  dom.zoomReadout.textContent = `${state.zoom.toFixed(1)}x`;

  const pinCounter = Math.pow(state.zoom, -0.74).toFixed(3);
  const labelCounter = Math.pow(state.zoom, -0.67).toFixed(3);
  dom.stage.style.setProperty('--pin-counter-scale', pinCounter);
  dom.stage.style.setProperty('--label-counter-scale', labelCounter);

  // Calibrar grosor de circulación Roja/Azul según el zoom para nitidez quirúrgica hasta 5.8x
  if (dom.circulationSvg) {
    const wScale = Math.pow(state.zoom, -0.44);
    dom.circulationSvg.style.setProperty('--cw-macro-sheath', (0.48 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-macro-flow', (0.3 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-med-sheath', (0.4 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-med-flow', (0.25 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-micro-sheath', (0.32 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-micro-flow', (0.2 * wScale).toFixed(3));
    dom.circulationSvg.style.setProperty('--cw-anchor-stroke', (0.105 * wScale).toFixed(3));
  }

  // Iluminar gradualmente las bandas vectoriales de ligamentos al hacer zoom > 1.5x
  const vecOpacity = Math.min(0.55, Math.max(0, (state.zoom - 1.45) / 1.4)).toFixed(2);
  for (const vb of vectorBandNodes) {
    vb.halo.style.opacity = vecOpacity;
    vb.core.style.opacity = vecOpacity;
  }

  const stageRect = dom.stage.getBoundingClientRect();
  const vpRect = dom.viewport.getBoundingClientRect();
  let viewCenterX = 50;
  let viewCenterY = 50;
  if (stageRect.width > 0 && stageRect.height > 0) {
    viewCenterX = (((vpRect.left + vpRect.width / 2) - stageRect.left) / stageRect.width) * 100;
    viewCenterY = (((vpRect.top + vpRect.height / 2) - stageRect.top) / stageRect.height) * 100;
  }

  // Activar la circulación Roja con Azul de músculos y ligamentos conforme el usuario se acerca al cuerpo
  const anchorCounter = Math.pow(state.zoom, -0.4);
  for (const cn of circulationNodes) {
    if (cn.isFilteredOut) continue;
    const { flow, group, isSportMatch, anchorNodes } = cn;

    for (const an of anchorNodes) {
      an.ring.setAttribute('rx', (an.baseOuterRx * anchorCounter).toFixed(3));
      an.ring.setAttribute('ry', (an.baseOuterRy * anchorCounter).toFixed(3));
      an.core.setAttribute('rx', (an.baseInnerRx * anchorCounter).toFixed(3));
      an.core.setAttribute('ry', (an.baseInnerRy * anchorCounter).toFixed(3));
    }

    if (!isSportMatch && state.zoom < flow.minZoom) {
      group.style.opacity = '0';
      continue;
    }

    const distToFocus = Math.hypot(flow.cx - viewCenterX, flow.cy - viewCenterY);
    const focusBoost = state.zoom > 1.25 ? Math.max(0, (1 - distToFocus / 34) * 0.22) : 0;
    const rampSpan = flow.scale === 'micro' ? 0.62 : 0.52;
    const rawProg = isSportMatch
      ? Math.min(1, Math.max(0.68, (state.zoom - 1.0) / 0.45))
      : Math.min(1, Math.max(0, (state.zoom - flow.minZoom) / rampSpan));
    const finalOp = Math.min(0.96, rawProg * 0.8 + focusBoost);
    group.style.opacity = finalOp.toFixed(2);
  }

  let sharpCount = 0;
  let deepVisibleCount = 0;

  for (const node of activePinNodes) {
    const { pin, line, dot, label, isSportMatch, isDeepTier } = node;
    const minZ = pin.minZoom || 1.0;

    // Los ligamentos de zoom profundo aparecen al acercarse más (o si el usuario activó el deporte que los incluye)
    if (isDeepTier && !isSportMatch && state.zoom < minZ) {
      dot.style.opacity = '0';
      dot.style.pointerEvents = 'none';
      label.style.opacity = '0';
      label.style.pointerEvents = 'none';
      line.style.opacity = '0';
      node.currentBlur = 4.5;
      continue;
    }

    dot.style.opacity = '1';
    dot.style.pointerEvents = 'auto';
    label.style.pointerEvents = 'auto';

    const dist = Math.hypot(pin.px - viewCenterX, pin.py - viewCenterY);
    const lensBonus = state.zoom > 1.15 ? Math.max(0, (1 - dist / 32) * 0.25) : 0;
    const sportBonus = isSportMatch ? 0.35 : 0;
    const effectiveZoom = state.zoom + lensBonus + sportBonus;

    const startZ = isDeepTier && !isSportMatch ? minZ : 1.0;
    const span = Math.max(0.42, pin.focusZoom - startZ);
    const progress = Math.min(1, Math.max(0, (effectiveZoom - startZ) / span));

    const maxBlur = isDeepTier ? 3.2 : 4.2;
    const blurPx = (1 - progress) * maxBlur;
    const finalBlur = blurPx < 0.26 ? 0 : Number(blurPx.toFixed(2));
    const opacity = (isDeepTier ? 0.35 + progress * 0.65 : 0.48 + progress * 0.52).toFixed(2);

    node.currentBlur = finalBlur;
    label.style.filter = finalBlur === 0 ? 'none' : `blur(${finalBlur}px)`;
    label.style.opacity = opacity;

    const isFocused = finalBlur <= 0.72;
    label.classList.toggle('is-focused-ready', isFocused);
    line.classList.toggle('is-sharp', isFocused);
    line.style.opacity = (0.2 + progress * 0.7).toFixed(2);

    if (isFocused) sharpCount++;
    if (isDeepTier && isFocused) deepVisibleCount++;
  }

  const mostlyFocused = state.zoom >= 1.75 || sharpCount >= 5;
  dom.focusBanner.classList.toggle('is-focused', mostlyFocused);

  // Mostrar botón "Ejercicios de Espalda" cuando el usuario se acerca a la espalda
  if (dom.btnBackLamina) {
    const isApproachingBack =
      state.view === 'posterior' &&
      (state.zoom >= 1.25 || state.activeSportId === 'dolores_espalda') &&
      viewCenterY >= 14 &&
      viewCenterY <= 68;
    dom.btnBackLamina.classList.toggle('is-hidden', !isApproachingBack);
  }

  const pName = getPersonalName();
  const nameTag = pName ? `${pName} · ` : '';

  if (state.zoom >= 2.45 || deepVisibleCount >= 3) {
    dom.focusBannerText.textContent =
      `${nameTag}Lupa HD ${state.zoom.toFixed(1)}x · Circulación 🔴🔵 activa: uniones de músculos y ligamentos profundos`;
  } else if (mostlyFocused || state.zoom >= 1.35) {
    dom.focusBannerText.textContent =
      `${nameTag}Lupa ${state.zoom.toFixed(1)}x · Uniones 🔴🔵 visibles (acércate a 2.5x+ para ver micro-ligamentos)`;
  } else {
    dom.focusBannerText.textContent =
      `${nameTag}Lupa ${state.zoom.toFixed(1)}x · Acércate al cuerpo para activar la circulación 🔴🔵 de uniones`;
  }
}

function handlePinInteraction(pin, part) {
  const node = activePinNodes.find((n) => n.pin.id === pin.id);
  const blur = node ? node.currentBlur : 0;

  if (state.zoom < 1.62 && blur > 0.85) {
    const targetZ = Math.max(2.75, pin.focusZoom + 0.45);
    animateCameraTo(targetZ, pin.px, pin.py);
    setSpotlightPart(part.id, 2600);
    const pName = getPersonalName();
    showToast(
      pName
        ? `${pName}, unión 🔴🔵 de "${part.shortLabel}" enfocada: toca de nuevo para ejercicios`
        : `Unión 🔴🔵 de "${part.shortLabel}" enfocada: toca de nuevo para abrir ejercicios`
    );
    return;
  }

  setSpotlightPart(part.id, 1800);
  openAnatomyModal(part.id, null);
}

/* ==========================================================================
   MOTOR DE CÁMARA HD (1.0x HASTA 5.8x)
   ========================================================================== */
function clampPan() {
  const baseW = dom.stage.offsetWidth || 360;
  const baseH = dom.stage.offsetHeight || 480;
  const maxX = Math.max(0, (baseW * (state.zoom - 1)) / 2 + baseW * 0.2);
  const maxY = Math.max(0, (baseH * (state.zoom - 1)) / 2 + baseH * 0.2);

  if (state.zoom <= 1.02) {
    state.panX *= 0.4;
    state.panY *= 0.4;
    if (Math.abs(state.panX) < 1) state.panX = 0;
    if (Math.abs(state.panY) < 1) state.panY = 0;
  } else {
    state.panX = Math.min(maxX, Math.max(-maxX, state.panX));
    state.panY = Math.min(maxY, Math.max(-maxY, state.panY));
  }
}

function zoomAtClientPoint(newZoom, clientX, clientY) {
  cancelCameraAnim();
  const clamped = Math.min(MAX_ZOOM, Math.max(1.0, newZoom));
  const vpRect = dom.viewport.getBoundingClientRect();
  const cx = clientX - (vpRect.left + vpRect.width / 2);
  const cy = clientY - (vpRect.top + vpRect.height / 2);

  const ratio = clamped / state.zoom;
  state.panX = cx - (cx - state.panX) * ratio;
  state.panY = cy - (cy - state.panY) * ratio;
  state.zoom = clamped;

  applyTransformAndBlur();
}

function animateCameraTo(targetZoom, pctX = 50, pctY = 50) {
  cancelCameraAnim();
  const clampedTarget = Math.min(MAX_ZOOM, Math.max(1.0, targetZoom));
  const baseW = dom.stage.offsetWidth || 360;
  const baseH = dom.stage.offsetHeight || 480;

  const targetPanX = ((50 - pctX) / 100) * baseW * clampedTarget;
  const targetPanY = ((50 - pctY) / 100) * baseH * clampedTarget;

  const startZoom = state.zoom;
  const startPanX = state.panX;
  const startPanY = state.panY;
  const startTime = performance.now();
  const duration = 420;

  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    state.zoom = startZoom + (clampedTarget - startZoom) * ease;
    state.panX = startPanX + (targetPanX - startPanX) * ease;
    state.panY = startPanY + (targetPanY - startPanY) * ease;
    applyTransformAndBlur();

    if (t < 1) {
      cameraAnimFrame = requestAnimationFrame(step);
    } else {
      cameraAnimFrame = null;
    }
  };
  cameraAnimFrame = requestAnimationFrame(step);
}

function cancelCameraAnim() {
  if (cameraAnimFrame) {
    cancelAnimationFrame(cameraAnimFrame);
    cameraAnimFrame = null;
  }
}

function renderQuickRegions() {
  dom.quickRegionsRow.innerHTML = QUICK_REGIONS.map(
    (r, idx) => `<button type="button" class="region-chip" data-ridx="${idx}">${r.label}</button>`
  ).join('');

  dom.quickRegionsRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.region-chip');
    if (!btn) return;
    const region = QUICK_REGIONS[Number(btn.dataset.ridx)];
    if (!region) return;
    if (region.view && region.view !== state.view) {
      switchBodyView(region.view);
    }
    animateCameraTo(region.zoom, region.cx, region.cy);
  });
}

/* ==========================================================================
   REGISTRO GRATUITO DE 1 SOLA VEZ (NOMBRE Y TELÉFONO AL ABRIR EJERCICIOS)
   ========================================================================== */
function openFirstTimeRegistrationModal({ zoneName = '', onComplete }) {
  state.pendingRegistrationCallback = onComplete;

  if (dom.regModalTitle) {
    dom.regModalTitle.textContent = zoneName
      ? `✨ Accede Gratis a: ${zoneName}`
      : '✨ Acceso Gratuito a tus Ejercicios';
  }
  if (dom.regModalSub) {
    dom.regModalSub.textContent =
      'Solo te lo pedimos esta única vez para recordarte en este dispositivo y personalizar tus actividades';
  }

  dom.regModalBody.innerHTML = `
    <form id="bc-first-reg-form" class="reg-welcome-card" novalidate>
      <p style="margin:0 0 12px;font-size:0.84rem;color:var(--ink-secondary);line-height:1.48;">
        Ingresa tu <strong>Nombre y Teléfono</strong> una sola vez para utilizar <strong>BodyChisp 100% gratis</strong>. A partir de hoy tu celular o computadora te reconocerá automáticamente por tu nombre en cada actividad.
      </p>

      <div id="reg-form-error" class="reg-error-msg is-hidden"></div>

      <div class="reg-field-group">
        <label class="bc-field-label" for="reg-inp-name">👤 Tu Nombre (o Nombre y Apellido)</label>
        <input type="text"
               id="reg-inp-name"
               class="bc-input"
               autocomplete="name"
               value="${escapeAttr(state.userName || '')}"
               placeholder="Ej. Carlos Ramírez"
               required />
      </div>

      <div class="reg-field-group">
        <label class="bc-field-label" for="reg-inp-phone">📱 Tu Teléfono / WhatsApp</label>
        <input type="tel"
               id="reg-inp-phone"
               class="bc-input"
               inputmode="tel"
               autocomplete="tel"
               placeholder="Ej. 477 123 4567"
               required />
      </div>

      <button type="submit" class="bc-primary-cta" style="width:100%;justify-content:center;margin-top:4px;">
        ✨ Entrar Gratis a mis Ejercicios →
      </button>

      <div style="margin-top:10px;font-size:0.73rem;color:var(--ink-muted);text-align:center;">
        🔒 Acceso 100% gratuito · No volveremos a pedirte este registro en este dispositivo.
      </div>
    </form>
  `;

  const form = document.getElementById('bc-first-reg-form');
  const errBox = document.getElementById('reg-form-error');
  const nameInp = document.getElementById('reg-inp-name');
  const phoneInp = document.getElementById('reg-inp-phone');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawName = (nameInp?.value || '').trim();
    const rawPhone = (phoneInp?.value || '').trim();
    const digits = rawPhone.replace(/\D+/g, '');

    if (rawName.length < 2) {
      errBox.textContent = 'Por favor escribe tu nombre para poder dirigirnos a ti.';
      errBox.classList.remove('is-hidden');
      nameInp?.focus();
      return;
    }
    if (digits.length < 8) {
      errBox.textContent = 'Por favor ingresa un número de teléfono válido (10 dígitos).';
      errBox.classList.remove('is-hidden');
      phoneInp?.focus();
      return;
    }

    const profile = registerUserOnce({
      name: rawName,
      phone: rawPhone,
      initialZoneName: zoneName
    });

    state.userProfile = profile;
    state.userName = profile.name;
    syncUserNameUI();
    applyTransformAndBlur();

    dom.registrationModal?.classList.remove('is-open');
    showToast(`👋 ¡Bienvenido(a), ${profile.firstName}! Tus ejercicios están listos`);

    const cb = state.pendingRegistrationCallback;
    state.pendingRegistrationCallback = null;
    if (typeof cb === 'function') cb();
  });

  dom.registrationModal?.classList.add('is-open');
  setTimeout(() => {
    if (nameInp && !nameInp.value) nameInp.focus();
    else phoneInp?.focus();
  }, 90);
}

function closeRegistrationModal() {
  state.pendingRegistrationCallback = null;
  dom.registrationModal?.classList.remove('is-open');
}

/* ==========================================================================
   ASISTENTE "¿NO SABES EXACTAMENTE DÓNDE TE DUELE?" (MÁXIMO 3 OPCIONES)
   ========================================================================== */
function openSymptomAssistantModal() {
  const pName = getPersonalName();
  dom.utilitySheetTitle.textContent = '❓ ¿No sabes exactamente dónde te duele?';
  dom.utilitySheetSub.textContent = pName
    ? `${pName}, elige la región general y marca hasta 3 opciones como máximo para identificar tu lesión`
    : 'Elige la región general y marca hasta 3 opciones como máximo para identificar tu lesión';

  renderSymptomAssistantBody();
  dom.utilityModal.classList.add('is-open');
}

function renderSymptomAssistantBody() {
  const pName = getPersonalName();
  const safePName = escapeHtml(pName);
  const activeZone = SYMPTOM_ZONES.find((z) => z.id === state.symptomZoneId) || SYMPTOM_ZONES[0];
  const selectedSet = new Set(state.selectedSymptomOptionIds);

  const tabsHtml = SYMPTOM_ZONES.map(
    (z) => `
      <button type="button"
              class="symptom-zone-tab ${z.id === activeZone.id ? 'is-active' : ''}"
              data-sym-zone="${z.id}">
        ${z.icon} ${z.label}
      </button>
    `
  ).join('');

  const optionsHtml = activeZone.options
    .map((opt) => {
      const checked = selectedSet.has(opt.id);
      return `
        <button type="button"
                class="symptom-opt-btn ${checked ? 'is-checked' : ''}"
                data-sym-opt="${opt.id}">
          <span class="symptom-check-box">${checked ? '✓' : ''}</span>
          <span>${opt.text}</span>
        </button>
      `;
    })
    .join('');

  // Calcular hasta 3 partes probables del cuerpo como máximo
  const scoreMap = {};
  for (const opt of activeZone.options) {
    if (selectedSet.has(opt.id)) {
      for (const [partId, w] of Object.entries(opt.weights)) {
        scoreMap[partId] = (scoreMap[partId] || 0) + w;
      }
    }
  }

  const topThreeMatches = Object.entries(scoreMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([partId], idx) => ({ part: ANATOMY_BY_ID[partId], rank: idx + 1 }))
    .filter((m) => Boolean(m.part));

  const resultsHtml =
    topThreeMatches.length === 0
      ? `
        <div class="anatomy-summary-box" style="text-align:center;margin-bottom:0;">
          ${safePName ? `<strong>${safePName}</strong>, selecciona` : 'Selecciona'} arriba de <strong>1 a 3 opciones</strong> sobre cómo se siente tu molestia y te mostraremos las <strong>3 partes exactas más probables</strong>.
        </div>
      `
      : `
        <div style="margin-bottom:8px;font-size:0.82rem;font-weight:700;color:var(--ink-primary);">
          🎯 ${safePName ? `${safePName}, estas son tus zonas` : 'Zonas'} más probables según tus síntomas (máximo 3 sugerencias):
        </div>
        <div class="symptom-matches-grid">
          ${topThreeMatches
            .map(
              ({ part, rank }) => `
                <div class="symptom-match-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span class="tissue-badge type-${part.category}">${part.typeLabel}</span>
                    <strong style="font-size:0.74rem;color:var(--accent-rehab);">Opción #${rank}</strong>
                  </div>
                  <strong style="font-size:0.95rem;">${part.name}</strong>
                  <span style="font-size:0.77rem;color:var(--ink-secondary);line-height:1.4;">${part.commonInjuries}</span>
                  <button type="button"
                          class="bc-sponsor-cta"
                          style="width:100%;justify-content:center;margin-top:auto;"
                          data-sym-go="${part.id}">
                    🔍 Ver en el cuerpo y abrir →
                  </button>
                </div>
              `
            )
            .join('')}
        </div>
      `;

  dom.utilitySheetBody.innerHTML = `
    <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:var(--ink-secondary);">
      1. ${safePName ? `${safePName}, ¿en` : '¿En'} qué área general sientes la molestia?
    </div>
    <div class="symptom-zone-tabs">
      ${tabsHtml}
    </div>

    <div class="symptom-header-bar">
      <span style="font-size:0.8rem;font-weight:700;color:var(--ink-primary);">
        2. ¿Qué sientes? (Elige varias opciones, 3 como máximo):
      </span>
      <span class="max-three-counter">
        Seleccionadas: ${selectedSet.size} / 3 máx.
      </span>
    </div>

    <div class="symptom-options-list">
      ${optionsHtml}
    </div>

    ${resultsHtml}
  `;

  dom.utilitySheetBody.querySelectorAll('[data-sym-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.symptomZoneId = btn.dataset.symZone;
      state.selectedSymptomOptionIds = [];
      renderSymptomAssistantBody();
    });
  });

  dom.utilitySheetBody.querySelectorAll('[data-sym-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const optId = btn.dataset.symOpt;
      const idx = state.selectedSymptomOptionIds.indexOf(optId);
      if (idx >= 0) {
        state.selectedSymptomOptionIds.splice(idx, 1);
      } else {
        if (state.selectedSymptomOptionIds.length >= 3) {
          showToast('Puedes elegir 3 opciones como máximo');
          return;
        }
        state.selectedSymptomOptionIds.push(optId);
      }
      renderSymptomAssistantBody();
    });
  });

  dom.utilitySheetBody.querySelectorAll('[data-sym-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const partId = btn.dataset.symGo;
      dom.utilityModal.classList.remove('is-open');
      focusAndOpenPart(partId);
    });
  });
}

/* ==========================================================================
   SEMÁFORO INTELIGENTE DEL DOLOR (1 AL 10) + ANTECEDENTES DE LESIÓN/OPERACIÓN
   ========================================================================== */
function getPainAssessment(score) {
  const pName = getPersonalName();
  const who = pName ? `${pName}, estás en ` : '';
  if (score <= 3) {
    return {
      colorClass: 'tl-green',
      dot: '🟢',
      title: `Semáforo Verde (${score}/10 · Molestia Leve)`,
      advice:
        `${who}fase funcional: puedes realizar los 5 ejercicios completos con movimiento lento, técnico y progresivo.`,
      playDecision:
        '✅ ¿Puedo jugar o entrenar hoy? SÍ — solo calienta bien esta zona 3 minutos antes de empezar.'
    };
  }
  if (score <= 6) {
    return {
      colorClass: 'tl-amber',
      dot: '🟡',
      title: `Semáforo Amarillo (${score}/10 · Dolor Moderado)`,
      advice:
        `${who}fase de protección: hoy prioriza los primeros ejercicios suaves/isométricos al 50–60% de esfuerzo y detente antes de cualquier punzada.`,
      playDecision:
        '⚠️ ¿Puedo jugar o entrenar hoy? SOLO SUAVE — baja intensidad, sin impactos bruscos, y haz estos ejercicios al terminar.'
    };
  }
  return {
    colorClass: 'tl-red',
    dot: '🔴',
    title: `Semáforo Rojo (${score}/10 · Dolor Alto / Agudo)`,
    advice:
      `${pName ? `${pName}, precaución` : 'Precaución'} máxima: evita estirar fuerte o cargar peso hoy. Solo realiza descarga mínima si alivia, y si hay hinchazón severa, bloqueo o dolor persistente acude a un médico especialista.`,
    playDecision:
      '🛑 ¿Puedo jugar o entrenar hoy? NO — hoy para y no cargues peso (sobre todo si hubo chasquido o hinchazón); descansa y busca revisión médica.'
  };
}

function openAnatomyModal(partId, initialMode = null) {
  stopActiveTimer();
  const part = ANATOMY_BY_ID[partId];
  if (!part) return;

  // Pedir Nombre y Teléfono SOLO la primera vez que el usuario toca una zona para ver ejercicios
  if (!isUserRegistered()) {
    openFirstTimeRegistrationModal({
      zoneName: part.name,
      onComplete: () => openAnatomyModal(partId, initialMode)
    });
    return;
  }

  trackBodyZoneOpened(part.name);

  state.selectedPartId = partId;
  const savedHist = state.historyByPart[partId] || { type: 'ninguno', note: '' };
  state.draftHistoryType = savedHist.type || 'ninguno';
  state.draftHistoryNote = savedHist.note || '';

  if (initialMode === 'rehab' && state.sessionPainByPart[partId] === undefined) {
    state.draftPainScore = 4;
    state.selectedMode = 'pain_gate';
  } else {
    state.selectedMode = initialMode;
  }
  state.expandedExerciseIdx = 0;

  dom.anatomyTissueBadge.textContent = part.typeLabel;
  dom.anatomyTissueBadge.className = `tissue-badge type-${part.category}`;
  dom.anatomySheetTitle.textContent = part.name;
  dom.anatomySheetLatin.textContent = part.latin;

  syncSaveStarButton();
  renderAnatomyModalBody();
  dom.anatomyModal.classList.add('is-open');
}

function closeAnatomyModal() {
  stopActiveTimer();
  dom.anatomyModal.classList.remove('is-open');
}

function renderSponsorPlacementCard(placementKey) {
  const cfg = getEffectiveCommercial();
  const ad = cfg.placements[placementKey];
  if (!ad) return '';

  if (ad.isPlaceholder) {
    return `
      <aside class="bc-sponsor-card" aria-label="Espacio publicitario disponible">
        <span class="bc-sponsor-badge">${ad.badge}</span>
        <h5 class="bc-sponsor-title">${ad.title}</h5>
        <p class="bc-sponsor-desc">${ad.description}</p>
        <button type="button" class="bc-sponsor-cta" data-open-commercial="${placementKey}">
          ${ad.ctaText}
        </button>
      </aside>
    `;
  }

  return `
    <aside class="bc-sponsor-card is-live-sponsor" aria-label="Recomendación patrocinada">
      <span class="bc-sponsor-badge">${ad.badge} · ${ad.brand}</span>
      <h5 class="bc-sponsor-title">${ad.title}</h5>
      <p class="bc-sponsor-desc">${ad.description}</p>
      ${
        ad.externalUrl
          ? `<a href="${ad.externalUrl}" target="_blank" rel="noopener noreferrer" class="bc-sponsor-cta">${ad.ctaText || 'Ver Producto →'}</a>`
          : `<button type="button" class="bc-sponsor-cta" data-open-commercial="${placementKey}">${ad.ctaText || 'Contactar →'}</button>`
      }
    </aside>
  `;
}

function renderAnatomyModalBody() {
  const part = ANATOMY_BY_ID[state.selectedPartId];
  if (!part) return;
  const pName = getPersonalName();
  const safePName = escapeHtml(pName);
  const userPrefix = safePName ? `${safePName}, ` : '';
  const isBackZone = BACK_PART_IDS.has(part.id);

  // PASO 1: Opciones Rehabilitar o Fortalecer
  if (!state.selectedMode) {
    dom.anatomySheetBody.innerHTML = `
      <div class="anatomy-summary-box">
        <div><strong>Función anatómica:</strong> ${part.summary}</div>
        <div style="margin-top:5px;"><strong>Lesiones o molestias frecuentes:</strong> ${part.commonInjuries}</div>
      </div>

      ${
        isBackZone
          ? `<div style="text-align:center;margin-bottom:14px;">
               <button type="button" class="bc-primary-cta" data-open-back-lamina="1" style="width:100%;">
                 📋 ${safePName ? `${safePName}, abrir` : 'Abrir'} Lámina de 20 Ejercicios de Espalda
               </button>
             </div>`
          : ''
      }

      <h3 class="choice-prompt-title">${userPrefix ? `${userPrefix}¿qué` : '¿Qué'} deseas trabajar hoy en esta zona?</h3>

      <div class="mode-choice-grid">
        <button type="button" class="mode-choice-card card-rehab" data-choose-mode="rehab">
          <span class="mode-card-icon">🩹</span>
          <h4 class="mode-card-heading">Rehabilitar</h4>
          <p class="mode-card-desc">
            Semáforo de dolor (1 al 10) + antecedentes de lesión/operación, 5 ejercicios comunes con imagen interactiva y suplementos recomendados.
          </p>
          <span class="mode-card-cta">${safePName ? `Iniciar tu rehabilitación, ${safePName} →` : 'Iniciar rehabilitación →'}</span>
        </button>

        <button type="button" class="mode-choice-card card-strength" data-choose-mode="strength">
          <span class="mode-card-icon">💪</span>
          <h4 class="mode-card-heading">Fortalecer</h4>
          <p class="mode-card-desc">
            ${part.strengthen.length} ejercicios progresivos más comunes con imagen interactiva para ejercitar, blindar y dar potencia a esta zona.
          </p>
          <span class="mode-card-cta">${safePName ? `Fortalecer esta zona, ${safePName} →` : `Ver ${part.strengthen.length} ejercicios para fortalecer →`}</span>
        </button>
      </div>
    `;

    dom.anatomySheetBody.querySelector('[data-open-back-lamina]')?.addEventListener('click', () => {
      closeAnatomyModal();
      openBackLaminaModal();
    });

    dom.anatomySheetBody.querySelectorAll('[data-choose-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.chooseMode;
        if (chosen === 'rehab') {
          state.draftPainScore = state.sessionPainByPart[part.id] ?? 4;
          const savedHist = state.historyByPart[part.id] || { type: 'ninguno', note: '' };
          state.draftHistoryType = savedHist.type || 'ninguno';
          state.draftHistoryNote = savedHist.note || '';
          state.selectedMode = 'pain_gate';
        } else {
          state.selectedMode = 'strength';
        }
        state.expandedExerciseIdx = 0;
        renderAnatomyModalBody();
        dom.anatomySheetBody.scrollTop = 0;
      });
    });
    return;
  }

  // PASO 1.5: SEMÁFORO DEL DOLOR (1-10) + LESIÓN DE AÑOS ANTERIORES / OPERACIÓN PREVIA
  if (state.selectedMode === 'pain_gate') {
    const score = state.draftPainScore;
    const info = getPainAssessment(score);
    const selectedHistObj = HISTORY_TYPES.find((h) => h.id === state.draftHistoryType) || HISTORY_TYPES[0];

    const numsHtml = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .map((n) => {
        const zone = n <= 3 ? 'zone-green' : n <= 6 ? 'zone-amber' : 'zone-red';
        const sel = n === score ? 'is-selected' : '';
        return `<button type="button" class="pain-num-btn ${zone} ${sel}" data-pain-val="${n}">${n}</button>`;
      })
      .join('');

    const historyBtnsHtml = HISTORY_TYPES.map(
      (h) => `
        <button type="button"
                class="history-choice-btn ${h.id === state.draftHistoryType ? 'is-selected' : ''}"
                data-hist-type="${h.id}">
          <span>${h.icon}</span>
          <span>${h.label}</span>
        </button>
      `
    ).join('');

    dom.anatomySheetBody.innerHTML = `
      <div class="pain-gate-card">
        <h3 class="pain-gate-title">🚦 1. ${userPrefix ? `${userPrefix}¿cuánto` : '¿Cuánto'} te duele hoy del 1 al 10?</h3>
        <p class="pain-gate-sub">
          1 = molestia mínima · 5 = dolor moderado · 10 = dolor muy intenso
        </p>

        <div class="pain-numbers-grid" role="radiogroup" aria-label="Nivel de dolor del 1 al 10">
          ${numsHtml}
        </div>

        <div class="traffic-light-box ${info.colorClass}">
          <strong>${info.dot} ${info.title}:</strong><br/>
          ${info.advice}
          <div class="traffic-light-play-line">${info.playDecision}</div>
        </div>

        <!-- Apartado solicitado: Lesión de años anteriores, operación o similar -->
        <div class="history-section-box">
          <h4 class="history-section-title">
            🩺 2. ${userPrefix ? `${userPrefix}¿ya` : '¿Ya'} cuentas con alguna lesión de años anteriores, alguna operación o algo por el estilo en esta zona?
          </h4>
          <div class="history-options-grid">
            ${historyBtnsHtml}
          </div>
          <input type="text"
                 id="inp-history-note"
                 class="bc-input"
                 value="${escapeAttr(state.draftHistoryNote)}"
                 placeholder="Detalle opcional (ej. cirugía hace 3 años, esguince antiguo, placa/tornillos...)" />
          ${
            selectedHistObj.advice
              ? `<div style="margin-top:8px;font-size:0.78rem;color:var(--accent-rehab);line-height:1.42;">${selectedHistObj.advice}</div>`
              : ''
          }
        </div>

        <label class="pain-save-check-label">
          <input type="checkbox" id="chk-log-pain-today" />
          <span>📈 Opcional: Guardar este nivel de dolor de hoy en mi calendario/gráfica de evolución</span>
        </label>

        <div class="pain-gate-actions">
          <button type="button" class="set-check-btn" id="btn-cancel-paingate">← Volver</button>
          <button type="button" class="bc-primary-cta" id="btn-confirm-paingate">
            ${safePName ? `Ver tus 5 ejercicios de Rehabilitación, ${safePName} →` : 'Ver 5 ejercicios de Rehabilitación →'}
          </button>
        </div>
      </div>
    `;

    dom.anatomySheetBody.querySelectorAll('[data-pain-val]').forEach((b) => {
      b.addEventListener('click', () => {
        state.draftHistoryNote = document.getElementById('inp-history-note')?.value || '';
        state.draftPainScore = Number(b.dataset.painVal);
        renderAnatomyModalBody();
      });
    });

    dom.anatomySheetBody.querySelectorAll('[data-hist-type]').forEach((b) => {
      b.addEventListener('click', () => {
        state.draftHistoryNote = document.getElementById('inp-history-note')?.value || '';
        state.draftHistoryType = b.dataset.histType;
        renderAnatomyModalBody();
      });
    });

    document.getElementById('btn-cancel-paingate')?.addEventListener('click', () => {
      state.selectedMode = null;
      renderAnatomyModalBody();
    });

    document.getElementById('btn-confirm-paingate')?.addEventListener('click', () => {
      const noteVal = document.getElementById('inp-history-note')?.value.trim() || '';
      const shouldLog = Boolean(document.getElementById('chk-log-pain-today')?.checked);

      state.sessionPainByPart[part.id] = state.draftPainScore;
      state.historyByPart[part.id] = {
        type: state.draftHistoryType,
        note: noteVal
      };
      saveJson('bodychisp_history_v1', state.historyByPart);

      if (shouldLog) {
        recordPainEntry(part.id, todayIsoDate(), state.draftPainScore);
        showToast(`📈 Dolor ${state.draftPainScore}/10 guardado en tu Bitácora`);
      }
      state.selectedMode = 'rehab';
      state.expandedExerciseIdx = 0;
      renderAnatomyModalBody();
      dom.anatomySheetBody.scrollTop = 0;
    });
    return;
  }

  // PASO 2: Lista interactiva de Rehabilitar (5) o Fortalecer (6)
  const isRehab = state.selectedMode === 'rehab';
  const exercises = isRehab ? part.rehab : part.strengthen;
  const activePain = state.sessionPainByPart[part.id];
  const painInfo = activePain ? getPainAssessment(activePain) : null;
  const partHist = state.historyByPart[part.id] || { type: 'ninguno', note: '' };
  const histMeta = HISTORY_TYPES.find((h) => h.id === partHist.type) || HISTORY_TYPES[0];

  const cardsHtml = exercises
    .map((ex, idx) => {
      const exKey = `${part.id}_${state.selectedMode}_${idx}`;
      const doneSets = state.completedSets[exKey] || [];
      const isAllDone = doneSets.length >= 3;
      const isExpanded = state.expandedExerciseIdx === idx;
      const isPaused = Boolean(state.pausedPoses[exKey]);
      const showGentleTag =
        isRehab && (activePain >= 4 || partHist.type === 'operacion_previa') && idx < 2;

      return `
        <article class="exercise-card ${isExpanded ? 'is-expanded' : ''} ${isAllDone ? 'is-completed' : ''}" data-ex-idx="${idx}">
          <div class="exercise-card-main" data-toggle-ex="${idx}">
            <div class="exercise-thumb-box" title="Imagen interactiva del ejercicio">
              ${renderExerciseSVG(ex.pose, { large: false, paused: isPaused, mode: state.selectedMode })}
              <span class="thumb-zoom-hint">${isExpanded ? 'Activo' : 'Ver'}</span>
            </div>

            <div class="exercise-info">
              <div class="exercise-top-line">
                <span class="exercise-num">#0${idx + 1}</span>
                <span class="exercise-dose">${ex.dose}</span>
                ${ex.level ? `<span class="exercise-level-pill">${ex.level}</span>` : ''}
                ${showGentleTag ? `<span class="gentle-priority-pill">✓ Prioridad segura hoy</span>` : ''}
              </div>
              <h4 class="exercise-title">${ex.title}</h4>
              <p class="exercise-short-desc">${ex.desc}</p>
            </div>

            <span class="exercise-expand-indicator" aria-hidden="true">▼</span>
          </div>

          <div class="exercise-coach-drawer">
            <div class="coach-stage-wrap">
              <div class="coach-large-svg-box">
                ${renderExerciseSVG(ex.pose, { large: true, paused: isPaused, mode: state.selectedMode })}
              </div>
              <button type="button" class="set-check-btn" data-pause-pose="${exKey}">
                ${isPaused ? '▶ Reanudar imagen' : '⏸ Pausar imagen'}
              </button>
            </div>

            <div class="coach-details">
              <div class="coach-tip-box">
                <strong>Clave biomecánica:</strong> ${ex.tip}
              </div>

              <div class="coach-interactive-row">
                <div class="sets-tracker" aria-label="Marcar series realizadas">
                  ${[1, 2, 3]
                    .map(
                      (sNum) => `
                    <button type="button"
                            class="set-check-btn ${doneSets.includes(sNum) ? 'is-done' : ''}"
                            data-check-set="${exKey}:${sNum}">
                      ${doneSets.includes(sNum) ? '✓' : '○'} Serie ${sNum}
                    </button>
                  `
                    )
                    .join('')}
                </div>

                <button type="button"
                        class="timer-btn"
                        data-start-timer="${exKey}"
                        data-timer-sec="${ex.timerSec || 35}">
                  ⏱ Cronómetro ${ex.timerSec || 35}s
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const painBannerHtml =
    isRehab && painInfo
      ? `
        <div class="traffic-light-box ${painInfo.colorClass}" style="padding:10px 13px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong>${painInfo.dot} ${painInfo.title}</strong>
            <button type="button" class="pain-summary-chip" id="btn-reopen-paingate">Editar dolor / antecedentes</button>
          </div>
          <div style="margin-top:3px;font-size:0.79rem;">${painInfo.advice}</div>
          <div class="traffic-light-play-line">${painInfo.playDecision}</div>
          ${
            histMeta.advice
              ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(0,0,0,0.14);font-size:0.78rem;">
                   ${histMeta.advice}
                   ${partHist.note ? `<br/><em>Nota registrada: "${escapeHtml(partHist.note)}"</em>` : ''}
                 </div>`
              : ''
          }
        </div>
      `
      : '';

  const iceHeatBannerHtml = isRehab
    ? `
      <div class="ice-heat-simple-box">
        <div class="ice-heat-heading">🧊 ¿Me pongo Hielo o 🔥 Calor?</div>
        <div class="ice-heat-row">❄️ <strong>Golpe reciente o hinchazón (primeras 48 h):</strong> Hielo 10 a 12 min envuelto en toalla.</div>
        <div class="ice-heat-row">🔥 <strong>Rigidez o contractura de varios días:</strong> Calor tibio 15 min antes de tus ejercicios.</div>
      </div>
    `
    : '';

  const rehabFooterHtml = isRehab
    ? `
      <footer class="bc-supplements-footer">
        <p class="bc-supplements-title">
          🌿 Suplementos alimenticios sugeridos para apoyar esta rehabilitación y ayudar a que exista menos dolor:
        </p>
        <p class="bc-supplements-text">${part.supplements}</p>
        <p class="bc-medical-disclaimer">${MEDICAL_DISCLAIMER}</p>
      </footer>
      ${renderSponsorPlacementCard('rehabProduct')}
    `
    : renderSponsorPlacementCard('strengthProduct');

  const personalRoutineBanner = safePName
    ? `<div class="anatomy-summary-box" style="padding:9px 13px;margin-bottom:11px;font-size:0.82rem;">
         <strong>${isRehab ? '🩹' : '💪'} Rutina personalizada para ${safePName}:</strong> Marca cada serie conforme avances y apóyate en el cronómetro integrado.
       </div>`
    : '';

  dom.anatomySheetBody.innerHTML = `
    <div class="mode-tabs-bar">
      <button type="button" class="set-check-btn" id="btn-back-choice">← Opciones</button>

      <div class="mode-tabs-switch">
        <button type="button"
                class="mode-tab-btn ${isRehab ? 'active-rehab' : ''}"
                data-switch-mode="rehab">
          🩹 Rehabilitar (5)
        </button>
        <button type="button"
                class="mode-tab-btn ${!isRehab ? 'active-strength' : ''}"
                data-switch-mode="strength">
          💪 Fortalecer (${part.strengthen.length})
        </button>
      </div>
    </div>

    ${personalRoutineBanner}
    ${painBannerHtml}
    ${iceHeatBannerHtml}

    <div class="exercise-list ${isRehab ? 'mode-rehab' : 'mode-strength'}">
      ${cardsHtml}
    </div>

    ${rehabFooterHtml}
  `;

  bindAnatomySheetInteractions(part.id);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function bindAnatomySheetInteractions(partId) {
  document.getElementById('btn-back-choice')?.addEventListener('click', () => {
    stopActiveTimer();
    state.selectedMode = null;
    renderAnatomyModalBody();
  });

  document.getElementById('btn-reopen-paingate')?.addEventListener('click', () => {
    stopActiveTimer();
    state.draftPainScore = state.sessionPainByPart[partId] ?? 4;
    const savedHist = state.historyByPart[partId] || { type: 'ninguno', note: '' };
    state.draftHistoryType = savedHist.type || 'ninguno';
    state.draftHistoryNote = savedHist.note || '';
    state.selectedMode = 'pain_gate';
    renderAnatomyModalBody();
  });

  dom.anatomySheetBody.querySelectorAll('[data-switch-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActiveTimer();
      const next = btn.dataset.switchMode;
      if (next === 'rehab' && state.sessionPainByPart[partId] === undefined) {
        state.draftPainScore = 4;
        const savedHist = state.historyByPart[partId] || { type: 'ninguno', note: '' };
        state.draftHistoryType = savedHist.type || 'ninguno';
        state.draftHistoryNote = savedHist.note || '';
        state.selectedMode = 'pain_gate';
      } else {
        state.selectedMode = next;
      }
      state.expandedExerciseIdx = 0;
      renderAnatomyModalBody();
      dom.anatomySheetBody.scrollTop = 0;
    });
  });

  dom.anatomySheetBody.querySelectorAll('[data-toggle-ex]').forEach((header) => {
    header.addEventListener('click', () => {
      stopActiveTimer();
      const idx = Number(header.dataset.toggleEx);
      state.expandedExerciseIdx = state.expandedExerciseIdx === idx ? -1 : idx;
      renderAnatomyModalBody();
    });
  });

  dom.anatomySheetBody.querySelectorAll('[data-pause-pose]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.pausePose;
      state.pausedPoses[key] = !state.pausedPoses[key];
      renderAnatomyModalBody();
    });
  });

  dom.anatomySheetBody.querySelectorAll('[data-check-set]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const [exKey, sRaw] = btn.dataset.checkSet.split(':');
      const sNum = Number(sRaw);
      const curr = new Set(state.completedSets[exKey] || []);
      const wasChecked = curr.has(sNum);
      if (wasChecked) curr.delete(sNum);
      else curr.add(sNum);
      state.completedSets[exKey] = Array.from(curr);
      saveJson('bodychisp_sets_v1', state.completedSets);
      if (navigator.vibrate) navigator.vibrate(18);
      if (!wasChecked) {
        const pName = getPersonalName();
        if (curr.size >= 3) {
          showToast(
            pName
              ? `🎉 ¡Excelente trabajo, ${pName}! Completaste las 3 series`
              : '🎉 ¡Completaste las 3 series de este ejercicio!'
          );
        } else {
          showToast(
            pName
              ? `✓ ¡Muy bien, ${pName}! Serie ${sNum} completada`
              : `✓ Serie ${sNum} completada`
          );
        }
      }
      renderAnatomyModalBody();
    });
  });

  dom.anatomySheetBody.querySelectorAll('[data-start-timer]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleExerciseTimer(btn);
    });
  });

  dom.anatomySheetBody.querySelectorAll('[data-open-commercial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAnatomyModal();
      openCommercialModal();
    });
  });
}

/* ==========================================================================
   BITÁCORA OPCIONAL: CALENDARIO DE RACHAS Y GRÁFICA DE EVOLUCIÓN DEL DOLOR
   ========================================================================== */
function recordPainEntry(partId, dateStr, painVal) {
  const cleanPain = Math.min(10, Math.max(1, Number(painVal) || 1));
  const idx = state.painLogs.findIndex((e) => e.partId === partId && e.date === dateStr);
  if (idx >= 0) {
    state.painLogs[idx].pain = cleanPain;
  } else {
    state.painLogs.push({ partId, date: dateStr, pain: cleanPain });
  }
  state.painLogs.sort((a, b) => a.date.localeCompare(b.date));
  saveJson('bodychisp_pain_logs_v1', state.painLogs);
  updateJournalStreakBadge();
}

function computeStreakDays() {
  if (state.painLogs.length === 0) return 0;
  const uniqueDates = new Set(state.painLogs.map((l) => l.date));
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (uniqueDates.has(key)) {
      streak++;
    } else if (i > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function updateJournalStreakBadge() {
  const streak = computeStreakDays();
  if (streak > 0) {
    dom.journalStreakPill.textContent = `🔥${streak}`;
    dom.journalStreakPill.classList.remove('is-hidden');
  } else {
    dom.journalStreakPill.classList.add('is-hidden');
  }
}

function openBackLaminaModal() {
  if (!isUserRegistered()) {
    openFirstTimeRegistrationModal({
      zoneName: 'Lámina de 20 Ejercicios de Espalda',
      onComplete: () => openBackLaminaModal()
    });
    return;
  }

  trackBodyZoneOpened('Lámina 20 Ejercicios de Espalda');

  const laminaSrc = dom.preloadBackLamina?.getAttribute('src') || 'assets/lamina-ejercicios-espalda.jpg';
  const pName = getPersonalName();
  const greeting = pName ? `${pName}, aquí tienes tu guía visual · ` : '';
  dom.utilitySheetTitle.textContent = '📋 Ejercicios de Espalda (Baja y Media)';
  dom.utilitySheetSub.textContent = `${greeting}Lámina de 20 Ejercicios de Fortalecimiento y Estiramiento`;

  dom.utilitySheetBody.innerHTML = `
    <div class="lamina-toolbar">
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="set-check-btn is-done" data-lam-zoom="100">Ajustar (100%)</button>
        <button type="button" class="set-check-btn" data-lam-zoom="155">🔍 Acercar 150%</button>
        <button type="button" class="set-check-btn" data-lam-zoom="215">🔍 Detalle 215%</button>
      </div>
      <a href="${laminaSrc}"
         download="BodyChisp-20-Ejercicios-Espalda.jpg"
         class="bc-sponsor-cta"
         style="margin-top:0;">
        ⬇️ Guardar Lámina
      </a>
    </div>

    <div class="lamina-scroll-stage">
      <img id="lamina-live-img"
           src="${laminaSrc}"
           alt="Lámina de 20 Ejercicios para Espalda Baja y Media"
           class="lamina-chart-img" />
    </div>
  `;

  const imgEl = document.getElementById('lamina-live-img');
  const zoomBtns = dom.utilitySheetBody.querySelectorAll('[data-lam-zoom]');
  zoomBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pct = Number(btn.dataset.lamZoom);
      if (imgEl) imgEl.style.width = `${pct}%`;
      zoomBtns.forEach((b) => b.classList.toggle('is-done', b === btn));
    });
  });

  dom.utilityModal.classList.add('is-open');
}

function openJournalModal(preselectedPartId = null) {
  dom.utilitySheetTitle.textContent = state.userName
    ? `📈 Bitácora de ${state.userName}`
    : '📈 Bitácora Personal de Evolución';
  dom.utilitySheetSub.textContent = state.userName
    ? `Hola ${state.userName}, aquí llevamos tu calendario de constancia y la disminución de tu dolor`
    : 'Escribe tu nombre al inicio para personalizar tu seguimiento en BodyChisp';

  const defaultPart =
    preselectedPartId ||
    state.selectedPartId ||
    (state.painLogs.length ? state.painLogs[state.painLogs.length - 1].partId : 'zona_lumbar');

  renderJournalContent(defaultPart);
  dom.utilityModal.classList.add('is-open');
}

function renderJournalContent(activePartId) {
  const streak = computeStreakDays();
  const uniqueDaysCount = new Set(state.painLogs.map((l) => l.date)).size;
  const partLogs = state.painLogs
    .filter((l) => l.partId === activePartId)
    .sort((a, b) => a.date.localeCompare(b.date));

  let trendText = 'Sin datos';
  if (partLogs.length >= 2) {
    const first = partLogs[0].pain;
    const last = partLogs[partLogs.length - 1].pain;
    const diff = last - first;
    trendText = `${first}/10 → ${last}/10 (${diff <= 0 ? diff : `+${diff}`})`;
  } else if (partLogs.length === 1) {
    trendText = `${partLogs[0].pain}/10 inicial`;
  }

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const logByDateForPart = Object.fromEntries(partLogs.map((l) => [l.date, l.pain]));
  const anyLogDates = new Set(state.painLogs.map((l) => l.date));
  const calendarCells = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const pVal = logByDateForPart[iso];
    const hasAny = anyLogDates.has(iso);
    const dot =
      pVal !== undefined
        ? pVal <= 3
          ? `🟢 ${pVal}`
          : pVal <= 6
            ? `🟡 ${pVal}`
            : `🔴 ${pVal}`
        : hasAny
          ? '✓'
          : '·';

    calendarCells.push(`
      <div class="streak-day-cell ${hasAny ? 'has-log' : ''}" title="${iso}">
        <div style="opacity:0.7;">${dayNames[d.getDay()]}</div>
        <div>${d.getDate()}</div>
        <div style="margin-top:2px;">${dot}</div>
      </div>
    `);
  }

  const optionsHtml = ALL_ANATOMY.map(
    (p) => `<option value="${p.id}" ${p.id === activePartId ? 'selected' : ''}>${p.name}</option>`
  ).join('');

  const showNameForm = !state.userName || state.editingUserName;
  const userBannerHtml = showNameForm
    ? `
      <div class="anatomy-summary-box" style="border-color:var(--accent-rehab);background:rgba(28,110,122,0.1);">
        <strong style="display:block;margin-bottom:6px;">👋 ¿Cómo te llamas?</strong>
        <span style="font-size:0.8rem;display:block;margin-bottom:8px;">
          Escribe tu nombre para que BodyChisp se dirija a ti de forma personalizada en tu bitácora y rutinas:
        </span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input type="text"
                 id="inp-user-name"
                 class="bc-input"
                 style="flex:1;min-width:180px;"
                 value="${escapeAttr(state.userName)}"
                 placeholder="Escribe aquí tu nombre (ej. César, Ana...)" />
          <button type="button" id="btn-save-username" class="bc-primary-cta" style="padding:8px 18px;font-size:0.78rem;">
            Guardar mi nombre
          </button>
        </div>
      </div>
    `
    : `
      <div class="anatomy-summary-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;">
        <div>
          <strong>👋 ¡Hola, ${escapeHtml(state.userName)}!</strong>
          <span style="font-size:0.81rem;"> Qué gusto verte cuidando tu cuerpo hoy. Así va tu progreso:</span>
        </div>
        <button type="button" id="btn-edit-username" class="set-check-btn" style="font-size:0.72rem;">
          ✏️ Cambiar nombre
        </button>
      </div>
    `;

  dom.utilitySheetBody.innerHTML = `
    ${userBannerHtml}

    <div class="journal-kpi-grid">
      <div class="journal-kpi-card">
        <div class="journal-kpi-val">🔥 ${streak} ${streak === 1 ? 'día' : 'días'}</div>
        <div class="journal-kpi-lbl">Racha de ${state.userName ? escapeHtml(state.userName) : 'constancia'}</div>
      </div>
      <div class="journal-kpi-card">
        <div class="journal-kpi-val">${trendText}</div>
        <div class="journal-kpi-lbl">Evolución de esta zona</div>
      </div>
      <div class="journal-kpi-card">
        <div class="journal-kpi-val">📅 ${uniqueDaysCount}</div>
        <div class="journal-kpi-lbl">Días en calendario</div>
      </div>
    </div>

    <div class="journal-form-bar">
      <div>
        <label class="bc-field-label" for="j-part-select">Zona del cuerpo a graficar / registrar</label>
        <select id="j-part-select" class="bc-select">${optionsHtml}</select>
      </div>
      <div>
        <label class="bc-field-label" for="j-date-input">Fecha</label>
        <input type="date" id="j-date-input" class="bc-input" value="${todayIsoDate()}" />
      </div>
      <div>
        <label class="bc-field-label" for="j-pain-select">Dolor (1–10)</label>
        <select id="j-pain-select" class="bc-select">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
            .map((n) => `<option value="${n}" ${n === 3 ? 'selected' : ''}>${n} / 10</option>`)
            .join('')}
        </select>
      </div>
      <button type="button" id="btn-add-journal-entry" class="bc-primary-cta" style="padding:9px 16px;font-size:0.78rem;">
        + Guardar Día
      </button>
    </div>

    <div style="font-size:0.76rem;font-weight:700;margin-bottom:6px;color:var(--ink-secondary);">
      Calendario de últimos 14 días ${state.userName ? `de ${escapeHtml(state.userName)}` : ''} (${ANATOMY_BY_ID[activePartId]?.shortLabel || ''}):
    </div>
    <div class="streak-calendar-strip">
      ${calendarCells.join('')}
    </div>

    <div class="chart-card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
        <strong style="font-size:0.86rem;">
          Gráfica de evolución ${state.userName ? `de ${escapeHtml(state.userName)}` : ''} — ${ANATOMY_BY_ID[activePartId]?.shortLabel || ''}
        </strong>
        ${
          partLogs.length > 0
            ? `<button type="button" id="btn-clear-part-logs" class="set-check-btn" style="font-size:0.7rem;">Borrar registros de esta zona</button>`
            : ''
        }
      </div>
      ${renderPainEvolutionSVG(partLogs)}
    </div>
  `;

  const saveNameHandler = () => {
    const val = document.getElementById('inp-user-name')?.value.trim() || '';
    if (!val) {
      showToast('Escribe tu nombre primero');
      return;
    }
    state.userName = val;
    if (state.userProfile) {
      state.userProfile.name = val;
      state.userProfile.firstName = extractFirstName(val);
      saveJson('bodychisp_user_profile_v1', state.userProfile);
    }
    state.editingUserName = false;
    saveJson('bodychisp_username_v1', state.userName);
    syncUserNameUI();
    applyTransformAndBlur();
    dom.utilitySheetTitle.textContent = `📈 Bitácora de ${state.userName}`;
    dom.utilitySheetSub.textContent = `Hola ${state.userName}, aquí llevamos tu calendario de constancia y la disminución de tu dolor`;
    showToast(`👋 ¡Bienvenido(a), ${getPersonalName() || state.userName}!`);
    renderJournalContent(activePartId);
  };

  document.getElementById('btn-save-username')?.addEventListener('click', saveNameHandler);
  document.getElementById('inp-user-name')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveNameHandler();
  });

  document.getElementById('btn-edit-username')?.addEventListener('click', () => {
    state.editingUserName = true;
    renderJournalContent(activePartId);
  });

  document.getElementById('j-part-select')?.addEventListener('change', (e) => {
    renderJournalContent(e.target.value);
  });

  document.getElementById('btn-add-journal-entry')?.addEventListener('click', () => {
    const pId = document.getElementById('j-part-select').value;
    const dt = document.getElementById('j-date-input').value || todayIsoDate();
    const pn = Number(document.getElementById('j-pain-select').value);
    recordPainEntry(pId, dt, pn);
    showToast(
      state.userName
        ? `✓ ¡Muy bien, ${state.userName}! Día guardado en tu gráfica`
        : '✓ Registro guardado en tu calendario y gráfica'
    );
    renderJournalContent(pId);
  });

  document.getElementById('btn-clear-part-logs')?.addEventListener('click', () => {
    state.painLogs = state.painLogs.filter((l) => l.partId !== activePartId);
    saveJson('bodychisp_pain_logs_v1', state.painLogs);
    updateJournalStreakBadge();
    renderJournalContent(activePartId);
  });
}

function renderPainEvolutionSVG(logs) {
  if (!logs || logs.length === 0) {
    return `
      <div style="padding:22px 12px;text-align:center;font-size:0.82rem;color:var(--ink-muted);">
        Aún no hay puntos en esta zona. Elige fecha, nivel de dolor (1–10) y pulsa <strong>+ Guardar Día</strong> para ver cómo baja tu curva con el paso de los días.
      </div>
    `;
  }

  const W = 540;
  const H = 195;
  const padL = 36;
  const padR = 22;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yForPain = (p) => padT + ((10 - p) / 9) * plotH;
  const xForIdx = (i) =>
    logs.length === 1 ? padL + plotW / 2 : padL + (i / (logs.length - 1)) * plotW;

  const points = logs.map((entry, idx) => ({
    x: Number(xForIdx(idx).toFixed(1)),
    y: Number(yForPain(entry.pain).toFixed(1)),
    pain: entry.pain,
    shortDate: entry.date.slice(5).replace('-', '/')
  }));

  const polyPoints = points.map((pt) => `${pt.x},${pt.y}`).join(' ');
  const areaPoints = `${points[0].x},${padT + plotH} ${polyPoints} ${points[points.length - 1].x},${padT + plotH}`;

  return `
    <svg class="bc-pain-chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfica de evolución del dolor">
      <rect x="${padL}" y="${yForPain(10)}" width="${plotW}" height="${yForPain(6.5) - yForPain(10)}" fill="rgba(191,52,36,0.08)"/>
      <rect x="${padL}" y="${yForPain(6.5)}" width="${plotW}" height="${yForPain(3.5) - yForPain(6.5)}" fill="rgba(204,132,20,0.08)"/>
      <rect x="${padL}" y="${yForPain(3.5)}" width="${plotW}" height="${padT + plotH - yForPain(3.5)}" fill="rgba(31,138,91,0.09)"/>

      ${[10, 7, 4, 1]
        .map(
          (lvl) => `
            <line x1="${padL}" y1="${yForPain(lvl)}" x2="${W - padR}" y2="${yForPain(lvl)}" stroke="rgba(120,90,55,0.25)" stroke-dasharray="3 3"/>
            <text x="${padL - 8}" y="${yForPain(lvl) + 4}" text-anchor="end" font-size="10.5" fill="#6f5438" font-weight="700">${lvl}</text>
          `
        )
        .join('')}

      ${logs.length > 1 ? `<polygon points="${areaPoints}" fill="rgba(28,110,122,0.14)"/>` : ''}
      ${logs.length > 1 ? `<polyline points="${polyPoints}" fill="none" stroke="#1c6e7a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` : ''}

      ${points
        .map((pt) => {
          const fill = pt.pain <= 3 ? '#1f8a5b' : pt.pain <= 6 ? '#cc8414' : '#bf3424';
          return `
            <g>
              <circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="${fill}" stroke="#fff9eb" stroke-width="2"/>
              <text x="${pt.x}" y="${pt.y - 9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fill}">${pt.pain}</text>
              <text x="${pt.x}" y="${H - 10}" text-anchor="middle" font-size="9.5" fill="#6f5438">${pt.shortDate}</text>
            </g>
          `;
        })
        .join('')}
    </svg>
  `;
}

/* ==========================================================================
   PORTAL COMERCIAL: ENVÍO DIRECTO A jacecesarceballos@gmail.com Y PUBLICIDAD
   ========================================================================== */
function openCommercialModal() {
  const cfg = getEffectiveCommercial();
  dom.utilitySheetTitle.textContent = '💼 Publicidad, Patrocinios y Contacto';
  dom.utilitySheetSub.textContent =
    'Anuncia proteínas, suplementos, productos farmacéuticos o clínicas en BodyChisp';

  const pkgHtml = cfg.adPackages
    .map(
      (pkg) => `
        <div class="ad-pkg-card">
          <strong style="font-size:0.86rem;display:block;margin-bottom:4px;">${pkg.label}</strong>
          <span style="font-size:0.78rem;color:var(--ink-secondary);">${pkg.desc}</span>
        </div>
      `
    )
    .join('');

  dom.utilitySheetBody.innerHTML = `
    <div class="anatomy-summary-box">
      <strong>¿Deseas anunciar tu producto, marca o consultorio dentro de BodyChisp?</strong><br/>
      Contamos con espacios contextuales en las <strong>54 zonas anatómicas</strong> justo cuando el usuario consulta suplementos de rehabilitación o rutinas de fortalecimiento.
    </div>

    <div class="ad-packages-grid">
      ${pkgHtml}
    </div>

    <div class="ad-form-box">
      <h4 style="margin:0 0 10px;font-family:var(--font-display);font-size:0.95rem;">
        Enviar Propuesta Comercial Directa
      </h4>

      <div class="ad-form-grid">
        <div>
          <label class="bc-field-label" for="ad-brand-name">Tu Nombre / Marca o Empresa</label>
          <input type="text" id="ad-brand-name" class="bc-input" placeholder="Ej. Proteínas / Farmacia / Clínica" />
        </div>
        <div>
          <label class="bc-field-label" for="ad-sender-contact">Tu Teléfono o Correo para responderte</label>
          <input type="text" id="ad-sender-contact" class="bc-input" placeholder="Ej. 55 1234 5678 o marca@correo.com" />
        </div>
      </div>

      <div style="margin-bottom:10px;">
        <label class="bc-field-label" for="ad-pkg-select">Espacio que te interesa</label>
        <select id="ad-pkg-select" class="bc-select">
          ${cfg.adPackages.map((p) => `<option value="${p.label}">${p.label}</option>`).join('')}
        </select>
      </div>

      <div>
        <label class="bc-field-label" for="ad-msg-input">Producto o propuesta (proteína, suplemento, medicamento OTC, banner)</label>
        <input type="text" id="ad-msg-input" class="bc-input" placeholder="Hola, me interesa anunciar nuestro producto en BodyChisp..." />
      </div>

      <div class="ad-send-row">
        ${
          cfg.whatsappNumber
            ? `<button type="button" id="btn-ad-whatsapp" class="btn-whatsapp-send">📲 Contactar por WhatsApp Directo</button>`
            : ''
        }
        <button type="button" id="btn-ad-email-direct" class="btn-email-send">
          ✉️ Enviar a Correo (${cfg.contactEmail})
        </button>
        <button type="button" id="btn-ad-gmail-web" class="set-check-btn" style="padding:10px 15px;">
          📧 Enviar desde Gmail Web
        </button>
      </div>
      <p id="ad-dispatch-status" style="margin:8px 0 0;font-size:0.74rem;color:var(--accent-rehab);"></p>
    </div>

    <details style="margin-top:14px;font-size:0.8rem;">
      <summary style="cursor:pointer;font-weight:700;color:var(--ink-muted);">
        ⚙️ Configurar WhatsApp adicional o probar vista previa de anuncio (Propietario)
      </summary>
      <div class="anatomy-summary-box" style="margin-top:8px;margin-bottom:0;">
        <div class="ad-form-grid">
          <div>
            <label class="bc-field-label" for="cfg-owner-mail">Correo Receptor Activo</label>
            <input type="email" id="cfg-owner-mail" class="bc-input" value="${cfg.contactEmail}" />
          </div>
          <div>
            <label class="bc-field-label" for="cfg-owner-wa">WhatsApp Comercial Opcional (ej. 521...)</label>
            <input type="text" id="cfg-owner-wa" class="bc-input" value="${cfg.whatsappNumber || ''}" placeholder="5215512345678" />
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" id="btn-save-owner-cfg" class="set-check-btn is-done">Guardar contacto</button>
          <button type="button" id="btn-demo-live-ad" class="set-check-btn">
            ${cfg.placements.strengthProduct.isPlaceholder ? '👁️ Simular anuncio real de Proteína/Colágeno' : '↺ Volver a modo "Espacio Disponible"'}
          </button>
        </div>
      </div>
    </details>
  `;

  const collectForm = () => {
    const brand = document.getElementById('ad-brand-name')?.value.trim() || 'Interesado Comercial';
    const replyTo = document.getElementById('ad-sender-contact')?.value.trim() || 'No especificado';
    const pkg = document.getElementById('ad-pkg-select')?.value || 'Publicidad en BodyChisp';
    const msg =
      document.getElementById('ad-msg-input')?.value.trim() ||
      'Me gustaría conocer tarifas para anunciarme en BodyChisp.';
    const fullText = `Hola BodyChisp,\n\nMarca / Nombre: ${brand}\nContacto para respuesta: ${replyTo}\nEspacio de interés: ${pkg}\nMensaje: ${msg}`;
    return { brand, replyTo, pkg, msg, fullText };
  };

  document.getElementById('btn-ad-email-direct')?.addEventListener('click', async () => {
    const current = getEffectiveCommercial();
    const targetEmail = current.contactEmail; // jacecesarceballos@gmail.com
    const data = collectForm();
    const statusEl = document.getElementById('ad-dispatch-status');

    // Abrir cliente de correo nativo (celular o PC) dirigido directamente a jacecesarceballos@gmail.com
    const subject = encodeURIComponent(`Publicidad BodyChisp — ${data.brand}`);
    const body = encodeURIComponent(data.fullText);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    if (statusEl) {
      statusEl.textContent = `✓ Abriendo correo dirigido directamente a ${targetEmail}...`;
    }
  });

  document.getElementById('btn-ad-gmail-web')?.addEventListener('click', () => {
    const current = getEffectiveCommercial();
    const data = collectForm();
    const su = encodeURIComponent(`Publicidad BodyChisp — ${data.brand}`);
    const body = encodeURIComponent(data.fullText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(current.contactEmail)}&su=${su}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener');
  });

  document.getElementById('btn-ad-whatsapp')?.addEventListener('click', () => {
    const current = getEffectiveCommercial();
    const digits = String(current.whatsappNumber || '').replace(/\D/g, '');
    if (!digits) return;
    const data = collectForm();
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(data.fullText)}`, '_blank', 'noopener');
  });

  document.getElementById('btn-save-owner-cfg')?.addEventListener('click', () => {
    const wa = document.getElementById('cfg-owner-wa')?.value.trim() || '';
    const em = document.getElementById('cfg-owner-mail')?.value.trim() || 'jacecesarceballos@gmail.com';
    state.commercialOverride = {
      ...state.commercialOverride,
      whatsappNumber: wa,
      contactEmail: em
    };
    saveJson('bodychisp_commercial_v1', state.commercialOverride);
    showToast(`✓ Contacto actualizado (${em})`);
    openCommercialModal();
  });

  document.getElementById('btn-demo-live-ad')?.addEventListener('click', () => {
    const currentlyPlaceholder = cfg.placements.strengthProduct.isPlaceholder;
    if (currentlyPlaceholder) {
      state.commercialOverride = {
        ...state.commercialOverride,
        rehabProduct: {
          isPlaceholder: false,
          badge: 'Patrocinado · Salud Articular',
          brand: 'Colágeno BioVitruvio Plus',
          title: 'Colágeno Hidrolizado Tipo I y II + Vitamina C y Magnesio',
          description:
            'Fórmula especializada para recuperación de tendones y ligamentos con 15% de descuento usando el código BODYCHISP.',
          ctaText: '🛒 Ver oferta del patrocinador →',
          externalUrl: ''
        },
        strengthProduct: {
          isPlaceholder: false,
          badge: 'Patrocinado · Nutrición Deportiva',
          brand: 'Whey Isolate Gold 100%',
          title: 'Proteína Aislada + Creatina Monohidratada para Fuerza Muscular',
          description:
            '27 g de proteína pura por porción para acelerar tu fortalecimiento muscular. Envío a todo el país.',
          ctaText: '💪 Ver proteína patrocinada →',
          externalUrl: ''
        }
      };
      showToast('👁️ Ejemplo de anuncios reales activado');
    } else {
      delete state.commercialOverride.rehabProduct;
      delete state.commercialOverride.strengthProduct;
      showToast('↺ Espacios devueltos a "Anúnciate aquí"');
    }
    saveJson('bodychisp_commercial_v1', state.commercialOverride);
    openCommercialModal();
  });

  dom.utilityModal.classList.add('is-open');
}

/* ==========================================================================
   CRONÓMETRO INTERACTIVO CON CHIME SUAVE
   ========================================================================== */
function toggleExerciseTimer(btn) {
  const totalSec = Number(btn.dataset.timerSec) || 35;

  if (state.activeTimer && state.activeTimer.btn === btn) {
    stopActiveTimer();
    btn.textContent = `⏱ Cronómetro ${totalSec}s`;
    return;
  }

  stopActiveTimer();
  let remaining = totalSec;
  btn.classList.add('is-running');
  btn.textContent = `⏹ ${remaining}s restantes`;

  const intervalId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      stopActiveTimer();
      btn.textContent = `✓ ¡Tiempo cumplido! (${totalSec}s)`;
      playGentleChime();
      if (navigator.vibrate) navigator.vibrate([70, 50, 90]);
      showToast(
        state.userName
          ? `¡Excelente serie completada, ${state.userName}!`
          : '¡Serie completada con éxito!'
      );
    } else {
      btn.textContent = `⏹ ${remaining}s restantes`;
    }
  }, 1000);

  state.activeTimer = { btn, intervalId, totalSec };
}

function stopActiveTimer() {
  if (state.activeTimer) {
    clearInterval(state.activeTimer.intervalId);
    if (state.activeTimer.btn) {
      state.activeTimer.btn.classList.remove('is-running');
    }
    state.activeTimer = null;
  }
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [528, 660].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.45);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.48);
    });
  } catch {
    /* ignore audio errors */
  }
}

/* ==========================================================================
   MI PLAN GUARDADO, BUSCADOR (54 ZONAS), WHATSAPP Y CÓDIGO QR PÚBLICO HTTPS
   ========================================================================== */
const PUBLIC_WEB_URL = 'https://chispippen.github.io/bodychisp/';
const PUBLIC_DOWNLOAD_URL = 'https://chispippen.github.io/bodychisp/descargar.html';

function getPublicShareUrl() {
  if (window.location.protocol === 'https:') {
    const clean = window.location.href.split(/[?#]/)[0];
    return clean.replace(/\/(index|descargar)\.html$/, '/').replace(/\/?$/, '/');
  }
  return PUBLIC_WEB_URL;
}

function getPublicDownloadUrl() {
  if (window.location.protocol === 'https:') {
    const clean = window.location.href.split(/[?#]/)[0];
    const base = clean.replace(/\/(index|descargar)\.html$/, '').replace(/\/$/, '');
    return `${base}/descargar.html`;
  }
  return PUBLIC_DOWNLOAD_URL;
}

function getDirectInstallShareUrl() {
  return `${getPublicShareUrl()}?install=1`;
}

function shareViaWhatsApp() {
  const directInstallUrl = getDirectInstallShareUrl();
  const msg = `BodyChisp\n${directInstallUrl}`;
  window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

async function sharePublicAppLink() {
  const shareUrl = getPublicShareUrl();
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      copied = true;
    }
  } catch {
    /* fallback below */
  }
  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.readOnly = true;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, shareUrl.length);
      document.execCommand('copy');
      document.body.removeChild(ta);
      copied = true;
    } catch {
      /* ignore */
    }
  }

  const lbl = document.getElementById('cover-share-link-label');
  if (lbl) {
    lbl.textContent = '✓ ¡Link copiado!';
    setTimeout(() => {
      lbl.textContent = 'Copiar link para compartir';
    }, 2400);
  }
  showToast(`🔗 Link copiado: ${shareUrl}`);

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'BodyChisp · Rehabilitar y Fortalecer tu Cuerpo',
        text: '¿Quieres rehabilitar o fortalecer alguna parte de tu cuerpo? Esta app gratuita te enseña cómo:',
        url: shareUrl
      });
    } catch {
      /* usuario cerró el menú nativo; el link ya quedó copiado */
    }
  }
}

async function triggerUniversalShare() {
  const directInstallUrl = getDirectInstallShareUrl();
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'BodyChisp · Agregar directo al Celular',
        text: '📲 Toca este link directo para abrir y agregar BodyChisp fácil a la pantalla de tu celular:',
        url: directInstallUrl
      });
      return;
    } catch {
      /* usuario cerró el menú nativo */
    }
  }
  openPhoneModal();
}

function toggleSavePlan() {
  if (!state.selectedPartId) return;
  const idx = state.savedPlan.indexOf(state.selectedPartId);
  if (idx >= 0) {
    state.savedPlan.splice(idx, 1);
    showToast('Zona removida de Mi Plan');
  } else {
    state.savedPlan.push(state.selectedPartId);
    showToast('⭐ Zona guardada en Mi Plan');
  }
  saveJson('bodychisp_plan_v1', state.savedPlan);
  updatePlanBadge();
  syncSaveStarButton();
}

function updatePlanBadge() {
  dom.planCountBadge.textContent = String(state.savedPlan.length);
}

function syncSaveStarButton() {
  const isSaved = state.savedPlan.includes(state.selectedPartId);
  dom.btnSavePlan.classList.toggle('is-saved', isSaved);
  dom.btnSavePlan.title = isSaved ? 'Quitar de Mi Plan' : 'Guardar en Mi Plan';
}

function openSearchModal() {
  const pName = getPersonalName();
  dom.utilitySheetTitle.textContent = pName
    ? `🔍 ${pName}, busca tu músculo o ligamento`
    : 'Buscar Músculo o Ligamento';
  dom.utilitySheetSub.textContent = `${ALL_ANATOMY.length} estructuras anatómicas · Incluye todos los ligamentos del brazo y espalda`;

  dom.utilitySheetBody.innerHTML = `
    <div class="search-input-wrap">
      <input type="search"
             id="bc-search-field"
             class="bc-search-input"
             placeholder="Ej. Ligamento anular, TFCC, coracoclavicular, ciática, cuadrado lumbar, LCA..." />
    </div>
    <div id="bc-search-results" class="search-results-grid"></div>
  `;

  const input = document.getElementById('bc-search-field');
  const resultsBox = document.getElementById('bc-search-results');

  const renderList = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = ALL_ANATOMY.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q) ||
        item.commonInjuries.toLowerCase().includes(q)
      );
    });

    resultsBox.innerHTML = matches
      .map(
        (item) => `
          <button type="button" class="search-result-btn" data-jump-part="${item.id}">
            <span class="tissue-badge type-${item.category}" style="margin-bottom:5px;">${item.typeLabel}</span>
            <strong style="font-size:0.9rem;">${item.name}</strong>
            <span style="font-size:0.76rem;color:var(--ink-muted);margin-top:3px;">${item.commonInjuries}</span>
          </button>
        `
      )
      .join('');

    resultsBox.querySelectorAll('[data-jump-part]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jumpPart;
        dom.utilityModal.classList.remove('is-open');
        focusAndOpenPart(id);
      });
    });
  };

  renderList();
  input.addEventListener('input', () => renderList(input.value));
  dom.utilityModal.classList.add('is-open');
  setTimeout(() => input.focus(), 80);
}

function focusAndOpenPart(partId) {
  if (state.screen !== 'explorer') enterExplorer();
  const frontalHit = FRONTAL_PINS.find((p) => p.id === partId);
  const posteriorHit = POSTERIOR_PINS.find((p) => p.id === partId);

  const pickZoom = (hit) => (hit?.tier === 'deep' ? 3.25 : 2.75);

  if (frontalHit && state.view === 'frontal') {
    animateCameraTo(pickZoom(frontalHit), frontalHit.px, frontalHit.py);
  } else if (posteriorHit && state.view === 'posterior') {
    animateCameraTo(pickZoom(posteriorHit), posteriorHit.px, posteriorHit.py);
  } else if (frontalHit) {
    switchBodyView('frontal');
    animateCameraTo(pickZoom(frontalHit), frontalHit.px, frontalHit.py);
  } else if (posteriorHit) {
    switchBodyView('posterior');
    animateCameraTo(pickZoom(posteriorHit), posteriorHit.px, posteriorHit.py);
  }
  setTimeout(() => openAnatomyModal(partId, null), 370);
}

function openPlanModal() {
  const pName = getPersonalName();
  dom.utilitySheetTitle.textContent = pName
    ? `⭐ Plan Activo de ${pName}`
    : '⭐ Mi Plan Activo en BodyChisp';
  dom.utilitySheetSub.textContent = 'Tus zonas guardadas para rehabilitar o fortalecer a diario';

  if (state.savedPlan.length === 0) {
    dom.utilitySheetBody.innerHTML = `
      <div class="anatomy-summary-box" style="text-align:center;padding:24px;">
        <p style="margin:0 0 10px;font-size:0.95rem;">
          <strong>${pName ? `${escapeHtml(pName)}, aún` : 'Aún'} no tienes partes del cuerpo guardadas en tu plan.</strong>
        </p>
        <p style="margin:0;font-size:0.84rem;">
          Haz zoom sobre el Hombre de Vitruvio, toca cualquier músculo o ligamento y pulsa la estrella <strong>⭐</strong> para guardarlo aquí.
        </p>
      </div>
    `;
  } else {
    const itemsHtml = state.savedPlan
      .map((id) => ANATOMY_BY_ID[id])
      .filter(Boolean)
      .map(
        (item) => `
          <div class="search-result-btn" style="cursor:default;">
            <span class="tissue-badge type-${item.category}" style="margin-bottom:6px;">${item.typeLabel}</span>
            <strong style="font-size:0.95rem;margin-bottom:8px;">${item.name}</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;">
              <button type="button" class="set-check-btn" data-plan-go="${item.id}:rehab" style="border-color:#1c6e7a;color:#1c6e7a;">
                🩹 Rehabilitar (5)
              </button>
              <button type="button" class="set-check-btn" data-plan-go="${item.id}:strength" style="border-color:#b63d28;color:#b63d28;">
                💪 Fortalecer (${item.strengthen.length})
              </button>
            </div>
          </div>
        `
      )
      .join('');

    dom.utilitySheetBody.innerHTML = `<div class="search-results-grid">${itemsHtml}</div>`;
    dom.utilitySheetBody.querySelectorAll('[data-plan-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [id, mode] = btn.dataset.planGo.split(':');
        dom.utilityModal.classList.remove('is-open');
        if (state.screen !== 'explorer') enterExplorer();
        openAnatomyModal(id, mode);
      });
    });
  }

  dom.utilityModal.classList.add('is-open');
}

function openPhoneModal({ autoFromLink = false } = {}) {
  state.activeUtilityView = 'phone';
  dom.utilitySheetTitle.textContent = autoFromLink
    ? '📲 Agregar BodyChisp a tu Celular Ahora'
    : '📲 Compartir o Agregar BodyChisp Fácil al Celular';
  dom.utilitySheetSub.textContent =
    'Sin hacer el proceso complicado de siempre: agrégala en 1 paso o envía el link de instalación directa';

  const publicUrl = getPublicShareUrl();
  const directInstallUrl = getDirectInstallShareUrl();
  const publicDlUrl = `${getPublicDownloadUrl()}?install=1`;
  const qrVisualHtml = renderQrSvg(directInstallUrl, 206);

  const canPromptNative = Boolean(state.deferredInstallPrompt);
  const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent || '');

  dom.utilitySheetBody.innerHTML = `
    <div class="phone-modal-grid">
      <div class="qr-frame" style="text-align:center;">
        <div style="font-family:var(--font-serif);font-size:0.86rem;font-weight:700;color:#1b1209;line-height:1.28;margin-bottom:6px;max-width:216px;">
          ¿Quieres rehabilitar o fortalecer alguna parte de tu cuerpo?<br/>
          <span style="color:#9e6616;">Esta app te enseña cómo</span>
        </div>
        ${qrVisualHtml}
        <span class="qr-url-pill" style="background:#e9f7ef;color:#146c3b;border:1px solid #82d9a8;font-weight:800;">✓ Código QR 100% Confiable y Gratis</span>
      </div>

      <div>
        ${
          canPromptNative
            ? `<button type="button" id="btn-trigger-pwa-install" class="cover-easy-install-btn" style="margin-bottom:10px;max-width:100%;">
                 <span>⬇️</span>
                 <span>Instalar BodyChisp en mi Celular Ahora (1 Toque)</span>
               </button>`
            : isIOS
              ? `<button type="button" id="btn-highlight-ios-direct" class="cover-easy-install-btn" style="margin-bottom:10px;max-width:100%;">
                   <span>🍎</span>
                   <span>Mostrar Flecha Rápida en Safari (Compartir ⬆️ → Agregar a inicio ➕)</span>
                 </button>`
              : `<a href="${publicDlUrl}" id="btn-quick-dl-page" class="cover-easy-install-btn" style="margin-bottom:10px;max-width:100%;text-decoration:none;">
                   <span>📲</span>
                   <span>Abrir Instalador Rápido para Celular (1 Paso)</span>
                 </a>`
        }

        <button type="button"
                id="btn-modal-native-easy-share"
                class="easy-share-native-btn"
                style="margin-bottom:10px;">
          <span>📤</span>
          <span>Compartir Link Directo para Agregar al Celular</span>
        </button>

        <button type="button"
                id="btn-modal-wa-share"
                class="cover-whatsapp-btn"
                style="max-width:100%;margin-bottom:10px;">
          <span>💬</span>
          <span>Enviar Instalación Directa por WhatsApp</span>
        </button>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <button type="button" id="btn-copy-public-url" class="set-check-btn" style="flex:1;padding:9px 12px;">
            📋 Copiar Link Directo (?install=1)
          </button>
          <a href="${publicUrl}assets/qr-cartel-bodychisp.png"
             download="QR-BodyChisp-Promocional.png"
             target="_blank"
             rel="noopener noreferrer"
             class="set-check-btn"
             style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;border-color:#b88433;font-weight:700;">
            🖼️ Cartel QR Individual
          </a>
          <a href="${publicUrl}assets/lamina-12-anuncios-qr-carta.pdf"
             download="Lamina-12-Anuncios-QR-BodyChisp-Carta.pdf"
             target="_blank"
             rel="noopener noreferrer"
             class="set-check-btn"
             style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;border-color:#157343;color:#157343;font-weight:700;">
            ✂️ PDF 12 Anuncios (Carta)
          </a>
        </div>

        <div class="anatomy-summary-box" style="margin-bottom:0;">
          <strong>⚡ Así funciona el Link Directo sin pasos complicados:</strong>
          <ul class="phone-steps-list" style="margin:6px 0 0;padding-left:18px;">
            <li><strong>En Android / Chrome:</strong> Al tocar el botón dorado se instala directo en <strong>1 toque</strong> sin entrar a ningún menú.</li>
            <li><strong>Al compartirlo:</strong> Quien reciba tu link <code>?install=1</code> verá esta tarjeta abierta automáticamente lista para tocar <strong>Agregar a inicio</strong>.</li>
            <li><strong>En iPhone (Safari):</strong> Solo toca abajo <strong>Compartir ⬆️ → Agregar a inicio ➕</strong> y queda el ícono dorado listo.</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-trigger-pwa-install')?.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    const choice = await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    if (choice?.outcome === 'accepted') {
      dom.utilityModal.classList.remove('is-open');
      showToast('🎉 ¡BodyChisp agregada a la pantalla de tu celular!');
    } else {
      openPhoneModal({ autoFromLink });
    }
  });

  document.getElementById('btn-highlight-ios-direct')?.addEventListener('click', () => {
    dom.utilityModal.classList.remove('is-open');
    const iphoneBanner = document.getElementById('iphone-install-banner');
    if (iphoneBanner) {
      iphoneBanner.classList.remove('is-hidden');
    }
    showToast('👇 Toca abajo en Safari: Compartir ⬆️ → Agregar a inicio ➕');
  });

  document.getElementById('btn-modal-native-easy-share')?.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'BodyChisp · Agregar directo al Celular',
          text: '📲 Toca este enlace directo para agregar BodyChisp fácilmente a tu celular:',
          url: directInstallUrl
        });
        return;
      } catch {
        /* usuario canceló share sheet */
      }
    }
    try {
      await navigator.clipboard.writeText(directInstallUrl);
      showToast('✓ ¡Link de instalación directa copiado! Pégalo donde quieras');
    } catch {
      shareViaWhatsApp();
    }
  });

  document.getElementById('btn-modal-wa-share')?.addEventListener('click', shareViaWhatsApp);

  document.getElementById('btn-copy-public-url')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(directInstallUrl);
      showToast('✓ ¡Link de instalación directa copiado!');
    } catch {
      showToast(`Link: ${publicUrl}`);
    }
  });

  dom.utilityModal.classList.add('is-open');
}

/* ==========================================================================
   APARTADO PRIVADO DEL ADMINISTRADOR: DIAGNÓSTICO DE USUARIOS E INGRESOS
   (Cifrado con llave privada RSA-2048 protegida por PIN exclusivo de César)
   ========================================================================== */
async function openAdminDiagnosticModal() {
  state.activeUtilityView = 'admin';
  dom.utilitySheetTitle.textContent = '🔐 Diagnóstico Exclusivo del Administrador';
  dom.utilitySheetSub.textContent =
    'Control privado de usuarios registrados, ingresos totales, dispositivos y zonas consultadas';
  dom.utilityModal.classList.add('is-open');

  if (!state.adminPrivateKey) {
    state.adminPrivateKey = await tryAutoUnlockRememberedAdmin();
  }

  if (!state.adminPrivateKey) {
    renderAdminLockedView();
    return;
  }

  await refreshAndRenderAdminDashboard();
}

function renderAdminLockedView(errorMsg = '') {
  dom.utilitySheetBody.innerHTML = `
    <form id="bc-admin-unlock-form" class="admin-lock-card" novalidate>
      <div style="font-size:2rem;margin-bottom:6px;">🔐</div>
      <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.05rem;">
        Acceso Restringido al Administrador
      </h3>
      <p style="margin:0 0 14px;font-size:0.82rem;color:var(--ink-secondary);line-height:1.46;">
        Este diagnóstico está cifrado y <strong>solo puede abrirse por el administrador de BodyChisp</strong> ingresando su PIN privado.
      </p>

      ${errorMsg ? `<div class="reg-error-msg" style="text-align:left;">${escapeHtml(errorMsg)}</div>` : ''}

      <div class="reg-field-group" style="text-align:left;">
        <label class="bc-field-label" for="inp-admin-pin">🔑 PIN Privado de Administrador</label>
        <input type="password"
               id="inp-admin-pin"
               class="bc-input"
               inputmode="numeric"
               autocomplete="current-password"
               placeholder="Ingresa tu PIN de 6 dígitos"
               required />
      </div>

      <label class="pain-save-check-label" style="justify-content:center;margin-bottom:12px;">
        <input type="checkbox" id="chk-remember-admin" checked />
        <span>Recordar mi acceso de Administrador en este celular / PC</span>
      </label>

      <button type="submit" id="btn-submit-admin-pin" class="bc-primary-cta" style="width:100%;justify-content:center;">
        🔓 Abrir mi Diagnóstico de Usuarios →
      </button>
    </form>
  `;

  const form = document.getElementById('bc-admin-unlock-form');
  const pinInput = document.getElementById('inp-admin-pin');
  setTimeout(() => pinInput?.focus(), 80);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pin = pinInput?.value || '';
    const remember = Boolean(document.getElementById('chk-remember-admin')?.checked);
    const btn = document.getElementById('btn-submit-admin-pin');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Descifrando bóveda...';
    }
    try {
      state.adminPrivateKey = await unlockAdminPrivateKey(pin, remember);
      await refreshAndRenderAdminDashboard();
    } catch (err) {
      renderAdminLockedView(err.message || 'PIN de Administrador incorrecto.');
    }
  });
}

async function refreshAndRenderAdminDashboard() {
  dom.utilitySheetBody.innerHTML = `
    <div class="anatomy-summary-box" style="text-align:center;padding:24px;">
      <strong>🔄 Sincronizando y descifrando diagnóstico en tiempo real...</strong>
      <div style="margin-top:6px;font-size:0.8rem;color:var(--ink-muted);">
        Consultando registros históricos y entradas en vivo desde celulares y computadoras.
      </div>
    </div>
  `;

  const diag = await loadFullAdminDiagnostics(state.adminPrivateKey);
  state.adminDiagnosticsCache = diag;
  renderAdminUnlockedView(diag);
}

function renderAdminUnlockedView(diag, filterQuery = '') {
  const maxBar = Math.max(1, ...diag.dailySeries.map((d) => d.visits));
  const barsHtml = diag.dailySeries
    .map((d) => {
      const hPct = Math.max(6, Math.round((d.visits / maxBar) * 86));
      return `
        <div class="admin-bar-col" title="${d.date}: ${d.visits} ingresos · ${d.registrations} nuevos registrados">
          <span class="admin-bar-val">${d.visits || ''}</span>
          <div class="admin-bar-fill" style="height:${hPct}px;opacity:${d.visits ? 1 : 0.24};"></div>
          <span class="admin-bar-lbl">${d.label}</span>
        </div>
      `;
    })
    .join('');

  const totalDev = Math.max(
    1,
    diag.deviceCounts.iphone + diag.deviceCounts.android + diag.deviceCounts.desktop
  );
  const pctIphone = Math.round((diag.deviceCounts.iphone / totalDev) * 100);
  const pctAndroid = Math.round((diag.deviceCounts.android / totalDev) * 100);
  const pctDesktop = Math.round((diag.deviceCounts.desktop / totalDev) * 100);

  const zonesHtml =
    diag.topZones.length === 0
      ? `<div style="font-size:0.79rem;color:var(--ink-muted);">Aparecerán aquí conforme los usuarios toquen músculos y ligamentos.</div>`
      : diag.topZones
          .map(
            (z) => `
              <div class="admin-zone-row">
                <div class="admin-zone-head">
                  <span>${escapeHtml(z.name)}</span>
                  <strong>${z.count}</strong>
                </div>
                <div class="admin-zone-track">
                  <div class="admin-zone-fill" style="width:${z.pct}%;"></div>
                </div>
              </div>
            `
          )
          .join('');

  const q = filterQuery.trim().toLowerCase();
  const filteredUsers = diag.usersList.filter((u) => {
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q) ||
      (u.dev || '').toLowerCase().includes(q) ||
      (u.zones || []).some((z) => z.toLowerCase().includes(q))
    );
  });

  const usersHtml =
    filteredUsers.length === 0
      ? `
        <div class="anatomy-summary-box" style="text-align:center;margin-bottom:0;">
          ${
            diag.usersList.length === 0
              ? 'Aún no hay personas registradas en este corte. En cuanto alguien toque una zona del cuerpo y escriba su Nombre y Teléfono, aparecerá aquí al instante.'
              : 'Ningún usuario coincide con esa búsqueda.'
          }
        </div>
      `
      : filteredUsers
          .map((u) => {
            const firstStr = new Date(u.firstTs).toLocaleString('es-MX', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit'
            });
            const lastStr = new Date(u.lastTs).toLocaleString('es-MX', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit'
            });
            const zonesText =
              u.zones && u.zones.length > 0
                ? u.zones.map((z) => escapeHtml(z)).join(' · ')
                : 'Exploración general';
            const waText = encodeURIComponent(
              `Hola ${extractFirstName(u.name)}, gracias por utilizar BodyChisp. ¿Cómo vas con tus ejercicios?`
            );
            return `
              <div class="admin-user-row">
                <div class="admin-user-top">
                  <div>
                    <strong style="font-size:0.94rem;">👤 ${escapeHtml(u.name)}</strong>
                    <span class="tissue-badge type-ligamento" style="margin-left:6px;">${escapeHtml(u.dev || 'Móvil')}</span>
                    <span class="tissue-badge type-musculo" style="margin-left:4px;">${u.visits} ${u.visits === 1 ? 'ingreso' : 'ingresos'}</span>
                  </div>
                  ${
                    u.waPhone
                      ? `<a href="https://wa.me/${escapeAttr(u.waPhone)}?text=${waText}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="admin-wa-link">
                           💬 ${escapeHtml(u.phone)}
                         </a>`
                      : `<span style="font-size:0.8rem;font-weight:700;">📱 ${escapeHtml(u.phone)}</span>`
                  }
                </div>
                <div style="font-size:0.74rem;color:var(--ink-secondary);">
                  <strong>Zonas consultadas:</strong> ${zonesText}
                </div>
                <div style="font-size:0.7rem;color:var(--ink-muted);">
                  Primer registro: ${firstStr} · Última entrada: ${lastStr}
                </div>
              </div>
            `;
          })
          .join('');

  const syncTime = diag.fetchedAt.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  dom.utilitySheetBody.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <span style="font-size:0.75rem;color:var(--ink-muted);">
        🟢 Actualizado en vivo: <strong>${syncTime}</strong>
      </span>
      <div style="display:flex;gap:7px;flex-wrap:wrap;">
        <button type="button" id="btn-admin-refresh" class="set-check-btn">🔄 Actualizar en Vivo</button>
        <button type="button" id="btn-admin-export-csv" class="bc-sponsor-cta" style="margin-top:0;">📥 Descargar Excel (.CSV)</button>
        <button type="button" id="btn-admin-lock" class="set-check-btn" title="Cerrar sesión de Administrador en este dispositivo">🔒 Bloquear</button>
      </div>
    </div>

    <div class="admin-kpi-grid">
      <div class="admin-kpi-card">
        <div class="admin-kpi-num">${diag.totalRegisteredUsers}</div>
        <div class="admin-kpi-title">👥 Usuarios Registrados</div>
        <div class="admin-kpi-sub">+${diag.newUsersToday} registrados hoy</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-num">${diag.totalVisits}</div>
        <div class="admin-kpi-title">🚪 Ingresos Totales</div>
        <div class="admin-kpi-sub">${diag.visitsToday} ingresos hoy</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-num">${diag.totalUniqueDevices}</div>
        <div class="admin-kpi-title">📱 Dispositivos Únicos</div>
        <div class="admin-kpi-sub">${diag.conversionRate}% dejaron Nombre y Tel.</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-num">${diag.returningUsersCount}</div>
        <div class="admin-kpi-title">🔁 Usuarios Recurrentes</div>
        <div class="admin-kpi-sub">Entraron 2 o más veces</div>
      </div>
    </div>

    <div class="admin-section-card">
      <h4 class="admin-section-title">
        <span>📈 Ingresos Diarios a BodyChisp (Últimos 14 Días)</span>
      </h4>
      <div class="admin-bars-stage">
        ${barsHtml}
      </div>
    </div>

    <div class="admin-two-col">
      <div class="admin-section-card" style="margin-bottom:0;">
        <h4 class="admin-section-title">📱 Dispositivos que Ingresan</h4>
        <div class="admin-zone-row">
          <div class="admin-zone-head"><span>🍎 iPhone / iPad</span><strong>${diag.deviceCounts.iphone} (${pctIphone}%)</strong></div>
          <div class="admin-zone-track"><div class="admin-zone-fill" style="width:${Math.max(6, pctIphone)}%;"></div></div>
        </div>
        <div class="admin-zone-row">
          <div class="admin-zone-head"><span>🤖 Android</span><strong>${diag.deviceCounts.android} (${pctAndroid}%)</strong></div>
          <div class="admin-zone-track"><div class="admin-zone-fill" style="width:${Math.max(6, pctAndroid)}%;background:linear-gradient(90deg,#1e874b,#34c772);"></div></div>
        </div>
        <div class="admin-zone-row" style="margin-bottom:0;">
          <div class="admin-zone-head"><span>💻 Computadora</span><strong>${diag.deviceCounts.desktop} (${pctDesktop}%)</strong></div>
          <div class="admin-zone-track"><div class="admin-zone-fill" style="width:${Math.max(6, pctDesktop)}%;background:linear-gradient(90deg,#b87e28,#e0ae58);"></div></div>
        </div>
      </div>

      <div class="admin-section-card" style="margin-bottom:0;">
        <h4 class="admin-section-title">🦴 Partes del Cuerpo Más Consultadas</h4>
        ${zonesHtml}
      </div>
    </div>

    <div class="admin-section-card" style="margin-bottom:0;">
      <div class="admin-section-title">
        <span>📋 Personas Registradas (${diag.usersList.length})</span>
      </div>
      <div style="margin-bottom:10px;">
        <input type="search"
               id="inp-admin-user-filter"
               class="bc-input"
               value="${escapeAttr(filterQuery)}"
               placeholder="Buscar por nombre, teléfono, iPhone/Android o parte del cuerpo..." />
      </div>
      <div id="admin-users-list-box">
        ${usersHtml}
      </div>
    </div>
  `;

  document.getElementById('btn-admin-refresh')?.addEventListener('click', () => {
    refreshAndRenderAdminDashboard();
  });

  document.getElementById('btn-admin-export-csv')?.addEventListener('click', () => {
    downloadAdminCsv(diag);
    showToast('📥 Archivo Excel (.CSV) descargado');
  });

  document.getElementById('btn-admin-lock')?.addEventListener('click', () => {
    lockAdminSession();
    state.adminPrivateKey = null;
    state.adminDiagnosticsCache = null;
    renderAdminLockedView();
    showToast('🔒 Diagnóstico de Administrador bloqueado');
  });

  const searchInp = document.getElementById('inp-admin-user-filter');
  searchInp?.addEventListener('input', () => {
    const pos = searchInp.selectionStart;
    renderAdminUnlockedView(diag, searchInp.value);
    const nextInp = document.getElementById('inp-admin-user-filter');
    if (nextInp) {
      nextInp.focus();
      try {
        nextInp.setSelectionRange(pos, pos);
      } catch {}
    }
  });
}

async function detectNetworkInfo() {
  try {
    const res = await fetch('/api/info', { cache: 'no-store' });
    if (res.ok) {
      const info = await res.json();
      if (info && info.lanUrl) {
        state.lanUrl = info.lanUrl;
      }
    }
  } catch {
    /* modo archivo portable o GitHub Pages */
  }
}

function registerServiceWorker() {
  if ('caches' in window) {
    window.caches
      .keys()
      .then((keys) => {
        keys.filter((k) => k !== 'bodychisp-codex-v15').forEach((k) => window.caches.delete(k));
      })
      .catch(() => {});
  }

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !swReloading) {
        swReloading = true;
        window.location.reload();
      }
    });

    navigator.serviceWorker
      .register('./sw.js?v=15', { updateViaCache: 'none' })
      .then((reg) => reg.update())
      .catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    if (dom.utilityModal.classList.contains('is-open') && state.activeUtilityView === 'phone') {
      openPhoneModal();
    }
  });

  // Mostrar guía automática flotante si se abre en Safari de iPhone y aún no está agregada a Inicio
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/i.test(ua);
  const isStandalone =
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches;

  const iphoneBanner = document.getElementById('iphone-install-banner');
  if (isIOS && !isStandalone && iphoneBanner) {
    iphoneBanner.classList.remove('is-hidden');
    document.getElementById('btn-dismiss-iphone-banner')?.addEventListener('click', () => {
      iphoneBanner.classList.add('is-hidden');
    });
  }
}

/* ==========================================================================
   TEMA Y NOTIFICACIONES
   ========================================================================== */
function applyTheme(isNight) {
  state.nightMode = isNight;
  document.body.classList.toggle('theme-night', isNight);
  dom.themeIcon.textContent = isNight ? '📜' : '🌙';
}

function showToast(msg) {
  dom.toast.textContent = msg;
  dom.toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 2900);
}

/* ==========================================================================
   EVENTOS TÁCTILES Y DE ESCRITORIO
   ========================================================================== */
function bindEvents() {
  const enterFreeZoom = () => {
    state.activeSportId = null;
    syncSportBanner();
    enterExplorer();
  };

  dom.coverFigureTrigger.addEventListener('click', enterFreeZoom);
  dom.coverFigureTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterFreeZoom();
    }
  });
  dom.btnEnterExplorer.addEventListener('click', enterFreeZoom);
  dom.btnCoverShare?.addEventListener('click', triggerUniversalShare);
  document.getElementById('btn-cover-share-link')?.addEventListener('click', sharePublicAppLink);
  document.getElementById('btn-cover-easy-add-phone')?.addEventListener('click', () => openPhoneModal());
  document.getElementById('btn-cover-whatsapp-share')?.addEventListener('click', shareViaWhatsApp);
  dom.btnCoverPhone?.addEventListener('click', () => openPhoneModal());
  dom.btnCoverSponsor?.addEventListener('click', openCommercialModal);
  dom.btnCoverBannerAd?.addEventListener('click', openCommercialModal);
  dom.btnCoverAdmin?.addEventListener('click', openAdminDiagnosticModal);
  dom.btnCoverWarmup?.addEventListener('click', () => openWarmupModal(state.activeSportId || 'padel_tenis'));
  dom.btnBackCover.addEventListener('click', returnToCover);

  dom.btnViewFrontal.addEventListener('click', () => switchBodyView('frontal'));
  dom.btnViewPosterior.addEventListener('click', () => switchBodyView('posterior'));

  dom.btnBottomSymptom?.addEventListener('click', openSymptomAssistantModal);
  dom.btnOpenSearch.addEventListener('click', openSearchModal);
  dom.btnOpenPlan.addEventListener('click', openPlanModal);
  dom.btnOpenSponsor?.addEventListener('click', openCommercialModal);
  dom.btnOpenPhone.addEventListener('click', () => openPhoneModal());
  dom.btnOpenAdmin?.addEventListener('click', openAdminDiagnosticModal);
  dom.btnOpenJournal?.addEventListener('click', () => openJournalModal());
  dom.btnBackLamina?.addEventListener('click', openBackLaminaModal);
  dom.btnSportWarmup?.addEventListener('click', () => openWarmupModal(state.activeSportId));
  dom.btnClearSport?.addEventListener('click', clearSportFilter);

  dom.btnCloseRegistration?.addEventListener('click', closeRegistrationModal);
  dom.registrationModal?.addEventListener('click', (e) => {
    if (e.target === dom.registrationModal) closeRegistrationModal();
  });

  dom.btnToggleTheme.addEventListener('click', () => {
    applyTheme(!state.nightMode);
    saveJson('bodychisp_night_v1', state.nightMode);
  });

  dom.tissueFiltersRow.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip || !chip.dataset.filter) return;
    state.filter = chip.dataset.filter;
    dom.tissueFiltersRow.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('is-active', c === chip);
    });
    renderAnatomicalPins();
    applyTransformAndBlur();
  });

  dom.zoomSlider.addEventListener('input', () => {
    const vpRect = dom.viewport.getBoundingClientRect();
    zoomAtClientPoint(
      Number(dom.zoomSlider.value),
      vpRect.left + vpRect.width / 2,
      vpRect.top + vpRect.height / 2
    );
  });

  dom.btnZoomIn.addEventListener('click', () => {
    const vpRect = dom.viewport.getBoundingClientRect();
    zoomAtClientPoint(state.zoom + 0.5, vpRect.left + vpRect.width / 2, vpRect.top + vpRect.height / 2);
  });

  dom.btnZoomOut.addEventListener('click', () => {
    const vpRect = dom.viewport.getBoundingClientRect();
    zoomAtClientPoint(state.zoom - 0.5, vpRect.left + vpRect.width / 2, vpRect.top + vpRect.height / 2);
  });

  dom.btnZoomReset.addEventListener('click', () => {
    animateCameraTo(1.0, 50, 50);
  });

  dom.viewport.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.0022;
      const factor = Math.exp(delta);
      zoomAtClientPoint(state.zoom * factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  let lastTapTime = 0;
  dom.viewport.addEventListener('dblclick', (e) => {
    if (e.target.closest('.bc-body-label, .bc-pin-dot')) return;
    const nextZoom = state.zoom < 2.2 ? 2.9 : state.zoom < 3.6 ? 4.2 : 1.0;
    if (nextZoom === 1.0) animateCameraTo(1.0, 50, 50);
    else zoomAtClientPoint(nextZoom, e.clientX, e.clientY);
  });

  let isMouseDown = false;
  let startMouseX = 0;
  let startMouseY = 0;

  dom.viewport.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || e.target.closest('button')) return;
    cancelCameraAnim();
    isMouseDown = true;
    startMouseX = e.clientX - state.panX;
    startMouseY = e.clientY - state.panY;
    dom.viewport.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isMouseDown) return;
    state.panX = e.clientX - startMouseX;
    state.panY = e.clientY - startMouseY;
    applyTransformAndBlur();
  });

  window.addEventListener('mouseup', () => {
    isMouseDown = false;
    dom.viewport.classList.remove('is-dragging');
  });

  let touchMode = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let initialPinchDist = 0;
  let initialPinchZoom = 1;

  dom.viewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 2) {
        cancelCameraAnim();
        touchMode = 'pinch';
        initialPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialPinchZoom = state.zoom;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280 && !e.target.closest('button')) {
          const nextZ = state.zoom < 2.2 ? 2.9 : state.zoom < 3.6 ? 4.2 : 1.0;
          if (nextZ === 1.0) animateCameraTo(1.0, 50, 50);
          else zoomAtClientPoint(nextZ, e.touches[0].clientX, e.touches[0].clientY);
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;

        if (e.target.closest('button')) return;
        cancelCameraAnim();
        touchMode = 'pan';
        touchStartX = e.touches[0].clientX - state.panX;
        touchStartY = e.touches[0].clientY - state.panY;
      }
    },
    { passive: true }
  );

  dom.viewport.addEventListener(
    'touchmove',
    (e) => {
      if (touchMode === 'pinch' && e.touches.length === 2) {
        e.preventDefault();
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        if (initialPinchDist > 8) {
          const scale = dist / initialPinchDist;
          zoomAtClientPoint(initialPinchZoom * scale, midX, midY);
        }
      } else if (touchMode === 'pan' && e.touches.length === 1) {
        e.preventDefault();
        state.panX = e.touches[0].clientX - touchStartX;
        state.panY = e.touches[0].clientY - touchStartY;
        applyTransformAndBlur();
      }
    },
    { passive: false }
  );

  dom.viewport.addEventListener('touchend', (e) => {
    if (e.touches.length === 0) touchMode = null;
    else if (e.touches.length === 1) {
      touchMode = 'pan';
      touchStartX = e.touches[0].clientX - state.panX;
      touchStartY = e.touches[0].clientY - state.panY;
    }
  });

  dom.btnSavePlan.addEventListener('click', toggleSavePlan);
  dom.btnCloseAnatomy.addEventListener('click', closeAnatomyModal);
  dom.anatomyModal.addEventListener('click', (e) => {
    if (e.target === dom.anatomyModal) closeAnatomyModal();
  });

  dom.btnCloseUtility.addEventListener('click', () => {
    stopActiveTimer();
    dom.utilityModal.classList.remove('is-open');
  });
  dom.utilityModal.addEventListener('click', (e) => {
    if (e.target === dom.utilityModal) {
      stopActiveTimer();
      dom.utilityModal.classList.remove('is-open');
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAnatomyModal();
      closeRegistrationModal();
      stopActiveTimer();
      dom.utilityModal.classList.remove('is-open');
    }
  });

  window.addEventListener('resize', () => {
    if (state.screen === 'explorer') applyTransformAndBlur();
  });
}

init();
