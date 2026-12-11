import React, { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  DAILY_REWARDS,
  canClaimDailyBonus,
  claimDailyBonus,
  loadDailyBonus,
  loadJokers,
} from '../utils/gamification';
import { ModalShell, useT } from './game/ui';
import { checkAchievementsNow } from '../utils/rewards';

/** Bonus quotidien : calendrier de 7 jours, récompenses en étoiles et en jokers (sans publicité). */
export const DailyBonusModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const t = useT();
  const [state, setState] = useState(() => loadDailyBonus());
  const [stock, setStock] = useState(() => loadJokers());
  const [justClaimed, setJustClaimed] = useState<number | null>(null);
  const canClaim = canClaimDailyBonus();

  const fmtReward = (r: { fifty: number; timePlus: number; stars: number }) => {
    const parts: string[] = [];
    if (r.stars) parts.push(`⭐ ${r.stars}`);
    if (r.fifty) parts.push(`🪔 ${r.fifty}`);
    if (r.timePlus) parts.push(`🏮 ${r.timePlus}`);
    return parts.join(' + ') || '—';
  };

  const handleClaim = () => {
    const res = claimDailyBonus();
    if (!res) return;
    checkAchievementsNow();
    setState(loadDailyBonus());
    setStock(loadJokers());
    setJustClaimed(res.day);
    window.setTimeout(() => setJustClaimed(null), 4000);
  };

  return (
    <ModalShell onClose={onClose} title={t.dailyTitle} icon={<Gift className="h-5 w-5" />}>
      <p className="n-muted text-sm font-bold">{t.dailySub}</p>

      {/* Calendrier 7 jours */}
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {DAILY_REWARDS.map((reward, idx) => {
          const dayNum = idx + 1;
          const isNext = state.day === dayNum;
          // Le jour vient d'être réclamé, ou il a été réclamé lors d'un passage précédent du cycle
          const claimedThisCycle = !canClaim && dayNum === (state.day === 1 ? 7 : state.day - 1);
          return (
            <div
              key={dayNum}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 px-0.5 py-2 text-center ${
                isNext
                  ? 'border-[#f6b52e] bg-[#fff1c9]'
                  : claimedThisCycle
                    ? 'border-[#9bd9a0] bg-[#e6f7e4]'
                    : 'border-[#e3cd9f] bg-white'
              }`}
            >
              <span className="text-[10px] font-extrabold text-[#8a6d45]">{t.day} {dayNum}</span>
              <span className="text-base leading-none">{dayNum === 7 ? '🏮' : '🪔'}</span>
              <span className="text-[9px] font-bold leading-tight text-[#6b5230]">{fmtReward(reward)}</span>
            </div>
          );
        })}
      </div>

      {/* Récompense du jour */}
      <div className="n-card-inset mt-3 p-3 text-center">
        {canClaim ? (
          <>
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#a2762c]">{t.upcoming} — {t.day} {state.day}</p>
            <p className="mt-1 text-lg font-extrabold">{fmtReward(DAILY_REWARDS[state.day - 1])}</p>
          </>
        ) : (
          <p className="text-sm font-extrabold text-[#1f7a2b]">{t.claimed}</p>
        )}
      </div>

      {justClaimed !== null && (
        <p className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#1f7a2b] px-3 py-2 text-sm font-extrabold text-white n-rise">
          <Sparkles className="h-4 w-4" />
          {t.won} {fmtReward(DAILY_REWARDS[justClaimed - 1])}
        </p>
      )}

      <p className="mt-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[#8a6d45]">
        <span>{t.yourStock} : 🪔 {stock.fifty} · 🏮 {stock.timePlus}</span>
        <span className="tabular-nums">{t.totalDays} : {state.totalClaimed}</span>
      </p>

      <button
        type="button"
        disabled={!canClaim}
        onClick={handleClaim}
        className="n-btn n-btn-gold mt-3 w-full text-lg"
      >
        <Gift className="h-5 w-5" />
        {canClaim ? t.claim : t.claimed}
      </button>
    </ModalShell>
  );
};
