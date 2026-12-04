# Publication sur les stores avec le quiz multijoueur

État : le quiz « Multijoueur » est disponible dans les applications (iOS / Android) depuis la version **1.1.18** préparée ici, en plus du site web. Ce document liste ce qu'il faut déclarer et vérifier avant d'envoyer les builds. **Les formulations religieuses restent à faire relire par une personne de science.**

## Ce qui change dans l'app
- Tuile **Multijoueur** visible aussi en natif (Quiz → Multijoueur).
- **Pas de texte libre** en natif : le nom de joueur se choisit dans une liste de 16 prénoms (`NATIVE_NAMES`, `src/features/multiplayer/constants.ts`) ; avatars = symboles sans visage. Le site web garde le pseudo libre (≤ 16 caractères).
- Pas de messagerie, pas d'amis, pas de classement mondial : des salles privées à code (5 caractères), 2 à 10 joueurs.
- Message en natif : « Demande l'accord d'un adulte avant de jouer en ligne. »
- Le bouton « Inviter » partage un lien `https://playnour.online/play?salle=CODE` (ouvre la version web, où l'on peut jouer) avec le code ; il n'y a pas de lien universel vers l'app.
- Données envoyées à Firebase (Google), le temps d'une partie : identifiant anonyme, nom choisi, avatar, réponses, points ; suppression automatique par la politique TTL (6 h) **à créer dans la console Firebase** (voir `docs/MULTIJOUEUR.md`) : à faire AVANT l'envoi aux stores.

Vérifié : l'inscription anonyme Firebase accepte les origines des apps (`capacitor://localhost`, `https://localhost`), la clé n'est pas restreinte par référent.

## Apple (App Store Connect)
- **Confidentialité de l'app → Données collectées** : ajouter *Identifiants → ID utilisateur* et *Usage → Contenu de jeu* ; finalité *Fonctionnalité de l'app* ; non utilisées pour le suivi. (Liées à l'identité : coché par prudence, car l'identifiant anonyme les relie au joueur.) Garder *Interactions avec le produit* (PostHog). `PrivacyInfo.xcprivacy` est à jour.
- **Classification d'âge** : contenu généré par les utilisateurs **Non** (liste fermée de prénoms), accès web illimité **Non**. Ne pas cocher « Enfants » (interdit les analytics tiers) ; si vous le faites un jour, il faudra retirer PostHog.
- **Notes pour l'examen** : mettre à jour avec le paragraphe de `docs/APP_STORE_LISTING.md` (une partie demande deux appareils : l'examinateur peut créer une salle seul pour voir le salon).
- Version : le tag `vX.Y.Z` lance l'envoi TestFlight (compte `gh` à basculer, voir la mémoire du projet).

## Google Play
- **Sécurité des données** : *Collectées* → *ID utilisateur ou d'appareil* (identifiant anonyme) et *Activité dans l'appli* (réponses, points) ; but : fonctionnement de l'appli ; non partagées ; chiffrées en transit : oui ; suppression : automatique après la partie.
- **Public cible** : si « jusqu'à 12 ans » ou « famille » est coché, la politique Familles s'applique : pas de texte libre ni de contact entre inconnus (respecté), SDK d'analyse à vérifier (PostHog est utilisé). À trancher avant d'envoyer.
- **Classification du contenu (IARC)** : répondre « Oui » à « les utilisateurs peuvent interagir » (la note finale ne change pas) ; aucun partage de position, aucun achat.
- URL de confidentialité : `https://playnour.online/privacy.html` (déjà mise à jour, **à publier avec `firebase deploy --only hosting`**).

## Avant d'envoyer les builds
1. Créer la politique TTL sur `expireAt` (rooms, players, answers).
2. Publier le site (page de confidentialité à jour) — après contrôle de `git status`.
3. Tester sur un vrai téléphone Android (Poco) et un iPhone : créer / rejoindre par code, une partie complète, le partage du lien.
4. Passer la version à 1.1.18 (`android/app/build.gradle`, libellé de `SplashScreen.tsx`), fabriquer l'AAB / l'APK, puis le tag iOS.

## Limites connues
Les bonnes réponses sont lisibles dans le code de l'app (usage familial) ; pas d'App Check ; non testé à plus de 3 joueurs ni sur appareil réel.
