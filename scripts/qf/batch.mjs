// ═══════════════════════════════════════════════════════════════════════
// NOUR QUESTION FACTORY — runner par lots vers l'objectif 1 500 questions.
//
// Pour un thème, enchaîne des lots de N questions (chacune « À VALIDER »)
// jusqu'à atteindre le total cible du thème, en suivie dans progress.json.
// Chaque lot passe par la validation religieuse HUMAINE avant fusion.
//
// Usage :
//   node scripts/qf/batch.mjs --theme adab --target 165 --per-run 8 --level all
//   node scripts/qf/batch.mjs --plan            → état d'avancement des 9 thèmes
//   QF_LOT=<suffixe> pour différencier les identifiants entre lots.
// ═══════════════════════════════════════════════════════════════════════
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const PROGRESS = path.join(HERE, 'progress.json');
const THEMES = ['adab', 'aqidah', 'quran', 'prayer', 'pillars', 'sirah', 'prophets', 'companions', 'manners'];
const TARGET_PER_THEME = 165; // 9 × 165 ≈ 1 500 questions

function arg(name, fallback = null) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

/** Nombre de questions déjà en banque pour un préfixe (ids `adab_…` dans les fichiers TS). */
function existingCount(prefix) {
  const files = ['src/data/quizBank/adabBank.ts', 'src/data/quizBank/bankPart1.ts', 'src/data/quizBank/bankPart2.ts', 'src/data/quizBank/bankPart3.ts'];
  let count = 0;
  for (const f of files) {
    const p = path.join(ROOT, f);
    if (!existsSync(p)) continue;
    const re = new RegExp(`[\'\"]${prefix}_[0-9a-zA-Z_]+[\'\"]`, 'g');
    count += (readFileSync(p, 'utf8').match(re) || []).length;
  }
  return count;
}

/** Nombre de questions « À VALIDER » en attente pour un préfixe. */
function pendingCount(prefix) {
  const lotsDir = path.join(ROOT, 'scratch', 'qf');
  if (!existsSync(lotsDir)) return 0;
  let count = 0;
  for (const f of readdirSync(lotsDir).filter((f) => f.endsWith('.json'))) {
    try {
      const lot = JSON.parse(readFileSync(path.join(lotsDir, f), 'utf8'));
      const n = (lot.entries || []).filter((e) => e.id?.startsWith(prefix)).length;
      count += n;
    } catch { /* lot illisible : ignoré */ }
  }
  return count;
}

function loadProgress() {
  return existsSync(PROGRESS) ? JSON.parse(readFileSync(PROGRESS, 'utf8')) : { runs: [] };
}

const mode = process.argv.includes('--plan') ? 'plan' : 'run';
const progress = loadProgress();

if (mode === 'plan') {
  console.log('═══ État d\'avancement vers 1 500 questions ═══');
  let inBank = 0, pending = 0;
  for (const t of THEMES) {
    const prefix = { adab: 'adab', aqidah: 'aq', quran: 'qr', prayer: 'pr', pillars: 'pl', sirah: 'sr', prophets: 'pp', companions: 'cp', manners: 'mn' }[t];
    const bank = existingCount(prefix);
    const wait = pendingCount(prefix);
    inBank += bank; pending += wait;
    const bar = '█'.repeat(Math.round((bank / TARGET_PER_THEME) * 12)).padEnd(12, '░');
    console.log(`${t.padEnd(11)} ${bar} ${String(bank).padStart(4)} en banque · ${String(wait).padStart(4)} à valider · cible ${TARGET_PER_THEME}`);
  }
  console.log('─'.repeat(60));
  console.log(`TOTAL      ${inBank} en banque + ${pending} à valider / 1500`);
  process.exit(0);
}

const theme = arg('theme');
const target = Math.max(1, parseInt(arg('target', '10'), 10));
const perRun = Math.min(15, Math.max(1, parseInt(arg('per-run', '8'), 10)));
const level = arg('level', 'all');
const themePrefix = { adab: 'adab', aqidah: 'aq', quran: 'qr', prayer: 'pr', pillars: 'pl', sirah: 'sr', prophets: 'pp', companions: 'cp', manners: 'mn' }[theme];
if (!themePrefix) {
  console.error(`Thème inconnu : ${theme}. Thèmes : ${THEMES.join(', ')}`);
  process.exit(1);
}

let produced = existingCount(themePrefix);
console.log(`🎯 Thème ${theme} : ${produced} déjà en banque → objectif ${target}`);
while (produced < target) {
  const n = Math.min(perRun, target - produced);
  console.log(`\n── Lot de ${n} (niveau ${level})…`);
  const res = spawnSync('node', ['scripts/question-factory.mjs', '--theme', theme, '--count', String(n), '--level', level], {
    stdio: 'inherit', cwd: ROOT, env: { ...process.env, QF_LOT: String(Date.now()).slice(-6) },
  });
  if (res.status !== 0) {
    console.error('\n⛔ Lot échoué (quota/modèle). Progression conservée ; relance plus tard.');
    process.exit(1);
  }
  // Le lot écrit ses entrées dans scratch/qf ; on compte grossièrement (+n) : la fusion réelle
  // se fait après validation humaine, le compteur suit l'objectif de production.
  produced += n;
  progress.runs.push({ theme, level, n, at: new Date().toISOString() });
  writeFileSync(PROGRESS, JSON.stringify(progress, null, 2));
}
console.log(`\n✅ Production ${theme} atteinte : ${produced}/${target}.`);
console.log('⚠️ Tout reste « À VALIDER » : vérification religieuse humaine obligatoire, puis fusion via scripts/qf/merge.mjs');
