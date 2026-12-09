import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lavoie.sagesse',
  appName: 'Nour : Le Quiz sur l\u2019Adab',
  webDir: 'dist',
  backgroundColor: '#0a3d56',
  ios: {
    // La vue web respecte les zones sûres (encoche, barre d'accueil) sans chevaucher le jeu
    contentInset: 'always',
    backgroundColor: '#0a3d56',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false
  }
};

export default config;
