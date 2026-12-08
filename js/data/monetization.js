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
    ]
  }
];
