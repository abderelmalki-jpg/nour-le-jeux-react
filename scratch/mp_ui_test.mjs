// Test de bout en bout du quiz multijoueur : 3 joueurs (FR, EN, AR) dans 3 profils Chrome séparés,
// contre l'émulateur Firebase local (site construit avec VITE_FIREBASE_EMULATOR=1, servi sur le port 4180).
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SHOTS = join(HERE, 'mp_shots');
mkdirSync(SHOTS, { recursive: true });
const PROFILE = join(HERE, 'chrome-mp');
rmSync(PROFILE, { recursive: true, force: true });
const BASE = 'http://localhost:4180';
const PORT = 9371;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
const log = (...a) => console.log(`[${String(Math.round((Date.now() - t0) / 1000)).padStart(3)} s]`, ...a);
const checks = [];
const check = (ok, label, detail = '') => { checks.push(ok); console.log(`${ok ? 'OK    ' : 'ECHEC '} ${label}${detail ? ' — ' + detail : ''}`); };

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--mute-audio',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank',
], { stdio: 'ignore' });

let browserWs;
for (let i = 0; i < 60; i++) {
  try { browserWs = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; break; } catch {}
  await sleep(200);
}
const ws = new WebSocket(browserWs);
await new Promise((r) => (ws.onopen = r));
let nextId = 0;
const pending = new Map();
const consoleLines = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.exceptionThrown') consoleLines.push('EXC ' + (m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).split(String.fromCharCode(10))[0].slice(0, 200));
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) consoleLines.push(m.params.type + ' ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 220));
  if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++nextId; pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
});

async function player(name, lang) {
  const { browserContextId } = await send('Target.createBrowserContext');
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);
  await S('Page.enable'); await S('Runtime.enable'); await S('Network.enable');
  await S('Network.setBlockedURLs', { urls: ['*.posthog.com*', '*google-analytics.com*', '*googletagmanager.com*'] });
  await S('Emulation.setDeviceMetricsOverride', { width: 393, height: 780, deviceScaleFactor: 1, mobile: true });
  await S('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('nour_analytics_consent_v1','denied'); localStorage.setItem('nour_preferred_lang','${lang}');` });
  const p = {
    name, lang, browserContextId,
    js: async (expr) => (await S('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value,
    goto: async (url) => { await S('Page.navigate', { url }); await sleep(2500); },
    tapAt: async (x, y) => { for (const type of ['mousePressed', 'mouseReleased']) await S('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); },
    shot: async (label) => { const { data } = await S('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(SHOTS, `${name}_${label}.png`), Buffer.from(data, 'base64')); },
  };
  p.rectOfText = (text) => p.js(`(() => { const norm = (t) => (t || '').toLowerCase().replace(/\\s+/g, ' '); const q = norm(${JSON.stringify(text)});
    const all = [...document.querySelectorAll('button')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && norm(el.innerText).includes(q); });
    const el = all[0]; if (!el) return null; el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, disabled: el.disabled }; })()`);
  p.clickText = async (text, timeout = 30000) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) { const r = await p.rectOfText(text); if (r && !r.disabled) { await p.tapAt(r.x, r.y); await sleep(250); return true; } await sleep(300); }
    throw new Error(`${name} : bouton introuvable « ${text} »`);
  };
  p.type = async (selector, text) => { await p.waitFor(`document.querySelector(${JSON.stringify(selector)}) !== null`, 30000, selector); await p.js(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(text)}); el.dispatchEvent(new Event('input', { bubbles: true })); })()`); await sleep(200); };
  p.waitFor = async (expr, timeout = 30000, label = expr) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) { try { if (await p.js(expr)) return true; } catch {} await sleep(300); }
    throw new Error(`${name} : délai dépassé pour « ${label} »`);
  };
  p.phase = () => p.js(`document.querySelector('[data-mp-phase]')?.dataset.mpPhase ?? null`);
  p.state = () => p.js(`(() => { const e = document.querySelector('[data-mp-phase]'); return e ? { phase: e.dataset.mpPhase, q: +e.dataset.mpQ, round: +e.dataset.mpRound, host: e.dataset.mpHost === '1' } : null; })()`);
  p.options = () => p.js(`(() => [...document.querySelectorAll('button')].filter((b) => b.querySelector('span.rounded-lg') && /^[ABCD]$/.test(b.querySelector('span.rounded-lg').textContent.trim())).map((b, i) => { b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { i, x: r.x + r.width / 2, y: r.y + r.height / 2, disabled: b.disabled }; }))()`);
  p.rows = () => p.js(`[...document.querySelectorAll('[data-mp-phase] ul li')].map((li) => li.innerText.replace(/\\s+/g, ' ').trim())`);
  p.pageText = () => p.js(`document.body.innerText.replace(/\\s+/g, ' ')`);
  return p;
}

/** Joue une partie complète : `choose(q)` renvoie l'index à cliquer (0-3) ou null pour ne pas répondre. */
async function playGame(p, choose, { until = 'finished', maxMs = 330000 } = {}) {
  const answered = new Set();
  const end = Date.now() + maxMs;
  while (Date.now() < end) {
    const st = await p.state().catch(() => null);
    if (st && (st.phase === until || st.phase === 'finished')) return st;
    if (st && st.phase === 'question') {
      const key = `${st.round}_${st.q}`;
      const idx = choose(st.q);
      if (!answered.has(key) && idx !== null) {
        await sleep(300 + Math.random() * 900);
        const opts = await p.options();
        if (opts.length === 4 && !opts[idx].disabled) { await p.tapAt(opts[idx].x, opts[idx].y); answered.add(key); }
      }
    }
    await sleep(350);
  }
  throw new Error(`${p.name} : la partie ne se termine pas`);
}

const results = {};
let alice, bob, cara;
try {
  // ------------------------------------------------------------------ création et salon
  alice = await player('alice', 'fr');
  bob = await player('bob', 'en');
  cara = await player('cara', 'ar');

  await alice.goto(`${BASE}/play`);
  await alice.clickText('Jouer à plusieurs', 60000);
  await alice.type('input[maxlength="16"]', 'Alice');
  await alice.clickText('Créer une partie');
  await alice.waitFor(`document.querySelector('[data-mp-phase="lobby"]') !== null`, 20000, 'salon de la créatrice');
  const code = await alice.js(`[...document.querySelectorAll('span')].map((s) => s.textContent.trim()).find((t) => /^[A-HJ-NP-Z2-9]{5}$/.test(t))`);
  check(/^[A-HJ-NP-Z2-9]{5}$/.test(code ?? ''), 'création : un code à 5 caractères est affiché', String(code));
  log('code de la salle', code);
  await alice.shot('1_salon');

  await bob.goto(`${BASE}/?salle=${code}`);
  await bob.waitFor(`document.querySelector('input[maxlength="5"]')?.value === ${JSON.stringify(code)}`, 60000, 'code pré-rempli par le lien');
  check(true, 'lien d\'invitation : le code est pré-rempli');
  await bob.type('input[maxlength="16"]', 'Bob');
  await bob.clickText('Join');
  await bob.waitFor(`document.querySelector('[data-mp-phase="lobby"]') !== null`, 20000, 'salon de Bob');

  await cara.goto(`${BASE}/?salle=${code}`);
  await cara.waitFor(`document.querySelector('input[maxlength="5"]')?.value === ${JSON.stringify(code)}`, 60000, 'code pré-rempli (arabe)');
  await cara.type('input[maxlength="16"]', 'Cara');
  await cara.clickText('انضمام');
  await cara.waitFor(`document.querySelector('[data-mp-phase="lobby"]') !== null`, 20000, 'salon de Cara');

  await alice.waitFor(`document.querySelectorAll('[data-mp-phase] ul li').length === 3`, 15000, '3 joueurs vus par la créatrice');
  check((await bob.rows()).length === 3 && (await cara.rows()).length === 3, 'salon : les 3 joueurs se voient entre eux');
  const startBefore = await alice.rectOfText('Lancer la partie');
  check(!!startBefore && startBefore.disabled === true, 'salon : « Lancer » est grisé tant que tous ne sont pas prêts');

  await bob.clickText('ready');
  await alice.waitFor(`document.body.innerText.includes('Prêt')`, 10000);
  const stillDisabled = await alice.rectOfText('Lancer la partie');
  check(stillDisabled.disabled === true, 'salon : toujours grisé quand un joueur n\'est pas prêt');
  await cara.clickText('أنا جاهز');
  await alice.waitFor(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.innerText.includes('Lancer la partie')); return b && !b.disabled; })()`, 15000, 'bouton Lancer actif');
  check(true, 'salon : « Lancer » devient actif quand tous sont prêts');
  await bob.shot('2_salon_en');
  await cara.shot('2_salon_ar');

  // ------------------------------------------------------------------ partie 1
  await alice.clickText('Lancer la partie');
  const qStart = Date.now();
  await Promise.all([alice, bob, cara].map((p) => p.waitFor(`document.querySelector('[data-mp-phase="question"]') !== null`, 20000, 'première question')));
  log('partie lancée');
  await sleep(1500);
  await alice.shot('3_question_fr');
  await bob.shot('3_question_en');
  await cara.shot('3_question_ar');

  // Cara ne répond pas à la question 1 (test du temps écoulé) ; ensuite tout le monde répond.
  const choiceOf = { alice: (q) => 0, bob: (q) => 1, cara: (q) => (q === 0 ? null : 2) };
  let revealSeen = null;
  const watcher = (async () => {
    const end = Date.now() + 60000;
    while (Date.now() < end) { const st = await alice.state(); if (st?.phase === 'reveal' && st.q === 0) { revealSeen = Date.now(); await alice.shot('4_resultat_fr'); await cara.shot('4_resultat_ar'); return; } await sleep(300); }
  })();
  const finals = await Promise.all([playGame(alice, choiceOf.alice), playGame(bob, choiceOf.bob), playGame(cara, choiceOf.cara)]);
  await watcher;
  const q1Seconds = revealSeen ? (revealSeen - qStart) / 1000 : 0;
  check(q1Seconds >= 19 && q1Seconds <= 30, 'question 1 : sans réponse de Cara, la question se corrige à la fin du temps', `${q1Seconds.toFixed(1)} s`);
  check(finals.every((f) => f.phase === 'finished'), 'fin : les 3 joueurs arrivent à l\'écran des résultats');
  await sleep(1500);
  const [ra, rb, rc] = [await alice.rows(), await bob.rows(), await cara.rows()];
  const sig = (rows) => rows.map((r) => `${r.match(/Alice|Bob|Cara/)?.[0]}:${r.match(/(\d+)\s*$/)?.[1]}`).join('|');
  log('classement vu par Alice :', ra.join(' | '));
  check(ra.length === 3 && sig(ra) === sig(rb) && sig(ra) === sig(rc), 'résultats : le même classement chez les 3 joueurs', sig(ra));
  const scores = ra.map((r) => +(r.match(/(\d+)\s*$/)?.[1] ?? NaN));
  check(scores.every((s) => Number.isFinite(s)) && Math.max(...scores) > 0, 'résultats : des points ont été marqués', scores.join(', '));
  check(scores[0] >= scores[1] && scores[1] >= scores[2], 'résultats : classé du meilleur au moins bon');
  await alice.shot('5_resultats_fr');
  await bob.shot('5_resultats_en');
  await cara.shot('5_resultats_ar');
  results.scoresGame1 = ra;

  // ------------------------------------------------------------------ revanche
  await alice.clickText('Revanche');
  await Promise.all([alice, bob, cara].map((p) => p.waitFor(`document.querySelector('[data-mp-phase="lobby"]') !== null && document.querySelector('[data-mp-phase]').dataset.mpRound === '1'`, 20000, 'retour au salon (manche 2)')));
  const rowsAfter = await bob.rows();
  check(rowsAfter.length === 3, 'revanche : les 3 joueurs sont toujours là');
  await bob.clickText('ready');
  await cara.clickText('أنا جاهز');

  // ------------------------------------------------------------------ partie 2 : le créateur disparaît
  await alice.waitFor(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.innerText.includes('Lancer la partie')); return b && !b.disabled; })()`, 20000, 'Lancer actif (manche 2)');
  await alice.clickText('Lancer la partie');
  await Promise.all([bob, cara].map((p) => p.waitFor(`document.querySelector('[data-mp-phase="question"]') !== null`, 20000, 'question (manche 2)')));
  log('manche 2 lancée ; Bob et Cara répondent puis le créateur est coupé');
  const bobQ1 = playGame(bob, () => 1, { until: 'reveal' });
  const caraQ1 = playGame(cara, () => 2, { until: 'reveal' });
  await sleep(4000);
  await send('Target.disposeBrowserContext', { browserContextId: alice.browserContextId });
  log('créateur coupé (onglet fermé sans quitter)');
  const killedAt = Date.now();
  await Promise.all([bobQ1, caraQ1]).catch(() => {});
  // 45 s sans signe de vie + 3 s de marge + vérification toutes les 5 s : une reprise doit avoir lieu
  const takeover = await Promise.race([
    bob.waitFor(`document.querySelector('[data-mp-phase]')?.dataset.mpHost === '1'`, 120000, 'reprise par Bob').then(() => 'bob'),
    cara.waitFor(`document.querySelector('[data-mp-phase]')?.dataset.mpHost === '1'`, 120000, 'reprise par Cara').then(() => 'cara'),
  ]);
  check(true, 'créateur disparu : un autre joueur reprend la salle', `${takeover} après ${((Date.now() - killedAt) / 1000).toFixed(0)} s`);
  const finals2 = await Promise.all([playGame(bob, () => 1), playGame(cara, () => 2)]);
  check(finals2.every((f) => f.phase === 'finished'), 'créateur disparu : la partie se termine quand même');
  await sleep(1200);
  const [rb2, rc2] = [await bob.rows(), await cara.rows()];
  log('classement manche 2 vu par Bob :', rb2.join(' | '));
  check(rb2.length >= 2 && sig(rb2) === sig(rc2), 'manche 2 : même classement chez les joueurs restants', sig(rb2));
  await bob.shot('6_fin_manche2_en');
} catch (e) {
  console.log('ERREUR DU TEST :', e.message);
  checks.push(false);
  for (const p of [alice, bob, cara].filter(Boolean)) { try { console.log(`--- ${p.name} :`, (await p.pageText()).slice(0, 400)); await p.shot('erreur'); } catch {} }
  console.log('--- console :' + String.fromCharCode(10) + [...new Set(consoleLines)].slice(0, 12).join(String.fromCharCode(10)));
} finally {
  const ok = checks.filter(Boolean).length;
  console.log(`\n${ok} contrôles réussis sur ${checks.length}`);
  try { ws.close(); } catch {}
  chrome.kill();
  process.exit(ok === checks.length ? 0 : 1);
}
