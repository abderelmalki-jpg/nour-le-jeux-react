const fs = require('fs');
// Remplacement insensible aux fins de ligne (CRLF sous Windows)
const rep = (f, a, b, all) => {
  let s = fs.readFileSync(f, 'utf8');
  const crlf = s.includes('\r\n');
  if (crlf) s = s.replace(/\r\n/g, '\n');
  if (!s.includes(a)) throw new Error(f + ' introuvable: ' + a.slice(0, 70));
  s = all ? s.split(a).join(b) : s.replace(a, b);
  if (crlf) s = s.replace(/\n/g, '\r\n');
  fs.writeFileSync(f, s);
};

// ── Présentation : « amusants » n'est pas le terme juste pour un quiz sur l'Adab ──
let f = 'src/i18n/game.ts';
rep(f, "    introSub: 'Découvre l’Adab à travers des quiz amusants et enrichissants, avec leurs sources',", "    introSub: 'Découvre l’Adab à travers des quiz enrichissants, appuyés sur le Coran et la Sunna',");
rep(f, "    introSub: 'تَعَرَّفْ عَلَى الْأَدَبِ مِنْ خِلَالِ أَسْئِلَةٍ مُمْتِعَةٍ وَمُفِيدَةٍ مَعَ ذِكْرِ مَصَادِرِهَا',", "    introSub: 'تَعَرَّفْ عَلَى الْأَدَبِ مِنْ خِلَالِ أَسْئِلَةٍ مُفِيدَةٍ مُسْنَدَةٍ إِلَى الْقُرْآنِ وَالسُّنَّةِ',");
rep(f, "    introSub: 'Discover the Adab through fun, enriching quizzes — with their sources',", "    introSub: 'Discover the Adab through enriching quizzes grounded in the Quran and the Sunnah',");

// ── Multijoueur : titre « Jouer en famille » comme sur l'accueil ──
f = 'src/features/multiplayer/MultiplayerModal.tsx';
let s = fs.readFileSync(f, 'utf8');
const crlf = s.includes('\r\n');
if (crlf) s = s.replace(/\r\n/g, '\n');
const must = (a) => { if (!s.includes(a)) throw new Error('MP introuvable: ' + a.slice(0, 60)); };
must("import { DecorBackdrop, Medal, type DecorName } from '../../components/game/ui';");
s = s.replace("import { DecorBackdrop, Medal, type DecorName } from '../../components/game/ui';", "import { DecorBackdrop, Medal, useT, type DecorName } from '../../components/game/ui';");
must('  const L = MP_TEXTS[lang];\n');
s = s.split('  const L = MP_TEXTS[lang];\n').join('  const L = MP_TEXTS[lang];\n  const t = useT();\n');
s = s.split('<Shell decor="terrasse-croissant" pos="50% 38%" title={L.title}').join('<Shell decor="terrasse-croissant" pos="50% 38%" title={t.playFamily}');
s = s.split('<Shell decor="terrasse-croissant" title={L.title}').join('<Shell decor="terrasse-croissant" title={t.playFamily}');
must("room.status === 'finished' ? L.results : L.title;");
s = s.replace("room.status === 'finished' ? L.results : L.title;", "room.status === 'finished' ? L.results : t.playFamily;");
if (crlf) s = s.replace(/\n/g, '\r\n');
fs.writeFileSync(f, s);

// ── Mon Parcours : 12 succès maximum (les déblocqués d'abord) ──
f = 'src/components/game/PathScreen.tsx';
rep(f, '  const unlocked = rows.filter((r) => r.unlocked).length;\n', '  const unlocked = rows.filter((r) => r.unlocked).length;\n  // Les succès déblocqués d’abord, puis les plus proches de l’être, jusqu’à 12\n  const shown = [...rows]\n    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || b.current / b.goal - a.current / a.goal)\n    .slice(0, 12);\n');
rep(f, '{rows.map((r, i) => (', '{shown.map((r, i) => (');
console.log('ok');
