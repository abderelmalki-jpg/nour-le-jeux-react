import React, { useState } from 'react';
import {
  X,
  Heart,
  HelpCircle,
  ChevronDown,
  Mail,
  ShieldCheck,
  ExternalLink,
  MessageCircleHeart
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

interface SupportModalProps {
  onClose: () => void;
  onUnlocked?: () => void;
  reason?: 'chapter_end' | 'general' | 'profile';
}

type AboutTab = 'dev' | 'faq' | 'support';

export const SupportModal: React.FC<SupportModalProps> = ({ onClose }) => {
  const { language, isRtl, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AboutTab>('dev');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const labels =
    language === 'ar'
      ? {
          title: 'حَوْلَ نُور',
          tabDev: 'كَلِمَةُ الْمُطَوِّرِ',
          tabFaq: 'الْأَسْئِلَةُ',
          tabSupport: 'الدَّعْمُ',
          contactTitle: 'التَّوَاصُلُ وَالْخُصُوصِيَّةُ',
          contactDesc: 'لِأَيِّ سُؤَالٍ أَوِ اقْتِرَاحٍ أَوْ مُلَاحَظَةٍ، يُمْكِنُكَ التَّوَاصُلُ مَعَ الْمُطَوِّرِ مُبَاشَرَةً عَبْرَ الْبَرِيدِ الْإِلِكْتْرُونِيِّ.',
          emailLabel: 'إِرْسَالُ رِسَالَةٍ إِلَى الْمُطَوِّرِ',
          privacyLabel: 'سِيَاسَةُ الْخُصُوصِيَّةِ',
          close: 'إِغْلَاقٌ',
        }
      : language === 'en'
        ? {
            title: 'About NOUR',
            tabDev: 'Developer',
            tabFaq: 'FAQ',
            tabSupport: 'Support',
            contactTitle: 'Contact & Privacy',
            contactDesc: 'Have a question, suggestion, or feedback? You can reach the developer directly by email.',
            emailLabel: 'Email the Developer',
            privacyLabel: 'Privacy Policy',
            close: 'Close',
          }
        : {
            title: 'À propos de NOUR',
            tabDev: 'Développeur',
            tabFaq: 'FAQ',
            tabSupport: 'Support',
            contactTitle: 'Contact & Confidentialité',
            contactDesc: 'Pour toute question, suggestion ou remarque sur le jeu, tu peux écrire directement au développeur par email.',
            emailLabel: 'Écrire au développeur',
            privacyLabel: 'Politique de confidentialité',
            close: 'Fermer',
          };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="n-modal-backdrop n-root select-none"
    >
      <div className="n-card !max-w-xl flex max-h-[90dvh] flex-col overflow-hidden !p-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#e3cd9f] px-4 py-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8]">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#0a3d56] leading-tight">
              {labels.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playSelect();
              onClose();
            }}
            aria-label={labels.close}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#d9c397] bg-white text-[#6b5230] transition-colors cursor-pointer hover:bg-[#fff3cf]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Tab Switcher Bar: Mot du développeur | FAQ | Support */}
        <div className="grid grid-cols-3 gap-1.5 border-b-2 border-[#e3cd9f] p-2 shrink-0">
          {(
            [
              { id: 'dev' as const, label: labels.tabDev, icon: MessageCircleHeart },
              { id: 'faq' as const, label: labels.tabFaq, icon: HelpCircle },
              { id: 'support' as const, label: labels.tabSupport, icon: Mail },
            ]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundManager.playSelect();
                  setActiveTab(tab.id);
                }}
                className={`py-2 px-2 rounded-full font-extrabold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  active
                    ? 'bg-[#0a3d56] text-[#ffe9a8]'
                    : 'bg-white hover:bg-[#fff8e3] text-[#6b5230] border border-[#e3cd9f]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Tab Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-5">
          {/* TAB 1 : MOT DU DÉVELOPPEUR */}
          {activeTab === 'dev' && (
            <section className="rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] p-4 flex flex-col gap-3">
              <div className={`space-y-2.5 text-xs sm:text-sm text-[#3a2312] leading-relaxed ${isRtl ? 'font-amiri text-base leading-loose' : 'font-serif'}`}>
                <p className="font-bold text-[#8c5a2b]">
                  {t.creatorLetter.greeting} — {t.creatorLetter.dearParents}
                </p>
                <p>{t.creatorLetter.p1}</p>
                <p>{t.creatorLetter.p2}</p>

                <div className="p-3 rounded-xl bg-white border-s-4 border-[#f6b52e] text-[#3b2a14] italic text-xs sm:text-sm">
                  « {t.creatorLetter.calloutQuote} »
                </div>

                <p>{t.creatorLetter.p3}</p>
                <p>{t.creatorLetter.p4}</p>
                <p>{t.creatorLetter.p5}</p>
                <p>{t.creatorLetter.p6}</p>
              </div>
            </section>
          )}

          {/* TAB 2 : FAQ INTERACTIVE */}
          {activeTab === 'faq' && (
            <section className="flex flex-col gap-2 animate-in fade-in duration-150">
              {t.faq.items.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playSelect();
                        setOpenFaqIdx(isOpen ? null : idx);
                      }}
                      className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-start cursor-pointer hover:bg-[#fff1c9] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-bold text-xs sm:text-sm text-[#3a2312] leading-snug ${isRtl ? 'font-amiri text-base' : ''}`}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#b45309] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className={`px-3.5 pb-3.5 pt-1 text-xs sm:text-sm text-[#4a3525] leading-relaxed border-t border-[#3a2312]/10 bg-[#fbf7ee]/80 ${isRtl ? 'font-amiri text-base leading-loose' : ''}`}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* TAB 3 : SUPPORT (EMAIL + CONFIDENTIALITÉ) */}
          {activeTab === 'support' && (
            <section className="flex flex-col gap-4 animate-in fade-in duration-150">
              <div className="rounded-2xl bg-[#fff8e6] border-2 border-[#e3cd9f] p-4 sm:p-5 text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8] flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0a3d56]">
                  {labels.contactTitle}
                </h3>
                <p className={`text-xs sm:text-sm text-[#5c3a21] leading-relaxed max-w-sm ${isRtl ? 'font-amiri text-base leading-loose' : ''}`}>
                  {labels.contactDesc}
                </p>

                <a
                  href="mailto:elmalkidigital@gmail.com"
                  className="n-btn n-btn-gold w-full !text-sm"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>elmalkidigital@gmail.com</span>
                </a>

                <a
                  href="https://playnour.online/privacy.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="n-btn n-btn-green w-full !text-sm"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{labels.privacyLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                </a>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
