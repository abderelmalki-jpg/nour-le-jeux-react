import React from 'react';

/** Petits grains de lumière : position, taille, durée et décalage fixes (aucun hasard à chaque rendu). */
const MOTES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53 + 7) % 100,
  top: 42 + ((i * 29) % 56),
  size: 3 + (i % 3),
  duration: 7 + ((i * 7) % 8),
  delay: -((i * 11) % 14)
}));

/** Un oiseau en pixel art, dessiné à plat (deux ailes). */
const Bird: React.FC<{ className: string }> = ({ className }) => (
  <svg className={`splash-bird ${className}`} viewBox="0 0 10 4" shapeRendering="crispEdges">
    <path d="M0 0h2v1H0zM2 1h2v1H2zM4 2h2v1H4zM6 1h2v1H6zM8 0h2v1H8z" fill="currentColor" />
  </svg>
);

/**
 * Vie du paysage de l'écran d'accueil : les nuages dérivent, des oiseaux passent et des grains
 * de lumière s'élèvent. Le décor lui-même reste fixe (pas de mouvement de caméra).
 */
export const SplashAmbience: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    <div className="splash-cloud splash-cloud-1" />
    <div className="splash-cloud splash-cloud-2" />
    <div className="splash-cloud splash-cloud-3" />
    <Bird className="splash-bird-1" />
    <Bird className="splash-bird-2" />
    <Bird className="splash-bird-3" />
    {MOTES.map((m, i) => (
      <span
        key={i}
        className="splash-mote"
        style={{
          left: `${m.left}%`,
          top: `${m.top}%`,
          width: m.size,
          height: m.size,
          animationDuration: `${m.duration}s`,
          animationDelay: `${m.delay}s`
        }}
      />
    ))}
  </div>
);
