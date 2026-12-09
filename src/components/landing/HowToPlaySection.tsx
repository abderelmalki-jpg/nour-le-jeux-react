import { UserPlus, Share2, Users, Code2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/** « Comment jouer » : les 3 étapes du multijoueur familial (aucune capture d'écran fictive). */
export default function HowToPlaySection({ onOpenGame }: { onOpenGame: () => void }) {
  const { t } = useLanguage();

  const steps = [
    { icon: UserPlus, title: t.howTo.step1Title, desc: t.howTo.step1Desc, tone: 'from-[#0d2b33] to-[#0a1e24]', accent: 'text-[#f4d06f]' },
    { icon: Share2, title: t.howTo.step2Title, desc: t.howTo.step2Desc, tone: 'from-[#0d2a20] to-[#0a1f18]', accent: 'text-emerald-300' },
    { icon: Users, title: t.howTo.step3Title, desc: t.howTo.step3Desc, tone: 'from-[#2a1d12] to-[#1c130c]', accent: 'text-[#ffd700]' }
  ];

  return (
    <section id="comment-jouer" className="py-16 bg-[#0c0a12] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#e5c158]/6 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d2b33]/80 border border-[#d4af37]/45 text-[#fce8a6] text-xs font-cinzel font-semibold tracking-wider">
            <Code2 className="w-3.5 h-3.5 text-[#e5c158]" />
            {t.howTo.badge}
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#fbf6ec] tracking-wide">
            {t.howTo.title}
          </h2>
          <p className="text-[#d8c29d] text-base">{t.howTo.subtitle}</p>
        </div>

        {/* Étapes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className={`relative rounded-3xl bg-gradient-to-b ${step.tone} border-2 border-[#d4af37]/35 p-6 shadow-[0_15px_45px_rgba(0,0,0,0.55)]`}
              >
                <span className="absolute -top-3.5 start-6 w-9 h-9 rounded-full bg-gradient-to-b from-[#ffd978] to-[#e69a2c] border-2 border-[#6e350d] text-[#2b180b] font-black text-base flex items-center justify-center shadow-md">
                  {idx + 1}
                </span>
                <div className="pt-3 space-y-3 text-center">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-black/30 border-2 border-[#d4af37]/45 flex items-center justify-center">
                    <Icon className={`w-7 h-7 ${step.accent}`} />
                  </div>
                  <h3 className="font-cinzel text-lg font-black text-[#fbf6ec]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#d8c29d]">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note de protection */}
        <div className="flex items-start gap-3 max-w-3xl mx-auto rounded-2xl bg-[#0d2a20]/70 border border-emerald-400/35 px-5 py-4">
          <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-100/90">{t.howTo.note}</p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onOpenGame}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-cinzel font-black text-base tracking-wider shadow-[0_0_30px_rgba(229,193,88,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-3 ring-2 ring-[#ffd700]/60"
          >
            <Users className="w-5 h-5 fill-stone-950" />
            {t.hero.ctaMulti}
          </button>
        </div>
      </div>
    </section>
  );
}
