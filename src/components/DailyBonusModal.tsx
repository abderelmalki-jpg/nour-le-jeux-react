import React, { useMemo, useState } from 'react';
import { Gift, X, Sparkles, CalendarDays } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soundManager } from '../utils/audio';
import {
  DAILY_REWARDS,
  canClaimDailyBonus,
  claimDailyBonus,
  loadDailyBonus,
  loadJokers,
} from '../utils/gamification';

/** Bonus quotidien : calendrier de 7 jours, récompenses en jokers (sans publicité). */
export const DailyBonusModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { language, isRtl } = useLanguage();
  const [state, setState] = useState(() => loadDailyBonus());
  const [stock, setStock] = useState(() => loadJokers());
  const [justClaimed, setJustClaimed] = useState<number | null>(null);
  const canClaim = canClaimDailyBonus();

  const t = useMemo(() => {
    if (language === 'ar') {
      return {
        title: 'الْمُكَافَأَةُ الْيَوْمِيَّةُ',
        sub: 'اِحْضُرْ كُلَّ يَوْمٍ لِتَكْسِبَ مُسَاعَدَاتٍ (جَوَكِرْ) — بِلَا إِعْلَانَاتٍ',
        day: 'الْيَوْمُ',
        claim: 'اِطْلُبِ الْمُكَافَأَةَ',
        claimed: 'تَمَّ الِاطِّلَاعُ الْيَوْمَ ✓',
        next: 'الْمُكَافَأَةُ الْقَادِمَةُ',
        won: 'رَبِحْتَ !',
        fifty: 'مُسَاعَدَةُ 50:50',
        timePlus: 'مُسَاعَدَةُ وَقْتٍ+',
        stock: 'رَصِيدُكَ',
        total: 'إِجْمَالِيُّ الْأَيَّامِ',
      };
    }
    if (language === 'en') {
      return {
        title: 'Daily Bonus',
        sub: 'Come back every day to earn jokers — no ads',
        day: 'Day',
        claim: 'Claim the bonus',
        claimed: 'Claimed today ✓',
        next: 'Upcoming reward',
        won: 'You won!',
        fifty: '50:50 joker',
        timePlus: 'Time+ joker',
        stock: 'Your stock',
        total: 'Total days',
      };
    }
    return {
      title: 'Bonus quotidien',
      sub: 'Reviens chaque jour pour gagner des jokers — sans publicité',
      day: 'Jour',
      claim: 'Réclamer la récompense',
      claimed: 'Réclamé aujourd’hui ✓',
      next: 'Récompense à venir',
      won: 'Tu as gagné !',
      fifty: 'joker 50:50',
      timePlus: 'joker Temps+',
      stock: 'Ton stock',
      total: 'Jours cumulés',
    };
  }, [language]);

  const fmtReward = (r: { fifty: number; timePlus: number }) => {
    const parts: string[] = [];
    if (r.fifty) parts.push(`${r.fifty} × ${t.fifty}`);
    if (r.timePlus) parts.push(`${r.timePlus} × ${t.timePlus}`);
    return parts.join(' + ') || '—';
  };

  const handleClaim = () => {
    const res = claimDailyBonus();
    if (!res) return;
    soundManager.playSelect();
    setState(loadDailyBonus());
    setStock(loadJokers());
    setJustClaimed(res.day);
    setTimeout(() => setJustClaimed(null), 4000);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[240] flex items-center justify-center bg-black/80 p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-[#f4d06f]/60 bg-[#0d1e26] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-cinzel text-lg font-black text-[#ffd978]">
            <Gift className="h-5 w-5" />
            {t.title}
          </span>
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); onClose(); }}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f4d06f]/40 text-[#fce8a6] cursor-pointer hover:bg-[#f4d06f]/15 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1.5 text-xs text-[#d8c29d]">{t.sub}</p>

        {/* Calendrier 7 jours */}
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {DAILY_REWARDS.map((r, idx) => {
            const dayNum = idx + 1;
            const isNext = state.day === dayNum;
            // Le jour vient d'être réclamé, ou il a été réclamé lors d'un passage précédent du cycle
            const claimedThisCycle = !canClaim && dayNum === ((state.day === 1 ? 7 : state.day - 1));
            return (
              <div
                key={dayNum}
                className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2 text-center ${
                  isNext
                    ? 'border-[#f4d06f] bg-[#f4d06f]/15 text-[#ffd978]'
                    : claimedThisCycle
                      ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
                      : 'border-[#f4d06f]/20 bg-black/20 text-[#9db4ad]'
                }`}
              >
                <span className="text-[10px] font-bold opacity-80">{t.day} {dayNum}</span>
                <span className="text-base leading-none">{dayNum === 7 ? '🏮' : '🪔'}</span>
                <span className="text-[9px] leading-tight">{fmtReward(r)}</span>
              </div>
            );
          })}
        </div>

        {/* Récompense du jour */}
        <div className="mt-4 rounded-2xl border border-[#f4d06f]/35 bg-black/25 p-3.5 text-center">
          {canClaim ? (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-[#f4d06f]/90">{t.next} — {t.day} {state.day}</p>
              <p className="mt-1 text-sm font-bold text-[#fce8a6]">{fmtReward(DAILY_REWARDS[state.day - 1])}</p>
            </>
          ) : (
            <p className="text-sm font-bold text-emerald-300">{t.claimed}</p>
          )}
        </div>

        {justClaimed !== null && (
          <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/50 bg-emerald-400/10 px-3 py-2 text-sm font-bold text-emerald-300 animate-in fade-in">
            <Sparkles className="h-4 w-4" />
            {t.won} {fmtReward(DAILY_REWARDS[justClaimed - 1])}
          </div>
        )}

        {/* Stock + cumul */}
        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[#d8c29d]">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-[#e5c158]" />
            {t.stock} : 🪔 {stock.fifty} · 🏮 {stock.timePlus}
          </span>
          <span>{t.total} : {state.totalClaimed}</span>
        </div>

        <button
          type="button"
          disabled={!canClaim}
          onClick={handleClaim}
          className={`mt-4 w-full rounded-2xl border-[3px] px-4 py-3.5 font-cinzel text-base font-black uppercase tracking-wider transition-all ${
            canClaim
              ? 'border-[#6e350d] bg-gradient-to-b from-[#ffd978] to-[#e69a2c] text-[#2b180b] shadow-[0_4px_0_#4a2a0e] hover:brightness-105 active:translate-y-0.5 cursor-pointer'
              : 'cursor-not-allowed border-[#3a2312]/50 bg-[#13221b]/60 text-[#6e7f78] opacity-60'
          }`}
        >
          {canClaim ? t.claim : t.claimed}
        </button>
      </div>
    </div>
  );
};
