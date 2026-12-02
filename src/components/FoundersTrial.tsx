import React, { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { TRIAL_QUESTIONS, getTrialRank } from '../data/triviaData';
import { TriviaQuestion } from '../types/tvd';
import { BloodVialSVG, DiaryFrameCorners, RelicIcon } from './GothicIllustrations';

type GameState = 'MENU' | 'PLAYING' | 'RESULTS';

interface BestTrialRecord {
  score: number;
  rank: string;
}

const BEST_SCORE_STORAGE_KEY = 'tvd_founders_best_v1';

export const FoundersTrial: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [questions, setQuestions] = useState<TriviaQuestion[]>(TRIAL_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedbackType, setFeedbackType] = useState<'gold' | 'crimson' | null>(null);
  const [bestRecord, setBestRecord] = useState<BestTrialRecord | null>(() => {
    try {
      const raw = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BestTrialRecord) : null;
    } catch {
      return null;
    }
  });

  const fxCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (fxCtxRef.current && fxCtxRef.current.state !== 'closed') {
        void fxCtxRef.current.close();
      }
    };
  }, []);

  const playFeedbackSound = (correct: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!fxCtxRef.current) {
        fxCtxRef.current = new AudioCtx();
      }
      const ctx = fxCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (correct) {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.25);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Audio FX optional
    }
  };

  const startGame = () => {
    const shuffled = [...TRIAL_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setSelectedOption(null);
    setFeedbackType(null);
    setGameState('PLAYING');
  };

  const saveBestScoreIfHigher = (finalScore: number) => {
    const rank = getTrialRank(finalScore).title;
    if (!bestRecord || finalScore > bestRecord.score) {
      const updated = { score: finalScore, rank };
      setBestRecord(updated);
      try {
        localStorage.setItem(BEST_SCORE_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage error
      }
    }
  };

  const handleAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return;
    const currentQ = questions[currentIndex];
    const isCorrect = optionIndex === currentQ.correctIndex;

    setSelectedOption(optionIndex);
    playFeedbackSound(isCorrect);

    if (isCorrect) {
      const bonus = streak * 25;
      const pointsEarned = 100 + bonus;
      const nextScore = score + pointsEarned;
      setScore(nextScore);
      setStreak((s) => s + 1);
      setFeedbackType('gold');
      saveBestScoreIfHigher(nextScore);
    } else {
      setLives((l) => Math.max(0, l - 1));
      setStreak(0);
      setFeedbackType('crimson');
      saveBestScoreIfHigher(score);
    }
  };

  const handleNext = () => {
    const isOutOfLives = lives <= 0;
    const isLastQuestion = currentIndex >= questions.length - 1;

    if (isOutOfLives || isLastQuestion) {
      const lifeBonus = !isOutOfLives ? lives * 50 : 0;
      const finalScore = score + lifeBonus;
      if (lifeBonus > 0) {
        setScore(finalScore);
      }
      saveBestScoreIfHigher(finalScore);
      setGameState('RESULTS');
      return;
    }

    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setFeedbackType(null);
  };

  const currentQuestion = questions[currentIndex];
  const finalRank = getTrialRank(score);

  return (
    <section
      id="juicio"
      aria-labelledby="trial-heading"
      className="relative py-20 sm:py-24 border-t border-[#c5a059]/15"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#c5a059]/20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#c5a059] mb-3">
              02. Adivinanzas y Lore Oscuro
            </p>
            <h2
              id="trial-heading"
              className="text-3xl sm:text-4xl font-semibold text-[#e8e6e3] text-balance leading-tight"
            >
              El Juicio de los Fundadores
            </h2>
            <p className="mt-3 text-base text-[#e8e6e3]/75 leading-relaxed">
              Diez pruebas entre acertijos crípticos de grimorio y leyes ocultas de la sangre.
              Cuentas con tres frascos de sangre como defensa; si se rompen todos, el Consejo
              sella tu destino.
            </p>
          </div>
          {bestRecord && (
            <div className="text-sm text-[#c5a059] tabular-nums shrink-0">
              Mejor marca: {bestRecord.score} pts · {bestRecord.rank}
            </div>
          )}
        </div>

        {/* Game Arena Container */}
        <div className="relative mt-10 border border-[#c5a059]/40 bg-[#110f14] p-6 sm:p-10 shadow-2xl shadow-black/75 overflow-hidden">
          <DiaryFrameCorners />

          {/* Immediate Visual Flash Layer (Gold or Crimson) */}
          {feedbackType === 'gold' && (
            <div
              key={`gold-${currentIndex}`}
              className="pointer-events-none absolute inset-0 bg-[#c5a059] animate-flash-gold"
              aria-hidden="true"
            />
          )}
          {feedbackType === 'crimson' && (
            <div
              key={`crimson-${currentIndex}`}
              className="pointer-events-none absolute inset-0 bg-[#990000] animate-flash-crimson"
              aria-hidden="true"
            />
          )}

          {/* STATE 1: MENU */}
          {gameState === 'MENU' && (
            <div className="relative z-10 py-6 text-center max-w-2xl mx-auto space-y-8">
              <div className="flex justify-center gap-4">
                <BloodVialSVG intact className="w-10 h-14" />
                <BloodVialSVG intact className="w-10 h-14" />
                <BloodVialSVG intact className="w-10 h-14" />
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-[#e8e6e3]">
                  Reglas del Consejo
                </h3>
                <p className="text-sm sm:text-base text-[#e8e6e3]/75 leading-relaxed">
                  Cada acierto otorga 100 puntos más un bono creciente por racha consecutiva.
                  Cada error quiebra uno de tus tres frascos de sangre. Al concluir la décima
                  prueba, los frascos intactos suman 50 puntos adicionales cada uno.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-left">
                {[
                  ['Humano Hipnotizado', '0 – 349 pts'],
                  ['Vampiro Recién Transformado', '350 – 649 pts'],
                  ['Bruja Bennett', '650 – 949 pts'],
                  ['Vampiro Original', '950+ pts']
                ].map(([rankName, pts]) => (
                  <div
                    key={rankName}
                    className="border border-[#c5a059]/20 bg-[#0a0a0c]/80 p-3.5"
                  >
                    <p className="text-xs font-semibold text-[#c5a059] leading-snug">{rankName}</p>
                    <p className="mt-1 text-xs text-[#e8e6e3]/65 tabular-nums">{pts}</p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={startGame}
                  className="px-7 py-3 text-sm font-semibold bg-[#660000] hover:bg-[#990000] text-[#e8e6e3] border border-[#c5a059]/60 transition-colors whitespace-nowrap"
                >
                  Comenzar juicio
                </button>
              </div>
            </div>
          )}

          {/* STATE 2: PLAYING */}
          {gameState === 'PLAYING' && currentQuestion && (
            <div className="relative z-10 space-y-8">
              {/* Game HUD */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#c5a059]/20">
                <div className="flex items-center gap-3 text-sm tabular-nums">
                  <span className="text-[#c5a059] font-semibold">
                    Prueba {currentIndex + 1} / {questions.length}
                  </span>
                  <span aria-hidden="true" className="text-[#c5a059]/40">
                    ·
                  </span>
                  <span className="text-[#e8e6e3]/75">{currentQuestion.type}</span>
                  <span aria-hidden="true" className="text-[#c5a059]/40">
                    ·
                  </span>
                  <span className="text-[#e8e6e3]/75">{currentQuestion.difficulty}</span>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-sm tabular-nums">
                    <span className="text-[#e8e6e3]/65 mr-1.5">Puntos:</span>
                    <span className="font-semibold text-[#c5a059]">{score}</span>
                    {streak > 1 && (
                      <span className="ml-2 text-xs text-[#e8e6e3]/75">
                        (Racha ×{streak})
                      </span>
                    )}
                  </div>

                  {/* 3 Blood Vials Lives */}
                  <div
                    className="flex items-center gap-1.5"
                    aria-label={`Vidas restantes: ${lives} de 3`}
                  >
                    {[0, 1, 2].map((idx) => (
                      <BloodVialSVG
                        key={idx}
                        intact={idx < lives}
                        className="w-6 h-8 transition-opacity duration-200"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Question Body */}
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <RelicIcon
                  type={currentQuestion.relic}
                  className="w-14 h-14 shrink-0 opacity-90"
                />
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-medium text-[#e8e6e3] leading-relaxed">
                    {currentQuestion.prompt}
                  </h3>
                </div>
              </div>

              {/* Answer Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let buttonClasses =
                    'border-[#c5a059]/25 bg-[#161319] text-[#e8e6e3] hover:border-[#c5a059]/70 hover:bg-[#1e1821]';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      buttonClasses =
                        'border-[#c5a059] bg-[#c5a059]/15 text-[#e8e6e3]';
                    } else if (isThisSelected && !isThisCorrect) {
                      buttonClasses =
                        'border-[#990000] bg-[#660000]/40 text-[#e8e6e3]';
                    } else {
                      buttonClasses =
                        'border-[#c5a059]/10 bg-[#0d0b0f] text-[#e8e6e3]/45';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleAnswer(idx)}
                      className={`text-left p-4 border transition-all duration-200 flex items-start gap-3 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a059] ${buttonClasses}`}
                    >
                      <span className="mt-0.5 text-xs font-semibold text-[#c5a059] tabular-nums shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="text-sm sm:text-base leading-snug flex-1">
                        {option}
                      </span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-[#c5a059] shrink-0" />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="h-5 w-5 text-[#e8e6e3] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation Bar */}
              {selectedOption !== null && (
                <div className="animate-page-reveal border border-[#c5a059]/30 bg-[#0d0b0f] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-1.5 max-w-2xl">
                    <p
                      className={`text-sm font-semibold flex items-center gap-2 ${
                        feedbackType === 'gold' ? 'text-[#c5a059]' : 'text-[#e8e6e3]'
                      }`}
                    >
                      {feedbackType === 'gold' ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#c5a059]" />
                          <span>Respuesta correcta</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-[#990000]" />
                          <span>Frasco quebrado — Respuesta incorrecta</span>
                        </>
                      )}
                    </p>
                    <p className="text-sm text-[#e8e6e3]/75 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2.5 text-sm font-medium bg-[#660000] hover:bg-[#990000] text-[#e8e6e3] border border-[#c5a059]/50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {lives <= 0 || currentIndex >= questions.length - 1
                      ? 'Ver veredicto'
                      : 'Siguiente'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STATE 3: RESULTS */}
          {gameState === 'RESULTS' && (
            <div className="relative z-10 py-6 text-center max-w-2xl mx-auto space-y-7 animate-page-reveal">
              <div className="inline-flex h-16 w-16 items-center justify-center border border-[#c5a059]/50 bg-[#1a1316]">
                <Award className="h-8 w-8 text-[#c5a059]" />
              </div>

              <div>
                <p className="text-xs tracking-widest uppercase text-[#c5a059]">
                  Veredicto del Consejo
                </p>
                <h3 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#e8e6e3]">
                  {finalRank.title}
                </h3>
                <p className="mt-4 text-base text-[#e8e6e3]/80 leading-relaxed">
                  {finalRank.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="border border-[#c5a059]/25 bg-[#0a0a0c] p-4">
                  <p className="text-xs text-[#e8e6e3]/60">Puntuación final</p>
                  <p className="mt-1 text-2xl font-semibold text-[#c5a059] tabular-nums">
                    {score} pts
                  </p>
                </div>
                <div className="border border-[#c5a059]/25 bg-[#0a0a0c] p-4">
                  <p className="text-xs text-[#e8e6e3]/60">Frascos intactos</p>
                  <p className="mt-1 text-2xl font-semibold text-[#e8e6e3] tabular-nums">
                    {lives} / 3
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold bg-[#660000] hover:bg-[#990000] text-[#e8e6e3] border border-[#c5a059]/60 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reiniciar juicio</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
