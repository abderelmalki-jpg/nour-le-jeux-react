import React, { useMemo } from 'react';
import { BookOpen, ChevronRight, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { usePetitsQuizzes, useQuizzes } from '../../utils/startup';
import { PLAYER_LEVELS, strictLevelPool, usePlayerLevel } from '../../utils/playerLevel';
import { loadCompletedQuizIds } from '../../utils/quizLeaderboard';
import { ADVENTURES, ALL_THEMES, themePool, type ThematicChoice } from '../../data/adventures';
import { useT, DecorBackdrop, TopBar, StarsPill } from './ui';

interface ThematicScreenProps {
  stars: number;
  /** Thème choisi (étape 2) : géré par l'application, pour que le retour revienne à la liste des thèmes. */
  prefix: string | null;
  onPrefix: (prefix: string | null) => void;
  onBack: () => void;
  onOpenBonus: () => void;
  onStart: (choice: ThematicChoice) => void;
}

/** Quiz Thématique : on choisit un thème, puis son niveau (Enfant, Adulte, Étudiant ou Tout). */
export const ThematicScreen: React.FC<ThematicScreenProps> = ({ stars, prefix, onPrefix, onBack, onOpenBonus, onStart }) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const quizzes = useQuizzes(language);
  const petits = usePetitsQuizzes(language);
  const [current, setLevel] = usePlayerLevel();
  const completed = useMemo(() => new Set(loadCompletedQuizIds()), []);

  const themes = useMemo(
    () => ADVENTURES.map((a) => {
      const pool = themePool(a.prefix, quizzes);
      return { prefix: a.prefix, icon: a.icon, label: pool[0]?.category || a.title[language], count: pool.length, done: pool.filter((q) => completed.has(q.id)).length };
    }),
    [quizzes, completed, language]
  );

  const pool = useMemo(() => themePool(prefix || ALL_THEMES, [...quizzes, ...petits]), [prefix, quizzes, petits]);
  const doneOf = (list: { id: string }[]) => list.filter((q) => completed.has(q.id)).length;
  const levels = PLAYER_LEVELS.map((id) => ({ id, label: t.playerLevels[id], hint: t.playerLevelHints[id], list: strictLevelPool(pool, id) }))
    .filter((lvl) => lvl.list.length > 0);

  const title = <><BookOpen className="h-5 w-5" />{t.modeThematic}</>;
  const subCls = 'mt-auto pt-3 text-center text-base font-bold n-on-bg';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="bibliotheque" pos="50% 55%" />
      <div className="relative mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 pb-6 pt-4">

        {/* Étape 1 : le thème */}
        {!prefix && (
          <>
            <TopBar onBack={onBack} title={title} right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />} />
            <p className={subCls}>{t.chooseTheme}</p>
            <div className="mb-auto mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
              <button
                type="button"
                onClick={() => { soundManager.playSelect(); onPrefix(ALL_THEMES); }}
                className="n-card n-rise flex items-center gap-2 p-2 text-start cursor-pointer sm:gap-3 sm:p-3 transition-transform hover:-translate-y-0.5 active:translate-y-px"
              >
                <MedalBook />
                <span className="min-w-0">
                  <span className="block text-sm font-extrabold leading-tight sm:text-base">{t.allThemes}</span>
                  <span className="n-muted block text-xs font-bold tabular-nums">{t.learned(quizzes.filter((q) => completed.has(q.id)).length, quizzes.length)}</span>
                </span>
              </button>
              {themes.map((th, i) => (
                <button
                  key={th.prefix}
                  type="button"
                  onClick={() => { soundManager.playSelect(); onPrefix(th.prefix); }}
                  className="n-card n-rise flex items-center gap-2 p-2 text-start cursor-pointer sm:gap-3 sm:p-3 transition-transform hover:-translate-y-0.5 active:translate-y-px [animation-delay:60ms]"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#fff3cf] to-[#f6d58a] text-xl sm:h-11 sm:w-11 sm:text-2xl">{th.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold leading-tight sm:text-base">{th.label}</span>
                    <span className="n-muted block text-xs font-bold tabular-nums">{t.learned(th.done, th.count)}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Étape 2 : le niveau */}
        {prefix && (
          <>
            <TopBar onBack={() => { soundManager.playSelect(); onPrefix(null); }} title={title} right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />} />
            <p className={subCls}>{t.chooseLevel}</p>
            <p className="mt-1 text-center text-sm font-bold n-on-bg-gold">{prefix === ALL_THEMES ? t.allThemes : themes.find((th) => th.prefix === prefix)?.label}</p>
            <div className="mx-auto mb-auto mt-4 flex w-full max-w-md flex-col gap-3">
              {levels.map((lvl) => {
                const done = doneOf(lvl.list);
                const on = lvl.id === current;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => { soundManager.playSelect(); setLevel(lvl.id); onStart({ prefix, level: lvl.id }); }}
                    className={`n-card flex items-center gap-3 p-3.5 text-start transition-transform cursor-pointer hover:-translate-y-0.5 active:translate-y-px ${on ? 'ring-2 ring-[#f3a91f]' : ''}`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#ffe08a] to-[#f3a91f] text-[#4a2c05]">
                      <Play className="h-5 w-5 fill-current" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-extrabold leading-tight">{lvl.label}</span>
                      <span className="n-muted block text-xs font-bold">{lvl.hint} · {done}/{lvl.list.length}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#a2762c] rtl:-scale-x-100" />
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const MedalBook: React.FC = () => (
  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#cbb0f7] to-[#7746cf] text-white">
    <BookOpen className="h-5 w-5" />
  </span>
);
