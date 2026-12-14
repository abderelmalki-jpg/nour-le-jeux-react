import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

// Vibrations du quiz NOUR : seulement dans l'application (Android et iOS),
// jamais sur le site. Réglage enregistré sur l'appareil, activé par défaut.

const HAPTICS_KEY = 'nour_haptics_v1';

/** Vrai dans l'application installée : c'est le seul endroit où l'on vibre. */
export const hapticsAvailable = (): boolean => Capacitor.isNativePlatform();

export function loadHapticsEnabled(): boolean {
  try {
    const raw = localStorage.getItem(HAPTICS_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

let enabled = loadHapticsEnabled();

export function saveHapticsEnabled(value: boolean): void {
  enabled = value;
  try {
    localStorage.setItem(HAPTICS_KEY, value ? '1' : '0');
  } catch {
    /* stockage indisponible */
  }
}

const run = (fn: () => Promise<void>) => {
  if (!enabled || !hapticsAvailable()) return;
  fn().catch(() => { /* appareil sans moteur de vibration */ });
};

export const haptics = {
  /** Choix d'une réponse : petit tapotement. */
  tap: () => run(() => Haptics.impact({ style: ImpactStyle.Light })),
  /** Bonne réponse. */
  success: () => run(() => Haptics.notification({ type: NotificationType.Success })),
  /** Mauvaise réponse : double tapotement, sans être brutal. */
  wrong: () => run(() => Haptics.notification({ type: NotificationType.Warning })),
  /** Récompense (niveau, succès, record). */
  reward: () => run(() => Haptics.impact({ style: ImpactStyle.Heavy })),
};
