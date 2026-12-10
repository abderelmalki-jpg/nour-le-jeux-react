// Textes du site vitrine de NOUR — Le Quiz sur l'Adab (multijoueur familial).
// L'ancien mode histoire (livre interactif, 5 chapitres, personnages) a été retiré.
// ⚠️ Les textes arabes sont à faire relire par un arabophone natif.

export type Language = 'fr' | 'en' | 'ar';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Translations {
  navbar: {
    play: string;
    playFamily: string;
    howTo: string;
    themes: string;
    family: string;
    faq: string;
    brand: string;
    brandArabic: string;
  };
  hero: {
    badge: string;
    title: string;
    titleLine: string;
    description: string;
    ctaPlay: string;
    ctaMulti: string;
    feature1: string;
    feature2: string;
    feature3: string;
    downloadApk: string;
    playOnline: string;
    facts: string;
  };
  howTo: {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    note: string;
  };
  themes: {
    badge: string;
    title: string;
    subtitle: string;
    adabTitle: string;
    adabDesc: string;
    othersTitle: string;
    othersDesc: string;
    sourcesTitle: string;
    sourcesDesc: string;
    cta: string;
  };
  familySection: {
    badge: string;
    title: string;
    subtitle: string;
    item1Title: string;
    item1Desc: string;
    item2Title: string;
    item2Desc: string;
    item3Title: string;
    item3Desc: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  creatorLetter: {
    badge: string;
    title: string;
    authorSubtitle: string;
    authorName: string;
    authorBio: string;
    openLetter: string;
    greeting: string;
    dearParents: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    p5: string;
    p6: string;
    calloutQuote: string;
  };
  preFooter: {
    badge: string;
    title: string;
    description: string;
    ctaPlay: string;
    ctaMulti: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
  };
  tester: {
    title: string;
  };
  footer: {
    tagline: string;
    play: string;
    downloadApk: string;
    privacy: string;
    faq: string;
    madeWith: string;
    copyright: string;
    subBrand: string;
    description: string;
  };
  mobileSticky: {
    title: string;
    subtitle: string;
    cta: string;
  };
}

export const translations: Record<Language, Translations> = {
  // ════════════════════════════════════════════════════════════════════
  // FRANÇAIS
  // ════════════════════════════════════════════════════════════════════
  fr: {
    navbar: {
      brand: 'NOUR',
      brandArabic: 'نُور',
      play: 'Jouer',
      playFamily: 'Jouer en famille',
      howTo: 'Comment jouer',
      themes: 'Les thèmes',
      family: 'Pour les familles',
      faq: 'FAQ'
    },
    hero: {
      badge: 'Quiz islamique familial — multijoueur',
      title: 'NOUR — Le Quiz sur l’Adab',
      titleLine: 'Les bonnes manières de l’islam, en question',
      description:
        'Un quiz familial multijoueur : 2 à 10 joueurs dans un salon privé avec un code de partie. Plus de 1000 questions trilingues sur l’adab et les connaissances islamiques, avec les références du Coran et de la Sunnah citées à chaque réponse.',
      ctaPlay: 'Jouer en famille',
      ctaMulti: 'Créer un salon privé',
      feature1: 'Multijoueur 2–10 joueurs',
      feature2: '1000+ questions sourcées',
      feature3: 'Français · العربية · English',
      downloadApk: 'Application Android (APK)',
      playOnline: 'Jouer dans le navigateur',
      facts: 'Gratuit · Sans publicité · Sans achat intégré'
    },
    howTo: {
      badge: 'Comment jouer',
      title: 'Un salon, un code, et la partie commence',
      subtitle: 'Trois étapes suffisent pour lancer un quiz en famille',
      step1Title: 'Crée la partie',
      step1Desc: 'Choisis ton pseudo et ton avatar, puis crée un salon privé. Un code à 5 caractères est généré automatiquement.',
      step2Title: 'Invite ta famille',
      step2Desc: 'Partage le code ou le lien d’invitation. Jusqu’à 10 joueurs rejoignent depuis leur téléphone, tablette ou ordinateur.',
      step3Title: 'Répondez ensemble',
      step3Desc: '10 questions tirées au sort, 20 secondes chacune : la rapidité rapporte des points. Le gagnant est déclaré à la fin, et la revanche est instantanée.',
      note: 'Sur Android, les joueurs choisissent leur nom dans une liste de prénoms (aucun texte libre) et toutes les données de partie sont supprimées automatiquement après 6 heures.'
    },
    themes: {
      badge: 'Les thèmes',
      title: 'L’Adab au cœur du jeu',
      subtitle: 'Un thème central dédié aux bonnes manières, entouré de grands thèmes de connaissances islamiques',
      adabTitle: 'Adab & Bonnes Manières',
      adabDesc:
        'Le thème phare : la véracité, la maîtrise de la colère, la douceur, le pardon, la bonté envers les parents, les invocations du quotidien, l’adab du repas et du voisinage.',
      othersTitle: '8 grands thèmes',
      othersDesc:
        'Croyance & Tawhîd, Coran & Sourates, Prière & Purification, Jeûne/Zakât/Hajj, Vie du Prophète ﷺ, Prophètes & Messagers, Compagnons, Éthique & Invocations.',
      sourcesTitle: 'Réponses sourcées',
      sourcesDesc:
        'Chaque explication cite sa source : verset du Coran ou hadith authentique avec sa référence. On apprend en vérifiant.',
      cta: 'Découvrir les modes de jeu'
    },
    familySection: {
      badge: 'Pour les familles',
      title: 'Un jeu pensé pour jouer ensemble',
      subtitle: 'Sain, sobre et sans compromis sur les valeurs',
      item1Title: 'Salons privés',
      item1Desc: 'Aucun inconnu : on ne joue qu’avec la famille et les amis invités par code. Aucune discussion, aucun chat.',
      item2Title: 'Sans publicité ni achat',
      item2Desc: 'Le jeu est entièrement gratuit. Pas de publicité, pas d’achat intégré, pas de compte à créer.',
      item3Title: 'Trois langues',
      item3Desc: 'Interface et questions en français, en arabe (avec les textes originaux) et en anglais.',
    },
    faq: {
      badge: 'Questions fréquentes',
      title: 'Tout ce qu’il faut savoir',
      subtitle: 'Les réponses aux questions que se posent les parents avant d’installer NOUR',
      items: [
        {
          q: 'NOUR est-il toujours un jeu d’histoire ?',
          a: 'Non. Le mode histoire en cinq chapitres a été définitivement abandonné. NOUR est désormais un quiz islamique éducatif et familial : quatre modes de jeu (Mode Aventure, Défis Rapides, Quiz Thématique, Mon Parcours) et des parties en famille dans des salons privés.'
        },
        {
          q: 'Pourquoi n’y a-t-il plus de personnages ni d’images ?',
          a: 'Suite à l’avis d’un savant sur la représentation, toutes les images de personnages, d’animaux et les illustrations narratives ont été retirées, ainsi que les vidéos. Le jeu utilise désormais uniquement la calligraphie, des motifs géométriques et des objets (lanterne, livre, croissant).'
        },
        {
          q: 'Comment jouer en famille ?',
          a: 'Un joueur crée la partie et obtient un code à 5 caractères. Les autres rejoignent avec ce code ou via le lien d’invitation : jusqu’à 10 joueurs, chacun sur son appareil. Ensuite, 10 questions tirées au sort, 20 secondes par question, points de rapidité, podium et revanche.'
        },
        {
          q: 'Combien de questions contient le jeu ?',
          a: 'Plus de 1000 questions trilingues (français, arabe, anglais) : le thème « Adab & Bonnes Manières » avec 30 questions dédiées, puis 8 grands thèmes (Croyance, Coran, Prière, Piliers, Vie du Prophète ﷺ, Prophètes, Compagnons, Éthique).'
        },
        {
          q: 'Les réponses sont-elles fiables ?',
          a: 'Chaque explication cite sa source : verset du Coran ou hadith avec sa référence (Al-Bukhârî, Muslim, Abû Dâwûd, At-Tirmidhî…). Le jeu ne remplace pas l’apprentissage auprès d’un enseignant : il sert de support de révision en famille.'
        },
        {
          q: 'Le jeu est-il vraiment gratuit ?',
          a: 'Oui : sans publicité, sans achat intégré, sans inscription. La version navigateur est jouable directement sur playnour.online, et une application Android (APK) est téléchargeable.'
        },
        {
          q: 'Que deviennent les données de nos parties ?',
          a: 'Les scores et records personnels restent sur l’appareil. En multijoueur, le pseudo, l’avatar et les réponses transitent par Firebase le temps de la partie, puis sont supprimés automatiquement (au bout de 6 heures maximum). Aucun compte, aucun e-mail.'
        },
        {
          q: 'À partir de quel âge ?',
          a: 'Le jeu est conçu pour les enfants à partir de 7 ans accompagnés de leurs parents. Les niveaux Débutant / Intermédiaire / Étudiant permettent à chacun de progresser à son rythme.'
        }
      ]
    },
    creatorLetter: {
      badge: 'Mot du concepteur',
      title: 'Une décision importante',
      authorSubtitle: 'Père de famille & développeur indépendant',
      authorName: 'Abderrahmane El Malki',
      authorBio: 'Concepteur de NOUR',
      openLetter: 'Lettre ouverte aux familles',
      greeting: 'As-salâmu ʿalaykum,',
      dearParents: 'Chers parents,',
      p1: 'NOUR est né d’une envie simple : offrir à nos enfants un jeu islamique sain, où l’on apprend en jouant. Le jeu a d’abord pris la forme d’un livre interactif avec des personnages et cinq chapitres.',
      p2: 'Après avoir consulté un savant sur la question de la représentation dans les jeux, il m’est apparu clairement que cette voie devait changer. J’ai donc pris une décision : retirer tout le mode histoire, tous les personnages et toutes les images du jeu.',
      p3: 'NOUR devient ce qu’il devait être depuis le début : un quiz familial sur l’adab. Les bonnes manières, la maîtrise de soi, la bonté envers les parents, la patience — autant de valeurs enseignées par le Coran et la Sunnah, révisées en famille autour d’une partie.',
      p4: 'Chaque question est sourcée, chaque explication cite sa référence. Les trois langues sont conservées, car la connaissance doit circuler : en arabe avec les textes originaux, en français et en anglais pour les familles d’ici et d’ailleurs.',
      p5: 'Merci à toutes les familles qui ont testé le jeu, envoyé leurs retours et soutenu ce projet. C’est votre confiance qui guide chaque décision.',
      p6: 'Que cette lumière profite à vos foyers et à vos enfants.',
      calloutQuote: 'Le meilleur d’entre vous est celui qui a le meilleur comportement envers sa famille.'
    },
    preFooter: {
      badge: 'Prêt à jouer ?',
      title: 'Lancez votre première partie en famille',
      description:
        'Créez un salon privé, partagez le code et répondez ensemble aux questions d’adab. Gratuit, sans publicité, sans inscription.',
      ctaPlay: 'Jouer maintenant',
      ctaMulti: 'Créer un salon',
      benefit1: 'Gratuit',
      benefit2: 'Sans publicité',
      benefit3: '2 à 10 joueurs'
    },
    tester: {
      title: 'Donner mon avis sur le jeu'
    },
    footer: {
      tagline: 'Le Quiz sur l’Adab, en famille',
      play: 'Jouer au quiz',
      downloadApk: 'Télécharger l’APK Android',
      privacy: 'Politique de confidentialité',
      faq: 'FAQ',
      madeWith: 'Conçu avec sobriété pour les familles',
      copyright: '© 2026 Nour Studios — NOUR : Le Quiz sur l’Adab',
      subBrand: 'Nour Studios',
      description: 'Quiz islamique familial multijoueur : adab et connaissances islamiques, en français, arabe et anglais.'
    },
    mobileSticky: {
      title: 'NOUR — Le Quiz sur l’Adab',
      subtitle: 'Multijoueur familial · 1000+ questions · 3 langues',
      cta: 'Jouer'
    }
  },

  // ════════════════════════════════════════════════════════════════════
  // ENGLISH
  // ════════════════════════════════════════════════════════════════════
  en: {
    navbar: {
      brand: 'NOUR',
      brandArabic: 'نُور',
      play: 'Play',
      playFamily: 'Play as a family',
      howTo: 'How to play',
      themes: 'Themes',
      family: 'For families',
      faq: 'FAQ'
    },
    hero: {
      badge: 'Family Islamic quiz — multiplayer',
      title: 'NOUR — The Adab Quiz',
      titleLine: 'Islamic good manners, one question at a time',
      description:
        'A family multiplayer quiz: 2 to 10 players in a private room with a game code. 1000+ trilingual questions on adab and Islamic knowledge, with Quran and Sunnah references cited for every answer.',
      ctaPlay: 'Play as a family',
      ctaMulti: 'Create a private room',
      feature1: 'Multiplayer 2–10 players',
      feature2: '1000+ sourced questions',
      feature3: 'Français · العربية · English',
      downloadApk: 'Android app (APK)',
      playOnline: 'Play in the browser',
      facts: 'Free · No ads · No in-app purchases'
    },
    howTo: {
      badge: 'How to play',
      title: 'One room, one code, and the game begins',
      subtitle: 'Three steps to start a family quiz',
      step1Title: 'Create the game',
      step1Desc: 'Pick your nickname and avatar, then create a private room. A 5-character code is generated automatically.',
      step2Title: 'Invite your family',
      step2Desc: 'Share the code or the invite link. Up to 10 players join from their phone, tablet or computer.',
      step3Title: 'Answer together',
      step3Desc: '10 random questions, 20 seconds each: speed earns points. The winner is announced at the end, and the rematch is instant.',
      note: 'On Android, players pick their name from a first-name list (no free text), and all game data is automatically deleted after 6 hours.'
    },
    themes: {
      badge: 'Themes',
      title: 'Adab at the heart of the game',
      subtitle: 'A central theme dedicated to good manners, surrounded by major Islamic knowledge themes',
      adabTitle: 'Adab & Good Manners',
      adabDesc:
        'The flagship theme: truthfulness, controlling anger, gentleness, forgiveness, kindness to parents, daily supplications, the adab of eating and of neighbours.',
      othersTitle: '8 major themes',
      othersDesc:
        'Creed & Tawhīd, Quran & Surahs, Prayer & Purification, Fasting/Zakāt/Hajj, Life of the Prophet ﷺ, Prophets & Messengers, Companions, Ethics & Supplications.',
      sourcesTitle: 'Sourced answers',
      sourcesDesc:
        'Every explanation cites its source: a Quran verse or an authentic hadith with its reference. Learning while verifying.',
      cta: 'Start training'
    },
    familySection: {
      badge: 'For families',
      title: 'A game designed to play together',
      subtitle: 'Wholesome, sober, and uncompromising on values',
      item1Title: 'Private rooms',
      item1Desc: 'No strangers: you only play with the family and friends you invite by code. No chat, no messaging.',
      item2Title: 'No ads, no purchases',
      item2Desc: 'The game is entirely free. No advertising, no in-app purchases, no account required.',
      item3Title: 'Three languages',
      item3Desc: 'Interface and questions in French, Arabic (with the original texts) and English.',
    },
    faq: {
      badge: 'Frequently asked questions',
      title: 'Everything you need to know',
      subtitle: 'Answers to the questions parents ask before installing NOUR',
      items: [
        {
          q: 'Is NOUR still a story game?',
          a: 'No. The five-chapter story mode has been permanently discontinued. NOUR is now an educational family Islamic quiz: multiplayer private rooms, themed training, a timed challenge and a personal leaderboard.'
        },
        {
          q: 'Why are there no characters or images anymore?',
          a: 'Following a scholar’s ruling on representation, all images of characters and animals, narrative illustrations and videos were removed. The game now uses only calligraphy, geometric patterns and objects (lantern, book, crescent).'
        },
        {
          q: 'How do we play as a family?',
          a: 'One player creates the game and gets a 5-character code. The others join with that code or the invite link: up to 10 players, each on their own device. Then 10 random questions, 20 seconds per question, speed points, podium and instant rematch.'
        },
        {
          q: 'How many questions does the game contain?',
          a: 'Over 1000 trilingual questions (French, Arabic, English): the “Adab & Good Manners” theme with 30 dedicated questions, then 8 major themes (Creed, Quran, Prayer, Pillars, Life of the Prophet ﷺ, Prophets, Companions, Ethics).'
        },
        {
          q: 'Are the answers reliable?',
          a: 'Every explanation cites its source: a Quran verse or a hadith with its reference (Al-Bukhârî, Muslim, Abû Dâwûd, At-Tirmidhî…). The game does not replace learning with a teacher: it is a family revision tool.'
        },
        {
          q: 'Is the game really free?',
          a: 'Yes: no ads, no in-app purchases, no sign-up. The browser version is playable directly on playnour.online, and an Android app (APK) is available for download.'
        },
        {
          q: 'What happens to our game data?',
          a: 'Personal scores and records stay on the device. In multiplayer, the nickname, avatar and answers go through Firebase during the game only, then are automatically deleted (after 6 hours at most). No account, no e-mail.'
        },
        {
          q: 'What age is it for?',
          a: 'The game is designed for children aged 7 and above, together with their parents. Beginner / Intermediate / Student levels let everyone progress at their own pace.'
        }
      ]
    },
    creatorLetter: {
      badge: 'A word from the creator',
      title: 'An important decision',
      authorSubtitle: 'Father & independent developer',
      authorName: 'Abderrahmane El Malki',
      authorBio: 'Creator of NOUR',
      openLetter: 'Open letter to families',
      greeting: 'As-salāmu ʿalaykum,',
      dearParents: 'Dear parents,',
      p1: 'NOUR was born from a simple wish: to offer our children a wholesome Islamic game where learning happens through play. The game first took the shape of an interactive storybook with characters and five chapters.',
      p2: 'After consulting a scholar on the question of representation in games, it became clear to me that this path had to change. So I made a decision: to remove the entire story mode, all characters and all images from the game.',
      p3: 'NOUR becomes what it was meant to be from the start: a family quiz on adab. Good manners, self-control, kindness to parents, patience — values taught by the Quran and the Sunnah, revised together as a family over a game.',
      p4: 'Every question is sourced, every explanation cites its reference. The three languages are kept, because knowledge must travel: in Arabic with the original texts, in French and English for families here and elsewhere.',
      p5: 'Thank you to all the families who tested the game, sent their feedback and supported this project. Your trust guides every decision.',
      p6: 'May this light benefit your homes and your children.',
      calloutQuote: 'The best of you is the one with the best conduct towards his family.'
    },
    preFooter: {
      badge: 'Ready to play?',
      title: 'Start your first family game',
      description:
        'Create a private room, share the code and answer the adab questions together. Free, no ads, no sign-up.',
      ctaPlay: 'Play now',
      ctaMulti: 'Create a room',
      benefit1: 'Free',
      benefit2: 'No ads',
      benefit3: '2 to 10 players'
    },
    tester: {
      title: 'Send feedback about the game'
    },
    footer: {
      tagline: 'The Adab Quiz, as a family',
      play: 'Play the quiz',
      downloadApk: 'Download the Android APK',
      privacy: 'Privacy Policy',
      faq: 'FAQ',
      madeWith: 'Designed with sobriety for families',
      copyright: '© 2026 Nour Studios — NOUR: The Adab Quiz',
      subBrand: 'Nour Studios',
      description: 'Family Islamic multiplayer quiz: adab and Islamic knowledge in French, Arabic and English.'
    },
    mobileSticky: {
      title: 'NOUR — The Adab Quiz',
      subtitle: 'Family multiplayer · 1000+ questions · 3 languages',
      cta: 'Play'
    }
  },

  // ════════════════════════════════════════════════════════════════════
  // العربية
  // ════════════════════════════════════════════════════════════════════
  ar: {
    navbar: {
      brand: 'نُور',
      brandArabic: 'نُور',
      play: 'الْعَبْ',
      playFamily: 'الْعَبْ مَعَ الْعَائِلَةِ',
      howTo: 'كَيْفِيَّةُ اللَّعِبِ',
      themes: 'الْمَوَاضِيعُ',
      family: 'لِلْعَائِلَاتِ',
      faq: 'الْأَسْئِلَةُ الشَّائِعَةُ'
    },
    hero: {
      badge: 'لُعْبَةُ أَسْئِلَةٍ إِسْلَامِيَّةٍ مُتَعَدِّدَةِ الْلَاعِبِينَ',
      title: 'نُور — لُعْبَةُ الْأَدَبِ',
      titleLine: 'حُسْنُ الْمُعَاشَرَةِ فِي الْإِسْلَامِ، سُؤَالًا بَعْدَ سُؤَالٍ',
      description:
        'لُعْبَةُ أَسْئِلَةٍ عَائِلِيَّةٌ مُتَعَدِّدَةُ الْلَاعِبِينَ : مِنْ 2 إِلَى 10 لَاعِبِينَ فِي غُرْفَةٍ خُصُوصِيَّةٍ بِرَمْزٍ. أَكْثَرُ مِنْ 150 سُؤَالًا بِثَلَاثِ لُغَاتٍ عَنِ الْأَدَبِ وَالْمَعَارِفِ الْإِسْلَامِيَّةِ، مَعَ ذِكْرِ الْمَصْدَرِ مِنَ الْقُرْآنِ وَالسُّنَّةِ عِنْدَ كُلِّ إِجَابَةٍ.',
      ctaPlay: 'الْعَبْ مَعَ الْعَائِلَةِ',
      ctaMulti: 'إِنْشَاءُ غُرْفَةٍ خُصُوصِيَّةٍ',
      feature1: 'مُتَعَدِّدُ الْلَاعِبِينَ 2–10',
      feature2: 'أَكْثَرُ مِنْ 150 سُؤَالًا مَصْدَرًا',
      feature3: 'الْعَرَبِيَّةُ · الْفَرَنْسِيَّةُ · الْإِنْجِلِيزِيَّةُ',
      downloadApk: 'تَطْبِيقُ أَنْدْرُوید (APK)',
      playOnline: 'الْعَبْ فِي الْمُتَصَفِّحِ',
      facts: 'مَجَّانِيّ · بِلَا إِعْلَانَاتٍ · بِلَا شِرَاءٍ دَاخِلِيٍّ'
    },
    howTo: {
      badge: 'كَيْفِيَّةُ اللَّعِبِ',
      title: 'غُرْفَةٌ، رَمْزٌ، وَتَبْدَأُ الْمُبَارَاةُ',
      subtitle: 'ثَلَاثُ خُطُوَاتٍ لِبَدْءِ مُسَابَقَةٍ عَائِلِيَّةٍ',
      step1Title: 'أَنْشِئِ الْلُعْبَةَ',
      step1Desc: 'اخْتَرِ اسْمَكَ وَصُورَتَكَ الرَّمْزِيَّةَ، ثُمَّ أَنْشِئِ غُرْفَةً خُصُوصِيَّةً. سَيَتَوَلَّدُ رَمْزٌ مِنْ 5 أَحْرُفٍ تِلْقَائِيًّا.',
      step2Title: 'ادْعُ عَائِلَتَكَ',
      step2Desc: 'شَارِكِ الرَّمْزَ أَوِ رَابِطَ الدَّعْوَةِ. يَنْضَمُّ إِلَى 10 لَاعِبِينَ مِنْ هَوَاتِفِهِمْ أَوِ لَوْحَاتِهِمْ أَوْ حَوَاسِبِهِمْ.',
      step3Title: 'أَجِيبُوا مَعًا',
      step3Desc: '10 أَسْئِلَةٍ مُخْتَارَةٍ عَشْوَائِيًّا، 20 ثَانِيَةً لِكُلِّ سُؤَالٍ : السُّرْعَةُ تَجْلِبُ النِّقَاطَ. يُعْلَنُ الْفَائِزُ فِي النِّهَايَةِ، وَالْإِعَادَةُ فَوْرِيَّةٌ.',
      note: 'عَلَى أَنْدْرُوید يَخْتَارُ الْلَاعِبُونَ أَسْمَاءَهُمْ مِنْ قَائِمَةِ أَسْمَاءٍ (بِلَا نَصٍّ حُرٍّ)، وَتُحْذَفُ بِيَانَاتُ الْلُعْبَةِ تِلْقَائِيًّا بَعْدَ 6 سَاعَاتٍ.'
    },
    themes: {
      badge: 'الْمَوَاضِيعُ',
      title: 'الْأَدَبُ فِي قَلْبِ اللُّعْبَةِ',
      subtitle: 'مَوْضُوعٌ رَئِيسِيٌّ مُخَصَّصٌ لِحُسْنِ الْمُعَاشَرَةِ، مُحَاطٌ بِمَوَاضِيعَ كُبْرَى مِنَ الْمَعَارِفِ الْإِسْلَامِيَّةِ',
      adabTitle: 'الْأَدَبُ وَالْحُسْنُ الْمُعَاشَرَةُ',
      adabDesc:
        'الْمَوْضُوعُ الْأَهَمُّ : الصِّدْقُ، وَكَظْمُ الْغَيْظِ، وَالرِّفْقُ، وَالْعَفْوُ، وَالْبِرُّ بِالْوَالِدَيْنِ، وَأَذْكَارُ الْيَوْمِ، وَأَدَبُ الْأَكْلِ وَالْجِوَارِ.',
      othersTitle: '8 مَوَاضِيعَ كُبْرَى',
      othersDesc:
        'الْعَقِيدَةُ وَالتَّوْحِيدُ، الْقُرْآنُ وَالسُّوَرُ، الصَّلَاةُ وَالطَّهَارَةُ، الصِّيَامُ وَالزَّكَاةُ وَالْحَجُّ، سِيرَةُ النَّبِيِّ ﷺ، الْأَنْبِيَاءُ وَالرُّسُلُ، الصَّحَابَةُ، الْأَخْلَاقُ وَالْأَذْكَارُ.',
      sourcesTitle: 'إِجَابَاتٌ مَصْدَرَةٌ',
      sourcesDesc:
        'كُلُّ شَرْحٍ يَذْكُرُ مَصْدَرَهُ : آيَةٌ مِنَ الْقُرْآنِ أَوْ حَدِيثٌ صَحِيحٌ بِرِوَايَتِهِ. نَتَعَلَّمُ مَعَ التَّحَقُّقِ.',
      cta: 'ابْدَأِ التَّدْرِيبَ'
    },
    familySection: {
      badge: 'لِلْعَائِلَاتِ',
      title: 'لُعْبَةٌ مُصَمَّمَةٌ لِلْلَّعِبِ مَعًا',
      subtitle: 'سَلِيمَةٌ، سَوِيَّةٌ، وَبِلَا مُسَاوِئَةٍ لِلْقِيَمِ',
      item1Title: 'غُرَفٌ خُصُوصِيَّةٌ',
      item1Desc: 'لَا غُرَبَاءَ : لَا تَلْعَبُ إِلَّا مَعَ الْعَائِلَةِ وَالْأَصْدِقَاءِ الْمَدْعُوِّينَ بِرَمْزٍ. بِلَا مُحَاوَرَةٍ وَبِلَا دَرْدَشَةٍ.',
      item2Title: 'بِلَا إِعْلَانَاتٍ وَبِلَا شِرَاءٍ',
      item2Desc: 'اللُّعْبَةُ مَجَّانِيَّةٌ تَمَامًا. لَا إِعْلَانَاتٍ، لَا شِرَاءٍ دَاخِلِيٍّ، وَلَا حَسَابٍ يُطْلَبُ.',
      item3Title: 'ثَلَاثُ لُغَاتٍ',
      item3Desc: 'الْوَاجْهَةُ وَالْأَسْئِلَةُ بِالْعَرَبِيَّةِ (مَعَ النُّصُوصِ الْأَصْلِيَّةِ) وَالْفَرَنْسِيَّةِ وَالْإِنْجِلِيزِيَّةِ.',
    },
    faq: {
      badge: 'الْأَسْئِلَةُ الشَّائِعَةُ',
      title: 'كُلُّ مَا يَجِبُ أَنْ تَعْرِفَهُ',
      subtitle: 'إِجَابَاتٌ عَنْ مَا يَطْرَحُهُ الْآبَاءُ قَبْلَ تَثْبِيتِ «نُور»',
      items: [
        {
          q: 'هَلْ مَازَالَ «نُور» لُعْبَةَ قِصَّةٍ ؟',
          a: 'لَا. تَمَّ التَّخَلِّي نِهَائِيًّا عَنْ وَضْعِ الْقِصَّةِ بِفُصُولِهَا الْخَمْسَةِ. «نُور» الْآنَ لُعْبَةُ أَسْئِلَةٍ إِسْلَامِيَّةٍ تَعْلِيمِيَّةٍ عَائِلِيَّةٍ : مُتَعَدِّدَةُ الْلَاعِبِينَ فِي غُرَفٍ خُصُوصِيَّةٍ، وَتَدْرِيبٌ بِالْمَوْضُوعِ، وَتَحَدٍّ مُوَقَّتٍ، وَسِجِلٌّ شَخْصِيٌّ.'
        },
        {
          q: 'لِمَاذَا لَمْ تَعُدْ هُنَاكَ شَخْصِيَّاتٌ أَوْ صُوَرٌ ؟',
          a: 'بِعَدَمِ فَتْوَى عَالِمٍ حَوْلَ التَّصْوِيرِ، حُذِفَتْ كُلُّ صُوَرِ الشَّخْصِيَّاتِ وَالْحَيَوَانَاتِ وَالْمَشَاهِدُ الْمُصَوَّرَةُ وَالْفِيدْيُوهَاتُ. تَسْتَعْمِلُ اللُّعْبَةُ الْآنَ الْخَطَّ الْعَرَبِيَّ وَالْأَنْمَاطَ الْهَنْدَسِيَّةَ وَالْأَشْيَاءَ فَقَطْ (فَانُوسٌ، كِتَابٌ، هِلَالٌ).'
        },
        {
          q: 'كَيْفَ نَلْعَبُ كَعَائِلَةٍ ؟',
          a: 'يَنْشِئُ لَاعِبٌ اللُّعْبَةَ وَيَحْصُلُ عَلَى رَمْزٍ مِنْ 5 أَحْرُفٍ. يَنْضَمُّ الْآخَرُونَ بِالرَّمْزِ أَوْ بِرَابِطِ الدَّعْوَةِ : إِلَى 10 لَاعِبِينَ، كُلٌّ عَلَى جِهَازِهِ. ثُمَّ 10 أَسْئِلَةٍ عَشْوَائِيَّةٍ، 20 ثَانِيَةً لِكُلِّ سُؤَالٍ، نِقَاطُ السُّرْعَةِ، مِنَصَّةُ الْفَائِزِينَ، وَإِعَادَةٌ فَوْرِيَّةٌ.'
        },
        {
          q: 'كَمْ سُؤَالًا تَحْوِي اللُّعْبَةُ ؟',
          a: 'أَكْثَرُ مِنْ 150 سُؤَالًا بِثَلَاثِ لُغَاتٍ (الْعَرَبِيَّةُ، الْفَرَنْسِيَّةُ، الْإِنْجِلِيزِيَّةُ) : مَوْضُوعُ «الْأَدَبِ وَالْحُسْنِ الْمُعَاشَرَةِ» بِ30 سُؤَالًا مُخَصَّصًا، ثُمَّ 8 مَوَاضِيعَ كُبْرَى (الْعَقِيدَةُ، الْقُرْآنُ، الصَّلَاةُ، الْأَرْكَانُ، السِّيرَةُ النَّبَوِيَّةُ ﷺ، الْأَنْبِيَاءُ، الصَّحَابَةُ، الْأَخْلَاقُ).'
        },
        {
          q: 'هَلِ الْإِجَابَاتُ مَوْثُوقَةٌ ؟',
          a: 'كُلُّ شَرْحٍ يَذْكُرُ مَصْدَرَهُ : آيَةٌ أَوْ حَدِيثٌ بِرِوَايَتِهِ (الْبُخَارِيُّ، مُسْلِمٌ، أَبُو دَاوُدَ، التِّرْمِذِيُّ…). اللُّعْبَةُ لَا تُعَوِّضُ التَّعَلُّمَ عِنْدَ الْمُعَلِّمِ : هِيَ وَسِيلَةُ مُرَاجَعَةٍ عَائِلِيَّةٍ.'
        },
        {
          q: 'هَلِ اللُّعْبَةُ مَجَّانِيَّةٌ فِعْلًا ؟',
          a: 'نَعَمْ : بِلَا إِعْلَانَاتٍ، بِلَا شِرَاءٍ دَاخِلِيٍّ، بِلَا تَسْجِيلٍ. نُسْخَةُ الْمُتَصَفِّحِ تُلَعَبُ مُبَاشَرَةً عَلَى playnour.online، وَهُنَاكَ تَطْبِيقُ أَنْدْرُويد (APK) قَابِلٌ لِلتَّنْزِيلِ.'
        },
        {
          q: 'مَاذَا يَصِيرُ بِبِيَانَاتِ مُبَارَيَاتِنَا ؟',
          a: 'النِّقَاطُ وَالْأَرْقَامُ الْقِيَاسِيَّةُ الشَّخْصِيَّةُ تَبْقَى عَلَى الْجِهَازِ. فِي الْلَعِبِ الْجَمَاعِيِّ يَمُرُّ الِاسْمُ وَالصُّورَةُ الرَّمْزِيَّةُ وَالْإِجَابَاتُ عَبْرَ Firebase خِلَالَ اللُّعْبَةِ فَقَطْ، ثُمَّ تُحْذَفُ تِلْقَائِيًّا (بَعْدَ 6 سَاعَاتٍ كَأَقْصَى حَدٍّ). لَا حَسَابَ، لَا بَرِيدٍ إِلِكْتْرُونِيٍّ.'
        },
        {
          q: 'مِنْ أَيِّ سِنٍّ ؟',
          a: 'صُمِّمَتِ اللُّعْبَةُ لِلْأَطْفَالِ مِنْ سِنِّ 7 سَنَوَاتٍ بِمُرَافَقَةِ الْوَالِدَيْنِ. مُسْتَوَيَاتُ الْمُبْتَدِئِ وَالْمُتَوَسِّطِ وَطَالِبِ الْعِلْمِ تُمَكِّنُ كُلَّ وَاحِدٍ مِنَ التَّقَدُّمِ بِسُرْعَتِهِ.'
        }
      ]
    },
    creatorLetter: {
      badge: 'كَلِمَةُ الْمُطَوِّرِ',
      title: 'قَرَارٌ مُهِمٌّ',
      authorSubtitle: 'أَبٌ لِعَائِلَةٍ وَمُطَوِّرٌ مُسْتَقِلٌّ',
      authorName: 'عَبْدُ الرَّحْمَٰنِ الْمَلِكِيُّ',
      authorBio: 'مُصَمِّمُ «نُور»',
      openLetter: 'رِسَالَةٌ مَفْتُوحَةٌ لِلْعَائِلَاتِ',
      greeting: 'السَّلَامُ عَلَيْكُمْ،',
      dearParents: 'أَيُّهَا الْآبَاءُ الْأَعِزَّاءُ،',
      p1: 'وُلِدَ «نُور» مِنْ رَغْبَةٍ بَسِيطَةٍ : أَنْ نُهْدِيَ لِأَطْفَالِنَا لُعْبَةً إِسْلَامِيَّةً سَلِيمَةً يَتَعَلَّمُ الْفَتَى بِهَا مَعَ اللَّعِبِ. بَدَأَتِ اللُّعْبَةُ فِي شَكْلِ كِتَابٍ تَفَاعُلِيٍّ بِشَخْصِيَّاتٍ وَخَمْسَةِ فُصُولٍ.',
      p2: 'بَعْدَ اسْتِشَارَةِ عَالِمٍ فِي مَسْأَلَةِ التَّصْوِيرِ فِي الْأَلْعَابِ، تَبَيَّنَ لِي أَنَّ هَذَا الطَّرِيقَ يَجِبُ أَنْ يَتَغَيَّرَ. فَخَذْتُ قَرَارًا : حَذْفُ وَضْعِ الْقِصَّةِ كُلِّهِ، وَجَمِيعِ الشَّخْصِيَّاتِ، وَجَمِيعِ الصُّوَرِ مِنَ اللُّعْبَةِ.',
      p3: 'يُصْبِحُ «نُور» مَا كَانَ يَجِبُ أَنْ يَكُونَ مِنَ الْبِدَايَةِ : لُعْبَةُ أَسْئِلَةٍ عَائِلِيَّةٍ عَنِ الْأَدَبِ. حُسْنُ الْمُعَاشَرَةِ، وَمِلْكُ النَّفْسِ عِنْدَ الْغَضَبِ، وَالْبِرُّ بِالْوَالِدَيْنِ، وَالصَّبْرُ — قِيَمٌ يُعَلِّمُهَا الْقُرْآنُ وَالسُّنَّةُ، نُرَاجِعُهَا كَعَائِلَةٍ حَوْلَ لُعْبَةٍ.',
      p4: 'كُلُّ سُؤَالٍ مَصْدَرٌ، وَكُلُّ شَرْحٍ يَذْكُرُ رِوَايَتَهُ. حُفِظَتِ الثَّلَاثُ لُغَاتٌ، لِأَنَّ الْعِلْمَ يَجِبُ أَنْ يَنْتَقِلَ : بِالْعَرَبِيَّةِ مَعَ النُّصُوصِ الْأَصْلِيَّةِ، وَبِالْفَرَنْسِيَّةِ وَالْإِنْجِلِيزِيَّةِ لِلْعَائِلَاتِ هُنَا وَهُنَاكَ.',
      p5: 'شُكْرًا لِكُلِّ عَائِلَةٍ جَرَّبَتِ اللُّعْبَةَ وَأَرْسَلَتْ مُلَاحَظَاتِهَا وَدَعَمَتْ هَذَا الْمَشْرُوعَ. ثِقَتُكُمْ هِيَ الَّتِي تُوَجِّهُ كُلَّ قَرَارٍ.',
      p6: 'أَسْأَلُ اللهَ أَنْ يَكُونَ هَذَا النُّورُ نَافِعًا لِبُيُوتِكُمْ وَلِأَطْفَالِكُمْ.',
      calloutQuote: 'خِيَارُكُمْ خِيَارُكُمْ لِأَهْلِهِ.'
    },
    preFooter: {
      badge: 'مُسْتَعِدٌّ لِلَّعِبِ ؟',
      title: 'ابْدَأُوا أَوَّلَ مُبَارَاةٍ عَائِلِيَّةٍ',
      description:
        'أَنْشِئُوا غُرْفَةً خُصُوصِيَّةً، وَشَارِكُوا الرَّمْزَ، وَأَجِيبُوا مَعًا عَنْ أَسْئِلَةِ الْأَدَبِ. مَجَّانِيّ، بِلَا إِعْلَانَاتٍ، بِلَا تَسْجِيلٍ.',
      ctaPlay: 'الْعَبِ الْآنَ',
      ctaMulti: 'إِنْشَاءُ غُرْفَةٍ',
      benefit1: 'مَجَّانِيّ',
      benefit2: 'بِلَا إِعْلَانَاتٍ',
      benefit3: 'مِنْ 2 إِلَى 10 لَاعِبِينَ'
    },
    tester: {
      title: 'أَرْسِلْ مُلَاحَظَتَكَ عَنِ اللُّعْبَةِ'
    },
    footer: {
      tagline: 'لُعْبَةُ الْأَدَبِ، كَعَائِلَةٍ',
      play: 'الْعَبِ اللُّعْبَةَ',
      downloadApk: 'تَنْزِيلُ تَطْبِيقِ أَنْدْرُوید (APK)',
      privacy: 'سِيَاسَةُ الْخُصُوصِيَّةِ',
      faq: 'الْأَسْئِلَةُ الشَّائِعَةُ',
      madeWith: 'صُمِّمَتْ بِسَوِيَّةٍ لِلْعَائِلَاتِ',
      copyright: '© 2026 نُور سْتُودِيُوز — نُور : لُعْبَةُ الْأَدَبِ',
      subBrand: 'نُور سْتُودِيُوز',
      description: 'لُعْبَةُ أَسْئِلَةٍ إِسْلَامِيَّةٍ عَائِلِيَّةٍ مُتَعَدِّدَةِ الْلَاعِبِينَ : الْأَدَبُ وَالْمَعَارِفُ الْإِسْلَامِيَّةُ بِالْعَرَبِيَّةِ وَالْفَرَنْسِيَّةِ وَالْإِنْجِلِيزِيَّةِ.'
    },
    mobileSticky: {
      title: 'نُور — لُعْبَةُ الْأَدَبِ',
      subtitle: 'مُتَعَدِّدَةُ الْلَاعِبِينَ · أَكْثَرُ مِنْ 150 سُؤَالًا · 3 لُغَاتٍ',
      cta: 'الْعَبْ'
    }
  }
};
