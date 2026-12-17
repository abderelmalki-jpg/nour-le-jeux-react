import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Home, Trophy, RotateCcw, House, Flame, Lock, Share2, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { LocalizedIslamicQuizQuestion } from '../../i18n/islamicQuizzesTranslations';
import { usePetitsQuizzes, useQuizzes } from '../../utils/startup';
import { levelPool, loadPlayerLevel } from '../../utils/playerLevel';
import { shuffleSeeded, SESSION_SHUFFLE_SEED } from '../../utils/quizShuffle';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { addStars, consumeJoker, loadJokers, recordAnswer, recordGame } from '../../utils/gamification';
import { recordPlayerGame, saveCompletedQuizId, submitLeaderboardScore, touchQuizStreak } from '../../utils/quizLeaderboard';
import { loadPseudo, savePseudoName } from '../../utils/settings';
import { useT, DecorBackdrop, TopBar, StarsPill, Bar, Medal, LevelPicker } from './ui';
import { Confetti, StarBurst, TreasureChest } from './celebrate';
import { announceRank, checkAchievementsNow } from '../../utils/rewards';
import { refreshDailyReminder } from '../../utils/notifications';
import { setTopGuard } from '../../utils/backStack';

type Phase = 'setup' | 'playing' | 'finished';

const DURATION_SEC = 120; // 2:00
const SPEED_WINDOW_MS = 12000;
const MIN_PTS = 200;
const MAX_PTS = 1000;
const WRONG_PTS = 400;

const formatClock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

interface Summary {
  score: number;
  correct: number;
  total: number;
  stars: number;
  record: boolean;
  best: number;
}

/** Défis Rapides : 2 minutes, un maximum de questions, des points selon la rapidité. */
export const ChallengeScreen: React.FC<{ stars: number; onExit: () => void; onOpenBonus: () => void; onProgress: () => void }> = ({
  stars, onExit, onOpenBonus, onProgress,
}) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const quizzes = useQuizzes(language);
  const petits = usePetitsQuizzes(language);
  const [phase, setPhase] = useState<Phase>('setup');
  const [pseudo, setPseudo] = useState<string>(loadPseudo);
  const [timeLeft, setTimeLeft] = useState(DURATION_SEC);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [combo, setCombo] = useState(0);
  const [burst, setBurst] = useState(0);
  const [deck, setDeck] = useState<LocalizedIslamicQuizQuestion[]>([]);
  const [cursor, setCursor] = useState(0);
  const [feedback, setFeedback] = useState<{ delta: number; isRight: boolean; chosen: number } | null>(null);
  const [hidden, setHidden] = useState<number[]>([]);
  const [jokers, setJokers] = useState(loadJokers);
  const [summary, setSummary] = useState<Summary | null>(null);
  const questionStart = useRef(Date.now());
  const finishedRef = useRef(false);

  const q = deck[cursor % Math.max(1, deck.length)];
  const options = useMemo(() => {
    if (!q) return [];
    return shuffleSeeded(q.options.map((text, origIdx) => ({ text, origIdx })), `defi_${q.id}_${cursor}_${SESSION_SHUFFLE_SEED}`);
  }, [q, cursor]);

  const start = () => {
    soundManager.playSelect();
    savePseudoName(pseudo);
    setDeck(shuffleSeeded(levelPool([...quizzes, ...petits], loadPlayerLevel()), `defi_deck_${Date.now()}`));
    setCursor(0); setScore(0); setCorrect(0); setTotal(0); setCombo(0);
    setFeedback(null); setHidden([]); setSummary(null);
    setTimeLeft(DURATION_SEC);
    finishedRef.current = false;
    questionStart.current = Date.now();
    setTopGuard(true); // défi en cours : le retour demande confirmation
    setPhase('playing');
  };

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setTopGuard(false);
    soundManager.playQuizComplete();
    const name = pseudo.trim();
    const res = recordPlayerGame(name, score, correct, total);
    const earned = Math.floor(score / 200);
    announceRank('defi', score);
    addStars(earned);
    checkAchievementsNow();
    recordGame();
    touchQuizStreak();
    void refreshDailyReminder();
    setSummary({ score, correct, total, stars: earned, record: res.isNewRecord && score > 0, best: res.stats.bestScore });
    setPhase('finished');
    void submitLeaderboardScore({ pseudo: name, score, correct, total, lang: language });
    onProgress();
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      finish();
      return;
    }
    const id = setTimeout(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft]);

  const answer = (origIdx: number) => {
    if (feedback || !q || timeLeft <= 0) return;
    const elapsed = Date.now() - questionStart.current;
    const right = origIdx === q.correctIndex;
    setTotal((n) => n + 1);
    recordAnswer(right);
    if (right) {
      soundManager.playQuizSuccess();
      haptics.success();
      setBurst((b) => b + 1);
      saveCompletedQuizId(q.id);
      const ratio = Math.max(0, 1 - elapsed / SPEED_WINDOW_MS);
      const base = Math.round(MIN_PTS + ratio * (MAX_PTS - MIN_PTS));
      const nextCombo = combo + 1;
      const gained = Math.min(MAX_PTS, base + (nextCombo >= 3 ? Math.min(250, (nextCombo - 2) * 75) : 0));
      setScore((s) => s + gained);
      setCorrect((c) => c + 1);
      setCombo(nextCombo);
      setFeedback({ delta: gained, isRight: true, chosen: origIdx });
    } else {
      soundManager.playSelect();
      haptics.wrong();
      setScore((s) => Math.max(0, s - WRONG_PTS));
      setCombo(0);
      setFeedback({ delta: -WRONG_PTS, isRight: false, chosen: origIdx });
    }
    setTimeout(() => {
      setFeedback(null);
      setCursor((c) => c + 1);
      setHidden([]);
      questionStart.current = Date.now();
    }, 680);
  };

  const useFifty = () => {
    if (feedback || hidden.length > 0 || jokers.fifty <= 0 || !q) return;
    const wrong = options.map((o) => o.origIdx).filter((i) => i !== q.correctIndex);
    setHidden(wrong.slice(0, 2));
    setJokers(consumeJoker('fifty')!);
    soundManager.playSelect();
    onProgress();
  };

  const useTimePlus = () => {
    if (feedback || jokers.timePlus <= 0 || timeLeft <= 0) return;
    setTimeLeft((s) => s + 5);
    setJokers(consumeJoker('timePlus')!);
    soundManager.playSelect();
    onProgress();
  };

  const dir = isRtl ? 'rtl' : 'ltr';
  const rules = [t.rule1, t.rule2, t.rule3, t.rule4];

  const [copiedShare, setCopiedShare] = useState(false);

  const shareChallenge = async () => {
    if (!summary) return;
    soundManager.playSelect();
    const text = `🌟 NOUR — Défi Chrono : ${summary.score.toLocaleString(language)} pts (${summary.correct} bonnes réponses en 2 min) ! Essaie de faire mieux sur https://playnour.online/play`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'NOUR — Défi Chrono', text, url: 'https://playnour.online/play' });
        return;
      } catch { /* fallback to clipboard */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch { /* ignore */ }
  };

  /* ── Fin du défi ── */
  if (phase === 'finished' && summary) {
    const pct = summary.total ? Math.round((summary.correct / summary.total) * 100) : 0;
    return (
      <div dir={dir} className="n-screen n-root select-none">
        <DecorBackdrop name="esplanade-podium" pos="50% 74%" />
        <div className="n-scrim" />
        <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center gap-4 px-5 py-6 text-center">
          <span className="n-glow"><Medal tone="gold" size="h-24 w-24"><Trophy className="h-12 w-12" /></Medal></span>
          <span className="n-ribbon n-rise">{t.timeUp}</span>
          <TreasureChest points={summary.score} label={t.score} />
          <div className="grid w-full max-w-xs grid-cols-2 gap-3 n-rise [animation-delay:100ms]">
            <div className="n-card p-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#a2762c]">{t.score}</p>
              <p className="text-2xl font-extrabold tabular-nums text-[#c97c0c]">{summary.score.toLocaleString(language)}</p>
            </div>
            <div className="n-card p-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#a2762c]">{t.accuracy}</p>
              <p className="text-2xl font-extrabold tabular-nums text-[#1f7a2b]">{summary.correct}/{summary.total}</p>
            </div>
          </div>
          <Bar pct={pct} green className="w-full max-w-xs" />
          <span className="n-pill !px-5 !py-2 text-xl n-rise [animation-delay:180ms]">
            ⭐ {t.plusStars(summary.stars)}
          </span>
          {summary.record && (
            <p className="rounded-full bg-[#1f7a2b] px-4 py-1.5 text-sm font-extrabold text-white n-rise [animation-delay:220ms]">
              🏆 {t.newRecord} · {summary.correct} bonnes réponses en 2 min !
            </p>
          )}
          <p className="text-sm font-bold n-on-bg">{t.best} : {summary.best.toLocaleString(language)}</p>
          <div className="mt-1 flex w-full max-w-xs flex-col gap-3 n-rise [animation-delay:260ms]">
            <button type="button" onClick={shareChallenge} className="n-btn n-btn-teal w-full">
              <Users className="h-5 w-5" />
              {copiedShare ? 'Résumé copié !' : 'Défier un ami / Partager'}
              <Share2 className="h-4 w-4 opacity-80" />
            </button>
            <button type="button" onClick={start} className="n-btn n-btn-green w-full"><RotateCcw className="h-5 w-5" />{t.replay}</button>
            <button type="button" onClick={() => { soundManager.playSelect(); onExit(); }} className="n-btn n-btn-gold w-full"><House className="h-5 w-5" />{t.menu}</button>
          </div>
        </div>
      </div>
    );
  }

  const ratio = Math.max(0, Math.min(1, timeLeft / DURATION_SEC));
  const C = 2 * Math.PI * 24;
  const urgent = timeLeft <= 20;

  return (
    <div dir={dir} className="n-screen n-root select-none">
      <DecorBackdrop name="arche-parchemin" pos="50% 40%" />
      <Confetti burst={burst} count={36} mode="center" />
      <StarBurst burst={burst} />

      {/* ── Avant le défi : règles ── */}
      {phase === 'setup' && (
        <div className="relative mx-auto flex min-h-full w-full max-w-xl flex-col px-4 pb-4 pt-3 sm:pb-6 sm:pt-4">
          <TopBar onBack={onExit} title={<><Trophy className="h-5 w-5" />{t.modeChallenge}</>} right={<StarsPill stars={stars} onMore={onOpenBonus} label={t.bonus} />} />
          <div className="n-card n-rise my-auto p-4 sm:p-5">
            <h2 className="text-center text-xl font-extrabold sm:text-2xl">{t.challengeRules}</h2>
            <ul className="mt-3 flex flex-col gap-1.5 sm:mt-4 sm:gap-2.5">
              {rules.map((rule, i) => (
                <li key={i} className={`n-card-inset px-3 py-1.5 text-[13px] font-bold leading-snug sm:px-3.5 sm:py-2.5 sm:text-sm ${i === 1 ? '!bg-[#e6f7e4] !border-[#9bd9a0] text-[#1f7a2b]' : i === 2 ? '!bg-[#ffe3e0] !border-[#f3b4aa] text-[#a12a16]' : ''}`}>
                  {rule}
                </li>
              ))}
            </ul>
            <LevelPicker className="mt-3 !bg-[#fffaf0] sm:mt-4" />
            <label className="mt-3 block sm:mt-4">
              <span className="text-xs font-bold text-[#8a6d45]">{t.pseudo}</span>
              <input
                type="text"
                maxLength={20}
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') start(); }}
                className="n-field mt-1"
              />
            </label>
            <button type="button" onClick={start} className="n-btn n-btn-gold mt-4 w-full text-lg sm:mt-5">⏱ {t.startChallenge}</button>
          </div>
        </div>
      )}

      {/* ── Pendant le défi ── */}
      {phase === 'playing' && q && (
        <div className="relative mx-auto flex h-full w-full max-w-xl flex-col px-4 pb-3 pt-3">
          <div className="flex shrink-0 items-center gap-3">
            <button type="button" className="n-icon-btn" aria-label={t.home} onClick={() => { soundManager.playSelect(); onExit(); }}>
              <Home className="h-5 w-5" />
            </button>
            <span className="n-pill !px-3 text-base tabular-nums">
              {score.toLocaleString(language)}
              <span className="text-xs text-[#b9f0b4]">{correct}/{total}</span>
              {combo >= 2 && <span className="flex items-center text-xs text-[#ffc46b]"><Flame className="h-3.5 w-3.5 fill-current" />x{combo}</span>}
            </span>
            <span className={`relative ms-auto grid h-14 w-14 place-items-center rounded-full border-2 border-[#f6c85a]/80 bg-[#0a3d56]/95 ${urgent ? 'animate-pulse' : ''}`}>
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" />
                <circle cx="28" cy="28" r="24" fill="none" stroke={urgent ? '#ef4444' : timeLeft <= 45 ? '#f59e0b' : '#7bd06f'} strokeWidth="5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ratio)} />
              </svg>
              <span className={`text-sm font-extrabold tabular-nums ${urgent ? 'text-red-300' : 'text-[#ffe9a8]'}`}>{formatClock(timeLeft)}</span>
            </span>
          </div>
          {feedback && (
            <span className={`n-pill !py-1 mt-2 self-start ${feedback.isRight ? '!border-[#7bd06f] !text-[#c9f7c2]' : '!border-[#ff9a8a] !text-[#ffd3cb]'}`}>
              {feedback.isRight ? `+${feedback.delta}` : feedback.delta}
            </span>
          )}

          {/* Carte de la question : elle réduit sa hauteur pour que les réponses restent visibles */}
          <div className="n-card relative mt-7 flex min-h-0 flex-1 flex-col">
            <span className="absolute -top-7 start-1/2 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-[3px] border-[#f6c85a] bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8] shadow-[0_4px_10px_rgba(2,22,36,0.4)] rtl:translate-x-1/2">
              <Trophy className="h-6 w-6" />
            </span>
            <div className="min-h-0 flex-1 overflow-y-auto rounded-[17px] p-4 sm:p-5">
              <div className="my-auto flex min-h-full flex-col justify-center pt-2">
                <p className="text-center text-[11px] font-bold uppercase tracking-wide text-[#a2762c]">{q.category}</p>
                <h2 className="mt-1 text-center text-base font-extrabold leading-snug sm:text-lg">{q.question}</h2>
                {q.arabic && <p className="font-amiri mx-auto mt-2 rounded-xl border border-[#e3cd9f] bg-[#fff8e6] px-3 py-1 text-center text-lg text-[#8c5a2b]">{q.arabic}</p>}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex shrink-0 justify-center gap-2">
            <div className="my-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={useFifty}
                disabled={Boolean(feedback) || hidden.length > 0 || jokers.fifty <= 0}
                title={t.joker50Desc}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#f6c85a] bg-[#0a3d56] px-4 py-1.5 text-sm font-extrabold text-[#ffe9a8] shadow-md transition-transform hover:scale-105 disabled:opacity-40"
              >
                <span className="rounded-full bg-[#f6c85a] px-2 py-0.5 text-xs font-black text-[#0a3d56]">
                  50:50
                </span>
                <span>×{jokers.fifty}</span>
              </button>
              <button
                type="button"
                onClick={useTimePlus}
                disabled={Boolean(feedback) || jokers.timePlus <= 0 || timeLeft <= 0}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#f6c85a] bg-[#0a3d56] px-4 py-1.5 text-sm font-extrabold text-[#ffe9a8] shadow-md transition-transform hover:scale-105 disabled:opacity-40"
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f6c85a] px-2.5 py-0.5 text-xs font-black text-[#0a3d56]">
                  ⏱ +5 sec
                </span>
                <span>×{jokers.timePlus}</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-2">
            {options.filter(({ origIdx }) => !hidden.includes(origIdx)).map(({ text, origIdx }, i) => {
              const isRight = feedback && origIdx === q.correctIndex;
              const isWrong = feedback && !feedback.isRight && feedback.chosen === origIdx;
              const tile = ['from-[#2f93d6] to-[#1b5f96]', 'from-[#f6a52a] to-[#d97a10]', 'from-[#58b85c] to-[#2f8f3a]', 'from-[#9a74e0] to-[#6f46bf]'][i % 4];
              return (
                <button
                  key={`${cursor}_${origIdx}`}
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => answer(origIdx)}
                  className={`min-h-[52px] rounded-2xl border-2 border-white/60 p-2.5 text-center text-sm font-extrabold leading-snug text-white shadow-[0_4px_0_rgba(2,22,36,0.5)] transition-all active:scale-[0.98] ${
                    isRight ? 'bg-emerald-500' : isWrong ? 'bg-red-500' : `bg-gradient-to-b ${tile}`
                  }`}
                >
                  {text}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
