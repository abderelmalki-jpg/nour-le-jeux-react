import React, { useMemo, type CSSProperties } from 'react';
import { Star } from 'lucide-react';

/* Récompenses : confettis, explosion d'étoiles, coffre qui s'ouvre, podium animé.
 * Tout est en CSS (pas de dépendance). Aucun personnage : seulement des formes, des étoiles et des médailles. */

const CONFETTI_COLORS = ['#ffd75e', '#f5a623', '#6cc46a', '#22a6dd', '#8b5ce0', '#ff7a59', '#fff6dd'];

/** Pluie de confettis : `burst` change à chaque bonne réponse (ou à l'arrivée sur le podium). */
export const Confetti: React.FC<{ burst: number; count?: number }> = ({ burst, count = 64 }) => {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        key: i,
        x: 18 + Math.random() * 64,
        dx: (Math.random() - 0.5) * 320,
        dy: 260 + Math.random() * 420,
        rot: (Math.random() - 0.5) * 900,
        delay: Math.random() * 280,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 7 + Math.random() * 7,
        h: 10 + Math.random() * 10,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count],
  );
  if (burst <= 0) return null;
  return (
    <div key={burst} aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.key}
          className="n-confetti-piece"
          style={{
            left: `${p.x}%`,
            width: p.w,
            height: p.h,
            background: p.color,
            animationDelay: `${p.delay}ms`,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            '--rot': `${p.rot}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
};

/** Explosion d'étoiles dorées depuis le centre d'un élément (bonne réponse). */
export const StarBurst: React.FC<{ burst: number; count?: number }> = ({ burst, count = 14 }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
        const dist = 120 + Math.random() * 90;
        return {
          key: i,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          rot: (Math.random() - 0.5) * 240,
          size: 18 + Math.random() * 16,
          delay: Math.random() * 120,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count],
  );
  if (burst <= 0) return null;
  return (
    <div key={burst} aria-hidden className="pointer-events-none absolute inset-0 z-[60] grid place-items-center overflow-visible">
      {stars.map((s) => (
        <span
          key={s.key}
          className="n-star-burst"
          style={{ animationDelay: `${s.delay}ms`, '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, '--rot': `${s.rot}deg` } as CSSProperties}
        >
          <Star className="fill-[#ffd23f] text-[#b86f0c]" style={{ width: s.size, height: s.size }} />
        </span>
      ))}
    </div>
  );
};

/** Coffre-fort : la cagnotte de points s'ouvre, puis les points jaillissent un à un. */
export const TreasureChest: React.FC<{ points: number; label: string; open?: boolean }> = ({ points, label, open = true }) => {
  const sparks = useMemo(() => Array.from({ length: 6 }, (_, i) => ({ key: i, dx: (i - 2.5) * 34 + (Math.random() - 0.5) * 16, delay: 500 + i * 160 })), []);
  return (
    <div className="relative mx-auto flex w-52 flex-col items-center">
      <div className="relative h-28 w-44">
        {/* Points qui jaillissent du coffre */}
        {open && sparks.map((s) => (
          <span key={s.key} className="n-pts-rise absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-1 text-lg font-extrabold text-[#ffe9a8]"
            style={{ animationDelay: `${s.delay}ms`, '--sx': `${s.dx}px` } as CSSProperties}>
            <Star className="h-5 w-5 fill-[#ffd23f] text-[#b86f0c]" />
          </span>
        ))}
        {/* Corps du coffre */}
        <div className="absolute bottom-0 left-0 right-0 h-20 rounded-b-2xl border-4 border-[#b86f0c] bg-gradient-to-b from-[#c98a3a] to-[#8a5418] shadow-[0_8px_18px_rgba(60,35,5,0.45)]">
          <div className="absolute left-1/2 top-3 h-8 w-7 -translate-x-1/2 rounded-md border-2 border-[#f6c85a] bg-[#f6c85a]" />
        </div>
        {/* Couvercle qui s'ouvre */}
        <div className={`n-chest-lid absolute left-0 right-0 top-0 h-12 rounded-t-[1.6rem] border-4 border-[#b86f0c] bg-gradient-to-b from-[#d99a48] to-[#9a5f1f] ${open ? 'n-chest-open' : ''}`} />
      </div>
      <p className="mt-2 text-center text-3xl font-extrabold tabular-nums text-[#ffe9a8] drop-shadow">+{points}</p>
      <p className="text-center text-sm font-bold text-[#ffeccb]">{label}</p>
    </div>
  );
};

/** Podium : les trois premiers montent une à une, avec leur symbole, leur pseudo et leurs points. */
export const PodiumReveal: React.FC<{ rows: { pseudo: string; symbol: string; score: number }[] }> = ({ rows }) => {
  const medals = ['🥇', '🥈', '🥉'];
  // Ordre d'affichage : 2e à gauche, 1er au centre, 3e à droite ; le 1er monte en dernier.
  const slots = [
    { rank: 1, height: 'h-20', delay: 350 },
    { rank: 0, height: 'h-32', delay: 1100 },
    { rank: 2, height: 'h-14', delay: 0 },
  ];
  return (
    <div className="flex w-full items-end justify-center gap-3 pt-2">
      {slots.map((slot) => {
        const r = rows[slot.rank];
        if (!r) return <div key={slot.rank} className="w-1/3 max-w-[7.5rem]" />;
        return (
          <div key={slot.rank} className="flex w-1/3 max-w-[7.5rem] flex-col items-center">
            <span className="n-pop text-2xl" style={{ animationDelay: `${slot.delay + 500}ms` }}>{r.symbol}</span>
            <span className="max-w-full truncate text-sm font-extrabold text-[#0a3d56]">{r.pseudo}</span>
            <span className="text-xs font-bold text-[#6b5230]">{r.score.toLocaleString()}</span>
            <div className={`n-podium-step ${slot.height} mt-1 flex w-full items-start justify-center rounded-t-2xl border-2 border-[#f6c85a] bg-gradient-to-b from-[#ffd75e] to-[#e09a1a] pt-1 text-3xl shadow-[0_6px_14px_rgba(60,35,5,0.35)]`}
              style={{ animationDelay: `${slot.delay}ms` }}>
              {medals[slot.rank]}
            </div>
          </div>
        );
      })}
    </div>
  );
};
