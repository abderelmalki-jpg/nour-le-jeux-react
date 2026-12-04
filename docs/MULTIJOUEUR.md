# Quiz multijoueur (site web)

Un quiz à 2–10 joueurs avec les 120 questions sourcées de Nour (français, arabe, anglais). **Site web uniquement** (`WEB_ONLY_FEATURES_ENABLED`) : rien n'est envoyé depuis les applications iOS/Android.

## Parcours
Menu d'accueil → **Quiz** → tuile **Multijoueur** → pseudo + avatar → **Créer une partie** (code à 5 caractères) ou **Rejoindre** (code, ou lien `https://playnour.online/play?salle=ABCDE`) → salon (chacun clique « Prêt », le créateur lance) → 10 questions de 20 s → classement, podium, **Revanche**.

- Points : 100 par bonne réponse + jusqu'à 50 de bonus de rapidité. Égalité : temps total de réponse le plus court.
- Chaque joueur voit les questions dans sa langue (les questions sont partagées par identifiant).
- Une salle tolère les déconnexions : un joueur absent depuis 35 s n'est plus attendu ; si le créateur disparaît 45 s, le premier joueur connecté reprend la salle.

## Architecture
- `src/features/multiplayer/` : `MultiplayerModal.tsx` (écrans), `hooks.ts` (écoute temps réel, présence, moteur de partie), `roomService.ts` (Firebase), `questions.ts` (banque + points), `constants.ts`, `i18n.ts`.
- Le module est chargé à la demande (`React.lazy` dans `src/App.tsx`).
- **Le créateur arbitre** : il corrige chaque question (transaction Firestore) et publie les points. Les autres joueurs n'écrivent que leur propre réponse.
- Le temps est mesuré avec l'heure du **serveur** (début de question et réponse), jamais avec l'horloge du téléphone.
- Données : `rooms/{code}` (+ `players/{uid}`, `answers/{round}_{q}_{uid}`), connexion Firebase **anonyme**.

## Sécurité (`firestore.rules`)
Testée contre l'émulateur (52 contrôles) : on ne peut pas modifier un score, répondre pour un autre, répondre deux fois ni hors temps, lire les réponses des autres, ni lister les salles. Les anciennes collections de classement en ligne restent fermées. Limite connue : la banque de questions est dans le code du site, donc un joueur très motivé peut lire les bonnes réponses ; une vraie protection demanderait des Cloud Functions.

## Mise en ligne (à faire une seule fois)
1. **Authentification anonyme** : activée dans la console Firebase (fait).
2. **Règles** : `firebase deploy --only firestore:rules --project nour-le-jeux`. Elles **remplacent** les règles actuelles de la console : vérifier d'abord qu'elles n'en contiennent pas d'autres nécessaires (le fichier couvre déjà `rooms`, `site_stats` et `feedbacks`, seuls usages du site).
3. **Suppression automatique** (politique TTL sur le champ `expireAt`, 6 h) pour les groupes de collections `rooms`, `players` et `answers` : console Firebase → Firestore → TTL, ou
   `gcloud firestore fields ttls update expireAt --collection-group=rooms --enable-ttl --project=nour-le-jeux` (idem `players`, `answers`).
4. Publier le site : `npm run build` puis `firebase deploy --only hosting --project nour-le-jeux`.

## Tester en local (émulateur Firebase)
```
firebase emulators:start --only firestore,auth --project nour-le-jeux
VITE_FIREBASE_EMULATOR=1 npx vite build --outDir dist-emu     # jamais publier ce dossier
npx vite preview --outDir dist-emu --port 4180
```
Les scripts `scratch/mp_rules_test.mjs` (règles) et `scratch/mp_ui_test.mjs` (3 joueurs FR/EN/AR, revanche, créateur coupé en cours de partie) sont locaux, non suivis par git.

## Pas dans cette version
Défis différés (mode asynchrone), chat, amis, classement mondial, interface d'administration des questions, apps iOS/Android (déclaration de confidentialité de l'App Store à revoir d'abord).
