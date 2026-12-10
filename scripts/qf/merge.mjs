// ═══════════════════════════════════════════════════════════════════════
// NOUR QUESTION FACTORY — fusion des lots VALIDÉS religieusement.
//
// 1. Tu vérifies religieusement les lots « À VALIDER » (scratch/qf/*.json)
// 2. Tu déplaces les lots validés (avec tes corrections) dans scratch/qf/validated/
// 3. Tu lances : node scripts/qf/merge.mjs [--dry]
//    → fusion dans src/data/quizBank/bankPart3.ts (ids uniques, doublons rejetés)
//    → wiring automatique dans src/i18n/islamicQuizzesTranslations.ts
// 4. Vérification : npm run lint && npm run build, puis déploiement.
//
// --dry : affiche ce qui serait fusionné sans rien écrire.
// ═══════════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, renameSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const VALIDATED = path.join(ROOT, 'scratch', 'qf', 'validated');
const BANK3 = path.join(ROOT, 'src', 'data', 'quizBank', 'bankPart3.ts');
const TRANS = path.join(ROOT, 'src', 'i18n', 'islamicQuizzesTranslations.ts');
const DRY = process.argv.includes('--dry');

const PREFIX_LABEL = {
  adab: { fr: 'Adab & Bonnes Manières', ar: 'الْأَدَبُ وَالْحِلْمُ', en: 'Adab & Good Manners' },
  aq: { fr: 'Croyance & Tawhîd', ar: 'الْعَقِيدَةُ وَالتَّوْحِيدُ', en: 'Creed & Tawhīd' },
  qr: { fr: 'Coran & Sourates', ar: 'الْقُرْآنُ وَالسُّوَرُ', en: 'Quran & Surahs' },
  pr: { fr: 'Prière & Purification', ar: 'الصَّلَاةُ وَالطَّهَارَةُ', en: 'Prayer & Purification' },
  pl: { fr: 'Jeûne, Zakât & Hajj', ar: 'الصِّيَامُ وَالزَّكَاةُ وَالْحَجُّ', en: 'Fasting, Zakāt & Hajj' },
  sr: { fr: 'Vie du Prophète ﷺ', ar: 'سِيرَةُ النَّبِيِّ ﷺ', en: 'Life of the Prophet ﷺ' },
  pp: { fr: 'Prophètes & Messagers', ar: 'الْأَنْبِيَاءُ وَالرُّسُلُ', en: 'Prophets & Messengers' },
  cp: { fr: 'Compagnons & Califes', ar: 'الصَّحَابَةُ وَالْخُلَفَاءُ', en: 'Companions & Caliphs' },
  mn: { fr: 'Éthique & Invocations', ar: 'الْأَخْلَاقُ وَالْأَذْكَارُ', en: 'Ethics & Supplications' },
};

// ── Doublons : questions déjà en banque ────────────────────────────────
function normalize(s) {
  return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
}
function similarity(a, b) {
  const A = normalize(a), B = normalize(b);
  if (!A || !B) return 0;
  const bigrams = (s) => { const set = new Set(); for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2)); return set; };
  const [sa, sb] = [bigrams(A), bigrams(B)];
  let inter = 0; for (const g of sa) if (sb.has(g)) inter++;
  return (2 * inter) / (sa.size + sb.size || 1);
}
const BANK_FILES = ['adabBank.ts', 'bankPart1.ts', 'bankPart2.ts', 'bankPart3.ts'];
function extractQuestions(file) {
  const p = path.join(ROOT, 'src', 'data', 'quizBank', file);
  if (!existsSync(p)) return [];
  return [...readFileSync(p, 'utf8').matchAll(/question:\s*('((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)]
    .map((m) => (m[2] ?? m[3]).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'"));
}
const existingQuestions = BANK_FILES.flatMap(extractQuestions);
function duplicateOf(q) {
  let best = { r: 0, q: null };
  for (const e of existingQuestions) {
    const r = similarity(q, e);
    if (r > best.r) best = { r, q: e };
  }
  return best;
}

// ── Compteurs d'ids existants par préfixe ──────────────────────────────
const counters = {};
for (const file of BANK_FILES) {
  const p = path.join(ROOT, 'src', 'data', 'quizBank', file);
  if (!existsSync(p)) continue;
  for (const m of readFileSync(p, 'utf8').matchAll(/'([a-z]{2,6})_([0-9a-zA-Z_]+)'/g)) {
    counters[m[1]] = Math.max(counters[m[1]] || 0, 0);
  }
}

// ── Lecture des lots validés ───────────────────────────────────────────
if (!existsSync(VALIDATED)) mkdirSync(VALIDATED, { recursive: true });
const lotFiles = readdirSync(VALIDATED).filter((f) => f.endsWith('.json'));
if (!lotFiles.length) {
  console.error('Aucun lot validé. Déplace tes lots vérifiés dans : scratch/qf/validated/');
  process.exit(1);
}

const accepted = [];
const rejected = [];
function remember(q) { if (q) existingQuestions.push(q); }
for (const f of lotFiles) {
  let lot;
  try { lot = JSON.parse(readFileSync(path.join(VALIDATED, f), 'utf8')); }
  catch (e) { rejected.push({ file: f, reason: `JSON illisible : ${e.message}` }); continue; }
  for (const e of lot.entries || []) {
    const errs = [];
    if (!['facile', 'moyen', 'difficile'].includes(e.difficulty)) errs.push('difficulty invalide');
    for (const l of ['fr', 'ar', 'en']) {
      if (!e[l]?.question || e[l]?.options?.length !== 4 || !e[l]?.explanation || !e[l]?.ref) errs.push(`bloc ${l} incomplet`);
    }
    if (typeof e.correctIndex !== 'number' || e.correctIndex < 0 || e.correctIndex > 3) errs.push('correctIndex hors bornes');
    const dup = duplicateOf(e.fr?.question || '');
    if (dup.r > 0.82) errs.push(`doublon (${Math.round(dup.r * 100)}%) avec une question existante`);
    if (errs.length) { rejected.push({ file: f, id: e.id, reason: errs.join(' ; ') }); continue; }
    remember(e.fr?.question);
    accepted.push(e);
  }
}

// ── Renommage des ids (préfixe + numéro global par thème) ──────────────
const themeCounters = {};
for (const file of BANK_FILES) {
  const p = path.join(ROOT, 'src', 'data', 'quizBank', file);
  if (!existsSync(p)) continue;
  for (const m of readFileSync(p, 'utf8').matchAll(/id:\s*'([a-z]{2,6})_g?(\d+)/g)) {
    themeCounters[m[1]] = Math.max(themeCounters[m[1]] || 0, parseInt(m[2], 10));
  }
}
let idCounter = {};
const finalEntries = [];
for (const e of accepted) {
  const prefix = Object.keys(PREFIX_LABEL).find((p) => e.id?.startsWith(p)) || 'mn';
  idCounter[prefix] = (idCounter[prefix] || themeCounters[prefix] || 0) + 1;
  const id = `${prefix}_g${idCounter[prefix]}`;
  finalEntries.push({
    id,
    difficulty: e.difficulty,
    arabic: e.arabic || undefined,
    correctIndex: e.correctIndex,
    fr: { category: e.fr.category, question: e.fr.question, options: e.fr.options, explanation: e.fr.explanation, ref: e.fr.ref },
    ar: { category: e.ar.category, question: e.ar.question, options: e.ar.options, explanation: e.ar.explanation, ref: e.ar.ref },
    en: { category: e.en.category, question: e.en.question, options: e.en.options, explanation: e.en.explanation, ref: e.en.ref },
  });
}

console.log(`Lots validés : ${lotFiles.length} · questions acceptées : ${accepted.length} · rejetées : ${rejected.length}`);
for (const r of rejected) console.log(`  ⛔ ${r.file}${r.id ? ` [${r.id}]` : ''} : ${r.reason}`);
if (!accepted.length) process.exit(0);

const tsBody = finalEntries.map((e) => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, '$1:')).join(',\n');
const bank3Content = `// ═══════════════════════════════════════════════════════════════════════
// Banque PART 3 — questions générées par la NOUR Question Factory puis
// VALIDÉES religieusement par le propriétaire (scratch/qf/validated/).
// Généré le ${new Date().toISOString().slice(0, 10)} par scripts/qf/merge.mjs — ne pas éditer à la main.
// ═══════════════════════════════════════════════════════════════════════
import { TrilingualQuizEntry } from './bankPart1';

export const QUIZ_BANK_PART_3: TrilingualQuizEntry[] = [
${tsBody},
];
`;

if (DRY) {
  console.log(`\n-- DRY RUN — rien n'est écrit. ${finalEntries.length} entrées seraient ajoutées :`);
  for (const e of finalEntries) console.log(`   ${e.id} · ${e.difficulty} · ${e.fr?.question?.slice(0, 70)}`);
  process.exit(0);
}

// Écriture de la banque 3 (append si elle existe déjà)
if (existsSync(BANK3)) {
  const cur = readFileSync(BANK3, 'utf8');
  const insertAt = cur.lastIndexOf('];');
  writeFileSync(BANK3, cur.slice(0, insertAt) + tsBody + ',\n' + cur.slice(insertAt));
} else {
  writeFileSync(BANK3, bank3Content);
  // Wiring dans islamicQuizzesTranslations.ts
  let trans = readFileSync(TRANS, 'utf8');
  if (!trans.includes('bankPart3')) {
    trans = trans.replace(
      "import { QUIZ_BANK_PART_2 } from '../data/quizBank/bankPart2';",
      "import { QUIZ_BANK_PART_2 } from '../data/quizBank/bankPart2';\nimport { QUIZ_BANK_PART_3 } from '../data/quizBank/bankPart3';",
    );
    trans = trans.replace(
      'const ALL_BANK_ENTRIES: TrilingualQuizEntry[] = [...QUIZ_BANK_ADAB, ...QUIZ_BANK_PART_1, ...QUIZ_BANK_PART_2];',
      'const ALL_BANK_ENTRIES: TrilingualQuizEntry[] = [...QUIZ_BANK_ADAB, ...QUIZ_BANK_PART_1, ...QUIZ_BANK_PART_2, ...QUIZ_BANK_PART_3];',
    );
    writeFileSync(TRANS, trans);
  }
}

// Archive les lots fusionnés (ne les re-fusionnera pas : dossier horizont)
const mergedDir = path.join(VALIDATED, 'merged');
mkdirSync(mergedDir, { recursive: true });
for (const f of lotFiles) renameSync(path.join(VALIDATED, f), path.join(mergedDir, f));

console.log(`\n✅ ${finalEntries.length} questions fusionnées dans src/data/quizBank/bankPart3.ts (ids : ${finalEntries[0].id} … ${finalEntries[finalEntries.length - 1].id})`);
console.log('   Ensuite : npm run lint && npm run build, puis déploiement.');
