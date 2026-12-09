// NOUR Question Factory — ancrage dans le corpus sourcé (scripts/qf/corpus, voir scripts/qf/CORPUS.md).
// Pour un thème donné, extrait quelques textes RÉELS (hadiths AR/EN, versets AR/FR) correspondant aux
// mots-clés du thème, pour que Gemini ancre ses questions dans des textes vérifiables avec des
// références exactes (recueil + numéro, sourate:verset). Les degrés d'authenticité restent à vérifier
// sur dorar.net — l'IA ne les déduit jamais elle-même.

import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CORPUS = path.join(HERE, 'corpus');

// Fichiers corpus disponibles → ouvrage cité dans les références
const HADITH_FILES = {
  bukhari: 'Sahih al-Bukhari',
  muslim: 'Sahih Muslim',
  abudawud: 'Sunan Abi Dawud',
  tirmidhi: 'Jami\' at-Tirmidhi',
  nasai: 'Sunan an-Nasa\'i',
  ibnmajah: 'Sunan Ibn Majah',
  'musnad-ahmad': 'Musnad Ahmad (ahmed.json)',
  muwatta: 'Muwatta Malik (malik.json)',
  nawawi40: 'Al-Arba\'in an-Nawawiyya',
  qudsi40: 'Al-Arba\'in al-Qudsiyya',
  'adab-mufrad': 'Al-Adab al-Mufrad',
  'riyad-salihin': 'Riyad as-Salihin',
  'bulugh-maram': 'Bulugh al-Maram',
};

const normalizeAr = (s) => String(s).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

/** Cherche les textes contenant au moins un mot-clé (AR prioritaire, sinon EN/FR). */
function searchHadith(file, seeds, exclude, limit) {
  const p = path.join(CORPUS, `hadith-${file}.json`);
  if (!existsSync(p)) return [];
  const data = JSON.parse(readFileSync(p, 'utf8'));
  const list = Array.isArray(data) ? data : (Array.isArray(data?.hadiths) ? data.hadiths : []);
  const out = [];
  for (const h of list) {
    const ar = h.arabic || '';
    const arN = normalizeAr(ar).toLowerCase();
    const en = (h.english?.text || '').toLowerCase();
    const hit = seeds.find((s) => arN.includes(s.ar.toLowerCase()) || (s.en && en.includes(s.en.toLowerCase())));
    if (!hit) continue;
    const key = normalizeAr(ar).slice(0, 90);
    if (exclude.has(key)) continue;
    exclude.add(key);
    out.push({
      source: HADITH_FILES[file] || file,
      ref: `${HADITH_FILES[file] || file} — n°${h.id}`,
      ar: ar.replace(/\s+/g, ' ').slice(0, 400),
      en: (h.english?.text || '').replace(/\s+/g, ' ').slice(0, 300),
    });
    if (out.length >= limit) break;
  }
  return out;
}

/** Cherche des versets (uthmani + Hamidullah) contenant un mot-clé. */
function searchQuran(seeds, exclude, limit) {
  const pU = path.join(CORPUS, 'quran-uthmani.json');
  const pFr = path.join(CORPUS, 'quran-fr-hamidullah.json');
  if (!existsSync(pU)) return [];
  const verses = JSON.parse(readFileSync(pU, 'utf8')).verses;
  // La traduction est renvoyée dans l'ordre des versets (1..6236), sans clé : alignement par index.
  const frList = existsSync(pFr) ? JSON.parse(readFileSync(pFr, 'utf8')).translations.map((t) => t.text) : [];
  const out = [];
  for (let i = 0; i < verses.length; i++) {
    const v = verses[i];
    const arN = normalizeAr(v.text_uthmani).toLowerCase();
    const hit = seeds.find((s) => arN.includes(s.ar.toLowerCase()));
    if (!hit) continue;
    if (exclude.has(v.verse_key)) continue;
    exclude.add(v.verse_key);
    out.push({
      source: 'Coran',
      ref: 'Coran ' + v.verse_key,
      ar: v.text_uthmani.replace(/s+/g, ' ').slice(0, 300),
      fr: (frList[i] || '').replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/\s+/g, ' ').trim().slice(0, 250),
    });
    if (out.length >= limit) break;
  }
  return out;
}

/**
 * Extrait `nHadith` hadiths et `nQuran` versets utiles pour un thème.
 * seeds vient de themes.json (seeds : [{ar, en?}]) ; primaryBooks restreint les recueils.
 */
export function groundForTheme(themes, themeId, nHadith = 6, nQuran = 4) {
  const cfg = themes.themes[themeId];
  if (!cfg) return { hadiths: [], quran: [] };
  const exclude = new Set();
  const preferred = (cfg.primaryBooks || [])
    .map((id) => ({ bukhari: 'bukhari', muslim: 'muslim', 'adab-mufrad': 'adab-mufrad', 'riyad-salihin': 'riyad-salihin', nawawi40: 'nawawi40', 'umdat-ahkam': 'bulugh-maram' }[id]))
    .filter(Boolean);
  const files = [...new Set([...preferred, 'bukhari', 'muslim', 'riyad-salihin', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'nawawi40', 'adab-mufrad'])]
    .filter((f) => HADITH_FILES[f]);
  const hadiths = [];
  for (const f of files) {
    if (hadiths.length >= nHadith) break;
    hadiths.push(...searchHadith(f, cfg.seeds || [], exclude, nHadith - hadiths.length));
  }
  const quran = searchQuran(cfg.seeds || [], exclude, nQuran);
  return { hadiths, quran };
}

/** Bloc texte injecté dans le prompt de génération. */
export function groundingBlock(themes, themeId) {
  const { hadiths, quran } = groundForTheme(themes, themeId);
  if (!hadiths.length && !quran.length) {
    return ['ANCRES TEXTUELLES : (corpus indisponible — cite uniquement des références exactes que tu connais avec certitude)'].join('\n');
  }
  const lines = ['ANCRES TEXTUELLES RÉELLES (extraits du corpus sourcé local). Tu peux baser tes questions sur ces',
    'textes EXACTS : la référence doit alors correspondre précisément (recueil + numéro tel quel, ou sourate:verset).',
    'Tu peux aussi t\'appuyer sur les ouvrages cités en priorité, mais jamais inventer un numéro de hadith.'];
  for (const q of quran) {
    lines.push('', `— Coran ${q.ref.replace('Coran ', '')} : « ${q.ar} »`);
    if (q.fr) lines.push(`  FR : ${q.fr}`);
  }
  for (const h of hadiths) {
    lines.push('', `— ${h.ref} : ${h.ar}`);
    if (h.en) lines.push(`  EN : ${h.en}`);
  }
  lines.push('', 'Rappel : ces extraits ne représentent qu\'une sélection ; varie les angles, reste dans le thème,',
    'et n\'utilise un hadith d\'un recueil à degrés mixtes qu\'avec needsVerification=true.');
  return lines.join('\n');
}
