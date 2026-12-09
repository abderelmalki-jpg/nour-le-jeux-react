const fs = require('fs');
let s = fs.readFileSync('scripts/qf/grounding.mjs', 'utf8');
const old = `  const verses = JSON.parse(readFileSync(pU, 'utf8')).verses;
  const frMap = new Map(existsSync(pFr) ? JSON.parse(readFileSync(pFr, 'utf8')).verses.map((v) => [v.verse_key, v.text]) : []);
  const out = [];
  for (const v of verses) {
    const arN = normalizeAr(v.text_uthmani).toLowerCase();
    const hit = seeds.find((s) => arN.includes(s.ar.toLowerCase()));
    if (!hit) continue;
    if (exclude.has(v.verse_key)) continue;
    exclude.add(v.verse_key);
    out.push({
      source: 'Coran',
      ref: \`Coran \${v.verse_key}\`,
      ar: v.text_uthmani.replace(/\s+/g, ' ').slice(0, 300),
      fr: (frMap.get(v.verse_key) || '').replace(/\s+/g, ' ').slice(0, 250),
    });
    if (out.length >= limit) break;
  }
  return out;`;
const next = `  const verses = JSON.parse(readFileSync(pU, 'utf8')).verses;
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
      ref: \`Coran \${v.verse_key}\`,
      ar: v.text_uthmani.replace(/\s+/g, ' ').slice(0, 300),
      fr: (frList[i] || '').replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/\s+/g, ' ').trim().slice(0, 250),
    });
    if (out.length >= limit) break;
  }
  return out;`;
if (!s.includes(old)) throw new Error('bloc introuvable');
fs.writeFileSync('scripts/qf/grounding.mjs', s.replace(old, next));
console.log('corrigé');
