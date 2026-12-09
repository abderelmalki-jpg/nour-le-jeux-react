// ═══════════════════════════════════════════════════════════════════════
// NOUR QUESTION FACTORY — usine hors-ligne de production de questions
//
// Chaîne : bibliothèque sourcée → génération IA → validation automatique
//         → fichier "À VALIDER" → validation religieuse HUMAINE → fusion
//         manuelle dans src/data/quizBank/.
//
// L'usine ne modifie JAMAIS src/ automatiquement : l'humain valide, puis
// copie les questions validées dans la banque. (Règle : l'IA prépare,
// l'humain décide de ce qui est religieusement correct.)
//
// Usage :
//   node scripts/question-factory.mjs --theme adab --count 5 --level moyen
//   node scripts/question-factory.mjs --theme quran --count 10 --level all
// ═══════════════════════════════════════════════════════════════════════
import { GoogleGenAI } from '@google/genai';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT_DIR = path.join(ROOT, 'scratch', 'qf');
mkdirSync(OUT_DIR, { recursive: true });

// ── Arguments ───────────────────────────────────────────────────────────
function arg(name, fallback = null) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const theme = arg('theme');
const count = Math.min(30, Math.max(1, parseInt(arg('count', '5'), 10)));
const level = arg('level', 'all'); // facile | moyen | difficile | all
if (!theme) {
  console.error('Usage : node scripts/question-factory.mjs --theme <id> [--count 5] [--level facile|moyen|difficile|all]');
  console.error('Thèmes : adab, aqidah, quran, prayer, pillars, sirah, prophets, companions, manners');
  process.exit(1);
}

// ── Configuration ───────────────────────────────────────────────────────
const library = JSON.parse(readFileSync(path.join(HERE, 'qf', 'library.json'), 'utf8'));
const themesCfg = JSON.parse(readFileSync(path.join(HERE, 'qf', 'themes.json'), 'utf8'));
const { groundingBlock } = await import('./qf/grounding.mjs');
const cfg = themesCfg.themes[theme];
if (!cfg) {
  console.error(`Thème inconnu : ${theme}. Thèmes valides : ${Object.keys(themesCfg.themes).join(', ')}`);
  process.exit(1);
}

let apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  const env = readFileSync(path.join(ROOT, '.env'), 'utf8');
  const m = env.match(/GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/);
  if (m) apiKey = m[1].trim();
}
if (!apiKey) throw new Error('GEMINI_API_KEY introuvable (.env)');
const ai = new GoogleGenAI({ apiKey });

// ── Banques existantes : textes pour la détection de doublons ───────────
function extractExistingQuestions(file) {
  const txt = readFileSync(file, 'utf8');
  const questions = [];
  const re = /question:\s*('((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    const raw = m[2] ?? m[3];
    questions.push(raw.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'"));
  }
  return questions;
}
const existing = [
  'src/data/quizBank/adabBank.ts',
  'src/data/quizBank/bankPart1.ts',
  'src/data/quizBank/bankPart2.ts',
].flatMap((f) => (existsSync(path.join(ROOT, f)) ? extractExistingQuestions(path.join(ROOT, f)) : []));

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
const duplicateOf = (q) => existing.map((e) => ({ e, r: similarity(q, e) })).sort((a, b) => b.r - a.r)[0];

// ── Prompt ──────────────────────────────────────────────────────────────
const booksForTheme = cfg.primaryBooks
  .map((id) => library.books.find((b) => b.id === id))
  .filter(Boolean)
  .map((b) => `- ${b.title} (${b.author})${b.note ? ` — attention : ${b.note}` : ''}`)
  .join('\n');

const systemPrompt = [
  'Tu es l\'atelier de questions de NOUR, un quiz islamique familial (enfants dès 7 ans, parents).',
  `Ligne éditoriale : ${library.line}`,
  '',
  'RÈGLES OBLIGATOIRES (non négociables) :',
  ...library.safeguards.map((s, i) => `${i + 1}. ${s}`),
  '',
  'FORMAT DE SORTIE : réponds UNIQUEMENT avec un tableau JSON valide, sans texte autour,',
  'conforme au schéma demandé. Chaque question doit exister en français, arabe et anglais',
  'avec le même sens. La catégorie doit être exactement :',
  `fr="${cfg.label.fr}", ar="${cfg.label.ar}", en="${cfg.label.en}".`,
  'Options : 4, plausibles mais une seule clairement correcte ; jamais d\'options absurdes.',
  'Réponds en texte compact, pas de balises de code.',
].join('\n');

const userPrompt = [
  `Thème : ${cfg.label.fr} / ${cfg.label.ar} / ${cfg.label.en}`,
  `Orientation thématique : ${cfg.guidance}`,
  groundingBlock(themesCfg, theme),
  'Ouvrages à citer en priorité :',
  booksForTheme,
  '',
  `Génère ${count} questions ${level === 'all' ? 'de niveaux variés (mélange facile/moyen/difficile)' : `de niveau ${level}`} :`,
  'facile = faits connus des enfants de 7 ans ; moyen = famille pratiquante ; difficile = étudiants en science.',
  'Varie les formulations (m « Quelle… », « Selon… », « Que… », « Combien… ») et les angles : ne reformule pas la même question.',
  '',
  'Schéma JSON exact pour chaque élément :',
  '{',
  '  "id": "' + cfg.prefix + '_NOM_COURT' + (process.env.QF_LOT ? '_' + process.env.QF_LOT : '') + '",',
  '  "difficulty": "facile" | "moyen" | "difficile",',
  '  "arabic": "mot-clé ou citation arabe courte affichée en calligraphie",',
  '  "correctIndex": 0..3 (indice de la bonne option, identique pour les 3 langues, options dans le même ordre),',
  '  "needsVerification": true|false (true si la source doit être revérifiée par un humain),',
  '  "fr": { "category": "' + cfg.label.fr + '", "question": "...", "options": ["...","...","...","..."], "explanation": "...", "ref": "ex. Sahih al-Bukhari 6018 ou Coran 17:23" },',
  '  "ar": { "category": "' + cfg.label.ar + '", "question": "...", "options": ["...","...","...","..."], "explanation": "...", "ref": "..." },',
  '  "en": { "category": "' + cfg.label.en + '", "question": "...", "options": ["...","...","...","..."], "explanation": "...", "ref": "..." }',
  '}',
  '',
  'Interdits absolus : inventer une référence ; utiliser un hadith hors des recueils listés sans needsVerification=true ;',
  'du texte hors du tableau JSON ; dupliquer une question existante.',
].join('\n');

// ── Génération ──────────────────────────────────────────────────────────
console.log(`📚 Thème : ${cfg.label.fr} — ${count} question(s), niveau ${level}`);
console.log('🤖 Génération via Gemini…');

const TEXT_MODELS = process.env.QF_MODEL ? [process.env.QF_MODEL] : ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-3.5-flash'];
let result = null;
let usedModel = '';
const BACKSLASH_N_SEP = String.fromCharCode(10) + String.fromCharCode(10) + String.fromCharCode(45,45,45) + String.fromCharCode(10) + String.fromCharCode(10);
for (const model of TEXT_MODELS) {
  try {
    result = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: systemPrompt + BACKSLASH_N_SEP + userPrompt }] }],
      config: { temperature: 0.7 },
    });
    usedModel = model;
    break;
  } catch (e) {
    console.warn('⚠ modèle ' + model + ' indisponible : ' + String(e.message || e).slice(0, 120));
    result = null;
  }
}
if (!result) {
  console.error('❌ Aucun modèle texte disponible (quota/clé). Réessaie plus tard ou règle QF_MODEL.');
  process.exit(1);
}

const rawText = result?.candidates?.[0]?.content?.parts?.map((p) => p.text).filter(Boolean).join('') || '';
let entries;
try {
  const cleaned = rawText.replace(/^```(?:json)?\s*/m, '').replace(/\s*```\s*$/m, '');
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  entries = JSON.parse(cleaned.slice(start, end + 1));
} catch (e) {
  console.error('❌ Réponse IA non parsable en JSON. Extrait :', rawText.slice(0, 400));
  process.exit(1);
}

// ── Validation automatique ──────────────────────────────────────────────
const problems = [];
const valid = [];
for (const e of entries) {
  const errs = [];
  if (!['facile', 'moyen', 'difficile'].includes(e.difficulty)) errs.push('difficulty invalide');
  if (level !== 'all' && e.difficulty !== level) errs.push(`niveau demandé ${level}, reçu ${e.difficulty}`);
  if (!Array.isArray(e.fr?.options) || e.fr.options.length !== 4) errs.push('fr.options ≠ 4');
  for (const l of ['fr', 'ar', 'en']) {
    if (!e[l]?.question || !e[l]?.options || e[l].options.length !== 4 || !e[l]?.explanation || !e[l]?.ref) {
      errs.push(`bloc ${l} incomplet`);
    }
  }
  if (typeof e.correctIndex !== 'number' || e.correctIndex < 0 || e.correctIndex > 3) errs.push('correctIndex hors bornes');
  if (e.fr?.category !== cfg.label.fr) errs.push('catégorie FR incorrecte');
  const dup = e.fr?.question ? duplicateOf(e.fr.question) : null;
  if (dup && dup.r > 0.82) errs.push(`doublon probable (${Math.round(dup.r * 100)}%) avec : ${dup.e.slice(0, 70)}`);
  if (errs.length) problems.push({ id: e.id || '(sans id)', errs, entry: e });
  else valid.push(e);
}

// ── Écriture des livrables ──────────────────────────────────────────────
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const base = `${theme}_${level}_${count}_${stamp}`;
const payload = {
  status: 'À VALIDER — validation religieuse humaine obligatoire avant fusion dans le jeu',
  theme,
  generatedAt: new Date().toISOString(),
  model: 'gemini-2.5-flash',
  counts: { requested: count, generated: entries.length, valid: valid.length, rejected: problems.length },
  entries: valid,
  rejected: problems.map((p) => ({ id: p.id, errors: p.errs })),
};
writeFileSync(path.join(OUT_DIR, `${base}.json`), JSON.stringify(payload, null, 2));

// Snippet TS prêt à copier dans une banque après validation humaine
const ts = valid.map((e) => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/'/g, '\\’')).join(',\n');
writeFileSync(
  path.join(OUT_DIR, `${base}.ts.txt`),
  `// À VALIDER religieusement avant fusion — généré par NOUR Question Factory (${stamp})\n// Copier les entrées validées dans src/data/quizBank/<banque>.ts\n\n${ts},\n`,
);

// ── Rapport ─────────────────────────────────────────────────────────────
console.log(`\n✅ ${valid.length}/${count} questions valides → ${base}.json`);
if (problems.length) {
  console.log(`⚠️  ${problems.length} rejetée(s) automatiquement :`);
  for (const p of problems) console.log(`   - ${p.id} : ${p.errs.join(' ; ')}`);
}
console.log('\n⚠️  STATUT : À VALIDER. Étapes obligatoires avant fusion dans le jeu :');
console.log('   1. Vérification religieuse humaine (sources, authenticité, sens des traductions)');
console.log('   2. Correction si besoin dans le JSON');
console.log('   3. Copie manuelle des entrées validées dans src/data/quizBank/<banque>.ts');
console.log('   4. npm run lint && npm run build, puis déploiement');

// Sortie explicite : évite le crash libuv (UV_HANDLE_CLOSING) sur Windows après fetch/undici.
process.exit(0);
