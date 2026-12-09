// ═══════════════════════════════════════════════════════════════════════
// NOUR QUESTION FACTORY — production complète vers 1 500 questions.
// Pour chaque thème : des lots de 8 questions ancrées dans le corpus,
// jusqu'à l'objectif (banque + lots en attente). Tout reste « À VALIDER » :
// rien n'entre dans le jeu sans validation religieuse humaine.
//
// Usage : node scripts/qf/produce-all.mjs [--target 165] [--per-run 8]
// Journal : scratch/qf/produce.log · reprise possible (les lots existants comptent).
// ═══════════════════════════════════════════════════════════════════════
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const LOG = path.join(ROOT, 'scratch', 'qf', 'produce.log');
const PROGRESS = path.join(HERE, 'progress.json');

const THEMES = {
  adab: 'adab', aqidah: 'aq', quran: 'qr', prayer: 'pr', pillars: 'pl',
  sirah: 'sr', prophets: 'pp', companions: 'cp', manners: 'mn',
};
const TARGET = Math.max(1, parseInt(process.argv[process.argv.indexOf('--target') + 1] || '165', 10));
const PER_RUN = Math.min(10, Math.max(1, parseInt(process.argv[process.argv.indexOf('--per-run') + 1] || '8', 10)));
const SLEEP_MS = 20_000; // entre deux lots : marge pour les limites de débit de l'API

function log(msg) {
  const line = `[${new Date().toISOString().slice(11, 19)}] ${msg}`;
  console.log(line);
  appendFileSync(LOG, line + '\n');
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Questions déjà en banque pour un préfixe. */
function bankCount(prefix) {
  const files = ['adabBank.ts', 'bankPart1.ts', 'bankPart2.ts', 'bankPart3.ts'];
  let n = 0;
  for (const f of files) {
    const p = path.join(ROOT, 'src', 'data', 'quizBank', f);
    if (!existsSync(p)) continue;
    n += (readFileSync(p, 'utf8').match(new RegExp(`[\\'\\"]${prefix}_[0-9a-zA-Z_]+[\\'\\"]`, 'g')) || []).length;
  }
  return n;
}

/** Questions « À VALIDER » en attente dans scratch/qf (lots non fusionnés). */
function pendingCount(prefix) {
  const lotsDir = path.join(ROOT, 'scratch', 'qf');
  let n = 0;
  for (const f of existsSync(lotsDir) ? readdirSafe(lotsDir) : []) {
    if (!f.endsWith('.json')) continue;
    try {
      const lot = JSON.parse(readFileSync(path.join(lotsDir, f), 'utf8'));
      n += (lot.entries || []).filter((e) => e.id?.startsWith(prefix)).length;
    } catch { /* lot illisible */ }
  }
  return n;
}
function readdirSafe(dir) { try { return readdirSync(dir); } catch { return []; } }

function loadProgress() {
  return existsSync(PROGRESS) ? JSON.parse(readFileSync(PROGRESS, 'utf8')) : { runs: [] };
}
function saveProgress(p) { writeFileSync(PROGRESS, JSON.stringify(p, null, 2)); }

// ── Boucle principale ───────────────────────────────────────────────────
const progress = loadProgress();
log(`Production vers ${TARGET} par thème (lots de ${PER_RUN})`);

for (const [theme, prefix] of Object.entries(THEMES)) {
  let produced = bankCount(prefix) + pendingCount(prefix);
  if (produced >= TARGET) {
    log(`✓ ${theme} : déjà à l'objectif (${produced}/${TARGET}) — passé`);
    continue;
  }
  log(`▶ ${theme} : ${produced}/${TARGET} — production…`);
  let fails = 0;

  while (produced < TARGET) {
    const n = Math.min(PER_RUN, TARGET - produced);
    const res = await new Promise((resolve) => {
      const child = spawn('node', ['scripts/question-factory.mjs', '--theme', theme, '--count', String(n), '--level', 'all'], {
        cwd: ROOT, env: { ...process.env, QF_LOT: String(Date.now()).slice(-6) },
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      let out = '', err = '';
      child.stdout.on('data', (d) => { out += d; });
      child.stderr.on('data', (d) => { err += d; });
      child.on('error', (e) => resolve({ status: -1, stdout: '', stderr: String(e) }));
      child.on('close', (code) => resolve({ status: code, stdout: out, stderr: err }));
    });
    const ok = res.status === 0;
    const after = bankCount(prefix) + pendingCount(prefix);
    if (after > produced) {
      log('  (recompté depuis le disque : ' + after + ')');
      produced = after;
    } else if (ok) {
      produced += n;
      fails = 0;
      progress.runs.push({ theme, level: 'all', n, at: new Date().toISOString() });
      saveProgress(progress);
      log(`  +${n} → ${produced}/${TARGET}`);
      await sleep(SLEEP_MS);
    } else {
            const errTail = (res.stderr || res.stdout || '').split('\n').filter(Boolean).slice(-2).join(' | ').slice(0, 160);
      const quota = /429|quota|RESOURCE_EXHAUSTED|503|high demand/i.test(res.stderr || res.stdout || '');
      if (after > produced) fails = 0; else fails += 1;
      log('  ⛔ ' + (after > produced ? 'compté malgré le crash' : 'échoué') + ' (' + fails + '/3) : ' + errTail);
      if (fails >= 3) {
        log('⏸ ' + theme + ' interrompu à ' + produced + '/' + TARGET + ' (3 échecs de suite). Passage au thème suivant.');
        break;
      }
      await sleep(quota ? 120000 : 45000 * fails);
    }
  }
}

// ── Résumé ──────────────────────────────────────────────────────────────
log('═══ Résumé ═══');
let total = 0;
for (const [theme, prefix] of Object.entries(THEMES)) {
  const c = bankCount(prefix) + pendingCount(prefix);
  total += c;
  log(`${theme.padEnd(11)} ${c}/${TARGET}`);
}
log(`TOTAL : ${total} questions (banque + à valider) / ${Object.keys(THEMES).length * TARGET}`);
log('⚠️ Tout reste À VALIDER religieusement, puis fusion via scripts/qf/merge.mjs');
