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
import { QuitConfirmModal } from './components/game/QuitConfirmModal';
import { SaveLoadModal } from './components/game/SaveLoadModal';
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
import { pushStep, popStep, setTopGuard, handleHistoryPop, hasSteps, clearSteps } from './utils/backStack';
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
  // Quiz Thématique : thème choisi (le retour revient à la liste des thèmes, même après une partie)
  const [thematicPrefix, setThematicPrefix] = useState<string | null>(null);
  const [focusAdventure, setFocusAdventure] = useState<string | null>(null);
  const [stars, setStars] = useState<number>(() => loadStars());
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showBonus, setShowBonus] = useState(false);
  const [saveLoad, setSaveLoad] = useState<'save' | 'load' | null>(null);
  // Retour pendant une partie en cours : demande de confirmation
  const [askQuit, setAskQuit] = useState(false);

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
        // La fenêtre est une étape : le bouton retour la ferme (avant le nettoyage de l'adresse)
        pushStep(() => setMpOpen(false));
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
      clearSteps();
    }
  }, [viewMode]);

  // Bouton retour (téléphone ou navigateur) : revient à l'étape précédente du jeu.
  // Hors du jeu (ou à l'accueil du jeu), il retrouve le comportement d'origine.
  useEffect(() => {
    const handlePopState = () => {
      if (handleHistoryPop(() => setAskQuit(true))) return;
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
    clearSteps();
    setViewMode('landing');

    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      if (window.location.pathname !== '/') {
        window.history.pushState({ view: 'landing' }, '', '/');
      }
    }
  };

  /** Étoiles, niveaux et progression viennent de changer : on relit l'appareil. */
  const refreshProgress = () => setStars(loadStars());

  /** Ouvre une fenêtre (réglages, bonus, multijoueur…) : le bouton retour la referme. */
  const openWindow = (set: (open: boolean) => void) => {
    pushStep(() => set(false));
    set(true);
  };

  const openMode = (mode: GameMode) => {
    setThematicPrefix(null);
    pushStep(() => setScreen('home'));
    setScreen(mode);
    trackScreenView(mode === 'adventure' ? 'Mode Aventure' : mode === 'challenge' ? 'Défis Rapides' : mode === 'thematic' ? 'Quiz Thématique' : 'Mon Parcours', 'GameMode');
  };

  /** Lance une partie : tant qu'elle n'est pas terminée, le retour demande confirmation. */
  const startPlay = (config: PlayConfig) => {
    pushStep(() => setPlay(null), true);
    setPlay(config);
  };

  const startAdventureLevel = (adventureId: string, levelIndex: number) => {
    setFocusAdventure(adventureId);
    startPlay({ mode: 'adventure', adventureId, levelIndex });
    trackEvent('adventure_level_start');
  };

  /** Accueil : revient d'une étape (même effet que le bouton retour). */
  const goHome = () => {
    if (hasSteps()) {
      popStep();
    } else {
      setPlay(null);
      setScreen('home');
    }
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
              onOpenMultiplayer={() => openWindow(setMpOpen)}
              onOpenSettings={() => openWindow(setShowSettings)}
              onOpenBonus={() => openWindow(setShowBonus)}
              onOpenSaveLoad={(mode) => { pushStep(() => setSaveLoad(null)); setSaveLoad(mode); }}
              onOpenLanding={WEB_ONLY_FEATURES_ENABLED ? handleOpenLanding : undefined}
            />
          )}

          {screen === 'adventure' && !play && (
            <AdventureScreen
              stars={stars}
              initialSelected={focusAdventure}
              onBack={() => { setFocusAdventure(null); goHome(); }}
              onOpenBonus={() => openWindow(setShowBonus)}
              onPlay={startAdventureLevel}
            />
          )}

          {screen === 'thematic' && !play && (
            <ThematicScreen
              stars={stars}
              prefix={thematicPrefix}
              onPrefix={(prefix) => {
                if (prefix) { pushStep(() => setThematicPrefix(null)); setThematicPrefix(prefix); }
                else popStep();
              }}
              onBack={goHome}
              onOpenBonus={() => openWindow(setShowBonus)}
              onStart={(choice: ThematicChoice) => startPlay({ mode: 'thematic', ...choice })}
            />
          )}

          {screen === 'challenge' && (
            <ChallengeScreen stars={stars} onExit={goHome} onOpenBonus={() => openWindow(setShowBonus)} onProgress={refreshProgress} />
          )}

          {screen === 'path' && (
            <PathScreen stars={stars} onBack={goHome} onOpenBonus={() => openWindow(setShowBonus)} onProgress={refreshProgress} />
          )}

          {play && (
            <QuizPlayScreen
              key={playKey}
              config={play}
              onProgress={refreshProgress}
              onExit={() => popStep()}
              onFinish={() => setTopGuard(false)}
              onReplay={() => { setTopGuard(true); setPlayKey((k) => k + 1); }}
            />
          )}

          {showSettings && (
            <SettingsModal
              onClose={() => popStep()}
              onOpenAbout={() => openWindow(setShowAbout)}
              onShowIntro={() => { popStep(); setBoot('onboarding'); }}
              onReset={() => { resetProgression(); setStars(loadStars()); }}
              onOpenLanding={WEB_ONLY_FEATURES_ENABLED ? handleOpenLanding : undefined}
            />
          )}

          {showBonus && <DailyBonusModal onClose={() => { popStep(); refreshProgress(); }} />}

          {saveLoad && <SaveLoadModal mode={saveLoad} onClose={() => popStep()} />}

          {askQuit && (
            <QuitConfirmModal
              onStay={() => setAskQuit(false)}
              onLeave={() => { setAskQuit(false); setTopGuard(false); popStep(); }}
            />
          )}

          {mpOpen && (
            <Suspense fallback={<div className="fixed inset-0 z-[250] bg-[#0a3d56]" />}>
              <MultiplayerModal
                initialCode={mpInitialCode}
                onClose={() => {
                  popStep();
                  setMpInitialCode('');
                  refreshProgress();
                }}
              />
            </Suspense>
          )}

          <RewardOverlay />
          {showAbout && <SupportModal onClose={() => popStep()} />}
        </>
      )}
    </div>
  );
}
