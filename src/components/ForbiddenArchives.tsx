import React, { useEffect, useState } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ARCHIVE_FOLIOS } from '../data/grimoireData';
import { ArchiveFolio } from '../types/tvd';
import { DiaryFrameCorners, RelicIcon } from './GothicIllustrations';

const INVESTIGATED_STORAGE_KEY = 'tvd_investigated_folios_v1';

export const ForbiddenArchives: React.FC = () => {
  const [activeFolioId, setActiveFolioId] = useState<string | null>(ARCHIVE_FOLIOS[0].id);
  const [investigatedIds, setInvestigatedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(INVESTIGATED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(INVESTIGATED_STORAGE_KEY, JSON.stringify(investigatedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [investigatedIds]);

  const activeIndex = ARCHIVE_FOLIOS.findIndex((f) => f.id === activeFolioId);
  const activeFolio: ArchiveFolio | null = activeIndex >= 0 ? ARCHIVE_FOLIOS[activeIndex] : null;

  const toggleInvestigated = (id: string) => {
    setInvestigatedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStep = (direction: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + direction + ARCHIVE_FOLIOS.length) % ARCHIVE_FOLIOS.length;
    setActiveFolioId(ARCHIVE_FOLIOS[nextIdx].id);
  };

  return (
    <section
      id="archivos"
      aria-labelledby="archives-heading"
      className="relative py-20 sm:py-24 border-t border-[#c5a059]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#c5a059]/20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#c5a059] mb-3">
              01. Grimorio del Consejo · Cabos Sueltos
            </p>
            <h2
              id="archives-heading"
              className="text-3xl sm:text-4xl font-semibold text-[#e8e6e3] text-balance leading-tight"
            >
              Los Archivos Prohibidos de Mystic Falls
            </h2>
            <p className="mt-3 text-base text-[#e8e6e3]/75 leading-relaxed">
              Páginas arrancadas de los diarios de 1864 y los expedientes de la Armería. Haz clic en
              cualquier folio para abrir la crónica y examinar los misterios que la historia oficial
              dejó sin respuesta.
            </p>
          </div>
          <div className="text-sm text-[#c5a059]/90 tabular-nums shrink-0">
            Folios examinados: {investigatedIds.length} / {ARCHIVE_FOLIOS.length}
          </div>
        </div>

        {/* Grimoire Folio Index Selector Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARCHIVE_FOLIOS.map((folio) => {
            const isSelected = folio.id === activeFolioId;
            const isRead = investigatedIds.includes(folio.id);

            return (
              <button
                key={folio.id}
                type="button"
                onClick={() => setActiveFolioId(folio.id)}
                className={`group text-left p-6 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a059] ${
                  isSelected
                    ? 'bg-[#171317] border-[#c5a059]/75 shadow-lg shadow-[#660000]/20'
                    : 'bg-[#111014]/90 border-[#c5a059]/20 hover:border-[#c5a059]/50 hover:bg-[#151217]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-[#c5a059] flex items-center gap-2 flex-wrap">
                    <span>{folio.folioNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#e8e6e3]/65">{folio.category}</span>
                  </div>
                  <RelicIcon
                    type={folio.relic}
                    className="w-10 h-10 shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[#e8e6e3] leading-snug group-hover:text-[#c5a059] transition-colors">
                  {folio.title}
                </h3>
                <p className="mt-2 text-sm text-[#e8e6e3]/70 leading-relaxed line-clamp-3">
                  {folio.teaser}
                </p>

                <div className="mt-5 pt-3 border-t border-[#c5a059]/15 flex items-center justify-between text-xs">
                  <span className="text-[#e8e6e3]/55">{folio.seasonRef}</span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isRead ? 'text-[#c5a059]' : 'text-[#e8e6e3]/60'
                    }`}
                  >
                    {isRead ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Investigado</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Abrir folio</span>
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Opened Diary / Grimoire Folio Spread */}
        {activeFolio && (
          <article
            key={activeFolio.id}
            className="animate-page-reveal relative mt-10 border border-[#c5a059]/45 bg-[#121014] p-7 sm:p-10 lg:p-12 shadow-2xl shadow-black/70"
          >
            <DiaryFrameCorners />

            {/* Top Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#c5a059]/20">
              <div className="text-xs tracking-wider uppercase text-[#c5a059] flex flex-wrap items-center gap-2">
                <span>{activeFolio.folioNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeFolio.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#e8e6e3]/65">{activeFolio.seasonRef}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Folio anterior"
                  className="inline-flex h-10 items-center gap-1 border border-[#c5a059]/30 bg-[#18141a] px-3 text-xs text-[#e8e6e3] hover:border-[#c5a059] transition-colors whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Siguiente folio"
                  className="inline-flex h-10 items-center gap-1 border border-[#c5a059]/30 bg-[#18141a] px-3 text-xs text-[#e8e6e3] hover:border-[#c5a059] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFolioId(null)}
                  aria-label="Cerrar folio"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#c5a059]/25 bg-[#18141a] text-[#e8e6e3]/70 hover:text-[#e8e6e3] hover:border-[#c5a059] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Editorial Reading Layout (70% narrative / 30% marginalia & threads) */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-start gap-5">
                  <RelicIcon
                    type={activeFolio.relic}
                    className="w-16 h-16 shrink-0 hidden sm:block"
                  />
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#e8e6e3] text-balance leading-snug">
                      {activeFolio.title}
                    </h3>
                    <p className="mt-2 text-sm italic text-[#c5a059]">{activeFolio.subtitle}</p>
                  </div>
                </div>

                {/* Pull Quote from Stefan/Council Diaries (hairlines top & bottom, no left bar) */}
                <blockquote className="py-5 border-y border-[#c5a059]/25 text-lg sm:text-xl italic text-[#e8e6e3]/90 leading-relaxed">
                  {activeFolio.diaryQuote}
                  <footer className="mt-2 text-xs not-italic tracking-wider uppercase text-[#c5a059]/85">
                    — {activeFolio.diaryDate}
                  </footer>
                </blockquote>

                {/* Body Prose with Drop Cap */}
                <div className="space-y-5 max-w-prose text-[#e8e6e3]/85 text-base leading-loose">
                  {activeFolio.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-[#c5a059] first-letter:leading-none'
                          : ''
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Margin Sidebar: Unresolved Threads & Action */}
              <aside className="lg:col-span-5 space-y-6">
                <div className="border border-[#c5a059]/25 bg-[#0d0b0f] p-6">
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-[#c5a059] pb-3 border-b border-[#c5a059]/20">
                    Cabos Sueltos Documentados
                  </h4>
                  <dl className="mt-4 divide-y divide-[#c5a059]/15">
                    {activeFolio.unresolvedThreads.map((thread) => (
                      <div key={thread.label} className="py-4 first:pt-1 last:pb-1">
                        <dt className="text-sm font-semibold text-[#e8e6e3]">{thread.label}</dt>
                        <dd className="mt-1.5 text-sm text-[#e8e6e3]/75 leading-relaxed">
                          {thread.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex items-center justify-between gap-4 border border-[#c5a059]/20 bg-[#0d0b0f] p-5">
                  <div>
                    <p className="text-sm font-medium text-[#e8e6e3]">Registro de lectura</p>
                    <p className="text-xs text-[#e8e6e3]/60 mt-0.5">
                      Se guarda en tu navegador
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleInvestigated(activeFolio.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      investigatedIds.includes(activeFolio.id)
                        ? 'bg-[#660000] border-[#c5a059] text-[#e8e6e3]'
                        : 'bg-[#18141a] border-[#c5a059]/40 text-[#c5a059] hover:bg-[#23191d]'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>
                      {investigatedIds.includes(activeFolio.id)
                        ? 'Investigado'
                        : 'Marcar como investigado'}
                    </span>
                  </button>
                </div>
              </aside>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};
