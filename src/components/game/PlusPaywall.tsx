import React from 'react';
import { Bell, Gift, Sparkles, Star, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';

// Écran d'essai « NOUR Plus » (maquette) : 7 jours gratuits, rappel au jour 5,
// début au jour 7, annulable avant. Le paiement Google Play n'est PAS branché :
// cet écran n'est visible qu'en développement (?paywall=1) tant que ce n'est pas fait.

/** Prix annuel (17,99 € / an, soit environ 1,50 € par mois). En production, prendre le prix renvoyé par Google Play. */
const PRICE_PER_YEAR: Record<'fr' | 'ar' | 'en', string> = { fr: '17,99 €', ar: '17,99 €', en: '€17.99' };

const TEXTS = {
  fr: {
    restore: 'Restaurer les achats',
    title: 'Essaie NOUR Plus 7 jours,',
    titleSoft: 'sans surprise.',
    sub: 'On te prévient avant que ça commence.',
    steps: [
      ['Aujourd’hui', 'Accès complet à NOUR Plus, gratuitement.'],
      ['Jour 5', 'Un rappel pour décider tranquillement.'],
      ['Jour 7', 'Début de l’abonnement. Annulable avant, depuis Google Play.'],
    ],
    price: (p: string) => `0 € aujourd’hui, puis ${p} par an`,
    perMonth: 'soit environ 1,50 € par mois',
    cta: 'Commencer l’essai gratuit',
    later: 'Plus tard',
    free: 'Le jeu actuel reste gratuit, avec ou sans NOUR Plus.',
  },
  ar: {
    restore: 'اسْتِعَادَةُ المُشْتَرَيَاتِ',
    title: 'جَرِّبْ NOUR Plus سَبْعَةَ أَيَّامٍ،',
    titleSoft: 'بِلَا مُفَاجَآتٍ.',
    sub: 'نُنَبِّهُكَ قَبْلَ أَنْ يَبْدَأَ الاشْتِرَاكُ.',
    steps: [
      ['اليَوْمَ', 'وُصُولٌ كَامِلٌ إِلَى NOUR Plus مَجَّانًا.'],
      ['اليَوْمُ الخَامِسُ', 'تَذْكِيرٌ لِتُقَرِّرَ بِهُدُوءٍ.'],
      ['اليَوْمُ السَّابِعُ', 'بِدَايَةُ الاشْتِرَاكِ. يُمْكِنُ إِلْغَاؤُهُ قَبْلَ ذَلِكَ مِنْ Google Play.'],
    ],
    price: (p: string) => `0 € اليَوْمَ، ثُمَّ ${p} فِي السَّنَةِ`,
    perMonth: 'أَيْ حَوَالَيْ 1,50 € فِي الشَّهْرِ',
    cta: 'ابْدَأِ التَّجْرِبَةَ المَجَّانِيَّةَ',
    later: 'لَاحِقًا',
    free: 'تَبْقَى اللُّعْبَةُ الحَالِيَّةُ مَجَّانِيَّةً، مَعَ NOUR Plus أَوْ بِدُونِهِ.',
  },
  en: {
    restore: 'Restore purchases',
    title: 'Try NOUR Plus for 7 days,',
    titleSoft: 'no surprises.',
    sub: 'We’ll let you know before it starts.',
    steps: [
      ['Today', 'Full access to NOUR Plus, for free.'],
      ['Day 5', 'A reminder so you can decide calmly.'],
      ['Day 7', 'Your subscription starts. Cancel before, from Google Play.'],
    ],
    price: (p: string) => `€0 today, then ${p} per year`,
    perMonth: 'about €1.50 a month',
    cta: 'Start the free trial',
    later: 'Not now',
    free: 'The current game stays free, with or without NOUR Plus.',
  },
} as const;

const STEP_ICONS = [Gift, Bell, Star];

export const PlusPaywall: React.FC<{ onClose: () => void; onStartTrial?: () => void }> = ({ onClose, onStartTrial }) => {
  const { language, isRtl } = useLanguage();
  const lang = (language in TEXTS ? language : 'fr') as keyof typeof TEXTS;
  const L = TEXTS[lang];

  const close = () => { soundManager.playSelect(); onClose(); };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-modal-backdrop n-root select-none" role="dialog" aria-modal="true">
      <div className="n-card n-modal relative max-w-sm !px-5 !pb-4 !pt-3">
        <div className="flex items-center justify-between">
          <button type="button" onClick={close} aria-label={L.later} className="grid h-8 w-8 place-items-center rounded-full text-[#8a6d45] hover:bg-[#fff3cf]">
            <X className="h-4 w-4" />
          </button>
          <button type="button" disabled={!onStartTrial} className="text-[11px] font-bold text-[#8a6d45] underline-offset-2 hover:underline disabled:opacity-60">
            {L.restore}
          </button>
        </div>

        <span className="mx-auto mt-1 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-b from-[#ffd96b] to-[#f0a91c] text-[#6b3f00] shadow-[0_3px_0_#b8770a] n-rise">
          <Sparkles className="h-7 w-7" />
        </span>

        <h2 className="mt-3 text-center text-2xl font-extrabold leading-tight text-[#0a3d56]">
          {L.title}
          <span className="block text-[#8a9aa3]">{L.titleSoft}</span>
        </h2>
        <p className="mt-1 text-center text-xs font-bold text-[#8a6d45]">{L.sub}</p>

        <ol className="n-card-inset mt-4 flex flex-col gap-0 p-3">
          {L.steps.map(([when, what], i) => {
            const Icon = STEP_ICONS[i];
            const last = i === L.steps.length - 1;
            return (
              <li key={when} className="flex gap-3">
                <span className="flex flex-col items-center">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-[#1a7796] text-white' : 'border-2 border-[#d9c397] bg-white text-[#a2762c]'}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  {!last && <span className="my-1 w-0.5 flex-1 border-s-2 border-dotted border-[#d9c397]" />}
                </span>
                <span className={`min-w-0 ${last ? '' : 'pb-3'}`}>
                  <span className="block text-sm font-extrabold text-[#0a3d56]">{when}</span>
                  <span className="block text-xs font-bold leading-snug text-[#8a6d45]">{what}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <p className="mt-3 text-center text-sm font-extrabold text-[#0a3d56]">{L.price(PRICE_PER_YEAR[lang])}</p>
        <p className="text-center text-xs font-bold text-[#1f7a2b]">{L.perMonth}</p>
        <button
          type="button"
          onClick={() => { soundManager.playSelect(); onStartTrial?.(); }}
          disabled={!onStartTrial}
          className="n-btn n-btn-teal mt-2 w-full disabled:opacity-70"
        >
          {L.cta}
        </button>
        <button type="button" onClick={close} className="mt-2 w-full py-1 text-center text-sm font-bold text-[#8a6d45]">
          {L.later}
        </button>
        <p className="mt-1 text-center text-[11px] font-bold text-[#a2762c]">{L.free}</p>
      </div>
    </div>
  );
};
