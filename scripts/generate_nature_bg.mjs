// Génère des décors de nature SANS AUCUN ÊTRE VIVANT (avis : paysages purs permises)
// via Gemini image generation, pour les fonds du quiz NOUR.
// Usage : node scripts/generate_nature_bg.mjs
import { GoogleGenAI } from '@google/genai';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT = path.join(ROOT, 'scratch', 'nature_raw');
mkdirSync(OUT, { recursive: true });

// Lecture directe du .env (sans dépendance dotenv)
let apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  const env = readFileSync(path.join(ROOT, '.env'), 'utf8');
  const m = env.match(/GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/);
  if (m) apiKey = m[1].trim();
}
if (!apiKey) throw new Error('GEMINI_API_KEY introuvable');

const NO_CREATURES =
  'ABSOLUTELY FORBIDDEN: any human, person, face, silhouette, animal, bird, fish, insect, ' +
  'camel, horse, cat, dog, or any living creature of any kind. The scene must contain ONLY ' +
  'inanimate elements: landscape, architecture, sky, water, plants, light. Strictly empty of life.';

const STYLE =
  'Warm painterly digital illustration, premium mobile-game background art, rich detail, ' +
  'cinematic golden-hour lighting, color palette of deep petrol blue-teal, warm gold amber and soft beige. ' +
  'No text, no watermark, no logo, no UI elements.';

const JOBS = [
  {
    name: 'bg_training',
    prompt: `A tranquil oasis palm grove at golden hour seen from ground level: tall date palms, a calm reflecting pool, ' +
      'a stone path lined with glowing lanterns, distant Islamic architecture with arches and teal domes, soft warm clouds. ${STYLE} ${NO_CREATURES}`,
  },
  {
    name: 'bg_competition',
    prompt: `A grand mosque courtyard at dusk: ornate horseshoe arches, zellige tilework, a central octagonal fountain with still water, ' +
      'hanging golden lanterns, minaret silhouettes against a deep teal and amber sky. ${STYLE} ${NO_CREATURES}`,
  },
  {
    name: 'bg_home',
    prompt: `Vast desert dunes under a starry night sky with a large glowing golden crescent moon and soft stars, ' +
      'gentle sand ridges, a warm lantern glow on the far horizon, deep petrol-blue night sky. ${STYLE} ${NO_CREATURES}`,
  },
];

const MODELS = ['gemini-2.5-flash-image', 'gemini-2.0-flash-preview-image-generation'];

const ai = new GoogleGenAI({ apiKey });

async function generate(job) {
  for (const model of MODELS) {
    try {
      const result = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: job.prompt }] }],
        config: model.includes('2.5') ? {} : { responseModalities: ['IMAGE', 'TEXT'] },
      });
      const parts = result?.candidates?.[0]?.content?.parts || [];
      for (const part of parts) {
        const inline = part.inlineData || part.inline_data;
        if (inline?.data) {
          const ext = inline.mimeType === 'image/jpeg' ? 'jpg' : 'png';
          const file = path.join(OUT, `${job.name}.${ext}`);
          writeFileSync(file, Buffer.from(inline.data, 'base64'));
          console.log(`✓ ${job.name} ← ${model} (${Math.round(inline.data.length / 1365)} Ko)`);
          return true;
        }
      }
      console.warn(`⚠ ${model} : pas d'image dans la réponse pour ${job.name}`);
    } catch (e) {
      console.warn(`⚠ ${model} échoué pour ${job.name} : ${String(e.message || e).slice(0, 140)}`);
    }
  }
  return false;
}

let ok = 0;
for (const job of JOBS) {
  if (await generate(job)) ok++;
}
console.log(`\n${ok}/${JOBS.length} décors générés dans ${OUT}`);
if (ok < JOBS.length) process.exit(1);
