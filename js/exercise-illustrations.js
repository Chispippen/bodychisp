/**
 * BodyChisp — Motor de Ilustraciones Biomecánicas Estilo Códice Da Vinci
 * Genera imágenes interactivas en pequeño (y ampliables) de cada ejercicio
 * de Rehabilitación y Fortalecimiento con movimiento animado A <-> B.
 */

let poseUidCounter = 0;

/**
 * Renderiza un SVG animado estilo Leonardo da Vinci mostrando el ejercicio.
 * @param {string} poseId - Identificador biomecánico del ejercicio
 * @param {object} opts - { large: boolean, paused: boolean, mode: 'rehab'|'strength' }
 * @returns {string} Markup SVG listo para insertar
 */
export function renderExerciseSVG(poseId, opts = {}) {
  const uid = `bcpose_${++poseUidCounter}`;
  const isLarge = Boolean(opts.large);
  const pausedClass = opts.paused ? 'is-paused' : '';
  const accent = opts.mode === 'rehab' ? '#1d6f7a' : '#b63d28';
  const accentGlow = opts.mode === 'rehab' ? 'rgba(29,111,122,0.28)' : 'rgba(182,61,40,0.28)';

  const scene = POSE_LIBRARY[poseId] || POSE_LIBRARY.squat_goblet;
  const content = scene({ uid, accent, accentGlow });

  return `
    <svg class="bc-pose-svg ${isLarge ? 'bc-pose-large' : 'bc-pose-thumb'} ${pausedClass}"
         viewBox="0 0 120 120"
         xmlns="http://www.w3.org/2000/svg"
         role="img"
         aria-label="Ilustración interactiva del ejercicio">
      <defs>
        <radialGradient id="${uid}_bg" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stop-color="#fbf3df"/>
          <stop offset="72%" stop-color="#efe0be"/>
          <stop offset="100%" stop-color="#dec596"/>
        </radialGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.55"/>
          <stop offset="60%" stop-color="${accent}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Fondo pergamino y geometría vitruviana sutil -->
      <rect x="1.5" y="1.5" width="117" height="117" rx="12" fill="url(#${uid}_bg)" stroke="#b79868" stroke-width="1.5"/>
      <circle cx="60" cy="58" r="44" fill="none" stroke="#bda071" stroke-width="0.7" stroke-dasharray="2 2" opacity="0.65"/>
      <rect x="20" y="18" width="80" height="82" fill="none" stroke="#bda071" stroke-width="0.55" opacity="0.45"/>
      <!-- Línea de piso del códice -->
      <line x1="14" y1="100" x2="106" y2="100" stroke="#8a6d43" stroke-width="1.1" stroke-linecap="round"/>
      <line x1="22" y1="103" x2="98" y2="103" stroke="#b5976a" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Escena biomecánica específica -->
      ${content}
    </svg>
  `;
}

/* Helpers de dibujo anatómico estilo pluma sepia */
const INK = '#2e1e11';
const INK_SOFT = '#6e5236';
const PROP_COLOR = '#5a432b';
const BAND_COLOR = '#1f7a68';

function glowSpot(cx, cy, r, uid, accent) {
  return `
    <g class="bc-target-pulse">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${uid}_glow)"/>
      <circle cx="${cx}" cy="${cy}" r="${Math.max(2.6, r * 0.24)}" fill="${accent}" opacity="0.85"/>
    </g>
  `;
}

function arrowArc(d, accent) {
  return `
    <path d="${d}" fill="none" stroke="${accent}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 2" class="bc-motion-arrow"/>
  `;
}

const POSE_LIBRARY = {
  /* 1. Inclinación lateral cervical */
  neck_tilt: ({ uid, accent }) => `
    ${glowSpot(60, 44, 14, uid, accent)}
    <!-- Torso frontal superior -->
    <path d="M36 98 L40 56 Q60 50 80 56 L84 98" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="40" y1="56" x2="28" y2="82" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M56 53 L56 44 M64 53 L64 44" stroke="${INK}" stroke-width="2"/>
    <!-- Cabeza y mano guiando inclinación -->
    <g class="bc-anim-tilt" style="transform-origin: 60px 46px;">
      <circle cx="60" cy="31" r="11" fill="#f5e6c8" stroke="${INK}" stroke-width="2.2"/>
      <line x1="60" y1="22" x2="60" y2="40" stroke="${INK_SOFT}" stroke-width="0.7" stroke-dasharray="2 1"/>
      <path d="M80 56 Q92 38 71 23" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    </g>
    ${arrowArc('M45 20 Q60 12 76 20', accent)}
  `,

  /* 2. Retracción cervical (Chin tuck) */
  neck_chin_tuck: ({ uid, accent }) => `
    <!-- Pared referencia -->
    <line x1="32" y1="16" x2="32" y2="98" stroke="${PROP_COLOR}" stroke-width="2.2"/>
    <line x1="28" y1="22" x2="32" y2="18" stroke="${PROP_COLOR}" stroke-width="1"/>
    <line x1="28" y1="36" x2="32" y2="32" stroke="${PROP_COLOR}" stroke-width="1"/>
    <line x1="28" y1="50" x2="32" y2="46" stroke="${PROP_COLOR}" stroke-width="1"/>
    ${glowSpot(48, 44, 14, uid, accent)}
    <!-- Torso perfil -->
    <path d="M46 98 L45 54 Q54 53 56 64 L55 98" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="bc-anim-slide-left">
      <line x1="49" y1="54" x2="51" y2="41" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="53" cy="30" r="10.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.2"/>
      <path d="M63 29 L66 32 L63 34" fill="none" stroke="${INK}" stroke-width="1.5"/>
    </g>
    <path d="M78 31 L67 31 M71 28 L67 31 L71 34" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"/>
  `,

  /* 3. Rotación cervical controlada */
  neck_rotation: ({ uid, accent }) => `
    ${glowSpot(60, 44, 14, uid, accent)}
    <path d="M36 98 L41 56 Q60 51 79 56 L84 98" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="57" y1="53" x2="57" y2="43" stroke="${INK}" stroke-width="2"/>
    <line x1="63" y1="53" x2="63" y2="43" stroke="${INK}" stroke-width="2"/>
    <circle cx="60" cy="30" r="11" fill="#f5e6c8" stroke="${INK}" stroke-width="2.2"/>
    <g class="bc-anim-pan-x">
      <line x1="60" y1="20" x2="60" y2="40" stroke="${accent}" stroke-width="1.6"/>
      <circle cx="56" cy="28" r="1.1" fill="${INK}"/>
      <circle cx="64" cy="28" r="1.1" fill="${INK}"/>
    </g>
    ${arrowArc('M41 30 Q60 40 79 30', accent)}
  `,

  /* 4. Péndulo de Codman (Hombro) */
  shoulder_pendulum: ({ uid, accent }) => `
    <!-- Mesa de apoyo -->
    <line x1="66" y1="68" x2="98" y2="68" stroke="${PROP_COLOR}" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="70" y1="68" x2="70" y2="100" stroke="${PROP_COLOR}" stroke-width="2"/>
    <line x1="94" y1="68" x2="94" y2="100" stroke="${PROP_COLOR}" stroke-width="2"/>
    ${glowSpot(56, 48, 14, uid, accent)}
    <!-- Persona inclinada -->
    <circle cx="72" cy="40" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M65 44 L42 56 L36 99 M42 56 L48 99" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Brazo de apoyo -->
    <line x1="63" y1="46" x2="74" y2="68" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    <!-- Brazo en péndulo animado -->
    <g class="bc-anim-swing" style="transform-origin: 57px 48px;">
      <line x1="57" y1="48" x2="57" y2="83" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="57" cy="85" r="2.6" fill="${INK}"/>
    </g>
    <ellipse cx="57" cy="87" rx="11" ry="4" fill="none" stroke="${accent}" stroke-width="1.3" stroke-dasharray="3 2"/>
  `,

  /* 5. Rotación externa de hombro con liga */
  shoulder_ext_rotation: ({ uid, accent }) => `
    ${glowSpot(72, 45, 14, uid, accent)}
    <circle cx="56" cy="26" r="8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M44 42 L68 42 L64 70 L48 70 Z" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M50 70 L47 99 M62 70 L65 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <!-- Brazo izquierdo fijo -->
    <path d="M44 42 L38 58 L46 60" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    <!-- Brazo derecho codo a 90° rotando hacia afuera con banda -->
    <line x1="68" y1="42" x2="71" y2="58" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="18" y1="58" x2="71" y2="58" stroke="${BAND_COLOR}" stroke-width="1.8" stroke-dasharray="3 1"/>
    <g class="bc-anim-swing-wide" style="transform-origin: 71px 58px;">
      <line x1="71" y1="58" x2="92" y2="56" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="93" cy="56" r="2.5" fill="${INK}"/>
    </g>
    ${arrowArc('M66 50 Q82 44 95 52', accent)}
  `,

  /* 6. Wall slide (deslizamiento en pared) */
  shoulder_wall_slide: ({ uid, accent }) => `
    <line x1="26" y1="16" x2="26" y2="100" stroke="${PROP_COLOR}" stroke-width="2.5"/>
    ${glowSpot(44, 44, 15, uid, accent)}
    <circle cx="60" cy="28" r="8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M47 42 L73 42 L69 70 L51 70 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M53 70 L50 99 M67 70 L70 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <g class="bc-anim-bob-up">
      <path d="M47 44 L34 46 L34 26 M73 44 L86 46 L86 26" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M94 46 L94 22', accent)}
  `,

  /* 7. Press militar sobre la cabeza */
  shoulder_overhead_press: ({ uid, accent }) => `
    ${glowSpot(46, 42, 13, uid, accent)}
    ${glowSpot(74, 42, 13, uid, accent)}
    <circle cx="60" cy="34" r="7.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M47 46 L73 46 L69 72 L51 72 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M53 72 L49 99 M67 72 L71 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <g class="bc-anim-press-up">
      <path d="M47 46 L36 38 L38 20 M73 46 L84 38 L82 20" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Mancuernas -->
      <line x1="32" y1="20" x2="44" y2="20" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="76" y1="20" x2="88" y2="20" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    </g>
  `,

  /* 8. Elevación lateral de hombros */
  shoulder_lateral_raise: ({ uid, accent }) => `
    ${glowSpot(46, 42, 12, uid, accent)}
    ${glowSpot(74, 42, 12, uid, accent)}
    <circle cx="60" cy="27" r="7.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M48 40 L72 40 L68 69 L52 69 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M54 69 L50 99 M66 69 L70 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <g class="bc-anim-flap-left" style="transform-origin: 48px 41px;">
      <line x1="48" y1="41" x2="22" y2="43" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="17" y="40" width="6" height="6" rx="1.5" fill="${INK}"/>
    </g>
    <g class="bc-anim-flap-right" style="transform-origin: 72px 41px;">
      <line x1="72" y1="41" x2="98" y2="43" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="97" y="40" width="6" height="6" rx="1.5" fill="${INK}"/>
    </g>
    ${arrowArc('M26 60 Q20 48 24 36', accent)}
    ${arrowArc('M94 60 Q100 48 96 36', accent)}
  `,

  /* 9. Retracción escapular / Band pull-apart */
  scapular_retraction: ({ uid, accent }) => `
    ${glowSpot(60, 46, 16, uid, accent)}
    <circle cx="60" cy="26" r="7.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M47 39 L73 39 L69 68 L51 68 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <line x1="60" y1="39" x2="60" y2="68" stroke="${INK_SOFT}" stroke-width="1.2" stroke-dasharray="2 2"/>
    <path d="M53 68 L50 99 M67 68 L70 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <g class="bc-anim-scale-x" style="transform-origin: 60px 44px;">
      <line x1="47" y1="42" x2="23" y2="44" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <line x1="73" y1="42" x2="97" y2="44" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <line x1="23" y1="44" x2="97" y2="44" stroke="${BAND_COLOR}" stroke-width="2.2"/>
    </g>
  `,

  /* 10. Estiramiento pectoral en marco */
  chest_stretch_doorway: ({ uid, accent }) => `
    <rect x="24" y="16" width="72" height="84" fill="none" stroke="${PROP_COLOR}" stroke-width="2.2"/>
    ${glowSpot(60, 45, 16, uid, accent)}
    <circle cx="60" cy="28" r="7.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <g class="bc-anim-pulse-scale" style="transform-origin: 60px 55px;">
      <path d="M47 41 L73 41 L69 69 L51 69 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <path d="M47 43 L25 45 L25 27 M73 43 L95 45 L95 27" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M54 69 L50 99 M66 69 L70 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
  `,

  /* 11. Push-up / Lagartija controlada */
  push_up: ({ uid, accent }) => `
    ${glowSpot(38, 66, 15, uid, accent)}
    <g class="bc-anim-pushup" style="transform-origin: 94px 98px;">
      <circle cx="25" cy="58" r="7" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <line x1="32" y1="62" x2="64" y2="75" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="64" y1="75" x2="95" y2="94" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M38 65 L34 81 L36 99" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <line x1="95" y1="94" x2="94" y2="100" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    ${arrowArc('M22 72 L22 88', accent)}
  `,

  /* 12. Press de pecho en piso/banco */
  chest_press_floor: ({ uid, accent }) => `
    ${glowSpot(44, 80, 14, uid, accent)}
    <!-- Acostado boca arriba -->
    <circle cx="24" cy="91" r="6.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <line x1="32" y1="93" x2="68" y2="93" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M68 93 L82 76 L95 99" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="bc-anim-press-up">
      <line x1="43" y1="92" x2="43" y2="62" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="36" y="57" width="14" height="5" rx="1.5" fill="${INK}"/>
    </g>
    ${arrowArc('M53 84 L53 60', accent)}
  `,

  /* 13. Curl de bíceps */
  bicep_curl: ({ uid, accent }) => `
    ${glowSpot(56, 51, 13, uid, accent)}
    <circle cx="52" cy="25" r="8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M46 36 L57 36 L56 68 L45 68 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M48 68 L46 99 M54 68 L58 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <!-- Brazo superior pegado al torso -->
    <line x1="54" y1="40" x2="55" y2="60" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Antebrazo haciendo curl -->
    <g class="bc-anim-curl" style="transform-origin: 55px 60px;">
      <line x1="55" y1="60" x2="76" y2="45" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="73" y="40" width="8" height="8" rx="2" fill="${INK}"/>
    </g>
    ${arrowArc('M76 68 Q85 52 72 38', accent)}
  `,

  /* 14. Extensión de tríceps */
  tricep_extension: ({ uid, accent }) => `
    ${glowSpot(55, 50, 13, uid, accent)}
    <line x1="82" y1="16" x2="68" y2="48" stroke="${BAND_COLOR}" stroke-width="2" stroke-dasharray="3 1"/>
    <circle cx="50" cy="26" r="8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M44 37 L55 37 L54 69 L44 69 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M47 69 L45 99 M52 69 L57 99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="52" y1="41" x2="55" y2="58" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="bc-anim-tricep" style="transform-origin: 55px 58px;">
      <line x1="55" y1="58" x2="72" y2="72" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    ${arrowArc('M72 48 Q80 62 66 78', accent)}
  `,

  /* 15. Extensión excéntrica de muñeca / codo en banco */
  forearm_wrist_ext: ({ uid, accent }) => `
    <!-- Banco apoyo de antebrazo -->
    <rect x="24" y="64" width="48" height="7" rx="2" fill="none" stroke="${PROP_COLOR}" stroke-width="2"/>
    <line x1="30" y1="71" x2="30" y2="100" stroke="${PROP_COLOR}" stroke-width="2"/>
    <line x1="66" y1="71" x2="66" y2="100" stroke="${PROP_COLOR}" stroke-width="2"/>
    ${glowSpot(40, 58, 13, uid, accent)}
    ${glowSpot(72, 60, 11, uid, accent)}
    <!-- Brazo y antebrazo apoyado -->
    <path d="M26 36 L38 60 L72 60" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Muñeca con mancuerna moviéndose -->
    <g class="bc-anim-wrist" style="transform-origin: 72px 60px;">
      <line x1="72" y1="60" x2="90" y2="52" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <rect x="87" y="45" width="7" height="13" rx="2" fill="${INK}"/>
    </g>
    ${arrowArc('M96 42 Q102 58 94 72', accent)}
  `,

  /* 16. Estiramiento flexor/extensor de muñeca y carpo */
  wrist_prayer_stretch: ({ uid, accent }) => `
    ${glowSpot(60, 56, 17, uid, accent)}
    <circle cx="60" cy="24" r="8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M44 38 L76 38 L72 74 L48 74 Z" fill="none" stroke="${INK}" stroke-width="2.1"/>
    <!-- Codos abiertos y palmas juntas bajando suavemente -->
    <g class="bc-anim-bob-down">
      <path d="M44 42 L30 58 L58 58 L58 43" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M76 42 L90 58 L62 58 L62 43" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M60 63 L60 75', accent)}
  `,

  /* 17. Compresión isométrica de mano / agarre */
  grip_squeeze: ({ uid, accent }) => `
    ${glowSpot(66, 56, 18, uid, accent)}
    <!-- Antebrazo y mano en primer plano -->
    <path d="M20 74 L54 60" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M20 74 L54 60" stroke="#efe0be" stroke-width="3.6" stroke-linecap="round"/>
    <g class="bc-anim-pulse-scale" style="transform-origin: 70px 55px;">
      <circle cx="70" cy="55" r="13" fill="none" stroke="${BAND_COLOR}" stroke-width="2.8"/>
      <path d="M54 56 Q68 38 82 48 M56 62 Q72 74 84 60 M55 59 L79 55" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `,

  /* 18. Gato-Camello (Cat-Cow columna) */
  thoracic_cat_cow: ({ uid, accent }) => `
    ${glowSpot(58, 55, 18, uid, accent)}
    <circle cx="30" cy="60" r="6.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <!-- Manos y rodillas fijas en tapete -->
    <line x1="38" y1="64" x2="38" y2="99" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M78 64 L80 99 L93 99" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Columna arqueándose suavemente -->
    <path d="M38 64 Q58 44 78 64" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" class="bc-anim-arch"/>
    <path d="M38 64 Q58 72 78 64" fill="none" stroke="${INK_SOFT}" stroke-width="1.2" stroke-dasharray="3 2"/>
    ${arrowArc('M58 40 L58 74', accent)}
  `,

  /* 19. Bird-Dog (cuadrupedia extensión cruzada) */
  bird_dog: ({ uid, accent }) => `
    ${glowSpot(58, 60, 17, uid, accent)}
    <circle cx="36" cy="54" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="42" y1="60" x2="72" y2="60" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Apoyos estables -->
    <line x1="44" y1="60" x2="44" y2="99" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M70 60 L72 99 L82 99" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <!-- Brazo y pierna opuestos extendiéndose -->
    <g class="bc-anim-birddog-arm" style="transform-origin: 42px 60px;">
      <line x1="42" y1="60" x2="17" y2="54" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g class="bc-anim-birddog-leg" style="transform-origin: 72px 60px;">
      <line x1="72" y1="60" x2="103" y2="56" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  `,

  /* 20. Dead Bug (control lumbo-abdominal boca arriba) */
  dead_bug: ({ uid, accent }) => `
    ${glowSpot(54, 88, 16, uid, accent)}
    <circle cx="25" cy="91" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="33" y1="93" x2="68" y2="93" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Brazo y pierna fijos arriba -->
    <line x1="40" y1="92" x2="40" y2="64" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M67 92 L67 72 L83 72" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Brazo y pierna opuestos descendiendo -->
    <g class="bc-anim-swing" style="transform-origin: 40px 92px;">
      <line x1="40" y1="92" x2="18" y2="74" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="bc-anim-leg-lower" style="transform-origin: 68px 93px;">
      <line x1="68" y1="93" x2="99" y2="83" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  `,

  /* 21. Plancha frontal sobre antebrazos */
  plank_forearm: ({ uid, accent }) => `
    ${glowSpot(56, 76, 17, uid, accent)}
    <g class="bc-anim-breathe">
      <circle cx="24" cy="68" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
      <line x1="31" y1="72" x2="66" y2="78" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="66" y1="78" x2="96" y2="92" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M35 73 L33 99 L23 99" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="96" y1="92" x2="95" y2="99" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `,

  /* 22. Plancha lateral (Oblicuos / Glúteo medio / Aductores) */
  side_plank: ({ uid, accent }) => `
    ${glowSpot(58, 72, 16, uid, accent)}
    <g class="bc-anim-bob-up">
      <circle cx="27" cy="54" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
      <line x1="34" y1="60" x2="64" y2="75" stroke="${accent}" stroke-width="3.1" stroke-linecap="round"/>
      <line x1="64" y1="75" x2="96" y2="97" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="36" y1="61" x2="33" y2="99" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    ${arrowArc('M62 88 L62 66', accent)}
  `,

  /* 23. Remo horizontal con banda / mancuerna */
  row_pull: ({ uid, accent }) => `
    ${glowSpot(52, 48, 15, uid, accent)}
    <circle cx="48" cy="26" r="7.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M47 36 L58 68 L48 99 M58 68 L66 99" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="98" y1="52" x2="36" y2="52" stroke="${BAND_COLOR}" stroke-width="1.8" stroke-dasharray="3 2"/>
    <g class="bc-anim-slide-left">
      <path d="M49 42 L38 54 L58 52" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M76 44 L40 44', accent)}
  `,

  /* 24. Jalón dorsal vertical (Lat pulldown) */
  lat_pulldown: ({ uid, accent }) => `
    ${glowSpot(50, 52, 14, uid, accent)}
    ${glowSpot(70, 52, 14, uid, accent)}
    <line x1="60" y1="14" x2="60" y2="30" stroke="${PROP_COLOR}" stroke-width="1.8"/>
    <circle cx="60" cy="36" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M48 48 L72 48 L68 76 L52 76 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M52 76 L46 99 M68 76 L74 99" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <g class="bc-anim-bob-down">
      <line x1="28" y1="24" x2="92" y2="24" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M48 48 L34 42 L32 24 M72 48 L86 42 L88 24" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  `,

  /* 25. Rodillas al pecho (Descompresión lumbar) */
  lumbar_knee_to_chest: ({ uid, accent }) => `
    ${glowSpot(56, 92, 16, uid, accent)}
    <circle cx="24" cy="91" r="6.8" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <line x1="32" y1="94" x2="68" y2="94" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <g class="bc-anim-tilt" style="transform-origin: 66px 94px;">
      <path d="M68 94 L54 70 L78 74" fill="none" stroke="${accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M42 92 L55 72" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    ${arrowArc('M72 64 Q56 58 44 68', accent)}
  `,

  /* 26. Puente de glúteo (Glute bridge) */
  glute_bridge: ({ uid, accent }) => `
    ${glowSpot(62, 78, 16, uid, accent)}
    <circle cx="24" cy="92" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <g class="bc-anim-bridge" style="transform-origin: 33px 95px;">
      <line x1="33" y1="95" x2="64" y2="76" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="76" x2="84" y2="68" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/>
      <line x1="84" y1="68" x2="92" y2="99" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    ${arrowArc('M62 94 L62 68', accent)}
  `,

  /* 27. Clamshell (Almeja lateral cadera / glúteo medio) */
  clamshell_hip: ({ uid, accent }) => `
    ${glowSpot(56, 78, 15, uid, accent)}
    <circle cx="24" cy="83" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="31" y1="86" x2="58" y2="88" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Pierna inferior fija -->
    <path d="M58 88 L79 94 L94 90" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Pierna superior abriendo contra minibanda -->
    <g class="bc-anim-clam" style="transform-origin: 58px 88px;">
      <path d="M58 88 L77 70 L94 90" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <line x1="75" y1="72" x2="77" y2="93" stroke="${BAND_COLOR}" stroke-width="2.2"/>
  `,

  /* 28. Estiramiento de psoas / flexores de cadera en caballero */
  hip_flexor_lunge_stretch: ({ uid, accent }) => `
    ${glowSpot(56, 66, 15, uid, accent)}
    <g class="bc-anim-pan-x">
      <circle cx="56" cy="28" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <line x1="56" y1="36" x2="56" y2="66" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/>
      <!-- Pierna delantera 90° -->
      <path d="M56 66 L78 68 L80 99" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna trasera rodilla al piso estirando psoas -->
      <path d="M56 66 L40 99 L22 99" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M42 56 L72 56', accent)}
  `,

  /* 29. Compresión isométrica de balón para aductores */
  adductor_squeeze: ({ uid, accent }) => `
    ${glowSpot(60, 66, 17, uid, accent)}
    <circle cx="60" cy="26" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
    <path d="M48 39 L72 39 L67 66 L53 66 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <!-- Balón entre rodillas -->
    <circle cx="60" cy="76" r="8.5" fill="none" stroke="${BAND_COLOR}" stroke-width="2.3" class="bc-anim-pulse-scale" style="transform-origin: 60px 76px;"/>
    <path d="M52 66 L52 78 L49 99 M68 66 L68 78 L71 99" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M38 76 L48 76 M82 76 L72 76" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"/>
  `,

  /* 30. Desplante lateral (Lateral lunge) */
  lateral_lunge: ({ uid, accent }) => `
    ${glowSpot(44, 72, 16, uid, accent)}
    <g class="bc-anim-squat">
      <circle cx="48" cy="30" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <path d="M40 42 L56 42 L54 66 L42 66 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <!-- Pierna flexionada -->
      <path d="M43 66 L32 80 L35 99" fill="none" stroke="${accent}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna extendida -->
      <line x1="54" y1="66" x2="90" y2="99" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `,

  /* 31. Deslizamiento de talón (Heel slide — LCA / Menisco / Rodilla) */
  knee_heel_slide: ({ uid, accent }) => `
    ${glowSpot(72, 78, 15, uid, accent)}
    <circle cx="24" cy="90" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="31" y1="93" x2="62" y2="94" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <g class="bc-anim-heelslide" style="transform-origin: 62px 94px;">
      <path d="M62 94 L76 74 L90 99" fill="none" stroke="${accent}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M98 95 L82 95 M86 92 L82 95 L86 98" fill="none" stroke="${accent}" stroke-width="1.7" stroke-linecap="round"/>
  `,

  /* 32. Elevación de pierna recta / Isométrico de cuádriceps */
  quad_set_slr: ({ uid, accent }) => `
    ${glowSpot(72, 82, 15, uid, accent)}
    <circle cx="23" cy="89" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="30" y1="93" x2="60" y2="94" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Pierna de soporte doblada -->
    <path d="M60 94 L73 76 L84 99" fill="none" stroke="${INK_SOFT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Pierna recta subiendo -->
    <g class="bc-anim-leg-raise" style="transform-origin: 60px 94px;">
      <line x1="60" y1="94" x2="100" y2="74" stroke="${accent}" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    ${arrowArc('M96 92 L96 68', accent)}
  `,

  /* 33. Sentadilla controlada (Squat / Wall sit / Spanish squat) */
  squat_goblet: ({ uid, accent }) => `
    ${glowSpot(64, 76, 16, uid, accent)}
    <g class="bc-anim-squat">
      <circle cx="56" cy="28" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <line x1="55" y1="36" x2="46" y2="66" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M54 42 L68 50 L64 39" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 66 L68 74 L63 99" fill="none" stroke="${accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M34 46 L34 74', accent)}
  `,

  /* 34. Step-down excéntrico / Sentadilla búlgara en escalón */
  split_squat_stepdown: ({ uid, accent }) => `
    <rect x="34" y="86" width="28" height="14" rx="2" fill="none" stroke="${PROP_COLOR}" stroke-width="2.1"/>
    ${glowSpot(52, 68, 15, uid, accent)}
    <g class="bc-anim-squat">
      <circle cx="54" cy="24" r="7.2" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <line x1="54" y1="32" x2="52" y2="58" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Pierna sobre escalón -->
      <path d="M52 58 L58 72 L48 86" fill="none" stroke="${accent}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Pierna que desciende al frente -->
      <line x1="52" y1="58" x2="75" y2="96" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  `,

  /* 35. Peso muerto rumano / Bisagra de cadera (Isquiotibiales / Lumbar) */
  rdl_hamstring_hinge: ({ uid, accent }) => `
    ${glowSpot(48, 72, 16, uid, accent)}
    <g class="bc-anim-hinge" style="transform-origin: 48px 62px;">
      <circle cx="76" cy="38" r="7.3" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <line x1="70" y1="43" x2="48" y2="62" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="66" y1="46" x2="67" y2="76" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <rect x="62" y="75" width="10" height="6" rx="1.5" fill="${INK}"/>
    </g>
    <path d="M48 62 L45 80 L49 99" fill="none" stroke="${accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  `,

  /* 36. Curl femoral deslizante / Nórdico */
  hamstring_curl_bridge: ({ uid, accent }) => `
    ${glowSpot(68, 82, 15, uid, accent)}
    <circle cx="24" cy="91" r="6.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
    <line x1="31" y1="94" x2="58" y2="82" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <g class="bc-anim-heelslide" style="transform-origin: 58px 82px;">
      <path d="M58 82 L75 74 L88 98" fill="none" stroke="${accent}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="89" cy="96" r="4" fill="none" stroke="${PROP_COLOR}" stroke-width="1.8"/>
    </g>
  `,

  /* 37. Equilibrio propioceptivo a una pierna */
  single_leg_balance: ({ uid, accent }) => `
    <ellipse cx="60" cy="98" rx="16" ry="3.5" fill="none" stroke="${PROP_COLOR}" stroke-width="2"/>
    ${glowSpot(60, 82, 16, uid, accent)}
    <g class="bc-anim-balance" style="transform-origin: 60px 97px;">
      <circle cx="60" cy="24" r="7.5" fill="#f5e6c8" stroke="${INK}" stroke-width="2.1"/>
      <path d="M49 37 L71 37 L67 64 L53 64 Z" fill="none" stroke="${INK}" stroke-width="2.1"/>
      <line x1="49" y1="39" x2="26" y2="44" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="71" y1="39" x2="94" y2="44" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <!-- Pierna de apoyo propioceptivo -->
      <line x1="60" y1="64" x2="60" y2="97" stroke="${accent}" stroke-width="2.7" stroke-linecap="round"/>
      <!-- Pierna elevada -->
      <path d="M55 64 L44 76 L52 84" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  `,

  /* 38. Elevación / Descenso excéntrico de talón en escalón (Aquiles / Gemelos) */
  calf_raise_step: ({ uid, accent }) => `
    <rect x="52" y="88" width="34" height="12" rx="2" fill="none" stroke="${PROP_COLOR}" stroke-width="2.2"/>
    ${glowSpot(48, 78, 16, uid, accent)}
    <g class="bc-anim-bob-up">
      <circle cx="52" cy="22" r="7" fill="#f5e6c8" stroke="${INK}" stroke-width="2"/>
      <line x1="52" y1="29" x2="52" y2="58" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="52" y1="58" x2="50" y2="85" stroke="${accent}" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Pie apoyado en metatarso sobre borde de escalón -->
      <line x1="46" y1="88" x2="64" y2="88" stroke="${accent}" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    ${arrowArc('M36 94 L36 72', accent)}
  `,

  /* 39. Movilidad y fortalecimiento de tobillo con banda (4 direcciones) */
  ankle_band_4way: ({ uid, accent }) => `
    ${glowSpot(64, 78, 18, uid, accent)}
    <!-- Pierna inferior y tobillo en primer plano -->
    <path d="M52 24 L58 78" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M52 24 L58 78" stroke="#efe0be" stroke-width="3" stroke-linecap="round"/>
    <!-- Banda elástica anclada -->
    <line x1="102" y1="74" x2="80" y2="76" stroke="${BAND_COLOR}" stroke-width="2.4" stroke-dasharray="3 1"/>
    <!-- Pie moviéndose contra la banda -->
    <g class="bc-anim-wrist" style="transform-origin: 58px 78px;">
      <path d="M55 78 L86 72 L84 82 L54 84 Z" fill="#f5e6c8" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M76 58 Q92 68 84 90', accent)}
  `,

  /* 40. Liberación miofascial / rodillo y toalla para Fascia Plantar */
  plantar_roll_towel: ({ uid, accent }) => `
    ${glowSpot(62, 86, 17, uid, accent)}
    <!-- Pelota / rodillo bajo el arco plantar -->
    <circle cx="62" cy="93" r="6.5" fill="none" stroke="${BAND_COLOR}" stroke-width="2.4"/>
    <g class="bc-anim-pan-x">
      <line x1="52" y1="30" x2="54" y2="78" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M46 82 Q62 78 84 84 L80 88 Q62 83 47 87 Z" fill="#f5e6c8" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
    </g>
    ${arrowArc('M44 96 L80 96', accent)}
  `
};
