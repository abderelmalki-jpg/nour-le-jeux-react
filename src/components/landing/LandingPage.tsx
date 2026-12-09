import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import HowToPlaySection from './HowToPlaySection';
import ThemesSection from './ThemesSection';
import FamilySection from './FamilySection';
import CreatorLetterSection from './CreatorLetterSection';
import FaqSection from './FaqSection';
import Footer from './Footer';
import MobileStickyBar from './MobileStickyBar';
import { TesterFeedbackForm } from './TesterFeedbackForm';
import { MessageSquare, Play, Sparkles } from 'lucide-react';
import { trackPlayGameClick } from '../../utils/analytics';
import { useLanguage } from '../../context/LanguageContext';

interface LandingPageProps {
  onLaunchGame: () => void;
}

const LandingPageContent: React.FC<LandingPageProps> = ({ onLaunchGame }) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const { t } = useLanguage();

  const handleOpenGame = () => {
    onLaunchGame();
  };

  return (
    <div id="landing-page-root" className="landing-page-root min-h-screen font-sans selection:bg-[#d4af37]/30 selection:text-[#ffd700] bg-[#0a080e] text-[#f5efe6]">

      {/* Navigation */}
      <Navbar onOpenGame={handleOpenGame} />

      <main>
        {/* 1. Hero : promesse quiz familial multijoueur */}
        <HeroSection onOpenGame={handleOpenGame} />

        {/* 2. Comment jouer (salon privé, code, 2-10 joueurs) */}
        <HowToPlaySection onOpenGame={handleOpenGame} />

        {/* 3. Les thèmes : Adab en tête, 8 grands thèmes sourcés */}
        <ThemesSection onOpenGame={handleOpenGame} />

        {/* 4. Pour les familles */}
        <FamilySection onOpenGame={handleOpenGame} />

        {/* 5. Mot du concepteur : la réorientation expliquée */}
        <CreatorLetterSection onOpenGame={handleOpenGame} />

        {/* 6. FAQ */}
        <FaqSection />

        {/* 7. Dernier appel */}
        <section className="py-12 bg-gradient-to-b from-[#0d2129] via-[#0a1a20] to-[#0a080e] border-t border-[#d4af37]/30 relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,208,111,0.08),transparent_60%)] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d2b33] border border-[#d4af37]/50 text-[#ffd700] text-xs font-cinzel font-bold tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              <Sparkles className="w-4 h-4 text-[#ffd700]" />
              {t.preFooter.badge}
            </span>

            <h2 className="font-cinzel text-3xl sm:text-5xl font-black text-[#fbf6ec] tracking-wide">
              {t.preFooter.title}
            </h2>

            <p className="text-[#d8c29d] text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
              {t.preFooter.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  trackPlayGameClick('pre_footer_cta');
                  handleOpenGame();
                }}
                className="px-8 py-4.5 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-cinzel font-black text-base sm:text-lg tracking-wider shadow-[0_0_35px_rgba(229,193,88,0.5)] hover:shadow-[0_0_55px_rgba(229,193,88,0.85)] hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center gap-3 ring-2 ring-[#ffd700]/70"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-stone-950" />
                <span>{t.preFooter.ctaPlay}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#d8c29d]/80 pt-2 font-cinzel">
              <span>{t.preFooter.benefit1}</span>
              <span>{t.preFooter.benefit2}</span>
              <span>{t.preFooter.benefit3}</span>
            </div>
          </div>
        </section>

        {/* Avis des testeurs : replié tant qu'on ne le demande pas */}
        <section id="tester-questionnaire" className="py-10 bg-[#0c0912] border-t border-[#d4af37]/25">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <button
              type="button"
              onClick={() => setShowFeedback((v) => !v)}
              aria-expanded={showFeedback}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1b1510] border border-[#d4af37]/50 text-[#f5efe6] text-sm font-cinzel font-bold cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#e5c158]" />
              {t.tester.title}
            </button>

            {showFeedback && (
              <div className="text-start rounded-2xl bg-gradient-to-b from-[#18131e] via-[#120f18] to-[#0c0a10] border-2 border-[#d4af37]/35 p-4 sm:p-8 gilded-relic-frame">
                <TesterFeedbackForm onBackToGame={handleOpenGame} />
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Pied de page */}
      <Footer onOpenGame={handleOpenGame} />

      {/* Barre collante mobile */}
      <MobileStickyBar onOpenGame={handleOpenGame} />
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = (props) => {
  return <LandingPageContent {...props} />;
};
