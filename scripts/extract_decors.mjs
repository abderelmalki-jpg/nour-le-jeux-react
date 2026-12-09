// Découpe la planche de 8 décors (fournie par le concepteur) en fonds séparés, agrandis 3x et légers.
// Usage : node scripts/extract_decors.mjs <planche.png>
//
// Retouches : l'image générée contenait, à taille réelle, quelques silhouettes humaines dans les
// portes de la mosquée et de petits traits d'oiseaux lointains dans les ciels. Aucun être vivant
// ne devant apparaître (avis du savant), ces zones sont remplies avec la couleur voisine.
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const src = process.argv[2];
if (!src) { console.error('usage: node scripts/extract_decors.mjs <planche.png>'); process.exit(1); }

const NAMES = [
  'mosquee-nuit', 'arche-parchemin', 'salle-lecture', 'chemin-mosquee',
  'esplanade-podium', 'arche-tapis', 'etoile-pedestale', 'terrasse-croissant',
];
const COLS = 4, ROWS = 2, PAD = 5, SCALE = 3;
const outDir = path.resolve('src/assets/decors');

// Retouches en coordonnées de l'image agrandie. `sky` : ciel uni → médiane de l'entourage.
// Sinon : `from` = centre du rectangle (au-dessus) dont on recopie la couleur moyenne.
const PATCHES = {
  'mosquee-nuit': [
    { cx: 1048, cy: 200, r: 30, sky: true },
    { cx: 531, cy: 940, rx: 18, ry: 24, from: [531, 898, 14, 10] },
    { cx: 617, cy: 930, rx: 24, ry: 33, from: [617, 870, 18, 12] },
    { cx: 701, cy: 942, rx: 16, ry: 21, from: [701, 905, 12, 9] },
    { cx: 476, cy: 925, rx: 14, ry: 17, from: [476, 884, 12, 9] },
  ],
  'chemin-mosquee': [
    { cx: 309, cy: 207, r: 22, sky: true },
    { cx: 420, cy: 192, r: 16, sky: true },
    { cx: 782, cy: 178, r: 26, sky: true },
    { cx: 239, cy: 403, r: 24, sky: true },
  ],
  'terrasse-croissant': [
    { cx: 805, cy: 70, r: 20, sky: true },
    { cx: 908, cy: 183, r: 22, sky: true },
    { cx: 405, cy: 348, r: 16, sky: true },
    { cx: 719, cy: 600, r: 30, sky: true },
    { cx: 1092, cy: 497, r: 18, sky: true },
    { cx: 421, cy: 697, r: 24, sky: true },
  ],
};

const median = (arr) => {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

/** Remplit chaque tache avec la couleur voisine, puis fond le tout dans le décor (bords estompés). */
async function patch(file, spots) {
  if (!spots?.length) return;
  const base = sharp(file);
  const { data, info } = await base.clone().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, ch = info.channels;
  const px = (x, y) => { const i = (y * w + x) * ch; return [data[i], data[i + 1], data[i + 2]]; };
  const fills = [];
  for (const s of spots) {
    const rx = s.rx ?? s.r, ry = s.ry ?? s.r;
    let color;
    if (s.sky) {
      const ring = [];
      for (let y = Math.max(0, s.cy - ry - 30); y < Math.min(h, s.cy + ry + 30); y++) {
        for (let x = Math.max(0, s.cx - rx - 30); x < Math.min(w, s.cx + rx + 30); x++) {
          const dx = (x - s.cx) / (rx + 9), dy = (y - s.cy) / (ry + 9);
          const d2 = dx * dx + dy * dy;
          if (d2 < 1 || d2 > 3.6) continue;
          ring.push(px(x, y));
        }
      }
      if (!ring.length) continue;
      const ref = median(ring.map((c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]));
      const keep = ring.filter((c) => Math.abs(0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2] - ref) < 22);
      const use = keep.length ? keep : ring;
      color = [0, 1, 2].map((k) => Math.round(median(use.map((c) => c[k]))));
    } else {
      const [fx, fy, fw, fh] = s.from;
      const acc = [0, 0, 0]; let n = 0;
      for (let y = fy - fh; y <= fy + fh; y++) for (let x = fx - fw; x <= fx + fw; x++) {
        const c = px(x, y); acc[0] += c[0]; acc[1] += c[1]; acc[2] += c[2]; n++;
      }
      color = acc.map((v) => Math.round(v / n));
    }
    fills.push({ s, rx, ry, color: `rgb(${color.join(',')})` });
  }
  const shape = (f, grow) => f.rx
    ? `<ellipse cx="${f.s.cx}" cy="${f.s.cy}" rx="${f.rx + grow}" ry="${f.ry + grow}"/>`
    : `<circle cx="${f.s.cx}" cy="${f.s.cy}" r="${f.rx0 ?? (f.s.r + grow)}"/>`;
  const solid = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${fills.map((f) => shape(f, 0).replace('<', `<g fill="${f.color}">`).replace('/>', '/></g>')).join('')}</svg>`;
  const filled = await sharp(await sharp(file).composite([{ input: Buffer.from(solid) }]).png().toBuffer()).removeAlpha().png().toBuffer();
  const blurred = await sharp(filled).blur(Math.max(10, Math.round(Math.max(...fills.map((f) => f.rx ?? f.s.r)) / 2))).png().toBuffer();
  const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="black"/><g fill="white">${fills.map((f) => shape(f, 12)).join('')}</g></svg>`;
  const mask = await sharp(Buffer.from(maskSvg)).blur(9).greyscale().raw().toBuffer();
  const soft = await sharp(blurred).joinChannel(mask, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  fs.writeFileSync(file, await sharp(filled).composite([{ input: soft }]).png().toBuffer());
}

const meta = await sharp(src).metadata();
const cw = meta.width / COLS, ch = meta.height / ROWS;
for (let i = 0; i < NAMES.length; i++) {
  const col = i % COLS, row = Math.floor(i / COLS);
  const left = Math.round(col * cw) + PAD, top = Math.round(row * ch) + PAD;
  const width = Math.round(cw) - PAD * 2, height = Math.round(ch) - PAD * 2;
  const tmp = path.join(outDir, `${NAMES[i]}.tmp.png`);
  const out = path.join(outDir, `${NAMES[i]}.webp`);
  await sharp(src)
    .extract({ left, top, width, height })
    .resize(width * SCALE, height * SCALE, { kernel: 'lanczos3' })
    .png()
    .toFile(tmp);
  await patch(tmp, PATCHES[NAMES[i]]);
  await sharp(tmp).sharpen({ sigma: 0.6 }).webp({ quality: 74 }).toFile(out);
  fs.unlinkSync(tmp);
  console.log(NAMES[i], `${fs.statSync(out).size / 1024 | 0} Ko${PATCHES[NAMES[i]] ? ' (retouché)' : ''}`);
}
