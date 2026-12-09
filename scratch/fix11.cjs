const fs = require('fs');
const rep = (f, a, b, all) => {
  let s = fs.readFileSync(f, 'utf8');
  const crlf = s.includes('\r\n');
  if (crlf) s = s.replace(/\r\n/g, '\n');
  if (!s.includes(a)) throw new Error(f + ' introuvable: ' + a.slice(0, 70));
  s = all ? s.split(a).join(b) : s.replace(a, b);
  if (crlf) s = s.replace(/\n/g, '\r\n');
  fs.writeFileSync(f, s);
};

// ── Textes du site : les quatre modes remplacent l'ancien vocabulaire ──
const OLD = 'multijoueur en salons privés, entraînement par thème, défi chronométré et classement personnel.';
const NEW = 'quatre modes de jeu (Mode Aventure, Défis Rapides, Quiz Thématique, Mon Parcours) et des parties en famille dans des salons privés.';
rep('src/i18n/translations.ts', OLD, NEW);
rep('index.html', OLD, NEW);
rep('src/i18n/translations.ts', "      cta: 'Lancer l’entraînement'", "      cta: 'Découvrir les modes de jeu'");

// ── Version 1.3.0 partout ──
rep('src/components/game/SettingsModal.tsx', "const APP_VERSION = 'v1.2.0';", "const APP_VERSION = 'v1.3.0';");
rep('android/app/build.gradle', 'versionCode 31', 'versionCode 32');
rep('android/app/build.gradle', 'versionName "1.2.0"', 'versionName "1.3.0"');
rep('ios/App/App.xcodeproj/project.pbxproj', 'MARKETING_VERSION = 1.1.2;', 'MARKETING_VERSION = 1.3.0;', true);
rep('ios/App/App.xcodeproj/project.pbxproj', 'CURRENT_PROJECT_VERSION = 1;', 'CURRENT_PROJECT_VERSION = 32;', true);
rep('capacitor.config.ts', "backgroundColor: '#0e0b14',", "backgroundColor: '#0a3d56',", true);
rep('capacitor.config.ts', "    backgroundColor: '#0e0b14',", "    backgroundColor: '#0a3d56',", true);
console.log('ok');
