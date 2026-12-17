import React, { useMemo, useRef, useState } from 'react';
import { Home, BookOpen, Check, X, Star, RotateCcw, House, Trophy } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { shuffleSeeded, SESSION_SHUFFLE_SEED } from '../../utils/quizShuffle';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { usePetitsQuizzes, useQuizzes } from '../../utils/startup';
import { levelPool, loadPlayerLevel } from '../../utils/playerLevel';
import {
  addStars, consumeJoker, levelStars, loadAdventureProgress, loadJokers, quizStars, recordAnswer, recordGame, saveLevelStars,
} from '../../utils/gamification';
import { refreshDailyReminder } from '../../utils/notifications';
import { saveCompletedQuizId, touchQuizStreak } from '../../utils/quizLeaderboard';
import { levelQuestions, themePool, thematicQuestions, ADVENTURES, type PlayConfig } from '../../data/adventures';
import { getProphetStory, PROPHET_STORIES } from '../../data/prophetStories';
import { useT, DecorBackdrop, Bar } from './ui';
import { Confetti, StarBurst, TreasureChest } from './celebrate';
import { announceRank, checkAchievementsNow, type RewardEvent } from '../../utils/rewards';
import { REWARD_EVENT } from '../../utils/gamification';
import type { RunRank } from '../../utils/ranking';

interface QuizPlayScreenProps {
  config: PlayConfig;
  /** La progression vient de changer (étoiles, étapes) : l'écran parent se rafraîchit. */
  onProgress: () => void;
  onExit: () => void;
  onReplay: () => void;
  /** La partie est terminée : elle ne demande plus de confirmation pour quitter. */
  onFinish?: () => void;
}

interface RunResult {
  correct: number;
  total: number;
  stars: number;
  stepStars: number;
  firstPass: boolean;
  rank: RunRank | null;
}

/**
 * Quiz de 10 questions, partagé par le Mode Aventure et le Quiz Thématique.
 * On choisit sa réponse puis on confirme : la bonne réponse, l'explication et la source s'affichent
 * avant de passer à la suite. La partie se termine par l'écran « Bravo ! ».
 */
export const QuizPlayScreen: React.FC<QuizPlayScreenProps> = ({ config, onProgress, onExit, onReplay, onFinish }) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const [seed] = useState(() => Math.random().toString(36).slice(2));
  const quizzes = useQuizzes(language);
  const petits = usePetitsQuizzes(language);

  const questions = useMemo(() => {
    if (config.mode === 'adventure') {
      const prophet = getProphetStory(config.adventureId);
      if (prophet) return prophet.questions;
      const adventure = ADVENTURES.find((a) => a.id === config.adventureId);
      if (!adventure) return [];
      const level = loadPlayerLevel();
      const themed = levelPool(themePool(adventure.prefix, quizzes), level);
      const source = themed.length > 0 ? themed : levelPool(quizzes, level);
      return levelQuestions(source, `${adventure.id}_${level}`, config.levelIndex);
    }
    return thematicQuestions(themePool(config.prefix, [...quizzes, ...petits]), config.prefix, config.level, seed);
  }, [config, quizzes, petits, seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hidden, setHidden] = useState<number[]>([]);
  const [jokers, setJokers] = useState(loadJokers);
  const [result, setResult] = useState<RunResult | null>(null);
  const correctRef = useRef(0);

  const q = questions[idx];
  const options = useMemo(() => {
    if (!q) return [];
    return shuffleSeeded(q.options.map((text, origIdx) => ({ text, origIdx })), `${q.id}_${SESSION_SHUFFLE_SEED}`);
  }, [q]);

  const confirm = () => {
    if (picked === null || !q || revealed) return;
    const ok = picked === q.correctIndex;
    setRevealed(true);
    touchQuizStreak();
    void refreshDailyReminder();
    recordAnswer(ok);
    if (ok) {
      correctRef.current += 1;
      setCorrectCount(correctRef.current);
      saveCompletedQuizId(q.id);
      soundManager.playQuizSuccess();
      haptics.success();
      setBurst((b) => b + 1);
    } else {
      soundManager.playSelect();
      haptics.wrong();
    }
  };

  const finish = () => {
    const correct = correctRef.current;
    const total = questions.length;
    const stars = quizStars(correct);
    let stepStars = 0;
    let firstPass = false;
    if (config.mode === 'adventure') {
      stepStars = levelStars(correct, total);
      const before = (loadAdventureProgress()[config.adventureId] || [])[config.levelIndex] || 0;
      firstPass = stepStars > 0 && before === 0;
      if (stepStars > 0) saveLevelStars(config.adventureId, config.levelIndex, stepStars);
    }
    const rank = announceRank('quiz', correct);
    addStars(stars);
    checkAchievementsNow();
    recordGame();
    if (correct * 2 >= total) soundManager.playQuizComplete();
    setResult({ correct, total, stars, stepStars, firstPass, rank });
    onFinish?.();
    onProgress();
  };

  /** Réaffiche le classement de cette partie (sans l'enregistrer une seconde fois). */
  const showRanking = () => {
    if (!result?.rank) return;
    soundManager.playSelect();
    window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail: { kind: 'rank', run: result.rank, replay: true } satisfies RewardEvent }));
  };

  const next = () => {
    soundManager.playSelect();
    if (idx < questions.length - 1) {
      setIdx(idx + 1);
      setPicked(null);
      setRevealed(false);
      setHidden([]);
    } else {
      finish();
    }
  };

  const useFifty = () => {
    if (revealed || hidden.length > 0 || jokers.fifty <= 0 || !q) return;
    const wrong = options.map((o) => o.origIdx).filter((i) => i !== q.correctIndex);
    setHidden(wrong.slice(0, 2));
    setJokers(consumeJoker('fifty')!);
    soundManager.playSelect();
    onProgress();
  };

  const optionState = (origIdx: number): 'right' | 'wrong' | 'dim' | undefined => {
    if (!revealed) return undefined;
    if (origIdx === q.correctIndex) return 'right';
    if (origIdx === picked) return 'wrong';
    return 'dim';
  };

  /* ── Écran de fin : « Bravo ! » ── */
  if (result) {
    const passed = result.correct * 2 >= result.total;
    const adventure = config.mode === 'adventure' ? ADVENTURES.find((a) => a.id === config.adventureId) : undefined;
    const prophetIdx = config.mode === 'adventure' ? PROPHET_STORIES.findIndex((p) => p.id === config.adventureId) : -1;
    const nextProphet = passed && prophetIdx >= 0 && prophetIdx + 1 < PROPHET_STORIES.length ? PROPHET_STORIES[prophetIdx + 1] : null;
    return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
        <DecorBackdrop name="esplanade-podium" pos="50% 74%" />
        <div className="n-scrim" />
        <Confetti burst={passed ? 1 : 0} count={90} />
        <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center gap-4 px-5 py-6 text-center">
          <Star className="n-glow h-28 w-28 fill-[#ffd23f] text-[#fff3b0] [stroke-width:1.5]" />
          <span className="n-ribbon n-rise">{passed ? t.bravo : t.retryTitle}</span>
          <TreasureChest points={result.stars} label={t.totalStars} />
          <p className="max-w-xs text-lg font-bold leading-snug n-on-bg">
            {(passed ? t.bravoSub : t.retrySub)(result.correct, result.total)}
          </p>
          {nextProphet && (
            <div className="n-rise flex flex-col items-center gap-2 rounded-2xl border-2 border-[#f6c85a] bg-[#0a3d56]/90 px-4 py-3 text-sm font-extrabold text-[#ffe9a8] shadow-lg">
              <span>Bravo ! Tu as débloqué {nextProphet.title}</span>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onExit();
                }}
                className="n-btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#0a3d56] shadow transition-transform hover:scale-105"
              >
                Lire {nextProphet.title} →
              </button>
            </div>
          )}

          <span className="n-pill !px-5 !py-2 text-xl n-rise [animation-delay:120ms]">
            <Star className="h-6 w-6 fill-[#ffd23f] text-[#b86f0c]" />
            {t.plusStars(result.stars)}
          </span>

          {adventure && (
            <div className="n-rise [animation-delay:180ms]">
              <div className="flex items-center justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <Star
                    key={i}
                    className={`h-9 w-9 ${i < result.stepStars ? 'fill-[#ffd23f] text-[#b86f0c]' : 'fill-[#0a3d56]/60 text-[#f6e2a6]/50'}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-sm font-bold n-on-bg-gold">
                {result.firstPass ? t.newBest : `${t.step(config.levelIndex + 1)} · ${t.stepStars} ${result.stepStars}/3`}
              </p>
            </div>
          )}

          {!passed && (
            <p className="max-w-xs text-sm font-bold n-on-bg">{t.needHint(Math.ceil(result.total / 2))}</p>
          )}

          <div className="mt-2 flex w-full max-w-xs flex-col gap-3 n-rise [animation-delay:240ms]">
            {result.rank && (
              <button type="button" onClick={showRanking} className="n-btn n-btn-gold w-full">
                <Trophy className="h-5 w-5" />
                {t.seeRanking}
              </button>
            )}
            <button type="button" onClick={() => { soundManager.playSelect(); onReplay(); }} className="n-btn n-btn-green w-full">
              <RotateCcw className="h-5 w-5" />
              {t.replay}
            </button>
            <button type="button" onClick={() => { soundManager.playSelect(); onExit(); }} className="n-btn n-btn-gold w-full">
              <House className="h-5 w-5" />
              {adventure ? t.backToAdventure : t.menu}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!q) {
    return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root">
        <DecorBackdrop name="salle-lecture" />
        <div className="relative flex min-h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="text-lg font-bold">{t.pathEmpty}</p>
          <button type="button" onClick={onExit} className="n-btn n-btn-gold">{t.back}</button>
        </div>
      </div>
    );
  }

  const isLast = idx === questions.length - 1;
  const heading = config.mode === 'adventure'
    ? `${t.modeAdventure} · ${t.step(config.levelIndex + 1)}`
    : t.modeThematic;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="salle-lecture" pos="50% 58%" />
      <Confetti burst={burst} count={36} mode="center" />
      <StarBurst burst={burst} />

      <div className="relative mx-auto flex h-full w-full max-w-xl flex-col px-4 pb-3 pt-3">
        {/* Barre du haut : accueil, progression, compteur */}
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" className="n-icon-btn" aria-label={t.home} onClick={() => { soundManager.playSelect(); onExit(); }}>
            <Home className="h-5 w-5" />
          </button>
          <Bar pct={((idx + (revealed ? 1 : 0)) / questions.length) * 100} className="flex-1" />
          <span className="n-pill !px-3 tabular-nums" dir="ltr">{idx + 1} / {questions.length}</span>
        </div>
        <p className="mt-1 shrink-0 text-center text-[11px] font-bold n-on-bg-gold">{heading}</p>

        {/* Carte de la question : la barre du bas reste visible, la carte défile à l'intérieur si besoin */}
        <div className="n-card relative mt-7 flex min-h-0 flex-1 flex-col">
          <span className="absolute -top-7 start-1/2 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-[3px] border-[#f6c85a] bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8] shadow-[0_4px_10px_rgba(2,22,36,0.4)] rtl:translate-x-1/2">
            <BookOpen className="h-6 w-6" />
          </span>
          <div className="min-h-0 flex-1 overflow-y-auto rounded-[17px] p-4 sm:p-5">
            <div className="my-auto flex min-h-full flex-col justify-center pb-2 pt-2">
              <p className="text-center text-[11px] font-bold uppercase tracking-wide text-[#a2762c]">{q.category}</p>
              <h2 className="mt-1 text-center text-lg font-extrabold leading-snug sm:text-xl">{q.question}</h2>
              {q.arabic && (
                <p className="font-amiri mx-auto mt-2 max-w-full rounded-xl border border-[#e3cd9f] bg-[#fff8e6] px-3 py-1 text-center text-lg leading-relaxed text-[#8c5a2b]">
                  {q.arabic}
                </p>
              )}

              {/* Jokers (style Qui veut gagner des millions) */}
              {!revealed && (
                <div className="my-3 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={useFifty}
                    disabled={hidden.length > 0 || jokers.fifty <= 0}
                    title={t.joker50Desc}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#f6c85a] bg-[#0a3d56] px-4 py-1.5 text-sm font-extrabold text-[#ffe9a8] shadow-md transition-transform hover:scale-105 disabled:opacity-40"
                  >
                    <span className="rounded-full bg-[#f6c85a] px-2 py-0.5 text-xs font-black text-[#0a3d56]">
                      50:50
                    </span>
                    <span>Aide</span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs tabular-nums">
                      ×{jokers.fifty}
                    </span>
                  </button>
                </div>
              )}

              <div className="mt-2 flex flex-col gap-2">
                {options
                  .filter(({ origIdx }) => !hidden.includes(origIdx))
                  .map(({ text, origIdx }) => {
                    const state = optionState(origIdx);
                    return (
                      <button
                        key={origIdx}
                        type="button"
                        data-selected={picked === origIdx && !revealed}
                        data-state={state}
                        disabled={revealed}
                        onClick={() => { soundManager.playSelect(); haptics.tap(); setPicked(origIdx); }}
                        className="n-option"
                      >
                        <span className="n-option-radio">
                          {state === 'right' && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                          {state === 'wrong' && <X className="h-3.5 w-3.5" strokeWidth={3.5} />}
                        </span>
                        <span className="min-w-0 flex-1">{text}</span>
                      </button>
                    );
                  })}
              </div>

              {/* Explication et source, une fois la réponse confirmée */}
              {revealed && (
                <div className="n-card-inset mt-2.5 p-2.5 n-rise">
                  <p className={`text-[13px] font-extrabold ${picked === q.correctIndex ? 'text-[#1f7a2b]' : 'text-[#b3361f]'}`}>
                    {picked === q.correctIndex ? t.correctTitle : t.wrongTitle}
                  </p>
                  {picked !== q.correctIndex && (
                    <p className="mt-0.5 text-[13px] font-bold text-[#1f7a2b]">
                      {t.answerLabel} {q.options[q.correctIndex]}
                    </p>
                  )}
                  <p className="mt-1 text-[13px] leading-snug">
                    <span className="font-extrabold text-[#a2762c]">{t.explainLabel} </span>
                    {q.explanation}
                  </p>
                  {q.hadithOrQuranRef && (
                    <p className="mt-1 rounded-lg bg-[#fff3cf] px-2 py-1 text-[11px] font-bold text-[#7a4603]">
                      {t.sourceLabel} {q.hadithOrQuranRef}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Barre du bas : toujours visible */}
        <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
          <button type="button" onClick={() => { soundManager.playSelect(); onExit(); }} className="n-btn n-btn-teal n-btn-sm">
            <Home className="h-4 w-4" />
            {t.back}
          </button>
          <button
            type="button"
            onClick={() => (revealed ? next() : confirm())}
            disabled={picked === null}
            className="n-btn n-btn-gold min-w-[46%]"
          >
            {revealed ? (isLast ? t.seeResult : t.next) : t.next}
            <span className="h-5 w-5 rounded-full bg-white/45 grid place-items-center text-[#4a2c05]">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
