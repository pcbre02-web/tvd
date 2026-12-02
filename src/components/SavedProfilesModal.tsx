import React from 'react';
import { Eye, Trash2, X } from 'lucide-react';
import { SavedPsychProfile } from '../types/tvd';
import { CharacterIllustrationSVG, DiaryFrameCorners } from './GothicIllustrations';

interface SavedProfilesModalProps {
  isOpen: boolean;
  profiles: SavedPsychProfile[];
  onClose: () => void;
  onSelectProfile: (profile: SavedPsychProfile) => void;
  onDeleteProfile: (id: string) => void;
  onClearAll: () => void;
}

export const SavedProfilesModal: React.FC<SavedProfilesModalProps> = ({
  isOpen,
  profiles,
  onClose,
  onSelectProfile,
  onDeleteProfile,
  onClearAll
}) => {
  if (!isOpen) return null;

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-page-reveal relative w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-[#c5a059]/50 bg-[#110f14] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <DiaryFrameCorners />

        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#c5a059]/20">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c5a059]">
              Almacenamiento Local
            </p>
            <h2
              id="vault-modal-title"
              className="mt-1 text-2xl font-semibold text-[#e8e6e3]"
            >
              Perfiles Psicológicos Guardados
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="flex h-10 w-10 items-center justify-center border border-[#c5a059]/30 bg-[#18141a] text-[#e8e6e3]/80 hover:text-[#e8e6e3] hover:border-[#c5a059] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {profiles.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-base text-[#e8e6e3]/75">
              Aún no has guardado ningún perfil psicológico en este dispositivo.
            </p>
            <p className="text-sm text-[#e8e6e3]/55">
              Completa el test psicológico para archivar aquí tus resultados y poder revisarlos en
              cualquier momento.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {profiles.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#c5a059]/25 bg-[#0a0a0c]/85 p-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CharacterIllustrationSVG
                    characterId={item.characterId}
                    className="w-14 h-14 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#c5a059] truncate">
                      {item.userName} · {formatDate(item.createdAt)}
                    </p>
                    <h3 className="text-base font-semibold text-[#e8e6e3] truncate">
                      {item.characterName}
                    </h3>
                    <p className="text-xs text-[#e8e6e3]/65 truncate">{item.archetype}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectProfile(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#c5a059]/45 bg-[#18141a] text-[#e8e6e3] hover:bg-[#660000] transition-colors whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Abrir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteProfile(item.id)}
                    aria-label={`Eliminar perfil de ${item.userName}`}
                    className="inline-flex items-center justify-center h-9 w-9 border border-[#990000]/45 bg-[#140c0f] text-[#e8e6e3]/75 hover:bg-[#990000] hover:text-[#e8e6e3] transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-[#c5a059]/15 flex items-center justify-between">
              <span className="text-xs text-[#e8e6e3]/55">
                {profiles.length} {profiles.length === 1 ? 'expediente guardado' : 'expedientes guardados'}
              </span>
              <button
                type="button"
                onClick={onClearAll}
                className="text-xs text-[#e8e6e3]/65 hover:text-[#990000] transition-colors"
              >
                Borrar todo el historial
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
