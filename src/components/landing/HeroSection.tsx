import { Play, Download, CheckCircle2, Users, BookOpen, Timer, Globe } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../../data/gameData';
import { trackApkDownloadClick, trackPlayGameClick } from '../../utils/analytics';
import { useLanguage } from '../../context/LanguageContext';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';

interface HeroSectionProps {
  onOpenGame: () => void;
}

/** Hero du site : zéro image de fond, zéro vidéo — médaillon du logo + motifs géométriques CSS. */
export default function HeroSection({ onOpenGame }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#0e0b14] via-[#0d2129] to-[#0a080e]"
    >
      {/* Décor : étoiles à 8 branches + halo doré (CSS/SVG pur) */}
      <div
        className="absolute inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23f4d06f' stroke-width='1.2'%3E%3Cpath d='M48 8 L58 38 L88 48 L58 58 L48 88 L38 58 L8 48 L38 38 Z'/%3E%3Ccircle cx='48' cy='48' r='12'/%3E%3C/g%3E%3C/svg%3E\")",
          backgroundSize: '96px 96px'
        }}
      />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(244,208,111,0.18),transparent_55%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[550px] bg-gradient-to-b from-[#e5c158]/15 to-[#c59b27]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Colonne texte */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d2a20] border border-emerald-400/70 text-emerald-200 text-xs font-bold shadow-[0_0_25px_rgba(16,185,129,0.35)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                {t.hero.badge}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center lg:justify-start gap-3.5">
                <h1 className="font-cinzel text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fefbf6] via-[#f5ebd7] to-[#d4af37] drop-shadow-[0_4px_30px_rgba(212,175,55,0.45)]">
                  {t.hero.title}
                </h1>
              </div>

              <h2 className="font-cinzel text-xl sm:text-2xl lg:text-3xl text-[#fce8a6] font-bold tracking-wide leading-snug">
                {t.hero.titleLine}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#ede2cf] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
              {t.hero.description}
            </p>

            {/* Points forts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#e0cfb4] pt-1 max-w-2xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Users className="w-4 h-4 text-[#e5c158] shrink-0" />
                <span className="font-bold text-amber-200">{t.hero.feature1}</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <BookOpen className="w-4 h-4 text-[#e5c158] shrink-0" />
                <span>{t.hero.feature2}</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Globe className="w-4 h-4 text-[#e5c158] shrink-0" />
                <span>{t.hero.feature3}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-3 space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 flex-wrap">
                <button
                  id="btn-hero-launch"
                  onClick={() => {
                    trackPlayGameClick('hero_primary');
                    onOpenGame();
                  }}
                  className="w-full sm:w-auto px-8 py-4.5 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-[#120e06] font-cinzel font-black text-base sm:text-lg tracking-wider shadow-[0_0_40px_rgba(212,175,55,0.65)] hover:shadow-[0_0_60px_rgba(212,175,55,0.95)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3 ring-2 ring-[#fff3cc]/80 group border border-[#ffffff]/40"
                >
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-[#120e06] group-hover:scale-110 transition-transform shrink-0" />
                  <span>{t.hero.ctaPlay}</span>
                </button>

                <a
                  id="btn-hero-apk"
                  href={APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackApkDownloadClick('hero_discreet_link')}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-400 font-semibold hover:text-emerald-300 transition-colors underline underline-offset-4 decoration-emerald-500/50"
                >
                  <Download className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t.hero.downloadApk}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-xs text-[#dfcea9] pt-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  {t.hero.facts}
                </span>
              </div>
            </div>
          </div>

          {/* Colonne médaillon du logo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm flex justify-center">
              {/* Halo lumineux */}
              <div className="absolute -inset-8 bg-gradient-to-r from-[#d4af37]/25 via-[#e5c158]/15 to-[#c59b27]/25 rounded-[4rem] blur-3xl opacity-90 animate-pulse-slow -z-10" />

              <img
                src={logoNour}
                alt="NOUR — Le Quiz sur l'Adab"
                fetchPriority="high"
                draggable={false}
                className="w-full rounded-[2.5rem] shadow-[0_25px_70px_rgba(0,0,0,0.7)] ring-1 ring-[#d4af37]/40"
              />

              {/* Petites pastilles de modes de jeu */}
              <div className="absolute -bottom-5 inset-x-0 flex justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161322] border border-amber-500/40 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md">
                  <Users className="w-3.5 h-3.5" /> 2–10
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161322] border border-amber-500/40 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md">
                  <BookOpen className="w-3.5 h-3.5" /> 150+
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161322] border border-amber-500/40 text-[11px] font-bold text-amber-200 shadow-xl backdrop-blur-md">
                  <Timer className="w-3.5 h-3.5" /> 2:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
