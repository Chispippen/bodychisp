/**
 * BodyChisp — Base Anatómica Región Torso, Espalda, Core y Cadera
 */

export const ANATOMY_CORE = [
  {
    id: 'pectoral',
    name: 'Pectoral Mayor y Tendón Pectoral',
    shortLabel: 'Pectoral Mayor y Tendón',
    latin: 'Musculus pectoralis major',
    category: 'musculo',
    typeLabel: 'Músculo y Tendón Torácico Anterior',
    region: 'torso',
    commonInjuries: 'Distensión o tirón pectoral en press/fondos, tendinitis en la inserción cerca de la axila, acortamiento postural.',
    summary: 'Potente músculo en abanico que aduce, empuja y rota internamente el brazo desde el esternón y clavícula hasta el húmero.',
    rehab: [
      {
        title: 'Isométrico Pectoral Suave ("Palma contra Palma")',
        pose: 'wrist_prayer_stretch',
        dose: '4 series × 25 s al 35% de esfuerzo',
        timerSec: 25,
        desc: 'Une las palmas frente al esternón y presiona suavemente una contra otra activando el pectoral sin estirar el tendón lesionado.',
        tip: 'Comienza con presión leve y aumenta solo si hay cero dolor.'
      },
      {
        title: 'Apertura Pectoral Progresiva en Marco',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s cómodos',
        timerSec: 25,
        desc: 'Con codos apoyados un poco más abajo del hombro, avanza ligeramente el pecho sintiendo alivio suave sin tirón brusco.',
        tip: 'En desgarro reciente espera 7–10 días antes de estirar intenso.'
      },
      {
        title: 'Empuje Controlado en Pared (Wall Push-Up)',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones lentas',
        timerSec: 35,
        desc: 'Apoya las manos en la pared a ancho medio y realiza flexiones suaves reintroduciendo carga al tendón pectoral.',
        tip: 'Baja en 3 segundos manteniendo escápulas estables.'
      },
      {
        title: 'Floor Press Corto con Peso Mínimo',
        pose: 'chest_press_floor',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Acostado boca arriba en el piso, empuja mancuernas muy ligeras aprovechando que el suelo protege de bajar en exceso.',
        tip: 'Codos a 45° del torso, nunca abiertos a 90°.'
      },
      {
        title: 'Retracción Escapular con Banda',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Activa la espalda alta para abrir naturalmente la caja torácica y quitar tensión pasiva al tendón pectoral.',
        tip: 'Pecho erguido y respiración costal amplia.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (reparación de la unión miotendinosa axilar), Creatina monohidratada + Leucina/Proteína (síntesis miofibrilar), Omega-3 EPA/DHA, Magnesio glicinato y Curcumina para reducir inflamación y dolor.',
    strengthen: [
      {
        title: 'Floor Press con Mancuernas (Press en Suelo)',
        pose: 'chest_press_floor',
        dose: '4 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'El ejercicio más seguro y potente para reconstruir fuerza pectoral protegiendo el hombro y tendón.',
        tip: 'Toca suavemente el suelo con los tríceps durante 1 segundo y sube.'
      },
      {
        title: 'Lagartija Clásica o Inclinada (Push-Up)',
        pose: 'push_up',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desciende el cuerpo recto como tabla y empuja el piso juntando imaginariamente tus manos.',
        tip: 'Glúteos y abdomen firmes durante toda la serie.'
      },
      {
        title: 'Press con Banda Elástica desde Espalda',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Pasa una liga detrás de tu espalda alta y empuja ambos brazos al frente cruzando ligeramente al final.',
        tip: 'Máxima contracción pectoral sin riesgo en la parte baja.'
      },
      {
        title: 'Push-Up Excéntrico en 4 Segundos',
        pose: 'push_up',
        dose: '3 series × 8 repeticiones lentas',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desciende contando 4 segundos con control absoluto para blindar el tendón pectoral contra tirones.',
        tip: 'Apoya rodillas al subir si necesitas conservar técnica limpia.'
      },
      {
        title: 'Press Neutro Alternado Acostado',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones por brazo',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Sostén una mancuerna arriba mientras el otro brazo baja y sube en agarre neutro.',
        tip: 'Desarrolla estabilidad unilateral de pecho y core.'
      },
      {
        title: 'Plancha Alta con Desplazamiento Controlado',
        pose: 'plank_forearm',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'En posición de lagartija alta, transfiere suavemente el peso de un brazo al otro manteniendo pecho y serrato activos.',
        tip: 'Empuja siempre el piso lejos de ti.'
      }
    ]
  },

  {
    id: 'romboides',
    name: 'Romboides y Escápula (Espalda Media Interescapular)',
    shortLabel: 'Romboides / Escápula',
    latin: 'Musculi rhomboidei major et minor',
    category: 'musculo',
    typeLabel: 'Músculos Estabilizadores Escapulares',
    region: 'torso',
    commonInjuries: 'Dolor punzante entre los omóplatos ("contractura interescapular"), fatiga postural por pantallas o conducir.',
    summary: 'Unen el borde interno de la escápula con la columna dorsal manteniendo los hombros alineados y erguidos.',
    rehab: [
      {
        title: 'Gato-Camello Enfocando Omóplatos',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 12 repeticiones suaves',
        timerSec: 40,
        desc: 'En cuatro puntos, deja hundir suavemente el pecho juntando omóplatos y luego empuja separándolos para masajear los romboides.',
        tip: 'Coordina con respiraciones profundas que abran las costillas.'
      },
      {
        title: 'Retracción Escapular Sentado con Pausa',
        pose: 'scapular_retraction',
        dose: '3 series × 12 repeticiones (sostener 4 s)',
        timerSec: 40,
        desc: 'Lleva los codos ligeramente atrás imaginando que sostienes un lápiz entre tus omóplatos sin subir los hombros.',
        tip: 'Despierta romboides inhibidos por estar encorvado.'
      },
      {
        title: 'Apertura Pectoral en Puerta (Libera Tracción)',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Un pecho acortado jala constantemente a los romboides causándoles dolor; abrir el pecho les quita esa tensión de raíz.',
        tip: 'Siente cómo tus hombros descansan atrás sin esfuerzo.'
      },
      {
        title: 'Deslizamiento Suave en Pared (Wall Slide)',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Mueve las escápulas con fluidez sobre la parrilla costal apoyado en pared.',
        tip: 'Mantén nuca larga y costillas cerradas.'
      },
      {
        title: 'Remo Ligero de Bombeo con Liga Suave',
        pose: 'row_pull',
        dose: '3 series × 15 repeticiones fluidas',
        timerSec: 40,
        desc: 'Realiza remos suaves de alta repetición para llevar sangre fresca y oxígeno a la contractura interescapular.',
        tip: 'El movimiento activo alivia los nudos dorsales más rápido que el reposo total.'
      }
    ],
    supplements: 'Magnesio bisglicinato o malato (relajación de contracturas dorsales), Omega-3 EPA/DHA, Vitamina D3 + K2, Complejo B y Curcumina con piperina para disminuir dolor muscular interescapular.',
    strengthen: [
      {
        title: 'Band Pull-Apart (Apertura Horizontal con Liga)',
        pose: 'scapular_retraction',
        dose: '4 series × 15–20 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Separa la banda hasta tocar ligeramente el pecho manteniendo brazos extendidos y omóplatos firmes.',
        tip: 'Ten una liga junto a tu escritorio para hacerlo a diario.'
      },
      {
        title: 'Remo Horizontal con Pausa de 2 Segundos',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Tira con liga o mancuernas hacia el abdomen sosteniendo 2 segundos la contracción entre los omóplatos.',
        tip: 'No jales con el cuello; jala desde el centro de la espalda.'
      },
      {
        title: 'Aperturas en "T" y "W" Inclinado',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Con el torso inclinado 45°, abre los brazos en letra T con pulgares al techo activando directo los romboides.',
        tip: 'Usa mancuernas ligeras (1–3 kg) con técnica impecable.'
      },
      {
        title: 'Jalón Vertical al Pecho (Lat Pulldown)',
        pose: 'lat_pulldown',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Baja la barra o banda hacia la clavícula juntando y deprimiendo las escápulas.',
        tip: 'Saca ligeramente el pecho al recibir la barra.'
      },
      {
        title: 'Rotación Externa Bilateral con Banda',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Sujeta una liga con ambas manos, codos a 90° y abre los antebrazos al mismo tiempo juntando escápulas.',
        tip: 'Corrige los hombros redondeados rápidamente.'
      },
      {
        title: 'Bird-Dog con Estabilidad Escapular',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Extiende brazo y pierna contrarios sin dejar que el hombro de apoyo se hunda.',
        tip: 'Conecta la fuerza escapular con el core profundo.'
      }
    ]
  },

  {
    id: 'dorsal_ancho',
    name: 'Dorsal Ancho (Latissimus Dorsi)',
    shortLabel: 'Dorsal Ancho',
    latin: 'Musculus latissimus dorsi',
    category: 'musculo',
    typeLabel: 'Gran Músculo de la Espalda',
    region: 'torso',
    commonInjuries: 'Tirón dorsal al jalar, nadar, sacar en tenis/pádel o hacer dominadas; rigidez lateral de espalda.',
    summary: 'El músculo más extenso de la espalda; conecta el húmero con la columna y la pelvis generando potencia de tracción y estabilidad troncal.',
    rehab: [
      {
        title: 'Movilidad Torácica y Dorsal Gato-Camello',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 ciclos lentos',
        timerSec: 40,
        desc: 'Moviliza suavemente toda la fascia toracolumbar y las inserciones bajas del dorsal ancho con tu respiración.',
        tip: 'Al exhalar lleva ligeramente la cadera atrás estirando el costado.'
      },
      {
        title: 'Deslizamiento Controlado en Pared (Flexión Suave)',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Eleva progresivamente los brazos sobre la pared recuperando la elasticidad longitudinal del dorsal sin tirones.',
        tip: 'Evita arquear la espalda baja al subir los brazos.'
      },
      {
        title: 'Remo Isométrico Suave con Banda',
        pose: 'row_pull',
        dose: '3 series × 25 s por lado',
        timerSec: 25,
        desc: 'Sostén una liga a medio recorrido con el codo junto a las costillas activando el dorsal sin dolor.',
        tip: 'Mantén el hombro lejos de la oreja.'
      },
      {
        title: 'Jalón Ligero de Activación Dorsal',
        pose: 'lat_pulldown',
        dose: '3 series × 15 repeticiones suaves',
        timerSec: 40,
        desc: 'Con banda anclada arriba, baja los brazos con tensión ligera bombeando sangre reparadora a las fibras.',
        tip: 'Concéntrate en sentir el costado debajo de la axila.'
      },
      {
        title: 'Dead Bug con Extensión Corta de Brazo',
        pose: 'dead_bug',
        dose: '3 series × 8 por lado',
        timerSec: 40,
        desc: 'Acostado boca arriba, lleva el brazo hacia atrás solo hasta donde la espalda baja permanezca pegada al piso.',
        tip: 'Enseña al dorsal a alargarse con el core protegido.'
      }
    ],
    supplements: 'Proteína / Aminoácidos esenciales ricos en Leucina + Creatina monohidratada (reparación muscular), Magnesio glicinato, Omega-3 EPA/DHA y Curcumina con Bromelina para disminuir inflamación y dolor fibrilar.',
    strengthen: [
      {
        title: 'Remo Horizontal con Banda o Mancuerna',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Lleva el codo hacia tu bolsillo trasero activando con fuerza la fibra media y baja del dorsal.',
        tip: 'Imagina jalar con el codo, no con la mano.'
      },
      {
        title: 'Jalón Vertical al Pecho (Lat Pulldown)',
        pose: 'lat_pulldown',
        dose: '4 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tracciona de arriba hacia abajo ensanchando y fortaleciendo todo el dorsal ancho.',
        tip: 'Controla la subida en 3 segundos sintiendo el estiramiento activo.'
      },
      {
        title: 'Pullover con Banda o Mancuerna Acostado',
        pose: 'dead_bug',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Acostado boca arriba con brazos casi rectos, lleva el peso ligeramente atrás de la cabeza y regrésalo sobre el pecho.',
        tip: 'Fortalece el dorsal en su posición estirada previniendo desgarros.'
      },
      {
        title: 'Bird-Dog con Tensión Dorsal-Glútea',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Activa la cadena cruzada posterior que une el dorsal derecho con el glúteo izquierdo a través de la fascia lumbar.',
        tip: 'Pausa 2 segundos en extensión completa.'
      },
      {
        title: 'Plancha Frontal con Arrastre Escapular',
        pose: 'plank_forearm',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'En plancha sobre antebrazos, tracciona imaginariamente tus codos hacia tus pies activando dorsales y abdomen al máximo.',
        tip: 'Sentirás cómo todo el torso se vuelve sólido.'
      },
      {
        title: 'Bisagra / Peso Muerto Rumano (Estabilidad Dorsal)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Mantén las mancuernas pegadas a tus muslos activando los dorsales para blindar la columna.',
        tip: 'Imagina exprimir naranjas bajo tus axilas.'
      }
    ]
  },

  {
    id: 'abdomen_core',
    name: 'Recto Abdominal y Pared Profunda del Core (Transverso)',
    shortLabel: 'Abdomen y Core',
    latin: 'Musculus rectus et transversus abdominis',
    category: 'musculo',
    typeLabel: 'Faja Muscular Abdominal',
    region: 'torso',
    commonInjuries: 'Distensión abdominal en deportes de saque/tiro, debilidad post-inactividad, sobrecarga de línea alba o dolor lumbar asociado.',
    summary: 'Faja muscular anterior y profunda que presuriza el tronco, estabiliza la columna y transfiere fuerza entre piernas y brazos.',
    rehab: [
      {
        title: 'Respiración Diafragmática + Activación de Transverso',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 10 respiraciones lentas',
        timerSec: 40,
        desc: 'Acostado con rodillas flexionadas, inhala expandiendo costillas y exhala largo cerrando suavemente el abdomen como una faja.',
        tip: 'Sin aguantar la respiración ni arquear el cuello.'
      },
      {
        title: 'Báscula Pélvica Suave en Tapete',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Aplana suavemente el hueco lumbar contra el piso usando el abdomen bajo, sostén 3 segundos y relaja.',
        tip: 'Movimiento pequeño y controlado, ideal tras un tirón abdominal.'
      },
      {
        title: 'Dead Bug Corto (Solo Talones Alternados)',
        pose: 'dead_bug',
        dose: '3 series × 10 toques alternados',
        timerSec: 40,
        desc: 'Con rodillas a 90°, baja lentamente un talón a tocar el suelo y regresa sin que la espalda baja se despegue.',
        tip: 'Si sientes tirón, acorta la distancia del pie.'
      },
      {
        title: 'Cuadrupedia con Elevación Mínima o Bird-Dog Corto',
        pose: 'bird_dog',
        dose: '3 series × 8 por lado',
        timerSec: 40,
        desc: 'En cuatro puntos, desliza un pie hacia atrás manteniendo el abdomen firme y la pelvis horizontal.',
        tip: 'Imagina un vaso de agua sobre tu espalda baja que no debe caer.'
      },
      {
        title: 'Gato-Camello Suave sin Hiperextensión',
        pose: 'thoracic_cat_cow',
        dose: '2 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Moviliza con suavidad la pared abdominal evitando arquear bruscamente hacia abajo si hubo distensión reciente.',
        tip: 'Prioriza la fase de exhalación redondeando suavemente.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (soporte de la línea alba y fascias abdominales), Magnesio glicinato, Proteína/Aminoácidos esenciales, Glutamina y Omega-3 / Curcumina para recuperación tisular y menor dolor.',
    strengthen: [
      {
        title: 'Dead Bug Completo (Brazo y Pierna Opuestos)',
        pose: 'dead_bug',
        dose: '4 series × 10 repeticiones por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Extiende brazo y pierna contrarios lentamente mientras tu abdomen sella la zona lumbar contra el suelo.',
        tip: 'Más efectivo y seguro para tus discos que 100 abdominales clásicos.'
      },
      {
        title: 'Plancha Frontal sobre Antebrazos (RKC Plank)',
        pose: 'plank_forearm',
        dose: '4 series × 30–45 s',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Mantén cuerpo en línea recta apretando glúteos, cuádriceps y abdomen mientras respiras corto y firme.',
        tip: 'Si la cadera cae, descansa y retoma con postura perfecta.'
      },
      {
        title: 'Bird-Dog con Pausa Isométrica',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado (pausa 3 s)',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Integra el core anterior con los estabilizadores posteriores de columna.',
        tip: 'Aprieta el puño del brazo extendido para irradiar estabilidad.'
      },
      {
        title: 'Plancha Lateral Bilateral',
        pose: 'side_plank',
        dose: '3 series × 30 s por lado',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Sostén el tronco lateralmente en línea recta desde cabeza hasta pies (o rodillas en versión inicial).',
        tip: 'Empuja el suelo con el antebrazo para proteger el hombro.'
      },
      {
        title: 'Puente con Marcha Controlada',
        pose: 'glute_bridge',
        dose: '3 series × 12 alternancias',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desde puente de glúteo arriba, despega ligeramente un pie 2 segundos sin que la pelvis gire ni caiga.',
        tip: 'Control anti-rotacional puro.'
      },
      {
        title: 'Push-Up Estricto con Core Anti-Extensión',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Una lagartija bien ejecutada es una plancha en movimiento que exige máxima rigidez abdominal.',
        tip: 'Que el pecho toque primero antes que los muslos.'
      }
    ]
  },

  {
    id: 'oblicuos',
    name: 'Oblicuos Externo/Interno, Serrato y Costillas',
    shortLabel: 'Oblicuos y Serrato',
    latin: 'Musculi obliqui abdominis · Serratus anterior',
    category: 'musculo',
    typeLabel: 'Musculatura Rotadora y Lateral del Torso',
    region: 'torso',
    commonInjuries: 'Tirón intercostal o de oblicuo al girar/batear/golpear en tenis-golf-boxeo, dolor al toser o girar el tronco.',
    summary: 'Controlan la rotación, inclinación lateral y frenado torsor del tronco, además de fijar la escápula a las costillas.',
    rehab: [
      {
        title: 'Respiración Costal Lateral Suave Acostado',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 10 ciclos lentos',
        timerSec: 40,
        desc: 'Coloca tus manos a los lados de las costillas bajas, inhala suavemente expandiendo sin dolor y exhala cerrando despacio.',
        tip: 'Restaura elasticidad a intercostales y oblicuos tras un tirón.'
      },
      {
        title: 'Plancha Lateral Corta sobre Rodillas',
        pose: 'side_plank',
        dose: '3 series × 20 s por lado',
        timerSec: 20,
        desc: 'Apoya antebrazo y rodillas dobladas a 90°, elevando suavemente la cadera para activar el oblicuo de forma isométrica.',
        tip: 'Sin giros bruscos; la isometría repara sin desgarrar.'
      },
      {
        title: 'Dead Bug Anti-Rotación Suave',
        pose: 'dead_bug',
        dose: '3 series × 8 por lado',
        timerSec: 35,
        desc: 'Mantén ambas caderas pegadas por igual al tapete mientras mueves lentamente una extremidad a la vez.',
        tip: 'Concéntrate en que las costillas no se abran.'
      },
      {
        title: 'Movilidad Torácica Controlada en Cuadrupedia',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Moviliza suavemente la caja torácica y el serrato empujando el piso con las palmas al exhalar.',
        tip: 'Movimiento libre de dolor (máximo 2/10 de molestia).'
      },
      {
        title: 'Press Anti-Rotación Isométrico con Liga (Pallof Suave)',
        pose: 'scapular_retraction',
        dose: '3 series × 20 s por lado',
        timerSec: 20,
        desc: 'Con una liga suave anclada a tu costado, sostén las manos frente al pecho evitando que la banda te gire.',
        tip: 'Rehabilita la función estabilizadora real de los oblicuos.'
      }
    ],
    supplements: 'Magnesio bisglicinato, Colágeno hidrolizado + Vitamina C (fascia oblicua y uniones condrocostales), Omega-3 EPA/DHA, Proteína/Leucina y Curcumina con piperina para disminuir dolor al respirar o girar.',
    strengthen: [
      {
        title: 'Plancha Lateral Completa',
        pose: 'side_plank',
        dose: '4 series × 35 s por lado',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Alinea hombro, cadera y tobillos fortaleciendo oblicuos y cuadrado lumbar sin comprimir la columna.',
        tip: 'Empuja la cadera alta hacia el techo.'
      },
      {
        title: 'Press Pallof Dinámico con Banda Elástica',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Con la liga jalando lateralmente, extiende tus brazos al frente del pecho, pausa 2 segundos y regresa sin rotar.',
        tip: 'El rey del fortalecimiento funcional de oblicuos para deportes.'
      },
      {
        title: 'Bird-Dog Cruzado Lento',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Conecta oblicuo interno y externo con cadera y hombro contrarios.',
        tip: 'Exhala fuerte al extender.'
      },
      {
        title: 'Push-Up Plus (Activación de Serrato Anterior)',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Al llegar arriba en la lagartija, empuja 3 cm extra redondeando ligeramente la espalda alta.',
        tip: 'Fortalece las "costillas laterales" del serrato.'
      },
      {
        title: 'Dead Bug Cruzado con Pausa',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Sostén 2 segundos abajo resistiendo el arqueo y giro costal.',
        tip: 'Exhala todo el aire en la pausa.'
      },
      {
        title: 'Caminata de Maleta Unilateral (Suitcase Carry)',
        pose: 'grip_squeeze',
        dose: '3 series × 35 s por mano',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Camina erguido sosteniendo una sola mancuerna en una mano sin permitir que tu torso se incline hacia ningún lado.',
        tip: 'Trabaja intensamente el oblicuo del lado libre.'
      }
    ]
  },

  {
    id: 'zona_lumbar',
    name: 'Zona Lumbar, Fascia Toracolumbar y Ligamento Iliolumbar',
    shortLabel: 'Zona Lumbar y Lig. Iliolumbar',
    latin: 'Regio lumbalis · Ligamentum iliolumbale',
    category: 'ligamento',
    typeLabel: 'Columna, Músculos y Ligamentos Lumbares',
    region: 'torso',
    commonInjuries: 'Lumbalgia mecánica ("espalda trabada"), esguince lumbar o del ligamento iliolumbar, sobrecarga al agacharse o estar mucho sentado.',
    summary: 'Complejo de vértebras lumbares, erectores espinales, multífidos, fascia toracolumbar y ligamentos iliolumbares que soportan todo el peso superior.',
    rehab: [
      {
        title: 'Rodillas al Pecho y Mecedora Lumbar Suave',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 30 s suaves',
        timerSec: 30,
        desc: 'Acostado boca arriba, abraza suavemente una o ambas rodillas hacia el pecho descomprimiendo las facetas lumbares.',
        tip: 'Si tienes molestia discal al doblar, lleva solo una rodilla a la vez con la otra apoyada.'
      },
      {
        title: 'Gato-Camello en Rango Cómodo (Sin Forzar Extremos)',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 ciclos fluidos',
        timerSec: 40,
        desc: 'En cuatro puntos (sin carga vertical sobre la columna), mueve suavemente la pelvis y espalda lubricando discos y ligamentos.',
        tip: 'Muévete solo en la zona media donde se siente alivio.'
      },
      {
        title: 'Puente Glúteo Terapéutico Corto',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Aprieta los glúteos y eleva suavemente la cadera hasta alinear rodillas-cadera-hombros sin arquear en exceso la cintura.',
        tip: 'Cuando los glúteos despiertan, la zona lumbar deja de cargar sola.'
      },
      {
        title: 'Bird-Dog Inicial (El "Big 3" de Columna)',
        pose: 'bird_dog',
        dose: '3 series × 8 por lado (sostener 5 s)',
        timerSec: 45,
        desc: 'Extiende pierna hacia atrás a ras del piso o horizontal manteniendo la zona lumbar totalmente neutra y estable.',
        tip: 'No levantes el pie más arriba de la cadera para no pellizcar lumbares.'
      },
      {
        title: 'Estiramiento Suave de Psoas (Libera Tracción Lumbar)',
        pose: 'hip_flexor_lunge_stretch',
        dose: '3 series × 25 s por lado',
        timerSec: 25,
        desc: 'El músculo psoas nace en las vértebras lumbares; al estirarlo suavemente en posición de caballero quitas jalón anterior a tu espalda baja.',
        tip: 'Aprieta el glúteo de la pierna trasera antes de avanzar 2 cm.'
      }
    ],
    supplements: 'Magnesio bisglicinato (300–400 mg para aliviar espasmo muscular lumbar), Colágeno hidrolizado + Vitamina C (ligamento iliolumbar y fascia toracolumbar), Omega-3 EPA/DHA (2 g/día), Complejo B neurotrópico (B1-B6-B12 si hay irradiación) y Curcumina + Boswellia para reducir dolor.',
    strengthen: [
      {
        title: 'Tríada Protectora: Bird-Dog Estricto',
        pose: 'bird_dog',
        dose: '4 series × 8 por lado (pausa 6 s)',
        timerSec: 48,
        level: 'Inicial',
        desc: 'Activa multífidos lumbares profundos con compresión espinal mínima.',
        tip: 'Empuja el talón hacia atrás en vez de hacia el techo.'
      },
      {
        title: 'Plancha Lateral (Estabilidad de Cuadrado Lumbar)',
        pose: 'side_plank',
        dose: '3 series × 30 s por lado',
        timerSec: 30,
        level: 'Inicial',
        desc: 'Fortalece los estabilizadores laterales que protegen el ligamento iliolumbar.',
        tip: 'Inicia desde rodillas si lo necesitas y progresa a pies.'
      },
      {
        title: 'Dead Bug Anti-Extensión Lumbar',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Entrena al core para mantener la columna lumbar fija mientras brazos y piernas se mueven.',
        tip: 'Tu cintura no debe cambiar de posición ni un milímetro.'
      },
      {
        title: 'Puente de Glúteo con Pausa Superior',
        pose: 'glute_bridge',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Construye potencia en glúteos e isquiotibiales para proteger la espalda al levantar objetos.',
        tip: 'Costillas alineadas con pelvis, sin hiperextender.'
      },
      {
        title: 'Plancha Frontal Activa',
        pose: 'plank_forearm',
        dose: '3 series × 35–45 s',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Genera una coraza 360° alrededor de la columna lumbar.',
        tip: 'Aprieta glúteos para evitar que la cintura se hunda.'
      },
      {
        title: 'Bisagra de Cadera / Peso Muerto Rumano Ligero',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Aprende a doblarte desde la cadera manteniendo la columna neutra y fuerte bajo carga controlada.',
        tip: 'Lleva la cadera hacia atrás como si cerraras la puerta de un auto con los glúteos.'
      }
    ]
  },

  {
    id: 'sacroiliaca',
    name: 'Articulación Sacroilíaca y Ligamentos Sacroilíacos',
    shortLabel: 'Art. y Lig. Sacroilíacos',
    latin: 'Articulatio sacroiliaca · Ligamenta sacroiliaca',
    category: 'articulacion',
    typeLabel: 'Articulación y Ligamentos Pelvi-Sacros',
    region: 'torso',
    commonInjuries: 'Sacroileítis, dolor puntual en los "hoyuelos" bajos de la espalda unilateral al levantarse de la silla, caminar o girar en cama.',
    summary: 'Transmite las fuerzas entre la columna vertebral y los huesos ilíacos de la pelvis mediante algunos de los ligamentos más fuertes del cuerpo.',
    rehab: [
      {
        title: 'Compresión Isométrica de Balón (Reset Pélvico)',
        pose: 'adductor_squeeze',
        dose: '4 series × 8 compresiones de 5 s',
        timerSec: 40,
        desc: 'Acostado o sentado con rodillas a 90°, coloca un balón o cojín firme entre las rodillas y aprieta con fuerza moderada y simétrica.',
        tip: 'Equilibra fuerzas entre sínfisis púbica y articulación sacroilíaca.'
      },
      {
        title: 'Puente Bilateral Simétrico con Minibanda',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Con una minibanda suave sobre las rodillas, empuja ligeramente hacia afuera mientras subes la pelvis de forma pareja.',
        tip: 'Los glúteos comprimen y estabilizan("force closure") los ligamentos sacroilíacos.'
      },
      {
        title: 'Clamshell Suave (Almeja Lateral)',
        pose: 'clamshell_hip',
        dose: '3 series × 12 por lado',
        timerSec: 35,
        desc: 'De costado con pies juntos, abre la rodilla superior sin rotar la pelvis hacia atrás.',
        tip: 'Activa el glúteo medio que centra la articulación sacroilíaca al caminar.'
      },
      {
        title: 'Rodilla al Pecho Suave sin Torsión Brusca',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Acerca ambas rodillas de forma simétrica al pecho para relajar la tensión cápsulo-ligamentaria posterior.',
        tip: 'Evita estiramientos asimétricos extremos en fase muy inflamada.'
      },
      {
        title: 'Dead Bug Simétrico Corto',
        pose: 'dead_bug',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Activa el transverso abdominal, cuya contracción cierra y protege mecánicamente el anillo pélvico.',
        tip: 'Exhala suave como empañando un espejo al activar.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y II + Vitamina C (soporte de ligamentos sacroilíacos y fibrocartílago), Glucosamina + Condroitina + MSM, Omega-3 EPA/DHA y Curcumina con Boswellia serrata para disminuir inflamación sacroilíaca y dolor.',
    strengthen: [
      {
        title: 'Puente de Glúteo con Abducción de Banda',
        pose: 'glute_bridge',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Sube cadera manteniendo tensión constante en minibanda y pausa 2 segundos arriba.',
        tip: 'El pilar número uno de estabilidad sacroilíaca.'
      },
      {
        title: 'Clamshell con Liga Media/Fuerte',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece rotadores externos y abductores profundos de cadera.',
        tip: 'Apoya tu espalda contra una pared para asegurar cero trampa pélvica.'
      },
      {
        title: 'Bird-Dog Cruzado (Cadena Dorsal-Glútea)',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'El dorsal ancho y el glúteo mayor opuesto tensan la fascia cruzando directamente sobre la articulación sacroilíaca para blindarla.',
        tip: 'Sostén 3 segundos cada extensión.'
      },
      {
        title: 'Sentadilla Bilateral con Minibanda',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desciende con pies simétricos empujando rodillas ligeramente contra la liga para mantener pelvis nivelada.',
        tip: 'Prioriza ejercicios bilaterales simétricos antes de zancadas largas.'
      },
      {
        title: 'Plancha Frontal y Lateral',
        pose: 'plank_forearm',
        dose: '3 series × 35 s',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Refuerza toda la cincha lumbo-pélvica.',
        tip: 'Mantén ambos huesos ilíacos mirando exactamente igual al suelo.'
      },
      {
        title: 'Peso Muerto Rumano Bilateral Simétrico',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Integra glúteos, isquiotibiales y espalda en cadena posterior completa.',
        tip: 'Sube apretando glúteos sin empujar la pelvis de más.'
      }
    ]
  },

  {
    id: 'cadera_psoas',
    name: 'Ligamento Inguinal, Flexores de Cadera (Psoas) y Labrum',
    shortLabel: 'Cadera, Psoas y Lig. Inguinal',
    latin: 'Musculus iliopsoas · Ligamentum inguinale',
    category: 'ligamento',
    typeLabel: 'Músculo, Ligamento y Articulación de Cadera',
    region: 'torso',
    commonInjuries: 'Tendinitis del psoas, pinzamiento femoroacetabular leve, chasquido anterior de cadera, tirón frontal al patear o correr.',
    summary: 'El psoas-ilíaco y la cápsula anterior con sus ligamentos elevan el muslo y estabilizan la cabeza femoral dentro del acetábulo.',
    rehab: [
      {
        title: 'Estiramiento Activo de Psoas con Retroversión Pélvica',
        pose: 'hip_flexor_lunge_stretch',
        dose: '3 series × 30 s por lado',
        timerSec: 30,
        desc: 'Con una rodilla apoyada en cojín, mete ligeramente el coxis apretando el glúteo trasero; sentirás estiramiento limpio frente a la cadera sin hundir lumbares.',
        tip: 'No te lances muy adelante: el secreto es apretar el glúteo trasero.'
      },
      {
        title: 'Puente de Glúteo (Inhibición Recíproca del Psoas)',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones (pausa 3 s)',
        timerSec: 40,
        desc: 'Al activar con firmeza el glúteo mayor, el sistema nervioso relaja automáticamente el psoas sobrecargado.',
        tip: 'Siente cómo se abre el pliegue inguinal arriba.'
      },
      {
        title: 'Isométrico Suave de Flexión de Cadera Acostado',
        pose: 'dead_bug',
        dose: '3 series × 6 presiones de 5 s por pierna',
        timerSec: 35,
        desc: 'Acostado boca arriba con rodilla a 90°, coloca tu mano sobre el muslo y haz una presión ligera del 30% sin pellizco.',
        tip: 'Si sientes pellizco muy cerrado, abre ligeramente la rodilla 15° hacia afuera.'
      },
      {
        title: 'Clamshell Lateral para Centrado Femoral',
        pose: 'clamshell_hip',
        dose: '3 series × 12 por lado',
        timerSec: 35,
        desc: 'Activa rotadores profundos posteriores que jalan suavemente la cabeza femoral hacia atrás quitando presión al labrum anterior.',
        tip: 'Movimiento controlado sin balancear cintura.'
      },
      {
        title: 'Mecedora Cuadrúpeda Corta (Rock-Back)',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'En cuatro puntos con espalda recta, lleva la cadera hacia atrás solo hasta antes de cualquier pinzamiento frontal y regresa.',
        tip: 'Lubrica la cápsula de la cadera sin carga vertical.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y UC-II tipo II (soporte del labrum acetabular, cápsula y tendón del psoas) + Vitamina C, Glucosamina + Condroitina, Omega-3 EPA/DHA, Magnesio y Curcumina para disminuir inflamación profunda de cadera.',
    strengthen: [
      {
        title: 'Dead Bug con Marcha Controlada / Banda en Pies',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Coloca una minibanda alrededor de ambos empeines y sostén una rodilla a 90° mientras la otra estira al frente.',
        tip: 'Fortalece el psoas en longitud saludable junto con el core.'
      },
      {
        title: 'Puente Glúteo Unilateral o con Banda',
        pose: 'glute_bridge',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Un glúteo potente evita que la cabeza del fémur se deslice hacia adelante irritando el psoas y el labrum.',
        tip: 'Empuja el suelo con todo el talón.'
      },
      {
        title: 'Clamshell y Abducción Lateral con Liga',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Blinda la estabilidad lateral de la cadera.',
        tip: 'Sostén 1 segundo en máxima apertura.'
      },
      {
        title: 'Sentadilla Copa hasta Rango Cómodo (90°)',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Separa pies a ancho de hombros con puntas 15° afuera bajando controlado sin rebotar abajo.',
        tip: 'Respeta tu anatomía de cadera encontrando tu ancho de pies más cómodo.'
      },
      {
        title: 'Equilibrio Unipodal con Elevación de Rodilla',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'De pie en una pierna, sostén la rodilla contraria a 90° estabilizando pelvis y flexores al mismo tiempo.',
        tip: 'Que la cadera no caiga hacia un lado.'
      },
      {
        title: 'Sentadilla Dividida / Split Squat Controlada',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Fortalece una cadera en flexión y la trasera en extensión activa bajo control total.',
        tip: 'Desciende en 3 segundos.'
      }
    ]
  },

  {
    id: 'gluteos_piriforme',
    name: 'Glúteo Mayor, Glúteo Medio y Piriforme',
    shortLabel: 'Glúteos y Piriforme',
    latin: 'Musculi glutei maximus, medius et piriformis',
    category: 'musculo',
    typeLabel: 'Musculatura Posterior y Lateral de Cadera',
    region: 'torso',
    commonInjuries: 'Síndrome del piriforme / falsa ciática, tendinopatía glútea lateral (trocanteritis / dolor al dormir sobre ese lado), debilidad pélvica.',
    summary: 'Motor principal para correr, subir escaleras y estabilizar horizontalmente la pelvis y la rodilla en cada paso.',
    rehab: [
      {
        title: 'Puente Glúteo Isométrico Suave',
        pose: 'glute_bridge',
        dose: '4 series × 30 s arriba',
        timerSec: 30,
        desc: 'Eleva la pelvis apretando ambos glúteos y mantén la posición arriba sin arquear lumbares.',
        tip: 'Reduce el dolor lateral de cadera (trocanteritis) sin comprimir el tendón contra el hueso.'
      },
      {
        title: 'Clamshell Controlado sin Cruzar Piernas',
        pose: 'clamshell_hip',
        dose: '3 series × 12 por lado',
        timerSec: 35,
        desc: 'Coloca una almohada entre tus rodillas si hay dolor lateral al acostarte de lado y abre suavemente la rodilla superior.',
        tip: 'Evita cruzar las piernas al sentarte durante la rehabilitación.'
      },
      {
        title: 'Abrazo Suave de Rodilla Recta al Pecho',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 25 s por pierna',
        timerSec: 25,
        desc: 'Acerca la rodilla suavemente hacia el hombro del mismo lado (sin forzar cruce excesivo si hay trocanteritis) para descomprimir el piriforme.',
        tip: 'Respiración profunda relajando la cadera.'
      },
      {
        title: 'Abducción Isométrica Sentado con Liga o Manos',
        pose: 'adductor_squeeze',
        dose: '3 series × 8 empujes de 6 s hacia afuera',
        timerSec: 40,
        desc: 'Sentado con pies firmes, coloca tus manos o una minibanda por fuera de las rodillas y empuja suavemente hacia afuera.',
        tip: 'Excelente para activar glúteo medio sin ningún roce tendinoso.'
      },
      {
        title: 'Bird-Dog enfocando Extensión Glútea',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 40,
        desc: 'Extiende la pierna hacia atrás apretando conscientemente el glúteo antes que el muslo.',
        tip: 'Conexión mente-músculo esencial para rehabilitar la marcha.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (si hay tendinopatía del glúteo medio/trocánter), Magnesio bisglicinato (relajación del espasmo del piriforme), Complejo B si irrita nervio ciático, Omega-3 EPA/DHA y Curcumina con piperina para disminuir dolor.',
    strengthen: [
      {
        title: 'Puente de Glúteo / Hip Thrust con Pausa',
        pose: 'glute_bridge',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Empuja fuerte con los talones llevando la cadera a extensión completa con pausa de 2 segundos.',
        tip: 'Mira ligeramente al frente manteniendo mentón recogido.'
      },
      {
        title: 'Clamshell con Minibanda Firme',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Desarrolla resistencia en glúteo medio posterior y rotadores externos.',
        tip: 'No dejes que la banda te regrese de golpe.'
      },
      {
        title: 'Caminata Lateral "Monster Walk" / Sentadilla con Banda',
        pose: 'squat_goblet',
        dose: '3 series × 12 pasos o sentadillas',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'En media sentadilla con minibanda sobre rodillas o tobillos, mantén rodillas alineadas con el segundo dedo del pie.',
        tip: 'Corrige el colapso de rodilla hacia adentro.'
      },
      {
        title: 'Step-Down / Subida a Escalón Controlada',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Sube y baja de un escalón manteniendo la pelvis horizontal y la rodilla perfectamente recta sobre el pie.',
        tip: 'Inclina ligeramente el torso adelante para cargar más el glúteo.'
      },
      {
        title: 'Peso Muerto Rumano (RDL)',
        pose: 'rdl_hamstring_hinge',
        dose: '4 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece el glúteo mayor en estiramiento bajo carga produciendo enorme fuerza funcional.',
        tip: 'Espalda neutra de principio a fin.'
      },
      {
        title: 'Plancha Lateral con Elevación de Cadera/Pierna',
        pose: 'side_plank',
        dose: '3 series × 25–30 s por lado',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Uno de los ejercicios con mayor activación electromiográfica comprobada para el glúteo medio.',
        tip: 'El glúteo de abajo trabaja intensamente para sostener la pelvis.'
      }
    ]
  },

  {
    id: 'aductores',
    name: 'Aductores del Muslo y Sínfisis Púbica (Ingle / Pubalgia)',
    shortLabel: 'Aductores e Ingle',
    latin: 'Musculi adductores · Symphysis pubica',
    category: 'musculo',
    typeLabel: 'Músculos y Tendones Internos del Muslo',
    region: 'torso',
    commonInjuries: 'Tirón o distensión de ingle (fútbol, carrera, cambios de dirección, patinaje), pubalgia del deportista, sobrecarga interna.',
    summary: 'Cierran y estabilizan el muslo hacia la línea media, frenando aperturas bruscas en recortes, sprints y patadas.',
    rehab: [
      {
        title: 'Compresión Isométrica de Balón (Rodillas a 90°)',
        pose: 'adductor_squeeze',
        dose: '4 series × 30 s al 40–50% de fuerza',
        timerSec: 30,
        desc: 'Acostado boca arriba con pies apoyados, coloca una pelota o almohada doblada entre las rodillas y aprieta sin provocar dolor.',
        tip: 'Base del protocolo clínico de rehabilitación de ingle y pubalgia.'
      },
      {
        title: 'Compresión Isométrica con Piernas Extendidas',
        pose: 'adductor_squeeze',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Estira las piernas y coloca el balón entre tobillos o rodillas apretando suavemente para activar el aductor largo.',
        tip: 'Progresa a esta versión cuando la de 90° sea 100% cómoda.'
      },
      {
        title: 'Puente de Glúteo con Compresión de Balón',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Combina apretar ligeramente la pelota entre rodillas mientras subes la cadera para integrar aductores, suelo pélvico y glúteos.',
        tip: 'Exhala al llegar arriba.'
      },
      {
        title: 'Dead Bug (Equilibrio Abdomen-Aductor)',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 40,
        desc: 'El recto abdominal y el aductor largo comparten inserción en el pubis; fortalecer el abdomen descarga directamente la ingle.',
        tip: 'Mantén lumbar pegada al suelo.'
      },
      {
        title: 'Balanceo Lateral Suave Corto (Sin Estirar Fuerte)',
        pose: 'lateral_lunge',
        dose: '3 series × 10 transferencias cortas',
        timerSec: 35,
        desc: 'Con pies ligeramente separados, pasa el peso suavemente de una pierna a otra en rango corto y sin dolor.',
        tip: 'Evita abrirte de piernas a estirar fuerte un aductor desgarrado; necesita carga controlada, no tirones.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (regeneración del tendón del aductor largo en el pubis), Creatina + Leucina, Magnesio glicinato, Omega-3 EPA/DHA y Curcumina con piperina para disminuir dolor inguinal.',
    strengthen: [
      {
        title: 'Compresión Fuerte de Balón en 3 Ángulos (0°, 45°, 90°)',
        pose: 'adductor_squeeze',
        dose: '3 series × 10 s fuertes por ángulo',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Aprieta al 75–80% en tres ángulos distintos de flexión de rodilla para cubrir todos los músculos aductores.',
        tip: 'Respira continuo sin contener el aire.'
      },
      {
        title: 'Desplante Lateral Controlado (Lateral Lunge)',
        pose: 'lateral_lunge',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Da un paso lateral doblando una cadera hacia atrás mientras la pierna contraria permanece recta absorbiendo y empujando.',
        tip: 'Empuja el suelo con toda la planta para regresar.'
      },
      {
        title: 'Sentadilla Sumo (Postura Amplia)',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Con pies más anchos que los hombros y puntas 30° hacia afuera, baja controlado trabajando aductores y glúteos juntos.',
        tip: 'Rodillas siempre apuntando en dirección a los dedos.'
      },
      {
        title: 'Plancha Lateral de Aductor (Copenhagen Corta)',
        pose: 'side_plank',
        dose: '3 series × 20–25 s por lado',
        timerSec: 25,
        level: 'Avanzado',
        desc: 'En plancha lateral apoyando la rodilla superior sobre un banco bajo, eleva el cuerpo; reduce hasta un 41% las lesiones de ingle en atletas.',
        tip: 'Empieza apoyando la rodilla (palanca corta) antes que el tobillo.'
      },
      {
        title: 'Equilibrio Unipodal con Estabilidad Frontal',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        level: 'Inicial',
        desc: 'Coordina aductores y glúteo medio para estabilizar pelvis y rodilla en apoyo a una pierna.',
        tip: 'Mantén tronco vertical.'
      },
      {
        title: 'Plancha Frontal Anti-Extensión',
        pose: 'plank_forearm',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Consolida la fuerza abdominal que equilibra la sínfisis del pubis en sprints y pateo.',
        tip: 'Junta pies y aprieta muslos internos entre sí durante la plancha.'
      }
    ]
  }
];
