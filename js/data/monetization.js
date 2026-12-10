/**
 * BodyChisp — Configuración Comercial, Patrocinadores, Productos y Filtros de Actividad
 * =====================================================================================
 * Todos los correos comerciales enviados desde BodyChisp llegan directamente a:
 * jacecesarceballos@gmail.com
 */

export const COMMERCIAL_CONFIG = {
  ownerName: 'Dirección Comercial BodyChisp',
  // WhatsApp oficial de contacto comercial (+52 477 129 9840)
  whatsappNumber: '524771299840',
  // Correo real de recepción de todas las propuestas de publicidad, proteínas y patrocinios
  contactEmail: 'jacecesarceballos@gmail.com',
  currency: 'MXN',

  placements: {
    rehabProduct: {
      isPlaceholder: true,
      badge: 'Espacio Patrocinado · Salud y Rehabilitación',
      brand: 'Anuncia aquí tu Suplemento, Colágeno, Farmacia o Clínica',
      title: '¿Comercializas colágeno, analgésicos tópicos, suplementos articulares o fisioterapia?',
      description:
        'Llega directo a personas que buscan aliviar dolor y rehabilitar músculos o ligamentos específicos. Espacio disponible para marcas, farmacias y especialistas.',
      ctaText: '💼 Cotizar este espacio publicitario',
      externalUrl: ''
    },

    strengthProduct: {
      isPlaceholder: true,
      badge: 'Espacio Patrocinado · Proteínas y Rendimiento',
      brand: 'Anuncia aquí tu Marca de Proteína, Creatina o Equipo Deportivo',
      title: '¿Vendes proteína Whey, creatina, ligas de resistencia o tienes un gimnasio?',
      description:
        'Posiciona tu producto justo cuando el usuario está realizando su rutina de fortalecimiento muscular y prevención de lesiones.',
      ctaText: '💼 Anunciar mi proteína o marca aquí',
      externalUrl: ''
    },

    coverBanner: {
      isPlaceholder: true,
      text: '💼 ¿Vendes proteínas, suplementos, medicamentos de libre venta o tienes clínica? Anúnciate en BodyChisp →',
      ctaText: 'Contacto Comercial'
    }
  },

  adPackages: [
    {
      id: 'proteinas',
      label: 'Proteínas, Creatina y Nutrición Deportiva (Sección Fortalecer)',
      desc: 'Ideal para tiendas de suplementos, marcas de proteína, pre-entrenos y accesorios de gimnasio.'
    },
    {
      id: 'suplementos_med',
      label: 'Suplementos Articulares, Colágeno y Farmacia / OTC (Sección Rehabilitar)',
      desc: 'Ideal para colágeno hidrolizado, omega-3, analgésicos de libre venta, rodilleras y ortopedia.'
    },
    {
      id: 'clinica_medico',
      label: 'Directorio de Fisioterapeutas, Traumatólogos y Clínicas',
      desc: 'Aparece como especialista recomendado cuando persiste el dolor en una articulación o espalda.'
    },
    {
      id: 'patrocinio_global',
      label: 'Patrocinador Oficial en Portada + Todas las Zonas del Cuerpo',
      desc: 'Máxima visibilidad de marca al abrir BodyChisp en móvil y escritorio.'
    }
  ]
};

/**
 * Filtros opcionales por deporte, vida cotidiana y dolores de espalda en la Portada.
 */
export const SPORT_FILTERS = [
  {
    id: 'dolores_espalda',
    icon: '🦴',
    label: 'Dolores de Espalda',
    defaultView: 'posterior',
    partIds: [
      'cervical',
      'trapecio',
      'romboides',
      'espalda_dorsal_toracica',
      'dorsal_ancho',
      'zona_lumbar',
      'cuadrado_lumbar',
      'discos_lumbares_ciatica',
      'sacroiliaca',
      'gluteos_piriforme'
    ],
    warmup: [
      {
        title: 'Gato-Camello suave sin forzar',
        desc: 'Arquea y redondea la espalda muy despacio acompañando con tu respiración.',
        pose: 'thoracic_cat_cow',
        timerSec: 60
      },
      {
        title: 'Descarga lumbar (rodillas suaves)',
        desc: 'Lleva suave una rodilla hacia ti (acostado o sentado) para quitar presión en la cintura.',
        pose: 'lumbar_knee_to_chest',
        timerSec: 60
      },
      {
        title: 'Activar glúteos para proteger cintura',
        desc: 'Sube cadera o aprieta glúteos 10 veces lentas para que cargue la cadera y no tu espalda baja.',
        pose: 'glute_bridge',
        timerSec: 60
      }
    ]
  },
  {
    id: 'vida_cotidiana',
    icon: '🏠',
    label: 'Vida Cotidiana',
    defaultView: 'frontal',
    partIds: [
      'cervical',
      'zona_lumbar',
      'discos_lumbares_ciatica',
      'manguito_rotador',
      'tendon_distal_biceps',
      'muneca_carpo',
      'tendones_quervain_pulgar',
      'meniscos',
      'lig_rotuliano_retinacula',
      'fascia_plantar',
      'lig_tobillo'
    ],
    warmup: [
      {
        title: 'Cuello y hombros sin tensión',
        desc: 'Inclina suave la cabeza a cada lado y haz 10 círculos amplios con los hombros.',
        pose: 'neck_tilt',
        timerSec: 60
      },
      {
        title: 'Paso amplio para soltar cadera',
        desc: 'Da un paso al frente estirando suave la cadera (30 s por lado) para caminar cómodo.',
        pose: 'hip_flexor_lunge_stretch',
        timerSec: 60
      },
      {
        title: 'Rodillas y tobillos activos',
        desc: 'Haz 10 medias sentadillas lentas y sube talones 10 veces antes de tu día.',
        pose: 'squat_goblet',
        timerSec: 60
      }
    ]
  },
  {
    id: 'golf',
    icon: '⛳',
    label: 'Golf',
    defaultView: 'frontal',
    partIds: [
      'codo_medial',
      'codo_lateral',
      'lig_tfcc_muneca',
      'lig_anular_radio',
      'manguito_rotador',
      'oblicuos',
      'cuadrado_lumbar',
      'zona_lumbar',
      'cadera_psoas',
      'meniscos'
    ],
    warmup: [
      {
        title: 'Movilidad de espalda y giro suave',
        desc: 'Suelta espalda alta y cintura con movimiento fluido y sin jalones para preparar el swing.',
        pose: 'thoracic_cat_cow',
        timerSec: 60
      },
      {
        title: 'Hombros y omóplatos activos',
        desc: 'Abre pecho y lleva hombros atrás 15 veces suaves para proteger el manguito rotador.',
        pose: 'scapular_retraction',
        timerSec: 60
      },
      {
        title: 'Muñecas, codos y media sentadilla',
        desc: 'Mueve muñecas arriba/abajo para proteger el codo de golfista y haz 10 medias sentadillas.',
        pose: 'wrist_prayer_stretch',
        timerSec: 60
      }
    ]
  },
  {
    id: 'futbol',
    icon: '⚽',
    label: 'Fútbol',
    defaultView: 'frontal',
    partIds: [
      'lca_rodilla',
      'meniscos',
      'lcm_lcl_rodilla',
      'isquiotibiales',
      'aductores',
      'lig_tobillo',
      'sindesmosis_tobillo',
      'cuadriceps',
      'gemelos_soleo'
    ],
    warmup: [
      {
        title: 'Apertura de cadera e ingles (aductores)',
        desc: 'Balancea suave de lado a lado doblando una rodilla para calentar ingles y aductores.',
        pose: 'lateral_lunge',
        timerSec: 60
      },
      {
        title: 'Isquiotibiales (parte trasera del muslo)',
        desc: 'Inclina el tronco suave al frente con rodillas semidobladas 12 veces antes de patear o correr.',
        pose: 'rdl_hamstring_hinge',
        timerSec: 60
      },
      {
        title: 'Tobillos, pantorrillas y equilibrio',
        desc: 'Sube talones 15 veces y mantén equilibrio a una pierna para proteger rodilla y tobillo.',
        pose: 'single_leg_balance',
        timerSec: 60
      }
    ]
  },
  {
    id: 'padel_tenis',
    icon: '🎾',
    label: 'Pádel / Tenis',
    defaultView: 'frontal',
    partIds: [
      'codo_lateral',
      'codo_medial',
      'lig_anular_radio',
      'lig_tfcc_muneca',
      'manguito_rotador',
      'gemelos_soleo',
      'tendon_aquiles',
      'zona_lumbar'
    ],
    warmup: [
      {
        title: 'Hombro y manguito rotador',
        desc: 'Codos pegados al costado, abre antebrazos hacia afuera 15 veces para preparar saque y bandeja.',
        pose: 'shoulder_ext_rotation',
        timerSec: 60
      },
      {
        title: 'Muñeca y antebrazo (anti-codo de tenista)',
        desc: 'Abre y cierra puños y mueve muñecas arriba y abajo despacio para lubricar el codo.',
        pose: 'forearm_wrist_ext',
        timerSec: 60
      },
      {
        title: 'Pasos laterales y tendón de Aquiles',
        desc: 'Haz pasos laterales cortos y sube talones 15 veces para blindar gemelos y Aquiles.',
        pose: 'lateral_lunge',
        timerSec: 60
      }
    ]
  },
  {
    id: 'running',
    icon: '🏃',
    label: 'Running',
    defaultView: 'frontal',
    partIds: [
      'banda_iliotibial',
      'tibial_anterior',
      'fascia_plantar',
      'tendon_aquiles',
      'tendon_rotuliano',
      'pata_de_ganso',
      'gemelos_soleo',
      'gluteos_piriforme'
    ],
    warmup: [
      {
        title: 'Despertar pantorrillas y Aquiles',
        desc: 'Sube y baja talones lento 20 veces para calentar gemelos, sóleo y planta del pie.',
        pose: 'calf_raise_step',
        timerSec: 60
      },
      {
        title: 'Paso largo para soltar cadera',
        desc: 'Da un paso amplio al frente llevando suave la cadera adelante (30 s cada pierna).',
        pose: 'hip_flexor_lunge_stretch',
        timerSec: 60
      },
      {
        title: 'Rodillas y glúteos listos',
        desc: 'Realiza 12 sentadillas cortas y fluidas antes de empezar a trotar.',
        pose: 'squat_goblet',
        timerSec: 60
      }
    ]
  },
  {
    id: 'gimnasio',
    icon: '🏋️',
    label: 'Gimnasio / Pesas',
    defaultView: 'frontal',
    partIds: [
      'manguito_rotador',
      'lig_acromioclavicular',
      'lig_glenohumerales',
      'pectoral',
      'tendon_distal_biceps',
      'zona_lumbar',
      'discos_lumbares_ciatica',
      'tendon_rotuliano',
      'lig_escafosemilunar_muneca'
    ],
    warmup: [
      {
        title: 'Abrir hombros, pecho y escápulas',
        desc: 'Junta omóplatos atrás 15 veces y haz círculos de hombros antes de tocar barras o mancuernas.',
        pose: 'scapular_retraction',
        timerSec: 60
      },
      {
        title: 'Sentadilla controlada sin peso',
        desc: 'Baja lento con espalda recta 12 veces para lubricar cadera, rodillas y tobillos.',
        pose: 'squat_goblet',
        timerSec: 60
      },
      {
        title: 'Activar abdomen y faja lumbar',
        desc: 'Aprieta abdomen firme (en plancha corta o de pie) respirando controlado antes de cargar peso.',
        pose: 'plank_forearm',
        timerSec: 60
      }
    ]
  },
  {
    id: 'oficina',
    icon: '💻',
    label: 'Oficina / Postura',
    defaultView: 'posterior',
    partIds: [
      'cervical',
      'trapecio',
      'romboides',
      'espalda_dorsal_toracica',
      'zona_lumbar',
      'muneca_carpo',
      'tendones_quervain_pulgar',
      'cadera_psoas'
    ],
    warmup: [
      {
        title: 'Aliviar cuello adelantado',
        desc: 'Lleva suave la barbilla hacia atrás 10 veces y relaja los hombros lejos de las orejas.',
        pose: 'neck_chin_tuck',
        timerSec: 60
      },
      {
        title: 'Abrir pecho y espalda alta',
        desc: 'Abre los brazos hacia atrás respirando profundo para quitar la postura encorvada.',
        pose: 'chest_stretch_doorway',
        timerSec: 60
      },
      {
        title: 'Soltar muñecas y cintura',
        desc: 'Estira suave palmas y dedos y ponte de pie unos segundos para reactivar piernas.',
        pose: 'wrist_prayer_stretch',
        timerSec: 60
      }
    ]
  },
  {
    id: 'combate',
    icon: '🥊',
    label: 'Box / Contacto',
    defaultView: 'frontal',
    partIds: [
      'mano_dedos',
      'lig_escafosemilunar_muneca',
      'tendones_quervain_pulgar',
      'deltoides',
      'lig_glenohumerales',
      'cervical',
      'oblicuos',
      'triceps'
    ],
    warmup: [
      {
        title: 'Cuello y giro cervical suave',
        desc: 'Gira e inclina la cabeza despacio a ambos lados sin rebotes bruscos.',
        pose: 'neck_rotation',
        timerSec: 60
      },
      {
        title: 'Muñecas, nudillos y hombros',
        desc: 'Gira muñecas, abre/cierra puños y lanza golpes suaves al aire sin fuerza.',
        pose: 'wrist_prayer_stretch',
        timerSec: 60
      },
      {
        title: 'Puntas de pies y cintura',
        desc: 'Mueve talones arriba/abajo ligero sobre puntas girando suave el tronco.',
        pose: 'calf_raise_step',
        timerSec: 60
      }
    ]
  }
];
