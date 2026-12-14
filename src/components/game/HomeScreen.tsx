import React from 'react';
import { House, Signpost, Trophy, BookOpen, ChartColumn, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { useT, DecorBackdrop, StarsPill } from './ui';
import { PlusInterestCard, showPlusInterest } from './PlusInterestCard';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';

export type GameMode = 'adventure' | 'challenge' | 'thematic' | 'path';

interface HomeScreenProps {
  stars: number;
  onMode: (mode: GameMode) => void;
  onOpenMultiplayer: () => void;
  onOpenSettings: () => void;
  onOpenBonus: () => void;
  onOpenLanding?: () => void;
}

const MODES: Array<{ id: GameMode; tile: string; icon: React.ReactNode }> = [
  { id: 'adventure', tile: 'n-tile-green', icon: <Signpost className="h-6 w-6" /> },
  { id: 'challenge', tile: 'n-tile-orange', icon: <Trophy className="h-6 w-6" /> },
  { id: 'thematic', tile: 'n-tile-purple', icon: <BookOpen className="h-6 w-6" /> },
  { id: 'path', tile: 'n-tile-blue', icon: <ChartColumn className="h-6 w-6" /> },
];

/** Accueil du jeu : « Bienvenue ! » et ses quatre modes, plus la partie en famille. */
export const HomeScreen: React.FC<HomeScreenProps> = ({ stars, onMode, onOpenMultiplayer, onOpenSettings, onOpenBonus, onOpenLanding }) => {
  const { isRtl } = useLanguage();
  const t = useT();
  const labels: Record<GameMode, [string, string]> = {
    adventure: [t.modeAdventure, t.modeAdventureSub],
    challenge: [t.modeChallenge, t.modeChallengeSub],
    thematic: [t.modeThematic, t.modeThematicSub],
    path: [t.modePath, t.modePathSub],
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="chemin-mosquee" pos="50% 45%" />

      <div className="relative mx-auto flex min-h-full w-full max-w-5xl flex-col px-4 pb-5 pt-4 sm:px-6">
        {/* Barre du haut : retour au site (web) et compteur d'étoiles */}
        <div className="flex items-center justify-between gap-3">
          {onOpenLanding ? (
            <button type="button" className="n-icon-btn" aria-label={t.site} onClick={() => { soundManager.playSelect(); onOpenLanding(); }}>
              <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
            </button>
          ) : (
            <button type="button" className="n-icon-btn" aria-label={t.settings} onClick={() => { soundManager.playSelect(); onOpenSettings(); }}>
              <Settings className="h-5 w-5" />
            </button>
          )}
          <StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4 lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Marque et partie en famille */}
          <div className="flex flex-col items-center gap-3 text-center n-rise">
            <img
              src={logoNour}
              alt={`${t.appName} — ${t.appSub}`}
              draggable={false}
              className="h-24 w-24 rounded-[2rem] ring-4 ring-[#f6c85a] shadow-[0_10px_30px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28"
            />
            <h1 className="text-4xl font-extrabold leading-tight n-on-bg sm:text-5xl">{t.welcome}</h1>
            <p className="max-w-xs text-base font-bold n-on-bg sm:max-w-sm sm:text-lg">{t.chooseMode}</p>

            <button
              type="button"
              onClick={() => { soundManager.playSelect(); onOpenMultiplayer(); }}
              className="n-tile n-tile-gold mt-2 !max-w-sm"
            >
              <span className="n-tile-icon"><House className="h-6 w-6" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-base leading-tight sm:text-lg">{t.playFamily}</span>
                <span className="block text-xs leading-snug opacity-85">{t.playFamilySub}</span>
              </span>
              <span className="n-tile-go"><ChevronRight className="h-4 w-4 rtl:-scale-x-100" /></span>
            </button>
          </div>

          {/* Les quatre modes */}
          <div className="grid w-full max-w-2xl grid-cols-2 gap-3 n-rise [animation-delay:90ms]">
            {MODES.map(({ id, tile, icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => { soundManager.playSelect(); onMode(id); }}
                className={`n-tile ${tile}`}
              >
                <span className="n-tile-icon">{icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-tight sm:text-base">{labels[id][0]}</span>
                  <span className="mt-0.5 block text-[11px] font-semibold leading-snug opacity-90 sm:text-xs">{labels[id][1]}</span>
                </span>
                <span className="n-tile-go"><ChevronRight className="h-4 w-4 rtl:-scale-x-100" /></span>
              </button>
            ))}
          </div>
        </div>

        {showPlusInterest() && (
          <div className="mb-3 flex justify-center">
            <PlusInterestCard className="[animation-delay:180ms]" />
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onOpenSettings(); }}
            className="n-pill !px-5 !py-2 cursor-pointer text-base transition-transform hover:scale-105 active:translate-y-px"
          >
            <Settings className="h-5 w-5" />
            {t.settings}
          </button>
        </div>
      </div>
    </div>
  );
};
