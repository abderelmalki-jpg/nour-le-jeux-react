import React, { useEffect, useMemo, useState, type CSSProperties } from 'react';

/* ═══════════════════════════════════════════════════════════════════════════════════════
 * Récompenses de NOUR : confettis tirés par des canons, explosion d'étoiles avec onde de choc,
 * coffre qui tremble puis s'ouvre dans un éclat de lumière, podium dont les marches surgissent.
 * Tout est en CSS (classes « n-rw-* » dans game.css) : pas de dépendance, fluide sur téléphone.
 * Aucun personnage : seulement des formes, des étoiles, des pièces et des médailles.
 * ═══════════════════════════════════════════════════════════════════════════════════════ */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const PALETTE = ['#ffd23f', '#ffb020', '#4cd964', '#2ec5ff', '#a06bff', '#ff6b6b', '#ffffff', '#ff9ad5'];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Compteur qui défile jusqu'à la valeur, avec un léger ralenti à la fin. */
export function useCountUp(target: number, durationMs = 1100, delayMs = 0): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame = 0;
    let start = 0;
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const p = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [target, durationMs, delayMs]);
  return value;
}

/* ─────────────────────────────── Confettis (canons latéraux) ─────────────────────────────── */

type Piece = { key: number; side: 'l' | 'r' | 'c'; x: number; h: number; fall: number; dur: number; delay: number; color: string; shape: 'rect' | 'disc' | 'ribbon'; spin: number; size: number };

function makePieces(count: number, mode: 'cannons' | 'center', baseDelay: number): Piece[] {
  return Array.from({ length: count }, (_, i) => {
    const side: Piece['side'] = mode === 'center' ? 'c' : i % 2 === 0 ? 'l' : 'r';
    const dir = side === 'l' ? 1 : side === 'r' ? -1 : i % 2 === 0 ? 1 : -1;
    const shapes: Piece['shape'][] = ['rect', 'rect', 'disc', 'ribbon'];
    return {
      key: i,
      side,
      x: dir * (mode === 'center' ? rand(30, 260) : rand(120, 520)),
      h: mode === 'center' ? rand(180, 420) : rand(380, 760),
      fall: rand(380, 760),
      dur: rand(1.9, 2.8),
      delay: baseDelay + rand(0, mode === 'center' ? 120 : 260),
      color: PALETTE[i % PALETTE.length],
      shape: shapes[i % shapes.length],
      spin: rand(0.45, 0.9),
      size: rand(8, 14),
    };
  });
}

/** Pluie de confettis tirée par deux canons (ou depuis le centre). Change `burst` pour relancer. */
export const Confetti: React.FC<{ burst: number; count?: number; mode?: 'cannons' | 'center'; delay?: number }> = ({ burst, count = 70, mode = 'cannons', delay = 0 }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const pieces = useMemo(() => makePieces(count, mode as 'cannons' | 'center', delay), [burst, count, mode, delay]);
  if (burst <= 0) return null;
  return (
    <div key={burst} aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.key}
          className={`n-rw-cf n-rw-cf-${p.side}`}
          style={{ '--x': `${p.x}px`, '--h': `${-p.h}px`, '--fall': `${p.fall}px`, '--dur': `${p.dur}s`, animationDelay: `${p.delay}ms` } as Vars}
        >
          <span className="n-rw-cf-y" style={{ '--h': `${-p.h}px`, '--fall': `${p.fall}px`, '--dur': `${p.dur}s`, animationDelay: `${p.delay}ms` } as Vars}>
            <span
              className={`n-rw-cf-p n-rw-shape-${p.shape}`}
              style={{ background: p.color, width: p.shape === 'ribbon' ? p.size * 0.55 : p.size, height: p.shape === 'ribbon' ? p.size * 2.2 : p.size * (p.shape === 'disc' ? 1 : 1.4), '--spin': `${p.spin}s` } as Vars}
            />
          </span>
        </span>
      ))}
    </div>
  );
};

/* ─────────────────────────────── Étoiles + onde de choc ─────────────────────────────── */

const StarShape: React.FC<{ size: number; color?: string }> = ({ size, color = '#ffd23f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path d="M12 1.8l3.1 6.4 7 1-5.1 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7L1.9 9.2l7-1z" fill={color} stroke="#b86f0c" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M9.2 8.6l2.8-5.4" stroke="#fff6c8" strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
  </svg>
);

/** Explosion d'étoiles dorées qui retombent, avec une onde de choc et des éclats. */
export const StarBurst: React.FC<{ burst: number; count?: number; label?: string }> = ({ burst, count = 12, label }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = -Math.PI / 2 + ((i / count) - 0.5) * Math.PI * 1.5;
        const dist = rand(110, 190);
        return { key: i, x: Math.cos(angle) * dist, h: -Math.abs(Math.sin(angle) * dist) - rand(40, 90), fall: rand(160, 260), size: rand(18, 30), delay: rand(0, 90) };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count],
  );
  if (burst <= 0) return null;
  return (
    <div key={burst} aria-hidden className="pointer-events-none fixed inset-0 z-[65] grid place-items-center">
      <span className="n-rw-ring" />
      <span className="n-rw-ring n-rw-ring-2" />
      {stars.map((s) => (
        <span key={s.key} className="n-rw-arc" style={{ '--x': `${s.x}px`, '--dur': '1.15s', animationDelay: `${s.delay}ms` } as Vars}>
          <span className="n-rw-arc-y" style={{ '--h': `${s.h}px`, '--fall': `${s.fall}px`, '--dur': '1.15s', animationDelay: `${s.delay}ms` } as Vars}>
            <span className="n-rw-spin-star"><StarShape size={s.size} /></span>
          </span>
        </span>
      ))}
      {label && <span className="n-rw-pop-label">{label}</span>}
    </div>
  );
};

/* ─────────────────────────────── Coffre-fort ─────────────────────────────── */

const Coin: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
    <circle cx="13" cy="13" r="11.5" fill="#ffcf33" stroke="#b86f0c" strokeWidth="2" />
    <circle cx="13" cy="13" r="7.5" fill="none" stroke="#e39a12" strokeWidth="1.6" />
    <path d="M13 8.2l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z" fill="#fff3b0" />
  </svg>
);

/** Coffre : il tremble, le couvercle saute, la lumière jaillit et les points sortent en arc, puis le total défile. */
export const TreasureChest: React.FC<{ points: number; label: string; open?: boolean }> = ({ points, label }) => {
  const OPEN_AT = 950;
  const shown = useCountUp(points, 1200, OPEN_AT + 150);
  const loot = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        key: i,
        coin: i % 3 !== 0,
        x: (i - 5.5) * rand(14, 22),
        h: -rand(120, 210),
        fall: rand(60, 120),
        delay: OPEN_AT + 80 + i * 55,
      })),
    [],
  );
  return (
    <div className="relative mx-auto flex w-60 flex-col items-center">
      <div className="relative h-40 w-56">
        {/* Rayons de lumière derrière le coffre */}
        <span className="n-rw-rays" style={{ animationDelay: `${OPEN_AT}ms` }} />
        <span className="n-rw-flash" style={{ animationDelay: `${OPEN_AT}ms` }} />
        {/* Butin qui jaillit en arc */}
        <div className="absolute left-1/2 top-[52%] z-[3]">
          {loot.map((l) => (
            <span key={l.key} className="n-rw-arc" style={{ '--x': `${l.x}px`, '--dur': '1.25s', animationDelay: `${l.delay}ms` } as Vars}>
              <span className="n-rw-arc-y" style={{ '--h': `${l.h}px`, '--fall': `${l.fall}px`, '--dur': '1.25s', animationDelay: `${l.delay}ms` } as Vars}>
                <span className="n-rw-spin-star">{l.coin ? <Coin /> : <StarShape size={24} />}</span>
              </span>
            </span>
          ))}
        </div>
        {/* Le coffre (dessin vectoriel) */}
        <svg className="n-rw-chest absolute bottom-0 left-1/2 z-[2] -translate-x-1/2" width="176" height="150" viewBox="0 0 176 150" aria-hidden>
          <defs>
            <linearGradient id="nrw-wood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c9823a" />
              <stop offset="1" stopColor="#7a4416" />
            </linearGradient>
            <linearGradient id="nrw-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe17a" />
              <stop offset="1" stopColor="#d18a10" />
            </linearGradient>
            <radialGradient id="nrw-glow" cx="0.5" cy="0.6" r="0.6">
              <stop offset="0" stopColor="#fff7c2" />
              <stop offset="0.6" stopColor="#ffd23f" />
              <stop offset="1" stopColor="#ffb020" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Intérieur lumineux (visible quand le couvercle est levé) */}
          <ellipse className="n-rw-inner" style={{ animationDelay: `${OPEN_AT}ms` }} cx="88" cy="70" rx="70" ry="18" fill="url(#nrw-glow)" />
          {/* Corps */}
          <rect x="14" y="68" width="148" height="74" rx="10" fill="url(#nrw-wood)" stroke="#5a2f0c" strokeWidth="4" />
          <path d="M18 92h140M18 116h140" stroke="#6a3a12" strokeWidth="3" opacity="0.55" />
          <rect x="34" y="68" width="16" height="74" fill="url(#nrw-gold)" stroke="#8a5410" strokeWidth="2" />
          <rect x="126" y="68" width="16" height="74" fill="url(#nrw-gold)" stroke="#8a5410" strokeWidth="2" />
          <rect x="72" y="80" width="32" height="34" rx="6" fill="url(#nrw-gold)" stroke="#8a5410" strokeWidth="2.5" />
          <circle cx="88" cy="94" r="5" fill="#5a2f0c" />
          <rect x="86" y="96" width="4" height="10" rx="2" fill="#5a2f0c" />
          {/* Couvercle (pivote vers l'arrière) */}
          <g className="n-rw-lid" style={{ animationDelay: `${OPEN_AT}ms` }}>
            <path d="M14 70 V52 Q14 22 88 22 Q162 22 162 52 V70 Z" fill="url(#nrw-wood)" stroke="#5a2f0c" strokeWidth="4" strokeLinejoin="round" />
            <path d="M34 70 V30 M142 70 V30" stroke="url(#nrw-gold)" strokeWidth="16" />
            <path d="M34 70 V30 M142 70 V30" stroke="#8a5410" strokeWidth="2" opacity="0.6" />
            <path d="M22 50 Q88 34 154 50" stroke="#ffe7a0" strokeWidth="3" fill="none" opacity="0.5" />
          </g>
        </svg>
      </div>
      <div className="n-rw-fade flex flex-col items-center" style={{ animationDelay: `${OPEN_AT}ms` }}>
        <p className="n-rw-total mt-1 text-center text-4xl font-extrabold tabular-nums" style={{ animationDelay: `${OPEN_AT + 1350}ms` }}>
          +{shown.toLocaleString()}
        </p>
        <p className="text-center text-sm font-extrabold text-[#6b5230]">{label}</p>
      </div>
    </div>
  );
};

/* ─────────────────────────────── Podium ─────────────────────────────── */

/** Podium : les marches surgissent (3e, 2e, puis 1er), chaque symbole tombe sur sa marche, et les canons tirent. */
export const PodiumReveal: React.FC<{ rows: { pseudo: string; symbol: string; score: number }[] }> = ({ rows }) => {
  const medals = ['🥇', '🥈', '🥉'];
  const STEP = [
    { rank: 1, h: 108, delay: 550, tone: 'n-rw-step-silver' },
    { rank: 0, h: 150, delay: 1150, tone: 'n-rw-step-gold' },
    { rank: 2, h: 78, delay: 0, tone: 'n-rw-step-bronze' },
  ];
  const winnerLands = 1150 + 520;
  return (
    <div className="relative w-full overflow-hidden rounded-2xl pt-4">
      <span className="n-rw-rays n-rw-rays-podium" style={{ animationDelay: `${winnerLands}ms` }} />
      <Confetti burst={rows.length > 0 ? 1 : 0} count={90} delay={winnerLands} />
      <div className="relative z-[2] flex items-end justify-center gap-2">
        {STEP.map((s) => {
          const r = rows[s.rank];
          if (!r) return <div key={s.rank} className="w-[30%] max-w-[7.5rem]" />;
          return (
            <div key={s.rank} className="flex w-[30%] max-w-[7.5rem] flex-col items-center">
              <span className="n-rw-drop text-4xl" style={{ animationDelay: `${s.delay + 380}ms` }}>{r.symbol}</span>
              <span className="n-rw-fade mt-1 max-w-full truncate text-sm font-extrabold text-[#0a3d56]" style={{ animationDelay: `${s.delay + 520}ms` }}>{r.pseudo}</span>
              <PodiumScore score={r.score} delay={s.delay + 520} />
              <div className={`n-rw-step ${s.tone} mt-1 flex w-full flex-col items-center rounded-t-2xl pt-2`} style={{ height: s.h, animationDelay: `${s.delay}ms` }}>
                <span className="text-3xl leading-none">{medals[s.rank]}</span>
                <span className="mt-1 text-3xl font-extrabold leading-none text-white/90 drop-shadow">{s.rank + 1}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PodiumScore: React.FC<{ score: number; delay: number }> = ({ score, delay }) => {
  const shown = useCountUp(score, 900, delay);
  return <span className="n-rw-fade text-xs font-extrabold tabular-nums text-[#6b5230]" style={{ animationDelay: `${delay}ms` }}>{shown.toLocaleString()}</span>;
};
