import React from 'react';
import { Feather, Compass, ScrollText, Backpack, User } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';
import { gameTranslations } from '../i18n/gameTranslations';

export type TabType = 'adventure' | 'travel' | 'quests' | 'inventory' | 'profile' | 'home';

interface BottomNavBarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  unreadQuestsCount?: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onSelectTab,
  unreadQuestsCount = 0
}) => {
  const { language, isRtl } = useLanguage();
  const t = gameTranslations[language]?.nav || gameTranslations.fr.nav;

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode; badge?: number }> = [
    {
      id: 'adventure',
      label: t.adventure,
      icon: <Feather className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'travel',
      label: t.map,
      icon: <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'quests',
      label: t.quests,
      icon: <ScrollText className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: unreadQuestsCount
    },
    {
      id: 'inventory',
      label: t.inventory,
      icon: <Backpack className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'profile',
      label: t.profile,
      icon: <User className="w-4 h-4 sm:w-5 sm:h-5" />
    }
  ];

  return (
    <nav
      dir={isRtl ? 'rtl' : 'ltr'}
      className="w-full shrink-0 sticky bottom-0 wood-nav-bar px-1 sm:px-3 py-1 sm:py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around z-40 select-none"
    >
      <div className="w-full max-w-xl mx-auto flex items-center justify-around gap-0.5 sm:gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundManager.playSelect();
                onSelectTab(tab.id);
              }}
              className={`flex flex-col items-center justify-center py-1 px-1 sm:px-3 min-h-[44px] rounded-lg transition-all relative cursor-pointer min-w-[48px] xs:min-w-[54px] sm:min-w-[64px] flex-1 max-w-[85px] ${
                isActive
                  ? 'wood-nav-tab-active -translate-y-0.5'
                  : 'text-amber-200/80 hover:text-amber-100 hover:bg-white/10'
              }`}
            >
              <div className={`relative ${isActive ? 'text-[#2b1404]' : 'text-amber-200/80'}`}>
                {tab.icon}
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1 -right-2 bg-[#d97c27] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#2c1606] animate-pulse">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span
                className={`text-[10.5px] sm:text-[11px] font-bold mt-0.5 font-pixel tracking-tight sm:tracking-normal ${
                  isActive ? 'text-[#2b1404]' : 'text-amber-100/85'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};


