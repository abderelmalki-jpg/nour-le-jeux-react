// Sauvegarde et chargement de la progression : un fichier JSON qui reprend toutes les données « nour_ » de l'appareil
// (étoiles, aventure, défis, classement, succès…). Rien n'est envoyé : le fichier reste entre les mains de la famille.
// Les droits NOUR Plus ne sont pas sauvegardés : ils sont relus auprès de Google Play.

const PREFIX = 'nour_';
const FORMAT = 'nour-sauvegarde';
const EXCLUDED = new Set(['nour_plus_active_v1', 'nour_plus_interest_v1']);

export interface ProgressFile {
  format: string;
  version: 1;
  savedAt: string;
  data: Record<string, string>;
}

const keepKey = (k: string | null): k is string => !!k && k.startsWith(PREFIX) && !EXCLUDED.has(k);

export function buildProgressFile(): ProgressFile {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (keepKey(k)) data[k] = localStorage.getItem(k) ?? '';
  }
  return { format: FORMAT, version: 1, savedAt: new Date().toISOString(), data };
}

/**
 * Crée le fichier de sauvegarde : feuille de partage (téléphone) si elle est disponible,
 * sinon téléchargement du fichier.
 */
export async function saveProgress(): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const json = JSON.stringify(buildProgressFile(), null, 2);
  const name = `nour-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([json], name, { type: 'application/json' });
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'NOUR — sauvegarde' });
      return 'shared';
    } catch (err) {
      if ((err as Error).name === 'AbortError') return 'cancelled';
      // partage refusé par le système : on passe au téléchargement
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}

/** Vérifie un fichier de sauvegarde et dit combien de données il contient. Lève une erreur si le fichier n'est pas valide. */
export function readProgressFile(text: string): { count: number; savedAt: string } {
  const parsed = JSON.parse(text) as Partial<ProgressFile>;
  if (parsed?.format !== FORMAT || !parsed.data || typeof parsed.data !== 'object') throw new Error('format');
  const count = Object.entries(parsed.data).filter(([k, v]) => keepKey(k) && typeof v === 'string').length;
  if (count === 0) throw new Error('empty');
  return { count, savedAt: parsed.savedAt ?? '' };
}

/** Remplace la progression de l'appareil par celle du fichier. Les autres données du site ne sont pas touchées. */
export function applyProgressFile(text: string): void {
  const { data } = JSON.parse(text) as ProgressFile;
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (keepKey(k)) localStorage.removeItem(k);
  }
  for (const [k, v] of Object.entries(data)) {
    if (keepKey(k) && typeof v === 'string') localStorage.setItem(k, v);
  }
}
