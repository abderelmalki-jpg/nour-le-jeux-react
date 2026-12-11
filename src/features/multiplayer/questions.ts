import { QUIZ_BANK_PART_1, TrilingualQuizEntry } from '../../data/quizBank/bankPart1';
import { QUIZ_BANK_PART_2 } from '../../data/quizBank/bankPart2';
import { QUIZ_BANK_ADAB } from '../../data/quizBank/adabBank';
import { QUIZ_BANK_PART_3 } from '../../data/quizBank/bankPart3';
import { QUIZ_BANK_PETITS, type PetitsQuizEntry } from '../../data/quizBank/bankPetits';
import { ANSWER_GRACE_MS, POINTS_CORRECT, POINTS_SPEED_BONUS_MAX, QUESTIONS_PER_GAME, QUESTION_SECONDS, type RoomLevel } from './constants';

/** Banque complète (plus de 1 000 questions, FR / AR / EN) : même contenu que le mode solo. */
/** Entrée utilisable en multijoueur : banque commune, plus le niveau « Petits ». */
export type MpQuizEntry = TrilingualQuizEntry | PetitsQuizEntry;

export const ALL_QUESTIONS: MpQuizEntry[] = [...QUIZ_BANK_ADAB, ...QUIZ_BANK_PART_1, ...QUIZ_BANK_PART_2, ...QUIZ_BANK_PART_3, ...QUIZ_BANK_PETITS];
export const QUESTION_BY_ID = new Map<string, MpQuizEntry>(ALL_QUESTIONS.map((q) => [q.id, q]));

export type QuizLang = 'fr' | 'en' | 'ar';

export function toQuizLang(language: string): QuizLang {
  return language === 'ar' || language === 'en' ? language : 'fr';
}

/** Tire des questions au hasard, sans doublon, au niveau choisi (« mixte » = tous les niveaux). */
export function pickQuestionIds(count = QUESTIONS_PER_GAME, level: RoomLevel = 'mixte', rand: () => number = Math.random): string[] {
  // « Tous niveaux » exclut les questions « Petits » : elles ne se tirent que si on les choisit.
  const pool = level === 'mixte' ? ALL_QUESTIONS.filter((q) => q.difficulty !== 'petits') : ALL_QUESTIONS.filter((q) => q.difficulty === level);
  const ids = pool.map((q) => q.id);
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
export function computeGain(isCorrect: boolean, elapsedMs: number, seconds = QUESTION_SECONDS, untimed = false): number {
  if (!isCorrect) return 0;
  // Sans minuteur : la bonne réponse vaut 100 points, sans bonus de rapidité.
  if (untimed) return POINTS_CORRECT;
  const total = seconds * 1000;
  if (elapsedMs > total + ANSWER_GRACE_MS) return 0;
  const ratio = Math.min(1, Math.max(0, 1 - elapsedMs / total));
  return POINTS_CORRECT + Math.round(POINTS_SPEED_BONUS_MAX * ratio);
}
