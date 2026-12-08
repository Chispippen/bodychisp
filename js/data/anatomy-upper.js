/**
 * BodyChisp — Base Anatómica Región Superior
 * Cuello, Hombro, Brazo, Codo, Antebrazo, Muñeca y Mano.
 */

export const ANATOMY_UPPER = [
  {
    id: 'cervical',
    name: 'Columna Cervical y Ligamento Nucal',
    shortLabel: 'Cervicales y Lig. Nucal',
    latin: 'Columna cervicalis · Ligamentum nuchae',
    category: 'ligamento',
    typeLabel: 'Ligamento y Musculatura Cervical',
    region: 'superior',
    commonInjuries: 'Contractura cervical, rectificación, esguince o latigazo cervical leve, tensión por postura.',
    summary: 'Sostiene y estabiliza el cráneo permitiendo rotación e inclinación suave mientras protege las raíces nerviosas cervicales.',
    rehab: [
      {
        title: 'Retracción Cervical Suave (Chin Tuck)',
        pose: 'neck_chin_tuck',
        dose: '3 series × 10 reps (sostener 5 s)',
        timerSec: 35,
        desc: 'Sentado o apoyado en pared, lleva la barbilla ligeramente hacia atrás formando "doble mentón" sin inclinar la cabeza hacia abajo.',
        tip: 'Alarga la nuca hacia el techo; no aprietes la mandíbula.'
      },
      {
        title: 'Inclinación Lateral Controlada',
        pose: 'neck_tilt',
        dose: '3 series × 25 s por lado',
        timerSec: 25,
        desc: 'Deja caer el hombro contrario y acerca suavemente la oreja hacia el hombro hasta sentir alivio lateral sin tirones bruscos.',
        tip: 'Respira profundo soltando el aire al relajar el cuello.'
      },
      {
        title: 'Rotación Cervical en Rango Libre de Dolor',
        pose: 'neck_rotation',
        dose: '3 series × 8 giros lentos por lado',
        timerSec: 30,
        desc: 'Gira la barbilla lentamente hacia el hombro derecho y luego al izquierdo manteniendo la mirada horizontal.',
        tip: 'Detente justo antes de cualquier punto de molestia aguda.'
      },
      {
        title: 'Movilidad Escápulo-Cervical Sentado',
        pose: 'scapular_retraction',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Lleva los hombros ligeramente arriba, atrás y abajo para liberar la tracción sobre el ligamento nucal.',
        tip: 'Evita encoger los hombros hacia las orejas al terminar.'
      },
      {
        title: 'Deslizamiento Torácico Gato-Camello Suave',
        pose: 'thoracic_cat_cow',
        dose: '2 series × 10 ciclos respiratorios',
        timerSec: 40,
        desc: 'En cuatro puntos, moviliza suavemente la espalda alta y el cuello acompañando la inhalación y exhalación.',
        tip: 'El movimiento fluido de la columna dorsal descarga el 40% del estrés cervical.'
      }
    ],
    supplements: 'Magnesio bisglicinato (200–400 mg por la noche para relajar contracturas neuromusculares), Omega-3 EPA/DHA (1,000–2,000 mg para modular inflamación), Colágeno hidrolizado tipo I + Vitamina C (soporte del ligamento nucal), Complejo B (B1, B6, B12 para confort neurocervical) y Curcumina con piperina para disminuir dolor.',
    strengthen: [
      {
        title: 'Isométrico Cervical Frontal con Mano',
        pose: 'neck_chin_tuck',
        dose: '3 series × 8 presiones de 6 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Coloca la palma en la frente y presiona suavemente al 30-40% de tu fuerza sin permitir que la cabeza se mueva.',
        tip: 'Mantén los flexores profundos activos sin adelantar el mentón.'
      },
      {
        title: 'Isométrico Lateral Cervical Bilateral',
        pose: 'neck_tilt',
        dose: '3 series × 6 presiones de 6 s por lado',
        timerSec: 36,
        level: 'Inicial',
        desc: 'Apoya la mano sobre la sien y resiste el empuje lateral manteniendo el cuello completamente vertical.',
        tip: 'Aumenta la tensión de forma progresiva, nunca de golpe.'
      },
      {
        title: 'Retracción Cervical contra Banda Elástica',
        pose: 'neck_chin_tuck',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Rodea la nuca con una banda suave sosteniendo los extremos al frente y desliza la cabeza hacia atrás con control.',
        tip: 'Regresa lento en 3 segundos para fortalecer el ligamento nucal y extensores profundos.'
      },
      {
        title: 'Band Pull-Apart Escapular',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Abre una liga elástica frente al pecho juntando omóplatos para dar una base firme al cuello.',
        tip: 'Mantén las costillas bajas y el cuello largo.'
      },
      {
        title: 'Deslizamiento en Pared (Wall Slides)',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Con espalda, nuca y antebrazos cerca de la pared, desliza los brazos en "W" hacia "Y" sin despegar el mentón.',
        tip: 'Fortalece trapecio inferior y estabilizadores cervicales.'
      },
      {
        title: 'Plancha Cuadrupedia con Estabilidad Cervical',
        pose: 'bird_dog',
        dose: '3 series × 10 alternancias lentas',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'En postura de Bird-Dog, sostén la cabeza alineada con la columna evitando que caiga hacia el suelo.',
        tip: 'Imagina que sostienes una esfera ligera entre mentón y esternón.'
      }
    ]
  },

  {
    id: 'trapecio',
    name: 'Trapecio Superior y Medio',
    shortLabel: 'Trapecio',
    latin: 'Musculus trapezius',
    category: 'musculo',
    typeLabel: 'Músculo Escápulo-Cervical',
    region: 'superior',
    commonInjuries: 'Sobrecarga miofascial, puntos gatillo ("nudos"), tirón al cargar peso o estrés postural.',
    summary: 'Eleva, retrae y rota la escápula asistiendo la movilidad del hombro y el sostén del cuello.',
    rehab: [
      {
        title: 'Estiramiento de Trapecio Superior ("Oreja a Axila")',
        pose: 'neck_tilt',
        dose: '3 series × 30 s por lado',
        timerSec: 30,
        desc: 'Gira la cabeza 45° e inclínala suavemente mirando hacia tu axila mientras el brazo contrario descansa detrás de la espalda.',
        tip: 'Tensión suave y agradable, nunca dolor punzante.'
      },
      {
        title: 'Péndulo de Descarga Escapular',
        pose: 'shoulder_pendulum',
        dose: '2 series × 45 s por brazo',
        timerSec: 45,
        desc: 'Apóyate con la mano sana en una mesa y deja colgar el brazo afectado dibujando círculos pequeños con su propio peso.',
        tip: 'Deja que la gravedad descomprima el trapecio por completo.'
      },
      {
        title: 'Deslizamiento Escapular en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones lentas',
        timerSec: 35,
        desc: 'Desliza antebrazos por la pared activando la parte baja de la escápula para quitar carga al trapecio superior.',
        tip: 'Exhala al subir los brazos sin encoger los hombros.'
      },
      {
        title: 'Apertura Torácica en Marco de Puerta',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Apoya antebrazos en un marco y da medio paso adelante abriendo el pecho; un pectoral tenso obliga al trapecio a sobrecargarse.',
        tip: 'Mantén el abdomen firme para no arquear la espalda baja.'
      },
      {
        title: 'Movilización Dorsal Gato-Camello',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Alterna redondeo y extensión suave entre los omóplatos para restaurar irrigación sanguínea al trapecio medio.',
        tip: 'Empuja el piso suavemente al redondear para separar escápulas.'
      }
    ],
    supplements: 'Magnesio glicinato o malato (relajación muscular y producción de ATP), Potasio y electrolitos (prevención de espasmos), Omega-3 (acción antiinflamatoria), Coenzima Q10 + Curcumina biodisponible para disminuir dolor miofascial.',
    strengthen: [
      {
        title: 'Retracción Escapular con Liga (Band Pull-Apart)',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Estira la banda frente al pecho llevando los brazos hacia los lados y apretando el centro de la espalda 2 segundos.',
        tip: 'Baja los hombros lejos de las orejas en cada repetición.'
      },
      {
        title: 'Remo Horizontal Controlado',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Tira de la banda o mancuerna hacia las costillas iniciando el movimiento desde los omóplatos.',
        tip: 'Pausa 1 segundo atrás sintiendo el trapecio medio.'
      },
      {
        title: 'Elevación en "Y" Inclinado o en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Eleva los brazos a 45° formando una letra Y con pulgares apuntando arriba para activar trapecio medio e inferior.',
        tip: 'Usa peso muy ligero; la técnica vale más que la carga.'
      },
      {
        title: 'Encogimiento Escapular Controlado con Mancuernas',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones (bajada en 3 s)',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Sostén mancuernas a los costados, eleva hombros de forma vertical y desciende lentamente en 3 segundos.',
        tip: 'No gires los hombros en círculos con peso; sube y baja recto.'
      },
      {
        title: 'Face Pull (Jalón a la Cara con Liga)',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Con liga anclada a la altura del rostro, tira separando las manos hacia las sienes con rotación externa.',
        tip: 'Excelente para equilibrar postura de oficina o gimnasio.'
      },
      {
        title: 'Paseo del Granjero (Caminata con Carga)',
        pose: 'grip_squeeze',
        dose: '3 series × 40 segundos',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'Camina erguido sosteniendo un par de mancuernas firmes a los costados con pecho abierto y escápulas estables.',
        tip: 'Construye resistencia isométrica real en todo el trapecio.'
      }
    ]
  },

  {
    id: 'lig_acromioclavicular',
    name: 'Ligamento Acromioclavicular y Clavícula',
    shortLabel: 'Lig. Acromioclavicular',
    latin: 'Ligamentum acromioclaviculare',
    category: 'ligamento',
    typeLabel: 'Ligamento Articular del Hombro',
    region: 'superior',
    commonInjuries: 'Esguince acromioclavicular (caída sobre el hombro), inflamación por press pesado, dolor en la punta superior del hombro.',
    summary: 'Une la clavícula con el acromion de la escápula dando estabilidad superior a toda la cintura escapular.',
    rehab: [
      {
        title: 'Péndulo Pasivo de Codman',
        pose: 'shoulder_pendulum',
        dose: '3 series × 40 s suaves',
        timerSec: 40,
        desc: 'Inclina el tronco apoyando el brazo sano y permite oscilaciones mínimas sin activar con fuerza el hombro lesionado.',
        tip: 'Evita cruzar el brazo frente al pecho en etapas iniciales.'
      },
      {
        title: 'Isométrico Escapular Postural Sentado',
        pose: 'scapular_retraction',
        dose: '3 series × 10 activaciones de 5 s',
        timerSec: 35,
        desc: 'Junta ligeramente los omóplatos hacia atrás sin elevar la clavícula para alinear la articulación acromioclavicular.',
        tip: 'Movimiento pequeño, limpio y totalmente libre de dolor.'
      },
      {
        title: 'Rotación Externa Suave Codo Pegado',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones con liga suave',
        timerSec: 35,
        desc: 'Coloca una toalla enrollada entre codo y costillas y gira el antebrazo hacia afuera con tensión ligera.',
        tip: 'La toalla bajo la axila reduce la compresión acromioclavicular.'
      },
      {
        title: 'Deslizamiento Corto en Pared hasta 90°',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Desliza antebrazos por la pared únicamente hasta la altura de los hombros sin forzar el rango final.',
        tip: 'Si sientes clic doloroso arriba de 90°, reduce la altura.'
      },
      {
        title: 'Movilidad Torácica en Cuadrupedia',
        pose: 'thoracic_cat_cow',
        dose: '2 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Moviliza suavemente la columna dorsal para que la escápula acompañe mejor a la clavícula al mover el brazo.',
        tip: 'Apoya peso moderado en manos o hazlo sentado si hay sensibilidad.'
      }
    ],
    supplements: 'Colágeno hidrolizado péptidos bioactivos (10 g) + Vitamina C (500 mg, indispensable para entrecruzamiento de fibras ligamentarias), MSM (Metilsulfonilmetano 1,500 mg), Omega-3 EPA/DHA y Extracto de Boswellia serrata / Curcumina para reducir inflamación articular y dolor.',
    strengthen: [
      {
        title: 'Remo con Liga a Altura Media',
        pose: 'row_pull',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Tracciona la banda hacia el abdomen manteniendo los codos cerca del cuerpo sin llevarlos demasiado atrás del tronco.',
        tip: 'No sobrepases la línea de la espalda si aún hay sensibilidad anterior.'
      },
      {
        title: 'Rotación Externa con Banda Elástica',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 15 repeticiones por brazo',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece la coaptación dinámica del hombro para proteger el ligamento acromioclavicular.',
        tip: 'Controla el regreso en 3 segundos.'
      },
      {
        title: 'Push-Up Plus Escapular (en Pared o Inclinado)',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Con brazos extendidos, empuja un poco más separando escápulas para activar el serrato anterior estabilizador.',
        tip: 'Comienza en pared, luego mesa y finalmente piso.'
      },
      {
        title: 'Elevación Escapular en Plano Escapular (Scaption)',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Eleva mancuernas ligeras a 30° hacia adelante respecto al costado hasta la altura de los hombros.',
        tip: 'Pulgares ligeramente hacia arriba para abrir espacio subacromial.'
      },
      {
        title: 'Press de Pecho en Piso (Floor Press)',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Acostado en el suelo, el piso limita la bajada excesiva del codo protegiendo al 100% el ligamento acromioclavicular.',
        tip: 'Alternativa ideal antes de volver al press en banco tradicional.'
      },
      {
        title: 'Press Vertical Neutro Controlado',
        pose: 'shoulder_overhead_press',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Empuja mancuernas con palmas mirándose entre sí (agarre neutro), mucho más amigable para la clavícula.',
        tip: 'Activa abdomen y glúteos para estabilidad total.'
      }
    ]
  },

  {
    id: 'deltoides',
    name: 'Deltoides (Anterior, Lateral y Posterior)',
    shortLabel: 'Deltoides (Hombro)',
    latin: 'Musculus deltoideus',
    category: 'musculo',
    typeLabel: 'Músculo Motor del Hombro',
    region: 'superior',
    commonInjuries: 'Fatiga o distensión fibrilar deltoidea, sobrecarga anterior por empujes, dolor al levantar el brazo.',
    summary: 'Envuelve la articulación del hombro en tres haces permitiendo elevar el brazo hacia adelante, al costado y hacia atrás.',
    rehab: [
      {
        title: 'Oscilación Pendular Relajada',
        pose: 'shoulder_pendulum',
        dose: '2 series × 45 s',
        timerSec: 45,
        desc: 'Balancea suavemente el brazo colgante hacia adelante-atrás y en pequeños círculos para oxigenar las fibras del deltoides.',
        tip: 'El hombro debe sentirse pesado y suelto.'
      },
      {
        title: 'Deslizamiento Asistido en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Camina con los dedos o desliza antebrazos por la pared subiendo progresivamente hasta donde sea cómodo.',
        tip: 'Baja despacio sintiendo control escapular.'
      },
      {
        title: 'Isométrico Lateral contra Pared',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 8 empujes de 6 s',
        timerSec: 35,
        desc: 'De pie junto a una pared, apoya el dorso del codo/antebrazo y empuja suavemente hacia afuera sin movimiento.',
        tip: 'Activa el deltoides sin fricción articular y disminuye el dolor (efecto analgésico isométrico).'
      },
      {
        title: 'Rotación Externa Ligera con Banda',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Centra la cabeza humeral mientras el deltoides recupera equilibrio con el manguito rotador.',
        tip: 'Mantén muñeca recta y hombro abajo.'
      },
      {
        title: 'Apertura Suave de Pecho y Deltoides Anterior',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Estira suavemente la cara anterior del hombro apoyando el antebrazo en marco de puerta.',
        tip: 'No fuerces rotación excesiva si sientes tirantez posterior.'
      }
    ],
    supplements: 'Creatina monohidratada (3–5 g diarios para recuperación energética muscular), Magnesio glicinato, Omega-3 EPA/DHA, Proteína de suero o aminoácidos esenciales (leucina para reparación fibrilar) y Curcumina / Tart Cherry (cereza ácida) para menor dolor muscular.',
    strengthen: [
      {
        title: 'Elevación Lateral en Plano Escapular',
        pose: 'shoulder_lateral_raise',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Eleva mancuernas hasta nivel del hombro con codos semiflexionados 15° y descenso controlado.',
        tip: 'Piensa en empujar las pesas lejos hacia las paredes laterales.'
      },
      {
        title: 'Press Militar con Mancuernas',
        pose: 'shoulder_overhead_press',
        dose: '4 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Empuja verticalmente desde la altura de la barbilla hasta extender brazos sin bloquear bruscamente los codos.',
        tip: 'Mantén codos ligeramente adelantados 20° respecto al torso.'
      },
      {
        title: 'Pájaros / Apertura Posterior con Liga',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece el deltoides posterior tirando de la banda hacia atrás a la altura de los hombros.',
        tip: 'Clave para unos hombros equilibrados y sanos.'
      },
      {
        title: 'Remo Alto Abierto con Banda Elástica',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Tracciona con codos abiertos a 60° hacia el pecho superior activando deltoides posterior y lateral.',
        tip: 'Evita elevar las manos más arriba que los codos.'
      },
      {
        title: 'Lagartija Inclinada o Estándar (Push-Up)',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Trabaja en cadena cerrada el deltoides anterior junto con pectoral y serrato.',
        tip: 'Forma una flecha de 45° con tus codos vista desde arriba.'
      },
      {
        title: 'Plancha con Toque de Hombros',
        pose: 'plank_forearm',
        dose: '3 series × 16 toques alternados',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'En posición de plancha alta, estabiliza un hombro mientras la mano contraria toca el hombro opuesto sin balancear cadera.',
        tip: 'Separa un poco los pies para mayor control.'
      }
    ]
  },

  {
    id: 'manguito_rotador',
    name: 'Manguito Rotador (Supraespinoso e Infraespinoso)',
    shortLabel: 'Manguito Rotador',
    latin: 'Musculi supra- et infraspinatus',
    category: 'ligamento',
    typeLabel: 'Complejo Tendinoso del Hombro',
    region: 'superior',
    commonInjuries: 'Tendinitis del supraespinoso, pinzamiento subacromial, dolor nocturno al dormir de lado o al peinarse/vestirse.',
    summary: 'Cuatro tendones profundos que abrazan y centran la cabeza del húmero dentro de la cavidad del hombro en cada movimiento.',
    rehab: [
      {
        title: 'Péndulo de Descompresión Subacromial',
        pose: 'shoulder_pendulum',
        dose: '3 series × 45 s',
        timerSec: 45,
        desc: 'Inclinado hacia adelante, deja colgar el brazo relajado haciendo círculos suaves para abrir el espacio del tendón supraespinoso.',
        tip: 'No sostengas pesas; usa solo el peso natural del brazo.'
      },
      {
        title: 'Rotación Externa Isométrica en Pared',
        pose: 'shoulder_ext_rotation',
        dose: '4 series × 30 s al 40% de esfuerzo',
        timerSec: 30,
        desc: 'Con codo a 90° pegado al costado, presiona el dorso de la muñeca contra el marco o pared sin mover el brazo.',
        tip: 'Las contracciones isométricas sostenidas calman el dolor tendinoso.'
      },
      {
        title: 'Rotación Externa con Banda Suave y Toalla',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones lentas',
        timerSec: 40,
        desc: 'Sujeta una toalla pequeña bajo la axila y gira el antebrazo hacia afuera contra una liga suave.',
        tip: 'Tarda 3 segundos en regresar sin soltar de golpe.'
      },
      {
        title: 'Retracción Escapular Sin Dolor',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Lleva los omóplatos atrás y abajo abriendo el espacio por donde pasa el manguito rotador.',
        tip: 'Una escápula bien colocada elimina el roce tendinoso.'
      },
      {
        title: 'Deslizamiento Progresivo en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Apoya antebrazos sobre una toalla contra la pared y desliza hacia arriba en rango cómodo.',
        tip: 'Exhala suavemente durante la subida.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (tomados 45 min antes de rehabilitar para estimular síntesis tendinosa), Omega-3 EPA/DHA (2 g/día), Curcumina fitosomada + Boswellia serrata (control de dolor e inflamación tendinosa) y Magnesio glicinato.',
    strengthen: [
      {
        title: 'Rotación Externa Completa con Liga',
        pose: 'shoulder_ext_rotation',
        dose: '4 series × 15 repeticiones por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Rota el antebrazo hacia afuera manteniendo el codo clavado a 90° junto a las costillas.',
        tip: 'Que no rote el tronco; solo trabaja el manguito.'
      },
      {
        title: 'Face Pull Alto con Rotación Externa',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tira de la liga hacia la frente terminando en postura de doble bíceps para fortalecer infraespinoso y redondo menor.',
        tip: 'Mantén pulgares apuntando hacia atrás al final.'
      },
      {
        title: 'Elevación "Full Can" (Pulgares Arriba a 30°)',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Eleva mancuernas ligeras en diagonal frontal con pulgares hacia el techo hasta 80–90° de altura.',
        tip: 'Nunca hagas la versión con pulgares abajo ("empty can"), ya que pinza el tendón.'
      },
      {
        title: 'Wall Slide con Minibanda en Muñecas',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Coloca una minibanda alrededor de tus muñecas manteniendo tensión externa mientras deslizas los brazos por la pared.',
        tip: 'Ardor muscular limpio en la parte posterior del hombro es buena señal.'
      },
      {
        title: 'Remo Unilateral con Pausa Escapular',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tracciona con control fortaleciendo los estabilizadores posteriores del hombro.',
        tip: 'Evita encoger el hombro al final del jalón.'
      },
      {
        title: 'Press Neutro Controlado con Estabilidad',
        pose: 'shoulder_overhead_press',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Empuja hacia arriba con agarre neutro manteniendo la escápula activa durante todo el recorrido.',
        tip: 'Progresa carga solo cuando no exista molestia al día siguiente.'
      }
    ]
  },

  {
    id: 'biceps',
    name: 'Bíceps Braquial y Tendón de la Cabeza Larga',
    shortLabel: 'Bíceps y Tendón Bicipital',
    latin: 'Musculus biceps brachii',
    category: 'musculo',
    typeLabel: 'Músculo y Tendón Braquial',
    region: 'superior',
    commonInjuries: 'Tendinitis de la cabeza larga del bíceps (dolor frontal en hombro), sobrecarga distal en pliegue del codo, tirón al jalar peso.',
    summary: 'Flexiona el codo, gira la palma hacia arriba (supinación) y estabiliza la parte frontal de la articulación del hombro.',
    rehab: [
      {
        title: 'Curl Isométrico a 90° sin Movimiento',
        pose: 'bicep_curl',
        dose: '4 series × 30 s suaves',
        timerSec: 30,
        desc: 'Flexiona el codo a 90° con palma hacia arriba y resiste con tu otra mano o bajo una mesa al 35-50% de fuerza.',
        tip: 'Disminuye la sensibilidad del tendón bicipital rápidamente.'
      },
      {
        title: 'Curl Excéntrico Lento Asistido',
        pose: 'bicep_curl',
        dose: '3 series × 10 repeticiones (bajada en 4 s)',
        timerSec: 40,
        desc: 'Ayúdate con la mano sana para subir una mancuerna ligera y bájala únicamente con el brazo afectado en 4 segundos.',
        tip: 'La fase excéntrica reorganiza las fibras de colágeno del tendón.'
      },
      {
        title: 'Pronación y Supinación de Antebrazo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 giros controlados',
        timerSec: 35,
        desc: 'Con codo apoyado a 90°, gira suavemente la palma hacia arriba y hacia abajo sosteniendo un objeto ligero.',
        tip: 'Trabaja la función rotadora del bíceps sin irritar el hombro.'
      },
      {
        title: 'Retracción Escapular para Liberar Corredera Bicipital',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Abre el pecho y alinea los hombros hacia atrás; los hombros caídos hacia adelante friccionan el tendón del bíceps.',
        tip: 'Mantén el esternón elevado con naturalidad.'
      },
      {
        title: 'Extensión Suave de Brazo y Pecho en Pared',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s sin dolor',
        timerSec: 25,
        desc: 'Apoya la palma en la pared con codo extendido suave y gira ligeramente el tronco hasta sentir estiramiento moderado.',
        tip: 'En tendinitis muy aguda, prioriza isométricos antes de estirar fuerte.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (regeneración del tendón bicipital), Creatina monohidratada y Leucina/EAA (recuperación muscular), Omega-3 EPA/DHA y Curcumina con piperina para modular inflamación y dolor.',
    strengthen: [
      {
        title: 'Curl Martillo Neutro con Mancuernas',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Flexiona los codos con palmas mirándose entre sí, posición muy cómoda para hombro y codo.',
        tip: 'Mantén los codos fijos a los costados sin columpiar la espalda.'
      },
      {
        title: 'Curl Supino Clásico con Control Excéntrico',
        pose: 'bicep_curl',
        dose: '4 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Sube girando la palma hacia el hombro, aprieta 1 segundo arriba y desciende en 3 segundos.',
        tip: 'Extiende el brazo casi por completo abajo sin hiperextender de golpe.'
      },
      {
        title: 'Curl con Banda Elástica Continua',
        pose: 'bicep_curl',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Pisa una liga elástica y realiza flexiones fluidas aprovechando la tensión progresiva en la parte alta.',
        tip: 'Ideal para bombeo sanguíneo saludable sin impacto articular.'
      },
      {
        title: 'Remo Supino Horizontal',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tira con palmas hacia arriba integrando bíceps, dorsal y estabilizadores de escápula.',
        tip: 'Inicia el movimiento retrayendo hombros.'
      },
      {
        title: 'Jalón Vertical en Agarre Neutro o Supino',
        pose: 'lat_pulldown',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Tracciona de arriba hacia el pecho superior fortaleciendo bíceps y tendones en cadena compuesta.',
        tip: 'Baja los hombros antes de doblar los codos.'
      },
      {
        title: 'Sostén Isométrico + Compresión de Agarre',
        pose: 'grip_squeeze',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Sostén carga a 90° de flexión apretando con firmeza el mango para blindar el codo y tendón distal.',
        tip: 'Un agarre fuerte protege los tendones del brazo.'
      }
    ]
  },

  {
    id: 'triceps',
    name: 'Tríceps Braquial y Tendón Olecraniano',
    shortLabel: 'Tríceps y Tendón Posterior',
    latin: 'Musculus triceps brachii',
    category: 'musculo',
    typeLabel: 'Músculo y Tendón Posterior del Brazo',
    region: 'superior',
    commonInjuries: 'Tendinopatía distal del tríceps (dolor detrás del codo al empujar), sobrecarga por fondos o lagartijas.',
    summary: 'Principal extensor del codo compuesto por tres cabezas que se insertan mediante un potente tendón en el olécranon.',
    rehab: [
      {
        title: 'Extensión Isométrica de Tríceps con Banda',
        pose: 'tricep_extension',
        dose: '4 series × 30 s a 90°',
        timerSec: 30,
        desc: 'Sostén tensión moderada en una liga con el codo a 90° empujando hacia abajo sin mover la articulación.',
        tip: 'Genera analgesia inmediata en el tendón posterior del codo.'
      },
      {
        title: 'Extensión Suave con Liga Elástica',
        pose: 'tricep_extension',
        dose: '3 series × 15 repeticiones lentas',
        timerSec: 40,
        desc: 'Extiende el antebrazo hacia abajo sin bloquear de golpe el codo y regresa en 3 segundos.',
        tip: 'Evita doblar el codo más allá de 90° en los primeros días si duele.'
      },
      {
        title: 'Empuje Corto en Pared',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Apoya las manos en la pared y realiza flexo-extensiones suaves controlando el apoyo del tríceps.',
        tip: 'Mantén muñecas y codos alineados.'
      },
      {
        title: 'Movilidad Escápulo-Humeral en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Mejora la movilidad de la cabeza larga del tríceps que cruza también la articulación del hombro.',
        tip: 'Movimiento fluido y sin arquear lumbares.'
      },
      {
        title: 'Flexo-Extensión Libre de Codo y Muñeca',
        pose: 'forearm_wrist_ext',
        dose: '2 series × 15 repeticiones sin carga',
        timerSec: 30,
        desc: 'Lubrica la cápsula del codo doblando y estirando suavemente el brazo en rango cómodo.',
        tip: 'Útil como calentamiento diario antes de cualquier actividad.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I + Vitamina C (fortalecimiento de la inserción en el olécranon), Omega-3 EPA/DHA, Magnesio glicinato, Creatina monohidratada y Curcumina con piperina para reducir dolor al extender el codo.',
    strengthen: [
      {
        title: 'Extensión de Tríceps en Polea o Liga',
        pose: 'tricep_extension',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Con codos pegados al torso, extiende los antebrazos hasta abajo apretando el tríceps 1 segundo.',
        tip: 'Solo se mueve el antebrazo; el hombro permanece quieto.'
      },
      {
        title: 'Floor Press Cerrado con Mancuernas',
        pose: 'chest_press_floor',
        dose: '4 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Acostado en el suelo con agarre neutro y codos cerca de las costillas, empuja las mancuernas hacia el techo.',
        tip: 'El suelo evita ángulos extremos sobre el tendón del codo.'
      },
      {
        title: 'Push-Up con Manos a Ancho de Hombros',
        pose: 'push_up',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desciende el cuerpo en bloque rozando ligeramente las costillas con los codos y empuja con firmeza.',
        tip: 'Puedes iniciarlo apoyando manos en un banco alto.'
      },
      {
        title: 'Press Militar Neutro',
        pose: 'shoulder_overhead_press',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desarrolla fuerza de cierre del tríceps en empuje vertical completo.',
        tip: 'Exhala al extender arriba.'
      },
      {
        title: 'Patada de Tríceps Controlada',
        pose: 'tricep_extension',
        dose: '3 series × 12 repeticiones por brazo',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Inclinado como en remo, fija el codo alto y extiende el antebrazo hacia atrás con mancuerna ligera.',
        tip: 'Pausa 2 segundos en extensión completa.'
      },
      {
        title: 'Plancha Alta con Estabilidad de Extensión',
        pose: 'plank_forearm',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'Sostén posición de lagartija alta empujando activamente el suelo con brazos firmes y core compacto.',
        tip: 'Reparte el peso en toda la palma y dedos.'
      }
    ]
  },

  {
    id: 'codo_lateral',
    name: 'Epicóndilo Lateral y Ligamento Anular (Codo de Tenista)',
    shortLabel: 'Epicóndilo / Codo Lateral',
    latin: 'Epicondylus lateralis · Lig. anulare radii',
    category: 'ligamento',
    typeLabel: 'Tendón Extensor y Ligamento del Codo',
    region: 'superior',
    commonInjuries: 'Epicondilitis lateral ("codo de tenista"), dolor en la cara externa del codo al agarrar tazas, usar mouse o cargar bolsas.',
    summary: 'Punto de anclaje de los tendones extensores de muñeca y ligamento anular que guía la rotación del radio en el codo.',
    rehab: [
      {
        title: 'Isométrico de Extensión de Muñeca en Banco',
        pose: 'forearm_wrist_ext',
        dose: '4 series × 35 s con peso ligero',
        timerSec: 35,
        desc: 'Apoya el antebrazo con la palma hacia abajo y sostén una mancuerna ligera (0.5–1.5 kg) manteniendo la muñeca horizontal sin moverla.',
        tip: 'El ejercicio número uno en evidencia científica para bajar el dolor de epicondilitis.'
      },
      {
        title: 'Extensión Excéntrica Lenta de Muñeca',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones (bajada en 4 s)',
        timerSec: 45,
        desc: 'Sube la pesa ayudándote con la otra mano y bájala muy despacio (4 segundos) solo con el brazo afectado.',
        tip: 'Estimula la remodelación del tendón extensor común.'
      },
      {
        title: 'Estiramiento Suave de Extensores de Antebrazo',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Extiende el brazo al frente con palma hacia abajo y dobla suavemente la muñeca con ayuda de la otra mano.',
        tip: 'Estiramiento moderado (5/10), sin provocar dolor agudo en el hueso lateral.'
      },
      {
        title: 'Supinación-Pronación Controlada',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros lentos',
        timerSec: 35,
        desc: 'Con codo pegado a 90°, sostiene un martillo ligero o botella por un extremo y gira lento la muñeca.',
        tip: 'Lubrica el ligamento anular del radio.'
      },
      {
        title: 'Compresión Suave Sin Dolor de Pelota Blanda',
        pose: 'grip_squeeze',
        dose: '3 series × 12 compresiones de 3 s',
        timerSec: 35,
        desc: 'Con el codo ligeramente flexionado (no totalmente recto), aprieta una pelota de espuma suave al 40% de fuerza.',
        tip: 'Hacerlo con codo semiflexionado reduce la tensión excesiva inicial.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (500 mg antes de tus ejercicios excéntricos), Omega-3 EPA/DHA, Curcumina fitosomada + Boswellia serrata (para reducir dolor tendinoso lateral) y Magnesio glicinato.',
    strengthen: [
      {
        title: 'Curl de Extensión de Muñeca Completo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Apoya antebrazo en muslo o banco y eleva el dorso de la mano con mancuerna controlada arriba y abajo.',
        tip: 'Sube en 2 segundos y baja en 3 segundos.'
      },
      {
        title: 'Curl Inverso (Prono) de Antebrazo y Braquiorradial',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Realiza curl de codo con las palmas mirando hacia abajo usando mancuernas ligeras o liga.',
        tip: 'Fortalece toda la cadena extensora lateral.'
      },
      {
        title: 'Rotación Radial con Palanca (Mazo / Mancuerna)',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros por lado',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Controla el giro hacia adentro y afuera fortaleciendo supinador y ligamento anular.',
        tip: 'Cuanto más lejos del centro tomes el mango, mayor palanca.'
      },
      {
        title: 'Fortalecimiento de Agarre Isométrico Firme',
        pose: 'grip_squeeze',
        dose: '4 series × 25 s',
        timerSec: 25,
        level: 'Intermedio',
        desc: 'Aprieta aro de silicona o toalla gruesa desarrollando tolerancia a la tracción en el epicóndilo.',
        tip: 'Mantén la muñeca en ligera extensión neutra (15°), nunca doblada hacia abajo.'
      },
      {
        title: 'Rotación Externa de Hombro (Soporte Proximal)',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Un hombro fuerte evita que la muñeca y el codo compensen en deportes de raqueta, pádel o gimnasio.',
        tip: 'Integra siempre hombro y escápula para prevenir recaídas de codo.'
      },
      {
        title: 'Remo Neutro con Agarre Grueso',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Envuelve una toalla pequeña en el agarre al hacer remo para integrar fuerza real de antebrazo y espalda.',
        tip: 'Muñeca recta y firme durante todo el jalón.'
      }
    ]
  },

  {
    id: 'codo_medial',
    name: 'Ligamento Colateral Medial / Epitróclea (Codo de Golfista)',
    shortLabel: 'Lig. Medial del Codo',
    latin: 'Ligamentum collaterale ulnare',
    category: 'ligamento',
    typeLabel: 'Ligamento y Tendón Interno del Codo',
    region: 'superior',
    commonInjuries: 'Epitrocleítis ("codo de golfista"), esguince del ligamento colateral cubital (lanzadores, dominadas, pádel, carga pesada).',
    summary: 'Resiste las fuerzas en valgo de la cara interna del codo y ancla los músculos flexores-pronadores de muñeca y mano.',
    rehab: [
      {
        title: 'Isométrico Flexor de Muñeca (Palma Arriba)',
        pose: 'forearm_wrist_ext',
        dose: '4 series × 35 s',
        timerSec: 35,
        desc: 'Apoya el antebrazo con la palma mirando al techo y sostén una mancuerna ligera manteniendo la muñeca alineada sin movimiento.',
        tip: 'Alivia el dolor en la cara interna del codo sin irritar el ligamento.'
      },
      {
        title: 'Flexión Excéntrica Lenta de Muñeca',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones (bajada en 4 s)',
        timerSec: 45,
        desc: 'Con palma hacia arriba, ayúdate con la otra mano a subir la pesa y desciéndela lentamente en 4 segundos.',
        tip: 'Fortalece el tendón flexor común en su inserción medial.'
      },
      {
        title: 'Estiramiento Suave de Flexores ("Oración Invertida")',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Junta las palmas frente al pecho y baja suavemente las manos sin despegarlas hasta sentir estiramiento cómodo en el antebrazo interno.',
        tip: 'Sin forzar si existe hormigueo en dedo meñique/anular (nervio cubital).'
      },
      {
        title: 'Pronación Controlada de Antebrazo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Gira suavemente el antebrazo llevando la palma hacia abajo con resistencia mínima y regreso lento.',
        tip: 'Rehabilita el pronador redondo que protege el ligamento medial.'
      },
      {
        title: 'Retracción Escapular y Rotación Externa',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'La falta de rotación en el hombro sobrecarga directamente el ligamento colateral medial del codo al lanzar o jalar.',
        tip: 'Mantén pecho erguido y codo estable.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I + Vitamina C (síntesis de tejido ligamentario y tendinoso), Omega-3 EPA/DHA, MSM + Glucosamina, Curcumina biodisponible para menor dolor inflamatorio y Magnesio glicinato.',
    strengthen: [
      {
        title: 'Curl Flexor de Muñeca Completo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Con palma hacia arriba apoyada en banco, flexiona la muñeca subiendo y bajando con control.',
        tip: 'Los flexores fuertes absorben hasta el 50% del estrés del ligamento colateral medial.'
      },
      {
        title: 'Compresión Progresiva de Agarre y Dedos',
        pose: 'grip_squeeze',
        dose: '4 series × 15 compresiones de 2 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Aprieta pelota firme o aro fortaleciendo el flexor superficial y profundo de los dedos.',
        tip: 'Enfócate especialmente en apretar con dedos anular y meñique.'
      },
      {
        title: 'Curl Martillo Neutro',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece el codo sin colocar torsión valga sobre la cara interna.',
        tip: 'Sustituye temporalmente las dominadas supinas cerradas por agarre neutro.'
      },
      {
        title: 'Pronación-Supinación con Carga Moderada',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece los rotadores dinámicos del antebrazo para blindar la articulación radio-cubital.',
        tip: 'Movimiento lento sin rebote.'
      },
      {
        title: 'Remo con Banda Elástica y Agarre Neutro',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Integra tracción de espalda manteniendo muñecas firmes y alineadas.',
        tip: 'No dobles las muñecas hacia adentro al final del jalón.'
      },
      {
        title: 'Caminata de Carga Isométrica (Farmer Hold)',
        pose: 'grip_squeeze',
        dose: '3 series × 35 s',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Sostén mancuernas a los costados generando co-contracción protectora en todo el codo.',
        tip: 'Hombros firmes atrás y respiración constante.'
      }
    ]
  },

  {
    id: 'antebrazo',
    name: 'Musculatura del Antebrazo (Flexores y Extensores)',
    shortLabel: 'Antebrazo',
    latin: 'Musculi antebrachii',
    category: 'musculo',
    typeLabel: 'Músculos del Antebrazo',
    region: 'superior',
    commonInjuries: 'Fatiga o contractura por teclado/herramientas, sobrecarga en escalada, pádel o pesas.',
    summary: 'Conjunto muscular que controla con precisión los movimientos de muñeca, rotación del radio y fuerza de prensión de la mano.',
    rehab: [
      {
        title: 'Estiramiento Bilateral en Posición de Oración',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Une las palmas frente al pecho y desciéndelas despacio para liberar tensión acumulada en los flexores del antebrazo.',
        tip: 'Mantén los hombros relajados abajo.'
      },
      {
        title: 'Movilidad Rotacional Prono-Supina sin Carga',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 giros fluidos',
        timerSec: 30,
        desc: 'Gira las palmas arriba y abajo suavemente mejorando el deslizamiento entre las fascias del antebrazo.',
        tip: 'Respira pausado y evita movimientos bruscos.'
      },
      {
        title: 'Bombeo Suave de Apertura y Cierre de Mano',
        pose: 'grip_squeeze',
        dose: '3 series × 15 repeticiones',
        timerSec: 30,
        desc: 'Abre completamente los dedos separándolos y cierra suavemente el puño para drenar inflamación y fatiga.',
        tip: 'Excelente pausa activa cada 2 horas de computadora.'
      },
      {
        title: 'Isométrico Neutro en Banco',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Sostén una mancuerna pequeña en posición vertical (como martillo) estabilizando el antebrazo.',
        tip: 'Muñeca recta alineada con los nudillos.'
      },
      {
        title: 'Extensión Controlada Ligera de Muñeca',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Moviliza con peso mínimo para reactivar circulación y equilibrio muscular.',
        tip: 'Baja en 3 segundos controlados.'
      }
    ],
    supplements: 'Magnesio bisglicinato + Potasio (prevención de calambres y rigidez en antebrazo), Omega-3 EPA/DHA, Taurina / Electrolitos de hidratación y Curcumina con piperina para disminuir dolor por sobrecarga.',
    strengthen: [
      {
        title: 'Curl de Muñeca Palma Arriba',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece la cara interna del antebrazo apoyado sobre banco o muslo.',
        tip: 'Permite un recorrido suave y controlado.'
      },
      {
        title: 'Extensión de Muñeca Palma Abajo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Equilibra la cara dorsal del antebrazo previniendo lesiones tendinosas.',
        tip: 'Usa menos peso que en el curl flexor y cuida la técnica.'
      },
      {
        title: 'Curl Martillo de Braquiorradial',
        pose: 'bicep_curl',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desarrolla el músculo braquiorradial, el más potente de la zona lateral superior del antebrazo.',
        tip: 'Aprieta con fuerza el mango de la mancuerna.'
      },
      {
        title: 'Compresión Fuerte de Aro o Pelota de Agarre',
        pose: 'grip_squeeze',
        dose: '4 series × 15 repeticiones (pausa 2 s)',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Aprieta al 75–80% sosteniendo 2 segundos cada cierre para ganar resistencia de prensión.',
        tip: 'Alterna con apertura de dedos contra una liga elástica.'
      },
      {
        title: 'Desviación Radial y Cubital con Mancuerna',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Tomando una mancuerna por un extremo como martillo, inclina la muñeca hacia arriba y abajo lentamente.',
        tip: 'Blinda la muñeca en los 360 grados.'
      },
      {
        title: 'Sostén Pesado de Granjero (Grip Hold)',
        pose: 'grip_squeeze',
        dose: '3 series × 45 s',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Sostén carga moderada-alta con postura erguida fortaleciendo todo el antebrazo de forma funcional.',
        tip: 'Evita que las muñecas se doblen hacia los lados.'
      }
    ]
  },

  {
    id: 'muneca_carpo',
    name: 'Ligamentos del Carpo y Muñeca (Túnel Carpiano / Retináculo)',
    shortLabel: 'Muñeca y Lig. del Carpo',
    latin: 'Ligamenta carpi · Retinaculum flexorum',
    category: 'ligamento',
    typeLabel: 'Ligamentos y Articulación de Muñeca',
    region: 'superior',
    commonInjuries: 'Esguince de muñeca (caída apoyando la mano), síndrome del túnel carpiano leve, tendinitis de De Quervain, dolor al apoyar en lagartijas o yoga.',
    summary: 'Red de ligamentos intrínsecos y retináculos que unen los 8 huesos del carpo con el radio y cúbito, protegiendo tendones y nervio mediano.',
    rehab: [
      {
        title: 'Deslizamiento Tendinoso y Neural Suave',
        pose: 'grip_squeeze',
        dose: '3 series × 10 secuencias lentas',
        timerSec: 35,
        desc: 'Pasa suavemente de mano abierta -> dedos en gancho -> puño suave -> mano recta, liberando el túnel carpiano sin compresión.',
        tip: 'Movimiento fluido, nunca forzado si hay adormecimiento.'
      },
      {
        title: 'Movilidad Activa de Muñeca en Aire o Mesa',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 flexo-extensiones suaves',
        timerSec: 35,
        desc: 'Con el antebrazo apoyado y la mano libre en el borde, mueve lentamente arriba, abajo y en círculos pequeños.',
        tip: 'Restaura lubricación sinovial tras un esguince.'
      },
      {
        title: 'Estiramiento Controlado de Carpo ("Oración Suave")',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 20 s',
        timerSec: 20,
        desc: 'Une las palmas frente al pecho bajando solo hasta sentir estiramiento ligero sin pellizco dorsal.',
        tip: 'Si apoyaste la mano en una caída reciente, avanza el ángulo poco a poco cada semana.'
      },
      {
        title: 'Isométrico Neutro de Muñeca con Banda o Mano',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 6 presiones de 5 s en 4 direcciones',
        timerSec: 35,
        desc: 'Mantén la muñeca recta mientras tu otra mano aplica presión suave arriba, abajo y a los lados sin dejar que ceda.',
        tip: 'Devuelve estabilidad propioceptiva a los ligamentos del carpo.'
      },
      {
        title: 'Prensión Isométrica Blanda',
        pose: 'grip_squeeze',
        dose: '3 series × 12 apretones suaves de 3 s',
        timerSec: 35,
        desc: 'Comprime una esponja o pelota blanda manteniendo la muñeca en ligera extensión neutra.',
        tip: 'Activa la coaptación muscular protectora del carpo.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (reparación de ligamentos carpianos), Vitamina B6 y B12 (soporte específico cuando hay irritación del nervio mediano/túnel carpiano), Omega-3 EPA/DHA, Ácido Alfa Lipoico o Curcumina con piperina para disminuir inflamación y dolor.',
    strengthen: [
      {
        title: 'Extensión de Muñeca con Mancuerna Ligera',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece los extensores dorsales que estabilizan los huesos del carpo al agarrar objetos.',
        tip: 'Controla el descenso en 3 segundos.'
      },
      {
        title: 'Flexión Palmar Controlada',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Con palma hacia arriba, eleva la pesa en rango cómodo fortaleciendo el soporte palmar de la muñeca.',
        tip: 'No dejes hiperextender los dedos al bajar.'
      },
      {
        title: 'Estabilización Radial-Cubital (Martillo)',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece los estabilizadores laterales de la muñeca esenciales para pádel, tenis, boxeo o pesas.',
        tip: 'Mantén el antebrazo fijo sobre el banco.'
      },
      {
        title: 'Carga Progresiva en Cuadrupedia / Puños Neutros',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 30 s de balanceo suave',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'En cuatro puntos, balancea ligeramente el peso hacia las manos abiertas (empujando con las yemas de los dedos) y hacia atrás.',
        tip: 'Activar las yemas ("garra activa") quita el 35% del impacto directo al carpo.'
      },
      {
        title: 'Prensión Fuerte y Extensión con Liga en Dedos',
        pose: 'grip_squeeze',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Combina apretar pelota firme y luego abrir los dedos contra una liga elástica colocada en las puntas.',
        tip: 'Equilibra tendones flexores y extensores.'
      },
      {
        title: 'Push-Up sobre Mancuernas (Muñeca Neutra)',
        pose: 'push_up',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Sujeta un par de mancuernas hexagonales en el suelo para hacer lagartijas con la muñeca recta y fuerte.',
        tip: 'Excelente para ganar fuerza total sin doblar la muñeca a 90°.'
      }
    ]
  },

  {
    id: 'mano_dedos',
    name: 'Articulaciones y Ligamentos Colaterales de Mano y Dedos',
    shortLabel: 'Mano y Lig. de Dedos',
    latin: 'Articulationes manus · Ligamenta collateralia',
    category: 'articulacion',
    typeLabel: 'Articulaciones y Ligamentos de la Mano',
    region: 'superior',
    commonInjuries: 'Esguince de dedo o pulgar ("dedo engatillado / golpe de balón"), sobrecarga de poleas digitales, rigidez articular.',
    summary: 'complejo de pequeñas cápsulas, poleas tendinosas y ligamentos colaterales que brindan destreza fina y agarre potente.',
    rehab: [
      {
        title: 'Deslizamiento Tendinoso en 4 Posiciones',
        pose: 'grip_squeeze',
        dose: '3 series × 10 ciclos suaves',
        timerSec: 35,
        desc: 'Lleva los dedos lentamente de extendidos a techo plano (90° en nudillos), gancho y puño suave.',
        tip: 'Evita adherencias y rigidez tras inflamación de un dedo.'
      },
      {
        title: 'Oposición Pulgar a Cada Dedo ("Pinza en O")',
        pose: 'grip_squeeze',
        dose: '3 series × 8 rondas completas',
        timerSec: 30,
        desc: 'Toca suavemente la yema del pulgar con índice, medio, anular y meñique formando un círculo limpio.',
        tip: 'Rehabilita la base del pulgar y coordinación fina.'
      },
      {
        title: 'Baño de Movilidad Activa Abriendo Abanico',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 15 aperturas lentas',
        timerSec: 30,
        desc: 'Separa y junta los dedos sobre una mesa plana sin levantar la palma.',
        tip: 'Activa músculos interóseos que protegen los ligamentos colaterales.'
      },
      {
        title: 'Compresión Ligera en Esponja o Masilla Suave',
        pose: 'grip_squeeze',
        dose: '3 series × 12 compresiones de 3 s',
        timerSec: 35,
        desc: 'Presiona suavemente con todas las yemas al mismo tiempo sin provocar dolor articular.',
        tip: 'Ideal hacerlo después de aplicar calor tibio si hay rigidez matutina.'
      },
      {
        title: 'Estiramiento Suave Palmar y Digital',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 20 s',
        timerSec: 20,
        desc: 'Une palmas y yemas de ambas manos separando ligeramente las palmas para estirar con delicadeza los dedos.',
        tip: 'Nunca jales ni truenas un dedo recién esguinzado.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y tipo II no desnaturalizado (UC-II 40 mg para cartílago y cápsulas de pequeñas articulaciones) + Vitamina C, Omega-3 EPA/DHA, Glucosamina + Condroitina y Curcumina con Boswellia para reducir inflamación y rigidez en dedos.',
    strengthen: [
      {
        title: 'Compresión Progresiva de Pelota Terapéutica',
        pose: 'grip_squeeze',
        dose: '4 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Aprieta de manera uniforme con los 5 dedos sosteniendo 2 segundos cada cierre.',
        tip: 'Mantén muñeca alineada.'
      },
      {
        title: 'Apertura de Dedos contra Liga Elástica',
        pose: 'grip_squeeze',
        dose: '3 series × 15 aperturas',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Coloca una liga gruesa alrededor de las puntas de los 5 dedos y ábrelos con fuerza sosteniendo 2 segundos.',
        tip: 'Indispensable para equilibrar la mano.'
      },
      {
        title: 'Pinza Isométrica con Disco o Libro',
        pose: 'grip_squeeze',
        dose: '3 series × 25 s por mano',
        timerSec: 25,
        level: 'Intermedio',
        desc: 'Sostén un libro grueso o disco ligero únicamente con la pinza entre pulgar y los 4 dedos rectos.',
        tip: 'Fortalece ligamentos del pulgar y musculatura intrínseca.'
      },
      {
        title: 'Apoyo Activo en Yemas ("Domo Palmar") en Mesa/Piso',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Apoya manos en cuadrupedia arqueando ligeramente la palma para cargar fuerza controlada en los dedos.',
        tip: 'Progresa gradualmente el peso apoyado.'
      },
      {
        title: 'Curl de Muñeca y Dedos con Mancuerna',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Permite que la mancuerna ruede ligeramente hacia los dedos con control y ciérrala de nuevo hacia la palma.',
        tip: 'Usa carga moderada y movimiento súper lento.'
      },
      {
        title: 'Sostén de Toalla (Towel Grip Hold)',
        pose: 'grip_squeeze',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Pasa una toalla por una mancuerna o banda y sostén los extremos fortaleciendo toda la mano al máximo.',
        tip: 'Construye un agarre a prueba de lesiones.'
      }
    ]
  }
];
