import React from 'react';
import { Trophy, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { AchievementRow } from '../utils/gamification';
import { Bar, Medal, ModalShell, useT } from './game/ui';

const TONES = ['gold', 'green', 'blue', 'purple', 'orange'] as const;

/** Détail des succès : progression locale, 100 % sur l'appareil. */
export const AchievementsModal: React.FC<{ rows: AchievementRow[]; onClose: () => void }> = ({ rows, onClose }) => {
  const { language } = useLanguage();
  const t = useT();
  const unlocked = rows.filter((r) => r.unlocked).length;

  return (
    <ModalShell onClose={onClose} title={t.successTitle} icon={<Trophy className="h-5 w-5" />}>
      <p className="n-muted text-sm font-bold">{t.successSub}</p>
      <p className="mt-0.5 text-xs font-extrabold text-[#a2762c]">{t.successSummary(unlocked, rows.length)}</p>

      <div className="mt-3 flex flex-col gap-2">
        {rows.map((r, i) => (
          <div key={r.id} className={`n-card-inset flex items-start gap-3 p-2.5 ${r.unlocked ? '' : 'opacity-70'}`}>
            <Medal tone={r.unlocked ? TONES[i % TONES.length] : 'gold'} size="h-11 w-11">
              {r.unlocked ? <span className="text-xl">{r.icon}</span> : <Lock className="h-4 w-4" />}
            </Medal>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm font-extrabold ${r.unlocked ? 'text-[#1f7a2b]' : ''}`}>{r.title[language]}</h3>
                <span className={`shrink-0 text-[10px] font-extrabold uppercase tracking-wide ${r.unlocked ? 'text-[#1f7a2b]' : 'text-[#a8967a]'}`}>
                  {r.unlocked ? t.successUnlocked : t.successLocked}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold leading-snug text-[#6b5230]">{r.desc[language]}</p>
              <Bar pct={(Math.min(r.current, r.goal) / r.goal) * 100} green={r.unlocked} className="mt-1.5 !h-2.5" />
              <p className="mt-0.5 text-end text-[10px] font-bold text-[#8a6d45] tabular-nums">{Math.min(r.current, r.goal)} / {r.goal}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 pb-1 text-center text-xs font-bold text-[#8a6d45]">{t.successReward}</p>
    </ModalShell>
  );
};
