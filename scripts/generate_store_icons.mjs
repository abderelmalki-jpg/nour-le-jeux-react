// Génère toutes les icônes et écrans de démarrage natifs depuis le médaillon du logo
// NOUR — Le Quiz sur l'Adab (design/icone/nour_quiz_adab_master.png).
// Usage : node scripts/generate_store_icons.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const MASTER = path.join(ROOT, 'design/icone/nour_quiz_adab_master.png');
const DARK = { r: 14, g: 11, b: 20, alpha: 1 }; // fond nuit (#0e0b14)
const IVORY = { r: 245, g: 237, b: 218, alpha: 1 }; // fond ivoire du médaillon

const ANDROID_DPI = [
  ['mdpi', 1],
  ['hdpi', 1.5],
  ['xhdpi', 2],
  ['xxhdpi', 3],
  ['xxxhdpi', 4],
];

async function resizeTo(file, size, background) {
  await sharp(MASTER).flatten({ background }).resize(size, size).png().toFile(file);
}

async function main() {
  mkdirSync(path.join(ROOT, 'android/app/src/main/res'), { recursive: true });

  // ── Icônes Android ────────────────────────────────────────────────
  for (const [dpi, k] of ANDROID_DPI) {
    const dir = path.join(ROOT, `android/app/src/main/res/mipmap-${dpi}`);
    mkdirSync(dir, { recursive: true });
    await resizeTo(path.join(dir, 'ic_launcher.png'), Math.round(48 * k), IVORY);
    await resizeTo(path.join(dir, 'ic_launcher_round.png'), Math.round(48 * k), IVORY);
    // Foreground : l'icône centrée dans un canevas plus large (safe zone adaptive icon)
    const fg = Math.round(108 * k);
    const inner = Math.round(48 * k);
    await sharp(MASTER)
      .flatten({ background: IVORY })
      .resize(inner, inner)
      .extend({
        top: Math.round((fg - inner) / 2),
        bottom: Math.round((fg - inner) / 2),
        left: Math.round((fg - inner) / 2),
        right: Math.round((fg - inner) / 2),
        background: IVORY,
      })
      .png()
      .toFile(path.join(dir, 'ic_launcher_foreground.png'));
    console.log(`✓ mipmap-${dpi}`);
  }

  // ── Splashes Android (logo centré sur fond nuit) ──────────────────
  const SPLASHES = {
    'drawable/splash.png': 480,
    'drawable-land-hdpi/splash.png': 800,
    'drawable-land-mdpi/splash.png': 480,
    'drawable-land-xhdpi/splash.png': 960,
    'drawable-land-xxhdpi/splash.png': 1440,
    'drawable-land-xxxhdpi/splash.png': 1920,
    'drawable-port-hdpi/splash.png': 800,
    'drawable-port-mdpi/splash.png': 480,
    'drawable-port-xhdpi/splash.png': 960,
    'drawable-port-xxhdpi/splash.png': 1440,
    'drawable-port-xxxhdpi/splash.png': 1920,
  };
  for (const [rel, size] of Object.entries(SPLASHES)) {
    const file = path.join(ROOT, 'android/app/src/main/res', rel);
    mkdirSync(path.dirname(file), { recursive: true });
    await sharp(MASTER).flatten({ background: DARK }).resize(size, size).png().toFile(file);
    console.log(`✓ ${rel} (${size}px)`);
  }

  // ── Icône & splash iOS ────────────────────────────────────────────
  const iconDir = path.join(ROOT, 'ios/App/App/Assets.xcassets/AppIcon.appiconset');
  const splashDir = path.join(ROOT, 'ios/App/App/Assets.xcassets/Splash.imageset');
  mkdirSync(iconDir, { recursive: true });
  mkdirSync(splashDir, { recursive: true });
  await resizeTo(path.join(iconDir, 'AppIcon-512@2x.png'), 1024, IVORY);
  for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) {
    await sharp(MASTER).flatten({ background: DARK }).resize(2732, 2732).png().toFile(path.join(splashDir, name));
  }
  console.log('✓ iOS AppIcon + Splash');

  // ── Masters design ────────────────────────────────────────────────
  await resizeTo(path.join(ROOT, 'design/icone/nour_icone_1024.png'), 1024, IVORY);
  await resizeTo(path.join(ROOT, 'design/icone/nour_icone_playstore_512.png'), 512, IVORY);
  console.log('✓ masters design/icone');

  console.log('\nToutes les icônes ont été régénérées depuis nour_quiz_adab_master.png');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
