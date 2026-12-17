import React, { useState } from 'react';
import { ArrowRight, BookOpen, Check, House, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '../../i18n/translations';
import { soundManager } from '../../utils/audio';
import { loadPrivacyAccepted, markOnboardingSeen, savePrivacyAccepted } from '../../utils/gamification';
import { isNativeApp } from '../../utils/platform';
import { useT, DecorBackdrop, Medal } from './ui';
import { PixelFlag } from '../PixelFlag';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';

const LANGS: Array<{ code: Language; name: string }> = [
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
  { code: 'en', name: 'English' },
];

const PRIVACY_URL = isNativeApp ? 'https://playnour.online/privacy.html' : `${window.location.origin}/privacy.html`;

function languageAlreadySaved(): boolean {
  try {
    return Boolean(localStorage.getItem('nour_preferred_lang'));
  } catch {
    return false;
  }
}

/**
 * Première ouverture : choix de la langue, accord de la politique de confidentialité,
 * puis présentation du jeu. Chaque texte suit aussitôt la langue choisie.
 */
export const Onboarding: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const { language, setLanguage, isRtl } = useLanguage();
  const t = useT();
  const [step, setStep] = useState<'lang' | 'intro' | 'plus'>('lang');
  const [accepted, setAccepted] = useState<boolean>(() => loadPrivacyAccepted());
  // Une langue déjà enregistrée (lien du site, réglage) compte comme choisie
  const [chosen, setChosen] = useState<boolean>(languageAlreadySaved);

  const features = [
    { tone: 'green' as const, icon: <BookOpen className="h-6 w-6" />, label: t.f1 },
    { tone: 'gold' as const, icon: <Star className="h-6 w-6" />, label: t.f2 },
    { tone: 'purple' as const, icon: <House className="h-6 w-6" />, label: t.f3 },
  ];

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="arche-parchemin" pos="50% 30%" soft />

      <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col px-4 py-4">
        <div className="my-auto flex flex-col gap-3">
          {step === 'lang' ? (
            <div className="n-card n-rise p-5">
              <img
                src={logoNour}
                alt={`${t.appName} — ${t.appSub}`}
                draggable={false}
                className="mx-auto h-16 w-16 rounded-2xl ring-2 ring-[#f6c85a] shadow-[0_6px_18px_rgba(60,35,5,0.3)]"
              />
              <h1 className="mt-3 text-center text-3xl font-extrabold leading-tight">{t.welcome}</h1>
              <p dir="ltr" className="mt-1 text-center text-sm font-bold text-[#8a6d45]">{t.greetings}</p>

              <h2 className="mt-4 text-center text-xl font-extrabold">{t.chooseLang}</h2>
              <p className="mt-0.5 text-center text-xs font-bold text-[#8a6d45]">{t.chooseLangSub}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {LANGS.map(({ code, name }, index) => {
                  const active = language === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => { soundManager.playSelect(); setLanguage(code); setChosen(true); }}
                      className={`relative flex items-center justify-center gap-3 rounded-2xl border-2 px-3 py-3 text-lg font-extrabold transition-all cursor-pointer ${
                        index === 2 ? 'col-span-2' : ''
                      } ${
                        active
                          ? 'border-[#f6b52e] bg-[#fff1c9] shadow-[0_0_0_3px_rgba(246,181,46,0.45),0_4px_10px_rgba(60,35,5,0.25)]'
                          : 'border-[#e3cd9f] bg-white hover:bg-[#fff8e3]'
                      }`}
                    >
                      <PixelFlag lang={code} className="h-6 w-9 rounded-md" />
                      <span>{name}</span>
                      {active && (
                        <span className="absolute end-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-[#43a648] text-white shadow-[0_2px_5px_rgba(20,80,30,0.4)]">
                          <Check className="h-4 w-4" strokeWidth={3.5} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                role="checkbox"
                aria-checked={accepted}
                onClick={() => { soundManager.playSelect(); setAccepted((value) => !value); }}
                className="mt-4 flex w-full items-start gap-3 rounded-2xl border-2 border-[#e3cd9f] bg-white p-3 text-start cursor-pointer transition-colors hover:bg-[#fffaf0]"
              >
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 transition-colors ${accepted ? 'border-[#43a648] bg-[#43a648] text-white' : 'border-[#cbb58c] bg-white'}`}>
                  {accepted && <Check className="h-4 w-4" strokeWidth={3.5} />}
                </span>
                <span className="text-sm font-bold leading-snug text-[#6b5230]">
                  {t.privacyAccept}{' '}
                  <a
                    href={PRIVACY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="text-[#1a6fb0] underline underline-offset-2"
                  >
                    {t.privacyLink}
                  </a>
                  .
                </span>
              </button>

              <button
                type="button"
                disabled={!chosen || !accepted}
                onClick={() => { savePrivacyAccepted(true); soundManager.playSelect(); setStep('intro'); }}
                className="n-btn n-btn-gold mt-4 w-full text-lg"
              >
                {t.continueBtn}
                <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
              </button>
            </div>
          ) : step === 'intro' ? (
            <div className="n-card n-rise rounded-[2rem] p-6 text-center">
              <Medal tone="blue" size="mx-auto h-20 w-20"><BookOpen className="h-9 w-9" /></Medal>
              <h1 className="mt-3 text-2xl font-extrabold leading-tight">{t.introTitle}</h1>
              <p className="mt-2 text-sm font-semibold leading-snug text-[#6b5230]">{t.introSub}</p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {features.map(({ tone, icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <Medal tone={tone} size="h-14 w-14">{icon}</Medal>
                    <span className="text-xs font-extrabold leading-tight">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-3xl border-2 border-[#e3cd9f] bg-white/95 p-4 text-start text-xs font-semibold text-[#5a4224] space-y-2 shadow-sm">
                <div className="text-center text-xs font-extrabold uppercase tracking-wide text-[#a2762c]">
                  Comment jouer & Aides
                </div>
                <p>
                  <strong className="text-[#0a3d56]">Mode Histoire :</strong> Lis le récit d’un prophète puis réussis son quiz pour débloquer le suivant.
                </p>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#f6c85a] px-2.5 py-0.5 text-[11px] font-black text-[#0a3d56]">50:50</span>
                  <span>Supprime 2 mauvaises réponses sur une question.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#f6c85a] px-2.5 py-0.5 text-[11px] font-black text-[#0a3d56]">⏱ +5 sec</span>
                  <span>Ajoute 5 secondes au chronomètre en Défi Chrono.</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => { soundManager.playSelect(); setStep('plus'); }}
                className="n-btn n-btn-gold mt-6 w-full rounded-full text-lg"
              >
                {t.continueBtn}
                <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
              </button>
            </div>
          ) : (
            <div className="n-card n-rise rounded-[2rem] border-4 border-[#f6c85a] p-6 text-center">
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#fff1c9] px-3.5 py-1 text-xs font-extrabold text-[#a2762c] ring-1 ring-[#f6c85a]">
                ✨ Offre Découverte · 7 jours gratuits
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0a3d56]">
                NOUR Plus
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-[#6b5230]">
                Débloque encore plus de questions, de récits et de modes en famille.
              </p>

              <div className="mt-4 rounded-3xl bg-white/95 p-4 text-start text-xs font-bold text-[#0a3d56] ring-1 ring-[#e3cd9f] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-base">🎁</span>
                  <span><strong>7 jours d’essai gratuit</strong> pour tout tester en famille</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base">🔔</span>
                  <span><strong>Rappel garanti :</strong> notification à J+2 (« il vous reste 5 jours »)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base">💎</span>
                  <span><strong>Achat unique</strong> sans engagement caché</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => { soundManager.playSelect(); markOnboardingSeen(); onDone(); }}
                className="n-btn n-btn-gold mt-5 w-full rounded-full text-base"
              >
                Essayer 7 jours gratuitement
                <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
              </button>

              <button
                type="button"
                onClick={() => { soundManager.playSelect(); markOnboardingSeen(); onDone(); }}
                className="mt-3 w-full rounded-full py-2 text-xs font-extrabold text-[#6b5230] underline underline-offset-2 hover:text-[#0a3d56]"
              >
                Continuer gratuitement sans essai
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
