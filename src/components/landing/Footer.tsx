import { Play, Download, ExternalLink, HeartHandshake } from 'lucide-react';
import { GAME_URL, APK_DOWNLOAD_URL } from '../../data/gameData';
import { trackPlayGameClick, trackApkDownloadClick } from '../../utils/analytics';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer({ onOpenGame }: { onOpenGame: () => void }) {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#08060c] border-t border-[#d4af37]/25 pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Grande carte CTA */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0d2b33] via-[#0a2128] to-[#08171c] border-2 border-[#d4af37]/50 p-8 sm:p-10 text-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23f4d06f' stroke-width='1.2'%3E%3Cpath d='M48 8 L58 38 L88 48 L58 58 L48 88 L38 58 L8 48 L38 38 Z'/%3E%3C/g%3E%3C/svg%3E\")",
              backgroundSize: '96px 96px'
            }}
          />
          <div className="relative z-10 space-y-5">
            <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-[#fbf6ec]">{t.hero.ctaPlay}</h2>
            <p className="text-sm text-[#d8c29d] max-w-xl mx-auto">{t.footer.tagline}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  trackPlayGameClick('footer');
                  onOpenGame();
                }}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-cinzel font-black text-sm tracking-wider shadow-[0_0_25px_rgba(229,193,88,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2.5 ring-2 ring-[#ffd700]/60"
              >
                <Play className="w-4 h-4 fill-stone-950" />
                {t.footer.play}
              </button>

              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackApkDownloadClick('footer')}
                className="px-6 py-3.5 rounded-2xl bg-[#13221b] hover:bg-[#1b3227] border border-emerald-400/60 text-emerald-200 font-cinzel font-bold text-sm tracking-wide inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                {t.footer.downloadApk}
              </a>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8c7a5c]">
          <div className="text-center sm:text-start space-y-1">
            <span className="block font-cinzel font-bold text-[#d8c29d]">{t.footer.subBrand}</span>
            <span>{t.footer.description}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#faq" className="hover:text-[#fce8a6] transition-colors">
              {t.footer.faq}
            </a>
            <a
              href="/privacy.html"
              className="inline-flex items-center gap-1 hover:text-[#fce8a6] transition-colors"
            >
              {t.footer.privacy}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="border-t border-[#d4af37]/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8c7a5c]">
          <span className="inline-flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5 text-[#e5c158]" />
            {t.footer.madeWith}
          </span>
          <span>{t.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
