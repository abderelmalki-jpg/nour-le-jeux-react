// Rappels locaux (notifications Capacitor) — rétention.
// Sur web : inertes. Sur Android : à chaque ouverture du jeu et à chaque fin de partie, on
// reprogramme trois rappels ponctuels. Comme ils sont recalculés à chaque visite, ils ne
// partent que si le joueur ne revient pas :
//   1. à l'heure habituelle du joueur, le lendemain d'une partie (ou aujourd'hui s'il n'a pas encore joué) ;
//   2. une relance 3 jours après ;
//   3. une dernière relance 7 jours après.

import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { loadQuizStreak } from './quizLeaderboard';

const LAST_SESSION_HOUR_KEY = 'nour_last_session_hour';

/** Ancien rappel quotidien répété (versions précédentes) : on le supprime. */
const LEGACY_REMINDER_ID = 1001;
const REMINDER_IDS = { daily: 1010, away3: 1011, away7: 1012 } as const;

type Lang = 'fr' | 'ar' | 'en';

const TEXTS: Record<Lang, {
  streak: (n: number) => { title: string; body: string };
  daily: { title: string; body: string }[];
  away3: { title: string; body: string };
  away7: { title: string; body: string };
}> = {
  fr: {
    streak: (n) => ({ title: `Ta série de ${n} jours t’attend`, body: 'Une partie suffit pour la garder.' }),
    daily: [
      { title: 'Le quiz de l’Adab t’attend', body: 'Quelques questions suffisent pour progresser.' },
      { title: 'Une question de lumière', body: 'Défie ta famille avec un code de partie.' },
      { title: 'Un quiz en famille ?', body: 'Un moment calme : quelques questions d’Adab ensemble.' },
    ],
    away3: { title: 'Un petit quiz aujourd’hui ?', body: 'Quelques minutes suffisent pour reprendre.' },
    away7: { title: 'Ça fait une semaine', body: 'De nouvelles questions t’attendent dans NOUR.' },
  },
  ar: {
    streak: (n) => ({ title: `سِلْسِلَتُكَ ${n} أَيَّامٍ فِي انْتِظَارِكَ`, body: 'يَكْفِي دَوْرٌ وَاحِدٌ لِلْحِفَاظِ عَلَيْهَا.' }),
    daily: [
      { title: 'اخْتِبَارُ الْأَدَبِ يَنْتَظِرُكَ', body: 'بِضْعَةُ أَسْئِلَةٍ تَكْفِي لِلتَّقَدُّمِ.' },
      { title: 'سُؤَالٌ مِنْ نُورٍ', body: 'تَحَدَّ عَائِلَتَكَ بِرَمْزِ غُرْفَةٍ.' },
      { title: 'اخْتِبَارٌ مَعَ الْعَائِلَةِ؟', body: 'لَحْظَةُ هُدُوءٍ مَعَ أَسْئِلَةٍ فِي الْأَدَبِ.' },
    ],
    away3: { title: 'اخْتِبَارٌ صَغِيرٌ الْيَوْمَ؟', body: 'دَقَائِقُ قَلِيلَةٌ تَكْفِي لِلْعَوْدَةِ.' },
    away7: { title: 'مَرَّ أُسْبُوعٌ', body: 'أَسْئِلَةٌ جَدِيدَةٌ تَنْتَظِرُكَ فِي NOUR.' },
  },
  en: {
    streak: (n) => ({ title: `Your ${n}-day streak is waiting`, body: 'One game is enough to keep it.' }),
    daily: [
      { title: 'The Adab quiz is waiting', body: 'A few questions are enough to make progress.' },
      { title: 'A question of light', body: 'Challenge your family with a room code.' },
      { title: 'A family quiz?', body: 'A calm moment: a few Adab questions together.' },
    ],
    away3: { title: 'A quick quiz today?', body: 'A few minutes is enough to pick up again.' },
    away7: { title: 'It has been a week', body: 'New questions are waiting for you in NOUR.' },
  },
};

const currentLang = (): Lang => {
  try {
    const saved = localStorage.getItem('nour_preferred_lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // français par défaut
  }
  return 'fr';
};

export const isNotificationsSupported = (): boolean =>
  Capacitor.isNativePlatform() && typeof LocalNotifications !== 'undefined';

const todayKey = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Prochaine occurrence de l'heure donnée : aujourd'hui si elle n'est pas passée et que `skipToday` est faux, sinon demain. */
function nextAt(hour: number, skipToday: boolean): Date {
  const at = new Date();
  at.setHours(Math.min(23, Math.max(0, hour)), 0, 0, 0);
  if (skipToday || at.getTime() <= Date.now() + 60_000) at.setDate(at.getDate() + 1);
  return at;
}

const addDays = (d: Date, days: number): Date => new Date(d.getTime() + days * 24 * 60 * 60 * 1000);

/**
 * (Re)programme les rappels à partir de l'heure habituelle du joueur et de sa série.
 * Ne fait rien sur web. Silencieux si la permission est refusée.
 */
export async function scheduleReminders(hour: number): Promise<void> {
  if (!isNotificationsSupported()) return;

  try {
    let perm = (await LocalNotifications.checkPermissions()).display;
    if (perm === 'prompt') {
      perm = (await LocalNotifications.requestPermissions()).display;
    }
    if (perm !== 'granted') return;

    await LocalNotifications.cancel({
      notifications: [LEGACY_REMINDER_ID, REMINDER_IDS.daily, REMINDER_IDS.away3, REMINDER_IDS.away7].map((id) => ({ id })),
    });

    const L = TEXTS[currentLang()];
    const streak = loadQuizStreak();
    const playedToday = streak.lastDate === todayKey();
    const first = nextAt(hour, playedToday);
    // La série vue à l'heure du rappel : si le joueur a joué aujourd'hui, elle sera à garder demain.
    const daily = streak.current >= 2 ? L.streak(streak.current) : L.daily[Math.floor(Math.random() * L.daily.length)];

    await LocalNotifications.schedule({
      notifications: [
        { id: REMINDER_IDS.daily, ...daily, schedule: { at: first, allowWhileIdle: true } },
        { id: REMINDER_IDS.away3, ...L.away3, schedule: { at: addDays(first, 3), allowWhileIdle: true } },
        { id: REMINDER_IDS.away7, ...L.away7, schedule: { at: addDays(first, 7), allowWhileIdle: true } },
      ],
    });
  } catch (e) {
    // Les notifications ne doivent jamais bloquer le jeu
    console.warn('Local notifications unavailable:', e);
  }
}

/**
 * Mémorise l'heure de la session en cours puis (re)programme les rappels.
 * À appeler à l'ouverture du jeu et après chaque partie.
 */
export async function refreshDailyReminder(): Promise<void> {
  if (!isNotificationsSupported()) return;

  const hour = new Date().getHours();
  try {
    localStorage.setItem(LAST_SESSION_HOUR_KEY, String(hour));
  } catch {
    // storage peut être indisponible (mode privé) — on continue avec l'heure courante
  }
  await scheduleReminders(hour);
}
