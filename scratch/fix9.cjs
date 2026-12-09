const fs = require('fs');
const rep = (f, a, b, all) => { let s = fs.readFileSync(f, 'utf8'); if (!s.includes(a)) throw new Error(f + ' introuvable: ' + a.slice(0, 70)); fs.writeFileSync(f, all ? s.split(a).join(b) : s.replace(a, b)); };

// ── À propos : même parchemin et mêmes boutons que le reste du jeu ──
let f = 'src/components/SupportModal.tsx';
rep(f, 'className="fixed inset-0 z-[200] flex items-center justify-center p-2.5 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 select-none"', 'className="n-modal-backdrop n-root select-none"');
rep(f, '<div className="bg-[#fbf7ee] border-3 border-[#3a2312] rounded-3xl w-full max-w-xl shadow-[0_14px_40px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden max-h-[88vh] relative">', '<div className="n-card !max-w-xl flex max-h-[90dvh] flex-col overflow-hidden !p-0">');
rep(f, '<div className="flex items-center justify-between px-4 py-3 bg-[#f3ebd9] border-b-2 border-[#3a2312] shrink-0">', '<div className="flex items-center justify-between border-b-2 border-[#e3cd9f] px-4 py-3 shrink-0">');
rep(f, '<div className="p-2 rounded-xl bg-gradient-to-br from-[#d97c27] to-[#b45309] text-white border border-[#3a2312] shadow-xs">', '<div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8]">');
rep(f, '<h2 className="text-sm sm:text-base font-black text-[#3a2312] font-cinzel leading-tight">', '<h2 className="text-base sm:text-lg font-extrabold text-[#0a3d56] leading-tight">');
rep(f, 'className="p-1.5 rounded-xl bg-[#ebdfc8] hover:bg-[#d9c7ab] text-[#3a2312] transition-colors cursor-pointer border border-[#3a2312]"', 'className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#d9c397] bg-white text-[#6b5230] transition-colors cursor-pointer hover:bg-[#fff3cf]"');
rep(f, '<div className="grid grid-cols-3 gap-1.5 p-2 bg-[#ebdfc8] border-b-2 border-[#3a2312]/30 shrink-0">', '<div className="grid grid-cols-3 gap-1.5 border-b-2 border-[#e3cd9f] p-2 shrink-0">');
rep(f, 'rounded-xl font-cinzel font-black text-[11px] sm:text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${', 'rounded-full font-extrabold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${');
rep(f, "? 'bg-[#3a2312] text-amber-200 shadow-sm'", "? 'bg-[#0a3d56] text-[#ffe9a8]'");
rep(f, ": 'bg-[#fbf7ee]/80 hover:bg-[#fbf7ee] text-[#5c3a21] border border-[#3a2312]/20'", ": 'bg-white hover:bg-[#fff8e3] text-[#6b5230] border border-[#e3cd9f]'");
rep(f, 'rounded-2xl bg-[#f3ebd9] border-2 border-[#d4a24c] p-4 flex flex-col gap-3 shadow-xs animate-in fade-in duration-150', 'rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] p-4 flex flex-col gap-3', true);
rep(f, '<div className="p-3 rounded-xl bg-[#fbf7ee] border-s-4 border-[#d97c27] text-[#3a2312] italic text-xs sm:text-sm">', '<div className="p-3 rounded-xl bg-white border-s-4 border-[#f6b52e] text-[#3b2a14] italic text-xs sm:text-sm">');
rep(f, 'rounded-2xl bg-[#f3ebd9] border-2 border-[#3a2312]/30 overflow-hidden', 'rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] overflow-hidden', true);
rep(f, 'hover:bg-[#ebdfc8]/70 transition-colors', 'hover:bg-[#fff1c9] transition-colors');
rep(f, ": 'font-cinzel'}`", ": ''}`");
rep(f, 'rounded-2xl bg-[#f3ebd9] border-2 border-[#d4a24c] p-4 sm:p-5 text-center', 'rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] p-4 sm:p-5 text-center');
rep(f, '<div className="w-12 h-12 rounded-2xl bg-[#3a2312] text-amber-300 flex items-center justify-center shadow-sm">', '<div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8] flex items-center justify-center">');
rep(f, '<h3 className="font-cinzel font-black text-base text-[#3a2312]">', '<h3 className="text-lg font-extrabold text-[#0a3d56]">');
rep(f, 'className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#d97c27] to-[#b45309] hover:brightness-110 text-white font-cinzel font-black text-xs sm:text-sm border-2 border-[#3a2312] shadow-[0_3px_0_#3a2312] flex items-center justify-center gap-2 transition-all"', 'className="n-btn n-btn-gold w-full !text-sm"');
rep(f, 'className="w-full py-3 px-4 rounded-2xl bg-[#2d6a4f] hover:bg-[#23543e] text-white font-cinzel font-bold text-xs sm:text-sm border-2 border-[#1b4332] shadow-[0_3px_0_#1b4332] flex items-center justify-center gap-2 transition-all"', 'className="n-btn n-btn-green w-full !text-sm"');

// ── Multijoueur : titre « Jouer en famille » comme sur l'accueil ──
f = 'src/features/multiplayer/MultiplayerModal.tsx';
rep(f, "import { DecorBackdrop, Medal, type DecorName } from '../../components/game/ui';", "import { DecorBackdrop, Medal, useT, type DecorName } from '../../components/game/ui';");
rep(f, '  const lang = toQuizLang(language);\n  const L = MP_TEXTS[lang];\n\n  const [pseudo, setPseudo]', '  const lang = toQuizLang(language);\n  const L = MP_TEXTS[lang];\n  const t = useT();\n\n  const [pseudo, setPseudo]');
rep(f, '<Shell decor="terrasse-croissant" pos="50% 38%" title={L.title} onClose={onClose}>', '<Shell decor="terrasse-croissant" pos="50% 38%" title={t.playFamily} onClose={onClose}>');
rep(f, '  const session = useRoomSession(code);\n  useGameEngine(code, session);', '  const t = useT();\n  const session = useRoomSession(code);\n  useGameEngine(code, session);');
rep(f, "<Shell decor=\"terrasse-croissant\" title={L.title} onClose={() => onLeft()}>\n        <p className={`${ERROR_BOX} font-extrabold`}>", "<Shell decor=\"terrasse-croissant\" title={t.playFamily} onClose={() => onLeft()}>\n        <p className={`${ERROR_BOX} font-extrabold`}>");
rep(f, "<Shell decor=\"terrasse-croissant\" title={L.title} onClose={() => onLeft()}>\n        <p className=\"n-card p-4 text-center text-base font-extrabold\">{L.loading}</p>", "<Shell decor=\"terrasse-croissant\" title={t.playFamily} onClose={() => onLeft()}>\n        <p className=\"n-card p-4 text-center text-base font-extrabold\">{L.loading}</p>");
rep(f, "room.status === 'finished' ? L.results : L.title;", "room.status === 'finished' ? L.results : t.playFamily;");

// ── Mon Parcours : 12 succès maximum (les déblocqués d'abord) ──
f = 'src/components/game/PathScreen.tsx';
rep(f, '  const unlocked = rows.filter((r) => r.unlocked).length;\n', '  const unlocked = rows.filter((r) => r.unlocked).length;\n  // Les succès déblocqués d’abord, puis les plus proches de l’être, jusqu’à 12\n  const shown = [...rows]\n    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || b.current / b.goal - a.current / a.goal)\n    .slice(0, 12);\n');
rep(f, '{rows.map((r, i) => (', '{shown.map((r, i) => (');
console.log('ok');
