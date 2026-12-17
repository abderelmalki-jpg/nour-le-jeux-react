import React from 'react';
import { House, Signpost, Trophy, BookOpen, ChartColumn, Settings, ChevronLeft, ChevronRight, Download, Upload } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { useT, DecorBackdrop, StarsPill, StreakPill } from './ui';
import { loadQuizStreak } from '../../utils/quizLeaderboard';
import { PlusInterestCard, showPlusInterest } from './PlusInterestCard';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';

export type GameMode = 'adventure' | 'challenge' | 'thematic' | 'path';

interface HomeScreenProps {
  stars: number;
  onMode: (mode: GameMode) => void;
  onOpenMultiplayer: () => void;
  onOpenSettings: () => void;
  onOpenBonus: () => void;
  onOpenSaveLoad: (mode: 'save' | 'load') => void;
  onOpenLanding?: () => void;
}

const MODES: Array<{ id: GameMode | 'multiplayer'; tile: string; icon: React.ReactNode }> = [
  { id: 'multiplayer', tile: 'n-tile-green', icon: <House className="h-6 w-6" /> },
  { id: 'challenge', tile: 'n-tile-orange', icon: <Trophy className="h-6 w-6" /> },
  { id: 'thematic', tile: 'n-tile-purple', icon: <BookOpen className="h-6 w-6" /> },
  { id: 'path', tile: 'n-tile-blue', icon: <ChartColumn className="h-6 w-6" /> },
];

/** Accueil du jeu : « Bienvenue ! » et ses quatre modes, plus la partie en famille. */
export const HomeScreen: React.FC<HomeScreenProps> = ({ stars, onMode, onOpenMultiplayer, onOpenSettings, onOpenBonus, onOpenSaveLoad, onOpenLanding }) => {
  const { isRtl } = useLanguage();
  const t = useT();
  const streak = React.useMemo(() => {
    const s = loadQuizStreak();
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { current: s.current, playedToday: s.lastDate === today };
  }, [stars]);
  const labels: Record<GameMode | 'multiplayer', [string, string]> = {
    multiplayer: [t.playFamily, t.playFamilySub],
    adventure: [t.modeAdventure, t.modeAdventureSub],
    challenge: [t.modeChallenge, t.modeChallengeSub],
    thematic: [t.modeThematic, t.modeThematicSub],
    path: [t.modePath, t.modePathSub],
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="chemin-mosquee" pos="50% 45%" />

      {/* Bandeau défilant de rétention */}
      <div className="relative z-20 w-full overflow-hidden border-b-2 border-[#f6c85a] bg-[#fff8e3]/95 py-2 text-xs font-extrabold text-[#0a3d56] shadow-sm backdrop-blur-sm">
        <div
          className="flex w-max gap-12 whitespace-nowrap"
          style={{ animation: 'nour-marquee 24s linear infinite' }}
        >
          <span>⭐ Reviens chaque jour pour réclamer ton Bonus du jour</span>
          <span>📖 Découvre les 10 récits des prophètes en Mode Aventure</span>
          <span>🏠 Défie ta famille ou un ami en partie locale</span>
          <span>⭐ Reviens chaque jour pour réclamer ton Bonus du jour</span>
          <span>📖 Découvre les 10 récits des prophètes en Mode Aventure</span>
          <span>🏠 Défie ta famille ou un ami en partie locale</span>
        </div>
        <style>{`@keyframes nour-marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
      </div>

      <div className="relative mx-auto flex min-h-full w-full max-w-5xl flex-col px-4 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-4">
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
          <div className="flex items-center gap-2">
            <StreakPill days={streak.current} playedToday={streak.playedToday} />
            <StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-2 sm:gap-5 sm:py-4 lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Marque et partie en famille */}
          <div className="flex w-full flex-col items-center gap-3 n-rise">
            <div className="flex w-full max-w-sm items-center gap-3 sm:max-w-none sm:flex-col sm:text-center">
            <img
              src={logoNour}
              alt={`${t.appName} — ${t.appSub}`}
              draggable={false}
              className="h-16 w-16 shrink-0 rounded-[1.4rem] ring-4 ring-[#f6c85a] shadow-[0_10px_30px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28 sm:rounded-[2rem]"
            />
            <div className="min-w-0 flex-1 sm:flex-none">
            <h1 className="text-3xl font-extrabold leading-tight n-on-bg sm:text-5xl">{t.welcome}</h1>
            <p className="text-sm font-bold leading-snug n-on-bg sm:mx-auto sm:max-w-sm sm:text-lg">{t.chooseMode}</p>
            </div>
            </div>

            <button
              type="button"
              onClick={() => { soundManager.playSelect(); onMode('adventure'); }}
              className="n-tile n-tile-gold !max-w-sm"
            >
              <span className="n-tile-icon"><Signpost className="h-6 w-6" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-base leading-tight sm:text-lg">{t.modeAdventure}</span>
                <span className="block text-xs leading-snug opacity-85">{t.modeAdventureSub}</span>
              </span>
              <span className="n-tile-go"><ChevronRight className="h-4 w-4 rtl:-scale-x-100" /></span>
            </button>
          </div>

          {/* Les quatre modes */}
          <div className="grid w-full max-w-2xl grid-cols-2 gap-2.5 sm:gap-3 n-rise [animation-delay:90ms]">
            {MODES.map(({ id, tile, icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  if (id === 'multiplayer') onOpenMultiplayer();
                  else onMode(id);
                }}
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

        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onOpenSaveLoad('save'); }}
            className="n-pill !px-3 !py-1.5 cursor-pointer text-sm transition-transform hover:scale-105 active:translate-y-px sm:!px-4 sm:!py-2 sm:text-base"
          >
            <Download className="h-4 w-4 sm:h-5 sm:w-5" />
            {t.saveProgress}
          </button>
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onOpenSaveLoad('load'); }}
            className="n-pill !px-3 !py-1.5 cursor-pointer text-sm transition-transform hover:scale-105 active:translate-y-px sm:!px-4 sm:!py-2 sm:text-base"
          >
            <Upload className="h-4 w-4 sm:h-5 sm:w-5" />
            {t.loadProgress}
          </button>
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onOpenSettings(); }}
            className="n-pill !px-3 !py-1.5 cursor-pointer text-sm transition-transform hover:scale-105 active:translate-y-px sm:!px-5 sm:!py-2 sm:text-base"
          >
            <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            {t.settings}
          </button>
        </div>
      </div>
    </div>
  );
};
