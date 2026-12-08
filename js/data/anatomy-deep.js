/**
 * BodyChisp — Base Anatómica de Zoom Profundo (Micro-Anatomía) y Dolores de Espalda
 * Incluye todos los ligamentos específicos del brazo (hombro, codo, antebrazo, muñeca, pulgar),
 * estructuras específicas de dolores de espalda (dorsal, cuadrado lumbar, discos/ciática),
 * y ligamentos profundos de rodilla y tobillo que aparecen al acercar más el zoom.
 */

export const ANATOMY_DEEP = [
  /* ==================== LIGAMENTOS Y ESTRUCTURAS PROFUNDAS DEL BRAZO ==================== */
  {
    id: 'lig_coracoclavicular',
    name: 'Ligamentos Coracoclaviculares (Conoide y Trapezoide)',
    shortLabel: 'Lig. Coracoclaviculares',
    latin: 'Ligamenta coracoclavicularia (conoideum et trapezoideum)',
    category: 'ligamento',
    typeLabel: 'Ligamentos Suspensorios de Clavícula y Hombro',
    region: 'superior',
    commonInjuries: 'Esguince de hombro grado II–III por caída sobre el brazo o choque deportivo, dolor profundo bajo la clavícula al cargar peso.',
    summary: 'Sostienen verticalmente la escápula y todo el brazo unidos a la clavícula; son los verdaderos pilares de suspensión del hombro.',
    rehab: [
      {
        title: 'Péndulo Corto de Descarga Suspensoria',
        pose: 'shoulder_pendulum',
        dose: '3 series × 40 s suaves',
        timerSec: 40,
        desc: 'Apoya el brazo sano en una mesa e inclina levemente el tronco dejando oscilar el brazo en círculos pequeños sin tracción brusca.',
        tip: 'En fase inicial no dejes colgar pesas en la mano para no estirar el ligamento en cicatrización.'
      },
      {
        title: 'Elevación Escapular Suave Controlada (Soporte Activo)',
        pose: 'scapular_retraction',
        dose: '3 series × 10 repeticiones (sostener 4 s)',
        timerSec: 35,
        desc: 'Sentado con el codo apoyado en un cojín o descansabrazos, junta y acomoda suavemente el omóplato aliviando la tensión del ligamento.',
        tip: 'Apoyar el peso del codo en las primeras semanas protege al conoide y trapezoide.'
      },
      {
        title: 'Rotación Externa Isométrica Codo Apoyado',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 25 s al 35%',
        timerSec: 25,
        desc: 'Con codo pegado a una toalla en las costillas, presiona suavemente hacia afuera sin mover el hombro.',
        tip: 'Mantiene activos los estabilizadores sin abrir la clavícula.'
      },
      {
        title: 'Deslizamiento Corto en Pared hasta 80°',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Desliza antebrazos suavemente hasta nivel del pecho/hombro respetando el límite cómodo sin dolor clavicular.',
        tip: 'Avanza altura de forma gradual semana con semana.'
      },
      {
        title: 'Movilidad Cervical Suave Liberadora',
        pose: 'neck_tilt',
        dose: '2 series × 25 s por lado',
        timerSec: 25,
        desc: 'Relaja la tensión refleja del trapecio superior que suele contracturarse para proteger los ligamentos coracoclaviculares.',
        tip: 'Inclinación muy suave sin jalar el hombro hacia abajo.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10–15 g) + Vitamina C (500 mg esenciales para síntesis de fibras del ligamento conoide y trapezoide), MSM (1,500 mg), Omega-3 EPA/DHA y Curcumina fitosomada para modular dolor e inflamación.',
    strengthen: [
      {
        title: 'Retracción Escapular con Banda (Band Pull-Apart)',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece trapecio medio y romboides para sostener muscularmente la escápula junto a la clavícula.',
        tip: 'Hombros firmes y estables.'
      },
      {
        title: 'Rotación Externa Completa con Liga',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 15 por brazo',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Coapta la articulación del hombro disminuyendo palancas sobre la clavícula.',
        tip: 'Codo fijo a 90°.'
      },
      {
        title: 'Remo Horizontal Controlado',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tracciona hacia las costillas sin llevar el codo excesivamente detrás de la espalda.',
        tip: 'Pausa 2 segundos juntando escápulas.'
      },
      {
        title: 'Push-Up Plus en Pared o Inclinado (Serrato Anterior)',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Activa el serrato anterior, músculo clave que acompaña la rotación superior de la clavícula.',
        tip: 'Empuja extra al extender los brazos.'
      },
      {
        title: 'Floor Press con Mancuernas Neutras',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece empuje protegiendo los ligamentos gracias al tope seguro del suelo.',
        tip: 'Agarre neutro (palmas enfrentadas).'
      },
      {
        title: 'Elevación Diagonal en Plano Escapular',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'Fortalece deltoides y trapecio superior en su ángulo biomecánico más limpio.',
        tip: 'Controla la bajada en 3 segundos.'
      }
    ]
  },

  {
    id: 'lig_glenohumerales',
    name: 'Ligamentos Glenohumerales y Cápsula/Labrum del Hombro',
    shortLabel: 'Lig. Glenohumerales / Cápsula',
    latin: 'Ligamenta glenohumeralia · Labrum glenoidale',
    category: 'ligamento',
    typeLabel: 'Ligamentos Capsulares Profundos del Hombro',
    region: 'superior',
    commonInjuries: 'Inestabilidad de hombro ("sensación de que se sale"), subluxación previa, lesión de labrum/SLAP leve, hombro congelado o capsulitis.',
    summary: 'Tres bandas ligamentarias (superior, media e inferior) que forman la cápsula profunda evitando que el húmero se luxe fuera de su cavidad.',
    rehab: [
      {
        title: 'Isométrico Multi-Ángulo de Coaptación Capsular',
        pose: 'shoulder_ext_rotation',
        dose: '4 series × 20 s suaves',
        timerSec: 25,
        desc: 'Con codo a 90° pegado al tronco, activa suavemente rotación interna y externa contra tu otra mano centrando la cabeza humeral.',
        tip: 'Enseña a los músculos profundos a proteger la cápsula ligamentaria.'
      },
      {
        title: 'Péndulo Corto Controlado',
        pose: 'shoulder_pendulum',
        dose: '2 series × 40 s',
        timerSec: 40,
        desc: 'Lubrica la cápsula articular y el labrum glenoideo sin llevar el brazo a posiciones extremas de riesgo.',
        tip: 'Círculos pequeños de 15 cm de diámetro.'
      },
      {
        title: 'Rotación Interna con Banda Elástica (Subescapular Protector)',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 15 repeticiones lentas',
        timerSec: 40,
        desc: 'Con codo pegado al costado, lleva la mano hacia tu abdomen contra una liga suave; el subescapular es el escudo anterior de estos ligamentos.',
        tip: 'Evita abrir el brazo en postura de "lanzar piedra" extremo durante la fase aguda.'
      },
      {
        title: 'Rotación Externa hasta Neutro (Sin Forzar Hiperrotación)',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Rota hacia afuera únicamente hasta posición cómoda sin forzar el tope anterior de la cápsula.',
        tip: 'Controla 3 segundos de ida y 3 de vuelta.'
      },
      {
        title: 'Estabilización Cerrada Mano en Pared ("Reloj en Pared")',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 30 s por brazo',
        timerSec: 30,
        desc: 'Con la mano apoyada en la pared a altura del pecho sobre una toalla, haz micro-presiones circulares activando la propiocepción capsular.',
        tip: 'Despierta los sensores de estabilidad profunda del hombro.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y tipo II (UC-II 40 mg para soporte del labrum fibrocartilaginoso y cápsula) + Vitamina C, Glucosamina + Condroitina, Omega-3 EPA/DHA y Curcumina con Boswellia para reducir inflamación capsular.',
    strengthen: [
      {
        title: 'Rotación Interna y Externa con Banda a 0°',
        pose: 'shoulder_ext_rotation',
        dose: '4 series × 15 repeticiones cada una',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Crea un abrazo muscular de 360° alrededor de los ligamentos glenohumerales.',
        tip: 'Toalla bajo la axila para máxima precisión.'
      },
      {
        title: 'Remo Escapular Neutro',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Posiciona la escápula firme atrás para que la cavidad glenoidea sostenga mejor al húmero.',
        tip: 'Detén los codos alineados con las costillas.'
      },
      {
        title: 'Band Pull-Apart Controlado',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Refuerza la pared posterior de la cápsula del hombro.',
        tip: 'Sin arquear espalda baja.'
      },
      {
        title: 'Cuadrupedia con Estabilidad Propioceptiva (Bird-Dog)',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Carga peso controlado a través del hombro en cadena cerrada estimulando co-contracción protectora.',
        tip: 'Empuja firme el tapete con el brazo de apoyo.'
      },
      {
        title: 'Floor Press Controlado (Protección Anterior)',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Impide que el codo baje detrás del cuerpo protegiendo al ligamento glenohumeral inferior.',
        tip: 'Ideal para volver a entrenar pecho con total confianza.'
      },
      {
        title: 'Plancha Alta Activa con Toques Cortos',
        pose: 'plank_forearm',
        dose: '3 series × 35 s',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Blinda la estabilidad dinámica del hombro bajo carga corporal.',
        tip: 'Mantén escápulas firmes y activas.'
      }
    ]
  },

  {
    id: 'lig_coracohumeral',
    name: 'Ligamento Coracohumeral y Arco Coracoacromial',
    shortLabel: 'Lig. Coracohumeral',
    latin: 'Ligamentum coracohumerale · Lig. coracoacromiale',
    category: 'ligamento',
    typeLabel: 'Ligamento Anterior y Techo del Hombro',
    region: 'superior',
    commonInjuries: 'Pinzamiento anterosuperior del hombro, rigidez al llevar la mano detrás de la espalda o levantar el brazo, tendinitis del intervalo rotador.',
    summary: 'Refuerza el intervalo rotador entre supraespinoso y subescapular, guiando al tendón largo del bíceps y formando el techo protector del hombro.',
    rehab: [
      {
        title: 'Péndulo Descompresivo del Arco Subacromial',
        pose: 'shoulder_pendulum',
        dose: '3 series × 45 s',
        timerSec: 45,
        desc: 'Relaja el brazo colgante permitiendo que la cabeza del húmero descienda 3 mm abriendo espacio bajo el ligamento coracoacromial.',
        tip: 'Respira lento soltando toda tensión del cuello.'
      },
      {
        title: 'Apertura Postural Escapular Suave',
        pose: 'scapular_retraction',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Inclinar los hombros hacia adelante cierra el techo coracoacromial; abrir el pecho libera el roce de inmediato.',
        tip: 'Imagina ensanchar tus clavículas.'
      },
      {
        title: 'Rotación Externa Suave (Elongación Controlada)',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones lentas',
        timerSec: 35,
        desc: 'El ligamento coracohumeral suele acortarse en rigidez de hombro; la rotación externa activa con codo pegado le devuelve elasticidad.',
        tip: 'Avanza milímetro a milímetro sin dolor agudo.'
      },
      {
        title: 'Deslizamiento Progresivo en Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Coordina la báscula posterior de la escápula al subir el brazo.',
        tip: 'Usa una toalla pequeña bajo las manos para deslizar suave.'
      },
      {
        title: 'Estiramiento Pectoral Menor en Puerta (Altura Baja)',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'El pectoral menor se inserta en la misma apófisis coracoides; relajarlo libera directamente a estos ligamentos.',
        tip: 'Codos ligeramente abajo de la línea de los hombros.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C, Omega-3 EPA/DHA, Curcumina fitosomada + Boswellia serrata (desinflamación del espacio subacromial) y Magnesio bisglicinato.',
    strengthen: [
      {
        title: 'Face Pull / Retracción con Rotación Externa',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Mantiene permanentemente abierto el techo coracoacromial mediante fuerza posterior.',
        tip: 'Lleva pulgares hacia atrás.'
      },
      {
        title: 'Rotación Externa con Liga Elástica',
        pose: 'shoulder_ext_rotation',
        dose: '4 series × 15 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Desciende y centra la cabeza humeral al levantar el brazo.',
        tip: 'Tempo lento 2-1-3.'
      },
      {
        title: 'Wall Slide con Minibanda',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Activa serrato anterior y trapecio inferior.',
        tip: 'Costillas abajo durante la subida.'
      },
      {
        title: 'Remo Bajo Depresor Escapular',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Tracciona llevando hombros abajo y atrás.',
        tip: 'Pausa 2 segundos al final.'
      },
      {
        title: 'Elevación "Full Can" a 30°',
        pose: 'shoulder_lateral_raise',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece elevación libre de pinzamiento con pulgares arriba.',
        tip: 'Sube hasta 85–90° con fluidez.'
      },
      {
        title: 'Press Vertical en Agarre Neutro',
        pose: 'shoulder_overhead_press',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'El agarre neutro permite pasar limpio bajo el arco coracoacromial al empujar arriba.',
        tip: 'Abdomen firme.'
      }
    ]
  },

  {
    id: 'braquial_coracobraquial',
    name: 'Músculo Braquial Anterior y Coracobraquial (Brazo Profundo)',
    shortLabel: 'Braquial y Coracobraquial',
    latin: 'Musculi brachialis et coracobrachialis',
    category: 'musculo',
    typeLabel: 'Músculos Profundos del Brazo',
    region: 'superior',
    commonInjuries: 'Dolor profundo en la mitad inferior del brazo al doblar el codo (climber’s elbow / dominadas / cargar cajas), sobrecarga bajo el bíceps.',
    summary: 'El braquial es el flexor más puro y potente del codo (debajo del bíceps), mientras el coracobraquial estabiliza la cara interna alta del brazo.',
    rehab: [
      {
        title: 'Isométrico Neutro de Codo a 90° (Agarre Martillo)',
        pose: 'bicep_curl',
        dose: '4 series × 30 s suaves',
        timerSec: 30,
        desc: 'Con el pulgar apuntando hacia arriba (posición neutra), sostén resistencia suave a 90° activando directo al braquial anterior.',
        tip: 'Disminuye el dolor profundo en la parte baja del brazo.'
      },
      {
        title: 'Curl Martillo Excéntrico Muy Lento',
        pose: 'bicep_curl',
        dose: '3 series × 10 repeticiones (bajada en 4 s)',
        timerSec: 40,
        desc: 'Sube una mancuerna ligera con ayuda de la otra mano y bájala en 4 segundos con palma neutra.',
        tip: 'No hiperextiendas de golpe abajo.'
      },
      {
        title: 'Flexo-Extensión Suave de Codo en Pronación',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones sin peso',
        timerSec: 30,
        desc: 'Con palma hacia abajo (donde el bíceps casi se apaga y trabaja puro el braquial), dobla y estira suavemente lubricando las fibras.',
        tip: 'Fluido y sin dolor.'
      },
      {
        title: 'Péndulo Relajante para Coracobraquial',
        pose: 'shoulder_pendulum',
        dose: '2 series × 40 s',
        timerSec: 40,
        desc: 'Suelta la tensión de la cara interna alta del brazo cercana a la axila.',
        tip: 'Respiración profunda.'
      },
      {
        title: 'Apertura Suave de Brazo en Pared',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 20 s',
        timerSec: 20,
        desc: 'Estira con suavidad la cadena anterior del brazo sin forzar bloqueo del codo.',
        tip: 'Tensión leve 4/10.'
      }
    ],
    supplements: 'Magnesio bisglicinato, Creatina monohidratada + Aminoácidos esenciales (reparación muscular profunda), Colágeno + Vitamina C y Omega-3 / Curcumina para menor inflamación.',
    strengthen: [
      {
        title: 'Curl Martillo Estricto',
        pose: 'bicep_curl',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece directamente braquial anterior y braquiorradial dando grosor y soporte al codo.',
        tip: 'Pausa 1 segundo a mitad del recorrido.'
      },
      {
        title: 'Curl Prono (Palmas Abajo)',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Aísla al músculo braquial debajo del bíceps.',
        tip: 'Usa peso moderado y muñecas firmes.'
      },
      {
        title: 'Remo Neutro Controlado',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Integra el brazo profundo con dorsal y espalda media.',
        tip: 'Inicia desde omóplatos.'
      },
      {
        title: 'Floor Press Neutro (Sinergia Coracobraquial)',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece la flexión/aducción anterior del brazo del coracobraquial de forma segura.',
        tip: 'Codos a 45°.'
      },
      {
        title: 'Jalón Vertical Neutro',
        pose: 'lat_pulldown',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Construye resistencia de tracción completa para dominadas o deportes de agarre.',
        tip: 'Sube controlado en 3 segundos.'
      },
      {
        title: 'Sostén Isométrico a 90° con Agarre Firme',
        pose: 'grip_squeeze',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Blinda la resistencia estática del codo al cargar objetos pesados.',
        tip: 'Hombros atrás y abajo.'
      }
    ]
  },

  {
    id: 'tendon_distal_biceps',
    name: 'Tendón Distal del Bíceps y Aponeurosis Bicipital (Pliegue del Codo)',
    shortLabel: 'Tendón Distal Bíceps (Codo)',
    latin: 'Tendo musculi bicipitis brachii · Lacertus fibrosus',
    category: 'ligamento',
    typeLabel: 'Tendón y Fascia Anterior del Codo',
    region: 'superior',
    commonInjuries: 'Tendinopatía distal del bíceps (dolor exactamente en el pliegue frontal del codo al cargar bolsas, garrafones o hacer curl), post-reparación.',
    summary: 'Fuerte cordón tendinoso y banda fascial (lacertus fibrosus) que insertan el bíceps en la tuberosidad del radio en la fosa anterior del codo.',
    rehab: [
      {
        title: 'Isométrico a 90° en Posición Neutra (Analgesia Distal)',
        pose: 'bicep_curl',
        dose: '4 series × 30 s al 35%',
        timerSec: 30,
        desc: 'Con codo a 90° (donde el tendón no está estirado al máximo), aplica fuerza suave hacia arriba contra tu otra mano sin dolor.',
        tip: 'Evita estirar el codo al 100% con peso pesado cuando este tendón duele.'
      },
      {
        title: 'Supinación Suave sin Carga y con Liga Ligera',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros lentos',
        timerSec: 35,
        desc: 'El tendón distal del bíceps es el principal supinador (girar palma arriba); rehabilitar ese giro suave es vital.',
        tip: 'Codo apoyado sobre mesa o muslo.'
      },
      {
        title: 'Curl Excéntrico en Rango Protegido (90° a 15°)',
        pose: 'bicep_curl',
        dose: '3 series × 10 repeticiones (4 s de bajada)',
        timerSec: 40,
        desc: 'Baja una pesa ligera muy despacio deteniéndote unos grados antes del bloqueo total del codo en etapas tempranas.',
        tip: 'Ve ganando los últimos grados progresivamente sin tirón.'
      },
      {
        title: 'Prensión Suave de Mano (Co-activación del Lacertus)',
        pose: 'grip_squeeze',
        dose: '3 series × 12 apretones de 3 s',
        timerSec: 35,
        desc: 'La aponeurosis bicipital se conecta con la fascia de los flexores del antebrazo; activar suavemente el agarre la estabiliza.',
        tip: 'Codo semiflexionado.'
      },
      {
        title: 'Extensión Activa de Tríceps con Banda Suave',
        pose: 'tricep_extension',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Extender suavemente mediante tu propio tríceps relaja por reflejo neurológico al tendón distal del bíceps sin jalarlo brusco.',
        tip: 'Sin hiperextender de golpe.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10–15 g) + Vitamina C (500 mg tomados 45 min antes de tus ejercicios excéntricos), Omega-3 EPA/DHA, Curcumina fitosomada y Magnesio.',
    strengthen: [
      {
        title: 'Curl Martillo Controlado (Menor Torsión Radial)',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Reconstruye fuerza de flexión con la alineación más amigable para la tuberosidad del radio.',
        tip: 'Tempo 3 segundos al bajar.'
      },
      {
        title: 'Supinación con Mancuerna Desbalanceada / Martillo',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros por brazo',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece específicamente la inserción rotadora del tendón distal.',
        tip: 'Giro lento y controlado.'
      },
      {
        title: 'Curl Supino Progresivo Completo',
        pose: 'bicep_curl',
        dose: '4 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Nunca des "jalones" desde abajo con el codo bloqueado; inicia la subida suave y firme.',
        tip: 'Cero impulso de cadera.'
      },
      {
        title: 'Curl con Banda Elástica (Menor Carga Abajo, Mayor Arriba)',
        pose: 'bicep_curl',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'La liga quita estrés en la extensión máxima (ángulo vulnerable) y carga más arriba de forma súper segura.',
        tip: 'Excelente herramienta preventiva.'
      },
      {
        title: 'Remo Neutro de Espalda y Brazo',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Enseña a jalar cargas usando la espalda grande en lugar de sobrecargar solo el tendón del codo.',
        tip: 'Jala con los codos.'
      },
      {
        title: 'Farmer Hold con Codo Desbloqueado 10°',
        pose: 'grip_squeeze',
        dose: '3 series × 35 s',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Sostén carga manteniendo una micro-activación protectora en bíceps y antebrazo, nunca con el brazo colgado muerto.',
        tip: 'Regla de oro al cargar garrafones o maletas.'
      }
    ]
  },

  {
    id: 'lig_colateral_radial_codo',
    name: 'Ligamento Colateral Radial (Lateral Externo del Codo)',
    shortLabel: 'Lig. Colateral Radial (Codo)',
    latin: 'Ligamentum collaterale radiale',
    category: 'ligamento',
    typeLabel: 'Ligamento Estabilizador Externo del Codo',
    region: 'superior',
    commonInjuries: 'Inestabilidad posterolateral del codo tras caída apoyando la mano, esguince externo del codo, chasquido lateral al empujar de una silla.',
    summary: 'Une el húmero externo con el ligamento anular y el cúbito evitando que el codo se abra por su cara externa o rote hacia atrás.',
    rehab: [
      {
        title: 'Isométrico Extensor y Supinador Protectors',
        pose: 'forearm_wrist_ext',
        dose: '4 series × 30 s con antebrazo en pronación suave',
        timerSec: 30,
        desc: 'Los músculos extensores laterales actúan como refuerzo dinámico directo del ligamento colateral radial.',
        tip: 'En esguince lateral reciente evita empujarte con brazos abiertos en supinación.'
      },
      {
        title: 'Flexo-Extensión de Codo con Antebrazo Pronado',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones suaves',
        timerSec: 35,
        desc: 'Dobla y estira suavemente el codo manteniendo la palma mirando hacia abajo/adentro, posición que cierra y protege este ligamento.',
        tip: 'Truco biomecánico clínico para rehabilitar sin abrir la articulación.'
      },
      {
        title: 'Prensión Isométrica de Pelota a 90°',
        pose: 'grip_squeeze',
        dose: '3 series × 12 compresiones de 4 s',
        timerSec: 35,
        desc: 'Apretar la mano activa ancóneo y extensores comprimiendo y centrando la articulación lateral del codo.',
        tip: 'Fuerza moderada 50% sin dolor.'
      },
      {
        title: 'Extensión Suave de Tríceps y Ancóneo con Liga',
        pose: 'tricep_extension',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'El pequeño músculo ancóneo en el codo externo es el guardián activo del ligamento colateral radial.',
        tip: 'Controla los últimos grados sin bloquear brusco.'
      },
      {
        title: 'Estabilidad Escapular y Rotación Externa de Hombro',
        pose: 'shoulder_ext_rotation',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Alinea el húmero desde arriba reduciendo fuerzas torsionales laterales en el codo.',
        tip: 'Codo pegado a costillas.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C, MSM + Glucosamina, Omega-3 EPA/DHA y Curcumina con Boswellia para desinflamar la cápsula lateral del codo.',
    strengthen: [
      {
        title: 'Extensión de Muñeca y Antebrazo Lateral',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Engrosa el escudo muscular extensor sobre la cara lateral del codo.',
        tip: 'Bajada lenta en 3 segundos.'
      },
      {
        title: 'Extensión de Tríceps con Liga o Polea',
        pose: 'tricep_extension',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece ancóneo y tríceps lateral para estabilidad completa al extender.',
        tip: 'Codos estables.'
      },
      {
        title: 'Curl Prono y Martillo',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'El braquiorradial cruza lateralmente dando coaptación firme.',
        tip: 'Muñeca recta.'
      },
      {
        title: 'Floor Press Cerrado / Neutro',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Reintroduce cargas de empuje axial controlado sin torsión posterolateral.',
        tip: 'Manos alineadas con codos.'
      },
      {
        title: 'Agarre Fuerte Sostenido',
        pose: 'grip_squeeze',
        dose: '4 series × 25 s',
        timerSec: 25,
        level: 'Intermedio',
        desc: 'Co-contracción protectora global de codo y muñeca.',
        tip: 'Respiración fluida.'
      },
      {
        title: 'Push-Up con Manos Ligeramente Pronadas / Neutras',
        pose: 'push_up',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Evita girar los dedos hacia afuera en exceso; manos al frente protegen al complejo colateral lateral.',
        tip: 'Progresa de pared/banco a suelo.'
      }
    ]
  },

  {
    id: 'lig_anular_radio',
    name: 'Ligamento Anular del Radio (Giro del Codo y Antebrazo)',
    shortLabel: 'Lig. Anular del Radio',
    latin: 'Ligamentum anulare radii',
    category: 'ligamento',
    typeLabel: 'Ligamento en Anillo del Codo Proximal',
    region: 'superior',
    commonInjuries: 'Dolor en el codo superior-externo al girar llaves, usar desarmador, abrir frascos o girar la raqueta/pala; tracción brusca del brazo.',
    summary: 'Anillo fibroso perfecto que abraza la cabeza del radio permitiéndole girar 180° (pronación y supinación) sin salirse de su eje.',
    rehab: [
      {
        title: 'Prono-Supinación Activa Libre a 90°',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 giros muy suaves',
        timerSec: 35,
        desc: 'Con el codo apoyado a 90°, gira suavemente la palma hacia arriba y abajo lubricando el anillo fibrocartilaginoso del ligamento anular.',
        tip: 'Detente justo antes del punto donde aparezca molestia.'
      },
      {
        title: 'Isométrico Rotacional Neutro (Mano contra Mano)',
        pose: 'wrist_prayer_stretch',
        dose: '4 series × 20 s suaves',
        timerSec: 25,
        desc: 'Sujeta tu antebrazo distal con la otra mano e intenta girar suavemente sin movimiento activando al músculo supinador profundo.',
        tip: 'Cero fricción articular y gran alivio del dolor.'
      },
      {
        title: 'Compresión Ligera de Mano en Posición Martillo',
        pose: 'grip_squeeze',
        dose: '3 series × 12 apretones de 3 s',
        timerSec: 35,
        desc: 'Estabiliza la cabeza del radio dentro del ligamento anular mediante tensión muscular equilibrada.',
        tip: 'Pulgar apuntando arriba.'
      },
      {
        title: 'Extensión Isométrica Ligera de Muñeca',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Descarga el músculo supinador y extensores vecinos que se insertan junto al ligamento anular.',
        tip: 'Peso muy ligero (0.5–1 kg).'
      },
      {
        title: 'Estiramiento Suave de Antebrazo sin Torsión Forzada',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 20 s',
        timerSec: 20,
        desc: 'Relaja la musculatura periarticular reduciendo la presión sobre el túnel radial.',
        tip: 'Suave y progresivo.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y II + Vitamina C (el ligamento anular posee revestimiento fibrocartilaginoso interno), Omega-3 EPA/DHA, Glucosamina + Condroitina y Curcumina para menor dolor al girar el brazo.',
    strengthen: [
      {
        title: 'Rotación con Palanca Controlada (Martillo / Mancuerna)',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros completos',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Toma una mancuerna ligera de un extremo y controla lento el giro a derecha e izquierda.',
        tip: '3 segundos a cada lado sin dejar caer el peso.'
      },
      {
        title: 'Curl Martillo Neutro',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece el codo en su posición rotacional más estable.',
        tip: 'Sin balancear codos.'
      },
      {
        title: 'Rotación contra Banda Elástica',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Sujeta una liga anclada lateralmente y gira la palma venciendo la resistencia continua de la goma.',
        tip: 'Ideal para golfistas, tenistas y padelistas.'
      },
      {
        title: 'Extensión y Flexión de Muñeca Equilibradas',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Balancea todos los músculos que rodean la cabeza radial.',
        tip: 'Movimiento limpio.'
      },
      {
        title: 'Prensión Fuerte con Aro / Pelota',
        pose: 'grip_squeeze',
        dose: '3 series × 15 compresiones',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Aumenta estabilidad radiocubital al sujetar herramientas o raquetas.',
        tip: 'Sostén 2 segundos cada cierre.'
      },
      {
        title: 'Remo con Giro Supino Progresivo',
        pose: 'row_pull',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Inicia el jalón en neutro y termina girando suavemente bajo control muscular.',
        tip: 'Coordina todo el miembro superior.'
      }
    ]
  },

  {
    id: 'membrana_interosea_antebrazo',
    name: 'Membrana Interósea Radiocubital (Ligamento Central del Antebrazo)',
    shortLabel: 'Membrana Interósea (Antebrazo)',
    latin: 'Membrana interossea antebrachii',
    category: 'ligamento',
    typeLabel: 'Lámina Ligamentaria Central entre Radio y Cúbito',
    region: 'superior',
    commonInjuries: 'Dolor profundo en medio de los dos huesos del antebrazo tras caída apoyando la mano, impacto en deportes de contacto o carga pesada.',
    summary: 'Potente lámina ligamentaria oblicua que une el radio y el cúbito a lo largo del antebrazo, transfiriendo las cargas desde la muñeca hacia el codo.',
    rehab: [
      {
        title: 'Isométrico de Prensión en Neutro (Tensión Equilibrada)',
        pose: 'grip_squeeze',
        dose: '3 series × 12 compresiones suaves de 4 s',
        timerSec: 35,
        desc: 'Con el antebrazo en rotación neutra (donde la membrana interósea tiene su tensión óptima), aprieta suavemente una pelota blanda.',
        tip: 'Alivia la sensación profunda de fatiga entre ambos huesos.'
      },
      {
        title: 'Rotación Suave en Rango Medio (45°–45°)',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 giros cortos',
        timerSec: 35,
        desc: 'Gira suavemente el antebrazo sin forzar los extremos para deslizar y oxigenar la cuerda oblicua y banda central.',
        tip: 'Movimiento sedoso y sin dolor.'
      },
      {
        title: 'Estiramiento Suave Flexor-Extensor',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Descomprime los músculos profundos que nacen directamente sobre la membrana interósea.',
        tip: 'Respira pausado.'
      },
      {
        title: 'Apoyo Ligero Progresivo contra Pared',
        pose: 'push_up',
        dose: '3 series × 10 apoyos suaves',
        timerSec: 30,
        desc: 'Apoya las manos en la pared transfiriendo peso ligero de forma controlada a través del radio hacia el cúbito.',
        tip: 'Reentrena la transmisión axial de fuerza sin impacto.'
      },
      {
        title: 'Deslizamiento Tendinoso de Dedos',
        pose: 'grip_squeeze',
        dose: '3 series × 10 ciclos',
        timerSec: 30,
        desc: 'Los flexores profundos de dedos y pulgar se originan en esta membrana; moverlos libremente evita adherencias.',
        tip: 'Abre y cierra con fluidez.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I + Vitamina C (matriz de la banda central interósea), Magnesio bisglicinato, Omega-3 EPA/DHA y Curcumina con piperina para disminuir dolor profundo en antebrazo.',
    strengthen: [
      {
        title: 'Curl Martillo (Posición de Máxima Estabilidad Interósea)',
        pose: 'bicep_curl',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Carga el antebrazo en neutro repartiendo fuerzas entre radio y cúbito.',
        tip: 'Aprieta firme el mango.'
      },
      {
        title: 'Prono-Supinación Resistida',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece pronador cuadrado y redondo que coaptan ambos huesos.',
        tip: 'Control en ambos sentidos.'
      },
      {
        title: 'Prensión Fuerte Progresiva',
        pose: 'grip_squeeze',
        dose: '4 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece la musculatura profunda originada en la membrana.',
        tip: 'Muñeca recta.'
      },
      {
        title: 'Floor Press Neutro con Mancuernas',
        pose: 'chest_press_floor',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desarrolla tolerancia a carga compresiva limpia entre muñeca y codo.',
        tip: 'Nudillos apuntando al techo.'
      },
      {
        title: 'Push-Up sobre Mancuernas o Piso',
        pose: 'push_up',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Consolida la transferencia completa de peso corporal a través del antebrazo.',
        tip: 'Activa yemas de los dedos.'
      },
      {
        title: 'Paseo del Granjero (Tracción Longitudinal)',
        pose: 'grip_squeeze',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'Fortalece la resistencia tensil de todo el complejo ligamentario del antebrazo.',
        tip: 'Postura erguida.'
      }
    ]
  },

  {
    id: 'lig_tfcc_muneca',
    name: 'Fibrocartílago Triangular y Ligamentos Radiocubitales (TFCC - Muñeca Lado Meñique)',
    shortLabel: 'Lig. TFCC (Muñeca Cubital)',
    latin: 'Complexus fibrocartilaginis triangularis',
    category: 'ligamento',
    typeLabel: 'Ligamentos y Menisco de la Muñeca (Lado Meñique)',
    region: 'superior',
    commonInjuries: 'Dolor en el borde externo de la muñeca (lado del dedo meñique) al girar la mano, apoyarse en una mesa, jugar golf, pádel, tenis o hacer lagartijas.',
    summary: 'El "menisco de la muñeca": red de ligamentos radiocubitales y disco articular que amortigua y estabiliza el lado cubital de la muñeca.',
    rehab: [
      {
        title: 'Isométrico de Extensor Cubital del Carpo (Protector #1 del TFCC)',
        pose: 'forearm_wrist_ext',
        dose: '4 series × 25 s suaves',
        timerSec: 25,
        desc: 'Con antebrazo apoyado en neutro, presiona suavemente el borde externo de tu mano contra tu otra palma sin inclinar la muñeca.',
        tip: 'El tendón extensor cubital abraza y sostiene directamente al TFCC.'
      },
      {
        title: 'Movilidad Corta sin Desviación Cubital Dolorosa',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 flexo-extensiones suaves',
        timerSec: 35,
        desc: 'Mueve la muñeca arriba y abajo en línea recta evitando inclinarla bruscamente hacia el lado del meñique mientras desinflama.',
        tip: 'Evita exprimir trapos fuerte en los primeros días.'
      },
      {
        title: 'Prensión Suave con Muñeca Firme',
        pose: 'grip_squeeze',
        dose: '3 series × 12 compresiones de 3 s',
        timerSec: 35,
        desc: 'Aprieta una esponja suave manteniendo la muñeca completamente alineada.',
        tip: 'Cero dolor en el huesito prominente de la muñeca.'
      },
      {
        title: 'Rotación Controlada Codo a 90° en Rango Libre de Clic',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros lentos',
        timerSec: 35,
        desc: 'Gira suavemente el antebrazo solo dentro del arco donde no exista chasquido ni punzada cubital.',
        tip: 'El reposo activo controlado permite que los ligamentos periféricos del TFCC cicatricen.'
      },
      {
        title: 'Activación de Pronador Cuadrado Distal',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 20 s isométricos',
        timerSec: 20,
        desc: 'Intenta girar ligeramente la palma hacia abajo contra resistencia mínima de tu otra mano para coaptar radio y cúbito.',
        tip: 'El pronador cuadrado es el estabilizador profundo de la muñeca.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y UC-II tipo II (específico para fibrocartílago triangular y ligamentos radiocubitales) + Vitamina C, Glucosamina + Condroitina + MSM, Omega-3 y Curcumina para menor dolor cubital.',
    strengthen: [
      {
        title: 'Extensión de Muñeca en Neutro/Prono Ligero',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece el soporte dorsal de la muñeca.',
        tip: 'Mancuerna ligera y control lento.'
      },
      {
        title: 'Elevación Radial controlada (Martillo hacia Pulgar)',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Sosteniendo un mango vertical, inclina suavemente hacia arriba y regresa solo hasta neutro (sin caer de más al lado meñique).',
        tip: 'Previene el colapso cubital al golpear pelota.'
      },
      {
        title: 'Prono-Supinación Progresiva',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 giros',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Devuelve fuerza torsional completa para golf, pádel, tenis y gimnasio.',
        tip: 'Sin dolor ni clic.'
      },
      {
        title: 'Fortalecimiento de Agarre y Dedos',
        pose: 'grip_squeeze',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Estabiliza dinámicamente todo el carpo.',
        tip: 'Muñeca en ligera extensión de 15°.'
      },
      {
        title: 'Push-Up en Agarre Neutro sobre Mancuernas',
        pose: 'push_up',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Permite fortalecer todo el tren superior sin aplastar el TFCC con la muñeca doblada a 90°.',
        tip: 'Tu mejor aliado en el gimnasio.'
      },
      {
        title: 'Carga Axial Progresiva en Palmas ("Garra Activa")',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 30 s en cuadrupedia',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Reintroduce apoyo palmar empujando con yemas y base del índice para repartir peso lejos del lado meñique.',
        tip: 'Distribuye el peso en toda la mano.'
      }
    ]
  },

  {
    id: 'lig_escafosemilunar_muneca',
    name: 'Ligamento Escafosemilunar y Radiocarpianos (Dorso de Muñeca)',
    shortLabel: 'Lig. Escafosemilunar',
    latin: 'Ligamentum scapholunatum · Lig. radiocarpea',
    category: 'ligamento',
    typeLabel: 'Ligamento Central Principal del Carpo',
    region: 'superior',
    commonInjuries: 'Dolor justo en el centro dorsal de la muñeca al doblarla hacia atrás (lagartijas, planchas, caída apoyando la palma), esguince central de muñeca.',
    summary: 'El "ligamento cruzado de la muñeca": une los huesos escafoides y semilunar coordinando toda la mecánica central de la mano.',
    rehab: [
      {
        title: 'Isométrico de Extensores Radiales y Flexor Radial ("Amigos del Escafoides")',
        pose: 'forearm_wrist_ext',
        dose: '4 series × 25 s en posición neutra',
        timerSec: 25,
        desc: 'La ciencia biomecánica demuestra que los músculos radiales (lado pulgar) protegen y cierran el espacio escafosemilunar; actívalos sin doblar de más.',
        tip: 'Evita apoyarte con la palma plana a 90° mientras haya dolor central.'
      },
      {
        title: 'Movimiento "Lanzamiento de Dardo" Suave',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones sin peso',
        timerSec: 35,
        desc: 'Mueve la mano suavemente en diagonal (de arriba-pulgar hacia abajo-meñique); este plano mueve la articulación mediocarpiana sin tensar el ligamento lesionado.',
        tip: 'Plano anatómico seguro en fisioterapia de mano.'
      },
      {
        title: 'Prensión Ligera de Esponja (Sin Apretar Fuerte al Inicio)',
        pose: 'grip_squeeze',
        dose: '3 series × 10 compresiones suaves',
        timerSec: 30,
        desc: 'Apretar con fuerza máxima empuja los huesos hacia el espacio escafosemilunar; en rehabilitación usa solo 25–30% de fuerza suave.',
        tip: 'Clave: suave en fase inicial, fuerte hasta fase avanzada.'
      },
      {
        title: 'Deslizamiento Tendinoso Libre de Dedos',
        pose: 'grip_squeeze',
        dose: '3 series × 10 ciclos',
        timerSec: 30,
        desc: 'Mantiene movilidad limpia en los dedos sin rigidez.',
        tip: 'Fluido y relajado.'
      },
      {
        title: 'Propiocepción con Pelota contra Pared',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 30 s suaves',
        timerSec: 30,
        desc: 'Sostén una pelota blanda contra la pared con la palma haciendo pequeños círculos sin doblar excesivamente la muñeca.',
        tip: 'Reentrena reflejos protectores del carpo.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C, MSM + Glucosamina, Omega-3 EPA/DHA y Curcumina + Boswellia para desinflamar la cápsula dorsal de la muñeca.',
    strengthen: [
      {
        title: 'Lanzamiento de Dardo con Mancuerna Ligera',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece extensores radiales del carpo, los protectores directos del ligamento escafosemilunar.',
        tip: 'Movimiento diagonal controlado.'
      },
      {
        title: 'Flexión Radial Palmar Controlada',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece el flexor radial del carpo que estabiliza el polo distal del escafoides.',
        tip: 'Subida y bajada lenta.'
      },
      {
        title: 'Isométrico Multi-Dirección con Liga',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 20 s por dirección',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Mantén la muñeca firme como roca mientras una liga tira suavemente en distintos ángulos.',
        tip: 'Estabilidad pura.'
      },
      {
        title: 'Apoyo Neutro en Mancuernas Hexagonales',
        pose: 'push_up',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece pecho, hombros y brazos con muñeca a 0° libre de pellizco dorsal.',
        tip: 'Aprieta firme el mango.'
      },
      {
        title: 'Prensión Progresiva Moderada-Fuerte',
        pose: 'grip_squeeze',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Una vez sin dolor, recupera fuerza total de prensión.',
        tip: 'Progresa semana a semana.'
      },
      {
        title: 'Apoyo Palmar Gradual en Cuadrupedia Activa',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Recupera gradualmente la extensión con carga activando los dedos contra el tapete.',
        tip: 'Nunca dejes caer todo el peso pasivo en el talón de la mano.'
      }
    ]
  },

  {
    id: 'tendones_quervain_pulgar',
    name: 'Ligamento Colateral y Tendones del Pulgar (De Quervain / Base del Pulgar)',
    shortLabel: 'Tendones y Lig. del Pulgar',
    latin: 'Lig. collaterale ulnare pollicis · Abductor pollicis',
    category: 'ligamento',
    typeLabel: 'Tendones y Ligamentos del Pulgar',
    region: 'superior',
    commonInjuries: 'Tendinitis de De Quervain (dolor en el borde de muñeca/pulgar al usar el celular, cargar bebés o abrir botellas), esguince del pulgar por balón/caída.',
    summary: 'Los tendones abductor largo y extensor corto junto con los ligamentos metacarpofalángicos dan pinza, apertura y firmeza al pulgar.',
    rehab: [
      {
        title: 'Isométrico Suave de Extensión/Apertura del Pulgar',
        pose: 'grip_squeeze',
        dose: '4 series × 25 s al 30% de fuerza',
        timerSec: 25,
        desc: 'Con la mano en posición de saludo ("dar la mano"), coloca un dedo de tu otra mano sobre el pulgar y empuja muy suave hacia arriba sin moverlo.',
        tip: 'Reduce el dolor de De Quervain sin friccionar la vaina tendinosa inflamada.'
      },
      {
        title: 'Oposición Suave Pulgar a Base de Dedos (Sin Forzar Finkelstein)',
        pose: 'grip_squeeze',
        dose: '3 series × 10 toques lentos',
        timerSec: 30,
        desc: 'Lleva el pulgar suavemente a tocar la yema del índice y medio regresando a posición abierta cómoda.',
        tip: 'No metas el pulgar dentro del puño doblando fuerte hacia abajo cuando está inflamado: eso irrita más la vaina.'
      },
      {
        title: 'Movilidad Radial-Neutra Suave sobre Mesa',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 30,
        desc: 'Con el borde meñique apoyado en la mesa, levanta ligeramente el pulgar hacia el techo y regresa solo hasta posición horizontal.',
        tip: 'Desliza los tendones sin pellizcarlos.'
      },
      {
        title: 'Apertura Suave de Mano sobre Superficie Plana',
        pose: 'wrist_prayer_stretch',
        dose: '3 series × 12 aperturas',
        timerSec: 30,
        desc: 'Apoya la palma sobre la mesa y separa suavemente el pulgar unos centímetros deslizándolo sin dolor.',
        tip: 'Relaja el aductor del pulgar.'
      },
      {
        title: 'Descarga Postural de Antebrazo y Hombro',
        pose: 'scapular_retraction',
        dose: '2 series × 15 repeticiones',
        timerSec: 30,
        desc: 'Relaja toda la cadena del brazo; sostener el teléfono con ambas manos o apoyando antebrazos acelera un 50% la mejoría.',
        tip: 'Evita escribir con un solo pulgar durante unos días.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I + Vitamina C (regeneración tendinosa y del ligamento colateral del pulgar), Curcumina fitosomada + Boswellia serrata (desinflamación de la vaina sinovial), Omega-3 EPA/DHA y Vitamina B6.',
    strengthen: [
      {
        title: 'Apertura de Pulgar y Dedos contra Liga Elástica',
        pose: 'grip_squeeze',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Rodea los 5 dedos con una liga suave y separa el pulgar sosteniendo 2 segundos.',
        tip: 'Bajada excéntrica en 3 segundos.'
      },
      {
        title: 'Pinza Isométrica en "O" (Protección Ligamentaria)',
        pose: 'grip_squeeze',
        dose: '3 series × 20 s',
        timerSec: 25,
        level: 'Inicial',
        desc: 'Presiona una pelota blanda formando una letra "O" redonda con el pulgar (nunca colapsado plano).',
        tip: 'La forma en "O" protege los ligamentos de la base del pulgar.'
      },
      {
        title: 'Elevación Radial Excéntrica Ligera',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece gradualmente el primer compartimento dorsal con peso ligero.',
        tip: 'Sin bajar más allá del ángulo cómodo.'
      },
      {
        title: 'Sostén de Libro o Disco Ligero en Pinza Ancha',
        pose: 'grip_squeeze',
        dose: '3 series × 20–25 s',
        timerSec: 25,
        level: 'Intermedio',
        desc: 'Desarrolla fuerza funcional para abrir frascos, sostener raquetas y cargar objetos.',
        tip: 'Muñeca recta.'
      },
      {
        title: 'Extensión y Flexión de Muñeca Equilibradas',
        pose: 'forearm_wrist_ext',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Da soporte proximal sólido a todos los tendones que cruzan hacia el pulgar.',
        tip: 'Movimiento fluido.'
      },
      {
        title: 'Agarre Integral con Toalla',
        pose: 'grip_squeeze',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Integra el pulgar con los 4 dedos y antebrazo en prensión completa.',
        tip: 'Cero dolor en la base radial.'
      }
    ]
  },

  /* ==================== DOLORES DE ESPALDA ESPECÍFICOS ==================== */
  {
    id: 'espalda_dorsal_toracica',
    name: 'Columna Dorsal / Torácica y Ligamentos Interespinales (Dolor de Espalda Media)',
    shortLabel: 'Columna Dorsal (Espalda Media)',
    latin: 'Columna thoracica · Ligamenta interspinalia',
    category: 'articulacion',
    typeLabel: 'Columna, Facetas y Ligamentos de Espalda Media',
    region: 'torso',
    commonInjuries: 'Dolor de espalda media al estar sentado o de pie, rigidez dorsal ("espalda encorvada o bloqueada"), molestia al respirar hondo o girar.',
    summary: 'Las 12 vértebras dorsales articuladas con las costillas y unidas por ligamentos supraespinosos e interespinales que dan rotación y sostén al tórax.',
    rehab: [
      {
        title: 'Movilización Dorsal Gato-Camello Segmentaria',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 12 ciclos respiratorios',
        timerSec: 40,
        desc: 'En cuatro puntos, inhala abriendo suavemente el esternón al frente y exhala arqueando la espalda media hacia el techo.',
        tip: 'Desbloquea las facetas torácicas rígidas sin impacto.'
      },
      {
        title: 'Extensión Torácica Suave en Pared / Marco',
        pose: 'chest_stretch_doorway',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Apoya manos o antebrazos altos en la pared y deja que el pecho avance ligeramente alargando la columna dorsal encorvada.',
        tip: 'Mantén el abdomen suave para que estire la espalda media y no la cintura.'
      },
      {
        title: 'Retracción Escapular con Respiración Costal',
        pose: 'scapular_retraction',
        dose: '3 series × 12 repeticiones (pausa 3 s)',
        timerSec: 40,
        desc: 'Abre hombros atrás y abajo quitando tracción constante sobre los ligamentos supraespinosos dorsales.',
        tip: 'Alivio inmediato tras horas frente a computadora o celular.'
      },
      {
        title: 'Deslizamiento Vertical en Pared (Wall Slide)',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Activa extensores dorsales profundos manteniendo la espalda erguida.',
        tip: 'Exhala mientras subes.'
      },
      {
        title: 'Bird-Dog Suave de Alineación Axial',
        pose: 'bird_dog',
        dose: '3 series × 8 por lado',
        timerSec: 40,
        desc: 'Alarga desde la coronilla hasta el talón descomprimiendo toda la columna dorsal y lumbar.',
        tip: 'Mirada al tapete para cuello neutro.'
      }
    ],
    supplements: 'Magnesio bisglicinato (relajación paravertebral dorsal), Colágeno hidrolizado tipo I y II + Vitamina C (discos y ligamentos interespinales), Vitamina D3 + K2, Omega-3 y Curcumina para aliviar dolor de espalda media.',
    strengthen: [
      {
        title: 'Band Pull-Apart Postural',
        pose: 'scapular_retraction',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Construye resistencia contra la joroba postural del día a día.',
        tip: 'Pecho alto y hombros abajo.'
      },
      {
        title: 'Remo Horizontal con Pausa Dorsal',
        pose: 'row_pull',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece erectores torácicos, trapecio medio y romboides.',
        tip: '2 segundos de pausa atrás.'
      },
      {
        title: 'Elevaciones en "Y" y "T" para Extensores Torácicos',
        pose: 'shoulder_wall_slide',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Activa los músculos profundos que mantienen la espalda media derecha sin fatiga.',
        tip: 'Peso ligero y control total.'
      },
      {
        title: 'Bird-Dog con Sostén de 4 Segundos',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece multífidos a lo largo de toda la columna.',
        tip: 'Sin hundir los hombros.'
      },
      {
        title: 'Jalón Vertical al Pecho',
        pose: 'lat_pulldown',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Enseña a extender suavemente la columna torácica bajo tracción controlada.',
        tip: 'Lleva el esternón hacia la barra.'
      },
      {
        title: 'Bisagra / Peso Muerto Rumano Ligero (Resistencia Erectora)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Vuelve a toda tu espalda resistente a cargar bolsas, cajas o pesas en la vida diaria.',
        tip: 'Espalda recta de cuello a cadera.'
      }
    ]
  },

  {
    id: 'cuadrado_lumbar',
    name: 'Músculo Cuadrado Lumbar (Dolor Lateral de Espalda Baja / Cintura)',
    shortLabel: 'Cuadrado Lumbar (Cintura)',
    latin: 'Musculus quadratus lumborum',
    category: 'musculo',
    typeLabel: 'Músculo Profundo Lateral de la Espalda Baja',
    region: 'torso',
    commonInjuries: 'Dolor profundo a un lado de la cintura (derecho o izquierdo) al levantarse de la cama/silla, cargar peso de un solo lado, golf o estar mucho de pie.',
    summary: 'Conecta la última costilla y las vértebras lumbares con la cresta de la pelvis; es la causa #1 de dolor lumbar unilateral ("de un solo lado").',
    rehab: [
      {
        title: 'Descarga de Rodillas al Pecho y Respiración Lumbar',
        pose: 'lumbar_knee_to_chest',
        dose: '3 series × 30 s suaves',
        timerSec: 30,
        desc: 'Acostado boca arriba, lleva suavemente las rodillas hacia ti mientras inhalas profundo hacia tu cintura trasera para soltar el espasmo del cuadrado lumbar.',
        tip: 'El cuadrado lumbar se inserta junto al diafragma; respirar profundo lo destraba.'
      },
      {
        title: 'Plancha Lateral Corta sobre Rodillas (Activación Analgésica)',
        pose: 'side_plank',
        dose: '3 series × 15–20 s por lado',
        timerSec: 20,
        desc: 'Apoyando antebrazo y rodillas dobladas, eleva suavemente la cadera; activar el cuadrado lumbar de forma isométrica corta evita que siga acalambrándose.',
        tip: 'Mejor activar suave que estirar jalando fuerte de lado.'
      },
      {
        title: 'Clamshell de Glúteo Medio (El Aliado que le Quita Carga)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 35,
        desc: 'El 90% de las veces el cuadrado lumbar se contractura porque el glúteo medio está débil; despertar al glúteo libera tu cintura al caminar.',
        tip: 'Haz ambos lados con pausa de 2 segundos.'
      },
      {
        title: 'Gato-Camello Suave en Cuatro Puntos',
        pose: 'thoracic_cat_cow',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Oxigena la cintura sin el peso de la gravedad encima.',
        tip: 'Rango medio indoloro.'
      },
      {
        title: 'Estiramiento Suave de Psoas Vecino',
        pose: 'hip_flexor_lunge_stretch',
        dose: '3 series × 25 s por lado',
        timerSec: 25,
        desc: 'El psoas y el cuadrado lumbar comparten fascia profunda; relajar el psoas quita tensión inmediata en la cintura.',
        tip: 'Aprieta el glúteo trasero suavemente.'
      }
    ],
    supplements: 'Magnesio bisglicinato (300–400 mg, fundamental para liberar el espasmo profundo del cuadrado lumbar), Potasio/electrolitos, Omega-3 EPA/DHA y Curcumina con piperina para disminuir dolor lateral de cintura.',
    strengthen: [
      {
        title: 'Plancha Lateral Progresiva (McGill Side Bridge)',
        pose: 'side_plank',
        dose: '4 series × 25–35 s por lado',
        timerSec: 30,
        level: 'Inicial',
        desc: 'El estándar clínico mundial del Dr. Stuart McGill para blindar el cuadrado lumbar sin comprimir discos.',
        tip: 'Alinea hombro, cadera y rodillas/pies.'
      },
      {
        title: 'Bird-Dog Anti-Rotación',
        pose: 'bird_dog',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Equilibra el lado derecho e izquierdo de la espalda baja.',
        tip: 'Pelvis totalmente horizontal.'
      },
      {
        title: 'Puente de Glúteo Bilateral y Unilateral',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Transfiere el trabajo pesado de la cintura hacia los glúteos.',
        tip: 'Empuja firme con los talones.'
      },
      {
        title: 'Clamshell / Abducción con Minibanda',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Estabiliza la pelvis lateralmente en cada paso que das.',
        tip: 'Evita que tu cintura baile al caminar.'
      },
      {
        title: 'Dead Bug Simétrico',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Integra pared abdominal anterior con el cuadrado lumbar.',
        tip: 'Cintura sellada al tapete.'
      },
      {
        title: 'Caminata de Maleta a Una Mano (Suitcase Carry)',
        pose: 'grip_squeeze',
        dose: '3 series × 35 s por lado',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Camina totalmente derecho cargando una bolsa o mancuerna de un lado; entrena a tu cintura para nunca más lastimarse en la vida cotidiana.',
        tip: 'Cambia de mano y haz exactamente el mismo tiempo.'
      }
    ]
  },

  {
    id: 'discos_lumbares_ciatica',
    name: 'Discos Lumbares (L4-L5 / L5-S1), Ligamento Longitudinal y Ciática',
    shortLabel: 'Discos Lumbares y Ciática',
    latin: 'Disci intervertebrales L4-S1 · Nervus ischiadicus',
    category: 'articulacion',
    typeLabel: 'Discos Intervertebrales, Ligamentos y Raíz Ciática',
    region: 'torso',
    commonInjuries: 'Protusión o hernia discal leve-moderada, dolor central bajo que corre hacia glúteo o pierna (ciática), dolor al agacharse encorvado o toser.',
    summary: 'Amortiguadores fibrocartilaginosos entre las vértebras lumbares bajas protegidos por los ligamentos longitudinales junto a la salida del nervio ciático.',
    rehab: [
      {
        title: 'Cobra / Extensión Suave o Posición Esfinge Acostado (Descompresión Discal)',
        pose: 'plank_forearm',
        dose: '3 series × 30 s respirando relajado',
        timerSec: 30,
        desc: 'Acostado boca abajo apoyado suavemente sobre tus antebrazos (dejando cadera y piernas relajadas), si sientes que el dolor se "centraliza" y disminuye en la pierna, esta postura descomprime la pared posterior del disco.',
        tip: 'Si estar boca abajo alivia, úsalo varias veces al día; si molesta, quédate plano sobre una almohada.'
      },
      {
        title: 'Activación de Faja Abdominal Neutra Boca Arriba',
        pose: 'dead_bug',
        dose: '3 series × 10 activaciones de 5 s',
        timerSec: 40,
        desc: 'Con rodillas flexionadas y columna en su curva natural neutra (sin aplastar ni doblar brusco), activa suavemente el abdomen creando presión protectora alrededor del disco.',
        tip: 'Evita hacer abdominales tradicionales encorvados ("crunches") cuando un disco duele.'
      },
      {
        title: 'Puente Glúteo Neutro (Sin Hiperextender)',
        pose: 'glute_bridge',
        dose: '3 series × 10 repeticiones suaves',
        timerSec: 35,
        desc: 'Sube la pelvis en un solo bloque recto usando los glúteos para devolver soporte a L4-L5 y L5-S1.',
        tip: 'Detente justo al alinear rodillas-cadera-hombros.'
      },
      {
        title: 'Bird-Dog Corto (Deslizamiento de Pierna sin Arquear)',
        pose: 'bird_dog',
        dose: '3 series × 8 por lado',
        timerSec: 40,
        desc: 'En cuatro puntos con columna neutra, extiende solo una pierna a ras del piso activando multífidos protectores del disco.',
        tip: 'Columna inmóvil como una regla.'
      },
      {
        title: 'Movilización Neural Suave (Deslizamiento Ciático sin Tirón)',
        pose: 'quad_set_slr',
        dose: '2 series × 10 deslizamientos suaves',
        timerSec: 35,
        desc: 'Acostado sujetando detrás del muslo, estira suavemente la rodilla con la punta del pie relajada hacia abajo (nunca jalando la punta hacia ti al estirar) y vuelve a doblar.',
        tip: 'Desliza suavemente el nervio ciático para oxigenarlo; NUNCA provoques hormigueo ni tirón eléctrico.'
      }
    ],
    supplements: 'Complejo B Neurotrópico (Vitaminas B1, B6 y B12 esenciales para desinflamar y nutrir la vaina del nervio ciático), Ácido Alfa Lipoico (300–600 mg para dolor neuropático), Colágeno tipo I y II + Vitamina C (anillo fibroso del disco), Magnesio bisglicinato y Omega-3 / Curcumina.',
    strengthen: [
      {
        title: 'Bird-Dog Completo (Pilar #1 Protector de Discos)',
        pose: 'bird_dog',
        dose: '4 series × 8–10 por lado (pausa 5 s)',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Máxima activación de estabilizadores espinales con casi cero presión intradiscal.',
        tip: 'Exhala suave y firme en cada pausa.'
      },
      {
        title: 'Dead Bug con Columna Neutra Fija',
        pose: 'dead_bug',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Crea un corsé muscular natural que quita hasta un 40% de carga a L4-L5 y L5-S1.',
        tip: 'No dejes que la espalda se mueva al bajar el talón.'
      },
      {
        title: 'Plancha Lateral (Cero Flexión Discal)',
        pose: 'side_plank',
        dose: '3 series × 25–30 s por lado',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Fortalece laterales y oblicuos manteniendo los discos totalmente alineados.',
        tip: 'Inicia sobre rodillas si es necesario.'
      },
      {
        title: 'Puente de Glúteo y Clamshell (Motor de Cadera)',
        pose: 'glute_bridge',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Al fortalecer caderas y glúteos, dejas de doblar los discos lumbares al agacharte en la vida diaria.',
        tip: 'Aprende a moverte desde las caderas, no desde la cintura.'
      },
      {
        title: 'Sentadilla con Espalda Vertical (Goblet / Pared)',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Enseña a recoger cosas del suelo doblando rodillas y caderas con la columna erguida y segura.',
        tip: 'Baja solo hasta donde tu pelvis no se meta hacia abajo ("butt wink").'
      },
      {
        title: 'Plancha Frontal Corta de Alta Tensión',
        pose: 'plank_forearm',
        dose: '4 series × 20–30 s',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Series cortas de 20–30 s con glúteos y abdomen firmes son mucho más saludables para los discos que aguantar 3 minutos fatigado.',
        tip: 'Calidad técnica absoluta.'
      }
    ]
  },

  /* ==================== LIGAMENTOS PROFUNDOS DE RODILLA Y TOBILLO ==================== */
  {
    id: 'lig_rotuliano_retinacula',
    name: 'Ligamento Patelofemoral Medial (LPFM) y Retináculos de la Rótula',
    shortLabel: 'Lig. Patelofemoral y Rótula',
    latin: 'Lig. patellofemorale mediale · Retinaculum patellae',
    category: 'ligamento',
    typeLabel: 'Ligamentos Estabilizadores de la Rótula',
    region: 'inferior',
    commonInjuries: 'Dolor alrededor o detrás de la rótula (condromalacia / síndrome patelofemoral), subluxación o sensación de que la rótula se mueve hacia afuera.',
    summary: 'Aletas ligamentarias medial y lateral que centran la rótula dentro de su carril femoral cada vez que doblas o estiras la rodilla.',
    rehab: [
      {
        title: 'Quad Set Enfocando Vasto Medial (Centrado de Rótula)',
        pose: 'quad_set_slr',
        dose: '4 series × 10 contracciones de 6 s',
        timerSec: 40,
        desc: 'El vasto medial interno y el ligamento patelofemoral trabajan juntos evitando que la rótula se desvíe hacia afuera.',
        tip: 'Observa cómo la rótula sube recta y firme.'
      },
      {
        title: 'Clamshell Lateral (Alinea el Carril bajo la Rótula)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 35,
        desc: 'Cuando el fémur gira hacia adentro por debilidad de cadera, la rótula roza; fortalecer el glúteo medio alinea el carril de raíz.',
        tip: 'Fundamental en condromalacia y dolor rotuliano.'
      },
      {
        title: 'Elevación de Pierna Recta con Ligera Rotación Externa',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Fortalece el muslo sin friccionar el cartílago retro-rotuliano.',
        tip: 'Cero dolor detrás de la tapita de la rodilla.'
      },
      {
        title: 'Mini-Sentadilla Isométrica en Ángulo Sin Roce (0–45°)',
        pose: 'squat_goblet',
        dose: '3 series × 35 s',
        timerSec: 35,
        desc: 'Entre 0° y 45° en cadena cerrada la presión patelofemoral es baja y muy segura para ganar fuerza.',
        tip: 'Rodillas alineadas con el segundo dedo.'
      },
      {
        title: 'Puente de Glúteo con Minibanda',
        pose: 'glute_bridge',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        desc: 'Refuerza toda la cadena posterolateral protectora de la rótula.',
        tip: 'Pausa 2 segundos arriba.'
      }
    ],
    supplements: 'Colágeno tipo II no desnaturalizado (UC-II 40 mg para cartílago retro-rotuliano) + Colágeno hidrolizado tipo I + Vitamina C (ligamento patelofemoral), Glucosamina + Condroitina + Ácido Hialurónico y Omega-3 / Curcumina.',
    strengthen: [
      {
        title: 'Sentadilla con Minibanda en Rodillas',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Mantiene activo al glúteo medio y vasto medial centrando la rótula en todo el recorrido.',
        tip: 'Baja hasta el ángulo 100% cómodo (60–80°).'
      },
      {
        title: 'Step-Down Lento Controlando Valgo',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'El ejercicio #1 para poder subir y bajar escaleras sin dolor ni chasquidos en la rótula.',
        tip: 'Empieza con un escalón bajo.'
      },
      {
        title: 'Plancha Lateral de Cadera',
        pose: 'side_plank',
        dose: '3 series × 30 s por lado',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Potencia máxima en estabilizadores laterales del fémur.',
        tip: 'Cuerpo recto.'
      },
      {
        title: 'Wall Sit a 50–60°',
        pose: 'squat_goblet',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Gana masa muscular protectora alrededor de los retináculos sin fricción repetitiva.',
        tip: 'Tibias verticales.'
      },
      {
        title: 'Peso Muerto Rumano',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece la pierna sin comprimir la rótula.',
        tip: 'Cadera hacia atrás.'
      },
      {
        title: 'Equilibrio Unipodal Frente a Espejo',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pierna',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Consolida el eje cadera-rótula-pie para correr o saltar seguro.',
        tip: 'Rótula siempre mirando al frente.'
      }
    ]
  },

  {
    id: 'pata_de_ganso',
    name: 'Tendones de la Pata de Ganso (Cara Interna Inferior de Rodilla)',
    shortLabel: 'Pata de Ganso (Rodilla Interna)',
    latin: 'Pes anserinus (Sartorius, Gracilis, Semitendinosus)',
    category: 'ligamento',
    typeLabel: 'Unión de 3 Tendones Internos de Rodilla',
    region: 'inferior',
    commonInjuries: 'Tendinitis o bursitis anserina (dolor puntual 4 cm abajo y adentro de la rodilla al subir escaleras, correr o dormir de lado chocando las rodillas).',
    summary: 'Inserción conjunta en abanico de los tendones sartorio, grácil y semitendinoso que estabiliza la tibia interna contra el giro y el valgo.',
    rehab: [
      {
        title: 'Compresión Isométrica Suave con Cojín entre Rodillas',
        pose: 'adductor_squeeze',
        dose: '4 series × 25 s al 35%',
        timerSec: 25,
        desc: 'Coloca una almohada suave entre las rodillas (también úsala para dormir de lado) y haz una presión ligera indolora para calmar el tendón grácil.',
        tip: 'Dormir con almohada entre las rodillas quita el 50% del dolor nocturno de pata de ganso.'
      },
      {
        title: 'Puente Isométrico de Isquiotibiales y Glúteos',
        pose: 'glute_bridge',
        dose: '3 series × 30 s arriba',
        timerSec: 30,
        desc: 'Carga suavemente al semitendinoso sin friccionar la bursa interna de la tibia.',
        tip: 'Rodillas alineadas sin juntarse.'
      },
      {
        title: 'Quad Set Isométrico Frontal',
        pose: 'quad_set_slr',
        dose: '3 series × 10 de 6 s',
        timerSec: 35,
        desc: 'Da soporte anterior a la rodilla descargando el trabajo compensatorio de la pata de ganso.',
        tip: 'Sin dolor interno.'
      },
      {
        title: 'Clamshell de Glúteo Medio (Elimina Tracción en Valgo)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 35,
        desc: 'Cuando la rodilla se mete hacia adentro al caminar, estira e irrita la pata de ganso; el glúteo medio corrige esa pisada.',
        tip: 'Pausa 2 segundos arriba.'
      },
      {
        title: 'Deslizamiento Suave Recto de Talón',
        pose: 'knee_heel_slide',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Mueve suavemente evitando estirar con tirones fuertes de isquios o aductores mientras la bursa está sensible.',
        tip: 'Evita estiramientos agresivos; prioriza carga suave.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I + Vitamina C (regeneración de los 3 tendones anserinos), Curcumina fitosomada + Boswellia serrata (excelentes para desinflamar la bursa de la pata de ganso), Omega-3 EPA/DHA y Magnesio.',
    strengthen: [
      {
        title: 'Puente con Minibanda (Alineación Anti-Valgo)',
        pose: 'glute_bridge',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Mantiene fémur y tibia perfectamente alineados quitando fricción interna.',
        tip: 'Empuja suave contra la liga.'
      },
      {
        title: 'Curl Deslizante Controlado de Isquiotibiales',
        pose: 'hamstring_curl_bridge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece el tendón del semitendinoso aumentando su tolerancia a la carga.',
        tip: 'Movimiento lento en 3–4 segundos.'
      },
      {
        title: 'Compresión Progresiva de Aductores',
        pose: 'adductor_squeeze',
        dose: '3 series × 12 compresiones de 4 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece grácil y sartorio de manera controlada.',
        tip: 'Aumenta intensidad solo con cero dolor.'
      },
      {
        title: 'Sentadilla Controlada a Silla/Caja',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece cuádriceps y glúteos asegurando rodillas paralelas.',
        tip: 'Apoya todo el trípode del pie.'
      },
      {
        title: 'Step-Up / Subida Controlada a Escalón',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Devuelve potencia indolora para subir escaleras en la vida cotidiana.',
        tip: 'Que la rodilla nunca caiga hacia adentro.'
      },
      {
        title: 'Peso Muerto Rumano',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Integra toda la cadena posterior.',
        tip: 'Espalda neutra.'
      }
    ]
  },

  {
    id: 'sindesmosis_tobillo',
    name: 'Ligamento Tibioperoneo / Sindesmosis ("Esguince Alto de Tobillo")',
    shortLabel: 'Sindesmosis (Tobillo Alto)',
    latin: 'Syndesmosis tibiofibularis · Lig. tibiofibulare anterius',
    category: 'ligamento',
    typeLabel: 'Ligamentos de Unión Tibia-Peroné Superior al Tobillo',
    region: 'inferior',
    commonInjuries: 'Esguince alto de tobillo (dolor justo ARRIBA del tobillo entre tibia y peroné al girar con el pie plantado o doblar mucho la rodilla al frente).',
    summary: 'Mantiene unidos como una pinza firme a la tibia y al peroné sobre el astrágalo; tarda más que un esguince común si se fuerza la dorsiflexión temprana.',
    rehab: [
      {
        title: 'Movilidad Corta Plantar-Neutra (Sin Forzar Rodilla Adelante al Inicio)',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 movimientos suaves hasta 90°',
        timerSec: 35,
        desc: 'A diferencia del esguince común, en la sindesmosis forzar la rodilla muy adelante separa tibia y peroné; mantén rango hasta 90° las primeras semanas.',
        tip: 'Diferencia clave que evita que un esguince alto dure meses.'
      },
      {
        title: 'Isométrico de Inversión y Flexión Plantar Suave',
        pose: 'ankle_band_4way',
        dose: '4 series × 25 s con banda ligera',
        timerSec: 30,
        desc: 'Activa tibial posterior y flexores que cierran y protegen la mortaja tibioperonea.',
        tip: 'Evita girar el pie bruscamente hacia afuera (rotación externa).'
      },
      {
        title: 'Activación Intrínseca de Dedos y Arco Plantar Sentado',
        pose: 'plantar_roll_towel',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Mantiene fuerte toda la base del pie sin abrir la sindesmosis.',
        tip: 'Arruga toalla con control.'
      },
      {
        title: 'Elevación Bilateral de Talones en Piso Plano (Cierra la Pinza)',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones suaves',
        timerSec: 35,
        desc: 'En flexión plantar (subir talones) el hueso astrágalo es más angosto y NO abre la sindesmosis, permitiendo fortalecer seguro.',
        tip: 'Hazlo en piso plano, sin bajar de un escalón todavía.'
      },
      {
        title: 'Equilibrio Unipodal Estable en Planta Firme',
        pose: 'single_leg_balance',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Cuando apoyar el peso ya no duela, recupera propiocepción recta sin giros.',
        tip: 'Apóyate cerca de una pared.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10–15 g) + Vitamina C (500 mg para cicatrización de la membrana y ligamento tibioperoneo anterior), Bromelina + Curcumina (control de inflamación), Omega-3 y MSM.',
    strengthen: [
      {
        title: 'Banda Elástica 4 Direcciones Controlada',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 por dirección',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece peroneos y tibiales abrazando toda la mortaja del tobillo.',
        tip: 'Movimiento recto sin dolor superior.'
      },
      {
        title: 'Elevación de Talones Bilateral a Unilateral',
        pose: 'calf_raise_step',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Recupera potencia completa de despegue en pantorrilla y sóleo.',
        tip: 'Pausa 2 segundos arriba.'
      },
      {
        title: 'Tibialis Raise Progresivo',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece el compartimento anterior que cruza frente a la sindesmosis.',
        tip: 'Controla el descenso.'
      },
      {
        title: 'Equilibrio Propioceptivo sobre Superficie Inestable',
        pose: 'single_leg_balance',
        dose: '4 series × 30 s por pie',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Blinda los reflejos rápidos ante terrenos irregulares.',
        tip: 'Rodilla alineada con el segundo dedo.'
      },
      {
        title: 'Step-Down Progresivo (Recuperación Gradual de Dorsiflexión)',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Una vez cicatrizado (sin dolor), recupera la flexión completa bajo control muscular.',
        tip: 'Progresa profundidad poco a poco.'
      },
      {
        title: 'Clamshell y Fuerza Glútea Anti-Torsión',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Evita que la pierna colapse en rotación sobre el pie plantado.',
        tip: 'Protección de cadera a tobillo.'
      }
    ]
  },

  {
    id: 'lig_deltoideo_tobillo',
    name: 'Ligamento Deltoideo (Cara Interna del Tobillo)',
    shortLabel: 'Lig. Deltoideo (Tobillo Interno)',
    latin: 'Ligamentum collaterale mediale (deltoideum)',
    category: 'ligamento',
    typeLabel: 'Ligamento Triangular Interno del Tobillo',
    region: 'inferior',
    commonInjuries: 'Esguince medial del tobillo (torcedura con el pie doblándose hacia afuera / eversión), dolor debajo del huesito interno del tobillo o pie plano sobrecargado.',
    summary: 'Potente ligamento en abanico en la cara interna del tobillo que sostiene el arco interno junto al tendón tibial posterior e impide la eversión excesiva.',
    rehab: [
      {
        title: 'Inversión con Banda Elástica (Tibial Posterior — Guardián del Deltoideo)',
        pose: 'ankle_band_4way',
        dose: '4 series × 15 repeticiones lentas',
        timerSec: 40,
        desc: 'A diferencia del esguince externo, en el ligamento deltoideo interno tu mejor protector es la INVERSIÓN (llevar la planta suavemente hacia adentro contra la liga).',
        tip: 'El tendón tibial posterior pasa justo encima del ligamento deltoideo protegiéndolo.'
      },
      {
        title: 'Domo del Arco ("Pie Corto" Sentado a De Pie)',
        pose: 'plantar_roll_towel',
        dose: '3 series × 12 activaciones de 4 s',
        timerSec: 35,
        desc: 'Elevar activamente el arco interno evita que el tobillo caiga hacia adentro estirando al ligamento deltoideo.',
        tip: 'No dejes que tu tobillo se hunda en pronación al caminar.'
      },
      {
        title: 'Elevación de Talones Presionando Pelotita entre Tobillos',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Sostén una pelota blanda justo arriba de los huesitos internos de ambos tobillos mientras subes talones; activa al máximo el soporte medial.',
        tip: 'Ejercicio estrella de fisioterapia para tobillo interno.'
      },
      {
        title: 'Bombeo Libre Dorsal-Plantar sin Eversión Forzada',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 repeticiones',
        timerSec: 30,
        desc: 'Drena inflamación interna moviendo arriba y abajo en carril recto.',
        tip: 'Usa calzado con buen soporte de arco durante la recuperación.'
      },
      {
        title: 'Equilibrio con Trípode Plantar Activo',
        pose: 'single_leg_balance',
        dose: '3 series × 25 s',
        timerSec: 25,
        desc: 'Mantén el arco interno elevado mientras sostienes equilibrio en un pie.',
        tip: 'Que el huesito interno no caiga hacia el suelo.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (remodelación de las fibras superficiales y profundas del ligamento deltoideo), Bromelina + Curcumina (baja hinchazón medial), Omega-3 y Magnesio.',
    strengthen: [
      {
        title: 'Inversión Fuerte con Banda (3 s Regreso Excéntrico)',
        pose: 'ankle_band_4way',
        dose: '4 series × 15 por pie',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece el tibial posterior para sostener permanentemente la cara interna del tobillo.',
        tip: 'Regresa muy despacio sin que la banda te gane.'
      },
      {
        title: 'Elevación Unilateral de Talón con Control de Arco',
        pose: 'calf_raise_step',
        dose: '3 series × 12 por pie',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Sube y baja cuidando que el tobillo permanezca firme y alineado.',
        tip: 'Pausa 2 segundos arriba.'
      },
      {
        title: 'Fortalecimiento Intrínseco de Dedos y Arco',
        pose: 'plantar_roll_towel',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Construye una bóveda plantar sólida que descarga al ligamento deltoideo.',
        tip: 'Dedos largos y fuertes.'
      },
      {
        title: 'Equilibrio Propioceptivo en Cojín / Alcances',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pie',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Entrena estabilidad 360° de tobillo interno y externo.',
        tip: 'Arco activo todo el tiempo.'
      },
      {
        title: 'Clamshell y Abducción de Cadera',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Rotar externamente el fémur desde el glúteo levanta automáticamente el arco interno del tobillo.',
        tip: 'Pruébalo de pie: aprieta glúteos y verás cómo sube tu arco.'
      },
      {
        title: 'Step-Down Alineado Frente a Espejo',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Integra cadera, rodilla y tobillo medial bajo carga excéntrica real.',
        tip: 'Bajada controlada en 3 segundos.'
      }
    ]
  }
];
