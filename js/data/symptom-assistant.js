/**
 * BodyChisp — Asistente Guiado "¿No sabes exactamente dónde te duele?"
 * Permite al usuario elegir una región general y marcar VARIAS opciones
 * (3 como máximo) sobre lo que siente, sugiriendo hasta 3 partes exactas del cuerpo.
 */

export const SYMPTOM_ZONES = [
  {
    id: 'espalda_dolor',
    icon: '🦴',
    label: 'Dolores de Espalda (Alta, Media, Cintura o Ciática)',
    options: [
      {
        id: 'esp_1',
        text: 'Me duele en el centro bajo al agacharme, estar sentado o toser',
        weights: { discos_lumbares_ciatica: 4, zona_lumbar: 3 }
      },
      {
        id: 'esp_2',
        text: 'El dolor corre hacia el glúteo o baja por detrás de la pierna',
        weights: { discos_lumbares_ciatica: 5, gluteos_piriforme: 4 }
      },
      {
        id: 'esp_3',
        text: 'Me duele cargando hacia un solo lado de la cintura (derecho o izquierdo)',
        weights: { cuadrado_lumbar: 5, sacroiliaca: 3, zona_lumbar: 2 }
      },
      {
        id: 'esp_4',
        text: 'Dolor puntual en los "hoyuelos" bajos al levantarme de una silla o girar en cama',
        weights: { sacroiliaca: 5, gluteos_piriforme: 2 }
      },
      {
        id: 'esp_5',
        text: 'Ardor o nudo entre los omóplatos / mitad de la espalda tras usar pantalla o manejar',
        weights: { romboides: 5, espalda_dorsal_toracica: 4, trapecio: 2 }
      },
      {
        id: 'esp_6',
        text: 'Siento la espalda media rígida, encorvada o molesta al respirar profundo',
        weights: { espalda_dorsal_toracica: 5, dorsal_ancho: 3, oblicuos: 2 }
      }
    ]
  },

  {
    id: 'cuello_hombro',
    icon: '🙆',
    label: 'Cuello, Hombro y Clavícula',
    options: [
      {
        id: 'ch_1',
        text: 'Tensión o rigidez en la nuca y hombros al girar o inclinar la cabeza',
        weights: { cervical: 5, trapecio: 4 }
      },
      {
        id: 'ch_2',
        text: 'Me duele el hombro al levantar el brazo de lado, peinarme o dormir sobre ese lado',
        weights: { manguito_rotador: 5, lig_coracohumeral: 3, deltoides: 2 }
      },
      {
        id: 'ch_3',
        text: 'Dolor exactamente en el huesito/punta superior del hombro (tras caída o press)',
        weights: { lig_acromioclavicular: 5, lig_coracoclavicular: 4 }
      },
      {
        id: 'ch_4',
        text: 'Siento inestabilidad, chasquido profundo o como si el hombro quisiera salirse',
        weights: { lig_glenohumerales: 5, manguito_rotador: 3 }
      },
      {
        id: 'ch_5',
        text: 'Dolor en la parte delantera del hombro al cargar o empujar hacia adelante',
        weights: { biceps: 4, lig_coracohumeral: 4, deltoides: 3 }
      },
      {
        id: 'ch_6',
        text: 'Nudos pesados encima de los hombros por estrés o computadora',
        weights: { trapecio: 5, cervical: 3, romboides: 2 }
      }
    ]
  },

  {
    id: 'brazo_codo',
    icon: '💪',
    label: 'Brazo y Codo (Todos sus Ligamentos y Tendones)',
    options: [
      {
        id: 'bc_1',
        text: 'Dolor en el huesito EXTERNO del codo al agarrar tazas, usar mouse o revés',
        weights: { codo_lateral: 5, lig_colateral_radial_codo: 3, lig_anular_radio: 2 }
      },
      {
        id: 'bc_2',
        text: 'Dolor en la cara INTERNA del codo (golf, lanzar, jalar o cargar peso)',
        weights: { codo_medial: 5, antebrazo: 2 }
      },
      {
        id: 'bc_3',
        text: 'Molestia al girar llaves, abrir frascos o usar desarmador cerca del codo externo',
        weights: { lig_anular_radio: 5, lig_colateral_radial_codo: 3, codo_lateral: 2 }
      },
      {
        id: 'bc_4',
        text: 'Dolor justo en el pliegue delantero del codo al cargar bolsas o garrafones',
        weights: { tendon_distal_biceps: 5, braquial_coracobraquial: 4, biceps: 3 }
      },
      {
        id: 'bc_5',
        text: 'Dolor DETRÁS del codo al estirar el brazo o hacer lagartijas',
        weights: { triceps: 5, lig_colateral_radial_codo: 2 }
      },
      {
        id: 'bc_6',
        text: 'Inestabilidad lateral en el codo tras caer apoyando la mano',
        weights: { lig_colateral_radial_codo: 5, codo_medial: 4, membrana_interosea_antebrazo: 2 }
      }
    ]
  },

  {
    id: 'muneca_mano',
    icon: '✋',
    label: 'Antebrazo, Muñeca, Pulgar y Mano',
    options: [
      {
        id: 'mm_1',
        text: 'Dolor en la muñeca del lado del dedo MEÑIQUE al girar la mano o jugar golf/pádel',
        weights: { lig_tfcc_muneca: 5, muneca_carpo: 2 }
      },
      {
        id: 'mm_2',
        text: 'Dolor justo en el CENTRO de la muñeca al doblarla para apoyarme en mesa o piso',
        weights: { lig_escafosemilunar_muneca: 5, muneca_carpo: 3 }
      },
      {
        id: 'mm_3',
        text: 'Dolor en la base del PULGAR / borde de muñeca al usar el celular o pellizcar',
        weights: { tendones_quervain_pulgar: 5, mano_dedos: 2 }
      },
      {
        id: 'mm_4',
        text: 'Hormigueo, adormecimiento o cansancio en la palma y muñeca (teclado/oficina)',
        weights: { muneca_carpo: 5, antebrazo: 3 }
      },
      {
        id: 'mm_5',
        text: 'Dolor profundo a mitad del antebrazo entre los dos huesos al cargar o apoyarme',
        weights: { membrana_interosea_antebrazo: 5, antebrazo: 4 }
      },
      {
        id: 'mm_6',
        text: 'Dolor o rigidez en los nudillos/dedos tras golpe de balón o esfuerzo de agarre',
        weights: { mano_dedos: 5, tendones_quervain_pulgar: 2 }
      }
    ]
  },

  {
    id: 'torso_cadera',
    icon: '🏃',
    label: 'Pecho, Abdomen, Cadera, Glúteo o Ingle',
    options: [
      {
        id: 'tc_1',
        text: 'Tirón en el pecho cerca de la axila al empujar o abrir los brazos',
        weights: { pectoral: 5, deltoides: 2 }
      },
      {
        id: 'tc_2',
        text: 'Dolor en las costillas laterales o abdomen al girar el tronco (golf, tenis, tos)',
        weights: { oblicuos: 5, abdomen_core: 3 }
      },
      {
        id: 'tc_3',
        text: 'Pellizco o chasquido en el pliegue delantero de la cadera al subir la rodilla',
        weights: { cadera_psoas: 5, aductores: 2 }
      },
      {
        id: 'tc_4',
        text: 'Tirón en la parte interna del muslo / ingle al correr, patear o abrir la pierna',
        weights: { aductores: 5, cadera_psoas: 2 }
      },
      {
        id: 'tc_5',
        text: 'Dolor lateral en el hueso de la cadera/glúteo al dormir sobre ese costado o caminar',
        weights: { gluteos_piriforme: 5, banda_iliotibial: 3, sacroiliaca: 2 }
      }
    ]
  },

  {
    id: 'muslo_rodilla',
    icon: '🦵',
    label: 'Muslo y Rodilla (Ligamentos, Meniscos y Tendones)',
    options: [
      {
        id: 'mr_1',
        text: 'Siento que la rodilla se me va, falla o tuve giro brusco con el pie plantado',
        weights: { lca_rodilla: 5, meniscos: 3, lcm_lcl_rodilla: 2 }
      },
      {
        id: 'mr_2',
        text: 'Molestia o bloqueo adentro al ponerme en cuclillas profundas o girar',
        weights: { meniscos: 5, lca_rodilla: 2 }
      },
      {
        id: 'mr_3',
        text: 'Dolor justo DEBAJO de la rótula al saltar, correr o bajar escaleras',
        weights: { tendon_rotuliano: 5, lig_rotuliano_retinacula: 3, cuadriceps: 2 }
      },
      {
        id: 'mr_4',
        text: 'Dolor alrededor/detrás de la tapita de la rodilla (rótula) después de estar sentado',
        weights: { lig_rotuliano_retinacula: 5, cuadriceps: 3, tendon_rotuliano: 2 }
      },
      {
        id: 'mr_5',
        text: 'Dolor en la cara INTERNA de la rodilla (por golpe lateral o 4 cm más abajo al subir escaleras)',
        weights: { lcm_lcl_rodilla: 5, pata_de_ganso: 5, meniscos: 2 }
      },
      {
        id: 'mr_6',
        text: 'Ardor en la cara EXTERNA de la rodilla al correr o pedalear, o dolor en la corva trasera',
        weights: { banda_iliotibial: 5, lcp_popliteo: 4, isquiotibiales: 3 }
      },
      {
        id: 'mr_7',
        text: 'Tirón muscular directo en el muslo (enfrente al patear o atrás al correr rápido)',
        weights: { isquiotibiales: 5, cuadriceps: 5 }
      }
    ]
  },

  {
    id: 'pierna_tobillo_pie',
    icon: '🦶',
    label: 'Espinilla, Pantorrilla, Tobillo y Pie',
    options: [
      {
        id: 'pt_1',
        text: 'Se me dobló el tobillo hacia adentro y duele por el huesito EXTERNO',
        weights: { lig_tobillo: 5, sindesmosis_tobillo: 2 }
      },
      {
        id: 'pt_2',
        text: 'Me duele la cara INTERNA del tobillo o justo ARRIBA del tobillo entre los dos huesos',
        weights: { lig_deltoideo_tobillo: 5, sindesmosis_tobillo: 5 }
      },
      {
        id: 'pt_3',
        text: 'Dolor en la planta del pie o talón en los primeros pasos al despertar en la mañana',
        weights: { fascia_plantar: 5, tendon_aquiles: 3 }
      },
      {
        id: 'pt_4',
        text: 'Rigidez o dolor en el cordón trasero arriba del talón al caminar o correr',
        weights: { tendon_aquiles: 5, gemelos_soleo: 3 }
      },
      {
        id: 'pt_5',
        text: 'Tirón agudo ("pedrada") o calambres frecuentes en la pantorrilla',
        weights: { gemelos_soleo: 5, tendon_aquiles: 2 }
      },
      {
        id: 'pt_6',
        text: 'Ardor en la espinilla delantera al correr/caminar rápido o dolor en empeine/metatarso',
        weights: { tibial_anterior: 5, pie_empeine: 4 }
      }
    ]
  }
];
