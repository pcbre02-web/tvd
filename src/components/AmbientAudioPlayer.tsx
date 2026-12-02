import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';

/**
 * INSTRUCCIÓN PARA DESPLIEGUE EN GITHUB / RENDER:
 * Coloca tu archivo de audio de Lana Del Rey ("Salvatore") en la carpeta `public`
 * con el nombre exacto:
 *
 *   public/salvatore.mp3
 *
 * Vite servirá automáticamente ese archivo en la ruta `/salvatore.mp3`.
 * Si el archivo aún no ha sido agregado al repositorio, el reproductor activará
 * automáticamente el sintetizador ambiental oscuro de respaldo con Web Audio API.
 */
const DEFAULT_AUDIO_SRC = '/salvatore.mp3';

export const AmbientAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [audioMode, setAudioMode] = useState<'mp3' | 'synth' | 'custom'>('mp3');
  const [trackLabel, setTrackLabel] = useState('Salvatore — Lana Del Rey');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const synthNodesRef = useRef<{
    oscillators: OscillatorNode[];
    lfo?: OscillatorNode;
    intervalId?: number;
  }>({ oscillators: [] });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const customObjectUrlRef = useRef<string | null>(null);

  const ensureAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;

      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : volume;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      masterGainRef.current = masterGain;
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
  };

  const stopSynth = () => {
    if (synthNodesRef.current.intervalId) {
      window.clearInterval(synthNodesRef.current.intervalId);
    }
    synthNodesRef.current.oscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    if (synthNodesRef.current.lfo) {
      try {
        synthNodesRef.current.lfo.stop();
        synthNodesRef.current.lfo.disconnect();
      } catch {
        // Ignore
      }
    }
    synthNodesRef.current = { oscillators: [] };
  };

  const startDarkSynth = () => {
    ensureAudioContext();
    stopSynth();

    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (!ctx || !masterGain) return;

    // Gothic D-minor nocturnal drone & baroque bell motif
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.8;

    const synthBus = ctx.createGain();
    synthBus.gain.value = 0.32;
    filter.connect(synthBus);
    synthBus.connect(masterGain);

    // Slow filter breathing LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Warm dark pad oscillators (D2, A2, F3)
    const droneFreqs = [73.42, 110.0, 174.61];
    const oscs: OscillatorNode[] = [];

    droneFreqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = i === 1 ? -6 : i === 2 ? 7 : 0;
      oscGain.gain.value = i === 0 ? 0.25 : 0.18;
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    // Subtle melancholic bell notes (D4, F4, E4, C#4, A3)
    const motif = [293.66, 349.23, 329.63, 277.18, 220.0];
    let step = 0;

    const playBell = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return;
      const now = audioCtxRef.current.currentTime;
      const bellOsc = audioCtxRef.current.createOscillator();
      const bellGain = audioCtxRef.current.createGain();
      bellOsc.type = 'sine';
      bellOsc.frequency.value = motif[step % motif.length];
      step += 1;

      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      bellOsc.connect(bellGain);
      bellGain.connect(masterGainRef.current);
      bellOsc.start(now);
      bellOsc.stop(now + 3.5);
    };

    playBell();
    const intervalId = window.setInterval(playBell, 3600);

    synthNodesRef.current = {
      oscillators: oscs,
      lfo,
      intervalId
    };
  };

  // Sync volume & mute to both HTMLAudioElement and WebAudio GainNode
  useEffect(() => {
    const effectiveVol = isMuted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = effectiveVol;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        effectiveVol,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume, isMuted]);

  // Crimson Wave Visualizer loop
  useEffect(() => {
    const drawVisualizer = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx2d = canvas.getContext('2d');
        if (ctx2d) {
          const width = canvas.width;
          const height = canvas.height;
          ctx2d.clearRect(0, 0, width, height);

          const bars = 20;
          const barWidth = Math.floor((width - (bars - 1) * 2) / bars);
          let data: Uint8Array<ArrayBuffer> | null = null;

          if (analyserRef.current && isPlaying) {
            data = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(data);
          }

          for (let i = 0; i < bars; i++) {
            let amp = 0.08;
            if (isPlaying && data) {
              const sample = data[i % data.length] / 255;
              amp = Math.max(0.12, sample);
            }
            const barH = Math.max(3, Math.round(amp * (height - 4)));
            const x = i * (barWidth + 2);
            const y = height - barH;

            const grad = ctx2d.createLinearGradient(0, y, 0, height);
            grad.addColorStop(0, '#c5a059');
            grad.addColorStop(0.35, '#990000');
            grad.addColorStop(1, '#660000');

            ctx2d.fillStyle = isPlaying ? grad : 'rgba(153, 0, 0, 0.35)';
            ctx2d.fillRect(x, y, barWidth, barH);
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(drawVisualizer);
    };

    rafRef.current = window.requestAnimationFrame(drawVisualizer);
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (customObjectUrlRef.current) {
        URL.revokeObjectURL(customObjectUrlRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const connectElementToAnalyser = (audioEl: HTMLAudioElement) => {
    ensureAudioContext();
    if (!audioCtxRef.current || !masterGainRef.current) return;
    if (!mediaSourceRef.current) {
      try {
        const source = audioCtxRef.current.createMediaElementSource(audioEl);
        source.connect(masterGainRef.current);
        mediaSourceRef.current = source;
      } catch {
        // Element already connected or unsupported
      }
    }
  };

  const handleTogglePlay = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      return;
    }

    if (audioMode === 'synth') {
      startDarkSynth();
      setIsPlaying(true);
      return;
    }

    const audioEl = audioRef.current;
    if (!audioEl) {
      setAudioMode('synth');
      setTrackLabel('Nocturno de Mystic Falls (Sintetizador)');
      startDarkSynth();
      setIsPlaying(true);
      return;
    }

    try {
      connectElementToAnalyser(audioEl);
      audioEl.volume = isMuted ? 0 : volume;
      await audioEl.play();
      setIsPlaying(true);
    } catch {
      // Fallback to dark ambient synthesizer if /salvatore.mp3 is not present
      setAudioMode('synth');
      setTrackLabel('Nocturno de Mystic Falls (Sintetizador)');
      startDarkSynth();
      setIsPlaying(true);
    }
  };

  const handleLocalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    stopSynth();
    if (customObjectUrlRef.current) {
      URL.revokeObjectURL(customObjectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    customObjectUrlRef.current = url;

    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.load();
      setAudioMode('custom');
      setTrackLabel(file.name.replace(/\.[^/.]+$/, ''));
      try {
        connectElementToAnalyser(audioRef.current);
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleAudioError = () => {
    // Only fall back automatically if user tried playing default /salvatore.mp3
    if (audioMode === 'mp3' && isPlaying) {
      setAudioMode('synth');
      setTrackLabel('Nocturno de Mystic Falls (Sintetizador)');
      startDarkSynth();
    }
  };

  return (
    <aside
      aria-label="Reproductor de audio ambiental"
      className="fixed right-4 bottom-4 z-40 max-w-[calc(100vw-2rem)]"
    >
      {/* Hidden HTML5 Audio element pointing to public/salvatore.mp3 */}
      <audio
        ref={audioRef}
        src={DEFAULT_AUDIO_SRC}
        loop
        preload="none"
        onError={handleAudioError}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleLocalFileUpload}
        className="hidden"
        aria-label="Cargar archivo de audio local"
      />

      <div className="border border-[#c5a059]/35 bg-[#110f14]/95 shadow-2xl shadow-black/80 backdrop-blur-md transition-all duration-200">
        {/* Compact Main Bar (Always visible, low mobile height) */}
        <div className="flex items-center gap-3 px-3.5 py-2.5">
          {/* Spinning Antique Vinyl Emblem */}
          <div className="relative shrink-0">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#c5a059]/60 bg-[#0a0a0c] ${
                isPlaying ? 'animate-vinyl' : ''
              }`}
            >
              <div className="h-6 w-6 rounded-full border border-[#3a2f2a] bg-gradient-to-tr from-[#181418] via-[#262026] to-[#121014] flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full bg-[#990000] border border-[#c5a059]" />
              </div>
            </div>
          </div>

          {/* Track Name & Mini Wave */}
          <div className="min-w-0 flex-1 pr-1">
            <p className="truncate text-xs font-semibold tracking-wide text-[#e8e6e3] max-w-[155px] sm:max-w-[190px]">
              {trackLabel}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <canvas
                ref={canvasRef}
                width={96}
                height={14}
                className="h-3.5 w-24"
                aria-hidden="true"
              />
              <span className="text-[11px] text-[#c5a059]/80 whitespace-nowrap">
                {audioMode === 'synth' ? 'Sintetizador' : 'Vinilo'}
              </span>
            </div>
          </div>

          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pausar música ambiental' : 'Reproducir música ambiental'}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#c5a059]/50 bg-[#660000] text-[#e8e6e3] transition-colors hover:bg-[#990000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a059]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>

          {/* Expand / Collapse Controls */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? 'Ocultar controles de volumen' : 'Mostrar controles de volumen'}
            aria-expanded={isExpanded}
            className="flex h-10 w-9 shrink-0 items-center justify-center border border-[#c5a059]/25 bg-[#17141a] text-[#c5a059] transition-colors hover:border-[#c5a059]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5a059]"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        {/* Expanded Volume & Local Audio Fallback Controls */}
        {isExpanded && (
          <div className="border-t border-[#c5a059]/20 px-3.5 py-3 space-y-3 bg-[#0d0b0f]">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                className="flex h-8 w-8 shrink-0 items-center justify-center text-[#c5a059] hover:text-[#e8e6e3] transition-colors"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Control de volumen"
                className="h-1.5 w-full cursor-pointer accent-[#990000]"
              />
              <span className="w-9 text-right text-xs tabular-nums text-[#e8e6e3]/75">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#c5a059]/15">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs text-[#c5a059] hover:text-[#e8e6e3] transition-colors whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Cargar MP3 local</span>
              </button>

              {audioMode !== 'synth' && (
                <button
                  type="button"
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    setAudioMode('synth');
                    setTrackLabel('Nocturno de Mystic Falls (Sintetizador)');
                    if (isPlaying) startDarkSynth();
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#e8e6e3]/70 hover:text-[#e8e6e3] transition-colors whitespace-nowrap"
                >
                  <Music className="h-3.5 w-3.5" />
                  <span>Usar sintetizador</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
