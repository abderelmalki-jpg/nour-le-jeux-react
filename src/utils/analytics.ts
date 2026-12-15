import { logEvent } from 'firebase/analytics';
import { analyticsPromise } from '../firebase';
import posthog from 'posthog-js';
import { Capacitor } from '@capacitor/core';
import { analyticsAllowed } from './consent';

export { posthog };

/**
 * Récupère l'instance singleton unique de PostHog (partagée avec index.html via window.posthog)
 * pour garantir un seul distinct_id et éliminer la duplication des utilisateurs.
 */
export function getPostHog() {
  if (typeof window !== 'undefined' && (window as any).posthog && typeof (window as any).posthog.capture === 'function') {
    return (window as any).posthog;
  }
  return posthog;
}

/**
 * Détecte les bots, crawlers (TikTok, Meta, Google) et navigateurs automatisés
 * pour éviter de polluer les statistiques avec du trafic fantôme (1s).
 */
export function isBotOrCrawler(): boolean {
  if (typeof window === 'undefined') return true;
  if (navigator.webdriver) return true;

  const ua = (navigator.userAgent || '').toLowerCase();
  const botSignatures = [
    'bot', 'crawler', 'spider', 'headless', 'lighthouse',
    'facebookexternalhit', 'meta-externalagent', 'bytespider',
    'tiktokbot', 'twitterbot', 'linkedinbot', 'slackbot',
    'discordbot', 'whatsapp', 'telegrambot', 'applebot',
    'googlebot', 'bingbot', 'yandex', 'duckduckbot',
    'semrushbot', 'ahrefsbot', 'pingdom', 'uptime', 'datadog'
  ];

  if (botSignatures.some(sig => ua.includes(sig))) {
    return true;
  }

  if (window.screen && (window.screen.width === 0 || window.screen.height === 0)) {
    return true;
  }

  return false;
}

/**
 * Envoie un événement à PostHog (temps réel) et à Firebase Analytics de manière sécurisée.
 */
export async function trackEvent(eventName: string, params: Record<string, any> = {}) {
  // Ignore les bots et spiders automatisés
  if (isBotOrCrawler()) {
    return;
  }

  // Web : aucune mesure sans l'accord de l'utilisateur (bandeau de consentement)
  if (!analyticsAllowed()) {
    return;
  }

  // PostHog Real-Time Analytics (Instance singleton unique synchronisée avec le navigateur)
  try {
    if (typeof window !== 'undefined') {
      getPostHog().capture(eventName, {
        ...params,
        platform: Capacitor.isNativePlatform() ? `${Capacitor.getPlatform()}_app` : 'web_browser',
        timestamp: new Date().toISOString()
      });
      if (import.meta.env.DEV) {
        console.log(`[PostHog] 🦔 ${eventName}`, params);
      }
    }
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[PostHog] ⚠️ Échec d'envoi pour ${eventName}:`, err);
    }
  }

  // Firebase Analytics
  try {
    const analytics = await analyticsPromise;
    if (analytics) {
      logEvent(analytics, eventName, params);
      if (import.meta.env.DEV) {
        console.log(`[Analytics] 📊 ${eventName}`, params);
      }
    }
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[Analytics] ⚠️ Échec d'envoi pour ${eventName}:`, err);
    }
  }
}

/**
 * Langue d'interface actuelle (envoyée comme paramètre séparé pour éviter
 * la fragmentation des rapports : les noms d'écran restent identiques FR/EN/AR).
 */
export function getAnalyticsLanguage(): string {
  try {
    return localStorage.getItem('nour_preferred_lang') || 'fr';
  } catch {
    return 'fr';
  }
}

/**
 * Enregistre le changement d'écran ou d'onglet.
 * `screenName` doit être STABLE entre langues (ex. "Quiz Islamique") : la langue est
 * envoyée dans le paramètre `language`. Le titre de l'onglet est géré par
 * DOCUMENT_TITLES (App.tsx) et ne doit plus être écrasé ici.
 */
export function trackScreenView(
  screenName: string,
  screenClass: string = 'GameApp',
  extraParams: Record<string, any> = {}
) {
  const { displayTitle: _displayTitle, ...params } = extraParams;
  trackEvent('screen_view', {
    firebase_screen: screenName,
    firebase_screen_class: screenClass,
    screen_name: screenName,
    language: getAnalyticsLanguage(),
    ...params
  });
}

/**
 * Track le clic sur le bouton de téléchargement de l'APK Android (Google Drive).
 */
export function trackApkDownloadClick(sourceLocation: string = 'hero') {
  trackEvent('apk_download_click', {
    source_location: sourceLocation,
    platform: Capacitor.isNativePlatform() ? 'android_apk' : 'web_browser',
    value: 2,
    currency: 'USD',
    timestamp: new Date().toISOString()
  });
  trackEvent('file_download', {
    file_name: 'nour-release-direct.apk',
    file_extension: 'apk',
    link_text: 'Télécharger APK Android'
  });
}

/**
 * Track le clic sur l'action de test ou lancement direct du jeu depuis la Landing Page.
 */
export function trackPlayGameClick(sourceLocation: string = 'hero_primary') {
  trackEvent('play_game_click', {
    source_location: sourceLocation,
    platform: Capacitor.isNativePlatform() ? 'android_apk' : 'web_browser',
    value: 1,
    currency: 'USD',
    timestamp: new Date().toISOString()
  });
}

/**
 * Track l'ouverture du jeu (quiz) : une fois par visite de l'écran de jeu.
 */
export function trackGameStarted() {
  trackEvent('game_started', {
    platform: Capacitor.isNativePlatform() ? 'android_apk' : 'web_pwa'
  });
}

/**
 * Mesure des récompenses du quiz (fin de partie avec classement, passage de niveau, succès).
 * Écoute l'événement de récompense une seule fois pour toute l'appli ; retourne la fonction de désinscription.
 */
export function listenRewardAnalytics(): () => void {
  if (typeof window === 'undefined') return () => {};
  const onReward = (e: Event) => {
    const ev = (e as CustomEvent).detail as
      | { kind: 'rank'; run: { mode: string; score: number; rank: number; total: number; isRecord: boolean }; room?: { position: number; players: number } }
      | { kind: 'level'; level: number }
      | { kind: 'achievement'; def: { id: string } }
      | undefined;
    if (!ev) return;
    if (ev.kind === 'rank') {
      trackEvent('game_finished', {
        game_mode: ev.run.mode,
        score: ev.run.score,
        personal_rank: ev.run.rank,
        games_played: ev.run.total,
        is_record: ev.run.isRecord ? 1 : 0,
        ...(ev.room ? { room_position: ev.room.position, room_players: ev.room.players } : {}),
      });
      // Événement standard GA4 des jeux
      trackEvent('post_score', { score: ev.run.score, character: ev.run.mode });
    } else if (ev.kind === 'level') {
      trackEvent('level_up', { level: ev.level });
    } else if (ev.kind === 'achievement') {
      trackEvent('unlock_achievement', { achievement_id: ev.def.id });
    }
  };
  window.addEventListener('nour:reward', onReward);
  return () => window.removeEventListener('nour:reward', onReward);
}
