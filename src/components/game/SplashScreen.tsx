import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Star, WifiOff, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { runStartup, type StartupStepId } from '../../utils/startup';
import { useT, DecorBackdrop } from './ui';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';
import decorMosqueeNuit from '../../assets/decors/mosquee-nuit.webp';
import decorArcheParchemin from '../../assets/decors/arche-parchemin.webp';
import decorCheminMosquee from '../../assets/decors/chemin-mosquee.webp';

/** Durée minimale d'affichage : le logo reste lisible même quand tout est déjà en cache. */
const MIN_DURATION_MS = 1300;
const FIRST_DECORS = [decorMosqueeNuit, decorArcheParchemin, decorCheminMosquee];

const STEP_ICON: Record<StartupStepId, React.ReactNode> = {
  ui: <BookOpen className="h-5 w-5" />,
  quiz: <BookOpen className="h-5 w-5" />,
  firebase: <span className="text-base">🔥</span>,
  decors: <Star className="h-5 w-5" />,
};

/**
 * Écran d'accueil : le logo pendant le vrai chargement du jeu (polices, questions,
 * connexion à Firebase pour les parties en famille, premiers décors).
 */
export const SplashScreen: React.FC<{ onReady: () => void }> = ({ onReady }) => {
  const { isRtl } = useLanguage();
  const t = useT();
  const [percent, setPercent] = useState(0);
  const [step, setStep] = useState<StartupStepId>('ui');
  const [offline, setOffline] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const target = useRef(0);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    const startedAt = performance.now();
    target.current = 0;
    setPercent(0);
    setStep('ui');
    setOffline(false);
    setFailed(false);

    // La barre avance en douceur vers la progression réelle signalée par le chargement.
    const shown = { value: 0 };
    const animate = () => {
      if (cancelled) return;
      const gap = target.current - shown.value;
      shown.value = Math.abs(gap) < 0.4 ? target.current : shown.value + gap * 0.09 + 0.15;
      setPercent(Math.min(target.current, shown.value));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    runStartup(FIRST_DECORS, (value, pending) => {
      if (cancelled) return;
      target.current = value;
      setStep(pending);
    })
      .then(async (outcome) => {
        if (cancelled) return;
        setOffline(outcome.offline);
        // Laisser le temps de lire le message quand Firebase ne répond pas
        const remaining = MIN_DURATION_MS - (performance.now() - startedAt) + (outcome.offline ? 1500 : 0);
        await new Promise((resolve) => setTimeout(resolve, Math.max(0, remaining)));
        if (cancelled) return;
        target.current = 100;
        await new Promise((resolve) => setTimeout(resolve, 380));
        if (cancelled) return;
        onReadyRef.current();
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [attempt]);

  const stepLabel = offline ? t.offlineNote : t[`loading${step[0].toUpperCase()}${step.slice(1)}` as 'loadingUi'];

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root select-none">
      <DecorBackdrop name="mosquee-nuit" pos="50% 42%" />

      <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-between px-6 pb-8 pt-10 text-center">
        {/* Logo et signature */}
        <div className="flex flex-col items-center gap-3 n-rise">
          <img
            src={logoNour}
            alt={`${t.appName} — ${t.appSub}`}
            draggable={false}
            className="h-28 w-28 rounded-[2rem] ring-4 ring-[#f6c85a] shadow-[0_12px_34px_rgba(0,0,0,0.5)] n-glow"
          />
          <h1 className="text-4xl font-extrabold leading-none drop-shadow-[0_3px_6px_rgba(2,22,36,0.8)]">{t.appName}</h1>
          <p className="text-lg font-extrabold text-[#ffe9a8] drop-shadow-[0_2px_4px_rgba(2,22,36,0.9)]">{t.appSub}</p>
        </div>

        <p className="max-w-xs text-base font-bold leading-snug text-[#fff6dd] drop-shadow-[0_2px_5px_rgba(2,22,36,0.9)]">{t.tagline}</p>

        {/* Chargement réel */}
        <div className="w-full max-w-xs rounded-2xl border-2 border-[#f6c85a]/80 bg-[#0a3d56]/90 p-4 shadow-[0_8px_24px_rgba(2,22,36,0.45)] n-rise [animation-delay:120ms]">
          {failed ? (
            <div className="flex flex-col items-center gap-3">
              <WifiOff className="h-7 w-7 text-[#ffb4a4]" />
              <p className="text-sm font-extrabold leading-snug">{t.loadingError}</p>
              <p className="text-xs font-bold text-[#ffeccb]">{t.loadingErrorSub}</p>
              <button type="button" onClick={() => setAttempt((n) => n + 1)} className="n-btn n-btn-gold n-btn-sm mt-1">
                <RotateCcw className="h-4 w-4" />
                {t.retry}
              </button>
            </div>
          ) : (
            <>
              <p className={`flex min-h-[1.5rem] items-center justify-center gap-2 text-sm font-extrabold ${offline ? 'text-[#ffd9a8]' : 'text-[#ffe9a8]'}`}>
                <span className="flex h-5 w-5 items-center justify-center">{offline ? <WifiOff className="h-5 w-5" /> : STEP_ICON[step]}</span>
                {stepLabel}
              </p>
              <div className="n-bar mt-3">
                <i style={{ width: `${percent}%` }} />
              </div>
              <p className="mt-2 text-base font-extrabold tabular-nums text-[#fff6dd]">{Math.round(percent)} %</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
