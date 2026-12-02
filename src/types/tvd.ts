export type RelicIconType =
  | 'crow'
  | 'ring'
  | 'vervain'
  | 'stake'
  | 'fangs'
  | 'grimoire';

export interface ArchiveFolio {
  id: string;
  folioNumber: string;
  category: string;
  seasonRef: string;
  title: string;
  subtitle: string;
  teaser: string;
  relic: RelicIconType;
  diaryQuote: string;
  diaryDate: string;
  paragraphs: string[];
  unresolvedThreads: {
    label: string;
    detail: string;
  }[];
}

export interface TriviaQuestion {
  id: string;
  type: 'Adivinanza' | 'Grimorio' | 'Lore';
  difficulty: 'Iniciado' | 'Vampiro' | 'Original';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relic: RelicIconType;
}

export interface TrialRank {
  title: string;
  minScore: number;
  description: string;
}

export interface PsychAxes {
  impulsivity: number; // -100 (Estrategia fría) to +100 (Impulsividad pasional)
  empathy: number;     // -100 (Autopreservación) to +100 (Empatía sacrificial)
  loyalty: number;     // -100 (Autonomía / Ambición) to +100 (Lealtad devota)
  resilience: number;  // -100 (Ruptura / Apagar humanidad) to +100 (Contención / Carga moral)
}

export interface PsychOption {
  text: string;
  subtext: string;
  delta: Partial<PsychAxes>;
}

export interface PsychQuestion {
  id: string;
  dilemmaTitle: string;
  question: string;
  context: string;
  options: PsychOption[];
}

export type CharacterId =
  | 'damon'
  | 'stefan'
  | 'elena'
  | 'klaus'
  | 'bonnie'
  | 'katherine'
  | 'caroline';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  archetype: string;
  epithet: string;
  quote: string;
  idealAxes: PsychAxes;
  summary: string;
  deepAnalysis: string[];
  strengths: string[];
  shadows: string[];
  reflectionPrompt: string;
}

export interface SavedPsychProfile {
  id: string;
  userName: string;
  characterId: CharacterId;
  characterName: string;
  archetype: string;
  axes: PsychAxes;
  createdAt: string;
}
