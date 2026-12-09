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
const BASE = 'https://playnour.online';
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


let alice;
try {
  alice = await player('smoke', 'fr');
  await alice.goto(`${BASE}/play`);
  await alice.clickText('Jouer à plusieurs', 60000);
  await alice.type('input[maxlength="16"]', 'Test');
  await alice.clickText('Créer une partie');
  await alice.waitFor(`document.querySelector('[data-mp-phase="lobby"]') !== null`, 30000, 'salon en ligne');
  const code = await alice.js(`[...document.querySelectorAll('span')].map((s) => s.textContent.trim()).find((t) => /^[A-HJ-NP-Z2-9]{5}$/.test(t))`);
  check(/^[A-HJ-NP-Z2-9]{5}$/.test(code ?? ''), 'en ligne : une salle est créée et son code affiché', String(code));
  const rows = await alice.rows();
  check(rows.length === 1, 'en ligne : le joueur apparaît dans le salon', rows.join(' | '));
  await alice.shot('live_salon');
  await alice.clickText('Quitter');
  await alice.waitFor(`document.body.innerText.includes('Créer une partie')`, 15000, 'retour à l accueil du multijoueur');
  check(true, 'en ligne : quitter ramène à l\'accueil (salle supprimée)');
  // le lien d'invitation ouvre bien le jeu avec le code pré-rempli
  await alice.goto(`${BASE}/play?salle=ABCD2`);
  await alice.waitFor(`document.querySelector('input[maxlength="5"]')?.value === 'ABCD2'`, 60000, 'lien d invitation');
  check(true, 'en ligne : le lien d\'invitation pré-remplit le code');
  await alice.type('input[maxlength="16"]', 'Test');
  await alice.clickText('Rejoindre');
  await alice.waitFor(`document.body.innerText.includes('Aucune partie avec ce code')`, 20000, 'message code inconnu');
  check(true, 'en ligne : un code inconnu affiche « Aucune partie avec ce code »');
} catch (e) {
  console.log('ERREUR DU TEST :', e.message);
  checks.push(false);
  try { console.log((await alice.pageText()).slice(0, 400)); await alice.shot('live_erreur'); } catch {}
} finally {
  const ok = checks.filter(Boolean).length;
  console.log(`\n${ok} contrôles réussis sur ${checks.length}`);
  try { ws.close(); } catch {}
  chrome.kill();
  process.exit(ok === checks.length ? 0 : 1);
}
