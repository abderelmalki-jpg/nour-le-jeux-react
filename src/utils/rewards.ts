// Succès débloqués pendant le jeu : on les vérifie après chaque partie et on prévient l'écran de célébration.
import { REWARD_EVENT, buildSnapshot, evaluateAchievements, loadUnlocked, type AchievementDef } from './gamification';
import { loadCompletedQuizIds, loadPlayerStats, loadQuizStreak } from './quizLeaderboard';

export type RewardEvent =
  | { kind: 'level'; level: number; title: { fr: string; ar: string; en: string } }
  | { kind: 'achievement'; def: AchievementDef };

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
