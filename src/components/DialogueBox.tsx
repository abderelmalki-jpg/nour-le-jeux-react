import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Beat, DialogueChoice, CharacterTraits } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { NarrativeActorStage } from './NarrativeActorStage';
import { ArrowRight, CornerDownLeft, FastForward, Lock, Sparkles, X, Volume2, VolumeX, RotateCcw, Crown, ExternalLink, SkipForward } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { speechManager, isSilentSpeaker } from '../utils/speech';
import { CustomAssetsConfig } from '../utils/assets';
import { openStripeCheckout } from '../utils/stripe';
import { useLanguage } from '../context/LanguageContext';
import { waswasMessage } from '../utils/waswasMessages';
import { useTheme } from '../context/ThemeContext';
import { gameTranslations } from '../i18n/gameTranslations';
import { TRAIT_CONFIG, getPersonalityProfile } from '../utils/characterTraits';
import { UI_EXTRAS, VIGNETTE_TRANSLATIONS } from '../i18n/uiExtras';
import { getLocalizedBeatText, getLocalizedChoiceLabel, getLocalizedVariantText, getLocalizedChoiceBadge } from '../utils/narrativeI18n';

interface DialogueBoxProps {
  beat: Beat;
  onNext: () => void;
  onSelectChoice?: (choice: DialogueChoice) => void;
  customAssets?: CustomAssetsConfig;
  waswasToast?: { amount: number; reason?: string; isNegative?: boolean } | null;
  traits?: CharacterTraits;
  narrativeFlags?: Record<string, boolean | string | number>;
  showSkipSeen?: boolean;
  onSkipSeen?: () => void;
  onOpenSupport?: () => void;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  beat,
  onNext,
  onSelectChoice,
  customAssets,
  waswasToast,
  traits,
  narrativeFlags,
  showSkipSeen,
  onSkipSeen,
  onOpenSupport
}) => {
  const { language, isRtl } = useLanguage();
  const { isParchment } = useTheme();
  const gameUI = gameTranslations[language] || gameTranslations.fr;
  const [displayedText, setDisplayedText] = useState('');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lockedChoicePopup, setLockedChoicePopup] = useState<{
    title: string;
    message: string;
    isStripePromo?: boolean;
    stripeUrl?: string;
    originalPrice?: string;
    promoPrice?: string;
    discountRate?: string;
  } | null>(null);
  const [isTyping, setIsTyping] = useState(true);
  const textRef = useRef<string>('');
  const typingIntervalRef = useRef<any>(null);

  // Dynamic character profile & dominant trait calculation
  const dominantTrait = traits
    ? ((Object.keys(traits) as (keyof CharacterTraits)[]).sort(
        (a, b) => (traits[b] || 0) - (traits[a] || 0)
      )[0] || 'discipline')
    : 'discipline';

  const personalityProfile = traits ? getPersonalityProfile(traits) : null;
  const archetypeTitle = personalityProfile?.title.toLowerCase() || '';
  const archetypeKey = archetypeTitle.includes('persévérant')
    ? 'perseverant'
    : archetypeTitle.includes('pacificateur')
    ? 'pacificateur'
    : archetypeTitle.includes('sage')
    ? 'sage'
    : archetypeTitle.includes('dynamique')
    ? 'dynamique'
    : archetypeTitle.includes('patient')
    ? 'patient'
    : archetypeTitle.includes('méthodique')
    ? 'methodique'
    : archetypeTitle.includes('serviteur')
    ? 'serviteur'
    : archetypeTitle.includes('méditant')
    ? 'meditant'
    : archetypeTitle.includes('résilient')
    ? 'resilient'
    : 'equilibre';

  let fullText = getLocalizedBeatText(beat, language);
  let fullArabicText = beat.arabicText;

  if (beat.adaptiveVariants && beat.adaptiveVariants.length > 0) {
    // 1. Matched by requiredFlag + dominantTrait
    let matched = beat.adaptiveVariants.find((v) => {
      if (!v.requiredFlag || !narrativeFlags) return false;
      const flagVal = narrativeFlags[v.requiredFlag];
      const flagMatches = v.requiredFlagValue !== undefined ? flagVal === v.requiredFlagValue : Boolean(flagVal);
      return flagMatches && v.dominantTrait === dominantTrait;
    });

    // 2. Matched by requiredFlag alone (with optional requiredFlagValue)
    if (!matched) {
      matched = beat.adaptiveVariants.find((v) => {
        if (!v.requiredFlag || !narrativeFlags) return false;
        const flagVal = narrativeFlags[v.requiredFlag];
        const flagMatches = v.requiredFlagValue !== undefined ? flagVal === v.requiredFlagValue : Boolean(flagVal);
        return flagMatches && !v.dominantTrait && !v.archetype;
      });
    }

    // 3. Matched by archetype (e.g. perseverant, pacificateur, sage, dynamique, etc.)
    if (!matched) {
      matched = beat.adaptiveVariants.find((v) => v.archetype && (v.archetype === archetypeKey || archetypeTitle.includes(v.archetype)));
    }

    // 4. Matched by dominantTrait alone
    if (!matched) {
      matched = beat.adaptiveVariants.find((v) => v.dominantTrait && v.dominantTrait === dominantTrait && !v.requiredFlag && !v.archetype);
    }

    if (matched) {
      fullText = getLocalizedVariantText(beat.id, beat.adaptiveVariants.indexOf(matched), matched.text, language);
      if (matched.arabicText) fullArabicText = matched.arabicText;
    }
  }

  const rawVignette =
    (beat.adaptiveVariants &&
      beat.adaptiveVariants.length > 0 &&
      beat.adaptiveVariants.find((v) => {
        if (!v.requiredFlag || !narrativeFlags) return false;
        const flagVal = narrativeFlags[v.requiredFlag];
        return v.requiredFlagValue !== undefined ? flagVal === v.requiredFlagValue : Boolean(flagVal);
      })?.actionVignette) ||
    beat.actionVignette;
  const activeVignette = rawVignette
    ? { ...rawVignette, ...(VIGNETTE_TRANSLATIONS[rawVignette.title]?.[language] ?? {}) }
    : rawVignette;

  const isWaswas = beat.speaker === 'waswas' || beat.speaker === 'grand_waswas';
  const isSilent = isSilentSpeaker(beat.speaker);

  // Accessible Speech Synthesis State
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(speechManager.isVoiceEnabled());
  const [isSpeaking, setIsSpeaking] = useState(speechManager.getIsSpeaking());

  useEffect(() => {
    const unsubSpeaking = speechManager.onSpeakingChange((speaking) => {
      setIsSpeaking(speaking);
    });
    const unsubState = speechManager.onStateChange((enabled) => {
      setIsVoiceEnabled(enabled);
    });
    return () => {
      unsubSpeaking();
      unsubState();
    };
  }, []);

  // Floating Waswâs info badge directly in the middle above the dialogue
  const [activeWaswasImpact, setActiveWaswasImpact] = useState<{
    amount: number;
    reason?: string;
    isNegative: boolean;
  } | null>(null);

  useEffect(() => {
    if (typeof beat.waswasXpAmount === 'number' && beat.waswasXpAmount !== 0) {
      const isNeg = beat.waswasXpAmount < 0;
      setActiveWaswasImpact({
        amount: Math.abs(beat.waswasXpAmount),
        reason: beat.waswasReason || waswasMessage(language, isNeg ? 'beatLoss' : 'beatGain'),
        isNegative: isNeg
      });
    } else if (waswasToast) {
      setActiveWaswasImpact({
        amount: waswasToast.amount,
        reason: waswasToast.reason,
        isNegative: !!waswasToast.isNegative
      });
    } else {
      setActiveWaswasImpact(null);
    }
  }, [beat.id, beat.waswasXpAmount, beat.waswasReason, waswasToast, language]);

  useEffect(() => {
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }
    setDisplayedText('');
    setSelectedChoiceId(null);
    setIsTyping(true);
    textRef.current = fullText;

    // Trigger vocal narration if enabled (hybrid MP3 + native TTS fallback)
    if (speechManager.isVoiceEnabled()) {
      speechManager.speakBeat({
        id: beat.id,
        speaker: beat.speaker,
        text: fullText,
        lang: language
      });
    }

    let index = 0;
    const speed = 18; // ms per char

    // Fast typing effect
    typingIntervalRef.current = setInterval(() => {
      index += 1;
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        if (index % 4 === 0) {
          soundManager.playDialogueClick();
        }
      } else {
        setIsTyping(false);
        if (typingIntervalRef.current) {
          clearInterval(typingIntervalRef.current);
          typingIntervalRef.current = null;
        }
      }
    }, speed);

    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
      speechManager.stop();
    };
  }, [beat.id, fullText, beat.speaker]);

  const handleSkipOrNext = () => {
    // Proactively unlock HTML5 Audio Context on user gesture
    speechManager.unlock();

    if (isTyping) {
      // Instant reveal & stop interval immediately so it doesn't overwrite text
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
      setDisplayedText(fullText);
      setIsTyping(false);
    } else {
      const hasChoices = beat.choices && beat.choices.length > 0;
      if (!hasChoices) {
        soundManager.playDialogueClick();
        speechManager.stop();
        setActiveWaswasImpact(null);
        onNext();
      }
    }
  };

  const getSpeakerTitle = () => {
    if (beat.isPontDeNour) {
      return gameUI.dialogue.pontDeNourBadge;
    }
    switch (beat.speaker) {
      case 'personnage':
        return gameUI.dialogue.speakerOthman.toUpperCase();
      case 'noura':
        return gameUI.dialogue.speakerNoura.toUpperCase();
      case 'waswas':
        return gameUI.dialogue.speakerWaswas.toUpperCase();
      case 'grand_waswas':
        return ('GRAND ' + gameUI.dialogue.speakerWaswas).toUpperCase();
      case 'jeune':
        return gameUI.dialogue.speakerYouth.toUpperCase();
      case 'enfant':
        return gameUI.dialogue.speakerChild.toUpperCase();
      case 'marchand':
        return gameUI.dialogue.speakerMerchant.toUpperCase();
      case 'apothicaire':
        return language === 'ar' ? 'العَشَّابَةُ' : language === 'en' ? 'HERBALIST' : 'L’HERBORISTE';
      case 'attelle':
        return language === 'ar' ? 'الرَّفِيقُ' : language === 'en' ? 'COMPANION' : 'LE COMPAGNON';
      case 'artisan':
        return language === 'ar' ? 'الحِرَفِيُّ' : language === 'en' ? 'CRAFTSMAN' : 'L’ARTISAN';
      case 'villageoise':
        return language === 'ar' ? 'القَرَوِيَّةُ' : language === 'en' ? 'VILLAGE WOMAN' : 'LA VILLAGEOISE';
      case 'pere':
        return language === 'ar' ? 'الْأَبُ' : language === 'en' ? 'FATHER' : 'LE PÈRE';
      case 'grand_pere':
        return language === 'ar' ? 'الْجَدُّ' : language === 'en' ? 'GRANDFATHER' : 'GRAND-PÈRE';
      case 'narration':
        return gameUI.dialogue.speakerSage.toUpperCase();
      default:
        return gameUI.dialogue.speakerNarration.toUpperCase();
    }
  };

  const getSpeakerTagStyle = () => {
    if (isParchment) {
      if (beat.isPontDeNour) {
        return 'bg-[#2d6a4f] text-emerald-100 border-emerald-500 shadow-md font-bold';
      }
      switch (beat.speaker) {
        case 'personnage':
          return 'bg-[#193b68] text-sky-100 border-sky-300 shadow-md font-bold';
        case 'noura':
          return 'bg-[#1b4d3e] text-emerald-100 border-emerald-300 shadow-md font-bold';
        case 'waswas':
        case 'grand_waswas':
          return 'bg-[#4a154b] text-fuchsia-100 border-fuchsia-300 shadow-md font-bold';
        case 'jeune':
          return 'bg-[#5c3a21] text-amber-100 border-amber-300 shadow-md font-bold';
        case 'enfant':
          return 'bg-[#0e4d64] text-cyan-100 border-cyan-300 shadow-md font-bold';
        case 'marchand':
          return 'bg-[#6a2b10] text-amber-100 border-amber-300 shadow-md font-bold';
        case 'narration':
          return 'bg-[#4a2e12] text-amber-200 border-amber-300 shadow-md font-bold';
        default:
          return 'bg-[#3b2a1a] text-amber-100 border-amber-300 shadow-md font-bold';
      }
    }
    if (beat.isPontDeNour) {
      return 'bg-emerald-950/80 text-emerald-200 border-emerald-400/70 shadow-[0_0_14px_rgba(82,183,136,0.4)]';
    }
    switch (beat.speaker) {
      case 'personnage':
        return 'bg-[#0e2a47]/85 text-sky-200 border-sky-400/70 shadow-md';
      case 'noura':
        return 'bg-[#0f3822]/85 text-emerald-200 border-emerald-400/70 shadow-md';
      case 'waswas':
      case 'grand_waswas':
        return 'bg-[#3b1248]/85 text-fuchsia-200 border-fuchsia-500/70 shadow-md';
      case 'jeune':
        return 'bg-[#3d2614]/85 text-amber-100 border-amber-500/60 shadow-md';
      case 'enfant':
        return 'bg-[#0e3b4a]/85 text-cyan-200 border-cyan-400/70 shadow-[0_0_10px_rgba(14,116,144,0.35)]';
      case 'marchand':
        return 'bg-[#4a1c0d]/85 text-amber-200 border-amber-500/70 shadow-[0_0_10px_rgba(234,88,12,0.35)]';
      case 'narration':
        return 'bg-[#2b1708]/85 text-amber-300 border-amber-500/60 shadow-[0_0_10px_rgba(217,124,39,0.35)]';
      default:
        return 'bg-black/75 text-amber-200 border-amber-500/50 shadow-md';
    }
  };

  const [cursorIndex, setCursorIndex] = useState(0);

  // Reset cursor to 0 when new choices appear
  useEffect(() => {
    setCursorIndex(0);
  }, [beat.id, beat.choices]);

  // Réponses longues : signaler qu'il reste du texte ou des choix à faire défiler
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);
  const checkMoreBelow = () => {
    const el = scrollRef.current;
    if (el) setHasMoreBelow(el.scrollHeight - el.clientHeight - el.scrollTop > 6);
  };
  useEffect(() => {
    checkMoreBelow();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(checkMoreBelow);
    observer.observe(el);
    return () => observer.disconnect();
  }, [beat.id, isTyping, displayedText]);

  // Arabe en vertical : la réplique est agrandie jusqu'à remplir sa tuile
  const lineRef = useRef<HTMLDivElement>(null);
  const fillTile = isRtl && !beat.choices?.length;
  useLayoutEffect(() => {
    const box = scrollRef.current;
    const line = lineRef.current;
    if (!box || !line) return;
    const fit = () => {
      line.style.fontSize = '';
      if (!fillTile || !box.closest('.story-b') || !window.matchMedia('(orientation: portrait)').matches) return;
      let min = 19; // px ; en dessous on préfère faire défiler
      let max = 40;
      while (min < max) {
        const size = Math.ceil((min + max) / 2);
        line.style.fontSize = `${size}px`;
        if (box.scrollHeight <= box.clientHeight + 1) min = size;
        else max = size - 1;
      }
      line.style.fontSize = `${min}px`;
      checkMoreBelow();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    // la police arabe peut arriver après le premier calcul
    document.fonts?.addEventListener('loadingdone', fit);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', fit);
    };
  }, [beat.id, fullText, fillTile]);

  // Keyboard navigation for Zelda-style choices (Arrow Up, Arrow Down, Enter, Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if modal popup is active
      if (lockedChoicePopup) return;

      if (isTyping) {
        if (e.key === ' ' || e.key === 'Enter') {
          handleSkipOrNext();
        }
        return;
      }

      const choices = beat.choices || [];
      if (choices.length > 0) {
        if (e.key === 'ArrowUp' || e.key === 'Up') {
          e.preventDefault();
          soundManager.playDialogueClick();
          setCursorIndex((prev) => (prev > 0 ? prev - 1 : choices.length - 1));
        } else if (e.key === 'ArrowDown' || e.key === 'Down') {
          e.preventDefault();
          soundManager.playDialogueClick();
          setCursorIndex((prev) => (prev < choices.length - 1 ? prev + 1 : 0));
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const targetChoice = choices[cursorIndex];
          if (targetChoice) {
            if (targetChoice.disabled) {
              soundManager.playDialogueClick();
              setLockedChoicePopup({
                title: targetChoice.badge || 'Pack Fondateur',
                message:
                  targetChoice.disabledReason ||
                  "Débloquez immédiatement les Chapitres 2 & 3 pour vivre la suite de l'aventure et soutenir ce projet sans publicité !",
                isStripePromo: targetChoice.isStripePromo,
                stripeUrl: targetChoice.stripeUrl,
                originalPrice: targetChoice.originalPrice,
                promoPrice: targetChoice.promoPrice,
                discountRate: targetChoice.discountRate
              });
            } else {
              setSelectedChoiceId(targetChoice.id);
              soundManager.playSelect();
              setTimeout(() => {
                if (onSelectChoice) onSelectChoice(targetChoice);
              }, 350);
            }
          }
        }
      } else {
        if (e.key === ' ' || e.key === 'Enter') {
          handleSkipOrNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTyping, beat.choices, cursorIndex, onSelectChoice, lockedChoicePopup]);

  return (
    <div className={`dialogue-root w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto px-2 sm:px-4 md:px-6 z-30 select-none flex flex-col items-center ${isWaswas && isTyping ? 'animate-screen-rumble' : ''}`}>
      {/* Dynamic Grand Character Sprite / Actor on Stage (standing tall behind the dialogue box) */}
      <div className="actor-stage contents">
      <NarrativeActorStage
        speaker={beat.speaker}
        emotion={beat.emotion}
        isTyping={isTyping}
        customAssets={customAssets}
      />
      </div>

      <div
        onClick={
          isTyping
            ? handleSkipOrNext
            : (!beat.choices || beat.choices.length === 0)
            ? handleSkipOrNext
            : undefined
        }
        className={`dialogue-card w-full relative z-20 border-3 ${
          beat.isPontDeNour
            ? 'bg-[#f4faef] border-emerald-700 shadow-[0_6px_0_#1b4332] text-[#1b3d2b]'
            : 'bg-[#fbf7ee]/95 backdrop-blur-md border-[#3c2311] shadow-[0_6px_0_#241407] text-[#3c2311]'
        } rounded-2xl sm:rounded-3xl pt-3.5 pb-2.5 px-3.5 sm:pt-5 sm:pb-4 sm:px-5 transition-all duration-200 cursor-pointer group`}
      >
        {/* Floating Waswâs Info Banner in purple directly above the dialogue box */}
        {activeWaswasImpact && (
          <div className="absolute -top-10 sm:-top-12 left-1/2 -translate-x-1/2 z-40 pointer-events-none animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-300 max-w-[94vw] sm:max-w-md w-auto">
            <div
              className={`px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full border-2 shadow-2xl flex items-center gap-2 whitespace-nowrap ${
                !activeWaswasImpact.isNegative
                  ? 'bg-[#2b083d]/90 border-fuchsia-400 text-fuchsia-100 shadow-[0_0_24px_rgba(217,70,239,0.7)] ring-2 ring-fuchsia-400/40'
                  : 'bg-[#042f24]/90 border-emerald-400 text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.7)] ring-2 ring-emerald-400/40'
              }`}
            >
              <span className="text-xs sm:text-sm shrink-0">
                {!activeWaswasImpact.isNegative ? '🌑' : '✨'}
              </span>
              <span className="text-[11px] sm:text-xs font-black font-mono tracking-wide shrink-0">
                {!activeWaswasImpact.isNegative
                  ? `+${activeWaswasImpact.amount} ${language === 'ar' ? 'وسواس' : language === 'en' ? 'Doubt' : 'Doute'}`
                  : `-${activeWaswasImpact.amount} ${language === 'ar' ? 'وسواس' : language === 'en' ? 'Doubt' : 'Doute'}`}
              </span>
              {activeWaswasImpact.reason && (
                <>
                  <span className="opacity-40 text-xs shrink-0">•</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold truncate max-w-[180px] xs:max-w-[240px] sm:max-w-[320px]">
                    {activeWaswasImpact.reason}
                  </span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Floating Name Banner Plaque */}
        {beat.speaker && beat.speaker !== 'system' && (
          <div className="dialogue-name absolute -top-3.5 sm:-top-4.5 left-3 sm:left-6 z-30 flex items-center">
            <div
              className={`px-3 sm:px-5 py-0.5 sm:py-1 rounded-t-lg sm:rounded-t-xl rounded-br-xl sm:rounded-br-2xl border shadow-[0_4px_12px_rgba(0,0,0,0.6)] flex items-center gap-1.5 ${getSpeakerTagStyle()}`}
              style={{
                clipPath: 'polygon(0% 0%, 92% 0%, 100% 100%, 0% 100%)'
              }}
            >
              <span className="text-[10px] sm:text-xs md:text-sm font-bold tracking-widest font-cinzel drop-shadow-md uppercase">
                {getSpeakerTitle()}
              </span>
            </div>
          </div>
        )}

        <div ref={scrollRef} onScroll={checkMoreBelow} className="dialogue-scroll flex flex-col gap-2 max-h-[48dvh] sm:max-h-[54dvh] overflow-y-auto pr-0.5 custom-scrollbar">
          <div className={`dialogue-row flex items-start sm:items-stretch gap-2.5 sm:gap-4 shrink-0 ${beat.choices && beat.choices.length > 0 ? 'with-choices' : ''} ${(beat.choices?.length ?? 0) > 3 ? 'many-choices' : ''}`}>
            {/* Incrusted Speaker Avatar / Portrait Medallion (hidden on narrow mobile during choices to give full width) */}
            {beat.speaker && beat.speaker !== 'system' && (
              <div
                className={`dialogue-portrait flex-col items-center justify-start sm:justify-center pt-0.5 sm:pt-0 shrink-0 ${
                  beat.choices && beat.choices.length > 0 ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="relative p-0.5 sm:p-1 rounded-xl sm:rounded-2xl bg-black/35 border border-amber-500/40 shadow-[0_4px_12px_rgba(0,0,0,0.5)] flex items-center justify-center">
                  <CharacterAvatar
                    speaker={beat.speaker}
                    emotion={beat.emotion}
                    size="md"
                    customAssets={customAssets}
                  />
                  {/* Decorative corner accent */}
                  <div className="absolute -bottom-1 -right-1 w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#d97c27] border border-amber-300/80 rotate-45 rounded-xs" />
                </div>
              </div>
            )}

            {/* Dialogue Header Controls + Text Column */}
            <div className="dialogue-column flex-1 min-w-0 flex flex-col gap-1.5 sm:gap-2">
              {/* Top Bar inside box: Voice narration toggle, replay & skip button */}
              <div className="flex items-center justify-end flex-wrap min-h-[20px] sm:min-h-[24px] gap-1.5 sm:gap-2 shrink-0">
              {/* Skip already-read replies (returning players) */}
              {showSkipSeen && onSkipSeen && (beat.type === 'dialogue' || beat.type === 'memory_fragments') && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSkipSeen();
                  }}
                  className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-300 hover:text-white transition-colors px-2 py-0.5 rounded-lg bg-black/40 border border-emerald-500/40 shadow-xs cursor-pointer"
                  title="Passer les répliques déjà lues jusqu'au prochain moment interactif"
                  aria-label="Passer les répliques déjà lues"
                >
                  <SkipForward className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  {language === 'ar' ? 'تخطّي المقروء' : language === 'en' ? 'Skip seen' : 'Déjà lues'}
                </button>
              )}

              {/* Voice toggle & replay buttons (masqués quand la réplique n'a pas de fichier audio) */}
              {speechManager.hasVoiceForBeat({ id: beat.id, speaker: beat.speaker, lang: language }) && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const newState = speechManager.toggleVoice();
                      setIsVoiceEnabled(newState);
                      if (newState) {
                        speechManager.speakBeat({ id: beat.id, speaker: beat.speaker, text: fullText, lang: language }, { force: true });
                      } else {
                        speechManager.stop();
                      }
                    }}
                    className={`flex items-center gap-1 text-[9px] sm:text-[10px] font-bold transition-all px-2 py-0.5 rounded-lg border shadow-xs cursor-pointer ${
                      isVoiceEnabled
                        ? 'bg-[#0f2d1e]/90 text-[#6ee7b7] border-[#059669] ring-1 ring-[#10b981]/40 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                        : 'bg-red-950/70 text-red-300 border-red-500/50 hover:bg-red-900/80 shadow-[0_0_8px_rgba(239,68,68,0.3)]'
                    }`}
                    title={isVoiceEnabled ? "Désactiver la lecture vocale" : "Cliquer pour activer la lecture vocale"}
                    aria-label={isVoiceEnabled ? "Désactiver la voix" : "Activer la voix"}
                  >
                    {isVoiceEnabled ? (
                      <>
                        <Volume2 className={`w-3 h-3 text-[#34d399] ${isSpeaking ? 'animate-pulse' : ''}`} />
                        <span>{(UI_EXTRAS[language] || UI_EXTRAS.fr).voiceOn}</span>
                        {isSpeaking && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-ping" />
                        )}
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3 h-3 text-red-400" />
                        <span className="text-red-300 font-extrabold">
                          {language === 'ar' ? 'الصوت مكتوم' : language === 'en' ? 'Voice Muted' : 'Voix Coupée (Activer)'}
                        </span>
                      </>
                    )}
                  </button>

                  {!isSilent && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speechManager.setVoiceEnabled(true);
                        setIsVoiceEnabled(true);
                        speechManager.speakBeat({ id: beat.id, speaker: beat.speaker, text: fullText, lang: language }, { force: true });
                      }}
                      className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-[#fde68a] hover:text-white transition-colors px-1.5 py-0.5 rounded-lg bg-[#3a2312] border border-[#5c3a21] shadow-xs cursor-pointer"
                      title="Réécouter la réplique"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span className="hidden xs:inline">
                        {language === 'ar' ? 'إعادة' : language === 'en' ? 'Replay' : 'Réécouter'}
                      </span>
                    </button>
                  )}
                </>
              )}

              {/* Skip typewriter button */}
              {isTyping && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDisplayedText(fullText);
                    setIsTyping(false);
                  }}
                  className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-[#fde68a] hover:text-white transition-colors px-2 py-0.5 rounded-lg bg-[#3a2312] border border-[#5c3a21] shadow-xs cursor-pointer"
                >
                  <FastForward className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  {language === 'ar' ? 'تخطّي' : language === 'en' ? 'Skip' : 'Passer'}
                </button>
              )}
            </div>

            {/* Visual Action Vignette Card */}
            {activeVignette && (
              <div
                className={`my-1.5 p-2 sm:p-2.5 rounded-xl border flex items-center gap-2.5 sm:gap-3.5 backdrop-blur-md shadow-lg animate-in fade-in zoom-in-95 duration-300 ${
                  activeVignette.glowColor === 'emerald'
                    ? 'bg-emerald-950/85 border-emerald-500/70 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.35)]'
                    : activeVignette.glowColor === 'cyan'
                    ? 'bg-cyan-950/85 border-cyan-500/70 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                    : activeVignette.glowColor === 'purple'
                    ? 'bg-purple-950/85 border-purple-500/70 text-purple-100 shadow-[0_0_16px_rgba(168,85,247,0.35)]'
                    : activeVignette.glowColor === 'blue'
                    ? 'bg-blue-950/85 border-blue-500/70 text-blue-100 shadow-[0_0_16px_rgba(59,130,246,0.35)]'
                    : 'bg-amber-950/85 border-amber-500/70 text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                }`}
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-black/60 border border-white/25 flex items-center justify-center text-xl sm:text-2xl shrink-0 shadow-inner">
                  {activeVignette.icon}
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider font-cinzel px-1.5 py-0.5 rounded bg-black/50 border border-white/15">
                      {activeVignette.badge}
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-cinzel tracking-wide truncate">
                      {activeVignette.title}
                    </span>
                  </div>
                  {activeVignette.description && (
                    <span className="text-[10px] sm:text-[11px] opacity-90 mt-0.5 line-clamp-2">
                      {activeVignette.description}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Arabic Script callout if present — always high-contrast deep amber/brown on the light parchment dialogue box */}
            {fullArabicText && (
              <div className="arabic-callout shrink-0 py-1.5 px-2.5 border-r-3 border-[#b45309] bg-[#f4ead5]/70 rounded-l-lg text-right font-amiri text-base sm:text-lg md:text-xl font-bold tracking-wide dir-rtl my-0.5 text-[#5c2d0c] leading-relaxed">
                {fullArabicText}
              </div>
            )}

            {/* Main Dialogue Text lines — framed with a golden border when presenting a choice question */}
            <div
              ref={lineRef}
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`dialogue-text shrink-0 whitespace-pre-line break-words text-[#3c2311] ${
                beat.choices && beat.choices.length > 0
                  ? `bg-[#fdf7e7] border-2 border-[#c89238] rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_2px_10px_rgba(180,120,30,0.12)] font-black ${isRtl ? 'font-cinzel' : 'font-read'}`
                  : `min-h-[32px] sm:min-h-[44px] ${isRtl ? 'font-pixel font-bold' : 'font-read font-semibold'}`
              } ${
                isRtl
                  ? 'font-amiri text-base sm:text-lg md:text-xl leading-[1.9] text-right'
                  : beat.choices && beat.choices.length > 0
                    ? 'text-[13px] sm:text-base md:text-[17px] leading-snug text-center'
                    : 'text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed'
              }`}
            >
              {displayedText}
              {isTyping && (
                <span className="inline-block w-1.5 sm:w-2 h-3 sm:h-3.5 ml-1 bg-[#d97c27] animate-pulse align-middle shadow-[0_0_8px_#d97c27]" />
              )}
              {isTyping && (
                <span className="invisible" aria-hidden="true">{fullText.slice(displayedText.length)}</span>
              )}
            </div>

            {/* Click to continue prompt - Style Evoland indicateur ▶ */}
            {(!beat.choices || beat.choices.length === 0) && (
              <div className={`dialogue-next shrink-0 flex justify-end items-center gap-1.5 text-xs font-read font-bold pt-1 select-none text-[#3c2311] ${isTyping ? 'invisible' : 'animate-pulse'}`}>
                <span>{(UI_EXTRAS[language] || UI_EXTRAS.fr).next}</span>
                <span className="text-sm font-black text-[#3c2311]">▶</span>
              </div>
            )}
            </div>
          </div>

          {/* Full-width Clean Choice Tiles below the Avatar+Text row so mobile gets 100% horizontal space */}
          {beat.choices && beat.choices.length > 0 && !isTyping && (
            <div className="choices-wrap shrink-0 mt-1 flex flex-col gap-2 animate-in fade-in duration-300 w-full">
                {selectedChoiceId && (
                  <div className="flex justify-end">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-emerald-700 text-white border border-emerald-800 shadow-xs">
                      {language === 'ar' ? 'تَمَّ الِاخْتِيَارُ ✓' : language === 'en' ? 'Selected ✓' : 'Choix validé ✓'}
                    </span>
                  </div>
                )}

                {/* Vertical Stacked Clean Choice Tiles */}
                <div className="dialogue-choices flex flex-col gap-2">
                  {beat.choices.map((choice, idx) => {
                    const isSelected = selectedChoiceId === choice.id;
                    const isCursorActive = cursorIndex === idx;
                    const isStripeDisabled = choice.disabled;
                    const rawLabel = getLocalizedChoiceLabel(choice, language);
                    const cleanLabel = rawLabel
                      .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '')
                      .replace(/\s{2,}/g, ' ')
                      .trim();

                    if (isStripeDisabled) {
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onMouseEnter={() => setCursorIndex(idx)}
                          onClick={(e) => {
                            e.stopPropagation();
                            soundManager.playDialogueClick();
                            setLockedChoicePopup({
                              title: choice.badge || 'Pack Fondateur',
                              message:
                                choice.disabledReason ||
                                "Débloquez immédiatement les Chapitres 2 & 3 pour vivre la suite de l'aventure et soutenir ce projet sans publicité !",
                              isStripePromo: choice.isStripePromo,
                              stripeUrl: choice.stripeUrl,
                              originalPrice: choice.originalPrice,
                              promoPrice: choice.promoPrice,
                              discountRate: choice.discountRate
                            });
                          }}
                          className={`flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition-all cursor-pointer text-start relative ${
                            isCursorActive
                              ? 'bg-[#f4e6c8] border-[#c89238] text-[#3c2311] shadow-sm font-bold'
                              : 'bg-[#f7efe0] border-[#d4b886] text-[#4a3525] hover:bg-[#f2e5cb]'
                          }`}
                        >
                          <span className={`text-xs sm:text-sm font-semibold leading-snug line-clamp-2 ${isRtl ? 'font-amiri text-base' : ''}`}>
                            {cleanLabel}
                          </span>
                          <div className="flex items-center gap-2 shrink-0 ms-2">
                            {getLocalizedChoiceBadge(choice, language) && (
                              <span className="text-[9px] font-black px-2 py-0.5 rounded-md bg-[#dc2626] text-white font-cinzel shadow-xs">
                                {getLocalizedChoiceBadge(choice, language)}
                              </span>
                            )}
                            <Lock className="w-3.5 h-3.5 shrink-0 text-amber-800" />
                          </div>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={choice.id}
                        data-actif={isSelected || isCursorActive}
                        disabled={selectedChoiceId !== null}
                        onMouseEnter={() => setCursorIndex(idx)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedChoiceId(choice.id);
                          soundManager.playSelect();
                          setTimeout(() => {
                            if (onSelectChoice) onSelectChoice(choice);
                          }, 350);
                        }}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 transition-all cursor-pointer text-start relative ${
                          isSelected
                            ? 'bg-emerald-50 border-emerald-600 text-[#1b4332] shadow-[0_3px_0_#1b4332] scale-[1.01]'
                            : isCursorActive
                            ? 'bg-[#fffaf0] border-[#d97c27] text-[#2b180b] shadow-[0_3px_0_#b8651b] -translate-y-0.5'
                            : 'bg-[#fdf8ee] hover:bg-[#fffdf7] border-[#d4b47a] hover:border-[#d97c27] text-[#3a2312] shadow-[0_2px_0_rgba(58,35,18,0.22)]'
                        }`}
                      >
                        <span
                          className={`leading-snug flex-1 ${
                            isRtl
                              ? 'font-amiri text-base sm:text-lg font-bold text-right'
                              : 'font-read text-xs sm:text-sm md:text-[15px] font-semibold'
                          }`}
                        >
                          {cleanLabel}
                        </span>

                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isRtl ? 'rotate-180' : ''
                          } ${
                            isSelected
                              ? 'text-emerald-700'
                              : isCursorActive
                              ? 'text-[#d97c27]'
                              : 'text-[#b08d57] opacity-75'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
        </div>
        {hasMoreBelow && (
          <div className="dialogue-more" aria-hidden="true">▼</div>
        )}
      </div>

      {/* Friendly Locked Choice Modal / Stripe Launch Promo */}
      {lockedChoicePopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 select-none"
          onClick={() => setLockedChoicePopup(null)}
        >
          <div
            className="w-full max-w-sm bg-[#fbf7ee] border-3 border-[#3a2312] rounded-3xl p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.85)] flex flex-col items-center gap-3.5 text-center select-none animate-in zoom-in-95 duration-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button */}
            <button
              onClick={() => {
                soundManager.playSelect();
                setLockedChoicePopup(null);
              }}
              title="Fermer"
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-[#ebdfc8] hover:bg-[#d9c7ab] text-[#3a2312] transition-colors cursor-pointer border border-[#3a2312] active:translate-y-0.5 shadow-xs"
            >
              <X className="w-4 h-4" />
            </button>

            {lockedChoicePopup.isStripePromo ? (
              <>
                {/* Header Icon */}
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-[#3a2312] flex items-center justify-center shadow-inner text-[#1a1209]">
                  <Crown className="w-7 h-7 fill-current" />
                </div>

                {/* Badge & Title */}
                <div>
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#dc2626] px-2.5 py-0.5 rounded-full border border-[#991b1b] shadow-xs animate-pulse font-cinzel">
                      {lockedChoicePopup.discountRate || '-38%'} OFFRE DE LANCEMENT
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#3a2312] font-cinzel">
                    Pack Fondateur (Chapitres 2 & 3)
                  </h3>
                </div>

                {/* Pricing Box */}
                <div className="w-full bg-[#f3ebd9] border-2 border-[#d97c27] rounded-2xl p-3 flex items-center justify-between shadow-xs">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-[#8c5a2b] block font-cinzel">
                      Tarif Promotionnel
                    </span>
                    <span className="text-[11px] text-[#5c4028] font-medium">
                      Accès illimité sans pub
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-[#8c6b4e] line-through font-bold">
                      {lockedChoicePopup.originalPrice || '7,99 €'}
                    </span>
                    <span className="text-xl font-black text-[#d97c27] font-cinzel leading-none">
                      {lockedChoicePopup.promoPrice || '4,99 €'}
                    </span>
                  </div>
                </div>

                {/* Message Body */}
                <div className="w-full bg-[#ebf5e9] border border-[#2d6a4f]/40 rounded-xl p-2.5 text-left text-[11px] text-[#1b4332] space-y-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span> <span><strong>Chapitre 2</strong> : La Maîtrise de la Colère (Le Hilm & le Marchand)</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span> <span><strong>Chapitre 3</strong> : La Patience face à l'Épreuve (L'Enfant à l'Attelle)</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span> <span>Codex complet, quêtes réelles & soutien 100% sans publicité</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="w-full flex flex-col gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSelect();
                      openStripeCheckout(
                        lockedChoicePopup.stripeUrl ||
                          'https://buy.stripe.com/test_4gM4gB7QR3ThbJlgjK3Ru01'
                      );
                    }}
                    style={{
                      backgroundColor: '#e69138',
                      backgroundImage: 'linear-gradient(135deg, #e69138 0%, #f0a04b 100%)',
                      color: '#1a1209'
                    }}
                    className="w-full py-3 px-4 rounded-2xl text-[#1a1209] font-black text-xs sm:text-sm font-cinzel border-2 border-[#3a2312] shadow-[0_3px_0_#3a2312] active:translate-y-0.5 transition-all cursor-pointer hover:brightness-105 flex items-center justify-center gap-2"
                  >
                    <span>Débloquer sur Stripe ({lockedChoicePopup.promoPrice || '4,99 €'})</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>

                  {onOpenSupport && (
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playSelect();
                        setLockedChoicePopup(null);
                        onOpenSupport();
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#2d6a4f] hover:bg-[#1b4332] text-white font-black text-xs font-cinzel border border-[#1b4332] shadow-xs active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      <span>J'ai un Code Promo (Débloquer)</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSelect();
                      setLockedChoicePopup(null);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#ebdfc8] hover:bg-[#d9c7ab] text-[#5c4028] font-bold text-xs font-cinzel border border-[#3a2312]/40 transition-colors cursor-pointer"
                  >
                    Continuer le Chapitre 1
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Standard Non-promo Locked Modal */}
                <div className="w-13 h-13 rounded-2xl bg-[#ebdfc8] border-2 border-[#3a2312] flex items-center justify-center shadow-inner text-[#d97c27]">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c5a2b] font-cinzel bg-[#ebdfc8] px-3 py-1 rounded-full border border-[#3a2312]">
                    {lockedChoicePopup.title}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#3a2312] font-cinzel mt-2">
                    Un chemin pour plus tard ! 🌿
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#5c4028] leading-relaxed font-medium bg-[#f3ebd9] p-3 rounded-2xl border border-[#d2be9f]">
                  {lockedChoicePopup.message}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSelect();
                    setLockedChoicePopup(null);
                  }}
                  style={{
                    backgroundColor: '#e69138',
                    backgroundImage: 'linear-gradient(135deg, #e69138 0%, #f0a04b 100%)',
                    color: '#1a1209'
                  }}
                  className="w-full py-3 px-4 rounded-2xl text-[#1a1209] font-black text-xs sm:text-sm font-cinzel border-2 border-[#3a2312] shadow-[0_3px_0_#3a2312] active:translate-y-0.5 transition-all cursor-pointer hover:brightness-105"
                >
                  Continuer le Chapitre 1
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
