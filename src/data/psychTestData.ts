import { CharacterId, CharacterProfile, PsychAxes, PsychQuestion } from '../types/tvd';

export const PSYCH_QUESTIONS: PsychQuestion[] = [
  {
    id: 'q1-humanity-switch',
    dilemmaTitle: 'I. El Interruptor del Duelo',
    context:
      'Acabas de perder a la única persona que te mantenía anclado a tu versión más luminosa. El dolor físico en el pecho amenaza con paralizarte por completo.',
    question: 'Si tuvieras el poder de apagar tus emociones para sobrevivir a esa pérdida, ¿qué harías?',
    options: [
      {
        text: 'Lo apagaría de inmediato: sentir tanto es una debilidad que nadie merece soportar.',
        subtext: 'Evitas la agonía mediante el desapego total, aunque el costo sea perder tu brújula moral.',
        delta: { resilience: -35, empathy: -20, impulsivity: 20 }
      },
      {
        text: 'Soportaría cada segundo de dolor; olvidar lo que amé sería traicionar su memoria.',
        subtext: 'Aceptas el sufrimiento como prueba de tu humanidad, incluso si te consume lentamente.',
        delta: { resilience: 35, empathy: 25, loyalty: 20 }
      },
      {
        text: 'Transformaría el duelo en rabia y buscaría a quien causó esa pérdida para cobrárselo.',
        subtext: 'Canalizas el vacío en control y venganza estratégica.',
        delta: { impulsivity: 15, loyalty: -15, empathy: -25, resilience: -10 }
      },
      {
        text: 'Reorganizaría mi vida con disciplina extrema para que nadie note que me estoy rompiendo.',
        subtext: 'Contención emocional y estructura para sostener a los demás.',
        delta: { impulsivity: -30, resilience: 25, empathy: 10 }
      }
    ]
  },
  {
    id: 'q2-brother-vs-innocent',
    dilemmaTitle: 'II. La Balanza de Sangre',
    context:
      'Tu ser más cercano está condenado a morir antes del amanecer. La única salida exige sacrificar la vida de un desconocido inocente que nunca te hizo daño.',
    question: '¿Hasta dónde llega tu lealtad cuando la ética exige lo contrario?',
    options: [
      {
        text: 'Sacrificaría al desconocido sin dudar ni un segundo. Que el mundo arda antes que perder a los míos.',
        subtext: 'Lealtad absoluta y visceral por encima de cualquier código universal.',
        delta: { loyalty: 35, empathy: -30, impulsivity: 25 }
      },
      {
        text: 'Me ofrecería a ocupar su lugar o buscaría un hechizo alternativo, aunque me destruya intentarlo.',
        subtext: 'Autosacrificio para no manchar tu conciencia ni perder a quien amas.',
        delta: { empathy: 35, loyalty: 25, impulsivity: -10 }
      },
      {
        text: 'Intentaría salvar a mi ser querido buscando un tercero culpable, pero jamás cruzaría esa línea con un inocente.',
        subtext: 'Tu código moral resiste incluso bajo amenaza mortal.',
        delta: { resilience: 30, empathy: 25, impulsivity: -20 }
      },
      {
        text: 'Evaluaría fríamente quién me ofrece mayor supervivencia a largo plazo antes de decidir.',
        subtext: 'Instinto pragmático de autopreservación por encima del sentimentalismo.',
        delta: { empathy: -35, loyalty: -30, impulsivity: -25 }
      }
    ]
  },
  {
    id: 'q3-betrayal-response',
    dilemmaTitle: 'III. Anatomía de una Traición',
    context:
      'Descubres que alguien a quien confiaste tus secretos más oscuros te vendió para proteger sus propios intereses.',
    question: '¿Cómo responde tu psique en los minutos posteriores a descubrir la verdad?',
    options: [
      {
        text: 'Siento una herida tan profunda que respondo con sarcasmo, furia y un golpe inmediato para recuperar el poder.',
        subtext: 'Mecanismo de defensa reactivo: herir antes de volver a ser vulnerable.',
        delta: { impulsivity: 30, resilience: -20, empathy: -15 }
      },
      {
        text: 'Guardo silencio, sonrío como si no supiera nada y diseño su caída con meses de paciencia.',
        subtext: 'Frialdad táctica: la venganza o la ruptura ocurren en tus términos.',
        delta: { impulsivity: -35, loyalty: -25, empathy: -20 }
      },
      {
        text: 'Intento comprender qué miedo o amenaza lo empujó a traicionarme antes de cortar el vínculo.',
        subtext: 'Empatía analítica que busca sentido incluso en el daño recibido.',
        delta: { empathy: 30, resilience: 20, impulsivity: -15 }
      },
      {
        text: 'Corto toda conexión de raíz y reconstruyo mis muros; nunca vuelvo a dar la misma llave dos veces.',
        subtext: 'Límites firmes y protección emocional consciente.',
        delta: { loyalty: -15, resilience: 15, impulsivity: -10 }
      }
    ]
  },
  {
    id: 'q4-moral-monster',
    dilemmaTitle: 'IV. El Espejo de la Sombra',
    context:
      'Cuando cometes un error irreversible que hiere a otras personas, las noches se vuelven largas y silenciosas.',
    question: '¿Qué haces con la culpa que deja tu propia sombra?',
    options: [
      {
        text: 'La abrazo y finjo que soy el villano; si todos esperan lo peor de mí, al menos no los decepciono.',
        subtext: 'Escudo cínico para ocultar el miedo a no ser digno de redención.',
        delta: { resilience: -25, impulsivity: 25, empathy: -10 }
      },
      {
        text: 'La escribo, la analizo y me castigo con abstinencia y disciplina para no repetir jamás el monstruo que fui.',
        subtext: 'Hipervigilancia moral y búsqueda obsesiva de expiación.',
        delta: { resilience: 35, impulsivity: -25, empathy: 20 }
      },
      {
        text: 'La racionalizo: en un mundo cruel, quien sobrevive no tiene tiempo para pedir perdón.',
        subtext: 'Supervivencia implacable y rechazo de la vulnerabilidad.',
        delta: { empathy: -30, loyalty: -25, resilience: -15 }
      },
      {
        text: 'Hablo con franqueza, reparo el daño con hechos concretos y asumo la responsabilidad frente al grupo.',
        subtext: 'Madurez pragmática orientada a la reconstrucción.',
        delta: { empathy: 20, impulsivity: -20, loyalty: 20, resilience: 20 }
      }
    ]
  },
  {
    id: 'q5-chaos-leadership',
    dilemmaTitle: 'V. Bajo Asedio',
    context:
      'El plan ha fallado. El enemigo ya cruzó el umbral de la casa y solo quedan treinta segundos para improvisar una salida.',
    question: '¿Qué papel asumes instintivamente cuando el orden colapsa?',
    options: [
      {
        text: 'Tomo la decisión sucia que nadie más se atreve a ejecutar, aunque luego todos me odien por ello.',
        subtext: 'Pragmatismo brutal orientado al resultado inmediato.',
        delta: { impulsivity: 25, empathy: -20, loyalty: 15 }
      },
      {
        text: 'Asumo el costo mágico o físico del escudo protector para que los demás escapen primero.',
        subtext: 'Sacrificio silencioso y responsabilidad sobre el bienestar colectivo.',
        delta: { empathy: 30, loyalty: 30, resilience: 20 }
      },
      {
        text: 'Organizo las salidas, doy órdenes claras y mantengo la calma operativa para evitar el pánico.',
        subtext: 'Liderazgo estructurado incluso bajo fuego.',
        delta: { impulsivity: -30, loyalty: 20, resilience: 25 }
      },
      {
        text: 'Busco mi propia ruta de escape y uso la distracción del caos a mi favor.',
        subtext: 'Autonomía absoluta: confías solo en tu propio instinto de supervivencia.',
        delta: { loyalty: -35, empathy: -25, impulsivity: -15 }
      }
    ]
  },
  {
    id: 'q6-desire-for-control',
    dilemmaTitle: 'VI. El Miedo Secreto',
    context:
      'En el fondo, cada mecanismo de defensa protege una herida de origen. Nadie observa tus respuestas aquí.',
    question: '¿Cuál es el temor que más condiciona tus decisiones en silencio?',
    options: [
      {
        text: 'Ser rechazado o considerado insuficiente por quienes más admiro, y terminar completamente solo.',
        subtext: 'Detrás de la armadura de orgullo o poder late un miedo profundo al abandono.',
        delta: { loyalty: 15, resilience: -20, impulsivity: 15 }
      },
      {
        text: 'Perder el control sobre mis propios impulsos y lastimar de forma irreparable a quienes amo.',
        subtext: 'La contención constante nace del terror a tu propia intensidad.',
        delta: { resilience: 30, impulsivity: -25, empathy: 20 }
      },
      {
        text: 'Quedar a merced de alguien más fuerte y perder mi libertad de elegir mi destino.',
        subtext: 'Tu independencia es innegociable porque la vulnerabilidad equivale a peligro.',
        delta: { loyalty: -30, empathy: -25, impulsivity: -15 }
      },
      {
        text: 'No estar a la altura cuando los demás dependan de mí y defraudar a quienes confían en mi fuerza.',
        subtext: 'Cargas expectativas ajenas como si fueran tu deber ineludible.',
        delta: { empathy: 25, loyalty: 25, resilience: 15 }
      }
    ]
  },
  {
    id: 'q7-love-philosophy',
    dilemmaTitle: 'VII. La Naturaleza del Vínculo',
    context:
      'Dos personas cercanas representan caminos opuestos para ti: una promete estabilidad y respeto por tu libertad; la otra despierta tus pasiones más peligrosas.',
    question: '¿Qué es para ti un amor real cuando se quita todo romanticismo ingenuo?',
    options: [
      {
        text: 'Alguien que me desafía, acepta mis peores defectos y me hace querer ser mejor sin domesticarme.',
        subtext: 'Intensidad transformadora y devoción feroz.',
        delta: { impulsivity: 25, loyalty: 25, empathy: 10 }
      },
      {
        text: 'Un pacto de lealtad incondicional donde la dignidad, la empatía y la elección libre prevalecen.',
        subtext: 'Respeto profundo por la autonomía y el cuidado mutuo.',
        delta: { empathy: 25, resilience: 25, impulsivity: -20 }
      },
      {
        text: 'Una fuerza arrolladora: si amo, exijo presencia total, incluso si el orgullo me impide pedirlo con suavidad.',
        subtext: 'Pasión posesiva mezclada con vulnerabilidad oculta.',
        delta: { loyalty: 10, empathy: -20, impulsivity: 20, resilience: -15 }
      },
      {
        text: 'Una ilusión hermosa pero frágil; al final del día, la única alianza eterna es contigo mismo.',
        subtext: 'Desencanto protector frente a promesas que el tiempo suele romper.',
        delta: { loyalty: -35, empathy: -25, resilience: -10 }
      }
    ]
  },
  {
    id: 'q8-power-temptation',
    dilemmaTitle: 'VIII. La Tentación de lo Prohibido',
    context:
      'Descubres un grimorio o recurso capaz de multiplicar tu poder diez veces, pero utilizarlo erosiona lentamente tu paz mental o daña tu entorno.',
    question: '¿Cómo te relacionas con el poder cuando está al alcance de tu mano?',
    options: [
      {
        text: 'Lo tomo sin pedir permiso; prefiero tener la fuerza para proteger o imponer mi voluntad antes que ser víctima.',
        subtext: 'El poder es un seguro de vida en un mundo hostil.',
        delta: { impulsivity: 10, empathy: -20, loyalty: -15 }
      },
      {
        text: 'Lo estudio en secreto y solo lo uso en emergencias extremas, asumiendo personalmente sus consecuencias.',
        subtext: 'Disciplina de guardián: el poder es una carga, no un trofeo.',
        delta: { empathy: 25, resilience: 25, impulsivity: -20 }
      },
      {
        text: 'Lo sello o lo destruyo; ningún atajo compensa convertirse en aquello que juraste combatir.',
        subtext: 'Integridad ética por encima de la ventaja táctica.',
        delta: { resilience: 30, empathy: 20, impulsivity: -25 }
      },
      {
        text: 'Lo utilizo para asegurar mi posición estratégica y tener siempre una carta oculta sobre mis rivales.',
        subtext: 'Ventaja calculada y visión anticipada.',
        delta: { impulsivity: -30, loyalty: -20, empathy: -20 }
      }
    ]
  },
  {
    id: 'q9-public-mask',
    dilemmaTitle: 'IX. La Máscara Cotidiana',
    context:
      'Entras en una sala llena de personas que desconocen las batallas internas que libraste esta semana.',
    question: '¿Qué versión de ti proyectas al exterior cuando necesitas blindarte?',
    options: [
      {
        text: 'Encanto mordaz, humor irónico y una sonrisa peligrosa que mantiene a todos adivinando.',
        subtext: 'Carisma provocador como cortina de humo.',
        delta: { impulsivity: 25, resilience: -10, empathy: -10 }
      },
      {
        text: 'Impecabilidad, organización, entusiasmo luminoso y control de cada detalle del ambiente.',
        subtext: 'Perfeccionismo constructivo que transforma el caos en orden.',
        delta: { impulsivity: -25, resilience: 20, empathy: 15 }
      },
      {
        text: 'Serenidad cálida, escucha atenta y presencia discreta que invita a los demás a confiar.',
        subtext: 'Refugio emocional para quienes te rodean.',
        delta: { empathy: 30, loyalty: 20, impulsivity: -15 }
      },
      {
        text: 'Misterio magnético y seguridad absoluta; proyectas dominio para que nadie se atreva a cuestionarte.',
        subtext: 'Autoridad natural y distancia calculada.',
        delta: { impulsivity: -15, loyalty: -20, empathy: -25 }
      }
    ]
  },
  {
    id: 'q10-eternity-choice',
    dilemmaTitle: 'X. El Precio de la Eternidad',
    context:
      'Si pudieras elegir entre una vida mortal breve pero intensa —donde cada instante tiene peso porque termina— o una existencia inmortal llena de poder pero marcada por las despedidas...',
    question: '¿Qué destino eliges al final del camino?',
    options: [
      {
        text: 'La vida mortal: solo lo que puede perderse adquiere verdadero valor y sentido.',
        subtext: 'Aceptas la fragilidad humana como la fuente de la belleza y el amor.',
        delta: { empathy: 25, resilience: 25, loyalty: 15 }
      },
      {
        text: 'La eternidad, pero solo si las personas que amo caminan conmigo en ella.',
        subtext: 'El tiempo no importa si no implica soledad.',
        delta: { loyalty: 30, impulsivity: 15, empathy: 10 }
      },
      {
        text: 'La eternidad absoluta: el tiempo es el único recurso real para construir un legado indestructible.',
        subtext: 'Ambición inmortal frente a la fugacidad humana.',
        delta: { loyalty: -30, empathy: -30, impulsivity: -15 }
      },
      {
        text: 'Acepto la finitud si sirve para asegurar que el mundo que dejo atrás quede a salvo.',
        subtext: 'Vocación de guardián y paz con el cierre de tu historia.',
        delta: { empathy: 30, resilience: 30, loyalty: 20 }
      }
    ]
  }
];

export const CHARACTER_PROFILES: Record<CharacterId, CharacterProfile> = {
  damon: {
    id: 'damon',
    name: 'Damon Salvatore',
    archetype: 'El Protector Cínico y Pasional',
    epithet: 'Cuervo de la Noche · Lealtad sin Frenos',
    quote:
      '«Si voy a ser el malo de la historia, al menos lo seré con propósito para mantener vivos a los que amo.»',
    idealAxes: { impulsivity: 72, empathy: -28, loyalty: 75, resilience: -45 },
    summary:
      'Detrás de tu armadura de sarcasmo, humor afilado e impulsividad feroz, late una devoción inquebrantable hacia tu círculo íntimo. No buscas aprobación moral: buscas resultados.',
    deepAnalysis: [
      'Tu mecanismo de defensa primario es la provocación y la autosuficiencia aparente. Cuando el entorno te decepciona o sientes amenaza de abandono, prefieres adoptar el papel del cínico antes que mostrar el grado exacto en que te importa.',
      'Bajo presión extrema, eres quien toma las decisiones imposibles que los demás evitan por escrúpulos. Tu ética no es universal ni abstracta; es profundamente relacional. Para los desconocidos puedes ser implacable, pero por quienes han ganado tu lealtad desafiarías cualquier ley.',
      'Tu mayor desafío psicológico consiste en aprender que el valor propio no depende de cargar con la culpa ajena ni de sabotear tus vínculos cuando sientes que no mereces la paz.'
    ],
    strengths: [
      'Capacidad decisiva en crisis donde otros quedan paralizados por la duda moral.',
      'Fidelidad absoluta e incorruptible hacia quienes forman parte de tu núcleo elegido.',
      'Lucidez para detectar la hipocresía ajena detrás de las apariencias.'
    ],
    shadows: [
      'Tendencia al autosabotaje emocional cuando las cosas marchan demasiado bien.',
      'Respuestas impulsivas que hieren primero para evitar sentir vulnerabilidad.',
      'Dificultad para perdonarte errores antiguos sin convertirlos en cinismo.'
    ],
    reflectionPrompt:
      '¿Qué armadura irónica estás usando hoy para ocultar una lealtad que te da miedo admitir?'
  },
  stefan: {
    id: 'stefan',
    name: 'Stefan Salvatore',
    archetype: 'El Guardián de la Conciencia',
    epithet: 'Diario de 1864 · Contención y Redención',
    quote:
      '«Todos llevamos un monstruo dentro; la verdadera batalla consiste en elegir cada mañana no alimentarlo.»',
    idealAxes: { impulsivity: -45, empathy: 70, loyalty: 68, resilience: 78 },
    summary:
      'Eres una persona guiada por una conciencia profunda, disciplina interna y respeto por la libertad ajena. Conoces la intensidad de tu propia sombra y por eso eliges la contención.',
    deepAnalysis: [
      'Tu arquitectura psicológica está marcada por una dualidad intensa: sientes con enorme profundidad, pero has aprendido a canalizar tus impulsos mediante estructura, memoria escrita y principios éticos firmes.',
      'Cuando alguien que amas toma una decisión difícil, tiendes a respetar su autonomía aunque te duela en silencio. Sin embargo, esa misma exigencia ética suele volverse hacia adentro en forma de culpa prolongada por errores del pasado.',
      'Tu camino de equilibrio exige recordar que la redención no es un castigo eterno: mereces vivir en el presente con compasión hacia tu propia historia.'
    ],
    strengths: [
      'Integridad ética sólida incluso cuando el camino fácil resulta tentador.',
      'Capacidad de escucha, empatía madura y respeto genuino por el libre albedrío.',
      'Resistencia silenciosa para sostener promesas a lo largo del tiempo.'
    ],
    shadows: [
      'Autoexigencia excesiva que convierte cada fallo humano en una deuda perpetua.',
      'Riesgo de reprimir emociones legítimas hasta alcanzar un punto de ruptura brusco.',
      'Tendencia a asumir responsabilidades ajenas como penitencia personal.'
    ],
    reflectionPrompt:
      '¿Qué culpa antigua sigues sosteniendo en silencio aunque ya hayas demostrado sobradamente quién eres hoy?'
  },
  elena: {
    id: 'elena',
    name: 'Elena Gilbert',
    archetype: 'El Corazón Resiliente',
    epithet: 'Collar de Verbena · Empatía en la Tormenta',
    quote:
      '«Sobrevivir no significa dejar de sentir; significa encontrar una razón para seguir amando a pesar de la pérdida.»',
    idealAxes: { impulsivity: 12, empathy: 85, loyalty: 72, resilience: 45 },
    summary:
      'Posees una inteligencia emocional extraordinaria y una capacidad casi magnética para ver la humanidad oculta en las personas rotas. Tu fortaleza nace de negarte a volverte indiferente.',
    deepAnalysis: [
      'Has atravesado duelos y rupturas que habrían endurecido a cualquiera, pero tu instinto central sigue siendo la conexión. Percibes con rapidez las heridas que otros ocultan y sabes ofrecer un espacio donde pueden bajar la guardia.',
      'En momentos límite, tu empatía puede llevarte a priorizar el rescate ajeno por encima de tu propio límite físico o emocional. Tu reto consiste en distinguir entre acompañar a alguien y cargar su destino.',
      'Cuando integras tu dulzura con límites claros, te conviertes en el ancla emocional más poderosa de cualquier grupo.'
    ],
    strengths: [
      'Compasión lúcida capaz de humanizar incluso las situaciones más hostiles.',
      'Resiliencia afectiva para reconstruir sentido tras pérdidas profundas.',
      'Valentía serena para defender tus convicciones cuando todo parece en contra.'
    ],
    shadows: [
      'Sobreimplicación emocional que te lleva a absorber el dolor de tu entorno.',
      'Dificultad para aceptar que no siempre puedes salvar a todos.',
      'Vacilación ocasional cuando dos afectos reales entran en conflicto.'
    ],
    reflectionPrompt:
      '¿En qué vínculo actual estás dando tanto que olvidaste preguntar qué necesitas tú para descansar?'
  },
  klaus: {
    id: 'klaus',
    name: 'Klaus Mikaelson',
    archetype: 'El Soberano Herido',
    epithet: 'Lobo Coronado · Poder, Arte y Desconfianza',
    quote:
      '«El que controla el miedo en la habitación nunca vuelve a ser el niño indefenso que una vez fue.»',
    idealAxes: { impulsivity: 28, empathy: -68, loyalty: -30, resilience: -40 },
    summary:
      'Combinas una mente estratégica brillante, sensibilidad artística oculta y una necesidad feroz de control. Temes la traición porque sabes exactamente lo que duele confiar.',
    deepAnalysis: [
      'Tu fuerza nace de una promesa inconsciente: jamás volver a estar en desventaja ni a merced de la voluntad ajena. Por eso proyectas autoridad, te anticipas varios movimientos a los demás y construyes defensas imponentes.',
      'Sin embargo, debajo de la coraza de soberanía habita una sensibilidad compleja —el artista detrás del conquistador— que anhela lealtad genuina sin saber cómo pedirla sin exigir sumisión.',
      'Tu evolución más profunda ocurre cuando comprendes que la vulnerabilidad elegida frente a alguien digno no es derrota, sino la única forma real de acabar con la soledad.'
    ],
    strengths: [
      'Visión estratégica superior, ambición incansable y magnetismo dominante.',
      'Sensibilidad estética y profunda intensidad creativa cuando bajas las defensas.',
      'Capacidad incomparable para resistir la adversidad sin rendirte jamás.'
    ],
    shadows: [
      'Paranoia defensiva que interpreta la independencia ajena como traición.',
      'Reacciones desproporcionadas para reafirmar control cuando te sientes herido.',
      'Soledad autoimpuesta por exigir pruebas imposibles de lealtad.'
    ],
    reflectionPrompt:
      '¿Qué fortaleza estás defendiendo con tanta dureza que termina impidiendo que entre quien realmente te quiere?'
  },
  bonnie: {
    id: 'bonnie',
    name: 'Bonnie Bennett',
    archetype: 'El Ancla Ancestral',
    epithet: 'Grimorio Bennett · Sacrificio y Poder Puro',
    quote:
      '«No necesito que el mundo entienda el precio de la magia para sostener a quienes amo cuando todo cae.»',
    idealAxes: { impulsivity: -22, empathy: 78, loyalty: 88, resilience: 72 },
    summary:
      'Eres la columna vertebral invisible de tu entorno. Posees una fuerza interior monumental, intuición profunda y un sentido del deber que suele hacer milagros en silencio.',
    deepAnalysis: [
      'Mientras otros buscan protagonismo, tú resuelves lo imposible detrás de escena. Tu combinación de empatía y rigor mental te convierte en el recurso indispensable cuando las crisis superan lo ordinario.',
      'El peligro de tu arquetipo es la asimetría: te acostumbras tanto a ser la salvadora confiable que los demás dan por sentada tu resistencia, y tú misma pospones tus deseos o duelos para mantener el equilibrio común.',
      'Tu plenitud comienza en el instante en que reclamas tu propia vida como prioridad sagrada, usando tu fuerza también para tu propio gozo y libertad.'
    ],
    strengths: [
      'Voluntad inquebrantable capaz de transformar el miedo en poder resolutivo.',
      'Lealtad profunda respaldada por hechos concretos, nunca por palabras vacías.',
      'Sabiduría intuitiva para leer intenciones y equilibrios ocultos.'
    ],
    shadows: [
      'Tendencia crónica al autosacrificio sin exigir reciprocidad.',
      'Agotamiento silencioso por cargar crisis que no te correspondían.',
      'Dificultad para pedir ayuda cuando eres tú quien está al límite.'
    ],
    reflectionPrompt:
      '¿A quién estás sosteniendo hoy a costa de postergar tu propia paz?'
  },
  katherine: {
    id: 'katherine',
    name: 'Katherine Pierce',
    archetype: 'La Superviviente Inmortal',
    epithet: 'Camafeo de 1492 · Astucia y Autonomía',
    quote:
      '«Es mejor ser quien mueve las piezas en la sombra que esperar la piedad de un mundo que nunca fue justo.»',
    idealAxes: { impulsivity: -58, empathy: -78, loyalty: -82, resilience: -25 },
    summary:
      'Brillante, calculadora y siempre tres pasos por delante. Aprendiste temprano que nadie vendrá a rescatarte, así que perfeccionaste el arte de sobrevivir bajo cualquier circunstancia.',
    deepAnalysis: [
      'Tu intelecto lee las debilidades, deseos y puntos ciegos de las personas en cuestión de segundos. No te mueves por ingenuidad ni por gestos vacíos: cada alianza tiene un propósito y siempre conservas una salida de emergencia.',
      'Detrás de tu pragmatismo implacable existe una historia donde confiar significó perderlo todo. Por eso protegiste tu corazón detrás de capas de ironía, estrategia y autosuficiencia radical.',
      'Tu mayor oportunidad de transformación está en descubrir que sobrevivir no es lo mismo que vivir: bajar un milímetro la guardia con alguien real no destruye tu poder.'
    ],
    strengths: [
      'Lucidez táctica extraordinaria y adaptación inmediata ante cualquier escenario.',
      'Independencia mental absoluta: no cedes ante la manipulación ajena.',
      'Determinación feroz para levantarte sin importar cuán adverso sea el panorama.'
    ],
    shadows: [
      'Desconfianza estructural que te impide disfrutar vínculos sin segundas intenciones.',
      'Uso del encanto o la distancia como herramienta de control preventivo.',
      'Aislamiento emocional disfrazado de victoria personal.'
    ],
    reflectionPrompt:
      '¿Qué parte auténtica de ti mantienes bajo llave para que nadie pueda usarla en tu contra?'
  },
  caroline: {
    id: 'caroline',
    name: 'Caroline Forbes',
    archetype: 'La Estratega Luminosa',
    epithet: 'Corona y Estaca · Orden, Brillo y Fortaleza',
    quote:
      '«La oscuridad no me define; yo decido cómo ordenar el caos y en quién elijo convertirme.»',
    idealAxes: { impulsivity: -62, empathy: 48, loyalty: 62, resilience: 68 },
    summary:
      'Eres la prueba viviente de que la disciplina, la inteligencia práctica y la determinación pueden convertir cualquier crisis en una versión más fuerte de ti misma.',
    deepAnalysis: [
      'Posees una mente estructurada que odia la improvisación descuidada. Donde otros ven drama paralizante, tú ves problemas concretos que requieren agenda, límites claros y acción decidida.',
      'A diferencia de la frialdad cínica, tu orden está al servicio de tus afectos: proteges con fiereza a los tuyos, dices verdades incómodas con franqueza y no permites que la oscuridad sirva de excusa para la crueldad gratuita.',
      'Tu reto consiste en soltar la necesidad de que todo sea perfecto para ser valioso, permitiéndote habitar la incertidumbre sin sentir que pierdes el timón.'
    ],
    strengths: [
      'Autocontrol notable, capacidad organizativa y claridad en momentos de pánico.',
      'Honestidad directa combinada con lealtad protectora.',
      'Crecimiento continuo: conviertes tus vulnerabilidades pasadas en competencia real.'
    ],
    shadows: [
      'Perfeccionismo rígido que genera ansiedad cuando el entorno escapa a tu control.',
      'Intolerancia hacia la ambigüedad moral o la lentitud ajena.',
      'Miedo oculto a no ser elegida si dejas de demostrar eficiencia constante.'
    ],
    reflectionPrompt:
      '¿Qué sucedería si te permitieras no tener todas las respuestas bajo control por un solo día?'
  }
};

export function evaluatePsychologicalProfile(answers: Record<string, number>): {
  character: CharacterProfile;
  axes: PsychAxes;
  runnerUp: CharacterProfile;
} {
  const axes: PsychAxes = {
    impulsivity: 0,
    empathy: 0,
    loyalty: 0,
    resilience: 0
  };

  for (const question of PSYCH_QUESTIONS) {
    const selectedIdx = answers[question.id];
    if (selectedIdx === undefined) continue;
    const option = question.options[selectedIdx];
    if (!option) continue;
    axes.impulsivity += option.delta.impulsivity ?? 0;
    axes.empathy += option.delta.empathy ?? 0;
    axes.loyalty += option.delta.loyalty ?? 0;
    axes.resilience += option.delta.resilience ?? 0;
  }

  // Clamp axes to [-100, 100]
  const clamp = (v: number) => Math.max(-100, Math.min(100, Math.round(v)));
  const finalAxes: PsychAxes = {
    impulsivity: clamp(axes.impulsivity),
    empathy: clamp(axes.empathy),
    loyalty: clamp(axes.loyalty),
    resilience: clamp(axes.resilience)
  };

  const candidates = Object.values(CHARACTER_PROFILES).map((profile) => {
    const dImp = finalAxes.impulsivity - profile.idealAxes.impulsivity;
    const dEmp = finalAxes.empathy - profile.idealAxes.empathy;
    const dLoy = finalAxes.loyalty - profile.idealAxes.loyalty;
    const dRes = finalAxes.resilience - profile.idealAxes.resilience;
    const distance = Math.sqrt(dImp * dImp + dEmp * dEmp + dLoy * dLoy + dRes * dRes);
    return { profile, distance };
  });

  candidates.sort((a, b) => a.distance - b.distance);

  return {
    character: candidates[0].profile,
    axes: finalAxes,
    runnerUp: candidates[1].profile
  };
}
