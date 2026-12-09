import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Capacitor } from '@capacitor/core';
import { useLanguage } from './context/LanguageContext';
import { recordSiteVisit, recordGameStart } from './utils/siteStats';
import { QuizHomeScreen, QuizHomeTab } from './components/QuizHomeScreen';
import { IslamicQuizModal } from './components/IslamicQuizModal';
import { SupportModal } from './components/SupportModal';
import { soundManager } from './utils/audio';
import { refreshDailyReminder } from './utils/notifications';
import { WEB_ONLY_FEATURES_ENABLED } from './utils/platform';
import { DOCUMENT_TITLES } from './i18n/uiExtras';
import { trackScreenView, trackGameStarted, trackEvent } from './utils/analytics';
// Chargée à la demande : les joueurs qui arrivent sur /play ne téléchargent pas le site
const LandingPage = lazy(() => import('./components/landing/LandingPage').then((m) => ({ default: m.LandingPage })));
// Quiz multijoueur : chargé seulement quand on l'ouvre
const MultiplayerModal = lazy(() => import('./features/multiplayer/MultiplayerModal'));

/**
 * NOUR — Le Quiz sur l'Adab (multijoueur familial).
 * Le mode histoire et ses 5 chapitres ont été retirés : l'app ne contient plus
 * que le quiz (multijoueur, entraînement, défi chrono, classement local).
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
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizInitialTab, setQuizInitialTab] = useState<'home' | 'training' | 'competition' | 'leaderboard' | 'info'>('home');
  const [showAbout, setShowAbout] = useState(false);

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
      trackScreenView('Accueil du Quiz', 'QuizHomeScreen');
    }
  }, [viewMode]);

  useEffect(() => {
    if (showQuiz) {
      trackScreenView('Quiz Islamique', 'IslamicQuizModal');
    }
  }, [showQuiz]);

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

  const openQuiz = (tab: QuizHomeTab) => {
    setQuizInitialTab(tab);
    setShowQuiz(true);
  };

  return (
    <div className="min-h-screen bg-[#07171c]">
      {viewMode === 'landing' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#07171c]" />}>
          <LandingPage onLaunchGame={handleLaunchGame} />
        </Suspense>
      ) : (
        <>
          <QuizHomeScreen
            onOpenMultiplayer={() => setMpOpen(true)}
            onOpenQuiz={openQuiz}
            onOpenAbout={() => setShowAbout(true)}
            onOpenLanding={WEB_ONLY_FEATURES_ENABLED ? handleOpenLanding : undefined}
          />

          {showQuiz && (
            <IslamicQuizModal
              initialTab={quizInitialTab}
              onOpenMultiplayer={() => setMpOpen(true)}
              onClose={() => {
                setShowQuiz(false);
                setQuizInitialTab('home');
              }}
            />
          )}

          {mpOpen && (
            <Suspense fallback={<div className="fixed inset-0 z-[250] bg-[#1a0f07]" />}>
              <MultiplayerModal
                initialCode={mpInitialCode}
                onClose={() => {
                  setMpOpen(false);
                  setMpInitialCode('');
                }}
              />
            </Suspense>
          )}

          {showAbout && <SupportModal onClose={() => setShowAbout(false)} />}
        </>
      )}
    </div>
  );
}
