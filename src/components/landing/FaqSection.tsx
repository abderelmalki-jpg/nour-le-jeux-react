import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/** FAQ : dépliables compacts, données par t.faq.items. */
export default function FaqSection() {
  const { t, isRtl } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 bg-gradient-to-b from-[#0c0a12] via-[#100c18] to-[#0c0a12] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1510] border border-[#d4af37]/45 text-[#fce8a6] text-xs font-cinzel font-semibold tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#e5c158]" />
            {t.faq.badge}
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbf6ec] tracking-wide">
            {t.faq.title}
          </h2>
          <p className="text-[#d8c29d] text-base">{t.faq.subtitle}</p>
        </div>

        {/* Dépliables */}
        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  open ? 'border-[#d4af37]/60 bg-[#14101e]' : 'border-[#d4af37]/25 bg-[#120e18]/70 hover:border-[#d4af37]/45'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-start cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-[#fce8a6]">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#e5c158] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && (
                  <div className="px-5 pb-5">
                    <p className={`text-sm leading-relaxed text-[#d8c29d] ${isRtl ? 'text-end' : ''}`}>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
