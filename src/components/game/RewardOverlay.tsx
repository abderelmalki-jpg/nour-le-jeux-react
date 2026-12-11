import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { REWARD_EVENT } from '../../utils/gamification';
import { checkAchievementsNow, type RewardEvent } from '../../utils/rewards';
import { Confetti, StarBurst } from './celebrate';

const TEXTS = {
  fr: { level: 'Niveau supérieur !', levelN: (n: number) => `Niveau ${n}`, achievement: 'Succès débloqué !', next: 'Continuer' },
  en: { level: 'Level up!', levelN: (n: number) => `Level ${n}`, achievement: 'Achievement unlocked!', next: 'Continue' },
  ar: { level: 'مُسْتَوًى جَدِيدٌ!', levelN: (n: number) => `الْمُسْتَوَى ${n}`, achievement: 'إِنْجَازٌ جَدِيدٌ!', next: 'مُتَابَعَةٌ' },
} as const;

/** Laisse d'abord se jouer l'animation de fin de partie (coffre), puis célèbre. */
const SHOW_DELAY_MS = 2600;

/**
 * Écran de célébration global : passage de niveau et succès débloqués, l'un après l'autre.
 * Monté une seule fois à la racine de l'application.
 */
export const RewardOverlay: React.FC = () => {
  const { language, isRtl } = useLanguage();
  const t = TEXTS[language] ?? TEXTS.fr;
  const [queue, setQueue] = useState<RewardEvent[]>([]);
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // Première exécution : enregistre en silence les succès déjà mérités
    checkAchievementsNow();
    const onReward = (e: Event) => {
      const detail = (e as CustomEvent<RewardEvent>).detail;
      if (!detail) return;
      const id = window.setTimeout(() => setQueue((q) => [...q, detail]), SHOW_DELAY_MS);
      timers.current.push(id);
    };
    window.addEventListener(REWARD_EVENT, onReward);
    return () => {
      window.removeEventListener(REWARD_EVENT, onReward);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    setShown((n) => n + 1);
    soundManager.playQuizComplete();
  }, [current]);

  if (!current) return null;
  const close = () => {
    soundManager.playSelect();
    setQueue((q) => q.slice(1));
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root fixed inset-0 z-[80] grid place-items-center bg-[rgba(10,61,86,0.55)] px-6" onClick={close} role="dialog" aria-modal="true">
      <Confetti burst={shown} count={90} />
      <StarBurst burst={shown} count={14} />
      <div className="n-pop relative flex w-full max-w-xs flex-col items-center overflow-hidden rounded-[28px] border-4 border-[#f6c85a] bg-gradient-to-b from-[#fffaf0] to-[#f6e4bf] px-6 pb-6 pt-8 text-center shadow-[0_10px_0_#b86f0c,0_24px_50px_rgba(2,22,36,0.5)]" onClick={(e) => e.stopPropagation()}>
        <span className="n-rw-rays" style={{ top: '34%' }} />
        {current.kind === 'level' ? (
          <>
            <span className="relative z-[1] text-sm font-extrabold uppercase tracking-wide text-[#b8620a]">{t.level}</span>
            <span className="n-rw-drop relative z-[1] mt-3 grid h-28 w-28 place-items-center rounded-full border-4 border-white bg-gradient-to-b from-[#ffe17a] to-[#e39a12] text-6xl font-extrabold leading-none text-white shadow-[0_6px_0_#b86f0c,0_0_30px_rgba(255,210,63,0.8)]" style={{ animationDelay: '150ms' }}>
              <span className="leading-none" style={{ WebkitTextStroke: '2px #7a4416', paintOrder: 'stroke fill' } as React.CSSProperties}>{current.level}</span>
            </span>
            <span className="relative z-[1] mt-4 text-2xl font-extrabold text-[#0a3d56]">{t.levelN(current.level)}</span>
            <span className="relative z-[1] mt-1 text-xl font-extrabold text-[#b8620a]">{current.title[language] ?? current.title.fr}</span>
          </>
        ) : (
          <>
            <span className="relative z-[1] text-sm font-extrabold uppercase tracking-wide text-[#b8620a]">{t.achievement}</span>
            <span className="n-rw-drop relative z-[1] mt-3 grid h-28 w-28 place-items-center rounded-full border-4 border-white bg-gradient-to-b from-[#3fc0f0] to-[#0e8cc4] text-6xl shadow-[0_6px_0_#066a99,0_0_30px_rgba(46,197,255,0.7)]" style={{ animationDelay: '150ms' }}>
              {current.def.icon}
            </span>
            <span className="relative z-[1] mt-4 text-2xl font-extrabold text-[#0a3d56]">{current.def.title[language] ?? current.def.title.fr}</span>
            <span className="relative z-[1] mt-1 text-sm font-bold text-[#6b5230]">{current.def.desc[language] ?? current.def.desc.fr}</span>
          </>
        )}
        <button type="button" onClick={close} className="n-btn n-btn-gold relative z-[1] mt-5 w-full text-lg">
          {t.next}
        </button>
      </div>
    </div>
  );
};

export default RewardOverlay;
