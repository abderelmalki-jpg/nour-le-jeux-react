// Retour arrière dans le jeu : chaque écran ou fenêtre ouverte pousse une étape, et le bouton retour
// (téléphone Android ou navigateur) revient à l'étape précédente au lieu de sortir du jeu.
// Une partie en cours est protégée : le retour demande d'abord confirmation (étape « gardée »).
// Une étape peut aussi gérer elle-même le retour (ex. quitter une salle multijoueur).

type Step = { undo: () => void; guard: boolean; onBack: (() => void) | null };

const steps: Step[] = [];

export const hasSteps = (): boolean => steps.length > 0;

/** Ouvre une étape : `undo` ramène à l'état précédent. `guard` = partie en cours, retour demandant confirmation. */
export function pushStep(undo: () => void, guard = false): void {
  steps.push({ undo, guard, onBack: null });
  window.history.pushState({ nourStep: steps.length }, '');
}

/** Revient d'une étape, comme le bouton retour (l'historique du navigateur déclenche le dépilage). */
export function popStep(): void {
  if (steps.length) window.history.back();
}

/** Active ou désactive la protection de la dernière étape (partie en cours ou terminée). */
export function setTopGuard(guard: boolean): void {
  const top = steps[steps.length - 1];
  if (top) top.guard = guard;
}

/**
 * La dernière étape gère elle-même le retour (ex. salle multijoueur : quitter la salle d'abord).
 * Le gestionnaire doit se retirer (`null`) avant de fermer l'étape avec `popStep`.
 */
export function setTopBack(onBack: (() => void) | null): void {
  const top = steps[steps.length - 1];
  if (top) top.onBack = onBack;
}

/** Appelé à chaque retour de l'historique. Renvoie false si aucune étape n'est ouverte (comportement d'origine). */
export function handleHistoryPop(askQuit: () => void): boolean {
  const top = steps[steps.length - 1];
  if (!top) return false;
  if (top.onBack || top.guard) {
    // Le retour a déjà reculé dans l'historique : on remet l'entrée, puis l'étape décide
    window.history.pushState({ nourStep: steps.length }, '');
    if (top.onBack) top.onBack();
    else askQuit();
    return true;
  }
  steps.pop();
  top.undo();
  return true;
}

/** Vide les étapes (ex. retour à la page de présentation). */
export function clearSteps(): void {
  steps.length = 0;
}
