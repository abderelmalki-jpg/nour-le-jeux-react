import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Capacitor } from '@capacitor/core';
import { useLanguage } from './context/LanguageContext';
import { recordSiteVisit, recordGameStart } from './utils/siteStats';
import { HomeScreen, type GameMode } from './components/game/HomeScreen';
import { AdventureScreen } from './components/game/AdventureScreen';
import { ThematicScreen } from './components/game/ThematicScreen';
import { QuizPlayScreen } from './components/game/QuizPlayScreen';
import { ChallengeScreen } from './components/game/ChallengeScreen';
import { PathScreen } from './components/game/PathScreen';
import { SettingsModal } from './components/game/SettingsModal';
import { SplashScreen } from './components/game/SplashScreen';
import { Onboarding } from './components/game/Onboarding';
import { DailyBonusModal } from './components/DailyBonusModal';
import { SupportModal } from './components/SupportModal';
import { soundManager } from './utils/audio';
import { applySoundPreference } from './utils/settings';
import { refreshPlusStatus } from './utils/billing';
import { resetProgression, loadStars, hasSeenOnboarding } from './utils/gamification';
import { refreshDailyReminder } from './utils/notifications';
import { WEB_ONLY_FEATURES_ENABLED } from './utils/platform';
import { DOCUMENT_TITLES } from './i18n/uiExtras';
import { RewardOverlay } from './components/game/RewardOverlay';
import { trackScreenView, trackGameStarted, trackEvent, listenRewardAnalytics } from './utils/analytics';
import type { PlayConfig, ThematicChoice } from './data/adventures';
// Chargée à la demande : les joueurs qui arrivent sur /play ne téléchargent pas le site
const LandingPage = lazy(() => import('./components/landing/LandingPage').then((m) => ({ default: m.LandingPage })));
// Quiz multijoueur : chargé seulement quand on l'ouvre
const MultiplayerModal = lazy(() => import('./features/multiplayer/MultiplayerModal'));

/**
 * NOUR — Le Quiz sur l'Adab (multijoueur familial).
 * Accueil « Bienvenue ! » et quatre modes : Mode Aventure, Défis Rapides, Quiz Thématique, Mon Parcours,
 * plus la partie en famille. Aucune image d'être vivant : uniquement des décors sans âme et des objets.
 */
export default function App() {
  const getInitialViewMode = (): 'landing' | 'game' => {
    if (typeof window === 'undefined') return 'landing';

    // 1. App native (Capacitor) -> toujours directement dans le jeu
    if (Capacitor.isNativePlatform() || window.location.protocol === 'capacitor:' || window.location.protocol === 'ionic:') {
      return 'game';
    }

    const path = window.location.pathname.toLowerCase();
    const search = window.location.search.toLowerCase();
    const hash = window.location.hash.toLowerCase();

    // Routes directes du jeu (/play, /jouer, /game, ?play=1, ?game=1, #play, #game)
    if (
      path.startsWith('/play') ||
      path.startsWith('/jouer') ||
      path.startsWith('/game') ||
      search.includes('salle=') ||
      search.includes('play') ||
      search.includes('game') ||
      hash === '#play' ||
      hash === '#game'
    ) {
      return 'game';
    }

    // Par défaut : la page de présentation
    return 'landing';
  };

  const [viewMode, setViewMode] = useState<'landing' | 'game'>(getInitialViewMode);
  // Au lancement : splashscreen le temps du chargement, puis présentation à la première ouverture
  const [boot, setBoot] = useState<'splash' | 'onboarding' | 'game'>(() => (getInitialViewMode() === 'game' ? 'splash' : 'game'));
  const [screen, setScreen] = useState<'home' | GameMode>('home');
  const [play, setPlay] = useState<PlayConfig | null>(null);
  const [playKey, setPlayKey] = useState(0);
  const [focusAdventure, setFocusAdventure] = useState<string | null>(null);
  const [stars, setStars] = useState<number>(() => loadStars());
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showBonus, setShowBonus] = useState(false);

  // Multijoueur : ouvert par le bouton du menu, ou par un lien d'invitation (?salle=ABCDE)
  const [mpOpen, setMpOpen] = useState(false);
  const [mpInitialCode, setMpInitialCode] = useState('');
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const salle = params.get('salle');
      if (salle) {
        setMpInitialCode(salle.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5));
        setMpOpen(true);
        params.delete('salle');
        const rest = params.toString();
        window.history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
      }
    } catch {
      // lien illisible : on ignore
    }
  }, []);

  useEffect(() => {
    applySoundPreference();
    // NOUR Plus (Android) : relit l’état de l’abonnement auprès de Google Play.
    void refreshPlusStatus();
  }, []);

  // Mesure des fins de partie, niveaux et succès (événement de récompense)
  useEffect(() => listenRewardAnalytics(), []);

  // Compteur de visites anonyme et sans cookie (Firestore site_stats)
  useEffect(() => {
    recordSiteVisit();
  }, []);

  useEffect(() => {
    if (viewMode === 'game') {
      recordGameStart();
      trackGameStarted(true, 0, 0);
      // Rappel quotidien local (Android uniquement, silencieux sur web)
      refreshDailyReminder();
    }
  }, [viewMode]);

  useEffect(() => {
    if (viewMode === 'game') {
      setPlay(null);
      setScreen('home');
      setBoot('splash');
    }
  }, [viewMode]);

  // Synchronisation avec la navigation du navigateur (Boutons Retour / Avant)
  useEffect(() => {
    const handlePopState = () => {
      setViewMode(getInitialViewMode());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const { language } = useLanguage();

  useEffect(() => {
    document.title = DOCUMENT_TITLES[language] ?? DOCUMENT_TITLES.fr;
  }, [language]);

  useEffect(() => {
    if (viewMode === 'landing') {
      trackScreenView('Page de Présentation', 'LandingPage');
    } else {
      trackScreenView('Accueil du Quiz', 'HomeScreen');
    }
  }, [viewMode]);

  useEffect(() => {
    if (mpOpen) {
      trackScreenView('Quiz Multijoueur', 'MultiplayerModal');
      trackEvent('multiplayer_open');
    }
  }, [mpOpen]);

  const handleLaunchGame = () => {
    setViewMode('game');

    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      if (!window.location.pathname.startsWith('/play')) {
        window.history.pushState({ view: 'game' }, '', '/play');
      }
    }
  };

  const handleOpenLanding = () => {
    setViewMode('landing');

    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      if (window.location.pathname !== '/') {
        window.history.pushState({ view: 'landing' }, '', '/');
      }
    }
  };

  /** Étoiles, niveaux et progression viennent de changer : on relit l'appareil. */
  const refreshProgress = () => setStars(loadStars());

  const openMode = (mode: GameMode) => {
    setScreen(mode);
    trackScreenView(mode === 'adventure' ? 'Mode Aventure' : mode === 'challenge' ? 'Défis Rapides' : mode === 'thematic' ? 'Quiz Thématique' : 'Mon Parcours', 'GameMode');
  };

  const startAdventureLevel = (adventureId: string, levelIndex: number) => {
    setFocusAdventure(adventureId);
    setPlay({ mode: 'adventure', adventureId, levelIndex });
    trackEvent('adventure_level_start');
  };

  const goHome = () => {
    setPlay(null);
    setScreen('home');
    refreshProgress();
  };

  return (
    <div className="min-h-screen bg-[#07171c]">
      {viewMode === 'landing' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#07171c]" />}>
          <LandingPage onLaunchGame={handleLaunchGame} />
        </Suspense>
      ) : boot === 'splash' ? (
        <SplashScreen onReady={() => setBoot(hasSeenOnboarding() ? 'game' : 'onboarding')} />
      ) : boot === 'onboarding' ? (
        <Onboarding onDone={() => setBoot('game')} />
      ) : (
        <>
          {screen === 'home' && !play && (
            <HomeScreen
              stars={stars}
              onMode={openMode}
              onOpenMultiplayer={() => setMpOpen(true)}
              onOpenSettings={() => setShowSettings(true)}
              onOpenBonus={() => setShowBonus(true)}
              onOpenLanding={WEB_ONLY_FEATURES_ENABLED ? handleOpenLanding : undefined}
            />
          )}

          {screen === 'adventure' && !play && (
            <AdventureScreen
              stars={stars}
              initialSelected={focusAdventure}
              onBack={() => { setFocusAdventure(null); goHome(); }}
              onOpenBonus={() => setShowBonus(true)}
              onPlay={startAdventureLevel}
            />
          )}

          {screen === 'thematic' && !play && (
            <ThematicScreen
              stars={stars}
              onBack={goHome}
              onOpenBonus={() => setShowBonus(true)}
              onStart={(choice: ThematicChoice) => setPlay({ mode: 'thematic', ...choice })}
            />
          )}

          {screen === 'challenge' && (
            <ChallengeScreen stars={stars} onExit={goHome} onOpenBonus={() => setShowBonus(true)} onProgress={refreshProgress} />
          )}

          {screen === 'path' && (
            <PathScreen stars={stars} onBack={goHome} onOpenBonus={() => setShowBonus(true)} onProgress={refreshProgress} />
          )}

          {play && (
            <QuizPlayScreen
              key={playKey}
              config={play}
              onProgress={refreshProgress}
              onExit={() => setPlay(null)}
              onReplay={() => setPlayKey((k) => k + 1)}
            />
          )}

          {showSettings && (
            <SettingsModal
              onClose={() => setShowSettings(false)}
              onOpenAbout={() => setShowAbout(true)}
              onShowIntro={() => { setShowSettings(false); setBoot('onboarding'); }}
              onReset={() => { resetProgression(); setStars(loadStars()); }}
              onOpenLanding={WEB_ONLY_FEATURES_ENABLED ? handleOpenLanding : undefined}
            />
          )}

          {showBonus && <DailyBonusModal onClose={() => { setShowBonus(false); refreshProgress(); }} />}

          {mpOpen && (
            <Suspense fallback={<div className="fixed inset-0 z-[250] bg-[#0a3d56]" />}>
              <MultiplayerModal
                initialCode={mpInitialCode}
                onClose={() => {
                  setMpOpen(false);
                  setMpInitialCode('');
                  refreshProgress();
                }}
              />
            </Suspense>
          )}

          <RewardOverlay />
          {showAbout && <SupportModal onClose={() => setShowAbout(false)} />}
        </>
      )}
    </div>
  );
}
