# Notifications de NOUR (à mettre en place plus tard)

But : donner envie de revenir chaque jour (rétention), par un défi ou une invitation, jamais par la culpabilité.

## Règles

- **Une notification par jour au maximum**, à l'heure choisie par le joueur ; désactivable dans les réglages (et demandée avec accord, public familial : règles « Familles » Google Play et App Store).
- **Notifications locales** (Capacitor Local Notifications) : rien n'est envoyé à un serveur, aucune donnée.
- **Ton neutre**, valable pour un adulte comme pour un enfant ; tutoiement comme dans le jeu.
- **Jamais de culpabilité ni de pression religieuse** (pas de « tu n'as pas joué », « tu as négligé… »). Une question ou un défi positif.
- Les variables entre accolades viennent des données locales : `{record}`, `{theme}`, `{etoiles}`, `{niveau_suivant}`, `{jours}`.
- Arabe et formulations religieuses : à faire relire avant publication.

## Formules

### 1. Battre son record
| FR | EN | AR |
|---|---|---|
| Ton record est de {record}. Aujourd'hui, tu le bats ? | Your record is {record}. Will you beat it today? | رَقْمُكَ الْقِيَاسِيُّ {record}. هَلْ تَتَجَاوَزُهُ الْيَوْمَ؟ |
| 2 minutes, un nouveau record ? Le défi t'attend. | 2 minutes, a new record? The challenge is waiting. | دَقِيقَتَانِ وَرَقْمٌ جَدِيدٌ؟ التَّحَدِّي فِي انْتِظَارِكَ. |
| Tu es à quelques points de ton record. On essaie ? | You're a few points from your record. Shall we try? | أَنْتَ قَرِيبٌ مِنْ رَقْمِكَ الْقِيَاسِيِّ. نُحَاوِلُ؟ |

### 2. Réviser un thème
| FR | EN | AR |
|---|---|---|
| Et si tu révisais l'adab aujourd'hui ? 10 questions, 3 minutes. | How about revising adab today? 10 questions, 3 minutes. | مَا رَأْيُكَ فِي مُرَاجَعَةِ الْأَدَبِ الْيَوْمَ؟ 10 أَسْئِلَةٍ فِي 3 دَقَائِقَ. |
| Tawhîd : es-tu sûr de tout savoir ? 10 questions pour le vérifier. | Tawhid: are you sure you know it all? 10 questions to check. | التَّوْحِيدُ: هَلْ أَنْتَ مُتَأَكِّدٌ مِنْ مَعْرِفَتِكَ؟ 10 أَسْئِلَةٍ لِلتَّحَقُّقِ. |
| La prière et la purification, tu maîtrises ? Une révision rapide ? | Prayer and purification: do you master them? A quick review? | الصَّلَاةُ وَالطَّهَارَةُ: هَلْ تُتْقِنُهُمَا؟ مُرَاجَعَةٌ سَرِيعَةٌ؟ |
| Une page de la Sîra par jour : 10 questions sur la vie du Prophète ﷺ. | A page of the Sira each day: 10 questions on the Prophet's life ﷺ. | صَفْحَةٌ مِنَ السِّيرَةِ كُلَّ يَوْمٍ: 10 أَسْئِلَةٍ عَنْ حَيَاةِ النَّبِيِّ ﷺ. |
| Tu as raté {n} questions sur {theme}. Elles t'attendent pour une revanche. | You missed {n} questions on {theme}. They're waiting for a rematch. | أَخْطَأْتَ فِي {n} أَسْئِلَةٍ عَنْ {theme}. تَنْتَظِرُكَ لِجَوْلَةٍ جَدِيدَةٍ. |

### 3. Progression et niveaux
| FR | EN | AR |
|---|---|---|
| Plus que {etoiles} étoiles pour devenir {niveau_suivant}. Une partie suffit peut-être. | Only {etoiles} stars to become {niveau_suivant}. One game may be enough. | بَقِيَتْ {etoiles} نَجْمَةً لِتُصْبِحَ {niveau_suivant}. قَدْ تَكْفِي لُعْبَةٌ وَاحِدَةٌ. |
| Ta série dure depuis {jours} jours. On la prolonge ? | Your streak is {jours} days long. Keep it going? | سِلْسِلَتُكَ مُسْتَمِرَّةٌ مُنْذُ {jours} أَيَّامٍ. نُوَاصِلُ؟ |
| Ton bonus du jour est prêt : étoiles et jokers t'attendent. | Your daily bonus is ready: stars and jokers are waiting. | مُكَافَأَتُكَ الْيَوْمِيَّةُ جَاهِزَةٌ: النُّجُومُ وَالْمُسَاعَدَاتُ فِي انْتِظَارِكَ. |

### 4. Jouer en famille
| FR | EN | AR |
|---|---|---|
| Ce soir, un quiz en famille ? Un code suffit pour jouer ensemble. | A family quiz tonight? One code is all it takes. | مُسَابَقَةٌ عَائِلِيَّةٌ اللَّيْلَةَ؟ رَمْزٌ وَاحِدٌ يَكْفِي. |
| Revanche ? La dernière partie en famille s'est jouée à quelques points. | Rematch? The last family game was decided by a few points. | جَوْلَةُ ثَأْرٍ؟ حُسِمَتْ آخِرُ لُعْبَةٍ عَائِلِيَّةٍ بِفَارِقِ نِقَاطٍ قَلِيلَةٍ. |

### 5. Moments de l'année (à n'envoyer que le jour concerné)
| FR | EN | AR |
|---|---|---|
| Jumu'a mubaraka ! 10 questions sur le vendredi et ses vertus ? | Jumu'ah mubarakah! 10 questions on Friday and its virtues? | جُمُعَةٌ مُبَارَكَةٌ! 10 أَسْئِلَةٍ عَنْ يَوْمِ الْجُمُعَةِ وَفَضْلِهِ؟ |
| Ramadan approche : révise le jeûne et ses règles en famille. | Ramadan is near: revise fasting and its rules as a family. | رَمَضَانُ يَقْتَرِبُ: رَاجِعُوا الصِّيَامَ وَأَحْكَامَهُ مَعَ الْعَائِلَةِ. |
| Les dix jours de Dhoul-Hijja : un quiz sur le Hajj ? | The ten days of Dhul-Hijjah: a quiz on Hajj? | الْعَشْرُ مِنْ ذِي الْحِجَّةِ: مُسَابَقَةٌ عَنِ الْحَجِّ؟ |

## Questions d'accroche par période (curiosité)

Principe : une vraie question liée au moment de l'année, un léger doute (« Tu hésites ? »), et la notification **ouvre directement le quiz sur ce thème**. La réponse doit exister dans la banque de questions (à vérifier pour chaque formule avant de l'activer).

Les dates sont calculées sur l'appareil avec le calendrier hégirien (`Intl` avec `islamic-umalqura`) ; comme le début des mois dépend de l'observation de la lune, on envoie « … approche » quelques jours avant, jamais une date affirmée.

| Période | Quand l'envoyer | Exemple (FR) |
|---|---|---|
| Avant Ramadan | 7 à 3 jours avant | Ramadan dure 29 ou 30 jours : sais-tu pourquoi ? Révise le jeûne avant qu'il commence. |
| Ramadan | pendant | Qui doit jeûner, et qui en est dispensé ? 10 questions pour ne plus hésiter. |
| 10 dernières nuits | à partir du 20 Ramadan | Laylat al-Qadr est « meilleure que mille mois » : dans quelle sourate est-ce dit ? |
| Avant l'Aïd al-Fitr | 2 jours avant | La zakât al-fitr se donne quand, et pour qui ? La réponse t'attend. |
| 10 jours de Dhoul-Hijja | 1er Dhoul-Hijja | Quels sont les piliers du Hajj ? Tu hésites ? Un quiz pour les revoir. |
| Jour de 'Arafa | 9 Dhoul-Hijja | Pourquoi le jeûne du jour de 'Arafa est-il si recommandé ? |
| Nouvel an de l'hégire | 1er Muharram | Pourquoi le calendrier musulman commence-t-il avec l'hégire ? |
| 'Âchoûrâ' | 9-10 Muharram | Que s'est-il passé le jour de 'Âchoûrâ' avec Moussa (Moïse) ? |
| Chaque vendredi | vendredi matin | Quelle sourate est-il recommandé de lire le vendredi ? |
| Jours blancs | 13 au 15 de chaque mois hégirien | Les « jours blancs » : sais-tu lesquels et pourquoi ce nom ? |

À éviter dans ces questions : les sujets où les avis divergent fortement (dates exactes d'événements contestés, célébrations sur lesquelles les savants ne s'accordent pas). On reste sur ce qui fait consensus et qui est sourcé dans la banque.

## À éviter

- La culpabilité (« Tu nous manques », « Tu n'as pas joué depuis… »).
- La pression religieuse (« Tu as négligé ta religion »).
- Plus d'une notification par jour, ou la nuit.
- Les promesses fausses (« 1 minute » pour une partie de 3 minutes).
