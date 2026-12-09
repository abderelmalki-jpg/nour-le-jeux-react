import { HeartHandshake, LayoutGrid, BookMarked, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/** Présentation des thèmes : l'Adab en tête, puis les 8 grands thèmes sourcés. */
export default function ThemesSection({ onOpenGame }: { onOpenGame: () => void }) {
  const { t } = useLanguage();

  // 8 grands thèmes (le 9ᵉ, « Adab », est présenté à part en tête de section)
  const themes = [
    { fr: 'Croyance & Tawhîd', ar: 'العقيدة والتوحيد', en: 'Creed & Tawhīd' },
    { fr: 'Coran & Sourates', ar: 'القرآن والسور', en: 'Quran & Surahs' },
    { fr: 'Prière & Purification', ar: 'الصلاة والطهارة', en: 'Prayer & Purification' },
    { fr: 'Jeûne, Zakât & Hajj', ar: 'الصيام والزكاة والحج', en: 'Fasting, Zakāt & Hajj' },
    { fr: 'Vie du Prophète ﷺ', ar: 'السيرة النبوية ﷺ', en: 'Life of the Prophet ﷺ' },
    { fr: 'Prophètes & Messagers', ar: 'الأنبياء والرسل', en: 'Prophets & Messengers' },
    { fr: 'Compagnons & Califes', ar: 'الصحابة والخلفاء', en: 'Companions & Caliphs' },
    { fr: 'Éthique & Invocations', ar: 'الأخلاق والأذكار', en: 'Ethics & Supplications' }
  ];

  const themeLabel = (th: { fr: string; ar: string; en: string }) =>
    t.navbar.brandArabic === 'نُور' && t.hero.badge.includes('مسابقة')
      ? th.ar
      : t.hero.badge.includes('family') || t.hero.badge.includes('families')
        ? th.en
        : th.fr;

  return (
    <section id="themes" className="py-16 bg-gradient-to-b from-[#0c0a12] via-[#0d1c22] to-[#0c0a12] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23f4d06f' stroke-width='1.2'%3E%3Cpath d='M48 8 L58 38 L88 48 L58 58 L48 88 L38 58 L8 48 L38 38 Z'/%3E%3C/g%3E%3C/svg%3E\")",
          backgroundSize: '96px 96px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d2b33]/80 border border-[#d4af37]/45 text-[#fce8a6] text-xs font-cinzel font-semibold tracking-wider">
            <LayoutGrid className="w-3.5 h-3.5 text-[#e5c158]" />
            {t.themes.badge}
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbf6ec] tracking-wide">
            {t.themes.title}
          </h2>
          <p className="text-[#d8c29d] text-base">{t.themes.subtitle}</p>
        </div>

        {/* Thème phare : Adab */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0d2b33] via-[#0a2128] to-[#08171c] border-2 border-[#f4d06f]/60 p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="absolute -top-16 -end-16 w-56 h-56 bg-[#f4d06f]/10 blur-3xl rounded-full pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Médaillon calligraphique (SVG pur) */}
            <div className="w-24 h-24 shrink-0 rounded-full bg-gradient-to-br from-[#f4d06f] to-[#c59b27] border-4 border-[#0a1e24] flex items-center justify-center shadow-[0_0_40px_rgba(244,208,111,0.45)]">
              <span className="font-amiri text-4xl font-bold text-[#0a1e24]">أدب</span>
            </div>
            <div className="text-center sm:text-start space-y-2">
              <h3 className="font-cinzel text-2xl sm:text-3xl font-black text-[#f4d06f]">{t.themes.adabTitle}</h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#ede2cf]">{t.themes.adabDesc}</p>
            </div>
          </div>
        </div>

        {/* 8 grands thèmes */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <BookMarked className="w-5 h-5 text-[#e5c158] shrink-0" />
            <h3 className="font-cinzel text-xl font-bold text-[#fbf6ec]">{t.themes.othersTitle}</h3>
          </div>
          <p className="text-sm text-[#d8c29d] leading-relaxed">{t.themes.othersDesc}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {themes.map((th, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#d4af37]/30 bg-[#120e18]/80 px-4 py-5 text-center hover:border-[#d4af37]/60 transition-colors"
              >
                <span className="block font-bold text-sm text-[#fce8a6] leading-snug">{themeLabel(th)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sources */}
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl bg-[#0d2a20]/70 border border-emerald-400/35 px-6 py-5">
          <BookMarked className="w-8 h-8 text-emerald-300 shrink-0" />
          <div className="text-center sm:text-start space-y-1">
            <h3 className="font-cinzel text-lg font-black text-emerald-200">{t.themes.sourcesTitle}</h3>
            <p className="text-sm text-emerald-100/85 leading-relaxed">{t.themes.sourcesDesc}</p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onOpenGame}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-cinzel font-black text-base tracking-wider shadow-[0_0_30px_rgba(229,193,88,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-3 ring-2 ring-[#ffd700]/60"
          >
            <Play className="w-5 h-5 fill-stone-950" />
            {t.themes.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
