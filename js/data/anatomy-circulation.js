/**
 * BodyChisp — Mapa Vascular-Estructural de Uniones Anatómicas (Origen ↔ Inserción)
 * Muestra con circulación dinámica Roja y Azul de dónde a dónde va cada músculo,
 * tendón y ligamento en todas las partes del cuerpo al acercar el zoom.
 */

function mirrorSvgPath(d) {
  return d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, xStr, yStr) => {
    const mx = (100 - Number(xStr)).toFixed(2);
    return `${mx},${yStr}`;
  });
}

function expandFlows(definitions) {
  const result = [];
  for (const item of definitions) {
    const paths = [...item.paths];
    const anchors = [...(item.anchors || [])];

    if (item.bilateral) {
      for (const p of item.paths) {
        paths.push(mirrorSvgPath(p));
      }
      for (const [ax, ay] of item.anchors || []) {
        anchors.push([Number((100 - ax).toFixed(2)), ay]);
      }
    }

    // Calcular centro aproximado para respuesta de lupa focal
    let sumX = 0;
    let sumY = 0;
    if (anchors.length > 0) {
      for (const [ax, ay] of anchors) {
        sumX += ax;
        sumY += ay;
      }
      sumX /= anchors.length;
      sumY /= anchors.length;
    } else {
      sumX = 50;
      sumY = 50;
    }

    result.push({
      id: item.id,
      scale: item.scale || 'macro', // 'macro' | 'medium' | 'micro'
      minZoom: item.minZoom || 1.16,
      cx: Number(sumX.toFixed(1)),
      cy: Number(sumY.toFixed(1)),
      paths,
      anchors
    });
  }
  return result;
}

/* ==========================================================================
   VISTA FRONTAL (ANTERIOR): TODAS LAS REGIONES DEL CUERPO HUMANO
   ========================================================================== */
const FRONTAL_DEFINITIONS = [
  // 1. CUELLO Y COLUMNA CERVICAL ANTERIOR (Esternocleidomastoideo y Escalenos: Mastoides -> Esternón/Clavícula)
  {
    id: 'cervical',
    scale: 'medium',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [47.8, 28.5],
      [49.6, 32.5],
      [47.0, 31.4]
    ],
    paths: [
      'M 47.8,28.5 Q 48.7,30.5 49.6,32.5',
      'M 47.5,28.8 Q 47.2,30.2 47.0,31.4'
    ]
  },

  // 2. HOMBRO, CLAVÍCULA Y CÁPSULA LIGAMENTARIA
  {
    id: 'lig_acromioclavicular',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [40.7, 31.0],
      [42.9, 31.3]
    ],
    paths: [
      'M 40.7,31.0 Q 41.8,30.9 42.9,31.3',
      'M 40.8,31.3 L 42.8,31.5'
    ]
  },
  {
    id: 'lig_coracoclavicular',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [43.2, 31.3],
      [43.1, 32.8]
    ],
    paths: [
      'M 43.0,31.3 L 42.9,32.8',
      'M 43.5,31.4 L 43.2,32.8'
    ]
  },
  {
    id: 'lig_coracohumeral',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [56.9, 32.5],
      [59.6, 32.1]
    ],
    paths: [
      'M 56.9,32.5 Q 58.3,31.9 59.6,32.1'
    ]
  },
  {
    id: 'lig_glenohumerales',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [41.7, 32.9],
      [39.8, 33.5],
      [39.9, 34.6]
    ],
    paths: [
      'M 41.7,32.9 Q 40.7,33.1 39.8,33.5',
      'M 41.7,33.4 Q 40.8,33.8 39.8,34.1',
      'M 41.6,33.9 Q 40.7,34.5 39.9,34.6'
    ]
  },
  {
    id: 'deltoides',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [43.2, 31.2],
      [40.6, 31.1],
      [36.6, 32.6]
    ],
    paths: [
      'M 43.2,31.2 Q 39.8,31.4 36.6,32.6',
      'M 40.6,31.1 Q 38.6,31.6 36.6,32.6',
      'M 41.6,32.2 Q 39.0,32.6 36.6,32.6'
    ]
  },

  // 3. BRAZO, CODO, ANTEBRAZO, MUÑECA, PULGAR Y MANO (AMBOS BRAZOS COMPLETOS)
  {
    id: 'biceps',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [39.8, 32.4],
      [30.2, 33.3]
    ],
    paths: [
      'M 39.8,32.4 Q 35.0,31.8 30.2,33.3',
      'M 39.6,32.9 Q 35.0,32.8 30.2,33.3'
    ]
  },
  {
    id: 'braquial_coracobraquial',
    scale: 'medium',
    minZoom: 1.52,
    bilateral: true,
    anchors: [
      [39.6, 33.5],
      [30.1, 34.0]
    ],
    paths: [
      'M 39.6,33.5 Q 35.0,34.3 30.1,34.0',
      'M 36.2,33.5 Q 33.2,34.1 30.1,34.0'
    ]
  },
  {
    id: 'tendon_distal_biceps',
    scale: 'micro',
    minZoom: 1.5,
    bilateral: true,
    anchors: [
      [32.2, 33.0],
      [29.1, 33.4]
    ],
    paths: [
      'M 32.2,33.0 Q 30.6,33.2 29.1,33.4'
    ]
  },
  {
    id: 'codo_medial',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [31.1, 34.2],
      [29.0, 34.4]
    ],
    paths: [
      'M 31.1,34.2 Q 30.0,34.6 29.0,34.4',
      'M 31.0,34.0 L 29.3,34.2'
    ]
  },
  {
    id: 'codo_lateral',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [69.0, 32.5],
      [71.8, 32.7]
    ],
    paths: [
      'M 69.0,32.5 Q 70.4,32.4 71.8,32.7'
    ]
  },
  {
    id: 'lig_colateral_radial_codo',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [69.3, 32.6],
      [70.9, 33.5]
    ],
    paths: [
      'M 69.3,32.6 Q 70.1,33.1 70.9,33.5'
    ]
  },
  {
    id: 'lig_anular_radio',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [68.5, 32.9],
      [68.6, 34.2]
    ],
    paths: [
      'M 68.5,32.9 Q 69.4,33.55 68.6,34.2'
    ]
  },
  {
    id: 'antebrazo',
    scale: 'macro',
    minZoom: 1.18,
    bilateral: true,
    anchors: [
      [69.8, 32.8],
      [69.8, 34.1],
      [79.1, 32.9],
      [79.1, 33.7]
    ],
    paths: [
      'M 69.8,32.8 Q 74.5,32.3 79.1,32.9',
      'M 69.8,34.1 Q 74.5,34.2 79.1,33.7',
      'M 70.2,33.4 L 79.0,33.3'
    ]
  },
  {
    id: 'membrana_interosea_antebrazo',
    scale: 'medium',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [28.6, 33.1],
      [21.8, 33.2]
    ],
    paths: [
      'M 28.6,33.1 L 21.8,33.2',
      'M 27.6,32.8 L 26.2,33.6 M 25.6,32.8 L 24.2,33.6 M 23.6,32.8 L 22.3,33.6'
    ]
  },
  {
    id: 'muneca_carpo',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [20.7, 32.2],
      [20.5, 33.9]
    ],
    paths: [
      'M 20.7,32.2 Q 20.3,33.05 20.5,33.9',
      'M 21.1,32.3 L 20.9,33.9'
    ]
  },
  {
    id: 'lig_tfcc_muneca',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [21.3, 33.8],
      [19.5, 34.0]
    ],
    paths: [
      'M 21.3,33.8 Q 20.4,34.1 19.5,34.0'
    ]
  },
  {
    id: 'lig_escafosemilunar_muneca',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [79.1, 32.5],
      [79.8, 33.5]
    ],
    paths: [
      'M 79.1,32.5 Q 79.5,33.0 79.8,33.5'
    ]
  },
  {
    id: 'tendones_quervain_pulgar',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [21.1, 32.3],
      [16.7, 30.8]
    ],
    paths: [
      'M 21.1,32.3 Q 19.0,31.5 16.7,30.8'
    ]
  },
  {
    id: 'mano_dedos',
    scale: 'medium',
    minZoom: 1.3,
    bilateral: true,
    anchors: [
      [79.6, 32.9],
      [85.6, 31.8],
      [86.1, 32.6],
      [85.4, 33.4]
    ],
    paths: [
      'M 79.6,32.6 L 85.6,31.8',
      'M 79.6,32.9 L 86.1,32.6',
      'M 79.6,33.2 L 85.4,33.4',
      'M 79.5,33.5 L 84.4,33.8'
    ]
  },

  // 4. TORSO, PECTORALES, ABDOMEN, OBLICUOS, CADERA E INGLE
  {
    id: 'pectoral',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [50.4, 32.6],
      [50.4, 35.0],
      [50.6, 37.0],
      [59.4, 33.4]
    ],
    paths: [
      'M 50.4,32.6 Q 55.0,32.4 59.4,33.4',
      'M 50.4,35.0 Q 55.2,34.8 59.4,33.4',
      'M 50.6,37.0 Q 55.6,36.8 59.4,33.4'
    ]
  },
  {
    id: 'abdomen_core',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [48.5, 37.2],
      [49.4, 50.6]
    ],
    paths: [
      'M 48.5,37.2 C 48.2,41.5 48.5,46.2 49.4,50.6',
      'M 47.2,37.8 C 46.9,41.8 47.4,46.2 49.1,50.4'
    ]
  },
  {
    id: 'oblicuos',
    scale: 'macro',
    minZoom: 1.18,
    bilateral: true,
    anchors: [
      [57.2, 38.4],
      [56.8, 41.8],
      [56.5, 45.2],
      [52.4, 48.6]
    ],
    paths: [
      'M 57.2,38.4 Q 55.2,41.6 52.8,44.2',
      'M 56.8,41.8 Q 54.8,44.8 52.5,47.0',
      'M 56.5,45.2 Q 54.6,47.2 52.4,48.6'
    ]
  },
  {
    id: 'cadera_psoas',
    scale: 'medium',
    minZoom: 1.24,
    bilateral: true,
    anchors: [
      [43.3, 47.3],
      [49.2, 51.1],
      [45.6, 52.4]
    ],
    paths: [
      'M 43.3,47.3 Q 46.2,49.4 49.2,51.1',
      'M 45.4,45.8 Q 45.2,49.2 45.6,52.4'
    ]
  },
  {
    id: 'aductores',
    scale: 'macro',
    minZoom: 1.2,
    bilateral: true,
    anchors: [
      [50.8, 51.6],
      [53.0, 56.2],
      [52.5, 60.2]
    ],
    paths: [
      'M 50.8,51.6 Q 52.1,53.9 53.0,56.2',
      'M 50.7,52.0 Q 51.8,56.2 52.5,60.2'
    ]
  },

  // 5. MUSLO, COMPLEJO LIGAMENTARIO DE RODILLA, PIERNA, TOBILLO Y PIE
  {
    id: 'cuadriceps',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [44.4, 48.2],
      [46.2, 63.1]
    ],
    paths: [
      'M 44.4,48.2 Q 45.4,55.6 46.2,63.1',
      'M 43.0,51.2 Q 42.4,57.4 45.4,63.1',
      'M 46.4,53.2 Q 48.0,58.8 46.9,63.2'
    ]
  },
  {
    id: 'banda_iliotibial',
    scale: 'macro',
    minZoom: 1.22,
    bilateral: true,
    anchors: [
      [57.1, 47.8],
      [55.6, 66.3]
    ],
    paths: [
      'M 57.1,47.8 C 58.5,54.0 57.5,60.8 55.6,66.3'
    ]
  },
  {
    id: 'lig_rotuliano_retinacula',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [44.6, 63.9],
      [47.8, 63.9]
    ],
    paths: [
      'M 44.6,63.9 Q 46.2,63.2 47.8,63.9',
      'M 44.7,64.6 Q 46.2,65.2 47.7,64.6'
    ]
  },
  {
    id: 'lca_rodilla',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [45.3, 63.8],
      [47.0, 65.4]
    ],
    paths: [
      'M 45.3,63.8 L 47.0,65.4'
    ]
  },
  {
    id: 'meniscos',
    scale: 'micro',
    minZoom: 1.35,
    bilateral: true,
    anchors: [
      [52.2, 64.9],
      [55.4, 64.9]
    ],
    paths: [
      'M 52.2,64.8 Q 53.0,65.3 53.6,64.8',
      'M 54.0,64.8 Q 54.7,65.3 55.4,64.8'
    ]
  },
  {
    id: 'lcm_lcl_rodilla',
    scale: 'medium',
    minZoom: 1.3,
    bilateral: true,
    anchors: [
      [48.0, 63.4],
      [47.9, 66.8],
      [44.4, 63.6],
      [44.4, 66.4]
    ],
    paths: [
      'M 48.0,63.4 L 47.9,66.8',
      'M 44.4,63.6 L 44.4,66.4'
    ]
  },
  {
    id: 'tendon_rotuliano',
    scale: 'micro',
    minZoom: 1.28,
    bilateral: true,
    anchors: [
      [53.8, 65.1],
      [53.7, 67.4]
    ],
    paths: [
      'M 53.8,65.1 L 53.7,67.4'
    ]
  },
  {
    id: 'pata_de_ganso',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [48.4, 65.0],
      [47.2, 67.6]
    ],
    paths: [
      'M 48.4,65.0 Q 47.9,66.4 47.2,67.6',
      'M 48.1,64.5 Q 47.7,66.1 47.2,67.6'
    ]
  },
  {
    id: 'tibial_anterior',
    scale: 'macro',
    minZoom: 1.18,
    bilateral: true,
    anchors: [
      [45.2, 67.2],
      [47.5, 79.2]
    ],
    paths: [
      'M 45.2,67.2 C 45.4,71.5 46.1,75.8 47.5,79.2',
      'M 44.6,68.0 C 44.5,72.0 45.5,75.8 46.6,78.4'
    ]
  },
  {
    id: 'sindesmosis_tobillo',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [54.4, 76.5],
      [52.7, 76.9]
    ],
    paths: [
      'M 54.4,76.5 L 52.7,76.9'
    ]
  },
  {
    id: 'lig_tobillo',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [54.5, 77.6],
      [53.1, 78.8]
    ],
    paths: [
      'M 54.5,77.6 L 53.1,78.8',
      'M 54.5,77.6 L 54.3,79.1'
    ]
  },
  {
    id: 'lig_deltoideo_tobillo',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [51.9, 77.5],
      [52.6, 79.0]
    ],
    paths: [
      'M 51.9,77.5 L 52.6,79.0',
      'M 51.9,77.5 L 51.8,79.0'
    ]
  },
  {
    id: 'pie_empeine',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [46.8, 78.2],
      [45.0, 81.0],
      [46.8, 81.1],
      [48.1, 81.0]
    ],
    paths: [
      'M 46.8,78.2 L 45.0,81.0',
      'M 46.8,78.2 L 46.8,81.1',
      'M 46.8,78.2 L 48.1,81.0'
    ]
  }
];

/* ==========================================================================
   VISTA POSTERIOR (ESPALDA, BRAZOS POSTERIORES, COLUMNA, GLÚTEOS Y PIERNAS)
   ========================================================================== */
const POSTERIOR_DEFINITIONS = [
  // 1. CERVICAL POSTERIOR Y LIGAMENTO NUCAL
  {
    id: 'cervical',
    scale: 'medium',
    minZoom: 1.16,
    bilateral: false,
    anchors: [
      [50.0, 26.2],
      [50.0, 30.8]
    ],
    paths: [
      'M 50.0,26.2 L 50.0,30.8',
      'M 48.5,26.8 Q 48.7,28.8 48.8,30.8',
      'M 51.5,26.8 Q 51.3,28.8 51.2,30.8'
    ]
  },

  // 2. TRAPECIO (Fibras Superiores, Medias e Inferiores hasta T12)
  {
    id: 'trapecio',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [49.5, 27.2],
      [41.8, 31.2],
      [49.7, 41.0]
    ],
    paths: [
      'M 49.5,27.2 Q 45.6,29.8 41.8,31.2',
      'M 49.6,32.2 L 43.2,32.0',
      'M 49.7,41.0 Q 46.5,36.6 43.4,32.3'
    ]
  },

  // 3. MANGUITO ROTADOR Y CÁPSULA POSTERIOR DEL HOMBRO
  {
    id: 'manguito_rotador',
    scale: 'medium',
    minZoom: 1.2,
    bilateral: true,
    anchors: [
      [55.2, 33.2],
      [55.6, 35.4],
      [59.7, 32.6]
    ],
    paths: [
      'M 55.2,33.2 Q 57.5,32.7 59.7,32.6',
      'M 55.6,35.4 Q 57.8,34.1 59.7,32.6'
    ]
  },
  {
    id: 'lig_glenohumerales',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [58.3, 33.6],
      [60.1, 34.2]
    ],
    paths: [
      'M 58.3,33.6 Q 59.2,34.1 60.1,34.2',
      'M 58.4,33.1 L 60.0,33.5'
    ]
  },

  // 4. BRAZO POSTERIOR (TRÍCEPS, CODO, ANTEBRAZO DORSAL Y LIGAMENTOS DEL CARPO)
  {
    id: 'triceps',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [39.8, 33.0],
      [30.3, 33.7]
    ],
    paths: [
      'M 39.8,32.6 Q 35.0,32.2 30.3,33.7',
      'M 39.6,33.6 Q 35.0,34.2 30.3,33.7'
    ]
  },
  {
    id: 'codo_lateral',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [69.1, 33.3],
      [71.8, 33.1]
    ],
    paths: [
      'M 69.1,33.3 Q 70.5,33.0 71.8,33.1'
    ]
  },
  {
    id: 'lig_colateral_radial_codo',
    scale: 'micro',
    minZoom: 1.55,
    bilateral: true,
    anchors: [
      [69.2, 33.6],
      [70.8, 34.4]
    ],
    paths: [
      'M 69.2,33.6 L 70.8,34.4'
    ]
  },
  {
    id: 'membrana_interosea_antebrazo',
    scale: 'medium',
    minZoom: 1.5,
    bilateral: true,
    anchors: [
      [29.4, 33.4],
      [21.2, 33.2]
    ],
    paths: [
      'M 29.4,33.0 Q 25.2,32.6 21.2,32.9',
      'M 29.4,33.8 Q 25.2,33.9 21.2,33.5',
      'M 28.4,33.4 L 22.0,33.3'
    ]
  },
  {
    id: 'muneca_carpo',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [20.8, 32.2],
      [20.6, 33.9],
      [14.8, 32.8]
    ],
    paths: [
      'M 20.8,32.2 L 20.6,33.9',
      'M 20.5,32.7 L 15.0,32.0',
      'M 20.5,33.1 L 14.8,32.8',
      'M 20.5,33.5 L 15.2,33.7'
    ]
  },
  {
    id: 'lig_tfcc_muneca',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [21.3, 33.8],
      [19.6, 34.0]
    ],
    paths: [
      'M 21.3,33.8 L 19.6,34.0'
    ]
  },
  {
    id: 'lig_escafosemilunar_muneca',
    scale: 'micro',
    minZoom: 1.58,
    bilateral: true,
    anchors: [
      [79.0, 32.5],
      [79.7, 33.5]
    ],
    paths: [
      'M 79.0,32.5 L 79.7,33.5'
    ]
  },

  // 5. ESPALDA MEDIA Y BAJA, COLUMNA VERTEBRAL Y ARTICULACIÓN SACROILÍACA
  {
    id: 'romboides',
    scale: 'medium',
    minZoom: 1.2,
    bilateral: true,
    anchors: [
      [49.6, 32.4],
      [45.3, 34.2],
      [45.6, 36.4]
    ],
    paths: [
      'M 49.6,32.4 L 45.3,34.2',
      'M 49.6,34.4 L 45.6,36.4'
    ]
  },
  {
    id: 'espalda_dorsal_toracica',
    scale: 'macro',
    minZoom: 1.18,
    bilateral: false,
    anchors: [
      [50.0, 31.0],
      [50.0, 41.2]
    ],
    paths: [
      'M 50.0,31.0 L 50.0,41.2',
      'M 48.9,31.6 L 48.9,41.0',
      'M 51.1,31.6 L 51.1,41.0'
    ]
  },
  {
    id: 'dorsal_ancho',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [51.8, 42.6],
      [54.2, 45.6],
      [59.6, 34.3]
    ],
    paths: [
      'M 51.8,42.6 Q 55.8,38.4 59.6,34.3',
      'M 54.2,45.6 Q 57.2,40.0 59.6,34.3',
      'M 51.2,39.4 Q 55.4,36.6 59.6,34.3'
    ]
  },
  {
    id: 'cuadrado_lumbar',
    scale: 'medium',
    minZoom: 1.24,
    bilateral: true,
    anchors: [
      [46.8, 41.6],
      [45.8, 46.5]
    ],
    paths: [
      'M 46.8,41.6 L 45.8,46.5',
      'M 47.6,42.0 L 46.6,46.6'
    ]
  },
  {
    id: 'zona_lumbar',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [48.9, 41.4],
      [49.1, 47.5]
    ],
    paths: [
      'M 48.9,41.4 L 49.1,47.5'
    ]
  },
  {
    id: 'discos_lumbares_ciatica',
    scale: 'medium',
    minZoom: 1.22,
    bilateral: false,
    anchors: [
      [50.0, 44.2],
      [46.8, 51.4],
      [53.2, 51.4]
    ],
    paths: [
      'M 50.0,44.2 L 50.0,48.2',
      'M 50.0,47.4 Q 48.2,49.4 46.8,51.4',
      'M 50.0,47.4 Q 51.8,49.4 53.2,51.4'
    ]
  },
  {
    id: 'sacroiliaca',
    scale: 'micro',
    minZoom: 1.28,
    bilateral: true,
    anchors: [
      [50.5, 47.4],
      [53.4, 48.2],
      [52.8, 49.6]
    ],
    paths: [
      'M 50.5,47.4 L 53.4,48.2',
      'M 50.5,48.4 L 52.8,49.6'
    ]
  },

  // 6. GLÚTEOS, ISQUIOTIBIALES, FOSA POPLÍTEA/LCP, GEMELOS, AQUILES Y FASCIA PLANTAR
  {
    id: 'gluteos_piriforme',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [48.8, 47.6],
      [45.6, 46.9],
      [42.6, 53.2]
    ],
    paths: [
      'M 45.6,46.9 Q 43.4,49.8 42.6,53.2',
      'M 48.8,47.6 Q 45.6,50.6 42.6,53.2',
      'M 49.0,49.8 Q 46.0,52.8 43.2,54.6'
    ]
  },
  {
    id: 'isquiotibiales',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [53.8, 54.4],
      [52.2, 65.4],
      [55.7, 65.6]
    ],
    paths: [
      'M 53.8,54.4 Q 52.7,59.8 52.2,65.4',
      'M 53.8,54.4 Q 55.2,59.8 55.7,65.6'
    ]
  },
  {
    id: 'lcp_popliteo',
    scale: 'micro',
    minZoom: 1.32,
    bilateral: true,
    anchors: [
      [44.8, 64.1],
      [47.6, 65.8]
    ],
    paths: [
      'M 44.8,64.1 L 47.6,65.8',
      'M 47.4,64.1 L 45.2,65.6'
    ]
  },
  {
    id: 'gemelos_soleo',
    scale: 'macro',
    minZoom: 1.16,
    bilateral: true,
    anchors: [
      [52.5, 64.8],
      [55.2, 64.8],
      [53.5, 73.0]
    ],
    paths: [
      'M 52.5,64.8 Q 51.8,69.2 53.5,73.0',
      'M 55.2,64.8 Q 56.0,69.2 53.5,73.0'
    ]
  },
  {
    id: 'tendon_aquiles',
    scale: 'medium',
    minZoom: 1.2,
    bilateral: true,
    anchors: [
      [46.5, 72.8],
      [46.7, 79.8]
    ],
    paths: [
      'M 46.5,72.8 L 46.7,79.8'
    ]
  },
  {
    id: 'fascia_plantar',
    scale: 'micro',
    minZoom: 1.28,
    bilateral: true,
    anchors: [
      [53.3, 80.1],
      [56.0, 81.1]
    ],
    paths: [
      'M 53.3,80.1 Q 54.6,80.8 56.0,81.1'
    ]
  }
];

export const ANATOMY_CIRCULATION_FLOWS = {
  frontal: expandFlows(FRONTAL_DEFINITIONS),
  posterior: expandFlows(POSTERIOR_DEFINITIONS)
};
