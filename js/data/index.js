/**
 * BodyChisp — Índice Maestro Anatómico (54 Zonas) y Mapa Multi-Nivel de Zoom
 * Coordenadas calibradas al sub-porcentaje sobre las láminas HD 1792x2400.
 */

import { ANATOMY_UPPER } from './anatomy-upper.js';
import { ANATOMY_CORE } from './anatomy-core.js';
import { ANATOMY_LOWER } from './anatomy-lower.js';
import { ANATOMY_DEEP } from './anatomy-deep.js';

export const ALL_ANATOMY = [
  ...ANATOMY_UPPER,
  ...ANATOMY_CORE,
  ...ANATOMY_LOWER,
  ...ANATOMY_DEEP
];

export const ANATOMY_BY_ID = Object.fromEntries(
  ALL_ANATOMY.map((item) => [item.id, item])
);

export const MEDICAL_DISCLAIMER =
  '(Si existe algún problema o persiste el problema, favor de comunicarse con un médico especialista.)';

/**
 * Pines calibrados en Vista Frontal (Anterior)
 * - Pines base: visibles desde 1.0x (difuminados) y nítidos a ~1.7x-2.0x
 * - Pines `tier: 'deep'`: ligamentos y sub-estructuras finas que emergen al acercarse más (minZoom: 1.75, nítidos a ~2.45x)
 */
export const FRONTAL_PINS = [
  // Cuello y Hombros
  { id: 'cervical', px: 50.0, py: 30.0, lx: 50.0, ly: 18.8, align: 'center', focusZoom: 1.75 },
  { id: 'lig_acromioclavicular', px: 41.6, py: 31.2, lx: 29.0, ly: 23.4, align: 'right', focusZoom: 1.95 },
  { id: 'lig_coracoclavicular', px: 43.2, py: 32.2, lx: 39.2, ly: 24.6, align: 'right', focusZoom: 2.5, minZoom: 1.72, tier: 'deep' },
  { id: 'lig_glenohumerales', px: 40.4, py: 34.3, lx: 38.8, ly: 42.4, align: 'right', focusZoom: 2.5, minZoom: 1.72, tier: 'deep' },
  { id: 'lig_coracohumeral', px: 57.6, py: 32.3, lx: 61.2, ly: 24.6, align: 'left', focusZoom: 2.5, minZoom: 1.72, tier: 'deep' },
  { id: 'deltoides', px: 59.6, py: 31.8, lx: 72.0, ly: 23.6, align: 'left', focusZoom: 1.7 },

  // Brazo Izquierdo en Pantalla (Todos sus músculos y ligamentos: Bíceps, Braquial, Tendón Distal, LCM Codo, Membrana Interósea, Carpo, TFCC, Pulgar)
  { id: 'biceps', px: 34.8, py: 32.8, lx: 34.0, ly: 27.6, align: 'center', focusZoom: 1.7 },
  { id: 'braquial_coracobraquial', px: 33.2, py: 34.0, lx: 33.5, ly: 38.8, align: 'center', focusZoom: 2.45, minZoom: 1.72, tier: 'deep' },
  { id: 'tendon_distal_biceps', px: 30.4, py: 33.2, lx: 27.6, ly: 27.6, align: 'right', focusZoom: 2.45, minZoom: 1.72, tier: 'deep' },
  { id: 'codo_medial', px: 30.2, py: 34.5, lx: 26.0, ly: 43.2, align: 'right', focusZoom: 1.95 },
  { id: 'membrana_interosea_antebrazo', px: 25.4, py: 33.2, lx: 23.2, ly: 38.8, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'muneca_carpo', px: 20.6, py: 33.0, lx: 20.2, ly: 25.0, align: 'center', focusZoom: 1.95 },
  { id: 'lig_tfcc_muneca', px: 20.4, py: 33.9, lx: 17.2, ly: 41.4, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'tendones_quervain_pulgar', px: 19.1, py: 31.6, lx: 14.2, ly: 28.4, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },

  // Brazo Derecho en Pantalla (Epicóndilo, Lig. Colateral Radial, Lig. Anular del Radio, Antebrazo, Lig. Escafosemilunar, Mano y Dedos)
  { id: 'codo_lateral', px: 69.8, py: 32.5, lx: 72.2, ly: 27.2, align: 'left', focusZoom: 1.95 },
  { id: 'lig_colateral_radial_codo', px: 70.1, py: 33.5, lx: 63.6, ly: 28.2, align: 'left', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },
  { id: 'lig_anular_radio', px: 68.6, py: 33.7, lx: 63.0, ly: 38.4, align: 'left', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },
  { id: 'antebrazo', px: 65.0, py: 33.5, lx: 71.0, ly: 41.2, align: 'left', focusZoom: 1.8 },
  { id: 'lig_escafosemilunar_muneca', px: 79.4, py: 33.0, lx: 79.5, ly: 26.6, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'mano_dedos', px: 82.4, py: 33.0, lx: 82.4, ly: 39.2, align: 'center', focusZoom: 1.95 },

  // Torso, Abdomen, Cadera e Ingle
  { id: 'pectoral', px: 54.8, py: 35.2, lx: 69.5, ly: 44.4, align: 'left', focusZoom: 1.7 },
  { id: 'abdomen_core', px: 50.0, py: 41.5, lx: 31.5, ly: 47.2, align: 'right', focusZoom: 1.7 },
  { id: 'oblicuos', px: 55.4, py: 42.5, lx: 70.0, ly: 48.5, align: 'left', focusZoom: 1.8 },
  { id: 'cadera_psoas', px: 44.2, py: 48.5, lx: 28.5, ly: 51.8, align: 'right', focusZoom: 1.9 },
  { id: 'aductores', px: 52.2, py: 53.5, lx: 70.5, ly: 53.0, align: 'left', focusZoom: 1.85 },

  // Muslo, Rodilla (con Zoom Profundo), Pierna, Tobillo y Pie
  { id: 'cuadriceps', px: 45.0, py: 56.8, lx: 28.5, ly: 56.2, align: 'right', focusZoom: 1.7 },
  { id: 'banda_iliotibial', px: 57.8, py: 57.5, lx: 72.0, ly: 57.6, align: 'left', focusZoom: 1.9 },
  { id: 'lig_rotuliano_retinacula', px: 46.2, py: 63.3, lx: 27.0, ly: 59.6, align: 'right', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },
  { id: 'lca_rodilla', px: 46.2, py: 64.6, lx: 26.5, ly: 63.0, align: 'right', focusZoom: 1.98 },
  { id: 'meniscos', px: 53.8, py: 64.5, lx: 72.5, ly: 62.2, align: 'left', focusZoom: 1.98 },
  { id: 'lcm_lcl_rodilla', px: 48.0, py: 65.4, lx: 27.0, ly: 66.3, align: 'right', focusZoom: 2.0 },
  { id: 'tendon_rotuliano', px: 53.8, py: 66.6, lx: 72.5, ly: 66.8, align: 'left', focusZoom: 1.95 },
  { id: 'pata_de_ganso', px: 47.7, py: 67.3, lx: 27.5, ly: 69.4, align: 'right', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },
  { id: 'tibial_anterior', px: 45.8, py: 72.0, lx: 28.5, ly: 73.2, align: 'right', focusZoom: 1.8 },
  { id: 'sindesmosis_tobillo', px: 53.8, py: 76.0, lx: 72.0, ly: 71.8, align: 'left', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'lig_tobillo', px: 54.4, py: 77.9, lx: 72.0, ly: 75.6, align: 'left', focusZoom: 1.95 },
  { id: 'lig_deltoideo_tobillo', px: 52.2, py: 78.0, lx: 71.5, ly: 79.4, align: 'left', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'pie_empeine', px: 46.2, py: 80.2, lx: 29.0, ly: 78.2, align: 'right', focusZoom: 1.95 }
];

/**
 * Pines calibrados en Vista Posterior (Espalda y Dolores de Espalda + Brazo Posterior)
 */
export const POSTERIOR_PINS = [
  { id: 'cervical', px: 50.0, py: 28.2, lx: 50.0, ly: 18.8, align: 'center', focusZoom: 1.75 },
  { id: 'trapecio', px: 45.8, py: 31.2, lx: 30.0, ly: 24.6, align: 'right', focusZoom: 1.7 },
  { id: 'manguito_rotador', px: 56.5, py: 33.8, lx: 71.0, ly: 24.8, align: 'left', focusZoom: 1.9 },
  { id: 'lig_glenohumerales', px: 58.6, py: 34.4, lx: 63.0, ly: 39.2, align: 'left', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },

  // Brazo Posterior
  { id: 'muneca_carpo', px: 20.8, py: 33.0, lx: 20.5, ly: 25.4, align: 'center', focusZoom: 2.0 },
  { id: 'lig_tfcc_muneca', px: 20.5, py: 33.8, lx: 18.0, ly: 40.8, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'membrana_interosea_antebrazo', px: 25.5, py: 33.3, lx: 25.0, ly: 38.8, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },
  { id: 'triceps', px: 34.5, py: 33.5, lx: 33.0, ly: 39.4, align: 'center', focusZoom: 1.75 },
  { id: 'codo_lateral', px: 69.2, py: 33.6, lx: 71.0, ly: 28.0, align: 'left', focusZoom: 1.95 },
  { id: 'lig_colateral_radial_codo', px: 69.8, py: 34.3, lx: 71.5, ly: 39.4, align: 'left', focusZoom: 2.5, minZoom: 1.75, tier: 'deep' },
  { id: 'lig_escafosemilunar_muneca', px: 79.2, py: 33.0, lx: 79.5, ly: 26.6, align: 'center', focusZoom: 2.55, minZoom: 1.78, tier: 'deep' },

  // Columna Completa y Dolores de Espalda
  { id: 'romboides', px: 47.2, py: 35.2, lx: 29.0, ly: 42.6, align: 'right', focusZoom: 1.8 },
  { id: 'espalda_dorsal_toracica', px: 50.0, py: 37.8, lx: 71.0, ly: 41.8, align: 'left', focusZoom: 1.85 },
  { id: 'dorsal_ancho', px: 55.0, py: 40.4, lx: 71.5, ly: 45.6, align: 'left', focusZoom: 1.7 },
  { id: 'cuadrado_lumbar', px: 46.8, py: 43.8, lx: 28.0, ly: 46.8, align: 'right', focusZoom: 1.95 },
  { id: 'zona_lumbar', px: 50.0, py: 44.6, lx: 28.0, ly: 50.6, align: 'right', focusZoom: 1.75 },
  { id: 'discos_lumbares_ciatica', px: 50.0, py: 46.8, lx: 71.5, ly: 49.4, align: 'left', focusZoom: 1.85 },
  { id: 'sacroiliaca', px: 52.6, py: 48.6, lx: 71.5, ly: 53.2, align: 'left', focusZoom: 1.95 },
  { id: 'gluteos_piriforme', px: 46.0, py: 51.8, lx: 28.0, ly: 55.2, align: 'right', focusZoom: 1.7 },

  // Pierna Posterior
  { id: 'isquiotibiales', px: 54.5, py: 58.8, lx: 71.5, ly: 58.8, align: 'left', focusZoom: 1.75 },
  { id: 'lcp_popliteo', px: 46.2, py: 65.0, lx: 28.0, ly: 64.5, align: 'right', focusZoom: 2.0 },
  { id: 'gemelos_soleo', px: 54.5, py: 70.5, lx: 71.5, ly: 69.5, align: 'left', focusZoom: 1.7 },
  { id: 'tendon_aquiles', px: 46.5, py: 76.2, lx: 28.5, ly: 74.2, align: 'right', focusZoom: 1.9 },
  { id: 'fascia_plantar', px: 53.5, py: 80.6, lx: 71.0, ly: 78.5, align: 'left', focusZoom: 1.9 }
];

/**
 * Trazos vectoriales anatómicos de ligamentos (resolución infinita al hacer zoom profundo)
 */
export const VECTOR_LIGAMENT_BANDS = {
  frontal: [
    // Ligamentos del hombro y clavícula
    'M41.2,31.1 L43.6,31.5 M43.2,31.4 L43.1,32.7 M39.9,33.6 Q40.6,34.4 41.5,34.7',
    'M56.8,31.8 L58.6,32.7 M58.5,31.2 L60.1,31.6',
    // Tendón distal bíceps, LCM codo, membrana interósea, carpo y TFCC (brazo izq)
    'M31.6,33.0 L29.8,33.3 M30.7,34.1 L29.5,34.7 M28.2,33.1 L22.5,33.2',
    'M20.7,32.3 L20.6,33.9 M20.5,33.8 L19.7,34.1 M20.2,32.1 L18.8,31.4',
    // Ligamentos colateral radial, anular del radio y escafosemilunar (brazo der)
    'M69.3,32.6 L70.6,33.6 M68.5,33.1 Q68.7,33.8 68.5,34.2 M71.8,33.2 L77.5,33.1 M79.3,32.3 L79.4,33.8',
    // Ligamento inguinal
    'M43.4,47.4 L48.2,50.5 M56.6,47.4 L51.8,50.5',
    // Complejo ligamentario de rodillas y tobillos
    'M45.5,64.2 L46.9,65.1 M46.9,64.2 L45.5,65.1 M48.0,63.9 L48.0,66.4 M46.2,65.8 L46.2,67.3',
    'M53.1,64.5 Q53.8,64.9 54.5,64.5 M53.8,65.7 L53.8,67.3',
    'M53.6,75.4 L54.2,76.4 M54.2,77.4 L54.8,78.3 M52.4,77.4 L52.0,78.4'
  ],
  posterior: [
    // Ligamento nucal y columna dorsal-lumbar-sacroilíaca
    'M50.0,27.2 L50.0,48.5 M51.8,47.6 L53.3,49.0 M48.2,47.6 L46.7,49.0',
    // Cápsula hombro, codo y carpo dorsal
    'M57.8,33.9 Q58.8,34.4 59.4,34.1 M69.0,33.5 L70.2,34.4 M79.2,32.3 L79.2,33.8 M20.8,32.3 L20.6,33.9',
    // LCP y Tendón de Aquiles
    'M45.7,64.6 L46.8,65.5 M46.5,74.2 L46.5,78.8 M53.5,74.2 L53.5,78.8'
  ]
};

/**
 * Regiones rápidas para acercar cámara con 1 toque
 */
export const QUICK_REGIONS = [
  { label: 'Vista Total', view: null, zoom: 1.0, cx: 50, cy: 52 },
  { label: '🦴 Dolores de Espalda', view: 'posterior', zoom: 2.65, cx: 50, cy: 43 },
  { label: 'Brazo y Ligamentos (Izq)', view: 'frontal', zoom: 3.35, cx: 29, cy: 33 },
  { label: 'Codo, Muñeca y Mano (Der)', view: 'frontal', zoom: 3.35, cx: 71, cy: 33 },
  { label: 'Cuello y Hombro', view: 'frontal', zoom: 2.85, cx: 50, cy: 31 },
  { label: 'Rodilla y Ligamentos', view: 'frontal', zoom: 3.25, cx: 50, cy: 65 },
  { label: 'Tobillo, Aquiles y Pie', view: 'frontal', zoom: 3.25, cx: 50, cy: 78 }
];
