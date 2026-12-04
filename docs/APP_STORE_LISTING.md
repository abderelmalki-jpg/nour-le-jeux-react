# 🍎 Fiche App Store : Nour (prête à copier-coller)

Champs à remplir dans App Store Connect → ton app → *Informations sur l'app* et *Version 1.0.4*.
Les longueurs respectent les limites d'Apple (vérifiées).

## Identité & Pack ASO / SEO Multilingue (0 doublon entre Nom, Sous-titre et Mots-clés)

### 🇫🇷 Français (`fr-FR`)
| Champ | Valeur | Limite |
|---|---|---|
| Nom | `Nour : Jeu Islamique & Quiz` (27) | 30 |
| Sous-titre | `À la découverte de ta lumière` (29) | 30 |
| Mots-clés | `livre,interactif,adab,coran,enfant,hadith,musulman,sagesse,famille,educatif,histoire,valeurs` (92) | 100 |

### 🇸🇦 Arabe (`ar-SA`)
| Champ | Valeur | Limite |
|---|---|---|
| Nom | `نور : لعبة ومسابقات إسلامية` (27) | 30 |
| Sous-titre | `قصة وأدب وقرآن للأطفال والأسرة` (30) | 30 |
| Mots-clés | `حديث,وضوء,صلاة,رمضان,حكمة,تعليم,مسلم,أسئلة,ثقافة,أنبياء,سيرة,تربية,أخلاق,مغامرة,حلال,تحدي,دينية` (95) | 100 |

### 🇬🇧 Anglais (`en-US` / `en-GB`)
| Champ | Valeur | Limite |
|---|---|---|
| Nom | `Nour: Islamic Game & Quiz` (25) | 30 |
| Sous-titre | `Quran, Hadith & Adab RPG Kids` (29) | 30 |
| Mots-clés | `muslim,halal,ramadan,salah,wudu,stories,family,trivia,prophets,manners,arabic,educational,adventure` (99) | 100 |

### Paramètres communs
| Champ | Valeur |
|---|---|
| Catégorie principale | **Jeux** → sous-catégorie *Jeux de rôle* |
| Catégorie secondaire | **Éducation** |
| URL d'assistance | `https://playnour.online` |
| URL de politique de confidentialité | `https://playnour.online/privacy.html` |
| Copyright | `© 2026 Nour Studios` |

> ⚠️ `public/privacy.html` a été mise à jour (iOS, PostHog, paiements web uniquement). **Redéploie le site**
> (`firebase deploy --only hosting`) pour que l'URL affiche la nouvelle version avant la soumission.

## Positionnement

Nour est un **livre interactif**, pas un jeu de rôle : on lit (ou on écoute), on touche pour avancer,
on choisit. On ne dirige pas un personnage librement. **Règle : ne jamais vendre ce que l'app ne fait pas.**

## Texte promotionnel (iOS, modifiable sans nouvelle version, 170 max)

> Un livre interactif : suis Othmân et sa maman Noura, fais tes choix et découvre l'adab au fil de 5 chapitres. Gratuit, sans publicité.

## Description courte (Google Play, 80 max)

> Un livre interactif où tes choix t'apprennent l'adab. Découvre ta lumière.

## Description (iOS et Google Play, 4000 max)

> Un livre interactif où tes choix t'apprennent l'adab et les valeurs de l'islam.
>
> Suis le jeune Othmân, guidé par sa maman Noura. Tout commence dans un petit coin de sa chambre. Puis vient le village, ses rencontres, la mosquée, et enfin les chemins les plus reculés de sa région.
>
> À chaque rencontre, une histoire. À chaque histoire, un choix : que ferais-tu à sa place ?
>
> Ici, pas de magie, pas d'épée. Ce qu'Othmân affronte, ce sont ses doutes, que le Waswâs lui souffle tout bas.
>
> ★ CINQ CHAPITRES
> • Le premier pas : sortir de sa chambre et aller vers les autres
> • La colère : apprendre la douceur (hilm)
> • L'épreuve : ne pas abandonner et faire confiance à Allah (tawakkul)
> • La reconnaissance : la bonté envers ceux qui t'aiment, tes parents
> • La persévérance : continuer jusqu'au sommet (sabr)
>
> ★ COMMENT ÇA SE JOUE
> Tu lis l'histoire à ton rythme, tu touches pour avancer et tu choisis les réponses. La plupart des répliques peuvent aussi être écoutées.
>
> ★ AUTOUR DE L'HISTOIRE
> • Des quiz : plus de 130 questions, avec explications et sources
> • De petits gestes à faire dans la vraie vie, comme ranger son lit ou remercier ses parents
>
> POUR TOUTE LA FAMILLE
> Sans violence, sans publicité, sans achat intégré et sans création de compte. En français, en arabe et en anglais.
>
> Le premier pas est le plus difficile. Viens découvrir ta lumière.

> ⚠️ Les formulations religieuses sont à faire relire par une personne de science avant publication.
> La lecture à voix haute ne couvre pas toutes les répliques (vérifiée surtout en français).
> Les versions anglaise et arabe de cette description restent à écrire.

## Nouveautés de la version 1.0.4

> Première version sur iPhone et iPad : aventure complète en 3 chapitres, quiz de sagesse, rappel quotidien facultatif.

## Classification d'âge (questionnaire)

- Violence, contenu sexuel, jeux d'argent, horreur, alcool/drogues, langage grossier : **Aucun**.
- Combats : les « duels » sont des dialogues symboliques contre le doute et la colère → **pas de violence représentée**.
- Accès web illimité : **Non** · Contenu généré par les utilisateurs : **Non** (dans l'app, le nom de joueur du quiz à plusieurs se choisit dans une liste de prénoms : aucun texte libre, aucune messagerie).
- Résultat attendu : **4+** (ou 9+ selon l'avis d'Apple).
- Ne **pas** cocher la catégorie « Enfants » : elle interdit les outils d'analytics tiers et impose des règles très strictes.

## Confidentialité de l'app (étiquettes)

- **Suivi (tracking)** : Non. Pas de boîte ATT.
- **Données collectées** : *Usage → Interactions avec le produit*, **non liées à l'identité**, finalité **Analytics**.
- **Quiz à plusieurs** (depuis la version 1.1.18) : *Identifiants → ID utilisateur* (identifiant anonyme Firebase) et *Usage → Contenu de jeu* (réponses, points), finalité **Fonctionnalité de l'app**, non utilisés pour le suivi. Voir `docs/PUBLICATION_STORES.md`.
- Tout le reste : **Données non collectées** (pas de compte, localisation, contacts, achats, identifiant publicitaire).
- Cela correspond au fichier `ios/App/App/PrivacyInfo.xcprivacy`.

## Notes pour l'équipe de relecture Apple

> Nour est un jeu éducatif narratif gratuit. Il n'y a ni compte, ni achat intégré, ni publicité, ni contenu communautaire.
> Aucune identification n'est nécessaire : lancez l'app et touchez « Jouer ». Le seul accès demandé est l'autorisation facultative
> de notifications locales pour un rappel quotidien. Les analytics sont anonymes (pas d'enregistrement d'écran, pas de suivi).
>
> Quiz à plusieurs (Quiz → Multijoueur) : jeu en salle privée à code de 5 caractères, 2 à 10 joueurs, connexion anonyme (aucun compte).
> Le nom de joueur se choisit dans une liste de prénoms : aucun texte libre, aucune messagerie, aucun contenu d'utilisateur.
> Pour tester seul : touchez « Créer une partie » pour voir le salon et son code ; une partie demande au moins deux appareils
> (le second rejoint avec le code). Données supprimées automatiquement quelques heures après la partie.

## Captures d'écran (obligatoires)

- iPhone **6,9"** : 1320 × 2868 (ou 1290 × 2796). Minimum 3, idéal 5–6 : écran-titre, dialogue, carte du voyage, quiz, quêtes, fin de chapitre.
- iPad : **non requis** — la v1 est limitée à l'iPhone (`TARGETED_DEVICE_FAMILY = 1`). Pour ajouter l'iPad plus tard, remettre `"1,2"` dans le projet Xcode et fournir des captures 2064 × 2752.
- Les captures se prennent depuis un iPhone via TestFlight (puis recadrage), ou depuis le simulateur Xcode d'un Mac.

## À faire une fois le premier build sur TestFlight

1. Tester sur un vrai iPhone : encoche et barre d'accueil, son (mode silencieux), notifications, rotation.
2. Ajuster les marges si besoin (`contentInset` dans `capacitor.config.ts`).
3. Remplir la fiche, ajouter le build, **Soumettre pour examen**.
