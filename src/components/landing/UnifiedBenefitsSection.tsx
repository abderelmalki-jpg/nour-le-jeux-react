import React from 'react';
import { Sparkles, HeartHandshake, Shield, Compass, BookOpen } from 'lucide-react';
import GameplayMechanics from './GameplayMechanics';
import BookOfWisdom from './BookOfWisdom';
import { useLanguage } from '../../context/LanguageContext';

const TEXTS = {
  fr: {
    badge: 'Valeurs & Apprentissages',
    title: "Ce que l'enfant apprend",
    intro: "Une histoire à choix et des quiz pour grandir avec sagesse, à son rythme.",
    talkTitle: 'Le dialogue parents-enfant au cœur du livre',
    talkText: "Chaque choix donne une occasion de parler ensemble : pourquoi Othmân hésite, ce que l'enfant aurait répondu, et ce que l'adab recommande.",
    point1: 'À lire côte à côte, scène après scène.',
    point2: 'Aucune donnée privée ni photo demandée.',
    caption: 'Lire ensemble',
    alt: "La chambre d'Othmân"
  },
  en: {
    badge: 'Values & Learning',
    title: 'What your child learns',
    intro: 'A story with choices and quizzes to grow in wisdom, at their own pace.',
    talkTitle: 'Parent and child conversation at the heart of the book',
    talkText: 'Every choice is a chance to talk: why Othman hesitates, what your child would have answered, and what good manners recommend.',
    point1: 'Made to be read side by side, scene after scene.',
    point2: 'No private data or photos requested.',
    caption: 'Read together',
    alt: "Othman's bedroom"
  },
  ar: {
    badge: 'القيم والتعلّم',
    title: 'ما يتعلّمه الطفل',
    intro: 'قصة بالاختيارات واختبارات لينمو بالحكمة على مهل.',
    talkTitle: 'حوار الوالدين والطفل في قلب الكتاب',
    talkText: 'كل اختيار فرصة للحديث معًا: لماذا يتردّد عثمان، وماذا كان الطفل سيجيب، وما الذي يوصي به الأدب.',
    point1: 'يُقرأ معًا مشهدًا بعد مشهد.',
    point2: 'لا نطلب أي بيانات خاصة ولا صور.',
    caption: 'نقرأ معًا',
    alt: 'غرفة عثمان'
  }
};

export default function UnifiedBenefitsSection() {
  const { language } = useLanguage();
  const x = TEXTS[language] || TEXTS.fr;

  return (
    <section id="unified-benefits" className="py-20 bg-[#0a080e] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#e5c158]/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Unified Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1510] border border-[#d4af37]/40 text-[#f5efe6] text-xs font-cinzel font-semibold tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#e5c158]" />
            {x.badge}
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-black text-[#fbf6ec]">
            {x.title}
          </h2>
          <p className="text-[#d8c29d] text-base sm:text-lg leading-relaxed font-sans">
            {x.intro}
          </p>
        </div>

        {/* Part 1: Gameplay Mechanics */}
        <div className="mb-20">
          <GameplayMechanics />
        </div>

        {/* Part 2: Book of Wisdom (Quizz / Knowledge) */}
        <div className="mb-20">
          <BookOfWisdom />
        </div>

        {/* Part 3: Parent-child dialogue */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#15101a] to-[#0c0a10] border border-[#d4af37]/40 p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-5">
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#fbf6ec]">
                {x.talkTitle}
              </h3>
              <p className="text-[#d8c29d] text-base leading-relaxed">
                {x.talkText}
              </p>
              <ul className="space-y-3 mt-4">
                <li className="flex items-center gap-3 text-sm text-[#e8dac1]">
                  <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{x.point1}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-[#e8dac1]">
                  <Shield className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{x.point2}</span>
                </li>
              </ul>
            </div>
            
            <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden border border-[#d4af37]/30 relative group shadow-2xl">
               <img
                 src="/game-assets/chambre.jpg" 
                 alt={x.alt}
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                 onError={(e) => { (e.target as HTMLImageElement).src = '/game-assets/chambre.jpg'; }}
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                 <span className="font-cinzel text-sm font-bold text-[#ffd700]">{x.caption}</span>
               </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
