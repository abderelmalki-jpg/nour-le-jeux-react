// Succès débloqués pendant le jeu : on les vérifie après chaque partie et on prévient l'écran de célébration.
import { REWARD_EVENT, buildSnapshot, evaluateAchievements, loadUnlocked, type AchievementDef } from './gamification';
import { loadCompletedQuizIds, loadPlayerStats, loadQuizStreak } from './quizLeaderboard';
import { recordRun, type RunMode, type RunRank } from './ranking';

export type RewardEvent =
  | { kind: 'level'; level: number; title: { fr: string; ar: string; en: string } }
  | { kind: 'achievement'; def: AchievementDef }
  /** `replay` : réaffiché depuis l'écran de fin (pas d'enregistrement ni d'attente). */
  | { kind: 'rank'; run: RunRank; room?: { position: number; players: number }; replay?: boolean };

const SEEDED_KEY = 'nour_rewards_seeded_v1';

/**
 * Vérifie les succès et annonce ceux qui viennent d'être débloqués.
 * La toute première fois, on enregistre en silence les succès déjà mérités (pas d'avalanche pour les joueurs existants).
 */
export function checkAchievementsNow(): void {
  try {
    const before = loadUnlocked();
    const rows = evaluateAchievements(buildSnapshot(loadPlayerStats(), loadCompletedQuizIds(), loadQuizStreak()));
    if (!localStorage.getItem(SEEDED_KEY)) {
      localStorage.setItem(SEEDED_KEY, '1');
      return;
    }
    for (const r of rows) {
      if (r.unlocked && !before[r.id]) {
        window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail: { kind: 'achievement', def: r } satisfies RewardEvent }));
      }
    }
  } catch {
    /* la vérification ne doit jamais bloquer le jeu */
  }
}

/**
 * Enregistre la partie et annonce le classement (à appeler AVANT d'ajouter les étoiles, pour l'ordre d'affichage).
 * Renvoie le rang obtenu, pour pouvoir le réafficher depuis l'écran de fin.
 */
export function announceRank(mode: RunMode, score: number, room?: { position: number; players: number }): RunRank | null {
  try {
    const run = recordRun(mode, score);
    window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail: { kind: 'rank', run, room } satisfies RewardEvent }));
    return run;
  } catch {
    /* le classement ne doit jamais bloquer le jeu */
    return null;
  }
}
