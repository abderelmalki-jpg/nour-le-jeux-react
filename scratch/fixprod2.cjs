// NOUR Question Factory — production complète vers 1 500 questions (version async spawn).
const fs = require('fs');
const f = 'scripts/qf/produce-all.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('introuvable: ' + a.slice(0, 50)); s = s.replace(a, b); };

// 1) spawnSync → spawn asynchrone (évite les crashes libuv de spawnSync en série sur Windows)
rep(`import { spawnSync } from 'node:child_process';`, `import { spawn } from 'node:child_process';`);
rep(`    const res = spawnSync('node', ['scripts/question-factory.mjs', '--theme', theme, '--count', String(n), '--level', 'all'], {
      cwd: ROOT, encoding: 'utf8', timeout: 240_000,
      env: { ...process.env, QF_LOT: String(Date.now()).slice(-6) },
    });
    const ok = res.status === 0;`,
`    const res = await new Promise((resolve) => {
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
    const ok = res.status === 0;`);

// 2) Recompter depuis le disque après chaque lot (un crash en fin de traitement n'est plus perdu)
rep(`    if (ok) {
      produced += n;`, `    const after = bankCount(prefix) + pendingCount(prefix);
    if (after > produced) {
      log(\`  (recompté depuis le disque : ${after})\`);
      produced = after;
    } else if (ok) {
      produced += n;`);

fs.writeFileSync(f, s);
console.log('produce-all corrigé');
