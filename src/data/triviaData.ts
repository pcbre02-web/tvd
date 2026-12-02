import { TrialRank, TriviaQuestion } from '../types/tvd';

export const TRIAL_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'riddle-white-oak',
    type: 'Adivinanza',
    difficulty: 'Iniciado',
    relic: 'stake',
    prompt:
      '«Nací de un hechizo de amor y naturaleza; mi madera es la única que puede matar a los eternos. ¿Qué soy?»',
    options: [
      'La Estaca de Roble Blanco',
      'La Daga de Plata de los Cazadores',
      'La Espada del Fénix',
      'El Talisman de Esther'
    ],
    correctIndex: 0,
    explanation:
      'El roble blanco antiguo fue testigo del hechizo original de Esther Mikaelson. Por ley de la Naturaleza, solo la madera de ese árbol eterno —o sus cenizas combinadas con dagas de plata— puede herir o destruir definitivamente a un Vampiro Original.'
  },
  {
    id: 'riddle-lapis',
    type: 'Adivinanza',
    difficulty: 'Iniciado',
    relic: 'ring',
    prompt:
      '«Cargo el azul de la noche para que su portador resista el fuego del mediodía. Solo una bruja puede sellar mi favor, y sin mí la piel arde en cenizas. ¿Qué soy?»',
    options: [
      'El Anillo Gilbert de Resurrección',
      'El Anillo Solar de Lapislázuli',
      'El Relicario de Verbena',
      'La Piedra Lunar de los Lockwood'
    ],
    correctIndex: 1,
    explanation:
      'Emily Bennett encantó los anillos de lapislázuli de Damon y Stefan Salvatore en 1864 para protegerlos de la luz solar, permitiéndoles caminar bajo el día sin arder.'
  },
  {
    id: 'riddle-vervain',
    type: 'Adivinanza',
    difficulty: 'Iniciado',
    relic: 'vervain',
    prompt:
      '«Crecí bajo el mismo roble eterno que dio vida a los monstruos. Para los mortales soy escudo en la garganta; para los inmortales, veneno en las venas. ¿Qué soy?»',
    options: [
      'Acónito azul',
      'Cicuta de las brujas',
      'Verbena',
      'Raíz de mandrágora'
    ],
    correctIndex: 2,
    explanation:
      'La verbena nació en la base del roble blanco original como respuesta de la Naturaleza: quema al contacto a los vampiros y protege la mente humana contra la compulsión mental.'
  },
  {
    id: 'lore-qetsiyah-spell',
    type: 'Grimorio',
    difficulty: 'Vampiro',
    relic: 'grimoire',
    prompt:
      '¿Qué ingrediente fundamental utilizó Qetsiyah hace dos mil años para crear el Elixir de la Inmortalidad Verdadera para ella y Silas, antes de que existieran los vampiros?',
    options: [
      'La sangre de una licántropa alfa y luz de luna llena',
      'Una fórmula de inmortalidad pura vinculada al sol y la naturaleza sin sangre vampírica',
      'Las cenizas de un fénix y el corazón de una bruja Gemini',
      'Un pacto psíquico con Arcadius en el Infierno'
    ],
    correctIndex: 1,
    explanation:
      'Silas y Amara fueron los primeros seres inmortales verdaderos (psíquicos no vampiros). No dependían de la estaca de roble blanco ni ardían al sol, pero su existencia dio origen a las líneas de doppelgängers mortales para restaurar el equilibrio.'
  },
  {
    id: 'lore-sire-bond-hybrid',
    type: 'Lore',
    difficulty: 'Vampiro',
    relic: 'fangs',
    prompt:
      '¿Cuál es la razón psicológica exacta por la que los híbridos de Klaus rompían su vínculo de lealtad ("sire bond") al transformarse repetidamente hasta agotar el dolor?',
    options: [
      'La sangre de doppelgänger se diluía con cada luna llena',
      'Dejaban de sentir gratitud hacia Klaus por liberarlos del dolor de la transformación mensual',
      'Un hechizo secreto de Hayley Marshall cortaba el lazo telepático',
      'La verbena disolvía la conexión cuando sufrían fracturas óseas'
    ],
    correctIndex: 1,
    explanation:
      'El vínculo de creador en los híbridos no nacía de la sangre en sí, sino de la gratitud extrema por dejar de sufrir la tortura de romperse todos los huesos cada luna llena. Al forzarse a transformarse cien veces, el dolor dejaba de ser un trauma y el vínculo desaparecía.'
  },
  {
    id: 'riddle-moonstone',
    type: 'Adivinanza',
    difficulty: 'Vampiro',
    relic: 'crow',
    prompt:
      '«Fui tallada en piedra pálida y oculté una maldición falsa de sol y luna. Todos me buscaban para romper cadenas, cuando en realidad guardaba el sello de un híbrido. ¿Qué soy?»',
    options: [
      'La Piedra del Fénix',
      'La Piedra Lunar',
      'El Péndulo de Kai',
      'La Esfera de los Viajeros'
    ],
    correctIndex: 1,
    explanation:
      'La Piedra Lunar fue el catalizador usado por Esther para sellar el lado licántropo de Klaus Mikaelson. La leyenda del "Sol y la Luna" fue un engaño inventado por Klaus y Elijah para que vampiros y hombres lobo la buscaran por él.'
  },
  {
    id: 'lore-gemini-merge',
    type: 'Grimorio',
    difficulty: 'Original',
    relic: 'grimoire',
    prompt:
      'En el Aquelarre Gemini, ¿qué anomalía permitió que Kai Parker sobreviviera tras absorber a Luke en lugar de fusionarse con su melliza biológica Jo?',
    options: [
      'Kai era un sifón mágico y Luke aceptó el ritual voluntariamente a los 22 años',
      'Kai utilizó la sangre de Bonnie como ancla en el mundo prisión',
      'Jo había renunciado a su magia dentro de un cuchillo de caza',
      'El hechizo se realizó durante un eclipse solar en Portland'
    ],
    correctIndex: 0,
    explanation:
      'Luke Parker se adelantó para proteger a Liv y se fusionó con Kai siendo ambos de la misma línea de sangre. Al ser un sifón, Kai absorbió toda la magia de Luke y prevaleció como líder del aquelarre, adquiriendo brevemente parte de su empatía.'
  },
  {
    id: 'lore-katherine-doble',
    type: 'Lore',
    difficulty: 'Vampiro',
    relic: 'fangs',
    prompt:
      '¿Qué hizo Katerina Petrova en 1492 en Inglaterra para arruinar el ritual de sacrificio de Klaus y convertir su propia sangre en inservible para él?',
    options: [
      'Bebió verbena pura durante siete noches seguidas',
      'Se ahorcó con sangre de Rose-Marie en su organismo para morir y despertar en transición vampírica',
      'Selló su linaje con un hechizo de Emily Bennett',
      'Robó la Piedra Lunar antes de que Elijah la encontrara'
    ],
    correctIndex: 1,
    explanation:
      'Klaus necesitaba la sangre de un doppelgänger humano vivo para romper su maldición híbrida. Al suicidarse con sangre de Rose en su cuerpo y alimentarse de una anciana, Katherine se volvió vampiro y dejó a Klaus buscando durante quinientos años.'
  },
  {
    id: 'lore-expression-triangle',
    type: 'Grimorio',
    difficulty: 'Original',
    relic: 'stake',
    prompt:
      '¿Qué tres masacres formaron el Triángulo de Expresión que el profesor Atticus Shane usó para alimentar a Bonnie y romper el sello de Silas?',
    options: [
      'Doce humanos en el Consejo, doce híbridos de Klaus y doce brujas en el bosque',
      'Cien Viajeros, doce cazadores de los Cinco y doce vampiros de la tumba',
      'Doce miembros del Consejo Fundador, doce lobos en Nueva Orleans y el Aquelarre Gemini',
      'Veinticuatro humanos en la iglesia de Fell y doce sirenas de la Armería'
    ],
    correctIndex: 0,
    explanation:
      'El Triángulo de Expresión exigía tres sacrificios geométricos de doce seres distintos: los doce miembros del Consejo en la granja del pastor Young, los doce híbridos liberados que Klaus masacró, y las doce brujas enlazadas que Damon y Caroline ayudaron a abatir en defensa propia.'
  },
  {
    id: 'riddle-ascendant',
    type: 'Adivinanza',
    difficulty: 'Original',
    relic: 'ring',
    prompt:
      '«Soy bronce y geometría celestial; sin el eclipse ni la sangre de una Bennett no abro puertas, pues mi único propósito es encerrar a los monstruos en un ayer que nunca avanza. ¿Qué soy?»',
    options: [
      'El Dispositivo Gilbert',
      'El Ascendente',
      'El Reloj de 1864',
      'El Diapasón de Cade'
    ],
    correctIndex: 1,
    explanation:
      'El Ascendente fue forjado por el Aquelarre Gemini como llave mecánica para abrir y cerrar Mundos Prisión ligados a eventos astronómicos y a la sangre de brujas Bennett.'
  }
];

export const TRIAL_RANKS: TrialRank[] = [
  {
    title: 'Humano Hipnotizado',
    minScore: 0,
    description:
      'Tus recuerdos de Mystic Falls permanecen velados por la compulsión. Necesitas verbena en tu sangre y horas de lectura en los diarios de Stefan antes de bajar a las catacumbas.'
  },
  {
    title: 'Vampiro Recién Transformado',
    minScore: 350,
    description:
      'Has sobrevivido a la transición con el anillo de lapislázuli intacto. Reconoces los peligros del Consejo y las leyes básicas de la sangre, aunque aún subestimas la magia antigua.'
  },
  {
    title: 'Bruja Bennett',
    minScore: 650,
    description:
      'Dominas los grimorios, las líneas de expresión y el precio oculto de cada hechizo. Mystic Falls confía en tu lucidez cuando la frontera entre mundos comienza a resquebrajarse.'
  },
  {
    title: 'Vampiro Original',
    minScore: 950,
    description:
      'Tu memoria abarca un milenio de alianzas, traiciones y reliquias prohibidas. Ni siquiera la compulsión de un Mikaelson podría doblegar tu conocimiento de la noche.'
  }
];

export function getTrialRank(score: number): TrialRank {
  let matched = TRIAL_RANKS[0];
  for (const rank of TRIAL_RANKS) {
    if (score >= rank.minScore) {
      matched = rank;
    }
  }
  return matched;
}
