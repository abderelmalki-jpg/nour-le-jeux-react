// Classement personnel, gardé sur l'appareil : rang de la partie parmi ses propres parties, record,
// et progression vers le niveau suivant. Aucune donnée n'est envoyée.
import { getLevel, LEVEL_TITLES, loadStars } from './gamification';

export type RunMode = 'quiz' | 'defi' | 'famille';

const RUNS_KEY = 'nour_runs_v1';
const MAX_RUNS = 300;

type Runs = Record<RunMode, number[]>;

function loadRuns(): Runs {
  try {
    const raw = localStorage.getItem(RUNS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object') {
      return { quiz: parsed.quiz ?? [], defi: parsed.defi ?? [], famille: parsed.famille ?? [] };
    }
  } catch {
    /* stockage indisponible */
  }
  return { quiz: [], defi: [], famille: [] };
}

export interface RunRank {
  mode: RunMode;
  score: number;
  /** Rang de cette partie parmi toutes les parties du mode (1 = la meilleure). */
  rank: number;
  total: number;
  isRecord: boolean;
  best: number;
  /** Nombre de parties précédentes battues (score strictement inférieur). */
  worse: number;
}

/** Enregistre une partie et retourne son rang parmi ses propres parties. */
export function recordRun(mode: RunMode, score: number): RunRank {
  const runs = loadRuns();
  const previous = runs[mode];
  const best = previous.length ? Math.max(...previous) : 0;
  const better = previous.filter((s) => s > score).length;
  const worse = previous.filter((s) => s < score).length;
  const list = [...previous, score].slice(-MAX_RUNS);
  runs[mode] = list;
  try {
    localStorage.setItem(RUNS_KEY, JSON.stringify(runs));
  } catch {
    /* stockage indisponible */
  }
  return {
    mode,
    score,
    rank: better + 1,
    total: list.length,
    isRecord: previous.length > 0 && score > best,
    best: Math.max(best, score),
    worse,
  };
}

export interface LevelProgress {
  level: number;
  title: { fr: string; ar: string; en: string };
  pct: number;
  starsToNext: number;
  nextTitle: { fr: string; ar: string; en: string } | null;
}

/** Où en est le joueur dans les niveaux, et ce qu'il lui manque pour le suivant. */
export function levelProgress(): LevelProgress {
  const lv = getLevel(loadStars());
  const nextTitle = lv.level < LEVEL_TITLES.length ? LEVEL_TITLES[lv.level] : null;
  return { level: lv.level, title: lv.title, pct: lv.pct, starsToNext: Math.max(0, lv.need - lv.inLevel), nextTitle };
}
