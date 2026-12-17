import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Cloud,
  Crown,
  Droplets,
  Leaf,
  Lock,
  Moon,
  Play,
  ScrollText,
  Ship,
  Sparkles,
  Star,
  Waves,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { loadAdventureProgress } from '../../utils/gamification';
import { PROPHET_STORIES, type ProphetStory } from '../../data/prophetStories';
import { useT, TopBar, StarsPill } from './ui';
import parcoursProphetesBg from '../../assets/parcours-prophetes.jpg';

interface AdventureScreenProps {
  stars: number;
  initialSelected?: string | null;
  onBack: () => void;
  onOpenBonus: () => void;
  onPlay: (adventureId: string, levelIndex: number) => void;
}

const OFFSETS = [0, -52, -72, -40, 24, 68, 44, -20, -56, 0];

const PROPHET_SYMBOLS: Record<string, { icon: React.ReactNode; bg: string; label: string }> = {
  'book-adam': {
    icon: <Cloud className="h-7 w-7 text-sky-700" />,
    bg: 'bg-sky-100 border-sky-300',
    label: 'Nuages',
  },
  'book-nuh': {
    icon: <Ship className="h-7 w-7 text-amber-800" />,
    bg: 'bg-amber-100 border-amber-300',
    label: 'Barque en bois',
  },
  'book-ibrahim': {
    icon: <span className="h-6 w-6 rounded-sm border-2 border-[#f6c85a] bg-[#1a1a1a] shadow-inner" />,
    bg: 'bg-stone-100 border-amber-400',
    label: 'La Kaaba',
  },
  'book-ismail': {
    icon: <Droplets className="h-7 w-7 text-cyan-700" />,
    bg: 'bg-cyan-100 border-cyan-300',
    label: 'Source de Zamzam',
  },
  'book-yusuf': {
    icon: <Sparkles className="h-7 w-7 text-indigo-700" />,
    bg: 'bg-indigo-100 border-indigo-300',
    label: 'Étoiles',
  },
  'book-musa': {
    icon: <Waves className="h-7 w-7 text-teal-700" />,
    bg: 'bg-teal-100 border-teal-300',
    label: 'La mer',
  },
  'book-dawud': {
    icon: <ScrollText className="h-7 w-7 text-emerald-800" />,
    bg: 'bg-emerald-100 border-emerald-300',
    label: 'Zabûr',
  },
  'book-sulayman': {
    icon: <Crown className="h-7 w-7 text-amber-700" />,
    bg: 'bg-yellow-100 border-yellow-400',
    label: 'Sagesse',
  },
  'book-isa': {
    icon: <Leaf className="h-7 w-7 text-green-700" />,
    bg: 'bg-green-100 border-green-300',
    label: 'Miséricorde',
  },
  'book-muhammad': {
    icon: <Moon className="h-7 w-7 text-[#0a3d56]" />,
    bg: 'bg-amber-50 border-[#f6c85a]',
    label: 'Lumière',
  },
};

/** Mode Histoire : parcours vertical façon Duolingo sur fond crème avec symboles des prophètes. */
export const AdventureScreen: React.FC<AdventureScreenProps> = ({
  stars,
  onBack,
  onOpenBonus,
  onPlay,
}) => {
  const { isRtl } = useLanguage();
  const t = useT();
  const prog = useMemo(() => loadAdventureProgress(), []);
  const [readingStory, setReadingStory] = useState<ProphetStory | null>(null);

  const isDone = (storyId: string) => (prog[storyId]?.[0] || 0) >= 1;
  const isUnlocked = (index: number) =>
    index === 0 || isDone(PROPHET_STORIES[index - 1].id);

  if (readingStory) {
    const sym = PROPHET_SYMBOLS[readingStory.id];
    return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${parcoursProphetesBg})` }}
        />
        <div className="relative mx-auto flex min-h-full w-full max-w-2xl flex-col px-4 pb-10 pt-4">
          <TopBar
            onBack={() => {
              soundManager.playSelect();
              setReadingStory(null);
            }}
            title={
              <>
                <BookOpen className="h-5 w-5" />
                {readingStory.title}
              </>
            }
            right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />}
          />

          <div className="n-card mt-4 p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#0a3d56]/15 pb-3">
              <div className="flex items-center gap-3">
                {sym && (
                  <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 ${sym.bg}`}>
                    {sym.icon}
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-extrabold text-[#0a3d56] sm:text-2xl">
                    {readingStory.title}
                  </h2>
                  <p className="n-muted text-xs font-bold sm:text-sm">
                    Lis le récit puis réponds au quiz pour débloquer le prophète suivant.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onPlay(readingStory.id, 0);
                }}
                className="n-btn-gold inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold shadow-md transition-transform hover:scale-105"
              >
                <Play className="h-4 w-4 fill-current" />
                Passer au quiz ({readingStory.questions.length} questions)
              </button>
            </div>

            <div className="space-y-6">
              {readingStory.chapters.map((ch) => (
                <section key={ch.id} className="space-y-3">
                  <h3 className="text-base font-extrabold text-[#0a3d56] sm:text-lg">
                    {ch.title}
                  </h3>
                  {ch.passages.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl bg-[#fdf8ee]/90 p-3.5 text-sm leading-relaxed text-[#143040] ring-1 ring-[#0a3d56]/10 sm:text-base"
                    >
                      <p>{p.text}</p>
                      {p.refs.length > 0 && (
                        <p className="mt-1.5 text-xs font-bold text-[#a2762c]">
                          Source : {p.refs.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0a3d56]/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  setReadingStory(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-[#0a3d56] hover:bg-[#0a3d56]/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour au parcours
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onPlay(readingStory.id, 0);
                }}
                className="n-btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold shadow-md transition-transform hover:scale-105 sm:text-base"
              >
                <Play className="h-4 w-4 fill-current" />
                Passer au quiz ({readingStory.questions.length} questions)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${parcoursProphetesBg})` }}
      />
      <div className="relative mx-auto flex min-h-full w-full max-w-2xl flex-col px-4 pb-10 pt-4">
        <TopBar
          onBack={onBack}
          title={
            <>
              <BookOpen className="h-5 w-5" />
              {t.modeAdventure}
            </>
          }
          right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />}
        />

        <p className="pt-3 text-center text-sm font-bold n-on-bg sm:text-base">
          Lis l’histoire de chaque prophète et réussis son quiz pour débloquer la suite
        </p>

        {/* Parcours vertical façon Duolingo */}
        <div className="relative mx-auto mt-6 flex w-full max-w-md flex-col items-center gap-7 pb-8">
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-12 top-8 w-1.5 rounded-full bg-[#d6c299]"
          />

          {PROPHET_STORIES.map((story, index) => {
            const open = isUnlocked(index);
            const done = isDone(story.id);
            const storyStars = prog[story.id]?.[0] || 0;
            const offset = OFFSETS[index % OFFSETS.length];
            const sym = PROPHET_SYMBOLS[story.id];

            return (
              <div
                key={story.id}
                style={{ transform: `translateX(${isRtl ? -offset : offset}px)` }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!open}
                    onClick={() => {
                      if (!open) return;
                      soundManager.playSelect();
                      setReadingStory(story);
                    }}
                    className={`group relative flex h-20 w-20 items-center justify-center rounded-full border-4 transition-transform duration-150 sm:h-24 sm:w-24 ${
                      done
                        ? 'border-[#f6c85a] bg-gradient-to-b from-[#2e9f61] to-[#1f7546] text-white shadow-[0_8px_0_#145230,0_12px_20px_rgba(0,0,0,0.18)] hover:scale-105 active:translate-y-1'
                        : open
                        ? 'border-[#fff2c2] bg-gradient-to-b from-[#f6c85a] to-[#d99316] text-[#0a3d56] shadow-[0_8px_0_#9e6507,0_12px_22px_rgba(217,147,22,0.35)] hover:scale-105 active:translate-y-1'
                        : 'cursor-not-allowed border-[#c9bda3] bg-[#e5dcc9] text-[#8a7f68] shadow-[0_6px_0_#bfb297]'
                    }`}
                  >
                    {done ? (
                      <Check className="h-9 w-9 stroke-[3]" />
                    ) : open ? (
                      <BookOpen className="h-8 w-8" />
                    ) : (
                      <Lock className="h-7 w-7" />
                    )}

                    <span className="absolute -left-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-[#0a3d56] text-xs font-extrabold text-[#f6c85a] ring-2 ring-[#f6c85a]">
                      {index + 1}
                    </span>

                    <span className="absolute -bottom-2.5 flex items-center gap-0.5 rounded-full bg-[#0a3d56] px-2 py-0.5 text-[11px] font-extrabold text-[#ffe9a8] ring-1 ring-[#f6c85a]/60 tabular-nums">
                      <Star className="h-3 w-3 fill-[#f6b52e] text-[#f6b52e]" />
                      {storyStars}/3
                    </span>
                  </button>

                  {sym && (
                    <div
                      title={sym.label}
                      className={`grid h-14 w-14 place-items-center rounded-2xl border-2 shadow-sm ${sym.bg} ${
                        !open ? 'opacity-55 grayscale' : ''
                      }`}
                    >
                      {sym.icon}
                    </div>
                  )}
                </div>

                <div className="mt-4 rounded-xl bg-white/85 px-3.5 py-1.5 text-center ring-1 ring-[#0a3d56]/15 shadow-sm">
                  <div className="text-sm font-extrabold text-[#0a3d56] sm:text-base">
                    {story.title}
                  </div>
                  <div className="text-[11px] font-semibold text-[#8c6520]">
                    {story.chapters.length} chapitres · {story.questions.length} questions
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
