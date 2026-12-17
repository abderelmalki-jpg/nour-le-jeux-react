import type { LocalizedIslamicQuizQuestion } from '../i18n/islamicQuizzesTranslations';

import nuhBook from './prophets/01_nuh_book.json';
import adamBook from './prophets/02_adam_book.json';
import ibrahimBook from './prophets/03_ibrahim_book.json';
import ismailBook from './prophets/04_ismail_book.json';
import yusufBook from './prophets/05_yusuf_book.json';
import musaBook from './prophets/06_musa_book.json';
import dawudBook from './prophets/07_dawud_book.json';
import sulaymanBook from './prophets/08_sulayman_book.json';
import isaBook from './prophets/09_isa_book.json';
import muhammadBook from './prophets/10_muhammad_book.json';

interface RawBook {
  book: {
    id: string;
    slug: string;
    titles: { fr: { text: string } };
    subtitles: { fr: { text: string } };
    sourceReferences: Array<{ id: string; exactReference: string }>;
    chapters: Array<{
      id: string;
      order: number;
      titles: { fr: { text: string } };
      passages: Array<{
        id: string;
        order: number;
        sourceReferenceIds: string[];
        variants: {
          fr: {
            text?: string;
            segments?: Array<{ text: string }>;
          };
        };
      }>;
    }>;
  };
  quizQuestions: Array<{
    id: string;
    correctOptionId: string;
    sourceReferenceId: string;
    translations: {
      fr: {
        prompt: string;
        options: Array<{ id: string; label: string }>;
        explanation: string;
      };
    };
  }>;
}

export interface ProphetChapter {
  id: string;
  title: string;
  passages: Array<{
    id: string;
    text: string;
    refs: string[];
  }>;
}

export interface ProphetStory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  chapters: ProphetChapter[];
  questions: LocalizedIslamicQuizQuestion[];
}

const RAW_BOOKS: RawBook[] = [
  adamBook as unknown as RawBook,
  nuhBook as unknown as RawBook,
  ibrahimBook as unknown as RawBook,
  ismailBook as unknown as RawBook,
  yusufBook as unknown as RawBook,
  musaBook as unknown as RawBook,
  dawudBook as unknown as RawBook,
  sulaymanBook as unknown as RawBook,
  isaBook as unknown as RawBook,
  muhammadBook as unknown as RawBook,
];

export const PROPHET_STORIES: ProphetStory[] = RAW_BOOKS.map((raw) => {
  const book = raw?.book;
  const refMap = new Map(
    (book?.sourceReferences ?? []).map((r) => [r.id, r.exactReference])
  );

  const chapters: ProphetChapter[] = (book?.chapters ?? []).map((ch) => ({
    id: ch.id,
    title: ch.titles?.fr?.text ?? '',
    passages: (ch.passages ?? []).map((p) => ({
      id: p.id,
      text: p.variants?.fr?.text ?? (p.variants?.fr?.segments ?? []).map((s) => s.text).join(' '),
      refs: (p.sourceReferenceIds ?? []).map((rid) => refMap.get(rid) || rid),
    })),
  }));

  const questions: LocalizedIslamicQuizQuestion[] = (raw?.quizQuestions ?? []).map((q) => {
    const fr = q.translations?.fr;
    const options = fr?.options ?? [];
    const correctIndex = Math.max(
      0,
      options.findIndex((o) => o.id === q.correctOptionId)
    );
    return {
      id: q.id,
      category: book?.titles?.fr?.text ?? '',
      difficulty: 'facile',
      question: fr?.prompt ?? '',
      options: options.map((o) => o.label),
      correctIndex,
      explanation: fr?.explanation ?? '',
      ref: refMap.get(q.sourceReferenceId) || q.sourceReferenceId,
      xpReward: 15,
    };
  });

  return {
    id: book?.id ?? '',
    slug: book?.slug ?? '',
    title: book?.titles?.fr?.text ?? '',
    subtitle: book?.subtitles?.fr?.text ?? '',
    chapters,
    questions,
  };
});

export function getProphetStory(id: string): ProphetStory | undefined {
  return PROPHET_STORIES.find((p) => p.id === id);
}
