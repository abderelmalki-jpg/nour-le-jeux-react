import { soundManager } from './audio';

// Réglages de l'appareil (jamais envoyés) : son et pseudo des records.

const SOUND_KEY = 'nour_sound_v1';
const PSEUDO_KEY = 'nour_quiz_pseudo_v1';

export function loadSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  soundManager.setMuted(!enabled);
  try {
    localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    /* stockage indisponible */
  }
}

/** Applique le réglage de son enregistré au lancement. */
export function applySoundPreference(): void {
  soundManager.setMuted(!loadSoundEnabled());
}

export function loadPseudo(): string {
  try {
    return localStorage.getItem(PSEUDO_KEY) || '';
  } catch {
    return '';
  }
}

export function savePseudoName(name: string): void {
  try {
    localStorage.setItem(PSEUDO_KEY, name.trim().slice(0, 20));
  } catch {
    /* stockage indisponible */
  }
}
