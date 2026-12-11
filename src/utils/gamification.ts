// Gamification NOUR : étoiles, niveaux, jokers, bonus quotidien, succès — 100 % local (aucune donnée
// envoyée), sans publicité ni achat intégré. Les étoiles se gagnent en jouant (jamais en payant) ;
// les jokers se gagnent par l'assiduité et les succès.

const JOKERS_KEY = 'nour_jokers_v1';
const JOKERS_USED_KEY = 'nour_jokers_used_v1';
const DAILY_KEY = 'nour_daily_bonus_v1';
const ACHIEVEMENTS_KEY = 'nour_achievements_v1';
const TOTALS_KEY = 'nour_totals_v1';
const MP_GAMES_KEY = 'nour_mp_games_v1';
const STARS_KEY = 'nour_stars_v1';
const GAMES_KEY = 'nour_games_v1';
const ADVENTURE_KEY = 'nour_adventure_v1';
const ONBOARDING_KEY = 'nour_onboarding_v1';

export interface JokerStock {
  fifty: number;
  timePlus: number;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible */
  }
}

// ── Jokers ──────────────────────────────────────────────────────────────
export function loadJokers(): JokerStock {
  return read<JokerStock>(JOKERS_KEY, { fifty: 1, timePlus: 1 });
}

export function grantJokers(gain: Partial<JokerStock>): JokerStock {
  const cur = loadJokers();
  const next = {
    fifty: Math.min(99, cur.fifty + (gain.fifty || 0)),
    timePlus: Math.min(99, cur.timePlus + (gain.timePlus || 0)),
  };
  write(JOKERS_KEY, next);
  return next;
}

export function consumeJoker(kind: 'fifty' | 'timePlus'): JokerStock | null {
  const cur = loadJokers();
  if (cur[kind] <= 0) return null;
  const next = { ...cur, [kind]: cur[kind] - 1 };
  write(JOKERS_KEY, next);
  const used = read<{ fifty: number; timePlus: number }>(JOKERS_USED_KEY, { fifty: 0, timePlus: 0 });
  used[kind] += 1;
  write(JOKERS_USED_KEY, used);
  return next;
}

export function loadJokersUsed(): { fifty: number; timePlus: number } {
  return read(JOKERS_USED_KEY, { fifty: 0, timePlus: 0 });
}

// ── Étoiles : la monnaie unique du jeu ───────────────────────────────────
export const STAR_REWARD = {
  correct: 5, // par bonne réponse (aventure et quiz thématique)
  passBonus: 10, // étape réussie (5 bonnes réponses ou plus sur 10)
  familyGame: 10, // partie en famille terminée
};

export function loadStars(): number {
  return read<number>(STARS_KEY, 0);
}

/** Événement de récompense (passage de niveau, succès) écouté par l'écran de célébration. */
export const REWARD_EVENT = 'nour:reward';

export function addStars(gain: number): number {
  const before = loadStars();
  const next = Math.max(0, before + Math.max(0, Math.round(gain)));
  write(STARS_KEY, next);
  // Passage de niveau : on prévient l'écran de célébration
  const was = getLevel(before).level;
  const now = getLevel(next);
  if (now.level > was && typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail: { kind: 'level', level: now.level, title: now.title } }));
    } catch {
      /* la récompense ne doit jamais bloquer le jeu */
    }
  }
  return next;
}

/** Étoiles gagnées à la fin d'un quiz de 10 questions. */
export function quizStars(correct: number): number {
  return correct * STAR_REWARD.correct + (correct >= PASS_CORRECT ? STAR_REWARD.passBonus : 0);
}

// ── Niveaux et titres (calculés à partir des étoiles) ────────────────────
const LEVEL_STEPS = [0, 50, 130, 240, 380, 550, 760, 1000, 1300, 1650];
const LEVEL_STEP_AFTER = 400;

export const LEVEL_TITLES: Array<{ fr: string; ar: string; en: string }> = [
  { fr: 'Curieux', ar: 'مُبْتَدِئٌ', en: 'Curious' },
  { fr: 'Apprenti', ar: 'مُتَعَلِّمٌ', en: 'Apprentice' },
  { fr: 'Étudiant en herbe', ar: 'طَالِبٌ نَاشِئٌ', en: 'Budding Student' },
  { fr: 'Assidu', ar: 'مُوَاظِبٌ', en: 'Diligent' },
  { fr: 'Chercheur', ar: 'بَاحِثٌ', en: 'Seeker' },
  { fr: 'Étudiant en science', ar: 'طَالِبُ الْعِلْمِ', en: 'Student of Knowledge' },
  { fr: 'Persévérant', ar: 'مُثَابِرٌ', en: 'Persevering' },
  { fr: 'Transmetteur', ar: 'نَاقِلُ الْخَيْرِ', en: 'Sharer of Knowledge' },
  { fr: 'Passionné de savoir', ar: 'مُحِبُّ الْعِلْمِ', en: 'Lover of Knowledge' },
  { fr: 'Toujours étudiant', ar: 'طَالِبُ عِلْمٍ دَائِمًا', en: 'Forever a Student' },
];

export interface PlayerLevel {
  level: number;
  title: { fr: string; ar: string; en: string };
  /** Étoiles déjà acquises dans le niveau et étoiles nécessaires pour passer au suivant. */
  inLevel: number;
  need: number;
  pct: number;
}

/** Cumul d'étoiles nécessaire pour atteindre le niveau n (1 = tout débutant). */
function levelFloor(level: number): number {
  if (level <= LEVEL_STEPS.length) return LEVEL_STEPS[level - 1];
  return LEVEL_STEPS[LEVEL_STEPS.length - 1] + (level - LEVEL_STEPS.length) * LEVEL_STEP_AFTER;
}

export function getLevel(stars: number): PlayerLevel {
  let level = 1;
  while (stars >= levelFloor(level + 1)) level += 1;
  const floor = levelFloor(level);
  const need = levelFloor(level + 1) - floor;
  const inLevel = stars - floor;
  return {
    level,
    title: LEVEL_TITLES[Math.min(level, LEVEL_TITLES.length) - 1],
    inLevel,
    need,
    pct: Math.max(0, Math.min(100, Math.round((inLevel / need) * 100))),
  };
}

// ── Parties terminées (aventure, quiz thématique, défi) ──────────────────
export function recordGame(): void {
  write(GAMES_KEY, read<number>(GAMES_KEY, 0) + 1);
}
export function loadGames(): number {
  return read<number>(GAMES_KEY, 0);
}

// ── Première ouverture (présentation et choix de la langue) ──────────────
export function hasSeenOnboarding(): boolean {
  return read<boolean>(ONBOARDING_KEY, false) === true;
}
export function markOnboardingSeen(): void {
  write(ONBOARDING_KEY, true);
}

// ── Accord de la politique de confidentialité (donné à la première ouverture) ──
const PRIVACY_KEY = 'nour_privacy_accepted_v1';
export function loadPrivacyAccepted(): boolean {
  return read<boolean>(PRIVACY_KEY, false) === true;
}
export function savePrivacyAccepted(accepted: boolean): void {
  write(PRIVACY_KEY, accepted);
}

// ── Mode Aventure : étoiles gagnées par étape (le meilleur score est gardé) ──
export const QUESTIONS_PER_LEVEL = 10;
export const PASS_CORRECT = 5;

/** 1 à 3 étoiles selon le score d'une étape (0 = étape non réussie). */
export function levelStars(correct: number, total = QUESTIONS_PER_LEVEL): number {
  if (correct >= total) return 3;
  if (correct >= 7) return 2;
  if (correct >= PASS_CORRECT) return 1;
  return 0;
}

/** Forme « { adventureId: [étoiles de l'étape 1, …] } ». */
export type AdventureProgress = Record<string, number[]>;

export function loadAdventureProgress(): AdventureProgress {
  const raw = read<Record<string, unknown>>(ADVENTURE_KEY, {});
  const out: AdventureProgress = {};
  for (const [id, levels] of Object.entries(raw)) {
    if (Array.isArray(levels)) out[id] = levels.map((n) => (typeof n === 'number' && n > 0 ? Math.min(3, Math.floor(n)) : 0));
  }
  return out;
}

export function saveLevelStars(adventureId: string, levelIndex: number, stars: number): AdventureProgress {
  const prog = loadAdventureProgress();
  const levels = [...(prog[adventureId] || [])];
  while (levels.length <= levelIndex) levels.push(0);
  levels[levelIndex] = Math.max(levels[levelIndex] || 0, stars);
  prog[adventureId] = levels;
  write(ADVENTURE_KEY, prog);
  return prog;
}

/** Somme des étoiles d'une aventure (15 au maximum : 5 étapes × 3 étoiles). */
export function adventureStars(prog: AdventureProgress, adventureId: string): number {
  return (prog[adventureId] || []).reduce((a, b) => a + b, 0);
}

/** Réinitialise toute la progression de cet appareil (étoiles, jokers, succès, records). */
export function resetProgression(): void {
  // Uniquement la progression : la langue, le son et les réglages du site sont conservés.
  const keys = [
    STARS_KEY, GAMES_KEY, ADVENTURE_KEY, ONBOARDING_KEY, TOTALS_KEY, MP_GAMES_KEY,
    JOKERS_KEY, JOKERS_USED_KEY, DAILY_KEY, ACHIEVEMENTS_KEY,
    'nour_quiz_streak_v1', 'nour_quiz_stats_v1', 'nour_quiz_pseudo_v1',
    'nour_quiz_local_board_v1', 'nour_quiz_completed_v1', 'nour_story_xp_local_v1',
  ];
  try {
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
    /* stockage indisponible */
  }
}

// ── Compteurs de réponses (aventure, quiz, défi) ─────────────────────────
export function recordAnswer(wasCorrect: boolean) {
  const t = read<{ answered: number; correct: number }>(TOTALS_KEY, { answered: 0, correct: 0 });
  t.answered += 1;
  if (wasCorrect) t.correct += 1;
  write(TOTALS_KEY, t);
}
export function loadTotals(): { answered: number; correct: number } {
  return read(TOTALS_KEY, { answered: 0, correct: 0 });
}

// ── Parties multijoueur terminées ───────────────────────────────────────
export function recordMpGame() {
  write(MP_GAMES_KEY, read<number>(MP_GAMES_KEY, 0) + 1);
  addStars(STAR_REWARD.familyGame);
}
export function loadMpGames(): number {
  return read<number>(MP_GAMES_KEY, 0);
}

// ── Bonus quotidien (cycle de 7 jours, jokers en récompense) ────────────
export const DAILY_REWARDS: Array<{ fifty: number; timePlus: number; stars: number }> = [
  { fifty: 2, timePlus: 0, stars: 5 },
  { fifty: 0, timePlus: 2, stars: 5 },
  { fifty: 1, timePlus: 1, stars: 10 },
  { fifty: 2, timePlus: 0, stars: 10 },
  { fifty: 0, timePlus: 2, stars: 15 },
  { fifty: 1, timePlus: 1, stars: 15 },
  { fifty: 3, timePlus: 3, stars: 30 },
];

export interface DailyBonusState {
  lastClaimDate: string; // YYYY-MM-DD
  day: number; // 1..7 (prochain jour du cycle à réclamer)
  totalClaimed: number;
}

function today(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function yesterday(): string {
  const d = new Date(Date.now() - 86_400_000);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function loadDailyBonus(): DailyBonusState {
  const st = read<DailyBonusState>(DAILY_KEY, { lastClaimDate: '', day: 1, totalClaimed: 0 });
  // Série brisée : si la dernière réclamation n'est ni aujourd'hui ni hier, on repart au jour 1
  if (st.lastClaimDate && st.lastClaimDate !== today() && st.lastClaimDate !== yesterday()) {
    return { ...st, day: 1 };
  }
  return st;
}

export function canClaimDailyBonus(): boolean {
  return loadDailyBonus().lastClaimDate !== today();
}

/** Réclame le bonus du jour. Retourne null si déjà réclamé aujourd'hui. */
export function claimDailyBonus(): { day: number; reward: { fifty: number; timePlus: number; stars: number }; stock: JokerStock } | null {
  const st = loadDailyBonus();
  if (st.lastClaimDate === today()) return null;
  const day = Math.min(7, Math.max(1, st.day));
  const reward = DAILY_REWARDS[day - 1];
  grantJokers(reward);
  addStars(reward.stars);
  const next: DailyBonusState = {
    lastClaimDate: today(),
    day: day === 7 ? 1 : day + 1,
    totalClaimed: st.totalClaimed + 1,
  };
  write(DAILY_KEY, next);
  return { day, reward, stock: loadJokers() };
}

// ── Succès ──────────────────────────────────────────────────────────────
export interface StatsSnapshot {
  gamesPlayed: number;
  bestScore: number;
  bestCorrect: number;
  completedCount: number;
  completedAdab: number;
  themeMastered: Record<string, boolean>;
  streakBest: number;
  totalsCorrect: number;
  totalsAnswered: number;
  jokersUsed: number;
  dailyTotal: number;
  mpGames: number;
  hasPseudo: boolean;
  /** Parties terminées en solo (aventure, quiz thématique, défi). */
  soloGames: number;
  /** Étapes d'aventure réussies et aventures terminées. */
  adventureSteps: number;
  adventuresDone: number;
  /** Étoiles gagnées au total et niveau atteint. */
  stars: number;
  level: number;
}

export interface AchievementDef {
  id: string;
  icon: string; // emoji d'objet uniquement (aucun être vivant)
  goal: number;
  value: (s: StatsSnapshot) => number;
  title: { fr: string; en: string; ar: string };
  desc: { fr: string; en: string; ar: string };
}

const A = (
  id: string,
  icon: string,
  goal: number,
  value: (s: StatsSnapshot) => number,
  fr: [string, string],
  en: [string, string],
  ar: [string, string],
): AchievementDef => ({
  id,
  icon,
  goal,
  value,
  title: { fr: fr[0], en: en[0], ar: ar[0] },
  desc: { fr: fr[1], en: en[1], ar: ar[1] },
});

export const ACHIEVEMENTS: AchievementDef[] = [
  A('first_game', '🚩', 1, (s) => s.gamesPlayed, ['Premier défi', 'Termine ton premier défi chrono'], ['First challenge', 'Finish your first timed challenge'], ['أول تحدٍّ', 'أكمل أول تحدٍّ موقوت']),
  A('games_5', '🎯', 5, (s) => s.gamesPlayed, ['5 défis', 'Termine 5 défis chrono'], ['5 challenges', 'Finish 5 timed challenges'], ['5 تحديات', 'أكمل 5 تحديات موقوتة']),
  A('games_15', '🏹', 15, (s) => s.gamesPlayed, ['15 défis', 'Termine 15 défis chrono'], ['15 challenges', 'Finish 15 timed challenges'], ['15 تحديًا', 'أكمل 15 تحديًا موقوتًا']),
  A('games_30', '🛡️', 30, (s) => s.gamesPlayed, ['30 défis', 'Termine 30 défis chrono'], ['30 challenges', 'Finish 30 timed challenges'], ['30 تحديًا', 'أكمل 30 تحديًا موقوتًا']),
  A('score_500', '⭐', 500, (s) => s.bestScore, ['500 points', 'Atteins 500 points en un défi'], ['500 points', 'Reach 500 points in one challenge'], ['500 نقطة', 'بلغ 500 نقطة في تحدٍّ واحد']),
  A('score_1000', '🌟', 1000, (s) => s.bestScore, ['1 000 points', 'Atteins 1 000 points en un défi'], ['1 000 points', 'Reach 1 000 points in one challenge'], ['1000 نقطة', 'بلغ 1000 نقطة في تحدٍّ واحد']),
  A('score_2000', '✨', 2000, (s) => s.bestScore, ['2 000 points', 'Atteins 2 000 points en un défi'], ['2 000 points', 'Reach 2 000 points in one challenge'], ['2000 نقطة', 'بلغ 2000 نقطة في تحدٍّ واحد']),
  A('score_4000', '🏅', 4000, (s) => s.bestScore, ['4 000 points', 'Atteins 4 000 points en un défi'], ['4 000 points', 'Reach 4 000 points in one challenge'], ['4000 نقطة', 'بلغ 4000 نقطة في تحدٍّ واحد']),
  A('learned_5', '📖', 5, (s) => s.completedCount, ['5 questions apprises', 'Termine 5 questions en entraînement'], ['5 questions learned', 'Complete 5 training questions'], ['5 أسئلة', 'أكمل 5 أسئلة في التدريب']),
  A('learned_15', '📗', 15, (s) => s.completedCount, ['15 questions apprises', 'Termine 15 questions en entraînement'], ['15 questions learned', 'Complete 15 training questions'], ['15 سؤالًا', 'أكمل 15 سؤالًا في التدريب']),
  A('learned_30', '📘', 30, (s) => s.completedCount, ['30 questions apprises', 'Termine 30 questions en entraînement'], ['30 questions learned', 'Complete 30 training questions'], ['30 سؤالًا', 'أكمل 30 سؤالًا في التدريب']),
  A('learned_60', '📚', 60, (s) => s.completedCount, ['60 questions apprises', 'Termine 60 questions en entraînement'], ['60 questions learned', 'Complete 60 training questions'], ['60 سؤالًا', 'أكمل 60 سؤالًا في التدريب']),
  A('learned_100', '🏆', 100, (s) => s.completedCount, ['100 questions apprises', 'Termine 100 questions en entraînement'], ['100 questions learned', 'Complete 100 training questions'], ['100 سؤال', 'أكمل 100 سؤال في التدريب']),
  A('adab_done', '📜', 1, (s) => (s.completedAdab >= 30 ? 1 : 0), ['Adab maîtrisé', 'Termine toutes les questions du thème Adab'], ['Adab mastered', 'Complete every Adab question'], ['إتمام الأدب', 'أكمل جميع أسئلة موضوع الأدب']),
  A('theme_aq', '🕌', 1, (s) => (s.themeMastered['aq_'] ? 1 : 0), ['Croyance maîtrisée', 'Termine toutes les questions Croyance & Tawhîd'], ['Creed mastered', 'Complete every Creed question'], ['إتمام العقيدة', 'أكمل جميع أسئلة العقيدة والتوحيد']),
  A('theme_qr', '🧭', 1, (s) => (s.themeMastered['qr_'] ? 1 : 0), ['Coran maîtrisé', 'Termine toutes les questions Coran & Sourates'], ['Quran mastered', 'Complete every Quran question'], ['إتمام القرآن', 'أكمل جميع أسئلة القرآن والسور']),
  A('theme_pr', '🧺', 1, (s) => (s.themeMastered['pr_'] ? 1 : 0), ['Prière maîtrisée', 'Termine toutes les questions Prière & Purification'], ['Prayer mastered', 'Complete every Prayer question'], ['إتمام الصلاة', 'أكمل جميع أسئلة الصلاة والطهارة']),
  A('theme_pl', '🌙', 1, (s) => (s.themeMastered['pl_'] ? 1 : 0), ['Piliers maîtrisés', 'Termine toutes les questions Jeûne, Zakât & Hajj'], ['Pillars mastered', 'Complete every Pillars question'], ['إتمام الأركان', 'أكمل جميع أسئلة الصيام والزكاة والحج']),
  A('theme_sr', '🕯️', 1, (s) => (s.themeMastered['sr_'] ? 1 : 0), ['Sîra maîtrisée', 'Termine toutes les questions Vie du Prophète ﷺ'], ['Sīra mastered', 'Complete every Sīra question'], ['إتمام السيرة', 'أكمل جميع أسئلة السيرة النبوية']),
  A('theme_pp', '🗺️', 1, (s) => (s.themeMastered['pp_'] ? 1 : 0), ['Prophètes maîtrisés', 'Termine toutes les questions Prophètes & Messagers'], ['Prophets mastered', 'Complete every Prophets question'], ['إتمام الأنبياء', 'أكمل جميع أسئلة الأنبياء والرسل']),
  A('theme_cp', '🏺', 1, (s) => (s.themeMastered['cp_'] ? 1 : 0), ['Compagnons maîtrisés', 'Termine toutes les questions Compagnons & Califes'], ['Companions mastered', 'Complete every Companions question'], ['إتمام الصحابة', 'أكمل جميع أسئلة الصحابة والخلفاء']),
  A('theme_mn', '📿', 1, (s) => (s.themeMastered['mn_'] ? 1 : 0), ['Éthique maîtrisée', 'Termine toutes les questions Éthique & Invocations'], ['Ethics mastered', 'Complete every Ethics question'], ['إتمام الأخلاق', 'أكمل جميع أسئلة الأخلاق والأذكار']),
  A('streak_3', '🔥', 3, (s) => s.streakBest, ['Série de 3 jours', 'Joue 3 jours de suite'], ['3-day streak', 'Play 3 days in a row'], ['سلسلة 3 أيام', 'العب 3 أيام متتالية']),
  A('streak_7', '🕯', 7, (s) => s.streakBest, ['Série de 7 jours', 'Joue 7 jours de suite'], ['7-day streak', 'Play 7 days in a row'], ['سلسلة 7 أيام', 'العب 7 أيام متتالية']),
  A('streak_14', '🏮', 14, (s) => s.streakBest, ['Série de 14 jours', 'Joue 14 jours de suite'], ['14-day streak', 'Play 14 days in a row'], ['سلسلة 14 يومًا', 'العب 14 يومًا متتالية']),
  A('streak_30', '🗼', 30, (s) => s.streakBest, ['Série de 30 jours', 'Joue 30 jours de suite'], ['30-day streak', 'Play 30 days in a row'], ['سلسلة 30 يومًا', 'العب 30 يومًا متتالية']),
  A('correct_50', '💎', 50, (s) => s.totalsCorrect, ['50 bonnes réponses', 'Donne 50 bonnes réponses au total'], ['50 correct answers', 'Answer 50 questions correctly in total'], ['50 إجابة صحيحة', 'أجب عن 50 سؤالًا بشكل صحيح']),
  A('correct_200', '💠', 200, (s) => s.totalsCorrect, ['200 bonnes réponses', 'Donne 200 bonnes réponses au total'], ['200 correct answers', 'Answer 200 questions correctly in total'], ['200 إجابة صحيحة', 'أجب عن 200 سؤال بشكل صحيح']),
  A('correct_500', '🌠', 500, (s) => s.totalsCorrect, ['500 bonnes réponses', 'Donne 500 bonnes réponses au total'], ['500 correct answers', 'Answer 500 questions correctly in total'], ['500 إجابة صحيحة', 'أجب عن 500 سؤال بشكل صحيح']),
  A('jokers_5', '🪔', 5, (s) => s.jokersUsed, ['5 jokers utilisés', 'Utilise 5 jokers'], ['5 jokers used', 'Use 5 jokers'], ['5 مساعدات', 'استخدم 5 مساعدات']),
  A('jokers_20', '🎪', 20, (s) => s.jokersUsed, ['20 jokers utilisés', 'Utilise 20 jokers'], ['20 jokers used', 'Use 20 jokers'], ['20 مساعدة', 'استخدم 20 مساعدة']),
  A('daily_7', '🎁', 7, (s) => s.dailyTotal, ['Une semaine de bonus', 'Réclame le bonus quotidien 7 fois'], ['A week of bonuses', 'Claim the daily bonus 7 times'], ['أسبوع من المكافآت', 'اطلب المكافأة اليومية 7 مرات']),
  A('daily_30', '🏛️', 30, (s) => s.dailyTotal, ['30 bonus réclamés', 'Réclame le bonus quotidien 30 fois'], ['30 bonuses claimed', 'Claim the daily bonus 30 times'], ['30 مكافأة', 'اطلب المكافأة اليومية 30 مرة']),
  A('family_1', '🏡', 1, (s) => s.mpGames, ['Première partie en famille', 'Termine une partie multijoueur'], ['First family game', 'Finish a multiplayer game'], ['أول لعبة عائلية', 'أكمل لعبة متعددة اللاعبين']),
  A('family_5', '🏘️', 5, (s) => s.mpGames, ['5 parties en famille', 'Termine 5 parties multijoueur'], ['5 family games', 'Finish 5 multiplayer games'], ['5 ألعاب عائلية', 'أكمل 5 ألعاب متعددة اللاعبين']),
  A('family_15', '🏰', 15, (s) => s.mpGames, ['15 parties en famille', 'Termine 15 parties multijoueur'], ['15 family games', 'Finish 15 multiplayer games'], ['15 لعبة عائلية', 'أكمل 15 لعبة متعددة اللاعبين']),
  // Mode Aventure, niveaux et étoiles
  A('adv_step_1', '🌿', 1, (s) => s.adventureSteps, ['Première étape', 'Réussis ta première étape en Mode Aventure'], ['First step', 'Pass your first Adventure Mode step'], ['أول مرحلة', 'أَجِزْ أَوَّلَ مَرْحَلَةٍ فِي نَمَطِ الرِّحْلَةِ']),
  A('adv_steps_5', '⛺', 5, (s) => s.adventureSteps, ['5 étapes', 'Réussis 5 étapes en Mode Aventure'], ['5 steps', 'Pass 5 Adventure Mode steps'], ['5 مراحل', 'أَجِزْ 5 مَرَاحِلَ فِي نَمَطِ الرِّحْلَةِ']),
  A('adv_steps_15', '🕌', 15, (s) => s.adventureSteps, ['15 étapes', 'Réussis 15 étapes en Mode Aventure'], ['15 steps', 'Pass 15 Adventure Mode steps'], ['15 مرحلة', 'أَجِزْ 15 مَرْحَلَةً فِي نَمَطِ الرِّحْلَةِ']),
  A('adv_done_1', '🎓', 1, (s) => s.adventuresDone, ['Première aventure', 'Termine une aventure entière (5 étapes)'], ['First adventure', 'Finish a whole adventure (5 steps)'], ['أول رحلة', 'أَكْمِلْ رِحْلَةً كَامِلَةً (5 مَرَاحِلَ)']),
  A('adv_done_3', '👑', 3, (s) => s.adventuresDone, ['3 aventures', 'Termine 3 aventures entières'], ['3 adventures', 'Finish 3 whole adventures'], ['3 رحلات', 'أَكْمِلْ 3 رِحْلَاتٍ كَامِلَةٍ']),
  A('level_3', '🥇', 3, (s) => s.level, ['Étudiant en herbe', 'Atteins le niveau 3'], ['Budding Student', 'Reach level 3'], ['طَالِبٌ نَاشِئٌ', 'اِبْلُغِ الْمُسْتَوَى الثَّالِثَ']),
  A('level_5', '🎖️', 5, (s) => s.level, ['Niveau 5', 'Atteins le niveau 5'], ['Level 5', 'Reach level 5'], ['الْمُسْتَوَى الْخَامِسُ', 'اِبْلُغِ الْمُسْتَوَى الْخَامِسَ']),
  A('level_7', '⚜️', 7, (s) => s.level, ['Persévérant', 'Atteins le niveau 7'], ['Persevering', 'Reach level 7'], ['الْمُثَابِرُ', 'اِبْلُغِ الْمُسْتَوَى السَّابِعَ']),
  A('stars_100', '💫', 100, (s) => s.stars, ['100 étoiles', 'Gagne 100 étoiles au total'], ['100 stars', 'Earn 100 stars in total'], ['100 نجمة', 'اِكْسِبْ 100 نَجْمَةٍ فِي الْمَجْمُوعِ']),
  A('stars_500', '💠', 500, (s) => s.stars, ['500 étoiles', 'Gagne 500 étoiles au total'], ['500 stars', 'Earn 500 stars in total'], ['500 نجمة', 'اِكْسِبْ 500 نَجْمَةٍ فِي الْمَجْمُوعِ']),
];

export interface AchievementRow extends AchievementDef {
  current: number;
  unlocked: boolean;
  unlockedAt: string | null;
}

const THEME_PREFIXES = ['adab_', 'aq_', 'qr_', 'pr_', 'pl_', 'sr_', 'pp_', 'cp_', 'mn_'];
const THEME_SIZES: Record<string, number> = {
  'adab_': 34, 'aq_': 19, 'qr_': 19, 'pr_': 18, 'pl_': 15, 'sr_': 15, 'pp_': 18, 'cp_': 15, 'mn_': 15,
};

/** Construit le snapshot depuis les données locales (quizLeaderboard + compteurs internes). */
export function buildSnapshot(
  quizStats: { gamesPlayed: number; bestScore: number; bestCorrect: number; pseudo: string },
  completedIds: string[],
  streak: { best: number },
): StatsSnapshot {
  const totals = loadTotals();
  const themeMastered: Record<string, boolean> = {};
  let completedAdab = 0;
  for (const p of THEME_PREFIXES) {
    const n = completedIds.filter((id) => id.startsWith(p)).length;
    themeMastered[p] = n >= (THEME_SIZES[p] || Number.MAX_SAFE_INTEGER);
    if (p === 'adab_') completedAdab = n;
  }
  // Aventure : étapes réussies (au moins une étoile) et aventures entièrement terminées
  let adventureSteps = 0;
  let adventuresDone = 0;
  for (const levels of Object.values(loadAdventureProgress())) {
    let whole = true;
    for (let i = 0; i < 5; i++) {
      if ((levels[i] || 0) >= 1) adventureSteps += 1;
      else whole = false;
    }
    if (whole) adventuresDone += 1;
  }
  const stars = loadStars();
  return {
    gamesPlayed: quizStats.gamesPlayed,
    bestScore: quizStats.bestScore,
    bestCorrect: quizStats.bestCorrect,
    completedCount: completedIds.length,
    completedAdab,
    themeMastered,
    streakBest: streak.best,
    totalsCorrect: totals.correct,
    totalsAnswered: totals.answered,
    jokersUsed: loadJokersUsed().fifty + loadJokersUsed().timePlus,
    dailyTotal: loadDailyBonus().totalClaimed,
    mpGames: loadMpGames(),
    hasPseudo: Boolean(quizStats.pseudo),
    soloGames: loadGames(),
    adventureSteps,
    adventuresDone,
    stars,
    level: getLevel(stars).level,
  };
}

export function loadUnlocked(): Record<string, string> {
  return read(ACHIEVEMENTS_KEY, {} as Record<string, string>);
}

/** Évalue les succès, débloque les nouveaux et retourne les lignes pour l'affichage. */
export function evaluateAchievements(s: StatsSnapshot): AchievementRow[] {
  const unlocked = loadUnlocked();
  const rows: AchievementRow[] = [];
  let changed = false;
  for (const def of ACHIEVEMENTS) {
    const current = Math.min(def.goal, Math.max(0, def.value(s)));
    const wasUnlocked = Boolean(unlocked[def.id]);
    const nowUnlocked = wasUnlocked || current >= def.goal;
    if (nowUnlocked && !wasUnlocked) {
      unlocked[def.id] = new Date().toISOString();
      changed = true;
    }
    rows.push({ ...def, current, unlocked: nowUnlocked, unlockedAt: unlocked[def.id] || null });
  }
  if (changed) write(ACHIEVEMENTS_KEY, unlocked);
  return rows;
}
