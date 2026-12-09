// NOUR Question Factory — téléchargement du corpus sourcé (JSON structurés, sources libres).
// Tout est public (textes classiques, auteurs décédés depuis des siècles) ou API officielle gratuite.
// Usage : node scripts/fetch_corpus.mjs [--light]   (--light : sans tafsirs ni gros recueils)
//
// Sources :
//  • Coran (uthmani, traductions) : api.quran.com/v4 — API publique gratuite
//  • Hadiths AR/EN : dataset « hadith-json » v1.2.0 (github.com/AhmedBaset/hadith-json), extrait de sunnah.com
//    (textes classiques du domaine public ; le degré d'authenticité reste à vérifier récit par récit via dorar.net)
//  • Tafsir Ibn Kathir : les endpoints de quran.com ont été retirés de l'API (404) — à ajouter plus
//    tard depuis un dataset GitHub, ou à consulter manuellement sur quran.com / shamela.ws
//
// Les fichiers restent LOCAUX (gitignorés) : ce dossier peut être reconstruit à tout moment par ce script.

import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CORPUS = path.join(HERE, 'qf', 'corpus');
const LIGHT = process.argv.includes('--light');
mkdirSync(CORPUS, { recursive: true });

const HADITH_TAG = 'https://raw.githubusercontent.com/AhmedBaset/hadith-json/v1.2.0/db/by_book';
const QURAN = 'https://api.quran.com/api/v4';

const JOBS = [
  // ── Coran ──
  { id: 'quran-uthmani', url: `${QURAN}/quran/verses/uthmani`, kind: 'quran' },
  { id: 'quran-fr-hamidullah', url: `${QURAN}/quran/translations/31`, kind: 'quran' },
  { id: 'quran-en-sahih-intl', url: `${QURAN}/quran/translations/20`, kind: 'quran' },
  // ── Hadiths (dataset hadith-json, AR + EN) ──
  { id: 'hadith-bukhari', url: `${HADITH_TAG}/the_9_books/bukhari.json`, kind: 'hadith' },
  { id: 'hadith-muslim', url: `${HADITH_TAG}/the_9_books/muslim.json`, kind: 'hadith' },
  { id: 'hadith-abudawud', url: `${HADITH_TAG}/the_9_books/abudawud.json`, kind: 'hadith', light: true },
  { id: 'hadith-tirmidhi', url: `${HADITH_TAG}/the_9_books/tirmidhi.json`, kind: 'hadith', light: true },
  { id: 'hadith-nasai', url: `${HADITH_TAG}/the_9_books/nasai.json`, kind: 'hadith', light: true },
  { id: 'hadith-ibnmajah', url: `${HADITH_TAG}/the_9_books/ibnmajah.json`, kind: 'hadith', light: true },
  { id: 'hadith-musnad-ahmad', url: `${HADITH_TAG}/the_9_books/ahmed.json`, kind: 'hadith' },
  { id: 'hadith-muwatta', url: `${HADITH_TAG}/the_9_books/malik.json`, kind: 'hadith' },
  { id: 'hadith-nawawi40', url: `${HADITH_TAG}/forties/nawawi40.json`, kind: 'hadith' },
  { id: 'hadith-qudsi40', url: `${HADITH_TAG}/forties/qudsi40.json`, kind: 'hadith' },
  { id: 'hadith-adab-mufrad', url: `${HADITH_TAG}/other_books/aladab_almufrad.json`, kind: 'hadith' },
  { id: 'hadith-riyad-salihin', url: `${HADITH_TAG}/other_books/riyad_assalihin.json`, kind: 'hadith' },
  { id: 'hadith-bulugh-maram', url: `${HADITH_TAG}/other_books/bulugh_almaram.json`, kind: 'hadith', light: true },
  // ── Tafsirs (grounding des explications) ──
  { id: 'tafsir-ar-ibn-kathir', url: `${QURAN}/quran/tafsirs/14`, kind: 'tafsir', light: true },
  { id: 'tafsir-en-ibn-kathir', url: `${QURAN}/quran/tafsirs/169`, kind: 'tafsir', light: true },
];

async function fetchJson(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i === tries) throw e;
      await new Promise((r) => setTimeout(r, 2000 * i));
    }
  }
}

function countEntries(data, kind) {
  if (kind === 'quran' || kind === 'tafsir') {
    for (const key of ['verses', 'translations', 'tafsirs']) {
      if (Array.isArray(data?.[key])) return data[key].length;
    }
  }
  if (Array.isArray(data)) return data.length;
  if (Array.isArray(data?.hadiths)) return data.hadiths.length;
  return 0;
}

const manifest = {
  generatedAt: new Date().toISOString(),
  note: 'Les JSON du corpus sont gitignorés (≈ 70 Mo) : ce script les reconstruit à tout moment. Tafsir Ibn Kathir non inclus (API retirée).',
  sources: {
    quran: 'api.quran.com/v4 (API publique gratuite) — texte uthmani, trad. Hamidullah (fr, id 31), Sahih International (en, id 20)',
    hadith: 'github.com/AhmedBaset/hadith-json v1.2.0 — 50 884 hadiths AR/EN extraits de sunnah.com ; textes classiques du domaine public ; DEGRÉS D\'AUTHENTICITÉ À VÉRIFIER récit par récit (dorar.net) avant toute citation',
    tafsir: 'api.quran.com/v4 — Tafsir Ibn Kathir arabe (id 14) et anglais abrégé (id 169)',
  },
  files: [],
};

for (const job of JOBS) {
  if (LIGHT && job.light) {
    console.log(`-- ${job.id} : ignoré (--light)`);
    continue;
  }
  const out = path.join(CORPUS, `${job.id}.json`);
  if (existsSync(out)) {
    const n = countEntries(JSON.parse(await import('node:fs').then((m) => m.readFileSync(out, 'utf8'))), job.kind);
    manifest.files.push({ id: job.id, file: `corpus/${job.id}.json`, entries: n, cached: true });
    console.log(`✓ ${job.id} (déjà présent, ${n} entrées)`);
    continue;
  }
  process.stdout.write(`↓ ${job.id} … `);
  try {
    const data = await fetchJson(job.url);
    const n = countEntries(data, job.kind);
    if (!n) throw new Error('réponse sans entrées');
    writeFileSync(out, JSON.stringify(data));
    const ko = Math.round(statSync(out).size / 1024);
    manifest.files.push({ id: job.id, file: `corpus/${job.id}.json`, entries: n });
    console.log(`${n} entrées, ${ko} Ko`);
  } catch (e) {
    console.log(`ÉCHEC (${String(e?.message || e).slice(0, 80)})`);
    manifest.files.push({ id: job.id, error: String(e?.message || e).slice(0, 120) });
  }
}

writeFileSync(path.join(HERE, 'qf', 'corpus-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\nCorpus : ${manifest.files.filter((f) => !f.error).length}/${JOBS.length} fichiers — manifest : scripts/qf/corpus-manifest.json`);
