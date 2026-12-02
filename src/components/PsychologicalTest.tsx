import React, { useState } from 'react';
import { Bookmark, ChevronLeft, RotateCcw, Sparkles, UserCheck } from 'lucide-react';
import {
  CHARACTER_PROFILES,
  PSYCH_QUESTIONS,
  evaluatePsychologicalProfile
} from '../data/psychTestData';
import { CharacterProfile, PsychAxes, SavedPsychProfile } from '../types/tvd';
import { CharacterIllustrationSVG, DiaryFrameCorners } from './GothicIllustrations';

interface PsychologicalTestProps {
  savedProfiles: SavedPsychProfile[];
  onSaveProfile: (profile: SavedPsychProfile) => void;
  onOpenVault: () => void;
  selectedLoadedProfile: SavedPsychProfile | null;
  onClearLoadedProfile: () => void;
}

type TestStage = 'INTRO' | 'QUESTIONS' | 'RESULT';

interface AxisBarConfig {
  key: keyof PsychAxes;
  leftLabel: string;
  rightLabel: string;
}

const AXIS_CONFIGS: AxisBarConfig[] = [
  { key: 'impulsivity', leftLabel: 'Estrategia fría', rightLabel: 'Impulsividad pasional' },
  { key: 'empathy', leftLabel: 'Autopreservación', rightLabel: 'Empatía sacrificial' },
  { key: 'loyalty', leftLabel: 'Autonomía / Ambición', rightLabel: 'Lealtad devota' },
  { key: 'resilience', leftLabel: 'Ruptura / Desapego', rightLabel: 'Contención moral' }
];

export const PsychologicalTest: React.FC<PsychologicalTestProps> = ({
  savedProfiles,
  onSaveProfile,
  onOpenVault,
  selectedLoadedProfile,
  onClearLoadedProfile
}) => {
  const [stage, setStage] = useState<TestStage>('INTRO');
  const [userName, setUserName] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [computedResult, setComputedResult] = useState<{
    character: CharacterProfile;
    axes: PsychAxes;
    runnerUp: CharacterProfile;
    displayName: string;
  } | null>(null);

  // If user selected a saved profile from the Vault modal, display it directly
  const activeResult = selectedLoadedProfile
    ? {
        character: CHARACTER_PROFILES[selectedLoadedProfile.characterId],
        axes: selectedLoadedProfile.axes,
        runnerUp: null as CharacterProfile | null,
        displayName: selectedLoadedProfile.userName,
        isFromArchive: true,
        createdAt: selectedLoadedProfile.createdAt
      }
    : computedResult
      ? {
          ...computedResult,
          isFromArchive: false,
          createdAt: null as string | null
        }
      : null;

  const effectiveStage: TestStage = selectedLoadedProfile ? 'RESULT' : stage;

  const startTest = () => {
    onClearLoadedProfile();
    setAnswers({});
    setCurrentIdx(0);
    setComputedResult(null);
    setStage('QUESTIONS');
  };

  const handleSelectOption = (optionIndex: number) => {
    const question = PSYCH_QUESTIONS[currentIdx];
    const nextAnswers = { ...answers, [question.id]: optionIndex };
    setAnswers(nextAnswers);

    if (currentIdx < PSYCH_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      const evaluated = evaluatePsychologicalProfile(nextAnswers);
      const cleanName = userName.trim() || 'Alma Anónima';

      const newSaved: SavedPsychProfile = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        userName: cleanName,
        characterId: evaluated.character.id,
        characterName: evaluated.character.name,
        archetype: evaluated.character.archetype,
        axes: evaluated.axes,
        createdAt: new Date().toISOString()
      };

      onSaveProfile(newSaved);
      setComputedResult({
        character: evaluated.character,
        axes: evaluated.axes,
        runnerUp: evaluated.runnerUp,
        displayName: cleanName
      });
      setStage('RESULT');
    }
  };

  const handleBackQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
    } else {
      setStage('INTRO');
    }
  };

  const currentQuestion = PSYCH_QUESTIONS[currentIdx];

  return (
    <section
      id="test"
      aria-labelledby="psych-heading"
      className="relative py-20 sm:py-24 border-t border-[#c5a059]/15"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#c5a059]/20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#c5a059] mb-3">
              03. Psicología Profunda · Mecanismos de Defensa
            </p>
            <h2
              id="psych-heading"
              className="text-3xl sm:text-4xl font-semibold text-[#e8e6e3] text-balance leading-tight"
            >
              ¿Qué personaje de Mystic Falls habita en tu sombra?
            </h2>
            <p className="mt-3 text-base text-[#e8e6e3]/75 leading-relaxed">
              Diez dilemas morales diseñados para medir tus ejes psicológicos bajo presión:
              impulsividad frente a estrategia, empatía frente a autopreservación y lealtad
              frente a autonomía.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenVault}
            className="inline-flex items-center gap-2 border border-[#c5a059]/40 bg-[#141117] px-4 py-2.5 text-xs font-medium text-[#c5a059] hover:border-[#c5a059] hover:text-[#e8e6e3] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Bookmark className="h-4 w-4" />
            <span>Perfiles guardados ({savedProfiles.length})</span>
          </button>
        </div>

        {/* Interactive Test Container */}
        <div className="relative mt-10 border border-[#c5a059]/40 bg-[#110f14] p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black/75">
          <DiaryFrameCorners />

          {/* STAGE 1: INTRO */}
          {effectiveStage === 'INTRO' && (
            <div className="max-w-xl mx-auto py-4 space-y-7 text-center">
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-[#e8e6e3]">
                  Registro del Sujeto
                </h3>
                <p className="text-sm text-[#e8e6e3]/70 leading-relaxed">
                  Al concluir las diez preguntas, tu perfil quedará archivado automáticamente en
                  este dispositivo para futuras consultas o comparaciones.
                </p>
              </div>

              <div className="text-left space-y-2">
                <label
                  htmlFor="subject-name-input"
                  className="block text-xs tracking-wider uppercase text-[#c5a059]"
                >
                  Nombre o alias para el expediente (opcional)
                </label>
                <input
                  id="subject-name-input"
                  type="text"
                  maxLength={40}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ej. Elena, Damon o tu nombre real..."
                  className="w-full border border-[#c5a059]/35 bg-[#0a0a0c] px-4 py-3 text-sm text-[#e8e6e3] placeholder:text-[#e8e6e3]/35 focus:border-[#c5a059] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={startTest}
                  className="w-full sm:w-auto px-8 py-3 text-sm font-semibold bg-[#660000] hover:bg-[#990000] text-[#e8e6e3] border border-[#c5a059]/60 transition-colors whitespace-nowrap"
                >
                  Iniciar evaluación psicológica
                </button>
              </div>
            </div>
          )}

          {/* STAGE 2: QUESTIONS */}
          {effectiveStage === 'QUESTIONS' && currentQuestion && (
            <div key={currentQuestion.id} className="animate-page-reveal space-y-8">
              {/* Progress Bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#c5a059] tabular-nums">
                  <span>{currentQuestion.dilemmaTitle}</span>
                  <span>
                    Pregunta {currentIdx + 1} de {PSYCH_QUESTIONS.length}
                  </span>
                </div>
                <div className="h-1 w-full bg-[#1f1a20] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#660000] via-[#990000] to-[#c5a059] transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${(currentIdx + 1) / PSYCH_QUESTIONS.length})`
                    }}
                  />
                </div>
              </div>

              {/* Dilemma Context & Question */}
              <div className="space-y-3 max-w-3xl">
                <p className="text-sm italic text-[#e8e6e3]/65 leading-relaxed">
                  {currentQuestion.context}
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-[#e8e6e3] leading-snug">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Dilemma Options */}
              <div className="grid grid-cols-1 gap-3.5">
                {currentQuestion.options.map((option, idx) => {
                  const isPreviouslyPicked = answers[currentQuestion.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`group text-left p-5 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a059] ${
                        isPreviouslyPicked
                          ? 'border-[#c5a059] bg-[#1a1419]'
                          : 'border-[#c5a059]/25 bg-[#151217] hover:border-[#c5a059]/75 hover:bg-[#1b161d]'
                      }`}
                    >
                      <p className="text-sm sm:text-base font-medium text-[#e8e6e3] group-hover:text-[#c5a059] transition-colors leading-snug">
                        {option.text}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#e8e6e3]/60 leading-relaxed">
                        {option.subtext}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Footer */}
              <div className="pt-2 flex items-center justify-between border-t border-[#c5a059]/15">
                <button
                  type="button"
                  onClick={handleBackQuestion}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-[#e8e6e3]/75 hover:text-[#c5a059] transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>
                <span className="text-xs text-[#e8e6e3]/50">
                  Elige la respuesta más honesta bajo presión
                </span>
              </div>
            </div>
          )}

          {/* STAGE 3: RESULT REVEAL */}
          {effectiveStage === 'RESULT' && activeResult && (
            <div
              key={`${activeResult.character.id}-${activeResult.displayName}`}
              className="animate-profile-unveil space-y-10"
            >
              {/* Top Result Banner with Personalized Custom Character SVG */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-[#c5a059]/25">
                <div className="lg:col-span-4 flex flex-col items-center text-center">
                  <CharacterIllustrationSVG
                    characterId={activeResult.character.id}
                    className="w-44 h-44 sm:w-48 sm:h-48 drop-shadow-[0_0_24px_rgba(153,0,0,0.3)]"
                  />
                  <p className="mt-3 text-xs tracking-wider uppercase text-[#c5a059]">
                    Emblema para {activeResult.displayName}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#c5a059] tracking-wider uppercase">
                    <UserCheck className="h-4 w-4" />
                    <span>
                      {activeResult.isFromArchive
                        ? 'Perfil recuperado del archivo local'
                        : 'Expediente generado y guardado'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#e8e6e3]/70">{activeResult.character.epithet}</span>
                  </div>

                  <div>
                    <h3 className="text-3xl sm:text-4xl font-bold text-[#e8e6e3]">
                      {activeResult.character.name}
                    </h3>
                    <p className="mt-1 text-lg font-medium text-[#c5a059]">
                      {activeResult.character.archetype}
                    </p>
                  </div>

                  <p className="text-base text-[#e8e6e3]/85 leading-relaxed">
                    {activeResult.character.summary}
                  </p>

                  <blockquote className="py-3 border-y border-[#c5a059]/20 text-sm sm:text-base italic text-[#e8e6e3]/80">
                    {activeResult.character.quote}
                  </blockquote>
                </div>
              </div>

              {/* Psychological Axes Breakdown */}
              <div className="space-y-5">
                <h4 className="text-sm font-semibold tracking-wider uppercase text-[#c5a059]">
                  Cartografía de tus Ejes Psicológicos
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {AXIS_CONFIGS.map((axis) => {
                    const rawVal = activeResult.axes[axis.key]; // -100 to +100
                    const percentRight = Math.round(((rawVal + 100) / 200) * 100);

                    return (
                      <div
                        key={axis.key}
                        className="border border-[#c5a059]/20 bg-[#0d0b0f] p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between text-xs gap-2">
                          <span className="text-[#e8e6e3]/70">{axis.leftLabel}</span>
                          <span className="text-[#c5a059] font-semibold tabular-nums">
                            {percentRight}% {axis.rightLabel}
                          </span>
                        </div>
                        <div className="relative h-2 w-full bg-[#1e191f] overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#660000] via-[#990000] to-[#c5a059] transition-all duration-500"
                            style={{ width: `${percentRight}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Deep Analysis Prose + Strengths & Shadows */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-[#c5a059]">
                    Análisis Psicológico Profundo
                  </h4>
                  <div className="space-y-4 text-sm sm:text-base text-[#e8e6e3]/85 leading-relaxed">
                    {activeResult.character.deepAnalysis.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="border border-[#c5a059]/25 bg-[#0d0b0f] p-5">
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-[#c5a059] pb-2.5 border-b border-[#c5a059]/15">
                      Fortalezas Dominantes
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#e8e6e3]/80 leading-relaxed">
                      {activeResult.character.strengths.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#c5a059] mt-1 text-xs">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#990000]/45 bg-[#140c0f] p-5">
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-[#e8e6e3] pb-2.5 border-b border-[#990000]/30">
                      Sombras y Puntos Ciegos
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#e8e6e3]/80 leading-relaxed">
                      {activeResult.character.shadows.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#990000] mt-1 text-xs">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Reflection Prompt & Actions */}
              <div className="border-t border-[#c5a059]/20 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl space-y-1">
                  <p className="text-xs tracking-wider uppercase text-[#c5a059] flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Pregunta para tu propio diario</span>
                  </p>
                  <p className="text-sm italic text-[#e8e6e3]/85">
                    {activeResult.character.reflectionPrompt}
                  </p>
                  {activeResult.runnerUp && (
                    <p className="text-xs text-[#e8e6e3]/55 pt-1">
                      Afinidad secundaria detectada: {activeResult.runnerUp.name} (
                      {activeResult.runnerUp.archetype}).
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenVault}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#c5a059]/40 bg-[#18141a] text-[#c5a059] hover:border-[#c5a059] hover:text-[#e8e6e3] transition-colors whitespace-nowrap"
                  >
                    <Bookmark className="h-4 w-4" />
                    <span>Ver guardados</span>
                  </button>
                  <button
                    type="button"
                    onClick={startTest}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#660000] hover:bg-[#990000] text-[#e8e6e3] border border-[#c5a059]/60 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Repetir test</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
