import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { REWARD_EVENT } from '../../utils/gamification';
import { checkAchievementsNow, type RewardEvent } from '../../utils/rewards';
import { levelProgress } from '../../utils/ranking';
import { Confetti, StarBurst } from './celebrate';

type Mode = 'quiz' | 'defi' | 'famille';
const TEXTS = {
  fr: {
    level: 'Niveau supérieur !', levelN: (n: number) => `Niveau ${n}`, achievement: 'Succès débloqué !', next: 'Continuer',
    rankTitle: 'Ton classement', record: 'Nouveau record !', ordinal: (n: number) => (n === 1 ? '1er' : `${n}e`),
    runOf: (n: number, m: Mode) => `sur ${n} ${m === 'defi' ? (n > 1 ? 'défis' : 'défi') : m === 'famille' ? (n > 1 ? 'parties en famille' : 'partie en famille') : 'quiz'}`,
    roomOf: (n: number) => `sur ${n} joueurs dans la partie`,
    leadSolo: 'Meilleur score… pour l’instant !', beatSolo: (n: number) => `Tu as fait mieux que ${n} de tes parties précédentes`,
    toBeat: (n: number) => `Record à battre : ${n.toLocaleString('fr')}`, firstGame: 'Premier sur un défi à un ami ou un membre de ta famille dans une partie en local, et vois le score de ta famille pour te situer',
    leadRoom: 'Tu es en tête… jusqu’à la revanche !', beatRoom: (n: number) => `Tu devances ${n} joueur${n > 1 ? 's' : ''}`, lastRoom: 'La revanche t’attend !',
    toNext: (n: number, title: string) => `Plus que ${n} étoiles pour devenir ${title}`, maxLevel: 'Niveau maximum atteint !',
    levelLine: (n: number, title: string) => `Niveau ${n} · ${title}`,
  },
  en: {
    level: 'Level up!', levelN: (n: number) => `Level ${n}`, achievement: 'Achievement unlocked!', next: 'Continue',
    rankTitle: 'Your ranking', record: 'New record!',
    ordinal: (n: number) => `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`,
    runOf: (n: number, m: Mode) => `out of ${n} ${m === 'defi' ? (n > 1 ? 'challenges' : 'challenge') : m === 'famille' ? (n > 1 ? 'family games' : 'family game') : n > 1 ? 'quizzes' : 'quiz'}`,
    roomOf: (n: number) => `out of ${n} players in the game`,
    leadSolo: 'Best score… for now!', beatSolo: (n: number) => `You beat ${n} of your previous games`,
    toBeat: (n: number) => `Record to beat: ${n.toLocaleString('en')}`, firstGame: 'First game: you set the record to beat',
    leadRoom: 'You’re in the lead… until the rematch!', beatRoom: (n: number) => `You’re ahead of ${n} player${n > 1 ? 's' : ''}`, lastRoom: 'The rematch awaits!',
    toNext: (n: number, title: string) => `Only ${n} stars to become ${title}`, maxLevel: 'Top level reached!',
    levelLine: (n: number, title: string) => `Level ${n} · ${title}`,
  },
  ar: {
    level: 'مُسْتَوًى جَدِيدٌ!', levelN: (n: number) => `الْمُسْتَوَى ${n}`, achievement: 'إِنْجَازٌ جَدِيدٌ!', next: 'مُتَابَعَةٌ',
    rankTitle: 'تَرْتِيبُكَ', record: 'رَقْمٌ قِيَاسِيٌّ جَدِيدٌ!', ordinal: (n: number) => `${n}`,
    runOf: (n: number, m: Mode) => `مِنْ ${n} ${m === 'defi' ? 'تَحَدِّيَاتٍ' : m === 'famille' ? 'أَلْعَابٍ عَائِلِيَّةٍ' : 'اخْتِبَارَاتٍ'}`,
    roomOf: (n: number) => `مِنْ ${n} لَاعِبِينَ فِي اللُّعْبَةِ`,
    leadSolo: 'أَفْضَلُ نَتِيجَةٍ… حَتَّى الْآنَ!', beatSolo: (n: number) => `تَفَوَّقْتَ عَلَى ${n} مِنْ أَلْعَابِكَ السَّابِقَةِ`,
    toBeat: (n: number) => `الرَّقْمُ الْمَطْلُوبُ تَجَاوُزُهُ: ${n}`, firstGame: 'أَوَّلُ لُعْبَةٍ: أَنْتَ مَنْ يَضَعُ الرَّقْمَ الْقِيَاسِيَّ',
    leadRoom: 'أَنْتَ فِي الصَّدَارَةِ… حَتَّى الْجَوْلَةِ الْقَادِمَةِ!', beatRoom: (n: number) => `تَتَقَدَّمُ عَلَى ${n} لَاعِبِينَ`, lastRoom: 'الْجَوْلَةُ الْقَادِمَةُ فِي انْتِظَارِكَ!',
    toNext: (n: number, title: string) => `بَقِيَتْ ${n} نَجْمَةً لِتُصْبِحَ ${title}`, maxLevel: 'وَصَلْتَ إِلَى أَعْلَى مُسْتَوًى!',
    levelLine: (n: number, title: string) => `الْمُسْتَوَى ${n} · ${title}`,
  },
};

/** Laisse d'abord se jouer l'animation de fin de partie (coffre), puis célèbre. */
const SHOW_DELAY_MS = 2600;

/**
 * Écran de célébration global : passage de niveau et succès débloqués, l'un après l'autre.
 * Monté une seule fois à la racine de l'application.
 */
export const RewardOverlay: React.FC = () => {
  const { language, isRtl } = useLanguage();
  const t = TEXTS[language] ?? TEXTS.fr;
  const [queue, setQueue] = useState<RewardEvent[]>([]);
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // Première exécution : enregistre en silence les succès déjà mérités
    checkAchievementsNow();
    const onReward = (e: Event) => {
      const detail = (e as CustomEvent<RewardEvent>).detail;
      if (!detail) return;
      // Classement réaffiché depuis l'écran de fin : affichage immédiat
      const delay = detail.kind === 'rank' && detail.replay ? 0 : SHOW_DELAY_MS;
      const id = window.setTimeout(() => setQueue((q) => [...q, detail]), delay);
      timers.current.push(id);
    };
    window.addEventListener(REWARD_EVENT, onReward);
    return () => {
      window.removeEventListener(REWARD_EVENT, onReward);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    setShown((n) => n + 1);
    soundManager.playQuizComplete();
    haptics.reward();
  }, [current]);

  if (!current) return null;
  const close = () => {
    soundManager.playSelect();
    setQueue((q) => q.slice(1));
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root fixed inset-0 z-[80] grid place-items-center bg-[rgba(10,61,86,0.55)] px-6" onClick={close} role="dialog" aria-modal="true">
      <Confetti burst={shown} count={90} />
      <StarBurst burst={shown} count={14} />
      <div className="n-pop relative flex w-full max-w-xs flex-col items-center overflow-hidden rounded-[28px] border-4 border-[#f6c85a] bg-gradient-to-b from-[#fffaf0] to-[#f6e4bf] px-6 pb-6 pt-8 text-center shadow-[0_10px_0_#b86f0c,0_24px_50px_rgba(2,22,36,0.5)]" onClick={(e) => e.stopPropagation()}>
        <span className="n-rw-rays" style={{ top: '34%' }} />
        {current.kind === 'rank' ? (
          <RankBody ev={current} t={t} language={language} />
        ) : current.kind === 'level' ? (
          <>
            <span className="relative z-[1] text-sm font-extrabold uppercase tracking-wide text-[#b8620a]">{t.level}</span>
            <span className="n-rw-drop relative z-[1] mt-3 grid h-28 w-28 place-items-center rounded-full border-4 border-white bg-gradient-to-b from-[#ffe17a] to-[#e39a12] text-6xl font-extrabold leading-none text-white shadow-[0_6px_0_#b86f0c,0_0_30px_rgba(255,210,63,0.8)]" style={{ animationDelay: '150ms' }}>
              <span className="leading-none" style={{ WebkitTextStroke: '2px #7a4416', paintOrder: 'stroke fill' } as React.CSSProperties}>{current.level}</span>
            </span>
            <span className="relative z-[1] mt-4 text-2xl font-extrabold text-[#0a3d56]">{t.levelN(current.level)}</span>
            <span className="relative z-[1] mt-1 text-xl font-extrabold text-[#b8620a]">{current.title[language] ?? current.title.fr}</span>
          </>
        ) : (
          <>
            <span className="relative z-[1] text-sm font-extrabold uppercase tracking-wide text-[#b8620a]">{t.achievement}</span>
            <span className="n-rw-drop relative z-[1] mt-3 grid h-28 w-28 place-items-center rounded-full border-4 border-white bg-gradient-to-b from-[#3fc0f0] to-[#0e8cc4] text-6xl shadow-[0_6px_0_#066a99,0_0_30px_rgba(46,197,255,0.7)]" style={{ animationDelay: '150ms' }}>
              {current.def.icon}
            </span>
            <span className="relative z-[1] mt-4 text-2xl font-extrabold text-[#0a3d56]">{current.def.title[language] ?? current.def.title.fr}</span>
            <span className="relative z-[1] mt-1 text-sm font-bold text-[#6b5230]">{current.def.desc[language] ?? current.def.desc.fr}</span>
          </>
        )}
        <button type="button" onClick={close} className="n-btn n-btn-gold relative z-[1] mt-5 w-full text-lg">
          {t.next}
        </button>
      </div>
    </div>
  );
};

export default RewardOverlay;

type Texts = (typeof TEXTS)['fr'];
type Lang = keyof typeof TEXTS;

/** Contenu du pop-up de classement : rang, record, et progression vers le niveau suivant. */
const RankBody: React.FC<{ ev: Extract<RewardEvent, { kind: 'rank' }>; t: Texts; language: Lang }> = ({ ev, t, language }) => {
  const prog = levelProgress();
  const inRoom = ev.room && ev.room.players > 1;
  const position = inRoom ? ev.room!.position : ev.run.rank;
  const gold = position === 1;
  return (
    <>
      <span className="relative z-[1] text-sm font-extrabold uppercase tracking-wide text-[#b8620a]">{ev.run.isRecord ? t.record : t.rankTitle}</span>
      <span
        className={`n-rw-drop relative z-[1] mt-3 grid h-28 w-28 place-items-center rounded-full border-4 border-white text-white ${gold ? 'bg-gradient-to-b from-[#ffe17a] to-[#e39a12] shadow-[0_6px_0_#b86f0c,0_0_30px_rgba(255,210,63,0.8)]' : 'bg-gradient-to-b from-[#a678f0] to-[#7746cf] shadow-[0_6px_0_#6236a8,0_0_26px_rgba(160,107,255,0.6)]'}`}
        style={{ animationDelay: '150ms' }}
      >
        <span className="text-5xl font-extrabold leading-none" style={{ WebkitTextStroke: `2px ${gold ? '#7a4416' : '#3d1f78'}`, paintOrder: 'stroke fill' } as React.CSSProperties}>
          {t.ordinal(position)}
        </span>
      </span>
      <span className="relative z-[1] mt-3 text-lg font-extrabold text-[#0a3d56]">{inRoom ? t.roomOf(ev.room!.players) : t.runOf(ev.run.total, ev.run.mode)}</span>
      <span className="relative z-[1] mt-1 text-sm font-extrabold text-[#b8620a]">{standing(ev, t)}</span>
      {!inRoom && ev.run.rank > 1 && <span className="relative z-[1] mt-0.5 text-xs font-bold text-[#6b5230]">{t.toBeat(ev.run.best)}</span>}
      <div className="relative z-[1] mt-4 w-full rounded-2xl border-2 border-[#e6d3ac] bg-[#fffaf0] p-3 text-start">
        <span className="block text-sm font-extrabold text-[#0a3d56]">{t.levelLine(prog.level, prog.title[language] ?? prog.title.fr)}</span>
        <span className="mt-2 block h-3 w-full overflow-hidden rounded-full bg-[#ecdcbc]">
          <span className="n-rw-bar block h-full rounded-full bg-gradient-to-r from-[#ffd23f] to-[#f5a623]" style={{ width: `${prog.pct}%` }} />
        </span>
        <span className="mt-2 block text-xs font-bold text-[#6b5230]">
          {prog.nextTitle ? t.toNext(prog.starsToNext, prog.nextTitle[language] ?? prog.nextTitle.fr) : t.maxLevel}
        </span>
      </div>
    </>
  );
};

/** Phrase qui situe le joueur : par rapport à ses parties (solo) ou aux joueurs de la salle (famille). */
function standing(ev: Extract<RewardEvent, { kind: 'rank' }>, t: Texts): string {
  if (ev.room && ev.room.players > 1) {
    const ahead = ev.room.players - ev.room.position;
    if (ev.room.position === 1) return t.leadRoom;
    return ahead > 0 ? t.beatRoom(ahead) : t.lastRoom;
  }
  if (ev.run.total <= 1) return t.firstGame;
  if (ev.run.rank === 1) return t.leadSolo;
  return ev.run.worse > 0 ? t.beatSolo(ev.run.worse) : t.toBeat(ev.run.best);
}
