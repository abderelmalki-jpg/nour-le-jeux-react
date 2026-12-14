import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Check, Sparkles } from 'lucide-react';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { trackEvent } from '../../utils/analytics';
import { useT } from './ui';
import { PlusPaywall } from './PlusPaywall';

// Test d'intérêt pour « NOUR Plus » (Android seulement, pour l'instant) :
// rien à acheter, on compte seulement qui vient voir et qui dit « ça m'intéresse ».

const INTEREST_KEY = 'nour_plus_interest_v1';
let seenThisLaunch = false;

const loadInterest = (): boolean => {
  try {
    return localStorage.getItem(INTEREST_KEY) === '1';
  } catch {
    return false;
  }
};

export const showPlusInterest = (): boolean =>
  Capacitor.getPlatform() === 'android' ||
  // Aperçu en développement seulement : http://localhost:3000/?play=1&plus=1
  (import.meta.env.DEV && new URLSearchParams(window.location.search).has('plus'));

export const PlusInterestCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const t = useT();
  const [interested, setInterested] = useState<boolean>(loadInterest);
  // Maquette de l'écran d'essai, en développement seulement : ?paywall=1
  const [paywall, setPaywall] = useState<boolean>(() => import.meta.env.DEV && new URLSearchParams(window.location.search).has('paywall'));

  useEffect(() => {
    if (seenThisLaunch) return;
    seenThisLaunch = true;
    void trackEvent('plus_card_seen', { already_interested: loadInterest() });
  }, []);

  const onInterest = () => {
    if (interested) return;
    soundManager.playSelect();
    haptics.success();
    setInterested(true);
    try {
      localStorage.setItem(INTEREST_KEY, '1');
    } catch {
      /* stockage indisponible */
    }
    void trackEvent('plus_interest', {});
  };

  return (
    <>
    {paywall && <PlusPaywall onClose={() => setPaywall(false)} />}
    <div className={`n-card-inset flex w-full max-w-md items-center gap-3 p-3 n-rise ${className}`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-[#ffd96b] to-[#f0a91c] text-[#6b3f00] shadow-[0_2px_0_#b8770a]">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-extrabold leading-tight text-[#5a3b12]">{t.plusTitle}</span>
        <span className="mt-0.5 block text-xs font-bold leading-snug text-[#8a6d45]">{t.plusSub}</span>
      </span>
      {interested ? (
        <span className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-[#1f7a2b]">
          <Check className="h-4 w-4" strokeWidth={3} />
          {t.plusThanks}
        </span>
      ) : (
        <button type="button" onClick={onInterest} className="n-btn n-btn-gold n-btn-sm shrink-0">
          {t.plusCta}
        </button>
      )}
    </div>
    </>
  );
};
