// Démarrage du jeu : les étapes réelles du chargement, affichées par l'écran d'accueil (splash).
// Rien n'est simulé : chaque étape correspond à un vrai travail (polices, questions, connexion, décors).

import { useEffect, useMemo, useState } from 'react';

export type StartupStepId = 'ui' | 'quiz' | 'firebase' | 'decors';

type QuizApi = typeof import('../i18n/islamicQuizzesTranslations');
type LocalizedQuiz = import('../i18n/islamicQuizzesTranslations').LocalizedIslamicQuizQuestion;

let quizApi: QuizApi | null = null;
let quizPromise: Promise<QuizApi> | null = null;
let firebasePromise: Promise<void> | null = null;

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = setTimeout(() => reject(new Error(`${label}: délai dépassé`)), ms);
    promise.then(
      (value) => { clearTimeout(id); resolve(value); },
      (error) => { clearTimeout(id); reject(error); }
    );
  });
}

/** Attend que les polices du jeu soient prêtes (sinon la police de secours s'affiche). */
async function waitForFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load('800 16px "Baloo 2"', 'NOUR'),
      document.fonts.load('700 16px "Baloo Bhaijaan 2"', 'نُور'),
      document.fonts.load('400 16px Amiri', 'بِسْمِ اللَّهِ'),
    ]);
  } catch {
    /* police indisponible : le système utilise la police de secours */
  }
}

/**
 * Charge la banque de questions (embarquée dans l'application : instantané et disponible hors ligne).
 * Les questions sont validées avant d'être intégrées, jamais lues en ligne : ce chargement ne fait que
 * ouvrir le module qui les contient.
 */
export function loadQuizData(): Promise<number> {
  if (!quizPromise) {
    quizPromise = import('../i18n/islamicQuizzesTranslations')
      .then((api) => {
        const count = api.getLocalizedIslamicQuizzes('fr').length;
        if (!count) throw new Error('banque de questions vide');
        quizApi = api;
        return api;
      })
      .catch((error: unknown) => {
        quizPromise = null;
        throw error;
      });
  }
  return quizPromise.then((api) => api.getLocalizedIslamicQuizzes('fr').length);
}

/** Questions localisées. Le splashscreen charge la banque avant le premier écran du jeu. */
export function getQuizzes(language: string): LocalizedQuiz[] {
  if (!quizApi) throw new Error('La banque de questions n’est pas encore chargée.');
  return quizApi.getLocalizedIslamicQuizzes(language);
}

/**
 * Questions de la langue en cours pour un écran du jeu.
 * La banque est déjà chargée par le splashscreen ; si un écran s'affiche sans passer par lui,
 * elle est chargée ici (liste vide le temps du chargement).
 */
export function useQuizzes(language: string): LocalizedQuiz[] {
  const [loaded, setLoaded] = useState(quizApi ? 1 : 0);
  useEffect(() => {
    if (quizApi) return;
    let alive = true;
    loadQuizData()
      .then(() => { if (alive) setLoaded((n) => n + 1); })
      .catch(() => { /* le splashscreen affiche l'erreur et propose de réessayer */ });
    return () => { alive = false; };
  }, []);
  return useMemo(() => (quizApi ? quizApi.getLocalizedIslamicQuizzes(language) : []), [language, loaded]);
}

/** Questions « Petits » de la langue en cours (niveau Enfant des modes solo). */
export function usePetitsQuizzes(language: string): LocalizedQuiz[] {
  const all = useQuizzes(language);
  return useMemo(() => (quizApi && all.length ? quizApi.getLocalizedPetitsQuizzes(language) : []), [language, all]);
}

/** Prépare la connexion anonyme à Firebase utilisée par les parties en famille. */
export function connectFirebase(): Promise<void> {
  if (!firebasePromise) {
    firebasePromise = import('../features/multiplayer/roomService')
      .then((service) => service.ensureUser())
      .then(() => undefined)
      .catch((error: unknown) => {
        firebasePromise = null;
        throw error;
      });
  }
  return firebasePromise;
}

function preloadImages(sources: string[]): Promise<void> {
  return Promise.all(
    sources.map(
      (src) =>
        new Promise<void>((resolve) => {
          const image = new Image();
          image.onload = () => resolve();
          image.onerror = () => resolve();
          image.src = src;
        })
    )
  ).then(() => undefined);
}

export interface StartupOutcome {
  /** Firebase n'a pas répondu : le jeu reste jouable seul, les parties en famille demandent une connexion. */
  offline: boolean;
}

/**
 * Lance les étapes en parallèle et signale la progression réelle (0 → 100).
 * Échoue uniquement si la banque de questions n'a pas pu être chargée : le jeu ne peut pas démarrer sans elle.
 */
export async function runStartup(
  decors: string[],
  onProgress: (percent: number, pending: StartupStepId) => void
): Promise<StartupOutcome> {
  const weights: Record<StartupStepId, number> = { ui: 25, quiz: 40, decors: 15, firebase: 20 };
  // Ordre d'affichage des étapes encore en cours : la plus importante donne son libellé
  const priority: StartupStepId[] = ['quiz', 'firebase', 'ui', 'decors'];
  const pending = new Set<StartupStepId>(priority);
  let done = 0;
  onProgress(3, 'quiz');

  const steps: Array<{ id: StartupStepId; run: () => Promise<unknown>; timeoutMs: number }> = [
    { id: 'ui', run: waitForFonts, timeoutMs: 5000 },
    { id: 'quiz', run: () => withTimeout(loadQuizData(), 20000, 'questions'), timeoutMs: 20000 },
    { id: 'decors', run: () => withTimeout(preloadImages(decors), 8000, 'décors'), timeoutMs: 8000 },
    { id: 'firebase', run: () => withTimeout(connectFirebase(), 6000, 'Firebase'), timeoutMs: 6000 },
  ];

  const results = await Promise.all(
    steps.map(async (step) => {
      let ok = true;
      try {
        await withTimeout(step.run(), step.timeoutMs, step.id);
      } catch {
        ok = false;
      }
      pending.delete(step.id);
      done += weights[step.id];
      onProgress(done, priority.find((id) => pending.has(id)) ?? 'decors');
      return { id: step.id, ok };
    })
  );

  const quizOk = results.find((r) => r.id === 'quiz')?.ok ?? false;
  if (!quizOk) throw new Error('questions indisponibles');
  return { offline: !results.find((r) => r.id === 'firebase')?.ok };
}
