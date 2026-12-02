import React from 'react';
import { CharacterId, RelicIconType } from '../types/tvd';

interface SVGProps {
  className?: string;
}

export const CrowSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Perched Crow in Victorian ink engraving style */}
    <path
      d="M20 96 C42 91, 78 90, 102 95"
      stroke="#c5a059"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.7"
    />
    <path
      d="M72 34 C76 23, 88 21, 95 27 L108 29 L96 34 C94 40, 88 44, 83 47 C84 62, 76 78, 60 86 L42 98 L33 96 L45 83 C36 77, 30 65, 34 52 C38 40, 56 36, 72 34 Z"
      fill="#151318"
      stroke="#c5a059"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Wing feather hatching */}
    <path
      d="M44 52 C56 50, 68 56, 75 68 M39 62 C52 60, 63 66, 68 77 M36 72 C47 72, 55 76, 59 84"
      stroke="#c5a059"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.75"
    />
    {/* Tail feathers */}
    <path
      d="M45 83 L22 103 M48 85 L29 105"
      stroke="#e8e6e3"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.65"
    />
    {/* Crimson eye */}
    <circle cx="88" cy="29" r="2.1" fill="#990000" stroke="#e8e6e3" strokeWidth="0.6" />
    {/* Claws */}
    <path
      d="M64 84 L62 93 M69 83 L71 92"
      stroke="#c5a059"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Subtle crescent behind crow */}
    <path
      d="M36 26 A18 18 0 1 0 56 44 A14 14 0 1 1 36 26 Z"
      stroke="#990000"
      strokeWidth="1.1"
      fill="#660000"
      fillOpacity="0.28"
    />
  </svg>
);

export const LapisRingSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ring band */}
    <ellipse
      cx="60"
      cy="68"
      rx="32"
      ry="28"
      stroke="#c5a059"
      strokeWidth="5.5"
      fill="none"
    />
    <ellipse
      cx="60"
      cy="68"
      rx="26"
      ry="22"
      stroke="#8d6f36"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    {/* Signet bezel */}
    <path
      d="M40 38 C40 24, 80 24, 80 38 L76 54 C68 58, 52 58, 44 54 Z"
      fill="#1b181d"
      stroke="#c5a059"
      strokeWidth="2"
    />
    {/* Lapis Lazuli stone */}
    <ellipse cx="60" cy="40" rx="14" ry="11" fill="#172c5e" stroke="#c5a059" strokeWidth="1.5" />
    {/* Engraved 'S' crest & gold pyrite flecks */}
    <path
      d="M64 34 C59 32, 54 35, 56 38 C58 41, 65 40, 64 44 C63 47, 56 47, 54 45"
      stroke="#e8e6e3"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="52" cy="37" r="0.9" fill="#c5a059" />
    <circle cx="68" cy="43" r="0.9" fill="#c5a059" />
    {/* Solar gleam rays */}
    <path
      d="M60 12 L60 19 M34 21 L39 26 M86 21 L81 26"
      stroke="#c5a059"
      strokeWidth="1.3"
      strokeLinecap="round"
      opacity="0.8"
    />
  </svg>
);

export const VervainSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Botanical herbarium stems */}
    <path
      d="M60 105 C60 80, 58 55, 60 22"
      stroke="#c5a059"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M60 78 C46 70, 35 60, 28 45 M60 66 C74 58, 85 48, 92 34"
      stroke="#c5a059"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Serrated vervain leaves */}
    <path
      d="M58 84 C44 86, 33 80, 29 70 C40 70, 51 74, 58 84 Z"
      fill="#1b241c"
      stroke="#c5a059"
      strokeWidth="1.2"
    />
    <path
      d="M62 72 C76 74, 87 68, 91 58 C80 58, 69 62, 62 72 Z"
      fill="#1b241c"
      stroke="#c5a059"
      strokeWidth="1.2"
    />
    {/* Tiny violet-crimson blossoms */}
    {[
      [60, 20],
      [54, 28],
      [66, 29],
      [28, 43],
      [34, 50],
      [92, 32],
      [86, 40],
      [60, 39]
    ].map(([cx, cy], idx) => (
      <g key={idx}>
        <circle cx={cx} cy={cy} r="4.2" fill="#4b1d52" stroke="#c5a059" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="1.4" fill="#e8e6e3" />
      </g>
    ))}
    {/* Ribbon bind */}
    <path
      d="M52 94 L68 94 M56 94 L49 104 M64 94 L71 104"
      stroke="#990000"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const WhiteOakStakeSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Diagonal hand-carved stake */}
    <path
      d="M89 19 L99 29 L41 87 L21 99 L33 79 Z"
      fill="#2a221d"
      stroke="#c5a059"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Wood grain & bevel lines */}
    <path
      d="M84 26 L36 74 M92 31 L43 80 M72 44 L54 62 M33 79 L41 87"
      stroke="#e8e6e3"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.65"
    />
    {/* Ash & blood tip */}
    <path
      d="M21 99 L33 79 L41 87 Z"
      fill="#660000"
      stroke="#c5a059"
      strokeWidth="1.1"
    />
    {/* Ember flecks around tip */}
    <circle cx="22" cy="82" r="1.5" fill="#990000" />
    <circle cx="38" cy="101" r="1.3" fill="#c5a059" />
    <circle cx="16" cy="92" r="1" fill="#e8e6e3" opacity="0.7" />
  </svg>
);

export const FangsSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Upper arch */}
    <path
      d="M22 36 C42 25, 78 25, 98 36"
      stroke="#c5a059"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Left & right fangs */}
    <path
      d="M32 34 L38 78 L46 33 Z"
      fill="#e8e6e3"
      stroke="#c5a059"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M74 33 L82 78 L88 34 Z"
      fill="#e8e6e3"
      stroke="#c5a059"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Center teeth */}
    <path
      d="M49 33 L49 46 C53 47, 57 47, 59 46 L59 32 M61 32 L61 46 C64 47, 68 47, 71 46 L71 33"
      stroke="#c5a059"
      strokeWidth="1.2"
      fill="#d5d1cb"
    />
    {/* Crimson blood drop */}
    <path
      d="M82 82 C82 82, 89 93, 89 98 A7 7 0 1 1 75 98 C75 93, 82 82, 82 82 Z"
      fill="#990000"
      stroke="#e8e6e3"
      strokeWidth="1"
    />
    <path
      d="M79 97 C79 99, 80 101, 82 101"
      stroke="#e8e6e3"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

export const GrimoireSVG: React.FC<SVGProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Leather cover */}
    <rect
      x="24"
      y="18"
      width="72"
      height="84"
      rx="4"
      fill="#1b1416"
      stroke="#c5a059"
      strokeWidth="1.8"
    />
    {/* Spine */}
    <path d="M35 18 L35 102" stroke="#c5a059" strokeWidth="1.5" />
    <path
      d="M24 34 L35 34 M24 60 L35 60 M24 86 L35 86"
      stroke="#c5a059"
      strokeWidth="1.4"
    />
    {/* Center seal / pentagram / triquetra */}
    <circle cx="65" cy="56" r="18" stroke="#c5a059" strokeWidth="1.3" />
    <polygon
      points="65,40 79,66 51,66"
      stroke="#990000"
      strokeWidth="1.3"
      fill="#660000"
      fillOpacity="0.3"
    />
    <polygon
      points="65,72 51,46 79,46"
      stroke="#c5a059"
      strokeWidth="1.1"
      fill="none"
    />
    {/* Corner brass clasps */}
    <path d="M88 18 L96 18 L96 26 M88 102 L96 102 L96 94" stroke="#c5a059" strokeWidth="2.2" />
  </svg>
);

export const RelicIcon: React.FC<{ type: RelicIconType; className?: string }> = ({
  type,
  className
}) => {
  switch (type) {
    case 'crow':
      return <CrowSVG className={className} />;
    case 'ring':
      return <LapisRingSVG className={className} />;
    case 'vervain':
      return <VervainSVG className={className} />;
    case 'stake':
      return <WhiteOakStakeSVG className={className} />;
    case 'fangs':
      return <FangsSVG className={className} />;
    case 'grimoire':
    default:
      return <GrimoireSVG className={className} />;
  }
};

export const BloodVialSVG: React.FC<{ intact: boolean; className?: string }> = ({
  intact,
  className = 'w-8 h-10'
}) => (
  <svg
    viewBox="0 0 48 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Cork & neck */}
    <rect x="19" y="5" width="10" height="7" rx="1.5" fill="#8c6b43" stroke="#c5a059" strokeWidth="1" />
    <path
      d="M17 12 L31 12 M20 12 L20 20 L12 31 L12 52 C12 55.5 14.5 58 18 58 L30 58 C33.5 58 36 55.5 36 52 L36 31 L28 20 L28 12"
      stroke={intact ? '#c5a059' : '#524b4e'}
      strokeWidth="1.5"
      fill={intact ? '#1a1214' : '#111012'}
    />
    {intact ? (
      <>
        <path
          d="M14 34 C19 32, 29 36, 34 34 L34 52 C34 54.5 32.2 56 30 56 L18 56 C15.8 56 14 54.5 14 52 Z"
          fill="#990000"
        />
        <path d="M17 37 L17 50" stroke="#e8e6e3" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />
      </>
    ) : (
      /* Shattered glass crack */
      <path
        d="M16 28 L24 37 L19 45 L28 53"
        stroke="#660000"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

export const DiaryFrameCorners: React.FC = () => (
  <>
    {/* Top-Left filigree */}
    <svg
      viewBox="0 0 48 48"
      className="pointer-events-none absolute top-2 left-2 w-8 h-8 text-[#c5a059]/60"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 44 L4 4 L44 4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 18 C12 18, 18 12, 18 4" stroke="currentColor" strokeWidth="1" />
      <circle cx="9" cy="9" r="1.5" fill="currentColor" />
    </svg>
    {/* Top-Right filigree */}
    <svg
      viewBox="0 0 48 48"
      className="pointer-events-none absolute top-2 right-2 w-8 h-8 text-[#c5a059]/60"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 4 L44 4 L44 44" stroke="currentColor" strokeWidth="1.4" />
      <path d="M30 4 C30 12, 36 18, 44 18" stroke="currentColor" strokeWidth="1" />
      <circle cx="39" cy="9" r="1.5" fill="currentColor" />
    </svg>
    {/* Bottom-Left filigree */}
    <svg
      viewBox="0 0 48 48"
      className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 text-[#c5a059]/60"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 4 L4 44 L44 44" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 30 C12 30, 18 36, 18 44" stroke="currentColor" strokeWidth="1" />
      <circle cx="9" cy="39" r="1.5" fill="currentColor" />
    </svg>
    {/* Bottom-Right filigree */}
    <svg
      viewBox="0 0 48 48"
      className="pointer-events-none absolute bottom-2 right-2 w-8 h-8 text-[#c5a059]/60"
      fill="none"
      aria-hidden="true"
    >
      <path d="M44 4 L44 44 L4 44" stroke="currentColor" strokeWidth="1.4" />
      <path d="M30 44 C30 36, 36 30, 44 30" stroke="currentColor" strokeWidth="1" />
      <circle cx="39" cy="39" r="1.5" fill="currentColor" />
    </svg>
  </>
);

export const CharacterIllustrationSVG: React.FC<{
  characterId: CharacterId;
  className?: string;
}> = ({ characterId, className = 'w-44 h-44' }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ornate Gothic Medallion Frame */}
      <circle cx="100" cy="100" r="92" fill="#0f0d12" stroke="#c5a059" strokeWidth="1.6" />
      <circle
        cx="100"
        cy="100"
        r="83"
        stroke="#c5a059"
        strokeWidth="0.9"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      <circle cx="100" cy="100" r="76" stroke="#660000" strokeWidth="2.5" opacity="0.65" />

      {characterId === 'damon' && (
        <g>
          {/* Crow wings + bourbon crystal glass + lapis crest */}
          <path
            d="M42 128 C52 94, 72 78, 100 72 C128 78, 148 94, 158 128 C134 114, 118 118, 100 132 C82 118, 66 114, 42 128 Z"
            fill="#1a161c"
            stroke="#c5a059"
            strokeWidth="1.6"
          />
          <path
            d="M84 56 C88 42, 106 40, 114 48 L128 50 L114 57 C110 68, 102 74, 100 84 C92 75, 84 68, 84 56 Z"
            fill="#110f14"
            stroke="#e8e6e3"
            strokeWidth="1.4"
          />
          <circle cx="108" cy="50" r="2.2" fill="#990000" />
          {/* Lapis Signet Ring below */}
          <ellipse cx="100" cy="144" rx="18" ry="13" stroke="#c5a059" strokeWidth="3.2" />
          <ellipse cx="100" cy="133" rx="9" ry="7" fill="#172c5e" stroke="#c5a059" strokeWidth="1.4" />
          <path d="M97 131 C100 129, 104 132, 100 135 C97 137, 103 137, 102 139" stroke="#e8e6e3" strokeWidth="1.2" />
        </g>
      )}

      {characterId === 'stefan' && (
        <g>
          {/* Open Diary of 1864 + Quill + Vervain Sprig */}
          <path
            d="M46 66 C66 60, 86 64, 100 74 C114 64, 134 60, 154 66 L154 134 C134 128, 114 132, 100 142 C86 132, 66 128, 46 134 Z"
            fill="#1d181a"
            stroke="#c5a059"
            strokeWidth="1.8"
          />
          <path d="M100 74 L100 142" stroke="#c5a059" strokeWidth="1.4" />
          {/* Diary lines */}
          <path
            d="M58 82 L88 84 M58 94 L88 96 M58 106 L88 108 M112 84 L142 82 M112 96 L142 94"
            stroke="#e8e6e3"
            strokeWidth="1"
            opacity="0.55"
          />
          {/* Feather Quill */}
          <path
            d="M112 112 L146 44 C132 48, 120 62, 114 84 Z"
            fill="#282226"
            stroke="#c5a059"
            strokeWidth="1.4"
          />
          <path d="M104 122 L114 108" stroke="#990000" strokeWidth="2" strokeLinecap="round" />
          {/* Wax seal */}
          <circle cx="100" cy="152" r="8" fill="#660000" stroke="#c5a059" strokeWidth="1.2" />
        </g>
      )}

      {characterId === 'elena' && (
        <g>
          {/* Vervain Locket Necklace + Crescent & White Rose */}
          <path
            d="M64 36 C78 68, 88 80, 100 84 C112 80, 122 68, 136 36"
            stroke="#c5a059"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
          <ellipse cx="100" cy="110" rx="26" ry="30" fill="#23181b" stroke="#c5a059" strokeWidth="2.4" />
          <ellipse cx="100" cy="110" rx="18" ry="22" fill="#660000" fillOpacity="0.45" stroke="#c5a059" strokeWidth="1" />
          {/* Delicate engraved rose inside locket */}
          <circle cx="100" cy="110" r="8" stroke="#e8e6e3" strokeWidth="1.2" />
          <path
            d="M95 110 C95 104, 105 104, 105 110 C105 115, 97 116, 97 110"
            stroke="#c5a059"
            strokeWidth="1.2"
          />
          <path d="M100 132 L100 156" stroke="#c5a059" strokeWidth="1.2" />
          <path d="M90 144 C95 140, 100 144, 100 148 C100 144, 105 140, 110 144" stroke="#e8e6e3" strokeWidth="1.2" />
        </g>
      )}

      {characterId === 'klaus' && (
        <g>
          {/* Crowned Wolf + White Oak Ash Dagger */}
          <path
            d="M72 52 L84 38 L100 50 L116 38 L128 52 L124 66 L76 66 Z"
            fill="#2b2116"
            stroke="#c5a059"
            strokeWidth="1.8"
          />
          {/* Stylized geometric wolf head */}
          <path
            d="M68 74 L82 90 L76 116 L100 138 L124 116 L118 90 L132 74 L112 82 L100 76 L88 82 Z"
            fill="#1b181d"
            stroke="#e8e6e3"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="89" cy="100" r="2.5" fill="#c5a059" />
          <circle cx="111" cy="100" r="2.5" fill="#c5a059" />
          {/* Crossed dagger behind */}
          <path d="M52 148 L148 52" stroke="#990000" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M52 52 L148 148" stroke="#c5a059" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
        </g>
      )}

      {characterId === 'bonnie' && (
        <g>
          {/* Bennett Grimoire Star + Twin Candles + Arcane Flame */}
          <circle cx="100" cy="100" r="44" stroke="#c5a059" strokeWidth="1.5" />
          <polygon
            points="100,56 111,86 142,86 117,104 126,134 100,116 74,134 83,104 58,86 89,86"
            fill="#660000"
            fillOpacity="0.35"
            stroke="#c5a059"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="100" r="10" fill="#0f0d12" stroke="#e8e6e3" strokeWidth="1.4" />
          {/* Flame above */}
          <path
            d="M100 32 C108 44, 108 52, 100 56 C92 52, 92 44, 100 32 Z"
            fill="#990000"
            stroke="#c5a059"
            strokeWidth="1.2"
          />
          {/* Subtle rune marks */}
          <path d="M54 148 L146 148" stroke="#c5a059" strokeWidth="1.2" opacity="0.7" />
        </g>
      )}

      {characterId === 'katherine' && (
        <g>
          {/* Broken 1492 Victorian Cameo + Venetian Masquerade Mask */}
          <ellipse cx="100" cy="98" rx="34" ry="44" fill="#1e171b" stroke="#c5a059" strokeWidth="2" />
          <ellipse cx="100" cy="98" rx="26" ry="35" fill="#660000" fillOpacity="0.38" stroke="#c5a059" strokeWidth="1" />
          {/* Cameo silhouette profile */}
          <path
            d="M96 74 C107 74, 113 84, 110 96 C108 103, 103 108, 106 122 L88 122 C91 110, 88 102, 88 92 C88 80, 92 74, 96 74 Z"
            fill="#e8e6e3"
            opacity="0.9"
          />
          {/* Dramatic fracture across the cameo */}
          <path
            d="M78 66 L98 92 L92 106 L120 132"
            stroke="#0a0a0c"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M78 66 L98 92 L92 106 L120 132"
            stroke="#990000"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      )}

      {characterId === 'caroline' && (
        <g>
          {/* Miss Mystic Falls Tiara + Hourglass + Oak Stake */}
          <path
            d="M60 92 L72 64 L88 80 L100 54 L112 80 L128 64 L140 92 Z"
            fill="#1c191f"
            stroke="#c5a059"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="54" r="3" fill="#e8e6e3" />
          <circle cx="72" cy="64" r="2.2" fill="#c5a059" />
          <circle cx="128" cy="64" r="2.2" fill="#c5a059" />
          {/* Precision Hourglass below */}
          <path
            d="M84 104 L116 104 L102 124 L116 144 L84 144 L98 124 Z"
            fill="#660000"
            fillOpacity="0.35"
            stroke="#e8e6e3"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M80 104 L120 104 M80 144 L120 144" stroke="#c5a059" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
