import React, { useMemo, useState } from 'react';
import { House, BookOpen, Timer, Trophy, Info, Volume2, VolumeX, Globe, ChevronLeft, Gift, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soundManager } from '../utils/audio';
import { loadQuizStreak, loadPlayerStats, loadCompletedQuizIds, QuizStreak, PlayerQuizStats } from '../utils/quizLeaderboard';
import { canClaimDailyBonus, evaluateAchievements, buildSnapshot, AchievementRow } from '../utils/gamification';
import { DailyBonusModal } from './DailyBonusModal';
import { AchievementsModal } from './AchievementsModal';
import { PixelFlag } from './PixelFlag';
import bgHome from '../assets/bg-home.svg';
import logoNour from '../assets/images/logo_nour_quiz_adab.png';

const APP_VERSION = 'v1.2.0';
const SOUND_KEY = 'nour_sound_v1';

export type QuizHomeTab = 'training' | 'competition' | 'leaderboard';

interface QuizHomeScreenProps {
  onOpenMultiplayer: () => void;
  onOpenQuiz: (tab: QuizHomeTab) => void;
  onOpenAbout: () => void;
  onOpenLanding?: () => void;
}

function readSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

/** Motif d'étoile à 8 branches (SVG en ligne, aucune image). */
const STAR_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23f4d06f' stroke-width='1.2'%3E%3Cpath d='M48 8 L58 38 L88 48 L58 58 L48 88 L38 58 L8 48 L38 38 Z'/%3E%3Ccircle cx='48' cy='48' r='12'/%3E%3C/g%3E%3C/svg%3E\")";

/** Croissant calligraphique en filigrane (objet céleste, sans être vivant). */
const CrescentWatermark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <path
      d="M66 6 a44 44 0 1 0 0 88 a36 36 0 1 1 0 -88 Z"
      fill="none"
      stroke="#f4d06f"
      strokeWidth="1.6"
    />
  </svg>
);

/** Lanterne dorée en filigrane (objet inanimé). */
const LanternWatermark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
    <g fill="none" stroke="#f4d06f" strokeWidth="1.4" strokeLinecap="round">
      <path d="M24 2 v5" />
      <circle cx="24" cy="9" r="2.2" />
      <path d="M14 20 C14 14 34 14 34 20 L34 42 C34 48 14 48 14 42 Z" />
      <path d="M11 20 h26 M11 44 h26" />
      <path d="M24 50 v5" />
      <path d="M18 59 h12" />
    </g>
    <circle cx="24" cy="32" r="5" fill="#f4d06f" opacity="0.5" />
  </svg>
);

/**
 * Écran d'accueil de NOUR : « Le Quiz sur l'Adab, multijoueur familial ».
 * Fond bleu pétrole cohérent avec le médaillon, motif géométrique, pleine largeur sur web.
 */
export const QuizHomeScreen: React.FC<QuizHomeScreenProps> = ({
  onOpenMultiplayer,
  onOpenQuiz,
  onOpenAbout,
  onOpenLanding
}) => {
  const { language, setLanguage, isRtl } = useLanguage();
  const [soundOn, setSoundOn] = useState<boolean>(() => {
    const enabled = readSoundEnabled();
    soundManager.setMuted(!enabled);
    return enabled;
  });
  const [showBonus, setShowBonus] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [bonusDot] = useState(() => canClaimDailyBonus());
  const achievementRows: AchievementRow[] = useMemo(() => {
    const stats = loadPlayerStats();
    return evaluateAchievements(buildSnapshot(stats, loadCompletedQuizIds(), loadQuizStreak()));
  }, [showAchievements]);
  const streak: QuizStreak = useMemo(() => loadQuizStreak(), []);
  const stats: PlayerQuizStats = useMemo(() => loadPlayerStats(), []);

  const ui = useMemo(() => {
    if (language === 'ar') {
      return {
        title: 'نُور',
        subtitle: 'لُعْبَةُ الْأَدَبِ — مُتَعَدِّدَةُ الْلَاعِبِينَ',
        tagline: 'أَسْئِلَةُ الْأَدَبِ وَالْحِكْمَةِ لِلْعَائِلَةِ كُلِّهَا',
        playMulti: 'اللَّعِبُ فِي الْعَائِلَةِ',
        playMultiDesc: '2–10 لَاعِبِينَ • رَمْزُ الْغُرْفَةِ',
        training: 'التَّدْرِيبُ',
        trainingDesc: 'حَسَبَ الْمَوْضُوعِ وَالْمُسْتَوَى',
        competition: 'التَّحَدِّي',
        competitionDesc: 'دَقِيقَتَانِ • أَسْرَعُ إِجَابَةٍ',
        leaderboard: 'السِّجِلُّ',
        leaderboardDesc: 'عَلَى هَذَا الْجِهَازِ',
        about: 'عَنِ اللُّعْبَةِ',
      bonus: 'الْمُكَافَأَةُ الْيَوْمِيَّةُ',
      bonusDesc: 'جَوَاكِرُ كُلَّ يَوْمٍ',
      success: 'النَّجَاحَاتُ',
      successDesc: 'اِفْتَحْهَا بِسُرْعَتِكَ',
        site: 'الْمَوْقِعُ',
        languageLabel: 'اللُّغَةُ',
        soundLabel: 'الصَّوْتُ',
        factsLine: '150+ سُؤَالًا • عَرَبِيّ • فَرَنْسَاوِيّ • إِنْجِلِيزِيّ'
      };
    }
    if (language === 'en') {
      return {
        title: 'NOUR',
        subtitle: 'The Adab Quiz — Family Multiplayer',
        tagline: 'Adab & wisdom questions for the whole family',
        playMulti: 'Play together',
        playMultiDesc: '2–10 players • Room code',
        training: 'Training',
        trainingDesc: 'By theme & level',
        competition: 'Challenge',
        competitionDesc: '2:00 minutes • Fast answers',
        leaderboard: 'Records',
        leaderboardDesc: 'On this device only',
        about: 'About',
      bonus: 'Daily bonus',
      bonusDesc: 'Daily joker reward',
      success: 'Achievements',
      successDesc: 'Unlock at your own pace',
        site: 'Website',
        languageLabel: 'Language',
        soundLabel: 'Sound',
        factsLine: '150+ questions • Arabic • French • English'
      };
    }
    return {
      title: 'NOUR',
      subtitle: 'Le Quiz sur l’Adab — Multijoueur',
      tagline: 'Les questions d’adab et de sagesse, en famille',
      playMulti: 'Jouer en famille',
      playMultiDesc: '2 à 10 joueurs • code de partie',
      training: 'Entraînement',
      trainingDesc: 'Par thème & niveau',
      competition: 'Défi chrono',
      competitionDesc: '2:00 minutes • réponses rapides',
      leaderboard: 'Classement',
      leaderboardDesc: 'Sur cet appareil',
      about: 'À propos',
      bonus: 'Bonus du jour',
      bonusDesc: 'Récompense de jokers',
      success: 'Succès',
      successDesc: 'À débloquer à ton rythme',
      site: 'Site web',
      languageLabel: 'Langue',
      soundLabel: 'Son',
      factsLine: '150+ questions • arabe • français • anglais'
    };
  }, [language]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundManager.setMuted(!next);
    try {
      localStorage.setItem(SOUND_KEY, next ? '1' : '0');
    } catch {
      /* stockage indisponible */
    }
    if (next) soundManager.playSelect();
  };

  const languages: Array<'fr' | 'en' | 'ar'> = ['fr', 'en', 'ar'];

  const settingsCard = (
    <div className="w-full max-w-md rounded-2xl border border-[#f4d06f]/35 bg-[#0a1e26]/85 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-sm p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f4d06f]/90">
          <Globe className="h-3.5 w-3.5" />
          {ui.languageLabel}
        </span>
        <div className="flex items-center gap-1.5">
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                soundManager.playSelect();
                setLanguage(code);
              }}
              aria-pressed={language === code}
              className={`rounded-lg border px-2.5 py-1.5 transition-all cursor-pointer ${
                language === code
                  ? 'border-[#f4d06f] bg-[#f4d06f]/20 text-[#ffd978]'
                  : 'border-[#f4d06f]/25 text-[#d8c29d] hover:bg-[#f4d06f]/10'
              }`}
            >
              <PixelFlag lang={code} className="h-3 w-4" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#f4d06f]/90">{ui.soundLabel}</span>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
            soundOn
              ? 'border-emerald-400/50 bg-[#0d2a20] text-emerald-300'
              : 'border-[#f4d06f]/30 bg-[#0a1e26] text-[#d8c29d]'
          }`}
        >
          {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          {soundOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#f4d06f]/90">{ui.about}</span>
        <button
          type="button"
          onClick={() => {
            soundManager.playSelect();
            onOpenAbout();
          }}
          className="flex items-center gap-1.5 rounded-lg border border-[#f4d06f]/30 bg-[#0a1e26] px-2.5 py-1.5 text-xs font-bold text-[#fce8a6] transition-all hover:bg-[#f4d06f]/15 cursor-pointer"
        >
          <Info className="h-3.5 w-3.5" />
          {ui.about}
        </button>
      </div>
    </div>
  );

  const versionLine = (
    <p className="text-center text-[10px] text-[#9db4ad]/80 lg:text-start">
      {APP_VERSION} · playnour.online
    </p>
  );

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[180] overflow-y-auto text-[#f5efe6] select-none"
    >
      {/* ── Fond : nuit de désert (SVG, aucun être vivant) + motif géométrique ── */}
      <img src={bgHome} alt="" aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(180deg,rgba(5,15,20,0.55),rgba(6,18,24,0.35)_45%,rgba(6,18,24,0.65))]" />
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.10]"
        style={{ backgroundImage: STAR_PATTERN, backgroundSize: '96px 96px' }}
      />

      {/* Bouton retour au site (web uniquement) */}
      {onOpenLanding && (
        <button
          type="button"
          onClick={() => {
            soundManager.playSelect();
            onOpenLanding();
          }}
          className="absolute start-4 top-4 z-10 flex items-center gap-1.5 rounded-xl border border-[#f4d06f]/40 bg-[#0a1e26]/80 px-3 py-1.5 text-xs font-bold text-[#fce8a6] transition-all hover:bg-[#f4d06f]/20 cursor-pointer backdrop-blur-sm"
        >
          <ChevronLeft className="h-3.5 w-3.5 rtl:-scale-x-100" />
          <span>{ui.site}</span>
        </button>
      )}

      {/* ── Contenu pleine largeur : marque à gauche, actions à droite (web) ── */}
      <div className="relative mx-auto flex min-h-full w-full max-w-6xl items-center px-4 py-10 sm:px-6">
        <div className="grid w-full gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Colonne marque */}
          <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:justify-center lg:text-start">
            <img
              src={logoNour}
              alt={ui.title}
              draggable={false}
              className="w-40 sm:w-48 lg:w-56 rounded-[2rem] drop-shadow-[0_14px_45px_rgba(244,208,111,0.30)] ring-1 ring-[#f4d06f]/30"
            />

            <div className="space-y-1.5">
              <p className="font-cinzel text-xl sm:text-2xl font-black tracking-wider text-[#ffd978]">
                {ui.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#e7dcc3]">{ui.tagline}</p>
            </div>

            {/* Petites stats de présence */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-[#f4d06f] lg:justify-start">
              <span className="rounded-full border border-[#f4d06f]/40 bg-[#0a1e26]/80 px-3 py-1.5">
                {stats.bestScore > 0 ? `🏆 ${stats.bestScore.toLocaleString()} pts` : `📖 ${ui.factsLine}`}
              </span>
              {streak.current > 0 && (
                <span className="rounded-full border border-orange-400/40 bg-[#1f1409]/80 px-3 py-1.5 text-orange-300">
                  🔥 {streak.current}
                </span>
              )}
            </div>

            {/* Réglages : visibles sous la marque sur desktop */}
            <div className="hidden w-full max-w-md lg:block">{settingsCard}</div>
            <div className="hidden lg:block">{versionLine}</div>
          </div>

          {/* Colonne actions */}
          <div className="flex flex-col justify-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                soundManager.playSelect();
                onOpenMultiplayer();
              }}
              className="w-full rounded-2xl border-[3px] border-[#6e350d] bg-gradient-to-b from-[#ffd978] to-[#e69a2c] px-4 py-5 text-start shadow-[0_6px_0_#4a2a0e] transition-all hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_#4a2a0e] cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-amber-200/70 bg-black/25 text-amber-100">
                  <House className="h-7 w-7" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-cinzel text-xl lg:text-2xl font-black uppercase tracking-wider text-[#2b180b]">
                    {ui.playMulti}
                  </span>
                  <span className="block text-xs font-semibold text-[#4a2a0e]">{ui.playMultiDesc}</span>
                </span>
              </div>
            </button>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onOpenQuiz('training');
                }}
                className="wood-card wood-card-green flex flex-col items-center gap-2 px-2 py-4 cursor-pointer"
              >
                <BookOpen className="h-6 w-6" />
                <span className="font-pixel text-xs font-black uppercase tracking-wide">{ui.training}</span>
                <span className="text-[10px] leading-tight opacity-80">{ui.trainingDesc}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onOpenQuiz('competition');
                }}
                className="wood-card wood-card-gold flex flex-col items-center gap-2 px-2 py-4 cursor-pointer"
              >
                <Timer className="h-6 w-6" />
                <span className="font-pixel text-xs font-black uppercase tracking-wide">{ui.competition}</span>
                <span className="text-[10px] leading-tight opacity-80">{ui.competitionDesc}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  onOpenQuiz('leaderboard');
                }}
                className="wood-card wood-card-cedar flex flex-col items-center gap-2 px-2 py-4 cursor-pointer"
              >
                <Trophy className="h-6 w-6" />
                <span className="font-pixel text-xs font-black uppercase tracking-wide">{ui.leaderboard}</span>
                <span className="text-[10px] leading-tight opacity-80">{ui.leaderboardDesc}</span>
              </button>
            </div>
          </div>

          {/* Bonus quotidien + Succès */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundManager.playSelect();
                setShowBonus(true);
              }}
              className="wood-card wood-card-gold relative flex items-center gap-2.5 px-3 py-3 cursor-pointer"
            >
              <Gift className="h-5 w-5 shrink-0" />
              <span className="min-w-0 flex-1 text-start">
                <span className="block font-pixel text-[11px] font-black uppercase tracking-wide">{ui.bonus}</span>
                <span className="block text-[9px] leading-tight opacity-80">{ui.bonusDesc}</span>
              </span>
              {bonusDot && <span className="absolute top-1.5 end-1.5 h-2.5 w-2.5 rounded-full bg-red-500 border border-white/60" />}
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playSelect();
                setShowAchievements(true);
              }}
              className="wood-card wood-card-green flex items-center gap-2.5 px-3 py-3 cursor-pointer"
            >
              <Award className="h-5 w-5 shrink-0" />
              <span className="min-w-0 flex-1 text-start">
                <span className="block font-pixel text-[11px] font-black uppercase tracking-wide">{ui.success}</span>
                <span className="block text-[9px] leading-tight opacity-80">{ui.successDesc}</span>
              </span>
            </button>
          </div>

          {/* Réglages + version : sous les actions sur mobile */}
          <div className="flex justify-center lg:hidden">{settingsCard}</div>
          <div className="lg:hidden">{versionLine}</div>
        </div>
      {showBonus && <DailyBonusModal onClose={() => setShowBonus(false)} />}
      {showAchievements && (
        <AchievementsModal rows={achievementRows} onClose={() => setShowAchievements(false)} />
      )}
      </div>
    </div>
  );
};
