// Teste chaque modèle texte avec une requête minimale et affiche l'état exact.
import { GoogleGenAI } from '@google/genai';
import { readFileSync } from 'node:fs';
const apiKey = readFileSync('.env', 'utf8').match(/GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/)[1].trim();
const ai = new GoogleGenAI({ apiKey });
for (const model of ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest', 'gemini-flash-lite-latest']) {
  try {
    const r = await ai.models.generateContent({ model, contents: [{ role: 'user', parts: [{ text: 'Réponds uniquement : OK' }] }] });
    const txt = r?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('').trim();
    console.log('✓', model, '→', (txt || '(vide)').slice(0, 30));
  } catch (e) {
    const msg = String(e?.message || e).replace(/\s+/g, ' ').slice(0, 110);
    console.log('✗', model, '→', msg);
  }
}
