import React, { useMemo, useRef, useState } from 'react';
import { BookOpen, Lock, Star, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { adventureStars, loadAdventureProgress } from '../../utils/gamification';
import {
  ADVENTURES, ADVENTURE_MAX_STARS, LEVELS_PER_ADVENTURE, isAdventureComplete, nextLevelIndex,
} from '../../data/adventures';
import { useT, DecorBackdrop, TopBar, StarsPill, DECORS, Medal, LevelPicker } from './ui';

interface AdventureScreenProps {
  stars: number;
  /** Aventure affichée en détail à l'ouverture. */
  initialSelected?: string | null;
  onBack: () => void;
  onOpenBonus: () => void;
  onPlay: (adventureId: string, levelIndex: number) => void;
}

/** Mode Aventure : chaque thème est une aventure de 5 étapes, la suivante se débloque en terminant la précédente. */
export const AdventureScreen: React.FC<AdventureScreenProps> = ({ stars, initialSelected, onBack, onOpenBonus, onPlay }) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const prog = useMemo(() => loadAdventureProgress(), []);
  const [selectedId, setSelectedId] = useState<string>(initialSelected && ADVENTURES.some((a) => a.id === initialSelected) ? initialSelected : ADVENTURES[0].id);
  const detailRef = useRef<HTMLDivElement>(null);

  const unlocked = (index: number) => index === 0 || isAdventureComplete(prog[ADVENTURES[index - 1].id]);
  const selected = ADVENTURES.find((a) => a.id === selectedId) || ADVENTURES[0];
  const selectedIndex = ADVENTURES.indexOf(selected);
  const levels = prog[selected.id] || [];
  const total = adventureStars(prog, selected.id);
  const complete = isAdventureComplete(levels);
  const nextIndex = nextLevelIndex(levels);
  const levelUnlocked = (i: number) => i === 0 || (levels[i - 1] || 0) >= 1;

  const pick = (id: string, index: number) => {
    if (!unlocked(index)) return;
    soundManager.playSelect();
    setSelectedId(id);
    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="chemin-mosquee" pos="50% 52%" />

      <div className="relative mx-auto flex min-h-full w-full max-w-4xl flex-col px-4 pb-6 pt-4">
        <TopBar
          onBack={onBack}
          title={<><BookOpen className="h-5 w-5" />{t.modeAdventure}</>}
          right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />}
        />
        <LevelPicker className="mx-auto mt-auto w-full max-w-md" />
        <p className="pt-3 text-center text-base font-bold n-on-bg">{t.chooseAdventure}</p>

        {/* Cartes des aventures */}
        <div className="mt-3 grid grid-cols-3 gap-3 sm:gap-4">
          {ADVENTURES.map((a, index) => {
            const open = unlocked(index);
            const done = isAdventureComplete(prog[a.id]);
            return (
              <button
                key={a.id}
                type="button"
                data-selected={a.id === selected.id}
                data-locked={!open}
                disabled={!open}
                onClick={() => pick(a.id, index)}
                className="n-adv flex flex-col"
              >
                <span className="n-adv-art block" style={{ backgroundImage: `url(${DECORS[a.decor as keyof typeof DECORS]})` }}>
                  {!open && (
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0a3d56]/85 text-[#ffe9a8] ring-2 ring-[#f6c85a]"><Lock className="h-5 w-5" /></span>
                    </span>
                  )}
                </span>
                <span className="block px-1.5 pb-2 pt-1.5">
                  <span className="block truncate text-sm font-extrabold sm:text-base">{a.title[language]}</span>
                  <span className="n-muted hidden truncate text-[11px] font-bold sm:block">{a.gloss[language]}</span>
                  <span className="mt-0.5 flex items-center justify-center gap-1 text-xs font-extrabold text-[#a2762c] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#f6b52e] text-[#b86f0c]" />
                    {adventureStars(prog, a.id)}/{ADVENTURE_MAX_STARS}
                    {done && ' ✓'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Détail de l'aventure choisie */}
        <div ref={detailRef} className="n-card n-rise mb-auto mt-4 p-4">
          <div className="flex items-center gap-3">
            <Medal tone={['green', 'blue', 'purple', 'orange'][selectedIndex % 4]}><span className="text-2xl">{selected.icon}</span></Medal>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-extrabold leading-tight">{selected.title[language]}</h2>
              <p className="n-muted text-sm font-bold">{selected.gloss[language]}</p>
            </div>
            <span className="n-pill !px-3 text-sm tabular-nums">
              <Star className="h-4 w-4 fill-[#ffd23f] text-[#b86f0c]" />
              {total}/{ADVENTURE_MAX_STARS}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-center">
            {Array.from({ length: LEVELS_PER_ADVENTURE }, (_, i) => {
              const open = levelUnlocked(i);
              const earned = levels[i] || 0;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <span className={`h-1.5 w-4 rounded-full sm:w-8 ${open ? 'bg-[#f6c85a]' : 'bg-[#e3cd9f]'}`} />}
                  <button
                    type="button"
                    className="n-step"
                    data-locked={!open}
                    data-done={earned > 0}
                    aria-label={t.step(i + 1)}
                    title={t.step(i + 1)}
                    onClick={() => { if (open) { soundManager.playSelect(); onPlay(selected.id, i); } }}
                  >
                    {earned > 0 ? <Star className="h-5 w-5 fill-current" /> : !open ? <Lock className="h-5 w-5" /> : i + 1}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
          <p className="mt-1.5 text-center text-xs font-bold text-[#8a6d45]">{t.stepStars} : {total}/{ADVENTURE_MAX_STARS}</p>

          {complete ? (
            <p className="mt-3 rounded-xl bg-[#e6f7e4] px-3 py-2 text-center text-sm font-extrabold text-[#1f7a2b] n-rise">{t.adventureDone}</p>
          ) : (
            <button
              type="button"
              onClick={() => { soundManager.playSelect(); onPlay(selected.id, nextIndex); }}
              className="n-btn n-btn-gold mt-3 w-full text-lg"
            >
              {total > 0 ? t.resumeAdventure : t.startAdventure}
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
