export type AmbiencePreset = 'nature' | 'market';

const THEME_ALIASES: Record<string, string> = {
  ruelle: 'refus',
  cour: 'village',
  verger: 'jardin'
};

const MARKET_THEMES = new Set(['marche_colere', 'marche_apaise', 'village_mefiant', 'village']);

const NATURE_THEMES = new Set([
  'carrefour',
  'vallee',
  'jardin',
  'verger_lanterne',
  'verger_amandiers',
  'patio_remedes',
  'refus',
  'mosquee_ablutions',
  'halte_the',
  'epilogue'
]);

const NO_LIFE_THEMES = new Set(['waswas', 'climax', 'climax_hilm', 'climax_maladie']);

export const normalizeAmbienceTheme = (theme?: string): string => {
  const raw = theme || 'chambre';
  return THEME_ALIASES[raw] || raw;
};

export const getAmbiencePreset = (theme?: string): AmbiencePreset | null => {
  const t = normalizeAmbienceTheme(theme);
  if (MARKET_THEMES.has(t)) return 'market';
  if (NATURE_THEMES.has(t)) return 'nature';
  return null;
};

export const hasOutdoorLife = (theme?: string): boolean => getAmbiencePreset(theme) !== null;

export const hasAnyLife = (theme?: string): boolean => !NO_LIFE_THEMES.has(normalizeAmbienceTheme(theme));
