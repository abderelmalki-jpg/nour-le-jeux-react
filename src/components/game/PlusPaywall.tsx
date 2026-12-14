import React, { useEffect, useState } from 'react';
import { Bell, Check, Gift, Loader2, Sparkles, Star, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { loadPlusOffer, manageSubscription, purchasePlus, restorePlus, isPlusActive, type PlusOffer } from '../../utils/billing';

// Écran d'essai « NOUR Plus » : 7 jours gratuits, rappel au jour 5, début au jour 7,
// annulable avant. Prix et offre lus dans Google Play (Android). En développement
// sur le web, une offre fictive à 17,99 € sert d'aperçu.

const DEV_OFFER: PlusOffer = { priceString: '17,99 €', price: 17.99, currencyCode: 'EUR', hasTrial: true };

const TEXTS = {
  fr: {
    restore: 'Restaurer les achats',
    title: 'Essaie NOUR Plus 7 jours,',
    titleSoft: 'sans surprise.',
    titleNoTrial: 'Passe à NOUR Plus',
    sub: 'On te prévient avant que ça commence.',
    steps: [
      ['Aujourd’hui', 'Accès complet à NOUR Plus, gratuitement.'],
      ['Jour 5', 'Un rappel pour décider tranquillement.'],
      ['Jour 7', 'Début de l’abonnement. Annulable avant, depuis Google Play.'],
    ],
    price: (p: string) => `Gratuit aujourd’hui, puis ${p} par an`,
    priceNoTrial: (p: string) => `${p} par an`,
    perMonth: (m: string) => `soit environ ${m} par mois`,
    cta: 'Commencer l’essai gratuit',
    ctaNoTrial: 'S’abonner',
    later: 'Plus tard',
    free: 'Le jeu actuel reste gratuit, avec ou sans NOUR Plus.',
    loading: 'Connexion à Google Play…',
    unavailable: 'NOUR Plus n’est pas disponible pour le moment. Vérifie ta connexion et réessaie plus tard.',
    error: 'Le paiement n’a pas abouti. Aucun montant n’a été prélevé.',
    restoredNone: 'Aucun abonnement NOUR Plus trouvé sur ce compte Google.',
    thanksTitle: 'Bienvenue dans NOUR Plus !',
    thanksSub: 'Ton abonnement est actif. Tu peux le gérer ou l’annuler à tout moment depuis Google Play.',
    manage: 'Gérer l’abonnement',
    close: 'Fermer',
  },
  ar: {
    restore: 'اسْتِعَادَةُ المُشْتَرَيَاتِ',
    title: 'جَرِّبْ NOUR Plus سَبْعَةَ أَيَّامٍ،',
    titleSoft: 'بِلَا مُفَاجَآتٍ.',
    titleNoTrial: 'اشْتَرِكْ فِي NOUR Plus',
    sub: 'نُنَبِّهُكَ قَبْلَ أَنْ يَبْدَأَ الاشْتِرَاكُ.',
    steps: [
      ['اليَوْمَ', 'وُصُولٌ كَامِلٌ إِلَى NOUR Plus مَجَّانًا.'],
      ['اليَوْمُ الخَامِسُ', 'تَذْكِيرٌ لِتُقَرِّرَ بِهُدُوءٍ.'],
      ['اليَوْمُ السَّابِعُ', 'بِدَايَةُ الاشْتِرَاكِ. يُمْكِنُ إِلْغَاؤُهُ قَبْلَ ذَلِكَ مِنْ Google Play.'],
    ],
    price: (p: string) => `مَجَّانًا اليَوْمَ، ثُمَّ ${p} فِي السَّنَةِ`,
    priceNoTrial: (p: string) => `${p} فِي السَّنَةِ`,
    perMonth: (m: string) => `أَيْ حَوَالَيْ ${m} فِي الشَّهْرِ`,
    cta: 'ابْدَأِ التَّجْرِبَةَ المَجَّانِيَّةَ',
    ctaNoTrial: 'اشْتَرِكْ',
    later: 'لَاحِقًا',
    free: 'تَبْقَى اللُّعْبَةُ الحَالِيَّةُ مَجَّانِيَّةً، مَعَ NOUR Plus أَوْ بِدُونِهِ.',
    loading: 'جَارٍ الاتِّصَالُ بِـ Google Play…',
    unavailable: 'NOUR Plus غَيْرُ مُتَاحٍ حَالِيًّا. تَحَقَّقْ مِنَ الاتِّصَالِ وَأَعِدِ المُحَاوَلَةَ لَاحِقًا.',
    error: 'لَمْ يَتِمَّ الدَّفْعُ. لَمْ يُقْتَطَعْ أَيُّ مَبْلَغٍ.',
    restoredNone: 'لَا يُوجَدُ اشْتِرَاكٌ فِي NOUR Plus عَلَى حِسَابِ Google هَذَا.',
    thanksTitle: 'مَرْحَبًا بِكَ فِي NOUR Plus!',
    thanksSub: 'اشْتِرَاكُكَ مُفَعَّلٌ. يُمْكِنُكَ إِدَارَتُهُ أَوْ إِلْغَاؤُهُ فِي أَيِّ وَقْتٍ مِنْ Google Play.',
    manage: 'إِدَارَةُ الاشْتِرَاكِ',
    close: 'إِغْلَاقٌ',
  },
  en: {
    restore: 'Restore purchases',
    title: 'Try NOUR Plus for 7 days,',
    titleSoft: 'no surprises.',
    titleNoTrial: 'Get NOUR Plus',
    sub: 'We’ll let you know before it starts.',
    steps: [
      ['Today', 'Full access to NOUR Plus, for free.'],
      ['Day 5', 'A reminder so you can decide calmly.'],
      ['Day 7', 'Your subscription starts. Cancel before, from Google Play.'],
    ],
    price: (p: string) => `Free today, then ${p} per year`,
    priceNoTrial: (p: string) => `${p} per year`,
    perMonth: (m: string) => `about ${m} a month`,
    cta: 'Start the free trial',
    ctaNoTrial: 'Subscribe',
    later: 'Not now',
    free: 'The current game stays free, with or without NOUR Plus.',
    loading: 'Connecting to Google Play…',
    unavailable: 'NOUR Plus isn’t available right now. Check your connection and try again later.',
    error: 'The payment didn’t go through. You haven’t been charged.',
    restoredNone: 'No NOUR Plus subscription found on this Google account.',
    thanksTitle: 'Welcome to NOUR Plus!',
    thanksSub: 'Your subscription is active. You can manage or cancel it anytime from Google Play.',
    manage: 'Manage subscription',
    close: 'Close',
  },
} as const;

const STEP_ICONS = [Gift, Bell, Star];

/** « environ 1,50 € » : prix annuel / 12, arrondi aux 10 centimes, dans la monnaie de Google Play. */
function monthlyLabel(offer: PlusOffer, lang: string): string {
  const monthly = Math.round((offer.price / 12) * 10) / 10;
  try {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar' : lang, {
      style: 'currency', currency: offer.currencyCode, minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(monthly);
  } catch {
    return monthly.toFixed(2);
  }
}

type Phase = 'loading' | 'ready' | 'unavailable' | 'buying' | 'done';

export const PlusPaywall: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { language, isRtl } = useLanguage();
  const lang = (language in TEXTS ? language : 'fr') as keyof typeof TEXTS;
  const L = TEXTS[lang];
  const [phase, setPhase] = useState<Phase>(isPlusActive() ? 'done' : 'loading');
  const [offer, setOffer] = useState<PlusOffer | null>(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (phase !== 'loading') return;
    let alive = true;
    void loadPlusOffer().then((o) => {
      if (!alive) return;
      const found = o ?? (import.meta.env.DEV ? DEV_OFFER : null);
      setOffer(found);
      setPhase(found ? 'ready' : 'unavailable');
    });
    return () => { alive = false; };
  }, [phase]);

  const close = () => { soundManager.playSelect(); onClose(); };

  const buy = async () => {
    if (!offer || phase !== 'ready') return;
    soundManager.playSelect();
    setNotice('');
    setPhase('buying');
    const res = await purchasePlus(offer);
    if (res === 'ok') {
      haptics.reward();
      setPhase('done');
    } else {
      if (res === 'error') setNotice(L.error);
      setPhase('ready');
    }
  };

  const restore = async () => {
    soundManager.playSelect();
    setNotice('');
    const active = await restorePlus();
    if (active) setPhase('done');
    else setNotice(L.restoredNone);
  };

  const trial = offer?.hasTrial ?? true;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-modal-backdrop n-root select-none" role="dialog" aria-modal="true">
      <div className="n-card n-modal relative max-w-sm !px-5 !pb-4 !pt-3">
        <div className="flex items-center justify-between">
          <button type="button" onClick={close} aria-label={L.close} className="grid h-8 w-8 place-items-center rounded-full text-[#8a6d45] hover:bg-[#fff3cf]">
            <X className="h-4 w-4" />
          </button>
          {phase !== 'done' && (
            <button type="button" onClick={restore} disabled={phase === 'buying'} className="text-[11px] font-bold text-[#8a6d45] underline-offset-2 hover:underline disabled:opacity-60">
              {L.restore}
            </button>
          )}
        </div>

        <span className="mx-auto mt-1 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-b from-[#ffd96b] to-[#f0a91c] text-[#6b3f00] shadow-[0_3px_0_#b8770a] n-rise">
          {phase === 'done' ? <Check className="h-7 w-7" strokeWidth={3} /> : <Sparkles className="h-7 w-7" />}
        </span>

        {phase === 'done' ? (
          <>
            <h2 className="mt-3 text-center text-2xl font-extrabold leading-tight text-[#0a3d56]">{L.thanksTitle}</h2>
            <p className="mt-2 text-center text-sm font-bold text-[#8a6d45]">{L.thanksSub}</p>
            <button type="button" onClick={() => { soundManager.playSelect(); void manageSubscription(); }} className="n-btn n-btn-teal n-btn-sm mx-auto mt-4">
              {L.manage}
            </button>
            <button type="button" onClick={close} className="n-btn n-btn-gold mt-3 w-full">{L.close}</button>
          </>
        ) : (
          <>
            <h2 className="mt-3 text-center text-2xl font-extrabold leading-tight text-[#0a3d56]">
              {trial ? L.title : L.titleNoTrial}
              {trial && <span className="block text-[#8a9aa3]">{L.titleSoft}</span>}
            </h2>
            {trial && <p className="mt-1 text-center text-xs font-bold text-[#8a6d45]">{L.sub}</p>}

            {trial && (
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
            )}

            {phase === 'loading' && (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-[#8a6d45]">
                <Loader2 className="h-4 w-4 animate-spin" />{L.loading}
              </p>
            )}
            {phase === 'unavailable' && <p className="mt-4 text-center text-sm font-bold text-[#a12a16]">{L.unavailable}</p>}

            {offer && (phase === 'ready' || phase === 'buying') && (
              <>
                <p className="mt-3 text-center text-sm font-extrabold text-[#0a3d56]">
                  {trial ? L.price(offer.priceString) : L.priceNoTrial(offer.priceString)}
                </p>
                <p className="text-center text-xs font-bold text-[#1f7a2b]">{L.perMonth(monthlyLabel(offer, lang))}</p>
                <button type="button" onClick={buy} disabled={phase === 'buying'} className="n-btn n-btn-teal mt-2 w-full disabled:opacity-70">
                  {phase === 'buying' ? <Loader2 className="h-5 w-5 animate-spin" /> : trial ? L.cta : L.ctaNoTrial}
                </button>
              </>
            )}
            {notice && <p className="mt-2 text-center text-xs font-bold text-[#a12a16]">{notice}</p>}

            <button type="button" onClick={close} className="mt-2 w-full py-1 text-center text-sm font-bold text-[#8a6d45]">
              {L.later}
            </button>
            <p className="mt-1 text-center text-[11px] font-bold text-[#a2762c]">{L.free}</p>
          </>
        )}
      </div>
    </div>
  );
};
