import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { analyticsAllowed } from "./utils/consent";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDH7lpQkqkSXVGpMaF4QXw_cWQL4hJEWUk",
  authDomain: "nour-le-jeux.firebaseapp.com",
  projectId: "nour-le-jeux",
  storageBucket: "nour-le-jeux.firebasestorage.app",
  messagingSenderId: "188101414249",
  appId: "1:188101414249:web:d58aa60081fd95b74181f8",
  measurementId: "G-5FLLEFTSSQ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Tests locaux du multijoueur : émulateur Firebase (build avec VITE_FIREBASE_EMULATOR=1, jamais en production)
if (import.meta.env.VITE_FIREBASE_EMULATOR === '1') connectFirestoreEmulator(db, '127.0.0.1', 8080);

// Simple inline bot check to prevent automatic session_start / first_visit from crawlers & bots
const isBot = typeof window !== "undefined" && (
  Boolean(navigator.webdriver) ||
  /bot|crawler|spider|headless|lighthouse|facebookexternalhit|meta-externalagent|bytespider|tiktokbot|googlebot|bingbot|pingdom/i.test(navigator.userAgent || "") ||
  (window.screen && (window.screen.width === 0 || window.screen.height === 0))
);

// Initialize Analytics conditionally (safely for Capacitor / SSR / web, and excluding bots)
// Désactivé dans l'app native : les analytics passent uniquement par PostHog (anonyme).
const isNativeShell = typeof window !== "undefined" &&
  (window.location.protocol === "capacitor:" || window.location.protocol === "ionic:");

const startAnalytics = (): Promise<Analytics | null> =>
  isSupported().then((supported) => (supported ? getAnalytics(app) : null));

// Sur le web, Google Analytics (cookies) ne démarre qu'avec l'accord de l'utilisateur (bandeau de consentement).
export let analyticsPromise: Promise<Analytics | null> =
  typeof window !== "undefined" && !isBot && !isNativeShell && analyticsAllowed()
    ? startAnalytics()
    : Promise.resolve(null);

/** Appelée quand l'utilisateur accepte les statistiques. */
export function enableFirebaseAnalytics() {
  if (typeof window === "undefined" || isBot || isNativeShell) return;
  analyticsPromise = startAnalytics();
}

