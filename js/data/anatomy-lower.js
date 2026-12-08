/**
 * BodyChisp — Base Anatómica Región Inferior
 * Muslo, Rodilla (Ligamentos y Meniscos), Pierna, Tobillo y Pie.
 */

export const ANATOMY_LOWER = [
  {
    id: 'cuadriceps',
    name: 'Cuádriceps Femoral (Recto Femoral y Vasto Medial)',
    shortLabel: 'Cuádriceps Femoral',
    latin: 'Musculus quadriceps femoris',
    category: 'musculo',
    typeLabel: 'Músculo Extensor del Muslo y Rodilla',
    region: 'inferior',
    commonInjuries: 'Contractura o desgarro frontal del muslo al patear/sprintar, debilidad del vasto medial (dolor alrededor de la rótula), contusión ("bocadillo").',
    summary: 'Los cuatro vientres musculares frontales del muslo encargados de extender la rodilla, frenar saltos y guiar la rótula.',
    rehab: [
      {
        title: 'Isométrico de Cuádriceps con Toalla ("Quad Set")',
        pose: 'quad_set_slr',
        dose: '4 series × 10 contracciones de 6 s',
        timerSec: 40,
        desc: 'Sentado con pierna estirada y una toalla enrollada bajo la rodilla, empuja la corva contra la toalla apretando fuerte el muslo.',
        tip: 'Reactiva de inmediato el vasto medial sin estresar la rodilla.'
      },
      {
        title: 'Elevación de Pierna Recta (Straight Leg Raise)',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones lentas',
        timerSec: 40,
        desc: 'Aprieta primero el cuádriceps, sube la pierna recta 35 cm, sostén 2 segundos arriba y baja en 3 segundos.',
        tip: 'Mantén la pierna contraria flexionada apoyando el pie para cuidar lumbares.'
      },
      {
        title: 'Deslizamiento de Talón Controlado (Heel Slide)',
        pose: 'knee_heel_slide',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Desliza suavemente el talón doblando y estirando la rodilla para restaurar elasticidad progresiva al recto femoral.',
        tip: 'Sin provocar tirón agudo si hubo desgarro reciente.'
      },
      {
        title: 'Mini-Sentadilla Isométrica en Pared (45°)',
        pose: 'squat_goblet',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Recarga la espalda en la pared bajando solo a media altura (45°) y sostén repartiendo el peso parejo.',
        tip: 'Tus tibias deben quedar casi verticales.'
      },
      {
        title: 'Estiramiento Suave de Psoas y Recto Femoral',
        pose: 'hip_flexor_lunge_stretch',
        dose: '3 series × 25 s por pierna',
        timerSec: 25,
        desc: 'En posición de caballero sobre cojín, adelanta levemente la pelvis estirando la parte alta del cuádriceps sin doblar de más la rodilla.',
        tip: 'Tensión suave 4/10, nunca dolorosa.'
      }
    ],
    supplements: 'Creatina monohidratada (5 g/día para preservar y recuperar fuerza del cuádriceps), Proteína / Leucina (reparación fibrilar), Magnesio bisglicinato, Omega-3 EPA/DHA y Curcumina o jugo de cereza ácida para reducir dolor muscular.',
    strengthen: [
      {
        title: 'Sentadilla Copa Controlada (Goblet Squat)',
        pose: 'squat_goblet',
        dose: '4 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Baja en 3 segundos manteniendo el pecho erguido y empuja el suelo con toda la planta del pie.',
        tip: 'Rodillas alineadas con la punta de los pies.'
      },
      {
        title: 'Sentadilla Isométrica en Pared a 60–90° (Wall Sit)',
        pose: 'squat_goblet',
        dose: '3 series × 40–45 s',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Resistencia pura en cuádriceps y tendón cuadricipital sin impacto articular.',
        tip: 'Empuja los talones firme contra el piso.'
      },
      {
        title: 'Step-Down Frontal / Lateral desde Escalón',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna (bajada 3 s)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Parado sobre un escalón, baja lentamente hasta rozar el suelo con el talón libre y vuelve a subir.',
        tip: 'Fortalece selectivamente el vasto medial oblicuo (VMO).'
      },
      {
        title: 'Sentadilla Dividida / Búlgara',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Desarrolla fuerza unilateral simétrica eliminando compensaciones entre pierna derecha e izquierda.',
        tip: 'Mantén el torso ligeramente vertical para enfatizar cuádriceps.'
      },
      {
        title: 'Desplante Lateral Controlado',
        pose: 'lateral_lunge',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece el frenado excéntrico del cuádriceps en cambios de dirección.',
        tip: 'Cadera hacia atrás y talón pegado al piso.'
      },
      {
        title: 'Equilibrio Unipodal con Mini-Flexiones',
        pose: 'single_leg_balance',
        dose: '3 series × 12 mini-flexiones por pierna',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'En una sola pierna, flexiona y extiende 30° con control milimétrico sobre la alineación de rodilla.',
        tip: 'Mírate al espejo para verificar que la rodilla no se meta.'
      }
    ]
  },

  {
    id: 'banda_iliotibial',
    name: 'Banda Iliotibial y Tensor de la Fascia Lata (Rodilla del Corredor)',
    shortLabel: 'Banda Iliotibial',
    latin: 'Tractus iliotibialis · Tensor fasciae latae',
    category: 'ligamento',
    typeLabel: 'Fascia Lateral de Muslo y Rodilla',
    region: 'inferior',
    commonInjuries: 'Síndrome de la banda iliotibial ("rodilla del corredor"), ardor o pinchazo en la cara externa de la rodilla al correr, pedalear o bajar escaleras.',
    summary: 'Gruesa banda fibrosa lateral que transmite fuerza desde los glúteos y la pelvis hasta la tibia externa para estabilizar cada zancada.',
    rehab: [
      {
        title: 'Clamshell de Activación de Glúteo Medio',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        desc: 'La banda iliotibial se inflama cuando el glúteo medio está débil; despertarlo con almejas laterales quita la fricción en la rodilla.',
        tip: 'No ruedes un rodillo fuerte directamente sobre el hueso externo inflamado de la rodilla.'
      },
      {
        title: 'Puente de Glúteo con Minibanda',
        pose: 'glute_bridge',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        desc: 'Sube la cadera empujando ligeramente las rodillas contra una liga suave.',
        tip: 'Alinea fémur y tibia evitando que la banda roce el cóndilo lateral.'
      },
      {
        title: 'Equilibrio Unipodal de Nivelación Pélvica',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        desc: 'Sostén equilibrio en una pierna manteniendo la cadera libre un centímetro más alta que la de apoyo ("hip hike" suave).',
        tip: 'Corrige la caída pélvica típica al correr.'
      },
      {
        title: 'Estiramiento Suave de Flexores de Cadera y TFL',
        pose: 'hip_flexor_lunge_stretch',
        dose: '3 series × 25 s por lado',
        timerSec: 25,
        desc: 'Relaja el músculo tensor de la fascia lata (arriba en la cadera), que es quien tensa en exceso a la banda iliotibial.',
        tip: 'Eleva el brazo del mismo lado de la rodilla apoyada para un alivio suave.'
      },
      {
        title: 'Mini-Sentadilla Controlada sin Rango Irritante',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Realiza sentadillas suaves cuidando que las rodillas sigan siempre la línea del segundo dedo del pie.',
        tip: 'Evita el ángulo exacto de 30° repetido rápido si aún hay inflamación aguda.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (elasticidad fascial), Magnesio bisglicinato (relajación del tensor de la fascia lata), Omega-3 EPA/DHA y Curcumina + Boswellia serrata para reducir dolor e inflamación lateral en la rodilla.',
    strengthen: [
      {
        title: 'Plancha Lateral (Máxima Fuerza de Cadera Lateral)',
        pose: 'side_plank',
        dose: '3 series × 30–40 s por lado',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Fortalece glúteo medio y core lateral para que la rodilla corra alineada kilómetro tras kilómetro.',
        tip: 'Mantén cuerpo totalmente recto.'
      },
      {
        title: 'Clamshell + Abducción Pierna Recta Lateral',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Acostado de lado, eleva la pierna superior ligeramente hacia atrás y arriba (extensión + abducción) con talón guiando.',
        tip: 'Llevar el talón levemente atrás activa glúteo puro en lugar de sobrecargar el TFL.'
      },
      {
        title: 'Step-Down Controlado Frente a Espejo',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Entrena la bajada de escaleras/pendientes evitando que la rodilla colapse hacia adentro.',
        tip: 'Cadera hacia atrás y rodilla firme.'
      },
      {
        title: 'Sentadilla con Minibanda ("Monster Squat")',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Integra cuádriceps y abductores manteniendo tensión externa constante.',
        tip: 'Dedos gordos bien plantados en el suelo.'
      },
      {
        title: 'Peso Muerto Rumano (Potencia Glútea de Propulsión)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desarrolla empuje posterior de cadera en carrera.',
        tip: 'Bisagra limpia sin redondear espalda.'
      },
      {
        title: 'Desplante Lateral Controlado',
        pose: 'lateral_lunge',
        dose: '3 series × 10 por lado',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Blinda la estabilidad frontal y lateral de todo el miembro inferior.',
        tip: 'Regresa con empuje firme y fluido.'
      }
    ]
  },

  {
    id: 'isquiotibiales',
    name: 'Isquiotibiales (Bíceps Femoral y Semitendinoso)',
    shortLabel: 'Isquiotibiales',
    latin: 'Musculi ischiocrurales · Biceps femoris',
    category: 'musculo',
    typeLabel: 'Músculos Posteriores del Muslo',
    region: 'inferior',
    commonInjuries: 'Tirón o desgarro posterior del muslo en sprint/fútbol, tendinopatía alta bajo el glúteo (dolor al sentarse), acortamiento posterior.',
    summary: 'Extienden con potencia la cadera, flexionan la rodilla y protegen dinámicamente al ligamento cruzado anterior (LCA) al frenar.',
    rehab: [
      {
        title: 'Puente Isométrico con Talones Lejos (Largo Brazo)',
        pose: 'hamstring_curl_bridge',
        dose: '4 series × 30 s',
        timerSec: 30,
        desc: 'Acostado boca arriba con rodillas ligeramente abiertas (~120°) apoyando solo los talones, eleva 5 cm la pelvis y sostén.',
        tip: 'Carga suave y segura que alinea la cicatriz fibrilar de los isquiotibiales.'
      },
      {
        title: 'Extensor Activo ("El Extensor de Askling" Boca Arriba)',
        pose: 'quad_set_slr',
        dose: '3 series × 12 extensiones lentas',
        timerSec: 40,
        desc: 'Acostado sujetando tu muslo a 90° con ambas manos, estira lentamente la rodilla hacia el techo solo hasta sentir tensión leve (cero dolor).',
        tip: 'Protocolo clínico Askling: acelera la recuperación sin riesgo de re-desgarro.'
      },
      {
        title: 'Deslizamiento Corto de Talón en Puente',
        pose: 'hamstring_curl_bridge',
        dose: '3 series × 8 repeticiones lentas (4 s)',
        timerSec: 40,
        desc: 'Con calcetines o toalla bajo los talones, sube en puente y desliza suavemente los pies unos centímetros hacia adelante controlando la bajada.',
        tip: 'Usa ambos pies al subir y desliza lento.'
      },
      {
        title: 'Bisagra Suave sin Peso ("El Buzo Inicial")',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 35,
        desc: 'Con rodillas semiflexionadas, inclina el tronco recto hacia adelante solo hasta sentir estiramiento activo cómodo y regresa.',
        tip: 'Mantén espalda neutra y abdomen firme.'
      },
      {
        title: 'Equilibrio Propioceptivo Unipodal',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        desc: 'Reconecta reflejos neuromusculares posteriores de muslo y rodilla.',
        tip: 'Ligera microflexión de 10° en la rodilla de apoyo.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (unión miotendinosa del bíceps femoral), Creatina + Leucina/Proteína, Magnesio bisglicinato (evita calambres nocturnos posteriores), Omega-3 EPA/DHA y Curcumina para menor inflamación y dolor.',
    strengthen: [
      {
        title: 'Peso Muerto Rumano (RDL Bilateral)',
        pose: 'rdl_hamstring_hinge',
        dose: '4 series × 10 repeticiones (bajada 3 s)',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece los isquiotibiales en alargamiento, exactamente la posición en que ocurren los tirones de carrera.',
        tip: 'Baja solo hasta donde tu espalda permanezca completamente plana.'
      },
      {
        title: 'Curl Femoral Deslizante Excéntrico (Slider Curl)',
        pose: 'hamstring_curl_bridge',
        dose: '3 series × 8–10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Eleva cadera en puente, desliza talones en 4 segundos hasta casi estirar piernas, apoya cadera, recoge pies y repite.',
        tip: 'Alternativa casera súper efectiva al curl nórdico.'
      },
      {
        title: 'Puente Isométrico Unilateral en Talón',
        pose: 'hamstring_curl_bridge',
        dose: '3 series × 25 s por pierna',
        timerSec: 25,
        level: 'Intermedio',
        desc: 'Sostén todo el peso sobre un solo talón con rodilla a ~110° construyendo tendones de acero.',
        tip: 'Mantén ambas caderas al mismo nivel.'
      },
      {
        title: 'Puente Dinámico de Glúteo e Isquios',
        pose: 'glute_bridge',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Un glúteo fuerte evita que los isquiotibiales tengan que hacer doble trabajo al correr; siempre entrénalos juntos.',
        tip: 'Aprieta glúteos primero antes de despegar la pelvis.'
      },
      {
        title: 'Peso Muerto Rumano a Una Pierna ("El Buzo")',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 8 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Apoyado en una pierna, inclina tronco y pierna libre en balanza controlando estabilidad y longitud posterior.',
        tip: 'Puedes rozar una pared con dos dedos para equilibrio perfecto.'
      },
      {
        title: 'Split Squat / Desplante Estático Profundo',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Integra co-contracción protectora entre cuádriceps e isquiotibiales.',
        tip: 'Empuja fuerte con el talón delantero.'
      }
    ]
  },

  {
    id: 'lca_rodilla',
    name: 'Ligamento Cruzado Anterior (LCA - Rodilla)',
    shortLabel: 'Lig. Cruzado Anterior (LCA)',
    latin: 'Ligamentum cruciatum anterius',
    category: 'ligamento',
    typeLabel: 'Ligamento Intraarticular Central de Rodilla',
    region: 'inferior',
    commonInjuries: 'Esguince o distensión del LCA por giro con pie plantado o aterrizaje de salto (fútbol, básquet, esquí, pádel), rehabilitación post-quirúrgica.',
    summary: 'Principal freno interno que impide que la tibia se deslice hacia adelante o gire excesivamente respecto al fémur.',
    rehab: [
      {
        title: 'Extensión Pasiva y Quad Set (Recuperar 0° Completos)',
        pose: 'quad_set_slr',
        dose: '4 series × 10 contracciones de 6 s',
        timerSec: 40,
        desc: 'Apoya el talón sobre una toalla pequeña dejando libre la rodilla y activa el cuádriceps para lograr extensión completa simétrica.',
        tip: 'Prioridad #1 en toda rehabilitación de LCA: recuperar la extensión completa.'
      },
      {
        title: 'Deslizamiento de Talón (Ganancia Gradual de Flexión)',
        pose: 'knee_heel_slide',
        dose: '3 series × 12 deslizamientos lentos',
        timerSec: 40,
        desc: 'Sentado o acostado, desliza el talón hacia el glúteo ayudándote con una toalla hasta sentir tensión suave, pausa 3 s y estira.',
        tip: 'Avanza milímetro a milímetro cada día sin inflamar la rodilla.'
      },
      {
        title: 'Elevación de Pierna Recta Bloqueada',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Bloquea firme el cuádriceps (sin que la rodilla se doble ni un grado) y eleva la pierna 35 cm con control.',
        tip: 'Protege al LCA evitando fuerzas de cizalla anterior.'
      },
      {
        title: 'Puente Glúteo-Isquiotibial (Protector del LCA)',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Los isquiotibiales jalan la tibia hacia atrás haciendo exactamente el mismo trabajo protector que el LCA.',
        tip: 'Empuja talones hacia ti ligeramente mientras subes.'
      },
      {
        title: 'Equilibrio Propioceptivo Inicial en Una Pierna',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Con rodilla desbloqueada (15° de flexión) frente a un apoyo seguro, mantén la rodilla alineada sobre el segundo dedo del pie.',
        tip: 'Reentrena los mecanorreceptores de estabilidad articular.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y II (10 g) + Vitamina C (síntesis de matriz ligamentaria e injertos), Creatina + Leucina/Proteína (frena la atrofia del cuádriceps tras lesión de rodilla), Omega-3 EPA/DHA (2 g) y Curcumina + Bromelina para reducir inflamación articular y dolor.',
    strengthen: [
      {
        title: 'Mini-Sentadilla / Sentadilla en Cadena Cerrada (0–70°)',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Con pies bien plantados y minibanda opcional en rodillas, baja controlado activando cuádriceps, isquios y glúteos al unísono.',
        tip: 'Los ejercicios de pie plantado (cadena cerrada) protegen al LCA.'
      },
      {
        title: 'Curl Deslizante / Puente de Isquiotibiales (Escudo del LCA)',
        pose: 'hamstring_curl_bridge',
        dose: '4 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece intensamente a los isquiotibiales, los mejores aliados naturales del ligamento cruzado anterior.',
        tip: 'Controla especialmente la fase de frenado.'
      },
      {
        title: 'Clamshell y Fuerza de Glúteo Medio (Anti-Valgo)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'El 80% de lesiones de LCA ocurren cuando la rodilla se mete en valgo; un glúteo medio fuerte evita ese colapso.',
        tip: 'Indispensable en todo protocolo preventivo FIFA 11+ / PEP.'
      },
      {
        title: 'Step-Down Controlado en Escalón',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desciende en 3 segundos manteniendo cadera nivelada y rodilla apuntando directo al frente.',
        tip: 'Verifica frente a un espejo que tu rodilla jamás se incline hacia adentro.'
      },
      {
        title: 'Peso Muerto Rumano (Cadena Posterior)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Desarrolla absorción de impacto desde la cadera para no recargar toda la frenada en la rodilla.',
        tip: 'Rodillas con ligera flexión fija de 15–20°.'
      },
      {
        title: 'Equilibrio Dinámico Propioceptivo en Superficie/Alcances',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pierna',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'En una pierna sobre piso o toalla doblada, alcanza con el pie libre adelante, al costado y atrás (estrella Y-Balance) sin perder eje.',
        tip: 'Criterio clave antes de volver a correr o jugar.'
      }
    ]
  },

  {
    id: 'lcp_popliteo',
    name: 'Ligamento Cruzado Posterior (LCP) y Hueco Poplíteo',
    shortLabel: 'Lig. Cruzado Posterior (LCP)',
    latin: 'Ligamentum cruciatum posterius · M. popliteus',
    category: 'ligamento',
    typeLabel: 'Ligamento y Estabilizador Posterior de Rodilla',
    region: 'inferior',
    commonInjuries: 'Golpe frontal en la tibia con rodilla doblada ("golpe de tablero" o caída sobre rodilla flexionada), molestia detrás de la rodilla (corva).',
    summary: 'Impide que la tibia se desplace hacia atrás respecto al fémur y estabiliza la esquina posterolateral junto al músculo poplíteo.',
    rehab: [
      {
        title: 'Isométrico de Cuádriceps en Extensión (Aliado del LCP)',
        pose: 'quad_set_slr',
        dose: '4 series × 10 contracciones de 6 s',
        timerSec: 40,
        desc: 'El cuádriceps tracciona suavemente la tibia hacia adelante, protegiendo y descargando directamente al ligamento cruzado posterior.',
        tip: 'En lesión reciente de LCP evita flexiones activas bruscas de talón al glúteo.'
      },
      {
        title: 'Elevación de Pierna Recta (SLR)',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Fortalece el muslo manteniendo la tibia adelantada y estable en extensión completa.',
        tip: 'Cero dolor posterior en la corva.'
      },
      {
        title: 'Mini-Sentadilla Corta en Pared (0–50°)',
        pose: 'squat_goblet',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Mantén flexión menor a 60° en fase inicial para fortalecer cuádriceps sin aumentar tensión sobre el LCP.',
        tip: 'Espalda cómoda en pared y peso en medio-pie.'
      },
      {
        title: 'Elevación Suave de Talones de Pie (Gemelos Protectores)',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones en piso plano',
        timerSec: 35,
        desc: 'Los gemelos cruzan detrás de la rodilla dando soporte posterior suave a la cápsula poplítea.',
        tip: 'Rodillas extendidas sin hiperextender hacia atrás.'
      },
      {
        title: 'Equilibrio Unipodal en Extensión Suave (15°)',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Estabiliza la rodilla evitando el bloqueo pasivo en hiperextensión ("rodilla hacia atrás").',
        tip: 'Nunca claves tus rodillas hacia atrás al estar de pie.'
      }
    ],
    supplements: 'Colágeno hidrolizado + Vitamina C (remodelación del LCP, que tiene excelente capacidad biológica de cicatrización), Creatina monohidratada (potenciación del cuádriceps protector), Omega-3 EPA/DHA y Curcumina con Boswellia para menor inflamación poplítea.',
    strengthen: [
      {
        title: 'Sentadilla Controlada hasta 70–90°',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Desarrolla un cuádriceps dominante que protege permanentemente al LCP en la vida diaria y el deporte.',
        tip: 'Torso erguido y bajada controlada.'
      },
      {
        title: 'Step-Up y Step-Down en Escalón',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Excelente activación del cuádriceps y glúteo en ángulos seguros y funcionales.',
        tip: 'Sube empujando con toda la pierna de arriba.'
      },
      {
        title: 'Wall Sit Isométrico a 60°',
        pose: 'squat_goblet',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Construye resistencia tendinosa y muscular anterior.',
        tip: 'Respira fluido durante toda la serie.'
      },
      {
        title: 'Puente de Glúteo Bilateral (Pies Debajo de Rodillas)',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Coloca los pies cerca de los glúteos para enfatizar glúteo mayor sin jalar en exceso la tibia hacia atrás.',
        tip: 'Empuja verticalmente con los talones.'
      },
      {
        title: 'Elevación de Talones Unilateral / Bilateral',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece el escudo gastrocnemio posterior de la rodilla.',
        tip: 'Pausa 2 segundos arriba.'
      },
      {
        title: 'Split Squat Estático Progresivo',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Consolida fuerza unilateral completa antes de regresar al impacto o carrera.',
        tip: 'Tibia delantera vertical.'
      }
    ]
  },

  {
    id: 'lcm_lcl_rodilla',
    name: 'Ligamentos Colaterales de Rodilla (LCM Medial y LCL Lateral)',
    shortLabel: 'Lig. Colaterales (LCM / LCL)',
    latin: 'Ligamenta collateralia tibiale et fibulare',
    category: 'ligamento',
    typeLabel: 'Ligamentos Estabilizadores Laterales de Rodilla',
    region: 'inferior',
    commonInjuries: 'Esguince medial (LCM) o lateral (LCL) por choque lateral, resbalón o torsión en fútbol, artes marciales, pádel o carrera.',
    summary: 'Bandas fibrosas en las caras interna y externa de la rodilla que impiden que la articulación se abra hacia los lados (valgo/varo).',
    rehab: [
      {
        title: 'Deslizamiento Recto de Talón (Movilidad en Carril)',
        pose: 'knee_heel_slide',
        dose: '3 series × 15 repeticiones suaves',
        timerSec: 40,
        desc: 'Dobla y estira la rodilla estrictamente en línea recta (como sobre rieles de tren, sin giros laterales); el movimiento recto ordena las fibras del LCM en cicatrización.',
        tip: 'El LCM cicatriza excelente cuando recibe movilidad recta temprana controlada.'
      },
      {
        title: 'Quad Set Isométrico con Toalla',
        pose: 'quad_set_slr',
        dose: '4 series × 10 de 6 s',
        timerSec: 40,
        desc: 'Activa el vasto medial y cuádriceps para brindar soporte dinámico inmediato a ambos lados de la rodilla.',
        tip: 'Sin dolor agudo en la cara interna o externa.'
      },
      {
        title: 'Elevación de Pierna Recta Frontal',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Sube y baja la pierna completamente recta evitando cargas laterales durante las primeras semanas.',
        tip: 'Punta del pie mirando directo al techo.'
      },
      {
        title: 'Puente Glúteo Simétrico',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Mantiene activa la musculatura posterior y pélvica sin abrir lateralmente la rodilla.',
        tip: 'Pies paralelos a ancho de caderas.'
      },
      {
        title: 'Mini-Sentadilla Recta Frente a Espejo',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones cortas',
        timerSec: 35,
        desc: 'Flexiona 40° asegurando que las rodillas jamás se junten en "X" (protege al LCM) ni se arqueen.',
        tip: 'Alineación impecable cadera-rodilla-segundo dedo.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (500 mg para acelerar y engrosar la cicatrización del ligamento colateral), MSM (1,500 mg), Omega-3 EPA/DHA y Curcumina + Boswellia para reducir dolor e hinchazón lateral.',
    strengthen: [
      {
        title: 'Sentadilla con Control de Alineación',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Fortalece toda la musculatura que abraza la rodilla en plano sagital.',
        tip: 'Si fue LCM, cuida especialmente que la rodilla no caiga hacia adentro.'
      },
      {
        title: 'Clamshell / Fortalecimiento de Glúteo Medio',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Controla el fémur desde la cadera quitando tensión en valgo sobre el ligamento colateral medial.',
        tip: 'En esguince reciente, coloca la liga arriba de la rodilla (en muslo), no en el tobillo.'
      },
      {
        title: 'Compresión Suave a Moderada de Aductores (con Rodillas Dobladas)',
        pose: 'adductor_squeeze',
        dose: '3 series × 10 compresiones de 4 s',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Una vez sin dolor, los músculos de la "pata de ganso" interna actúan como refuerzo activo del LCM.',
        tip: 'Aumenta fuerza gradualmente semana a semana.'
      },
      {
        title: 'Step-Down Unilateral',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Domina la estabilidad lateral en apoyo a una sola pierna.',
        tip: 'Bajada lenta y silenciosa.'
      },
      {
        title: 'Equilibrio Propioceptivo Unipodal',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pierna',
        timerSec: 35,
        level: 'Intermedio',
        desc: 'Despierta reflejos protectores rápidos ante pisadas irregulares.',
        tip: 'Progresa cerrando los ojos 10 segundos con un apoyo cerca.'
      },
      {
        title: 'Desplante Lateral Progresivo (Fase Avanzada)',
        pose: 'lateral_lunge',
        dose: '3 series × 8–10 por lado',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Reintroduce fuerzas laterales controladas preparando a los ligamentos colaterales para cambios de dirección deportivos.',
        tip: 'Solo en etapa avanzada cuando ya no exista ninguna molestia.'
      }
    ]
  },

  {
    id: 'meniscos',
    name: 'Meniscos (Interno y Externo de la Rodilla)',
    shortLabel: 'Meniscos de Rodilla',
    latin: 'Meniscus medialis et lateralis',
    category: 'articulacion',
    typeLabel: 'Fibrocartílago Amortiguador de Rodilla',
    region: 'inferior',
    commonInjuries: 'Meniscopatía degenerativa o traumática, molestia en la línea articular al ponerse en cuclillas profundas o girar sobre la rodilla.',
    summary: 'Dos almohadillas de fibrocartílago en forma de "C" que amortiguan hasta el 70% de la carga, lubrican y dan congruencia a la rodilla.',
    rehab: [
      {
        title: 'Deslizamiento Libre de Talón (Nutrición Sinovial)',
        pose: 'knee_heel_slide',
        dose: '3 series × 15 repeticiones sin peso',
        timerSec: 40,
        desc: 'Sin el peso del cuerpo encima, dobla y estira suavemente hasta antes de cualquier molestia para bombear líquido sinovial nutritivo al menisco.',
        tip: 'El cartílago y menisco se nutren por movimiento suave sin impacto.'
      },
      {
        title: 'Quad Set Isométrico (Amortiguador Muscular)',
        pose: 'quad_set_slr',
        dose: '4 series × 10 contracciones de 6 s',
        timerSec: 40,
        desc: 'La inflamación meniscal "apaga" al cuádriceps; reactivarlo convierte a tu muslo en el principal amortiguador de tu rodilla.',
        tip: 'Aprieta firme viendo subir ligeramente la rótula.'
      },
      {
        title: 'Puente de Glúteo Bilateral',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Fortalece cadera e isquios sin comprimir ni girar los meniscos.',
        tip: 'Ángulo cómodo de rodillas (~90°).'
      },
      {
        title: 'Mini-Sentadilla en Rango Seguro (0–60°)',
        pose: 'squat_goblet',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Evita temporalmente las cuclillas profundas (>90°) que pellizcan los cuernos posteriores del menisco mientras se desinflama.',
        tip: 'Siéntate y levántate de una silla alta como referencia perfecta.'
      },
      {
        title: 'Clamshell Lateral (Alineación sin Torsión)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 35,
        desc: 'Evita rotaciones bruscas del fémur sobre la tibia protegiendo ambos meniscos al caminar.',
        tip: 'Cero carga sobre la rodilla.'
      }
    ],
    supplements: 'Colágeno tipo II no desnaturalizado (UC-II 40 mg) + Colágeno hidrolizado + Vitamina C, Glucosamina sulfato (1,500 mg) + Condroitina sulfato (800–1,200 mg) + Ácido Hialurónico oral, Omega-3 EPA/DHA y Curcumina + Boswellia serrata para confort articular y menos dolor.',
    strengthen: [
      {
        title: 'Sentadilla a Caja o Silla (Box Squat a 80–90°)',
        pose: 'squat_goblet',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Toca suavemente una silla atrás controlando el rango exacto libre de pellizco meniscal y sube con fuerza.',
        tip: 'Mueve todo tu cuerpo sin girar sobre el pie plantado.'
      },
      {
        title: 'Wall Sit Isométrico a 60°',
        pose: 'squat_goblet',
        dose: '3 series × 40 s',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Hipertrofia segura de cuádriceps sin fricción ni giro articular.',
        tip: 'Peso distribuido en talones y metatarso.'
      },
      {
        title: 'Peso Muerto Rumano (Descarga Posterior)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10–12 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Potencia glúteos e isquiotibiales sin exigir flexión profunda a los meniscos.',
        tip: 'Excelente para mantener piernas muy fuertes cuidando el cartílago.'
      },
      {
        title: 'Step-Up / Step-Down Controlado en Escalón Bajo-Medio',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Mejora el control excéntrico para bajar escaleras sin punzadas en la rodilla.',
        tip: 'Comienza con un escalón bajo de 12–15 cm.'
      },
      {
        title: 'Equilibrio Propioceptivo Unipodal',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pierna',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Afina el control neuromuscular para evitar torceduras accidentales.',
        tip: 'Rodilla suave a 15°, nunca bloqueada.'
      },
      {
        title: 'Puente Unilateral o con Banda',
        pose: 'glute_bridge',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Fortalece al máximo la cadera para reducir las fuerzas rotacionales que llegan a la rodilla.',
        tip: 'Pelvis totalmente horizontal.'
      }
    ]
  },

  {
    id: 'tendon_rotuliano',
    name: 'Tendón Rotuliano y Rótula (Rodilla de Saltador)',
    shortLabel: 'Tendón Rotuliano',
    latin: 'Ligamentum patellae · Patella',
    category: 'ligamento',
    typeLabel: 'Tendón Infrarrotuliano de Rodilla',
    region: 'inferior',
    commonInjuries: 'Tendinopatía rotuliana ("rodilla de saltador" en vóley, básquet, running, crossfit), dolor justo debajo de la rótula al saltar o bajar escaleras.',
    summary: 'Conecta el polo inferior de la rótula con la tuberosidad de la tibia transmitiendo toda la fuerza explosiva del cuádriceps.',
    rehab: [
      {
        title: 'Sentadilla Isométrica en Pared / Spanish Squat (Analgesia Tendinosa)',
        pose: 'squat_goblet',
        dose: '5 series × 45 s (descanso 90 s)',
        timerSec: 45,
        desc: 'Recargado en pared con rodillas a ~60° (tibias verticales), sostén firme 45 segundos; protocolo clínico Rio/Malliaras que reduce el dolor rotuliano hasta por varias horas.',
        tip: 'El tendón rotuliano odia el reposo total; ama la carga isométrica lenta y firme.'
      },
      {
        title: 'Elevación de Pierna Recta con Pausa',
        pose: 'quad_set_slr',
        dose: '3 series × 12 repeticiones',
        timerSec: 40,
        desc: 'Mantiene tono en el recto femoral con estrés compresivo mínimo cuando el tendón está muy sensible.',
        tip: 'Aprieta 2 segundos arriba.'
      },
      {
        title: 'Sentadilla Muy Lenta en Tempo 4-2-4',
        pose: 'squat_goblet',
        dose: '3 series × 8 repeticiones súper lentas',
        timerSec: 45,
        desc: 'Baja en 4 segundos, pausa 2 segundos abajo (hasta ~70°) y sube en 4 segundos eliminando cualquier rebote.',
        tip: 'Un dolor leve tolerable (≤3/10) que no empeora al día siguiente es seguro en tendón.'
      },
      {
        title: 'Puente de Glúteo (Reparto de Carga al Aterrizar)',
        pose: 'glute_bridge',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        desc: 'Enseña a tus glúteos a absorber parte del impacto que antes recaía solo en el tendón rotuliano.',
        tip: 'Pausa 2 segundos arriba.'
      },
      {
        title: 'Elevación de Talones (Sóleo Absorbedor de Impacto)',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Un sóleo y pantorrilla fuertes frenan el avance brusco de la tibia al correr o aterrizar, descargando un 25% al tendón rotuliano.',
        tip: 'Haz una serie con rodillas rectas y otra con rodillas semiflexionadas.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10–15 g) + Vitamina C (500 mg tomados 45–60 min ANTES de tu sesión de isométricos para máxima entrada de aminoácidos al tendón rotuliano), Creatina monohidratada, Omega-3 EPA/DHA y Curcumina fitosomada para modular dolor.',
    strengthen: [
      {
        title: 'Wall Sit Pesado o Unilateral Asistido (45 s)',
        pose: 'squat_goblet',
        dose: '4 series × 45 s',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Carga un poco más la pierna a fortalecer (60/40 o 70/30) engrosando y rigidizando sanamente el tendón.',
        tip: 'Calentamiento ideal antes de entrenar cualquier deporte.'
      },
      {
        title: 'Step-Down Excéntrico Lento (Declive / Escalón)',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna (bajada en 4 s)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Baja lentamente en 4 segundos con la pierna sobre el escalón y ayúdate con ambas piernas para volver a subir.',
        tip: 'Estándar de oro para remodelación del tendón rotuliano.'
      },
      {
        title: 'Sentadilla Pesada-Lenta Controlada (HSR)',
        pose: 'squat_goblet',
        dose: '4 series × 8–10 repeticiones (3 s bajada / 3 s subida)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'El protocolo Heavy Slow Resistance (carga progresiva lenta) supera al reposo y a los estiramientos pasivos.',
        tip: 'Cero rebote en la parte baja.'
      },
      {
        title: 'Sentadilla Dividida / Búlgara en Tempo Lento',
        pose: 'split_squat_stepdown',
        dose: '3 series × 8–10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Iguala la fuerza del tendón rotuliano lesionado con el lado sano.',
        tip: 'Deja 48 horas entre sesiones intensas de tendón para síntesis de colágeno.'
      },
      {
        title: 'Peso Muerto Rumano (Sinergia de Cadera)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Aprende a amortiguar saltos usando la bisagra de cadera además de las rodillas.',
        tip: 'Cadera atrás al aterrizar.'
      },
      {
        title: 'Elevación de Talones con Rodilla Flexionada (Sóleo)',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Con rodillas dobladas 25°, sube y baja talones para blindar el freno tibial inferior.',
        tip: 'Fundamental para corredores y saltadores.'
      }
    ]
  },

  {
    id: 'tibial_anterior',
    name: 'Tibial Anterior y Periostio Tibial (Espinilla / Periostitis)',
    shortLabel: 'Tibial Anterior / Espinilla',
    latin: 'Musculus tibialis anterior · Tibia',
    category: 'musculo',
    typeLabel: 'Músculo y Fascia Anterior de la Pierna',
    region: 'inferior',
    commonInjuries: 'Periostitis tibial ("shin splints"), dolor ardoroso en la espinilla o borde interno de la tibia al empezar a correr, saltar cuerda o caminar rápido.',
    summary: 'Levanta la punta del pie al caminar (dorsiflexión), sostiene el arco plantar y amortigua el aterrizaje del talón.',
    rehab: [
      {
        title: 'Dorsiflexión Suave con Banda (Punta Hacia Ti)',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 repeticiones lentas',
        timerSec: 40,
        desc: 'Sentado con banda anclada al frente sobre el empeine, lleva la punta del pie hacia tu espinilla y baja lento en 3 segundos.',
        tip: 'Fortalece el tibial anterior sin impacto contra el pavimento.'
      },
      {
        title: 'Elevación de Puntas Recargado en Pared (Tibialis Raise Suave)',
        pose: 'calf_raise_step',
        dose: '3 series × 12–15 repeticiones',
        timerSec: 40,
        desc: 'Con glúteos y espalda en la pared y talones 25 cm adelante, levanta las puntas de ambos pies del piso sosteniendo 2 s.',
        tip: 'Acerca los talones a la pared si al inicio se siente intenso.'
      },
      {
        title: 'Liberación Plantar y Agarre de Toalla (Soporte del Arco)',
        pose: 'plantar_roll_towel',
        dose: '3 series × 35 s por pie',
        timerSec: 35,
        desc: 'Un arco plantar fatigado tracciona el periostio tibial; activar los músculos intrínsecos del pie descarga la espinilla.',
        tip: 'Arruga una toalla con los dedos del pie sin despegar el talón.'
      },
      {
        title: 'Elevación Suave de Talones (Sóleo Amortiguador)',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones lentas',
        timerSec: 35,
        desc: 'El músculo sóleo absorbe hasta 6 veces tu peso corporal al correr, protegiendo al hueso de la tibia contra vibraciones.',
        tip: 'Sube y baja despacio sobre piso blando o tapete.'
      },
      {
        title: 'Equilibrio Descalzo con "Pie Corto" (Domo del Arco)',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pie',
        timerSec: 30,
        desc: 'De pie descalzo, activa suavemente el arco longitudinal del pie sin encoger los dedos mientras sostienes equilibrio.',
        tip: 'Evita correr en asfalto duro hasta que caminar rápido sea 100% indoloro.'
      }
    ],
    supplements: 'Vitamina D3 (2,000–4,000 UI) + Calcio + Vitamina K2 (densidad y remodelación del hueso tibial para prevenir fracturas por estrés), Colágeno hidrolizado + Vitamina C (periostio), Magnesio y Omega-3 / Curcumina para menor inflamación tibial.',
    strengthen: [
      {
        title: 'Tibialis Raise Completo en Pared',
        pose: 'calf_raise_step',
        dose: '4 series × 15–20 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Aleja los pies 35–45 cm de la pared y levanta con fuerza las puntas al máximo rango bajando en 3 segundos.',
        tip: 'El ejercicio estrella para blindar espinillas y tobillos.'
      },
      {
        title: 'Inversión y Dorsiflexión con Banda Firme',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 por pie',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece tanto tibial anterior como tibial posterior (sostén interno de la espinilla).',
        tip: 'Rodilla quieta; solo trabaja el tobillo.'
      },
      {
        title: 'Elevación de Talones con Rodilla Flexionada (Sóleo)',
        pose: 'calf_raise_step',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Construye el músculo más importante de resistencia para corredores.',
        tip: 'Pausa 2 segundos en la punta.'
      },
      {
        title: 'Caminata sobre Talones Controlada',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Camina pasos cortos manteniendo las puntas de los pies elevadas y el tronco erguido.',
        tip: 'Hazlo con tenis acolchados o sobre tapete.'
      },
      {
        title: 'Puente y Fuerza de Glúteo Medio (Alineación de Pisada)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Controla la pronación excesiva desde la cadera reduciendo la torsión sobre la tibia.',
        tip: 'La pisada sana empieza en la cadera.'
      },
      {
        title: 'Step-Down Excéntrico Unipodal',
        pose: 'split_squat_stepdown',
        dose: '3 series × 10 por pierna',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Integra movilidad de tobillo, fuerza de espinilla, rodilla y cadera en una sola cadena.',
        tip: 'Talón completo apoyado en el escalón.'
      }
    ]
  },

  {
    id: 'gemelos_soleo',
    name: 'Gemelos (Gastrocnemio) y Sóleo (Pantorrilla)',
    shortLabel: 'Gemelos y Sóleo',
    latin: 'Musculi gastrocnemius et soleus',
    category: 'musculo',
    typeLabel: 'Musculatura Posterior de la Pantorrilla',
    region: 'inferior',
    commonInjuries: 'Tirón o desgarro de gemelo ("síndrome de la pedrada" en pádel, tenis o arranque de carrera), calambres nocturnos, sobrecarga de sóleo.',
    summary: 'Impulsan todo el cuerpo al caminar, correr y saltar mediante la flexión plantar del tobillo.',
    rehab: [
      {
        title: 'Isométrico Bilateral de Talones a Media Altura',
        pose: 'calf_raise_step',
        dose: '4 series × 30 s en piso plano',
        timerSec: 30,
        desc: 'Apoyándote ligeramente en una pared o silla, despega ambos talones 3–4 cm del piso y sostén sin dolor.',
        tip: 'En desgarro reciente ("pedrada") NO estires fuerte el gemelo la primera semana; usa carga isométrica suave.'
      },
      {
        title: 'Bombeo Activo de Tobillo con Banda Ligera',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 repeticiones suaves',
        timerSec: 35,
        desc: 'Sentado con pierna extendida, empuja suavemente una banda elástica con el metatarso para drenar hematoma/inflamación y alinear fibras.',
        tip: 'Movimiento rítmico y totalmente libre de punzadas.'
      },
      {
        title: 'Elevación Bilateral Lenta en Piso Plano (No Escalón Aún)',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones (3 s subida / 3 s bajada)',
        timerSec: 40,
        desc: 'Sube con ambos pies y baja despacio hasta tocar el suelo plano (sin bajar más allá de 0° inicialmente).',
        tip: 'Reparte peso 50/50 avanzando gradualmente hacia 60/40.'
      },
      {
        title: 'Isométrico de Sóleo Sentado o Semiflexionado',
        pose: 'squat_goblet',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'En cuarto de sentadilla apoyado en pared, despega los talones 2 cm enfocando específicamente al músculo sóleo profundo.',
        tip: 'Crucial en corredores de media y larga distancia.'
      },
      {
        title: 'Equilibrio Propioceptivo en Planta Completa',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        desc: 'Reactiva los reflejos estabilizadores finos de pantorrilla y pie.',
        tip: 'Presiona el dedo gordo suave contra el piso.'
      }
    ],
    supplements: 'Magnesio bisglicinato + Potasio + Electrolitos (prevención directa de calambres y espasmos en pantorrilla), Creatina + Leucina/Proteína (reparación miofibrilar), Colágeno + Vitamina C y Omega-3 / Curcumina para menor inflamación y dolor.',
    strengthen: [
      {
        title: 'Elevación de Talones Bilateral y Unilateral en Escalón',
        pose: 'calf_raise_step',
        dose: '4 series × 12–15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Sube alto sobre la bola del pie, pausa 2 segundos arriba y desciende en 3 segundos controlados.',
        tip: 'Empuja sobre el primer y segundo dedo, sin dejar caer el tobillo hacia afuera.'
      },
      {
        title: 'Descenso Excéntrico Unilateral (Sube con 2, Baja con 1)',
        pose: 'calf_raise_step',
        dose: '3 series × 10 por pierna (bajada 4 s)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Impúlsate arriba con ambos pies, levanta el sano y baja lentamente en 4 segundos con una sola pantorrilla.',
        tip: 'Vuelve a los gemelos resistentes a los arranques explosivos de pádel o fútbol.'
      },
      {
        title: 'Elevación de Sóleo con Rodilla Flexionada (25–90°)',
        pose: 'calf_raise_step',
        dose: '4 series × 15 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Con rodillas dobladas (de pie en pared o sentado con mancuerna sobre muslo), eleva y baja talones.',
        tip: 'El sóleo representa más del 60% del volumen de la pantorrilla.'
      },
      {
        title: 'Tibialis Raise (Equilibrio Antagonista Frontal)',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Equilibra la parte delantera y trasera de la pierna inferior.',
        tip: 'Mejora la dorsiflexión del tobillo.'
      },
      {
        title: 'Puente e Isquiotibiales (Sinergia Posterior)',
        pose: 'hamstring_curl_bridge',
        dose: '3 series × 10 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Los gemelos cruzan la rodilla entrelazándose con los isquiotibiales; fortalecer ambos previene recaídas.',
        tip: 'Cadena posterior integrada.'
      },
      {
        title: 'Rebotes Elásticos Suaves Bilaterales (Pogo Hops Fase Final)',
        pose: 'single_leg_balance',
        dose: '3 series × 20 s suaves (solo sin dolor)',
        timerSec: 20,
        level: 'Avanzado',
        desc: 'Pequeños despegues elásticos de 2 cm sobre las puntas con ambos pies preparando el retorno deportivo.',
        tip: 'Realizar únicamente en fase final cuando logres 20 elevaciones a una pierna sin molestia.'
      }
    ]
  },

  {
    id: 'tendon_aquiles',
    name: 'Tendón de Aquiles',
    shortLabel: 'Tendón de Aquiles',
    latin: 'Tendo calcaneus (Achillis)',
    category: 'ligamento',
    typeLabel: 'Tendón Mayor del Tobillo Posterior',
    region: 'inferior',
    commonInjuries: 'Tendinopatía aquílea (porción media o insercional en el talón), rigidez y dolor en los primeros pasos de la mañana o después de correr.',
    summary: 'El tendón más grueso y potente del cuerpo humano; almacena y libera energía como un resorte entre la pantorrilla y el hueso calcáneo.',
    rehab: [
      {
        title: 'Isométrico de Talones en Piso Plano (Analgesia Matutina)',
        pose: 'calf_raise_step',
        dose: '5 series × 45 s',
        timerSec: 45,
        desc: 'Eleva ambos talones a media altura sobre suelo plano (sin bajar de nivel) y mantén la contracción firme.',
        tip: 'Si el dolor es justo pegado al hueso del talón (insercional), haz todos tus ejercicios en piso plano sin bajar el talón de un escalón.'
      },
      {
        title: 'Elevación Lenta en Piso Plano (3 s Subida / 4 s Bajada)',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones',
        timerSec: 45,
        desc: 'Sube controlado con ambos pies y desciende en 4 segundos hasta apoyar suavemente los talones en el suelo.',
        tip: 'Evita estirar fuerte el Aquiles contra la pared cuando está irritado: la compresión empeora la inserción.'
      },
      {
        title: 'Activación Isométrica de Sóleo (Rodillas Dobladas 25°)',
        pose: 'squat_goblet',
        dose: '4 series × 35 s',
        timerSec: 35,
        desc: 'Un sóleo débil deja toda la carga de impacto al tendón de Aquiles; sostener talones elevados con rodillas semiflexionadas lo reactiva.',
        tip: 'Apoya manos suavemente en pared para equilibrio.'
      },
      {
        title: 'Movilidad Controlada con Banda sin Estiramiento Extremo',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 empujes lentos',
        timerSec: 40,
        desc: 'Empuja una banda elástica hacia abajo con la punta del pie regresando muy despacio hasta posición neutra (90°).',
        tip: 'Estimula flujo microvascular peritendinoso.'
      },
      {
        title: 'Puente Glúteo (Propulsión desde Cadera)',
        pose: 'glute_bridge',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        desc: 'Fortalecer la extensión de cadera reduce la sobrecarga propulsiva exigida al tendón de Aquiles en cada paso.',
        tip: 'Aprieta firme 2 segundos arriba.'
      }
    ],
    supplements: 'Colágeno hidrolizado péptidos específicos tipo I (10–15 g) + Vitamina C (500 mg tomados 45 min antes de tus ejercicios de pantorrilla), Omega-3 EPA/DHA, Curcumina fitosomada + Boswellia serrata (modulación de dolor tendinoso) y Magnesio.',
    strengthen: [
      {
        title: 'Protocolo Alfredson Excéntrico (Sube con 2, Baja con 1)',
        pose: 'calf_raise_step',
        dose: '3 series × 12–15 repeticiones (bajada 4 s)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Sube con ambos pies y baja lento en 4 segundos con una pierna (en escalón para porción media del tendón; en piso plano si es insercional en el hueso).',
        tip: 'El protocolo más estudiado del mundo para regenerar el tendón de Aquiles.'
      },
      {
        title: 'Elevación Pesada-Lenta de Sóleo (Rodilla Flexionada)',
        pose: 'calf_raise_step',
        dose: '4 series × 12 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Sentado con carga sobre el muslo o en pared con rodillas flexionadas, sube y baja en tempo lento 3-2-3.',
        tip: 'Indispensable para eliminar la rigidez matutina a largo plazo.'
      },
      {
        title: 'Elevación Unilateral Completa con Pausa de 2 s Arriba',
        pose: 'calf_raise_step',
        dose: '3 series × 10–12 por pierna',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Meta funcional: lograr 20–25 repeticiones limpias a una pierna igualando al lado sano.',
        tip: 'Sube recto sobre el dedo gordo y segundo dedo.'
      },
      {
        title: 'Fortalecimiento Intrínseco de Pie y Arco',
        pose: 'plantar_roll_towel',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        level: 'Inicial',
        desc: 'La fascia plantar y el Aquiles son una sola cadena continua a través del calcáneo; un pie fuerte protege al Aquiles.',
        tip: 'Activa los dedos contra el suelo.'
      },
      {
        title: 'Peso Muerto Rumano (Cadena Posterior Completa)',
        pose: 'rdl_hamstring_hinge',
        dose: '3 series × 10 repeticiones',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Reparte el trabajo de carrera entre glúteos, isquiotibiales y pantorrilla.',
        tip: 'Mantén todo el pie enraizado al suelo.'
      },
      {
        title: 'Sostén Isométrico Unilateral Alto con Carga',
        pose: 'calf_raise_step',
        dose: '3 series × 30 s por pierna',
        timerSec: 30,
        level: 'Avanzado',
        desc: 'Sostén una mancuerna en mano manteniéndote arriba sobre una punta durante 30 segundos.',
        tip: 'Construye rigidez elástica de élite en el tendón.'
      }
    ]
  },

  {
    id: 'lig_tobillo',
    name: 'Ligamentos Laterales y Mediales del Tobillo (Esguince)',
    shortLabel: 'Ligamentos del Tobillo',
    latin: 'Lig. talofibulare anterius · Lig. deltoideum',
    category: 'ligamento',
    typeLabel: 'Ligamentos Estabilizadores del Tobillo',
    region: 'inferior',
    commonInjuries: 'Esguince de tobillo grado I–II (torcedura hacia adentro / inversión), sensación de "tobillo flojo" o inestabilidad crónica.',
    summary: 'Los ligamentos peroneoastragalino, calcaneoperoneo y deltoideo abrazan el tobillo evitando torceduras laterales al pisar.',
    rehab: [
      {
        title: 'Abecedario Activo y Bombeo Dorsal-Plantar',
        pose: 'ankle_band_4way',
        dose: '2 series × abecedario A–Z suave',
        timerSec: 45,
        desc: 'Con el pie elevado y libre, dibuja suavemente las letras con el dedo gordo en rango sin dolor para drenar hinchazón.',
        tip: 'Evita forzar la inversión extrema (meter el pie hacia adentro) los primeros días.'
      },
      {
        title: 'Eversión con Banda Elástica (Despertar Peroneos)',
        pose: 'ankle_band_4way',
        dose: '4 series × 15 repeticiones por pie',
        timerSec: 40,
        desc: 'Coloca la banda tirando hacia adentro y lleva el borde externo del pie hacia afuera; los músculos peroneos son el "cinturón de seguridad" contra esguinces.',
        tip: 'Fija tu rodilla con las manos para que solo gire el tobillo.'
      },
      {
        title: 'Dorsiflexión Suave (Rodilla hacia Pared)',
        pose: 'split_squat_stepdown',
        dose: '3 series × 12 acercamientos suaves',
        timerSec: 35,
        desc: 'De frente a la pared con el talón bien pegado al piso, lleva suavemente la rodilla hacia adelante recuperando el ángulo perdido tras el esguince.',
        tip: 'Recuperar la dorsiflexión reduce drásticamente el riesgo de volver a torcerte.'
      },
      {
        title: 'Equilibrio Propioceptivo en Una Pierna (Ojos Abiertos)',
        pose: 'single_leg_balance',
        dose: '4 series × 30 s',
        timerSec: 30,
        desc: 'El esguince altera los sensores de posición del ligamento; pararte en una pierna cerca de un mueble reentrena el reflejo protector al instante.',
        tip: 'Hazlo descalzo sobre piso firme primero.'
      },
      {
        title: 'Elevación Bilateral Controlada de Talones',
        pose: 'calf_raise_step',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Sube y baja recto sobre el dedo gordo y segundo dedo sin dejar que el tobillo se venza hacia el dedo pequeño.',
        tip: 'Controla especialmente la bajada.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (500 mg para regeneración del ligamento peroneoastragalino), Bromelina + Curcumina con piperina (excelentes para bajar edema/hinchazón y dolor del esguince), Omega-3 EPA/DHA y MSM.',
    strengthen: [
      {
        title: 'Fortalecimiento 4 Direcciones con Banda Firme',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 en cada dirección',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Trabaja eversión (afuera), dorsiflexión (arriba), flexión plantar (abajo) e inversión controlada (adentro).',
        tip: 'Énfasis doble en eversión hacia afuera.'
      },
      {
        title: 'Equilibrio Propioceptivo sobre Cojín / Ojos Cerrados',
        pose: 'single_leg_balance',
        dose: '4 series × 30 s por tobillo',
        timerSec: 30,
        level: 'Intermedio',
        desc: 'Párate sobre una toalla doblada o cojín (o cierra los ojos 15 s) reduciendo hasta un 50% las recaídas de esguince.',
        tip: 'Ten siempre una pared a 10 cm por seguridad.'
      },
      {
        title: 'Elevación Unilateral de Talón Alineada',
        pose: 'calf_raise_step',
        dose: '3 series × 12–15 por pie',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Fortalece pantorrilla y peroneos manteniendo el tobillo perfectamente vertical al subir.',
        tip: 'Puedes presionar una pelotita entre ambos maleolos internos en versión bilateral.'
      },
      {
        title: 'Tibialis Raise en Pared',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece la estabilización anterior del tobillo al aterrizar el talón.',
        tip: 'Pausa 1 segundo arriba.'
      },
      {
        title: 'Alcances en Estrella (Y-Balance Unipodal)',
        pose: 'single_leg_balance',
        dose: '3 series × 6 rondas por pie',
        timerSec: 45,
        level: 'Avanzado',
        desc: 'Parado sobre el tobillo a blindar, toca lejos con el otro pie adelante, atrás-derecha y atrás-izquierda sin perder eje.',
        tip: 'Prueba funcional de oro en fisioterapia deportiva.'
      },
      {
        title: 'Clamshell / Fuerza de Glúteo Medio (Control Proximal)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Tras un esguince de tobillo el glúteo medio del mismo lado suele inhibirse; fortalecerlo estabiliza toda la pierna desde arriba.',
        tip: 'Un tobillo estable necesita una cadera fuerte.'
      }
    ]
  },

  {
    id: 'fascia_plantar',
    name: 'Fascia Plantar y Talón Calcáneo',
    shortLabel: 'Fascia Plantar y Talón',
    latin: 'Aponeurosis plantaris · Calcaneus',
    category: 'ligamento',
    typeLabel: 'Fascia y Ligamento Plantar del Pie',
    region: 'inferior',
    commonInjuries: 'Fascitis plantar, dolor punzante en la base del talón o arco en los primeros pasos al bajar de la cama o tras estar mucho tiempo de pie.',
    summary: 'Banda fibrosa gruesa bajo la planta del pie que actúa como arco amortiguador y mecanismo de cabrestante ("windlass") al despegar el paso.',
    rehab: [
      {
        title: 'Automasaje Suave con Pelota o Botella Fría + Estiramiento Antes de Bajar de Cama',
        pose: 'plantar_roll_towel',
        dose: '2 series × 45 s por pie',
        timerSec: 45,
        desc: 'Sentado antes de dar el primer paso matutino, rueda suavemente una pelota en el arco (sin aplastar fuerte el punto doloroso del talón) y jala suavemente el dedo gordo hacia ti 20 s.',
        tip: 'Hacer esto ANTES de apoyar el pie en la mañana evita los microdesgarros del primer paso.'
      },
      {
        title: 'Elevación de Talones con Toalla Bajo los Dedos (Protocolo Rathleff)',
        pose: 'calf_raise_step',
        dose: '3 series × 10 repeticiones (3 s subida / 2 s pausa / 3 s bajada)',
        timerSec: 45,
        desc: 'Coloca una toalla enrollada debajo de los dedos de los pies para mantenerlos ligeramente levantados mientras subes y bajas los talones despacio.',
        tip: 'El protocolo clínico Rathleff tensa positivamente la fascia estimulando su regeneración real.'
      },
      {
        title: 'Arrugar Toalla y "Pie Corto" (Músculos Intrínsecos)',
        pose: 'plantar_roll_towel',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Sentado o de pie, activa los músculos propios de la planta del pie para que carguen el arco en lugar de dejar colgada a la fascia.',
        tip: 'Sostén 3 segundos cada contracción del arco.'
      },
      {
        title: 'Movilidad y Bombeo Suave de Pantorrilla',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 repeticiones',
        timerSec: 35,
        desc: 'Un gemelo y sóleo rígidos jalan el talón aumentando un 40% la tensión sobre la fascia plantar.',
        tip: 'Usa calzado con buen soporte temporalmente y evita caminar descalzo en piso frío duro.'
      },
      {
        title: 'Isométrico en Media Punta con Toalla',
        pose: 'calf_raise_step',
        dose: '4 series × 30 s',
        timerSec: 30,
        desc: 'Con los dedos apoyados sobre la toalla enrollada, sostén los talones a media altura durante 30 segundos para analgesia inmediata.',
        tip: 'Excelente antes de salir a caminar.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I (10 g) + Vitamina C (remodelación de la aponeurosis plantar), Curcumina fitosomada + Boswellia serrata (alivio del dolor plantar matutino), Omega-3 EPA/DHA y Magnesio bisglicinato.',
    strengthen: [
      {
        title: 'Elevación Rathleff Unilateral Progresiva (Toalla bajo Dedos)',
        pose: 'calf_raise_step',
        dose: '4 series × 8–12 por pie (tempo 3-2-3)',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Avanza de dos pies a un solo pie con la toalla bajo los dedos hasta volver a la fascia plantar ultra resistente.',
        tip: 'Hazlo en días alternos (lunes, miércoles, viernes) para óptima síntesis de colágeno.'
      },
      {
        title: 'Domo Plantar Descalzo en Equilibrio Unipodal',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pie',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Sobre tapete cómodo, sostén equilibrio en un pie formando un arco firme y estable con trípode (talón, base dedo gordo, base dedo pequeño).',
        tip: 'Dedos largos y activos, no engarrotados.'
      },
      {
        title: 'Elevación de Sóleo con Rodilla Flexionada',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 45,
        level: 'Inicial',
        desc: 'Da elasticidad y resistencia a toda la cadena Aquiles-Calcáneo-Fascia Plantar.',
        tip: 'Rango controlado y completo.'
      },
      {
        title: 'Yoga de Dedos (Elevar Dedo Gordo / 4 Dedos Alternados)',
        pose: 'plantar_roll_towel',
        dose: '3 series × 12 alternancias',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Levanta solo el dedo gordo dejando los otros 4 en el piso, y luego viceversa.',
        tip: 'Despierta el abductor del hallux, el músculo que sostiene el arco interno.'
      },
      {
        title: 'Fortalecimiento con Banda en Flexión de Dedos e Inversión',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 por pie',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Empuja una liga con los dedos del pie y tibial posterior para reforzar la bóveda plantar.',
        tip: 'Regreso lento en 3 segundos.'
      },
      {
        title: 'Puente y Fuerza Glútea (Control de Rotación Interna)',
        pose: 'clamshell_hip',
        dose: '3 series × 15 por lado',
        timerSec: 40,
        level: 'Avanzado',
        desc: 'Evita que el fémur rote hacia adentro desplomando el arco plantar desde arriba en cada paso.',
        tip: 'Caderas fuertes = pies ligeros.'
      }
    ]
  },

  {
    id: 'pie_empeine',
    name: 'Empeine, Metatarso y Ligamentos del Arco del Pie',
    shortLabel: 'Pie, Empeine y Metatarso',
    latin: 'Articulationes tarsometatarseae · Metatarsus',
    category: 'articulacion',
    typeLabel: 'Articulaciones y Ligamentos del Pie',
    region: 'inferior',
    commonInjuries: 'Metatarsalgia (dolor bajo la bola del pie), sobrecarga de tendones extensores en empeine (tenis muy apretados o carrera), esguince de mediopié leve.',
    summary: '26 huesos, 33 articulaciones y más de 100 ligamentos y músculos intrínsecos que absorben impacto y nos propulsan.',
    rehab: [
      {
        title: 'Movilidad Suave de Dedos y Metatarso sin Carga',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 flexo-extensiones suaves',
        timerSec: 35,
        desc: 'Sentado, abre, extiende y flexiona suavemente los 5 dedos mejorando la circulación y lubricación del antepié y empeine.',
        tip: 'Revisa que las agujetas de tus tenis no presionen directo el tendón inflamado del empeine.'
      },
      {
        title: 'Recogida Suave de Toalla (Activación del Arco Transverso)',
        pose: 'plantar_roll_towel',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Activa los músculos lumbricales e interóseos que elevan y acolchan naturalmente las cabezas de los metatarsianos.',
        tip: 'Movimiento pausado sin acalambrar la planta.'
      },
      {
        title: 'Dorsiflexión Ligera con Banda',
        pose: 'ankle_band_4way',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        desc: 'Fortalece suavemente los extensores del empeine colocando la liga cerca del tobillo/mediopié sin irritar el punto sensible.',
        tip: 'Regresa despacio en 3 segundos.'
      },
      {
        title: 'Liberación Suave del Arco Medio (Lejos de Huesos Dolorosos)',
        pose: 'plantar_roll_towel',
        dose: '2 series × 35 s',
        timerSec: 35,
        desc: 'Masajea únicamente la zona carnosa del arco medio con pelota blanda, sin presionar las cabezas metatarsianas inflamadas.',
        tip: 'Presión agradable 4/10.'
      },
      {
        title: 'Apoyo en Trípode Sentado a De Pie',
        pose: 'single_leg_balance',
        dose: '3 series × 30 s',
        timerSec: 30,
        desc: 'Distribuye tu peso equitativamente entre talón, base del dedo gordo y base del quinto dedo sin recargar la parte frontal.',
        tip: 'Siente toda la huella activa.'
      }
    ],
    supplements: 'Colágeno hidrolizado tipo I y II + Vitamina C (ligamentos tarsometatarsianos y cápsulas), Vitamina D3 + Calcio + K2 (salud ósea metatarsiana), Omega-3 EPA/DHA y Curcumina + Boswellia para reducir inflamación y dolor al pisar.',
    strengthen: [
      {
        title: 'Domo del Pie ("Short Foot") Unipodal',
        pose: 'single_leg_balance',
        dose: '4 series × 30 s por pie',
        timerSec: 30,
        level: 'Inicial',
        desc: 'Acorta 3 mm la huella activando el arco interno y transversal mientras sostienes equilibrio en un pie.',
        tip: 'El "core" de tus pies.'
      },
      {
        title: 'Disociación / Yoga de Dedos del Pie',
        pose: 'plantar_roll_towel',
        dose: '3 series × 12 repeticiones',
        timerSec: 35,
        level: 'Inicial',
        desc: 'Alterna levantar dedo gordo vs los 4 dedos menores ganando control neuromuscular total del antepié.',
        tip: 'Al inicio puedes ayudarte tocando suavemente hasta que tu cerebro reconecte el movimiento.'
      },
      {
        title: 'Banda Elástica 4 Direcciones de Pie y Tobillo',
        pose: 'ankle_band_4way',
        dose: '3 series × 15 por dirección',
        timerSec: 45,
        level: 'Intermedio',
        desc: 'Blinda todos los ligamentos estabilizadores de mediopié y tobillo.',
        tip: 'Control excéntrico en cada regreso.'
      },
      {
        title: 'Elevación de Talones Controlada en Tapete',
        pose: 'calf_raise_step',
        dose: '3 series × 12–15 repeticiones',
        timerSec: 40,
        level: 'Intermedio',
        desc: 'Fortalece el despegue metatarsiano sobre superficie cómoda fortaleciendo el flexor largo del dedo gordo.',
        tip: 'Sube solo hasta el ángulo 100% libre de molestia y progresa.'
      },
      {
        title: 'Tibialis Raise en Pared',
        pose: 'calf_raise_step',
        dose: '3 series × 15 repeticiones',
        timerSec: 40,
        level: 'Inicial',
        desc: 'Fortalece tendones extensores del empeine previniendo tendinitis por calzado o pendientes.',
        tip: 'Baja lento en 3 segundos.'
      },
      {
        title: 'Equilibrio Dinámico Descalzo con Alcances',
        pose: 'single_leg_balance',
        dose: '3 series × 35 s por pie',
        timerSec: 35,
        level: 'Avanzado',
        desc: 'Integra estabilidad intrínseca del pie con tobillo, rodilla y cadera.',
        tip: 'Mantén siempre activo el trípode plantar.'
      }
    ]
  }
];
