import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Menus visibles en arrivant dans l'histoire, puis masqués. */
const INTRO_MS = 3000;
/** Menus rouverts à la demande : le temps de choisir. */
const OPEN_MS = 6000;
/** Jauges réaffichées quand l'XP ou la pression change. */
const GAUGE_MS = 2500;

type Shown = 'all' | 'top' | 'none';

/**
 * Masque automatiquement la barre du haut et les onglets du bas pendant l'histoire,
 * en vertical comme en horizontal. Hors de l'histoire (`active` faux), tout reste affiché.
 */
export function useAutoHideMenus(active: boolean, gaugeKey: string) {
  const [view, setView] = useState<{ shown: Shown; ms: number }>({ shown: 'all', ms: INTRO_MS });
  const [held, setHeld] = useState(false); // un sous-menu est ouvert : on ne masque pas
  const lastGauge = useRef(gaugeKey);

  useLayoutEffect(() => {
    if (active) setView({ shown: 'all', ms: INTRO_MS });
  }, [active]);

  useLayoutEffect(() => {
    if (lastGauge.current === gaugeKey) return;
    lastGauge.current = gaugeKey;
    setView((v) => (v.shown === 'all' ? v : { shown: 'top', ms: GAUGE_MS }));
  }, [gaugeKey]);

  useEffect(() => {
    if (!active || held || view.shown === 'none') return;
    const timer = setTimeout(() => setView({ shown: 'none', ms: 0 }), view.ms);
    return () => clearTimeout(timer);
  }, [active, held, view]);

  /** Rouvre les menus, ou relance le délai quand on les utilise. */
  const reveal = useCallback(() => setView({ shown: 'all', ms: OPEN_MS }), []);

  return {
    showTop: !active || view.shown !== 'none',
    showBottom: !active || view.shown === 'all',
    reveal,
    setHeld,
  };
}
