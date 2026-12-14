import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { NativePurchases, PURCHASE_TYPE, type Product } from '@capgo/native-purchases';
import { trackEvent } from './analytics';

// Abonnement « NOUR Plus » par Google Play Billing (Android seulement pour l'instant).
// Pas de serveur : Google Play reste la source de vérité, on garde seulement
// une copie locale de l'état pour l'affichage hors ligne.
//
// À créer à l'identique dans la Play Console (Monétiser > Abonnements) :
//   produit   nour_plus
//   forfait   annuel          (renouvellement automatique, 1 an, 17,99 €)
//   offre     essai-7-jours   (phase gratuite de 7 jours, nouveaux clients)

export const PLUS_PRODUCT_ID = 'nour_plus';
export const PLUS_BASE_PLAN = 'annuel';
export const PLUS_TRIAL_OFFER = 'essai-7-jours';

const ACTIVE_KEY = 'nour_plus_active_v1';
const REMINDER_ID = 2005;
export const PLUS_EVENT = 'nour:plus';

export interface PlusOffer {
  /** Prix annuel affiché par Google Play, dans la monnaie du joueur (ex. « 17,99 € »). */
  priceString: string;
  /** Prix annuel en nombre, pour calculer l'équivalent mensuel. */
  price: number;
  currencyCode: string;
  /** Jeton de l'offre à acheter (essai si le joueur y a droit, sinon forfait simple). */
  offerToken?: string;
  /** Vrai si l'essai gratuit de 7 jours est proposé à ce compte Google. */
  hasTrial: boolean;
}

export const billingAvailable = (): boolean => Capacitor.getPlatform() === 'android';

export function isPlusActive(): boolean {
  try {
    return localStorage.getItem(ACTIVE_KEY) === '1';
  } catch {
    return false;
  }
}

function setPlusActive(active: boolean): void {
  const before = isPlusActive();
  try {
    localStorage.setItem(ACTIVE_KEY, active ? '1' : '0');
  } catch {
    /* stockage indisponible */
  }
  if (before !== active) window.dispatchEvent(new CustomEvent(PLUS_EVENT, { detail: { active } }));
}

/** Lit l'offre NOUR Plus dans Google Play. `null` si indisponible (hors Android, produit absent, pas de réseau). */
export async function loadPlusOffer(): Promise<PlusOffer | null> {
  if (!billingAvailable()) return null;
  try {
    const { isBillingSupported } = await NativePurchases.isBillingSupported();
    if (!isBillingSupported) return null;
    const { products } = await NativePurchases.getProducts({
      productIdentifiers: [PLUS_PRODUCT_ID],
      productType: PURCHASE_TYPE.SUBS,
    });
    const plan = products.filter((p: Product) => p.identifier === PLUS_BASE_PLAN);
    if (plan.length === 0) return null;
    const trial = plan.find((p) => p.offerId === PLUS_TRIAL_OFFER);
    const base = plan.find((p) => !p.offerId) ?? plan[0];
    const chosen = trial ?? base;
    return {
      priceString: base.priceString,
      price: base.price,
      currencyCode: base.currencyCode,
      offerToken: chosen.offerToken,
      hasTrial: !!trial,
    };
  } catch (e) {
    console.warn('Google Play Billing indisponible :', e);
    return null;
  }
}

/** Demande à Google Play si l'abonnement est actif, et met à jour la copie locale. */
export async function refreshPlusStatus(): Promise<boolean> {
  if (!billingAvailable()) return false;
  try {
    const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.SUBS });
    const active = purchases.some((p) => p.productIdentifier === PLUS_PRODUCT_ID && p.purchaseState === '1');
    setPlusActive(active);
    return active;
  } catch {
    // Hors ligne : on garde le dernier état connu.
    return isPlusActive();
  }
}

export type PurchaseOutcome = 'ok' | 'cancelled' | 'error';

/** Ouvre la fenêtre de paiement Google Play pour l'offre donnée. */
export async function purchasePlus(offer: PlusOffer): Promise<PurchaseOutcome> {
  // Hors Android, le module web du plugin simule un achat réussi : on ne l'appelle jamais.
  if (!billingAvailable()) return 'error';
  void trackEvent('plus_purchase_start', { trial: offer.hasTrial });
  try {
    const tx = await NativePurchases.purchaseProduct({
      productIdentifier: PLUS_PRODUCT_ID,
      planIdentifier: PLUS_BASE_PLAN,
      offerToken: offer.offerToken,
      productType: PURCHASE_TYPE.SUBS,
    });
    if (tx.purchaseState && tx.purchaseState !== '1') {
      // Paiement en attente (ex. espèces en magasin) : Google Play préviendra.
      void trackEvent('plus_purchase_pending', {});
      return 'error';
    }
    setPlusActive(true);
    void trackEvent('plus_purchase_done', { trial: offer.hasTrial });
    if (offer.hasTrial) void scheduleTrialReminder(offer.priceString);
    return 'ok';
  } catch (e) {
    const msg = String((e as { message?: string })?.message ?? e).toLowerCase();
    if (msg.includes('cancel')) {
      void trackEvent('plus_purchase_cancelled', {});
      return 'cancelled';
    }
    void trackEvent('plus_purchase_error', { message: msg.slice(0, 90) });
    return 'error';
  }
}

/** « Restaurer les achats » : relit les abonnements du compte Google. */
export async function restorePlus(): Promise<boolean> {
  if (!billingAvailable()) return false;
  try {
    await NativePurchases.restorePurchases();
  } catch {
    /* on relit quand même l'état ci-dessous */
  }
  return refreshPlusStatus();
}

/** Ouvre la page Google Play pour gérer ou annuler l'abonnement. */
export async function manageSubscription(): Promise<void> {
  try {
    await NativePurchases.manageSubscriptions();
  } catch {
    /* rien à faire */
  }
}

const REMINDER_TEXTS = {
  fr: { title: 'Ton essai NOUR Plus se termine dans 2 jours', body: (p: string) => `Sans action de ta part, l’abonnement commencera (${p} par an). Tu peux l’annuler depuis Google Play.` },
  ar: { title: 'تَنْتَهِي تَجْرِبَتُكَ لِـ NOUR Plus بَعْدَ يَوْمَيْنِ', body: (p: string) => `إِنْ لَمْ تُلْغِهِ، يَبْدَأُ الاشْتِرَاكُ (${p} فِي السَّنَةِ). يُمْكِنُكَ إِلْغَاؤُهُ مِنْ Google Play.` },
  en: { title: 'Your NOUR Plus trial ends in 2 days', body: (p: string) => `If you do nothing, your subscription starts (${p} per year). You can cancel it from Google Play.` },
} as const;

/** Rappel « jour 5 » promis sur l'écran d'essai : notification locale, 5 jours après le début. */
async function scheduleTrialReminder(priceString: string): Promise<void> {
  try {
    let perm = (await LocalNotifications.checkPermissions()).display;
    if (perm === 'prompt') perm = (await LocalNotifications.requestPermissions()).display;
    if (perm !== 'granted') return;
    let lang: keyof typeof REMINDER_TEXTS = 'fr';
    try {
      const saved = localStorage.getItem('nour_preferred_lang');
      if (saved === 'ar' || saved === 'en') lang = saved;
    } catch {
      /* français par défaut */
    }
    const L = REMINDER_TEXTS[lang];
    await LocalNotifications.schedule({
      notifications: [{
        id: REMINDER_ID,
        title: L.title,
        body: L.body(priceString),
        schedule: { at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), allowWhileIdle: true },
      }],
    });
  } catch (e) {
    console.warn('Rappel de fin d’essai non programmé :', e);
  }
}
