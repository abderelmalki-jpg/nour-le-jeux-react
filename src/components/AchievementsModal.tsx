import React, { useMemo } from 'react';
import { Trophy, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soundManager } from '../utils/audio';
import { AchievementRow } from '../utils/gamification';

/** Grille des succès : progression locale, 100 % sur l'appareil. */
export const AchievementsModal: React.FC<{ rows: AchievementRow[]; onClose: () => void }> = ({ rows, onClose }) => {
  const { language, isRtl } = useLanguage();

  const t = useMemo(() => {
    if (language === 'ar') {
      return {
        title: 'النَّجَاحَاتُ',
        sub: 'تُفْتَحُ بِمُنْفَرْدِكَ وَتُكَافِئُكَ بِمُسَاعَدَاتٍ',
        unlocked: 'مُفْتُوحَةٌ',
        locked: 'مُغْلَقَةٌ',
        summary: (u: number, n: number) => `${u} / ${n} مُفْتُوحَةٌ`,
        reward: 'الْمُكَافَأَةُ',
        rewardText: 'كُلُّ نَجَاحٍ يَقْرُبُكَ مِنْ مُكَافَآتِ الْأَيَّامِ الْقَادِمَةِ — اِلْعَبْ كُلَّ يَوْمٍ !',
      };
    }
    if (language === 'en') {
      return {
        title: 'Achievements',
        sub: 'Unlock them at your own pace and earn jokers',
        unlocked: 'Unlocked',
        locked: 'Locked',
        summary: (u: number, n: number) => `${u} / ${n} unlocked`,
        reward: 'Reward',
        rewardText: 'Every achievement brings you closer to future daily rewards — play every day!',
      };
    }
    return {
      title: 'Succès',
      sub: 'Débloque-les à ton rythme et gagne des jokers',
      unlocked: 'Débloqué',
      locked: 'À débloquer',
      summary: (u: number, n: number) => `${u} / ${n} débloqués`,
      reward: 'Récompense',
      rewardText: 'Chaque succès t’approche des récompenses des prochains jours — joue chaque jour !',
    };
  }, [language]);

  const unlockedCount = rows.filter((r) => r.unlocked).length;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[240] flex items-center justify-center bg-black/80 p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-[#f4d06f]/60 bg-[#0d1e26] shadow-[0_30px_80px_rgba(0,0,0,0.8)] flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between p-5 pb-3">
          <span className="flex items-center gap-2 font-cinzel text-lg font-black text-[#ffd978]">
            <Trophy className="h-5 w-5" />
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
        <p className="px-5 text-xs text-[#d8c29d]">{t.sub}</p>
        <p className="px-5 pt-1 text-xs font-bold text-[#f4d06f]/90">{t.summary(unlockedCount, rows.length)}</p>

        <div className="mt-3 flex-1 overflow-y-auto px-5 pb-5 space-y-2.5">
          {rows.map((r) => {
            const pct = Math.min(100, Math.round((r.current / r.goal) * 100));
            return (
              <div
                key={r.id}
                className={`rounded-2xl border p-3.5 ${
                  r.unlocked
                    ? 'border-emerald-400/50 bg-emerald-400/8'
                    : 'border-[#f4d06f]/25 bg-black/25'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 text-xl ${
                      r.unlocked
                        ? 'border-emerald-400/60 bg-emerald-400/15'
                        : 'border-[#f4d06f]/30 bg-black/30 grayscale opacity-60'
                    }`}
                  >
                    {r.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-sm font-black ${r.unlocked ? 'text-emerald-300' : 'text-[#fce8a6]'}`}>
                        {r.title[language]}
                      </h3>
                      <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wide ${r.unlocked ? 'text-emerald-400' : 'text-[#8c7a5c]'}`}>
                        {r.unlocked ? t.unlocked : t.locked}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#d8c29d]">{r.desc[language]}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/40">
                      <div
                        className={`h-full rounded-full transition-all ${r.unlocked ? 'bg-emerald-400' : 'bg-[#e5c158]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] font-bold text-[#9db4ad]">
                      {Math.min(r.current, r.goal)} / {r.goal}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          <p className="pb-2 pt-1 text-center text-[10px] text-[#8c7a5c]">{t.rewardText}</p>
        </div>
      </div>
    </div>
  );
};
