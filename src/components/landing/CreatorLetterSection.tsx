import { useState } from 'react';
import { MessageCircleHeart, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/** Lettre ouverte du concepteur expliquant la réorientation du jeu. */
export default function CreatorLetterSection({ onOpenGame }: { onOpenGame: () => void }) {
  const { language, t, isRtl } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="mot-du-concepteur" className="py-16 bg-[#0a080e] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-amber-600/5 blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1510] border border-[#d4af37]/45 text-[#f5efe6] text-xs font-cinzel font-semibold tracking-wider">
            <MessageCircleHeart className="w-3.5 h-3.5 text-[#e5c158]" />
            {language === 'ar' ? 'كَلِمَةُ الْمُطَوِّرِ' : language === 'en' ? 'A word from the creator' : 'Mot du concepteur'}
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbf6ec] tracking-wide">
            {language === 'ar' ? 'قَرَارٌ مُهِمٌّ' : language === 'en' ? 'An important decision' : 'Une décision importante'}
          </h2>
          <span className="block text-xs font-cinzel tracking-widest text-[#d8c29d]/80 uppercase">
            {language === 'ar'
              ? 'أَبٌ لِعَائِلَةٍ وَمُطَوِّرٌ مُسْتَقِلٌّ'
              : language === 'en'
                ? 'Father & independent developer'
                : 'Père de famille & développeur indépendant'}
          </span>
        </div>

        {/* Lettre */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#181320] via-[#120e18] to-[#0d0a12] border-2 border-[#d4af37]/60 p-6 sm:p-10 lg:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-[#ede2cf] backdrop-blur-md">
          {/* En-tête lettre */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#d4af37]/30 pb-6 mb-8 gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0d2b33] to-[#08171c] border-2 border-[#d4af37]/70 p-0.5 shadow-md shrink-0 flex items-center justify-center overflow-hidden">
                <span className="font-amiri text-3xl font-bold text-[#f4d06f]">ن</span>
              </div>
              <div className="text-center sm:text-start">
                <span className="text-[11px] font-cinzel uppercase tracking-widest text-[#e5c158] font-bold block">
                  {language === 'ar'
                    ? 'رِسَالَةٌ مَفْتُوحَةٌ لِلْعَائِلَاتِ'
                    : language === 'en'
                      ? 'Open letter to families'
                      : 'Lettre ouverte aux familles'}
                </span>
                <h3 className="font-cinzel text-lg sm:text-xl font-black text-[#fbf6ec]">
                  {language === 'ar' ? 'عَبْدُ الرَّحْمَٰنِ الْمَلِكِيُّ' : 'Abderrahmane El Malki'}
                </h3>
                <span className="text-xs text-[#d8c29d] font-sans font-medium">
                  {language === 'ar' ? 'مُصَمِّمُ «نُور»' : language === 'en' ? 'Creator of NOUR' : 'Concepteur de NOUR'}
                </span>
              </div>
            </div>

            {/* Bismillah calligraphique */}
            <div className="px-5 py-2.5 rounded-xl bg-[#0d2b33]/70 border border-[#d4af37]/40 shadow-inner">
              <span className="font-amiri text-xl sm:text-2xl font-bold text-[#fce8a6] select-none">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </span>
            </div>
          </div>

          {/* Contenu */}
          <div className="space-y-5 font-serif text-sm sm:text-base leading-relaxed text-[#ede2cf]" dir={isRtl ? 'rtl' : 'ltr'}>
            <p className="font-bold text-[#ffd700] font-cinzel text-base sm:text-lg">
              {language === 'ar' ? 'السَّلَامُ عَلَيْكُمْ،' : language === 'en' ? 'As-salāmu ʿalaykum,' : 'As-salâmu ʿalaykum,'}
              <br />
              <span className="font-sans font-normal text-sm sm:text-base text-[#d8c29d]">
                {language === 'ar' ? 'أَيُّهَا الْآبَاءُ الْأَعِزَّاءُ،' : language === 'en' ? 'Dear parents,' : 'Chers parents,'}
              </span>
            </p>

            <p>{t.creatorLetter.p1}</p>
            <p>{t.creatorLetter.p2}</p>

            {isExpanded && (
              <div className="space-y-5 pt-2 border-t border-white/5 animate-in fade-in duration-300">
                {/* Citation mise en avant */}
                <div className="callout-ribbon p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0d2b33]/90 via-[#0a2128]/80 to-[#08171c]/90 border-l-4 border-[#ffd700] text-[#fff8eb] my-4 shadow-md space-y-2 font-sans">
                  <p className="text-base sm:text-lg font-bold leading-relaxed">
                    « {t.creatorLetter.calloutQuote} »
                  </p>
                </div>
                <p>{t.creatorLetter.p3}</p>
                <p>{t.creatorLetter.p4}</p>
                <p>{t.creatorLetter.p5}</p>
                <p>{t.creatorLetter.p6}</p>
              </div>
            )}
          </div>

          {/* Déplier / replier */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#d4af37]/50 bg-[#1b1510] text-[#fce8a6] text-sm font-bold hover:bg-[#d4af37]/15 transition-colors cursor-pointer"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {isExpanded
                ? language === 'ar'
                  ? 'طَوِّ الرِّسَالَةَ'
                  : language === 'en'
                    ? 'Collapse the letter'
                    : 'Réduire la lettre'
                : language === 'ar'
                  ? 'اِقْرَأِ الرِّسَالَةَ كَامِلَةً'
                  : language === 'en'
                    ? 'Read the full letter'
                    : 'Lire toute la lettre'}
            </button>

            <button
              type="button"
              onClick={onOpenGame}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-cinzel font-black text-sm tracking-wider shadow-[0_0_25px_rgba(229,193,88,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              {t.hero.ctaPlay}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
