// Mode Aventure : chaque thème de la banque de questions devient une « aventure » de 5 étapes.
// Les questions ne sont jamais inventées ici : elles proviennent toutes de la banque sourcée
// (src/data/quizBank) — seuls le découpage et la présentation sont définis dans ce fichier.

import type { LocalizedIslamicQuizQuestion } from '../i18n/islamicQuizzesTranslations';
import { QUESTIONS_PER_LEVEL } from '../utils/gamification';
import { shuffleSeeded } from '../utils/quizShuffle';
import type { QuizDifficulty } from '../types';

export interface AdventureDef {
  /** Identifiant stable (clé de la progression enregistrée sur l'appareil). */
  id: string;
  /** Préfixe des identifiants de questions de la banque. */
  prefix: string;
  title: { fr: string; ar: string; en: string };
  gloss: { fr: string; ar: string; en: string };
  /** Décor illustrant la carte. */
  decor: string;
  /** Objet uniquement (aucun être vivant). */
  icon: string;
}

export const LEVELS_PER_ADVENTURE = 5;
/** Nombre maximum d'étoiles d'une aventure (affiché « ⭐ x/15 »). */
export const ADVENTURE_MAX_STARS = LEVELS_PER_ADVENTURE * 3;

export const ADVENTURES: AdventureDef[] = [
  {
    id: 'adab', prefix: 'adab_',
    title: { fr: 'Al-Adab', ar: 'الْأَدَبُ', en: 'Al-Adab' },
    gloss: { fr: 'Les bonnes manières', ar: 'حُسْنُ الْخُلُقِ', en: 'Good manners' },
    decor: 'bibliotheque', icon: '🌿',
  },
  {
    id: 'aq', prefix: 'aq_',
    title: { fr: 'At-Tawhîd', ar: 'التَّوْحِيدُ', en: 'At-Tawhīd' },
    gloss: { fr: 'La foi en Allah', ar: 'الْإِيمَانُ بِاللَّهِ', en: 'Faith in Allah' },
    decor: 'chemin-mosquee', icon: '💠',
  },
  {
    id: 'qr', prefix: 'qr_',
    title: { fr: 'Al-Qur’ân', ar: 'الْقُرْآنُ', en: 'Al-Qur’ān' },
    gloss: { fr: 'Le Livre d’Allah', ar: 'كِتَابُ اللَّهِ', en: 'The Book of Allah' },
    decor: 'salle-lecture', icon: '📖',
  },
  {
    id: 'pr', prefix: 'pr_',
    title: { fr: 'As-Salât', ar: 'الصَّلَاةُ', en: 'As-Salāh' },
    gloss: { fr: 'La prière et la purification', ar: 'الصَّلَاةُ وَالطَّهَارَةُ', en: 'Prayer & purification' },
    decor: 'esplanade-podium', icon: '📿',
  },
  {
    id: 'pl', prefix: 'pl_',
    title: { fr: 'Al-Arkân', ar: 'الْأَرْكَانُ', en: 'Al-Arkān' },
    gloss: { fr: 'Jeûne, zakât et hajj', ar: 'الصِّيَامُ وَالزَّكَاةُ وَالْحَجُّ', en: 'Fasting, zakāt & hajj' },
    decor: 'salle-lecture', icon: '🌙',
  },
  {
    id: 'sr', prefix: 'sr_',
    title: { fr: 'As-Sîra', ar: 'السِّيرَةُ', en: 'As-Sīrah' },
    gloss: { fr: 'La vie du Prophète ﷺ', ar: 'سِيرَةُ النَّبِيِّ ﷺ', en: 'Life of the Prophet ﷺ' },
    decor: 'chemin-mosquee', icon: '🕌',
  },
  {
    id: 'pp', prefix: 'pp_',
    title: { fr: 'Al-Anbiyâ', ar: 'الْأَنْبِيَاءُ', en: 'Al-Anbiyā’' },
    gloss: { fr: 'Les prophètes et messagers', ar: 'النَّبِيُّونَ وَالرُّسُلُ', en: 'Prophets & messengers' },
    decor: 'arche-parchemin', icon: '📜',
  },
  {
    id: 'cp', prefix: 'cp_',
    title: { fr: 'As-Sahâba', ar: 'الصَّحَابَةُ', en: 'As-Sahābah' },
    gloss: { fr: 'Les compagnons et califes', ar: 'الصَّحَابَةُ وَالْخُلَفَاءُ', en: 'Companions & caliphs' },
    decor: 'etoile-pedestale', icon: '🏺',
  },
  {
    id: 'mn', prefix: 'mn_',
    title: { fr: 'Al-Akhlâq', ar: 'الْأَخْلَاقُ', en: 'Al-Akhlāq' },
    gloss: { fr: 'L’éthique et les invocations', ar: 'الْأَخْلَاقُ وَالْأَذْكَارُ', en: 'Ethics & invocations' },
    decor: 'arche-parchemin', icon: '🪔',
  },
];

/** Les 18 questions historiques (identifiants `quiz_*`) rangées dans leur thème. */
const LEGACY_THEME: Record<string, string> = {
  quiz_adab_verite: 'adab_', quiz_hilm_force: 'adab_', quiz_hilm_rifq: 'adab_', quiz_hilm_colere_remede: 'adab_',
  quiz_piliers_islam: 'aq_', quiz_piliers_foi: 'aq_', quiz_zakat: 'aq_', quiz_ange_jibril: 'aq_',
  quiz_sourate_fatiha: 'qr_', quiz_nombre_sourates: 'qr_', quiz_sourate_longue: 'qr_', quiz_laylat_qadr: 'qr_',
  quiz_ablutions_ordre: 'pr_', quiz_nombre_prieres: 'pr_', quiz_rakats_fajr: 'pr_',
  quiz_mois_hegire: 'pp_', quiz_prophete_arche: 'pp_', quiz_calife_othman: 'pp_',
};

export const ALL_THEMES = 'all';

/** Questions d’un thème (`all` = toute la banque). */
export function themePool(prefix: string, quizzes: LocalizedIslamicQuizQuestion[]): LocalizedIslamicQuizQuestion[] {
  if (prefix === ALL_THEMES) return quizzes;
  return quizzes.filter((q) => q.id.startsWith(prefix) || LEGACY_THEME[q.id] === prefix);
}

/** Étapes d’une aventure = la banque du thème parcourue en entier (rotation), 10 questions par étape. */
export function levelQuestions(
  pool: LocalizedIslamicQuizQuestion[],
  adventureId: string,
  levelIndex: number
): LocalizedIslamicQuizQuestion[] {
  const order = shuffleSeeded(pool, `aventure_${adventureId}`);
  if (!order.length) return [];
  const picked: LocalizedIslamicQuizQuestion[] = [];
  const start = levelIndex * QUESTIONS_PER_LEVEL;
  for (let k = 0; k < QUESTIONS_PER_LEVEL; k++) picked.push(order[(start + k) % order.length]);
  return shuffleSeeded(picked, `etape_${adventureId}_${levelIndex}`);
}

/** Tirage d’un quiz thématique : 10 questions du thème et du niveau choisis. */
export function thematicQuestions(
  pool: LocalizedIslamicQuizQuestion[],
  prefix: string,
  difficulty: QuizDifficulty | 'all',
  seed: string
): LocalizedIslamicQuizQuestion[] {
  const filtered = difficulty === 'all' ? pool : pool.filter((q) => q.difficulty === difficulty);
  const source = filtered.length ? filtered : pool;
  return shuffleSeeded(source, `theme_${prefix}_${seed}`).slice(0, QUESTIONS_PER_LEVEL);
}

/** Une aventure est terminée quand chacune de ses étapes est réussie (au moins une étoile). */
export function isAdventureComplete(levels: number[] | undefined): boolean {
  for (let i = 0; i < LEVELS_PER_ADVENTURE; i++) {
    if (!levels || (levels[i] || 0) < 1) return false;
  }
  return true;
}

/** Première étape à jouer : la première non réussie (ou la première si l'aventure est terminée). */
export function nextLevelIndex(levels: number[] | undefined): number {
  for (let i = 0; i < LEVELS_PER_ADVENTURE; i++) {
    if (!levels || (levels[i] || 0) < 1) return i;
  }
  return 0;
}

export type ThematicChoice = { prefix: string; difficulty: QuizDifficulty | 'all' };
export type PlayConfig =
  | { mode: 'adventure'; adventureId: string; levelIndex: number }
  | ({ mode: 'thematic' } & ThematicChoice);
