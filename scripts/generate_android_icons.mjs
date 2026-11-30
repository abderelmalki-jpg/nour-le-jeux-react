// Génère les icônes Android, le favicon du site et l'icône de la fiche Google Play
// à partir de design/icone/nour_icone_1024.png. Usage : node scripts/generate_android_icons.mjs
// (L'icône iOS est produite par scripts/generate_ios_assets.mjs, depuis le même fichier.)
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'design', 'icone', 'nour_icone_1024.png');
const RES_DIR = path.join(root, 'android', 'app', 'src', 'main', 'res');

// Cadrage Android : le lanceur découpe l'icône (cercle, goutte, carré arrondi) et ne montre
// que le centre (72/108) du calque. On recule donc l'image autour du visage et de la lanterne.
const CX = 580;
const CY = 520;
const FRAME = 1440; // côté du calque 108 dp, en pixels de l'image source
const PAD = 300; // bords prolongés (jamais visibles une fois découpés)
const VISIBLE = Math.round((FRAME * 72) / 108);

const DENSITIES = [
  { name: 'mipmap-mdpi', size: 48, fgSize: 108 },
  { name: 'mipmap-hdpi', size: 72, fgSize: 162 },
  { name: 'mipmap-xhdpi', size: 96, fgSize: 216 },
  { name: 'mipmap-xxhdpi', size: 144, fgSize: 324 },
  { name: 'mipmap-xxxhdpi', size: 192, fgSize: 432 }
];

const extended = await sharp(SRC)
  .extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, extendWith: 'copy' })
  .toBuffer();
const frame = await sharp(extended)
  .extract({ left: CX - FRAME / 2 + PAD, top: CY - FRAME / 2 + PAD, width: FRAME, height: FRAME })
  .toBuffer();
const inset = Math.round((FRAME - VISIBLE) / 2);
const visible = await sharp(frame)
  .extract({ left: inset, top: inset, width: VISIBLE, height: VISIBLE })
  .toBuffer();

// Icône d'ancienne génération (Android 7) : image découpée avec une petite marge transparente.
async function legacy(size, radiusRatio, file) {
  const inner = Math.round((size * 44) / 48);
  const r = inner * radiusRatio;
  const mask = Buffer.from(
    `<svg width="${inner}" height="${inner}"><rect width="${inner}" height="${inner}" rx="${r}" ry="${r}" fill="#fff"/></svg>`
  );
  const cut = await sharp(visible)
    .resize(inner, inner)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  const margin = Math.round((size - inner) / 2);
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: cut, left: margin, top: margin }])
    .png()
    .toFile(file);
}

for (const d of DENSITIES) {
  const dir = path.join(RES_DIR, d.name);
  fs.mkdirSync(dir, { recursive: true });
  await sharp(frame).resize(d.fgSize, d.fgSize).png().toFile(path.join(dir, 'ic_launcher_foreground.png'));
  await legacy(d.size, 0.12, path.join(dir, 'ic_launcher.png'));
  await legacy(d.size, 0.5, path.join(dir, 'ic_launcher_round.png'));
  console.log(`✓ ${d.name}`);
}

// Favicon et icône d'écran d'accueil du site.
await sharp(SRC).resize(192, 192).png().toFile(path.join(root, 'public', 'favicon.png'));

// Icône de la fiche Google Play (à envoyer à la main dans la Play Console).
await sharp(SRC).resize(512, 512).png().toFile(path.join(root, 'design', 'icone', 'nour_icone_playstore_512.png'));

console.log('Icônes Android, favicon et icône Play générés.');
