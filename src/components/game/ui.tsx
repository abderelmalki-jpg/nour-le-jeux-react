import React from 'react';
import { ChevronLeft, Flame, Star, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { gameT } from '../../i18n/game';
import { soundManager } from '../../utils/audio';
import { PLAYER_LEVELS, usePlayerLevel } from '../../utils/playerLevel';
import decorMosqueeNuit from '../../assets/decors/mosquee-nuit.webp';
import decorArcheParchemin from '../../assets/decors/arche-parchemin.webp';
import decorSalleLecture from '../../assets/decors/salle-lecture.webp';
import decorCheminMosquee from '../../assets/decors/chemin-mosquee.webp';
import decorEsplanadePodium from '../../assets/decors/esplanade-podium.webp';
import decorArcheTapis from '../../assets/decors/arche-tapis.webp';
import decorEtoilePedestale from '../../assets/decors/etoile-pedestale.webp';
import decorTerrasseCroissant from '../../assets/decors/terrasse-croissant.webp';
import decorBibliotheque from '../../assets/decors/bibliotheque.webp';

/** Les huit décors du jeu : lieux sans âme (mosquées, jardins, objets), aucun être vivant. */
export const DECORS = {
  'mosquee-nuit': decorMosqueeNuit,
  'arche-parchemin': decorArcheParchemin,
  'salle-lecture': decorSalleLecture,
  'chemin-mosquee': decorCheminMosquee,
  'esplanade-podium': decorEsplanadePodium,
  'arche-tapis': decorArcheTapis,
  'etoile-pedestale': decorEtoilePedestale,
  'terrasse-croissant': decorTerrasseCroissant,
  bibliotheque: decorBibliotheque,
} as const;
export type DecorName = keyof typeof DECORS;

/** Textes de l'interface dans la langue en cours. */
export function useT() {
  const { language } = useLanguage();
  return gameT[language];
}

/** Fond plein écran : décor + voile de lisibilité + scintillement. */
export const DecorBackdrop: React.FC<{ name: DecorName; pos?: string; soft?: boolean; sparkle?: boolean }> = ({
  name,
  pos,
  soft,
  sparkle = true,
}) => (
  <>
    <img src={DECORS[name]} alt="" aria-hidden="true" draggable={false} className="n-decor" style={pos ? ({ '--decor-pos': pos } as React.CSSProperties) : undefined} />
    <div className={`n-veil${soft ? ' n-veil-soft' : ''}`} />
    {sparkle && <div className="n-sparkle" />}
  </>
);

/** Barre du haut : retour, titre, emplacement à droite (étoiles…). */
export const TopBar: React.FC<{ onBack?: () => void; title: React.ReactNode; right?: React.ReactNode }> = ({ onBack, title, right }) => {
  const t = useT();
  return (
    <div className="flex items-center justify-between gap-3">
      {onBack ? (
        <button type="button" className="n-icon-btn" aria-label={t.back} onClick={() => { soundManager.playSelect(); onBack(); }}>
          <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
        </button>
      ) : (
        <span className="w-11" />
      )}
      <span className="n-pill text-base sm:text-lg">{title}</span>
      {right || <span className="w-11" />}
    </div>
  );
};

/** Compteur d'étoiles, avec un bouton vers le bonus du jour (les étoiles se gagnent, jamais ne s'achètent). */
export const StarsPill: React.FC<{ stars: number; onMore?: () => void; label: string }> = ({ stars, onMore, label }) => (
  <span className="n-pill !py-1 !pe-1.5 gap-2">
    <Star className="h-5 w-5 fill-[#ffd23f] text-[#b86f0c]" />
    <span className="tabular-nums text-base">{stars.toLocaleString()}</span>
    {onMore && (
      <button
        type="button"
        onClick={() => { soundManager.playSelect(); onMore(); }}
        aria-label={label}
        title={label}
        className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-[#ffe08a] to-[#f3a91f] text-[#4a2c05] cursor-pointer shadow-[0_2px_0_#b86f0c] transition-transform hover:scale-105 active:translate-y-px"
      >
        <Star className="h-4 w-4" />
      </button>
    )}
  </span>
);

/** Série de jours : flamme allumée si on a déjà joué aujourd'hui, éteinte (à garder) sinon. Cachée à 0. */
export const StreakPill: React.FC<{ days: number; playedToday: boolean }> = ({ days, playedToday }) => {
  const t = useT();
  if (days < 1) return null;
  return (
    <span className="n-pill !py-1 gap-1.5" title={playedToday ? t.streakLabel(days) : t.streakAtRisk} aria-label={t.streakLabel(days)}>
      <Flame className={`h-5 w-5 ${playedToday ? 'fill-[#ff8a1f] text-[#ff5a1f]' : 'text-[#ffb98a] opacity-80'}`} />
      <span className="tabular-nums text-base">{days}</span>
    </span>
  );
};

export const Bar: React.FC<{ pct: number; className?: string; green?: boolean }> = ({ pct, className = '', green }) => (
  <div className={`n-bar${green ? ' n-bar-green' : ''} ${className}`}>
    <i style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
  </div>
);

/** Fenêtre modale sur fond assombri. */
export const ModalShell: React.FC<{ onClose: () => void; title: React.ReactNode; icon?: React.ReactNode; children: React.ReactNode; maxWidth?: string }> = ({
  onClose,
  title,
  icon,
  children,
  maxWidth = 'max-w-md',
}) => {
  const t = useT();
  return (
    <div className="n-modal-backdrop" role="dialog" aria-modal="true" onClick={() => onClose()}>
      <div className={`n-card n-modal ${maxWidth}`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-lg font-extrabold text-[#0a3d56]">
            {icon}
            {title}
          </span>
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onClose(); }}
            aria-label={t.close}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#d9c397] bg-white text-[#6b5230] cursor-pointer transition-colors hover:bg-[#fff3cf]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

/** Tête de carte en parchemin : gros médaillon rond, titre et sous-titre. */
export const Medal: React.FC<{ tone: 'gold' | 'green' | 'blue' | 'purple' | 'orange'; children: React.ReactNode; size?: string }> = ({ tone, children, size = 'h-14 w-14' }) => {
  const tones: Record<string, string> = {
    gold: 'from-[#ffe08a] to-[#f3a91f] text-[#4a2c05]',
    green: 'from-[#9be68f] to-[#43a648] text-[#0b3312]',
    blue: 'from-[#7fd8f7] to-[#0e8cc4] text-[#06364a]',
    purple: 'from-[#cbb0f7] to-[#7746cf] text-[#2c1458]',
    orange: 'from-[#ffd08a] to-[#ef8f12] text-[#5a2f04]',
  };
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-gradient-to-b shadow-[0_3px_8px_rgba(60,35,5,0.3)] ${tones[tone]}`}>
      {children}
    </span>
  );
};

/** Choix du niveau du joueur (Enfant, Adulte, Étudiant, Tout), le même dans chaque mode solo. */
export const LevelPicker: React.FC<{ className?: string; compact?: boolean }> = ({ className = '', compact }) => {
  const t = useT();
  const [level, setLevel] = usePlayerLevel();
  return (
    <div className={`n-card p-2.5 ${className}`} role="radiogroup" aria-label={t.yourLevel}>
      {!compact && <p className="mb-1.5 text-center text-sm font-extrabold text-[#0a3d56]">{t.yourLevel}</p>}
      <div className="grid grid-cols-4 gap-1.5">
        {PLAYER_LEVELS.map((lvl) => {
          const on = lvl === level;
          return (
            <button
              key={lvl}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => { if (!on) { soundManager.playSelect(); setLevel(lvl); } }}
              className={`rounded-xl border-2 px-1 py-2 text-center text-sm font-extrabold leading-tight transition-colors cursor-pointer ${
                on ? 'border-[#d9a032] bg-gradient-to-b from-[#ffe08a] to-[#f3a91f] text-[#4a2c05] shadow-sm' : 'border-[#e6d9bd] bg-white/80 text-[#0a3d56] hover:bg-white'
              }`}
            >
              {t.playerLevels[lvl]}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 text-center text-xs font-bold text-[#8a6d45]">{t.playerLevelHints[level]}</p>
    </div>
  );
};
