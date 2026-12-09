// Types partagés du quiz NOUR (le mode histoire et ses 5 chapitres ont été retirés).

export type QuizDifficulty = 'facile' | 'moyen' | 'difficile';

export interface IslamicQuizQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: QuizDifficulty;
  /** Mot-clé ou expression en arabe affiché au-dessus de la question (calligraphie). */
  arabic?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hadithOrQuranRef?: string;
  xpReward: number;
}
