import { useEffect, useState } from 'react';
import { AmbientAudioPlayer } from './components/AmbientAudioPlayer';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { ForbiddenArchives } from './components/ForbiddenArchives';
import { FoundersTrial } from './components/FoundersTrial';
import {
  CrowSVG,
  DiaryFrameCorners,
  FangsSVG,
  LapisRingSVG,
  VervainSVG,
  WhiteOakStakeSVG
} from './components/GothicIllustrations';
import { PsychologicalTest } from './components/PsychologicalTest';
import { SavedProfilesModal } from './components/SavedProfilesModal';
import { SavedPsychProfile } from './types/tvd';

const SAVED_PROFILES_KEY = 'tvd_saved_profiles_v1';

export default function App() {
  const [savedProfiles, setSavedProfiles] = useState<SavedPsychProfile[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_PROFILES_KEY);
      return raw ? (JSON.parse(raw) as SavedPsychProfile[]) : [];
    } catch {
      return [];
    }
  });
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [selectedLoadedProfile, setSelectedLoadedProfile] =
    useState<SavedPsychProfile | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(savedProfiles));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedProfiles]);

  const handleSaveProfile = (profile: SavedPsychProfile) => {
    setSavedProfiles((prev) => [profile, ...prev].slice(0, 20));
  };

  const handleDeleteProfile = (id: string) => {
    setSavedProfiles((prev) => prev.filter((item) => item.id !== id));
    if (selectedLoadedProfile?.id === id) {
      setSelectedLoadedProfile(null);
    }
  };

  const handleClearAllProfiles = () => {
    setSavedProfiles([]);
    setSelectedLoadedProfile(null);
  };

  const handleSelectProfileFromVault = (profile: SavedPsychProfile) => {
    setSelectedLoadedProfile(profile);
    setIsVaultOpen(false);
    const el = document.getElementById('test');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-[#e8e6e3]">
      <AtmosphericBackground />

      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="relative md:sticky md:top-0 z-30 border-b border-[#c5a059]/20 bg-[#0a0a0c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg sm:text-xl font-semibold tracking-wider text-[#e8e6e3] hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0"
          >
            Mystic Falls
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm text-[#e8e6e3]/75"
          >
            <a
              href="#inicio"
              className="hover:text-[#c5a059] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Inicio
            </a>
            <a
              href="#archivos"
              className="hover:text-[#c5a059] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Archivos
            </a>
            <a
              href="#juicio"
              className="hover:text-[#c5a059] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Juicio
            </a>
            <a
              href="#test"
              className="hover:text-[#c5a059] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Test
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsVaultOpen(true)}
              className="border border-[#c5a059]/50 bg-[#660000] px-4 py-2 text-xs font-medium text-[#e8e6e3] hover:bg-[#990000] transition-colors whitespace-nowrap shrink-0"
            >
              Perfiles ({savedProfiles.length})
            </button>
          </div>
        </div>

        {/* Compact mobile quick-jump strip (static, not sticky) */}
        <nav
          aria-label="Navegación móvil"
          className="flex md:hidden items-center justify-around border-t border-[#c5a059]/15 px-4 py-2.5 text-xs text-[#e8e6e3]/80"
        >
          <a href="#archivos" className="hover:text-[#c5a059] whitespace-nowrap shrink-0">
            Archivos
          </a>
          <a href="#juicio" className="hover:text-[#c5a059] whitespace-nowrap shrink-0">
            Juicio
          </a>
          <a href="#test" className="hover:text-[#c5a059] whitespace-nowrap shrink-0">
            Test Psicológico
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="inicio" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Pitch */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <p className="text-xs tracking-widest uppercase text-[#c5a059]">
                  Virginia · Crónicas desde 1864
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#e8e6e3] leading-[1.12] text-balance">
                  Lo que la noche oculta bajo los diarios de Mystic Falls
                </h1>
                <p className="max-w-xl text-base sm:text-lg text-[#e8e6e3]/75 leading-relaxed">
                  Un archivo interactivo de Dark Academia inspirado en{' '}
                  <span className="italic text-[#e8e6e3]">The Vampire Diaries</span>. Examina los
                  cabos sueltos de su mitología, sobrevive al juicio del Consejo y somete tu
                  carácter al análisis de tus propias sombras.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <a
                    href="#archivos"
                    className="inline-flex items-center justify-center bg-[#660000] hover:bg-[#990000] border border-[#c5a059]/60 px-6 py-3 text-sm font-semibold text-[#e8e6e3] transition-colors whitespace-nowrap"
                  >
                    Abrir los archivos
                  </a>
                  <a
                    href="#test"
                    className="inline-flex items-center justify-center border border-[#c5a059]/35 bg-[#121014] hover:border-[#c5a059] px-6 py-3 text-sm font-medium text-[#c5a059] transition-colors whitespace-nowrap"
                  >
                    Realizar test psicológico
                  </a>
                </div>
              </div>

              {/* Right Hand-Drawn Gothic Relics Showcase */}
              <div className="lg:col-span-5 flex">
                <div className="relative w-full border border-[#c5a059]/40 bg-[#110f14] p-7 sm:p-8 flex flex-col justify-between shadow-2xl shadow-black/80">
                  <DiaryFrameCorners />

                  <div className="flex items-center justify-between border-b border-[#c5a059]/20 pb-3">
                    <span className="text-xs tracking-widest uppercase text-[#c5a059]">
                      Relicario de 1864
                    </span>
                    <span className="text-xs text-[#e8e6e3]/55">Ilustración en tinta</span>
                  </div>

                  <div className="my-6 grid grid-cols-3 gap-4 items-center justify-items-center">
                    <div className="flex flex-col items-center gap-1.5 text-center">
                      <CrowSVG className="w-16 h-16" />
                      <span className="text-[11px] text-[#e8e6e3]/65">El Cuervo</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 text-center">
                      <LapisRingSVG className="w-16 h-16" />
                      <span className="text-[11px] text-[#e8e6e3]/65">Lapislázuli</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 text-center">
                      <VervainSVG className="w-16 h-16" />
                      <span className="text-[11px] text-[#e8e6e3]/65">Verbena</span>
                    </div>
                    <div className="col-span-3 flex items-center justify-center gap-8 pt-2">
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <WhiteOakStakeSVG className="w-16 h-16" />
                        <span className="text-[11px] text-[#e8e6e3]/65">Roble Blanco</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <FangsSVG className="w-16 h-16" />
                        <span className="text-[11px] text-[#e8e6e3]/65">La Sed</span>
                      </div>
                    </div>
                  </div>

                  <p className="border-t border-[#c5a059]/20 pt-4 text-xs italic text-[#e8e6e3]/70 leading-relaxed">
                    «Querido diario: hoy comprendí que cada reliquia guarda tanto una salvación
                    como una condena.»
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Column Overview Navigation Strip */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-[#c5a059]/20 pt-10">
              <a
                href="#archivos"
                className="group border border-[#c5a059]/20 bg-[#110f14]/80 p-5 hover:border-[#c5a059]/60 transition-colors"
              >
                <p className="text-xs text-[#c5a059]">01 · Grimorio Interactivo</p>
                <h2 className="mt-1.5 text-lg font-semibold text-[#e8e6e3] group-hover:text-[#c5a059] transition-colors">
                  Archivos Prohibidos
                </h2>
                <p className="mt-1.5 text-sm text-[#e8e6e3]/65 leading-relaxed">
                  Seis folios sobre los Viajeros, la Cura, las brujas Bennett y personajes olvidados.
                </p>
              </a>

              <a
                href="#juicio"
                className="group border border-[#c5a059]/20 bg-[#110f14]/80 p-5 hover:border-[#c5a059]/60 transition-colors"
              >
                <p className="text-xs text-[#c5a059]">02 · Adivinanzas y Lore</p>
                <h2 className="mt-1.5 text-lg font-semibold text-[#e8e6e3] group-hover:text-[#c5a059] transition-colors">
                  El Juicio de los Fundadores
                </h2>
                <p className="mt-1.5 text-sm text-[#e8e6e3]/65 leading-relaxed">
                  Tres frascos de sangre, diez pruebas crípticas y rangos según tu dominio nocturno.
                </p>
              </a>

              <a
                href="#test"
                className="group border border-[#c5a059]/20 bg-[#110f14]/80 p-5 hover:border-[#c5a059]/60 transition-colors"
              >
                <p className="text-xs text-[#c5a059]">03 · Evaluación Moral</p>
                <h2 className="mt-1.5 text-lg font-semibold text-[#e8e6e3] group-hover:text-[#c5a059] transition-colors">
                  Test Psicológico Profundo
                </h2>
                <p className="mt-1.5 text-sm text-[#e8e6e3]/65 leading-relaxed">
                  Diez dilemas de psicología oscura con perfil guardado e ilustración personalizada.
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Core Interactive Sections */}
        <ForbiddenArchives />
        <FoundersTrial />
        <PsychologicalTest
          savedProfiles={savedProfiles}
          onSaveProfile={handleSaveProfile}
          onOpenVault={() => setIsVaultOpen(true)}
          selectedLoadedProfile={selectedLoadedProfile}
          onClearLoadedProfile={() => setSelectedLoadedProfile(null)}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[#c5a059]/20 bg-[#08080a] py-10 pb-24 sm:pb-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#e8e6e3]/55">
          <p>
            Crónicas de Mystic Falls · Homenaje gótico interactivo de archivo local
          </p>
          <p>
            Tus perfiles y lecturas se conservan en el almacenamiento local de tu navegador
          </p>
        </div>
      </footer>

      {/* Floating Vintage Audio Player */}
      <AmbientAudioPlayer />

      {/* Saved Psychological Profiles Modal */}
      <SavedProfilesModal
        isOpen={isVaultOpen}
        profiles={savedProfiles}
        onClose={() => setIsVaultOpen(false)}
        onSelectProfile={handleSelectProfileFromVault}
        onDeleteProfile={handleDeleteProfile}
        onClearAll={handleClearAllProfiles}
      />
    </div>
  );
}
