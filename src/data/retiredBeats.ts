import type { Beat, Scene } from '../types';

// Les actes à accomplir (dans le jeu ou dans la vraie vie) ont été retirés du livre.
// Les textes et les voix restent dans les données des chapitres : ces répliques sont
// seulement écartées à la lecture, dans les trois langues (mêmes identifiants).
const RETIRED_IDS = new Set([
  's2_ui_quests', // renvoyait vers l'onglet Quêtes
  's3_ui_profile', // renvoyait vers l'onglet Profil de la barre du bas
  's45_b3' // « chaque geste posé dans ta vraie vie »
]);

export const isRetiredBeat = (beat: Beat): boolean =>
  beat.type === 'real_action' || beat.id.includes('_pont_') || RETIRED_IDS.has(beat.id);

export const withoutRetiredBeats = (scene: Scene): Scene => ({
  ...scene,
  beats: scene.beats.filter((beat) => !isRetiredBeat(beat))
});

/** Actes que l'histoire a déjà dépassés dans la scène en cours : le décor évolue alors tout seul. */
export const passedStoryActions = (rawScene: Scene | undefined, currentBeatId: string | undefined): string[] => {
  if (!rawScene || !currentBeatId) return [];
  const position = rawScene.beats.findIndex((beat) => beat.id === currentBeatId);
  return rawScene.beats
    .slice(0, Math.max(0, position))
    .flatMap((beat) => (beat.type === 'real_action' && beat.realActionId ? [beat.realActionId] : []));
};
