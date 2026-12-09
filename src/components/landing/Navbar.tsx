import { useState, useEffect } from 'react';
import { Menu, X, Play, Download, Globe } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../../data/gameData';
import { trackApkDownloadClick, trackPlayGameClick } from '../../utils/analytics';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../i18n/translations';
import { PixelFlag } from '../PixelFlag';

interface NavbarProps {
  onOpenGame: () => void;
}

export default function Navbar({ onOpenGame }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { label: t.navbar.howTo, href: '#comment-jouer' },
    { label: t.navbar.themes, href: '#themes' },
    { label: t.navbar.family, href: '#pour-les-familles' },
    { label: t.navbar.faq, href: '#faq' }
  ];

  const languagesList: { code: Language; label: string }[] = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a080e]/95 backdrop-blur-md border-b border-[#d4af37]/35 py-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.9)]'
          : 'bg-gradient-to-b from-[#09070c]/95 via-[#09070c]/70 to-transparent pt-3 pb-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3">

        {/* Marque : calligraphie + nom */}
        <a href="#" className="flex items-center gap-2.5 group focus:outline-none shrink-0">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#d4af37]/60 bg-gradient-to-br from-[#0d2b33] via-[#12303a] to-[#0a1e24] flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.25)] group-hover:border-[#ffd700] transition-colors">
            <span className="font-amiri text-xl sm:text-2xl font-bold text-[#ffd700] leading-none group-hover:scale-110 transition-transform">
              {t.navbar.brandArabic}
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-[#fbf6ec] group-hover:text-[#ffd700] transition-colors">
              {t.navbar.brand}
            </span>
            <span className="hidden sm:block text-[10px] font-cinzel tracking-wide text-[#d8c29d]/85">
              {t.hero.title}
            </span>
          </div>
        </a>

        {/* Liens desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-xs font-cinzel font-medium text-[#d8c29d] hover:text-[#fbf6ec] hover:bg-[#d4af37]/10 rounded-lg transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Sélecteur de langue */}
          <div className="flex items-center bg-[#130f18] border border-[#d4af37]/35 rounded-xl p-1 gap-1 shadow-inner">
            <Globe className="w-3.5 h-3.5 text-[#e5c158] mx-0.5 shrink-0" />
            {languagesList.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                title={l.label}
                className={`flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === l.code
                    ? 'bg-[#d4af37] text-stone-950 shadow-[0_0_12px_rgba(212,175,55,0.6)] scale-105'
                    : 'text-[#d8c29d] hover:bg-[#d4af37]/15 hover:text-[#fbf6ec] opacity-80 hover:opacity-100'
                }`}
              >
                <PixelFlag lang={l.code} className="w-4 h-3 sm:w-5 sm:h-3.5" />
                <span className="hidden md:inline uppercase font-cinzel text-[10px] tracking-wider">
                  {l.code.toUpperCase()}
                </span>
              </button>
            ))}
          </div>

          {/* CTA principal */}
          <button
            id="btn-nav-play"
            onClick={() => {
              trackPlayGameClick('navbar_play');
              onOpenGame();
            }}
            className="hidden sm:flex px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-gradient-to-r from-[#e5c158] via-[#ffd700] to-[#c59b27] text-stone-950 font-bold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(229,193,88,0.45)] hover:shadow-[0_0_25px_rgba(229,193,88,0.8)] transition-all transform hover:scale-105 active:scale-95 cursor-pointer items-center gap-1.5 ring-1 ring-[#ffd700]/60"
          >
            <Play className="w-3.5 h-3.5 fill-stone-950 shrink-0" />
            <span className="font-cinzel">{t.navbar.playFamily}</span>
          </button>

          {/* APK (desktop) */}
          <a
            id="btn-nav-apk"
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackApkDownloadClick('navbar_desktop')}
            title="Télécharger l'APK Android"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl bg-[#13221b] hover:bg-[#1b3227] border border-emerald-500/50 text-emerald-200 text-xs font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md font-cinzel"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>APK</span>
          </a>

          {/* Menu mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-[#d4af37]/40 text-[#fce8a6] hover:bg-[#d4af37]/15 cursor-pointer transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#ffd700]" /> : <Menu className="w-5 h-5 text-[#ffd700]" />}
          </button>
        </div>
      </div>

      {/* Tiroir mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#100d18]/98 border-b border-amber-500/30 px-4 pt-4 pb-6 space-y-4 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-3 bg-[#0d2b33]/60 rounded-2xl border border-amber-500/30 space-y-2">
            <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
              Langue / اللغة / Language
            </span>
            <div className="grid grid-cols-3 gap-2">
              {languagesList.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    language === l.code
                      ? 'bg-amber-500 text-stone-950 border-amber-400 font-extrabold shadow-md'
                      : 'bg-[#151221] border-amber-500/20 text-stone-300 hover:bg-amber-500/10'
                  }`}
                >
                  <PixelFlag lang={l.code} className="w-7 h-5" />
                  <span className="text-xs font-semibold">{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-amber-100/90 hover:text-amber-200 hover:bg-amber-500/15 border border-amber-500/15 bg-[#14111f] transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-amber-500/20 flex flex-col gap-2.5">
            <button
              onClick={() => {
                trackPlayGameClick('navbar_mobile_play');
                setMobileMenuOpen(false);
                onOpenGame();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold text-center text-xs uppercase tracking-wider font-cinzel flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <Play className="w-4 h-4 fill-stone-950" />
              {t.navbar.playFamily}
            </button>

            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackApkDownloadClick('navbar_mobile');
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-emerald-900/90 border border-emerald-400/50 text-emerald-100 font-bold text-center text-xs uppercase tracking-wider font-cinzel flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4 text-emerald-300" />
              {t.hero.downloadApk}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
