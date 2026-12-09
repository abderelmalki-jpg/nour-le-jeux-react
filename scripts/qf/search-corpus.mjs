// NOUR Question Factory — recherche dans le corpus téléchargé (scripts/qf/corpus).
// Usage :
//   node scripts/qf/search-corpus.mjs "الصبر"              → cherche dans tous les fichiers
//   node scripts/qf/search-corpus.mjs "patience" --book bukhari
//   node scripts/qf/search-corpus.mjs "الرحمن" --quran    → versets (uthmani + traductions)
// Affiche : livre, numéro de hadith (à recroiser avec dorar.net) ou clé de verset, et extrait.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CORPUS = path.join(HERE, 'corpus');
const args = process.argv.slice(2);
const query = args.find((a) => !a.startsWith('--'));
const onlyBook = args.find((a) => a.startsWith('--book'))?.split(' ')[1];
const onlyQuran = args.includes('--quran');
if (!query) {
  console.error('Usage : node scripts/qf/search-corpus.mjs "<recherche>" [--book bukhari] [--quran]');
  process.exit(1);
}
if (!existsSync(CORPUS)) {
  console.error('Corpus absent. Lance d\'abord : node scripts/fetch_corpus.mjs');
  process.exit(1);
}
const needle = query.toLowerCase();
const MAX = 8;
let shown = 0;
let done = false;

for (const file of readdirSync(CORPUS).filter((f) => f.endsWith('.json'))) {
  if (done) break;
  const id = file.replace('.json', '');
  if (onlyBook && !id.includes(onlyBook)) continue;
  if (onlyQuran && !id.startsWith('quran')) continue;
  const data = JSON.parse(readFileSync(path.join(CORPUS, file), 'utf8'));

  // Coran : { verses: [{ verse_key, text_uthmani | text }] }
  if (Array.isArray(data?.verses)) {
    for (const v of data.verses) {
      const text = v.text_uthmani || v.text || '';
      if (text.toLowerCase().includes(needle)) {
        console.log(`[${id}] ${v.verse_key} — ${text.slice(0, 160)}`);
        if (++shown >= MAX) { done = true; break; }
      }
    }
    continue;
  }
  // Hadiths : [{ id, chapterId, arabic, english: { narrator, text } }] (ou { hadiths: [...] })
  const list = Array.isArray(data) ? data : (Array.isArray(data?.hadiths) ? data.hadiths : []);
  for (const h of list) {
    const ar = h.arabic || '';
    const en = h.english?.text || '';
    if (ar.toLowerCase().includes(needle) || en.toLowerCase().includes(needle)) {
      const excerpt = (ar.toLowerCase().includes(needle) ? ar : en).replace(/\s+/g, ' ').slice(0, 170);
      console.log(`[${id}] n°${h.id} (chap. ${h.chapterId}) — ${excerpt}`);
      console.log(`          EN: ${en.slice(0, 170)}`);
      if (++shown >= MAX) { done = true; break; }
    }
  }
}
if (!shown) console.log('Aucun résultat.');
else console.log(`\nRappel : le degré de chaque hadith se vérifie sur dorar.net avant toute citation.`);
