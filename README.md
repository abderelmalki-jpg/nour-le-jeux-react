# 🌟 NOUR — Le Quiz sur l'Adab (نُور)
### Quiz islamique familial multijoueur (v1.2.0)

> **« Les bonnes manières de l'islam, en question. »**
> Un quiz familial : 2 à 10 joueurs dans un salon privé avec un code de partie, plus de 150 questions trilingues (français, arabe, anglais) sur l'adab et les connaissances islamiques, avec les références du Coran et de la Sunnah citées à chaque réponse.

Le mode histoire en cinq chapitres a été définitivement abandonné (voir le mot du concepteur sur [playnour.online](https://playnour.online)). L'identité visuelle ne comporte **aucune représentation d'êtres vivants** : uniquement la calligraphie نُور, la lanterne dorée, l'étoile à 8 branches et des motifs géométriques.

---

## 🎮 Les modes de jeu

1. **Multijoueur familial** (mode principal) : salons privés de 2 à 10 joueurs, code à 5 caractères, 10 questions tirées au sort (20 s chacune), points de rapidité, podium et revanche instantanée. Aucun chat, aucun inconnu.
2. **Entraînement** : révision par thème et par niveau (Débutant / Intermédiaire / Étudiant).
3. **Défi chrono** : 2 minutes pour battre son record.
4. **Classement personnel** : conservé uniquement sur l'appareil.

---

## 📱 Où et Comment Jouer ?

- **🌐 Web** : [https://playnour.online](https://playnour.online) (par défaut) — le jeu se joue sur `/play`
- **📱 Android (APK)** : construit via `android/build_apk.bat` (voir ci-dessous)
- **🍎 iOS** : build et envoi TestFlight automatiques via GitHub Actions — voir [`docs/IOS_TESTFLIGHT.md`](./docs/IOS_TESTFLIGHT.md)

---

## 💻 Développement & Lancement Local

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement local
npm run dev

# 3. Vérifier les types
npm run lint

# 4. Compiler la version Web de production
npm run build

# 5. Synchroniser avec Capacitor (Android + iOS)
npx cap sync android && npx cap sync ios

# 6. Compiler l'APK Android
cmd.exe /c android\build_apk.bat

# 7. Régénérer les icônes natifs depuis le logo (après modification du médaillon)
node scripts/generate_store_icons.mjs
```

### Multijoueur (Firebase)
Le temps réel repose sur Firestore (`rooms/{code}` + `players` + `answers`), avec un modèle « le créateur arbitre ». Voir [`docs/MULTIJOUEUR.md`](./docs/MULTIJOUEUR.md) pour les règles Firestore et le test via émulateurs.

### Structure
- `src/components/QuizHomeScreen.tsx` — écran d'accueil du jeu
- `src/components/IslamicQuizModal.tsx` — entraînement / défi / classement
- `src/features/multiplayer/` — salons privés (code, lobby, partie, podium)
- `src/data/quizBank/` — banques de questions trilingues (`adabBank.ts` en tête)
- `src/components/landing/` — site vitrine

---
*Projet développé avec sobriété pour les familles : sans publicité, sans achat intégré, sans compte.*
