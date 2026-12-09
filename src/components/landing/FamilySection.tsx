import { Lock, Ban, Languages, Gem } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/** Arguments famille + note explicative « pourquoi aucun personnage ». */
export default function FamilySection({ onOpenGame }: { onOpenGame: () => void }) {
  const { t } = useLanguage();

  const items = [
    { icon: Lock, title: t.familySection.item1Title, desc: t.familySection.item1Desc },
    { icon: Ban, title: t.familySection.item2Title, desc: t.familySection.item2Desc },
    { icon: Languages, title: t.familySection.item3Title, desc: t.familySection.item3Desc }
  ];

  return (
    <section id="pour-les-familles" className="py-16 bg-[#0c0a12] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#e5c158]/6 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1510] border border-[#d4af37]/45 text-[#fce8a6] text-xs font-cinzel font-semibold tracking-wider">
            <Gem className="w-3.5 h-3.5 text-[#e5c158]" />
            {t.familySection.badge}
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbf6ec] tracking-wide">
            {t.familySection.title}
          </h2>
          <p className="text-[#d8c29d] text-base">{t.familySection.subtitle}</p>
        </div>

        {/* Atouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-gradient-to-b from-[#151020] to-[#100c18] border border-[#d4af37]/30 p-6 space-y-3 hover:border-[#d4af37]/55 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0d2b33]/80 border border-[#d4af37]/45 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#f4d06f]" />
                </div>
                <h3 className="font-cinzel text-lg font-black text-[#fbf6ec]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#d8c29d]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
