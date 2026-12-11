// Records conservés uniquement sur l'appareil : rien de ce que saisit le joueur (pseudo, scores) n'est
// envoyé en ligne. Public familial : ne pas réintroduire d'envoi sans consentement parental, modération
// et mise à jour de la page de confidentialité et des déclarations des boutiques.

export interface LeaderboardEntry {
  id: string;
  pseudo: string;
  score: number;
  correct: number;
  total: number;
  lang?: string;
  isCurrentUser?: boolean;
}

export interface PlayerQuizStats {
  pseudo: string;
  bestScore: number;
  bestCorrect: number;
  bestTotal: number;
  gamesPlayed: number;
}

const PSEUDO_KEY = 'nour_quiz_pseudo_v1';
const STATS_KEY = 'nour_quiz_stats_v1';
const LOCAL_BOARD_KEY = 'nour_quiz_local_board_v1';
const COMPLETED_KEY = 'nour_quiz_completed_v1';
const STREAK_KEY = 'nour_quiz_streak_v1';
const XP_BOARD_LOCAL_KEY = 'nour_story_xp_local_v1';

export interface StoryXpEntry {
  id: string;
  pseudo: string;
  xp: number;
  level: number;
  isCurrentUser?: boolean;
}

function loadLocalXpEntries(): StoryXpEntry[] {
  try {
    const raw = localStorage.getItem(XP_BOARD_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export async function submitStoryXpScore(params: {
  pseudo: string;
  xp: number;
  level: number;
}): Promise<void> {
  const cleanPseudo = (params.pseudo || 'Voyageur').trim().slice(0, 20) || 'Voyageur';
  if (params.xp <= 0) return;

  const entry: StoryXpEntry = {
    id: `local_xp_${Date.now()}`,
    pseudo: cleanPseudo,
    xp: Math.round(params.xp),
    level: Math.max(1, params.level),
  };

  try {
    const existing = loadLocalXpEntries();
    const updated = [...existing, entry]
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 30);
    localStorage.setItem(XP_BOARD_LOCAL_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }

}

export async function fetchStoryXpLeaderboard(
  currentPseudo = '',
  currentPlayer?: { xp: number; level: number }
): Promise<{ entries: StoryXpEntry[] }> {
  const local = loadLocalXpEntries();
  if (currentPlayer && currentPlayer.xp > 0) {
    local.push({
      id: 'current_player',
      pseudo: (currentPseudo || 'Toi').trim().slice(0, 20) || 'Toi',
      xp: Math.round(currentPlayer.xp),
      level: Math.max(1, currentPlayer.level),
      isCurrentUser: true,
    });
  }

  const activeKey = (currentPseudo || 'Toi').trim().toLowerCase();
  const byPseudo = new Map<string, StoryXpEntry>();
  for (const item of local) {
    const key = item.pseudo.trim().toLowerCase();
    if (!key) continue;
    const prev = byPseudo.get(key);
    if (!prev || item.xp > prev.xp) {
      byPseudo.set(key, { ...item, isCurrentUser: Boolean(item.isCurrentUser) || key === activeKey });
    }
  }
  return {
    entries: Array.from(byPseudo.values())
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 50),
  };
}

export interface QuizStreak {
  current: number;
  best: number;
  lastDate: string; // YYYY-MM-DD
}

export interface MasteryRank {
  title: string;
  badge: string;
  nextAt: number | null;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadCompletedQuizIds(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveCompletedQuizId(quizId: string): string[] {
  const prev = loadCompletedQuizIds();
  if (prev.includes(quizId)) return prev;
  const next = [...prev, quizId];
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadQuizStreak(): QuizStreak {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const today = getTodayKey();
      const yesterday = getYesterdayKey();
      const lastDate = typeof parsed.lastDate === 'string' ? parsed.lastDate : '';
      const storedCurrent = Number(parsed.current) || 0;
      const current = lastDate === today || lastDate === yesterday ? storedCurrent : 0;
      return {
        current,
        best: Math.max(current, Number(parsed.best) || 0),
        lastDate,
      };
    }
  } catch {
    // ignore
  }
  return { current: 0, best: 0, lastDate: '' };
}

export function touchQuizStreak(): QuizStreak {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const prev = loadQuizStreak();
  if (prev.lastDate === today && prev.current > 0) {
    return prev;
  }
  const current = prev.lastDate === yesterday ? prev.current + 1 : 1;
  const next: QuizStreak = {
    current,
    best: Math.max(prev.best, current),
    lastDate: today,
  };
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function getPlayerMasteryRank(completedCount: number, lang: string): MasteryRank {
  const tiers = [
    { min: 0, nextAt: 10, badge: '🌱', fr: 'Curieux', ar: 'مُبْتَدِئُ الطَّرِيقِ', en: 'Seeker' },
    { min: 10, nextAt: 30, badge: '📖', fr: 'Apprenti', ar: 'مُتَعَلِّمٌ', en: 'Apprentice' },
    { min: 30, nextAt: 60, badge: '🏮', fr: 'Chercheur', ar: 'بَاحِثٌ عَنِ الْحَقِّ', en: 'Researcher' },
    { min: 60, nextAt: 100, badge: '🎓', fr: 'Étudiant en Science', ar: 'طَالِبُ عِلْمٍ', en: 'Student of Knowledge' },
    { min: 100, nextAt: null, badge: '👑', fr: 'Toujours étudiant', ar: 'طَالِبُ عِلْمٍ دَائِمًا', en: 'Forever a Student' },
  ];
  let chosen = tiers[0];
  for (const t of tiers) {
    if (completedCount >= t.min) chosen = t;
  }
  const title = lang === 'ar' ? chosen.ar : lang === 'en' ? chosen.en : chosen.fr;
  return { title, badge: chosen.badge, nextAt: chosen.nextAt };
}

export function loadSavedPseudo(): string {
  try {
    return localStorage.getItem(PSEUDO_KEY) || '';
  } catch {
    return '';
  }
}

export function savePseudo(pseudo: string): void {
  try {
    localStorage.setItem(PSEUDO_KEY, pseudo.trim().slice(0, 20));
  } catch {
    // ignore storage errors
  }
}

export function loadPlayerStats(): PlayerQuizStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        pseudo: loadSavedPseudo() || parsed.pseudo || '',
        bestScore: Number(parsed.bestScore) || 0,
        bestCorrect: Number(parsed.bestCorrect) || 0,
        bestTotal: Number(parsed.bestTotal) || 0,
        gamesPlayed: Number(parsed.gamesPlayed) || 0,
      };
    }
  } catch {
    // ignore
  }
  return {
    pseudo: loadSavedPseudo(),
    bestScore: 0,
    bestCorrect: 0,
    bestTotal: 0,
    gamesPlayed: 0,
  };
}

export function recordPlayerGame(pseudo: string, score: number, correct: number, total: number): { stats: PlayerQuizStats; isNewRecord: boolean } {
  const prev = loadPlayerStats();
  const isNewRecord = score > prev.bestScore;
  const next: PlayerQuizStats = {
    pseudo: pseudo.trim().slice(0, 20),
    bestScore: isNewRecord ? score : prev.bestScore,
    bestCorrect: isNewRecord ? correct : prev.bestCorrect,
    bestTotal: isNewRecord ? total : prev.bestTotal,
    gamesPlayed: prev.gamesPlayed + 1,
  };
  savePseudo(next.pseudo);
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return { stats: next, isNewRecord };
}

function loadLocalEntries(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_BOARD_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveLocalEntry(entry: LeaderboardEntry): void {
  try {
    const existing = loadLocalEntries();
    const updated = [...existing, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);
    localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export async function fetchLeaderboard(currentPseudo = ''): Promise<{ entries: LeaderboardEntry[] }> {
  const activeKey = currentPseudo.trim().toLowerCase();
  const byPseudo = new Map<string, LeaderboardEntry>();
  for (const item of loadLocalEntries()) {
    const key = item.pseudo.trim().toLowerCase();
    if (!key) continue;
    const prev = byPseudo.get(key);
    if (!prev || item.score > prev.score) {
      byPseudo.set(key, { ...item, isCurrentUser: Boolean(activeKey) && key === activeKey });
    }
  }
  return {
    entries: Array.from(byPseudo.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 50),
  };
}

export async function submitLeaderboardScore(params: {
  pseudo: string;
  score: number;
  correct: number;
  total: number;
  lang: string;
}): Promise<void> {
  const cleanPseudo = params.pseudo.trim().slice(0, 20);
  if (!cleanPseudo || params.score <= 0) return;

  const entry: LeaderboardEntry = {
    id: `local_${Date.now()}`,
    pseudo: cleanPseudo,
    score: Math.round(params.score),
    correct: params.correct,
    total: params.total,
    lang: params.lang,
  };
  saveLocalEntry(entry);
}
