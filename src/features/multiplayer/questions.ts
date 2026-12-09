import { QUIZ_BANK_PART_1, TrilingualQuizEntry } from '../../data/quizBank/bankPart1';
import { QUIZ_BANK_PART_2 } from '../../data/quizBank/bankPart2';
import { QUIZ_BANK_ADAB } from '../../data/quizBank/adabBank';
import { ANSWER_GRACE_MS, POINTS_CORRECT, POINTS_SPEED_BONUS_MAX, QUESTIONS_PER_GAME, QUESTION_SECONDS } from './constants';

/** Banque de questions sourcées de Nour (150 questions en français, arabe et anglais ; l'Adab en tête). */
export const ALL_QUESTIONS: TrilingualQuizEntry[] = [...QUIZ_BANK_ADAB, ...QUIZ_BANK_PART_1, ...QUIZ_BANK_PART_2];
export const QUESTION_BY_ID = new Map<string, TrilingualQuizEntry>(ALL_QUESTIONS.map((q) => [q.id, q]));

export type QuizLang = 'fr' | 'en' | 'ar';

export function toQuizLang(language: string): QuizLang {
  return language === 'ar' || language === 'en' ? language : 'fr';
}

/** Tire des questions au hasard, sans doublon, en mélangeant les niveaux. */
export function pickQuestionIds(count = QUESTIONS_PER_GAME, rand: () => number = Math.random): string[] {
  const ids = ALL_QUESTIONS.map((q) => q.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, Math.min(count, ids.length));
}

/**
 * Points d'une question : 100 pour une bonne réponse, plus jusqu'à 50 de bonus de rapidité.
 * `elapsedMs` est mesuré avec l'heure du serveur (début de question et réponse), jamais avec l'horloge du téléphone.
 */
export function computeGain(isCorrect: boolean, elapsedMs: number, seconds = QUESTION_SECONDS): number {
  if (!isCorrect) return 0;
  const total = seconds * 1000;
  if (elapsedMs > total + ANSWER_GRACE_MS) return 0;
  const ratio = Math.min(1, Math.max(0, 1 - elapsedMs / total));
  return POINTS_CORRECT + Math.round(POINTS_SPEED_BONUS_MAX * ratio);
}
