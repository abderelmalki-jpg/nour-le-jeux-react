const fs = require('fs');
const rep = (f, a, b, all) => { let s = fs.readFileSync(f, 'utf8'); if (!s.includes(a)) throw new Error(f + ' introuvable: ' + a.slice(0, 60)); fs.writeFileSync(f, all ? s.split(a).join(b) : s.replace(a, b)); };

// ── Textes du splashscreen et de l'onboarding ──
let f = 'src/i18n/game.ts';
rep(f, `    letsGo: 'C’est parti',`, `    letsGo: 'C’est parti',
    loadingUi: 'Préparation de l’interface…',
    loadingQuestions: 'Chargement des questions…',
    loadingFirebase: 'Connexion à Firebase…',
    loadingDecors: 'Préparation des décors…',
    loadingError: 'Le jeu n’a pas pu se charger.',
    loadingErrorSub: 'Vérifie ta connexion Internet puis réessaie.',
    retry: 'Réessayer',
    offlineNote: 'Pas de connexion : les parties en famille ont besoin d’Internet.',
    greetings: 'Welcome • Bienvenue • مرحبا',
    privacyAccept: 'J’ai lu et j’accepte la',
    privacyLink: 'Politique de confidentialité',`);
rep(f, `    letsGo: 'هَيَّا نَبْدَأُ',`, `    letsGo: 'هَيَّا نَبْدَأُ',
    loadingUi: 'تَحْضِيرُ الْوَاجِهَةِ…',
    loadingQuestions: 'تَحْمِيلُ الْأَسْئِلَةِ…',
    loadingFirebase: 'الِاتِّصَالُ بِـ Firebase…',
    loadingDecors: 'تَحْضِيرُ الْمَنَاظِرِ…',
    loadingError: 'تَعَذَّرَ تَحْمِيلُ اللُّعْبَةِ.',
    loadingErrorSub: 'تَحَقَّقْ مِنِ اتِّصَالِكَ بِالْإِنْتَرْنِتْ ثُمَّ أَعِدِ الْمُحَاوَلَةَ.',
    retry: 'إِعَادَةُ الْمُحَاوَلَةِ',
    offlineNote: 'لَا يُوجَدُ اِتِّصَالٌ: تَحْتَاجُ أَلْعَابُ الْعَائِلَةِ إِلَى الْإِنْتَرْنِتْ.',
    greetings: 'Welcome • Bienvenue • مرحبا',
    privacyAccept: 'قَرَأْتُ وَأَنَا أَوَافِقُ عَلَى',
    privacyLink: 'سِيَاسَةِ الْخُصُوصِيَّةِ',`);
rep(f, `    letsGo: 'Let’s go',`, `    letsGo: 'Let’s go',
    loadingUi: 'Preparing the interface…',
    loadingQuestions: 'Loading the questions…',
    loadingFirebase: 'Connecting to Firebase…',
    loadingDecors: 'Preparing the scenery…',
    loadingError: 'The game could not be loaded.',
    loadingErrorSub: 'Check your Internet connection and try again.',
    retry: 'Try again',
    offlineNote: 'No connection: family games need Internet access.',
    greetings: 'Welcome • Bienvenue • مرحبا',
    privacyAccept: 'I have read and accept the',
    privacyLink: 'Privacy Policy',`);

// ── Les écrans lisent la banque chargée par le splashscreen (plus de chargement statique) ──
for (const file of ['QuizPlayScreen.tsx', 'ThematicScreen.tsx', 'ChallengeScreen.tsx']) {
  f = 'src/components/game/' + file;
  rep(f, `import { getLocalizedIslamicQuizzes } from '../../i18n/islamicQuizzesTranslations';\n`, ``);
  rep(f, `import { getLocalizedIslamicQuizzes, type LocalizedIslamicQuizQuestion } from '../../i18n/islamicQuizzesTranslations';\n`, ``);
  rep(f, `getLocalizedIslamicQuizzes(language)`, `getQuizzes(language)`);
  rep(f, `import { soundManager } from '../../utils/audio';`, `import { soundManager } from '../../utils/audio';\nimport { getQuizzes } from '../../utils/startup';`);
}
f = 'src/components/game/ChallengeScreen.tsx';
rep(f, `import { useLanguage } from '../../context/LanguageContext';`, `import { useLanguage } from '../../context/LanguageContext';\nimport type { LocalizedIslamicQuizQuestion } from '../../i18n/islamicQuizzesTranslations';`);

// ── Accord de la politique de confidentialité ──
f = 'src/utils/gamification.ts';
rep(f, `const ONBOARDING_KEY = 'nour_onboarding_v1';`, `const ONBOARDING_KEY = 'nour_onboarding_v1';\nconst PRIVACY_KEY = 'nour_privacy_accepted_v1';`);
rep(f, `export function markOnboardingSeen(): void {
  write(ONBOARDING_KEY, true);
}`, `export function markOnboardingSeen(): void {
  write(ONBOARDING_KEY, true);
}

// ── Accord de la politique de confidentialité (donné à la première ouverture) ──
export function loadPrivacyAccepted(): boolean {
  return read<boolean>(PRIVACY_KEY, false) === true;
}
export function savePrivacyAccepted(accepted: boolean): void {
  write(PRIVACY_KEY, accepted);
}`);
rep(f, `    'nour_quiz_local_board_v1', 'nour_quiz_completed_v1', 'nour_story_xp_local_v1',`, `    'nour_quiz_local_board_v1', 'nour_quiz_completed_v1', 'nour_story_xp_local_v1',`);

// ── Page de confidentialité : la connexion anonyme est préparée à l'ouverture ──
f = 'public/privacy.html';
rep(f, `à l'aide d'une connexion anonyme (aucun compte, aucune adresse e-mail). Sur le site web,`, `à l'aide d'une connexion anonyme (aucun compte, aucune adresse e-mail). Cette connexion anonyme est préparée dès l'ouverture du jeu, pendant l'écran de chargement, afin que les parties en famille démarrent plus vite : elle ne transmet ni nom ni réponse tant que vous ne créez ou ne rejoignez pas de partie. Sur le site web,`);
console.log('ok');
