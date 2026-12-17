// Niveau du joueur (Enfant, Adulte, Étudiant, Tout) : choisi dans chaque mode solo, gardé d'une partie à l'autre.
// Les questions « Petits » (identifiants petits_*) ne sortent qu'au niveau Enfant.
import { useEffect, useState } from 'react';

export const PLAYER_LEVELS = ['enfant', 'adulte', 'etudiant', 'tout'] as const;
export type PlayerLevel = (typeof PLAYER_LEVELS)[number];

const STORAGE_KEY = 'nour_player_level_v1';
const EVENT = 'nour:player-level';
const DEFAULT_LEVEL: PlayerLevel = 'adulte';

/** Difficultés de la banque retenues pour chaque niveau (hors Enfant, qui a sa propre banque). */
const LEVEL_DIFFICULTIES: Record<Exclude<PlayerLevel, 'tout' | 'enfant'>, string[]> = {
  adulte: ['facile', 'moyen'],
  etudiant: ['moyen', 'difficile'],
};

export const isPetits = (id: string) => id.startsWith('petits_');

export function loadPlayerLevel(): PlayerLevel {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v && (PLAYER_LEVELS as readonly string[]).includes(v)) return v as PlayerLevel;
  } catch { /* stockage indisponible */ }
  return DEFAULT_LEVEL;
}

export function savePlayerLevel(level: PlayerLevel): void {
  try { localStorage.setItem(STORAGE_KEY, level); } catch { /* stockage indisponible */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: level }));
}

/** Niveau courant, partagé entre les écrans ouverts. */
export function usePlayerLevel(): [PlayerLevel, (level: PlayerLevel) => void] {
  const [level, setLevel] = useState<PlayerLevel>(loadPlayerLevel);
  useEffect(() => {
    const on = (e: Event) => setLevel((e as CustomEvent<PlayerLevel>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return [level, savePlayerLevel];
}

/** Questions d'un niveau, sans repli. Le niveau Enfant est strictement isolé (questions petits_* uniquement). */
export function strictLevelPool<T extends { id: string; difficulty: string }>(pool: T[], level: PlayerLevel): T[] {
  if (level === 'enfant') return pool.filter((q) => isPetits(q.id));
  if (level === 'tout') return pool.filter((q) => !isPetits(q.id));
  const keep = LEVEL_DIFFICULTIES[level];
  return pool.filter((q) => !isPetits(q.id) && keep.includes(q.difficulty));
}

/**
 * Questions d'un niveau. Si le thème en a trop peu pour une partie (`min`),
 * on reprend tout le thème (sans les questions Petits) pour Adulte/Étudiant,
 * mais on ne mélange jamais le niveau Enfant avec les autres niveaux.
 */
export function levelPool<T extends { id: string; difficulty: string }>(pool: T[], level: PlayerLevel, min = 10): T[] {
  const picked = strictLevelPool(pool, level);
  if (level === 'enfant') return picked;
  return picked.length >= min ? picked : pool.filter((q) => !isPetits(q.id));
}
