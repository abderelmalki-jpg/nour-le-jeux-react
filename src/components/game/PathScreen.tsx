import React, { useMemo, useState } from 'react';
import { Star, Trophy, Check, House, Gift, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import {
  buildSnapshot, evaluateAchievements, getLevel, loadGames, loadMpGames, loadStars, loadTotals, type AchievementRow,
} from '../../utils/gamification';
import { loadCompletedQuizIds, loadPlayerStats, loadQuizStreak } from '../../utils/quizLeaderboard';
import { useT, DecorBackdrop, TopBar, StarsPill, Bar, Medal } from './ui';
import { AchievementsModal } from '../AchievementsModal';
import { DailyBonusModal } from '../DailyBonusModal';
import { pushStep, popStep } from '../../utils/backStack';

const TONES = ['gold', 'green', 'blue', 'purple', 'orange'] as const;

/** Mon Parcours : niveau et titre, statistiques, succès. Tout est enregistré sur l'appareil uniquement. */
export const PathScreen: React.FC<{ stars: number; onBack: () => void; onOpenBonus: () => void; onProgress: () => void }> = ({
  stars, onBack, onOpenBonus, onProgress,
}) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const level = useMemo(() => getLevel(stars), [stars]);
  const totals = useMemo(() => loadTotals(), [stars]);
  const games = useMemo(() => loadGames() + loadMpGames(), [stars]);
  const best = useMemo(() => loadPlayerStats().bestScore, [stars]);
  const rows: AchievementRow[] = useMemo(
    () => evaluateAchievements(buildSnapshot(loadPlayerStats(), loadCompletedQuizIds(), loadQuizStreak())),
    []
  );
  const [showAll, setShowAll] = useState(false);
  const [showBonus, setShowBonus] = useState(false);
  // Les fenêtres sont des étapes : le bouton retour les referme
  const openBonus = () => { pushStep(() => setShowBonus(false)); setShowBonus(true); };
  const openAll = () => { pushStep(() => setShowAll(false)); setShowAll(true); };
  const accuracy = totals.answered ? Math.round((totals.correct / totals.answered) * 100) : 0;
  const unlocked = rows.filter((r) => r.unlocked).length;
  // Les succès déblocqués d’abord, puis les plus proches de l’être, jusqu’à 12
  const shown = [...rows]
    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || b.current / b.goal - a.current / a.goal)
    .slice(0, 12);

  const stat = (icon: React.ReactNode, value: React.ReactNode, label: string) => (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="grid h-9 w-9 place-items-center text-xl">{icon}</span>
      <span className="text-lg font-extrabold leading-none tabular-nums">{value}</span>
      <span className="text-[11px] font-bold leading-tight text-[#8a6d45] sm:text-xs">{label}</span>
    </div>
  );

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root select-none">
      <div className="n-screen">
        <DecorBackdrop name="esplanade-podium" pos="50% 55%" />
        <div className="relative mx-auto flex min-h-full w-full max-w-lg flex-col gap-3 px-4 pb-6 pt-4">
          <TopBar onBack={onBack} title={<><Star className="h-5 w-5 fill-[#ffd23f] text-[#b86f0c]" />{t.modePath}</>} right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />} />

          {/* Niveau et titre */}
          <div className="n-card n-rise mt-auto p-4">
            <div className="flex items-center gap-3">
              <Medal tone="gold" size="h-16 w-16"><Star className="h-8 w-8 fill-[#fff3b0]" /></Medal>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-extrabold leading-tight">{t.level(level.level)}</p>
                <p className="text-xl font-extrabold leading-tight text-[#a2762c]">{level.title[language]}</p>
              </div>
            </div>
            <Bar pct={level.pct} className="mt-3" />
            <p className="mt-1.5 text-sm font-extrabold text-[#8a6d45] tabular-nums">{level.inLevel} / {level.need}</p>
          </div>

          {/* Statistiques */}
          <div className="n-card n-rise p-4 [animation-delay:80ms]">
            <h2 className="n-card-title">{t.myStats}</h2>
            <div className="mt-2 grid grid-cols-3 divide-x-2 divide-[#e3cd9f]">
              {stat('🏆', games, t.games)}
              {stat(<span className="grid h-9 w-9 place-items-center rounded-full bg-[#1f7a2b] text-white"><Check className="h-5 w-5" strokeWidth={3.5} /></span>, `${accuracy}%`, t.accuracy)}
              {stat(<Star className="h-7 w-7 fill-[#ffd23f] text-[#b86f0c]" />, stars.toLocaleString(language), t.totalStars)}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t-2 border-dashed border-[#e3cd9f] pt-3 text-center text-sm font-bold">
              <span className="flex items-center justify-center gap-1.5 text-[#6b5230]"><House className="h-4 w-4" />{t.familyGames} : <b className="tabular-nums">{loadMpGames()}</b></span>
              <span className="flex items-center justify-center gap-1.5 text-[#6b5230]"><Trophy className="h-4 w-4 text-[#c97c0c]" />{t.best} : <b className="tabular-nums">{best.toLocaleString(language)}</b></span>
            </div>
            <button
              type="button"
              onClick={() => { soundManager.playSelect(); openBonus(); }}
              className="n-btn n-btn-green n-btn-sm mt-3 w-full"
            >
              <Gift className="h-4 w-4" />
              {t.bonus}
            </button>
          </div>

          {/* Succès */}
          <div className="n-card n-rise mb-auto p-4 [animation-delay:160ms]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="n-card-title">{t.mySuccess}</h2>
              <button
                type="button"
                onClick={() => { soundManager.playSelect(); openAll(); }}
                className="cursor-pointer rounded-full border-2 border-[#d9c397] bg-white px-3 py-1 text-xs font-extrabold text-[#6b5230] transition-colors hover:bg-[#fff3cf]"
              >
                {t.seeAllSuccess}
              </button>
            </div>
            {unlocked === 0 ? (
              <p className="mt-3 rounded-xl bg-[#fff8e6] px-3 py-2.5 text-center text-sm font-bold text-[#8a6d45]">{t.pathEmpty}</p>
            ) : (
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {shown.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => { soundManager.playSelect(); openAll(); }}
                    className={`flex flex-col items-center gap-1 cursor-pointer${r.unlocked ? '' : ' opacity-45 grayscale'}`}
                    title={r.desc[language]}
                  >
                    <Medal tone={r.unlocked ? TONES[i % TONES.length] : 'gold'} size="h-11 w-11">
                      {r.unlocked ? <span className="text-xl">{r.icon}</span> : <Lock className="h-4 w-4" />}
                    </Medal>
                    <span className={`w-full truncate text-center text-[10px] font-bold leading-tight sm:text-[11px] ${r.unlocked ? 'text-[#3b2a14]' : 'text-[#b3a48a]'}`}>
                      {r.title[language]}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showBonus && <DailyBonusModal onClose={() => { popStep(); onProgress(); }} />}
      {showAll && <AchievementsModal rows={rows} onClose={() => popStep()} />}
    </div>
  );
};
