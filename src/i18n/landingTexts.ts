// Textes de la page d'accueil du site (refonte v1.3.1, charte du quiz).
// Ton : direct et chaleureux, phrases courtes ; jamais de promesse que le jeu ne tient pas.
import type { Language } from './translations';

export interface LandingTexts {
  nav: { how: string; themes: string; parents: string; faq: string; play: string };
  hero: {
    tag: string;
    titleA: string;
    titleB: string;
    lead: string;
    play: string;
    appStoreSmall: string;
    appStore: string;
    androidSmall: string;
    android: string;
    facts: string[];
    shotAlt: string;
  };
  modes: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  family: {
    title: string;
    lead: string;
    steps: { title: string; text: string }[];
    shotAlt: string;
  };
  themes: {
    big: string;
    title: string;
    lead: string;
    list: string[];
    sourceBold: string;
    source: string;
    shotAlt: string;
  };
  parents: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  final: { title: string; lead: string; play: string };
  footer: { privacy: string; testers: string; rights: string; tagline: string };
}

const fr: LandingTexts = {
  nav: { how: 'Comment jouer', themes: 'Les thèmes', parents: 'Parents', faq: 'Questions', play: 'Jouer' },
  hero: {
    tag: 'Le quiz islamique de toute la famille',
    titleA: 'Vous apportez la famille,',
    titleB: 'on apporte les questions.',
    lead: "Plus de 1 000 questions sur l'adab et les bases de l'islam. Chacun sur son téléphone, tout le monde autour de la table, et la source après chaque réponse.",
    play: 'Jouer maintenant',
    appStoreSmall: 'Télécharger sur',
    appStore: "l'App Store",
    androidSmall: 'Application',
    android: 'Android',
    facts: ['Gratuit', 'Sans publicité', 'Sans compte', 'Français · العربية · English'],
    shotAlt: "Écran d'accueil du quiz NOUR"
  },
  modes: {
    title: 'Alors, comment on joue ?',
    lead: 'Seul pour réviser, à plusieurs pour se départager. Quatre façons de jouer, un seul but : apprendre en s’amusant.',
    items: [
      { title: 'Jouer en famille', text: 'De 2 à 10 joueurs dans un salon privé. Le plus rapide marque le plus de points.' },
      { title: 'Mode Aventure', text: '9 aventures de 5 étapes. Jusqu’à 15 étoiles à décrocher dans chacune.' },
      { title: 'Quiz thématique', text: 'Un thème, un niveau, et c’est parti : Débutant, Intermédiaire ou Étudiant.' },
      { title: 'Défi 2 minutes', text: 'Un maximum de bonnes réponses avant la fin du chrono. Ton record t’attend.' }
    ]
  },
  family: {
    title: '…et rassemblez tout le monde, au salon ou à distance',
    lead: 'Personne n’a rien à acheter ni de compte à créer. Un téléphone par joueur, un code à partager, et chacun répond dans sa langue.',
    steps: [
      { title: 'Créez un salon', text: 'Un joueur ouvre la partie depuis l’écran d’accueil.' },
      { title: 'Partagez le code', text: 'Les autres tapent le code de 5 caractères sur leur téléphone.' },
      { title: 'Que le meilleur gagne', text: '10 questions, 20 secondes chacune, puis le podium. Revanche ?' }
    ],
    shotAlt: 'Salon privé du mode Jouer en famille'
  },
  themes: {
    big: '1 000+',
    title: 'questions, et la source à chaque fois',
    lead: 'L’adab passe en premier : respecter ses parents, garder patience, choisir la bonne parole. Puis 8 autres grands thèmes pour aller plus loin.',
    list: [
      'Adab et bonnes manières',
      'Croyance et tawhîd',
      'Coran et sourates',
      'Prière et purification',
      'Jeûne, zakât et hajj',
      'Vie du Prophète ﷺ',
      'Prophètes et messagers',
      'Compagnons et califes',
      'Éthique et invocations'
    ],
    sourceBold: 'On ne répond pas au hasard.',
    source: ' Chaque réponse est expliquée, avec sa source : verset du Coran ou hadith authentique.',
    shotAlt: 'Une question avec son explication et sa source'
  },
  parents: {
    title: 'Côté parents, tout est clair',
    lead: 'Un jeu que l’on peut confier à un enfant sans surveiller l’écran par-dessus son épaule.',
    items: [
      { title: 'Vraiment gratuit', text: 'Pas de publicité, pas d’achat dans le jeu, pas d’abonnement. Rien.' },
      { title: 'Sans compte', text: 'Pas d’inscription, pas d’e-mail, pas de messagerie entre joueurs.' },
      { title: 'Des sources citées', text: 'Coran et hadiths authentiques, indiqués après chaque réponse.' },
      { title: 'Une progression qui motive', text: 'Étoiles, niveaux de Curieux à Toujours étudiant, succès et bonus du jour.' }
    ],
    faqTitle: 'Encore des questions ?',
    faq: [
      { q: 'À partir de quel âge ?', a: 'Dès 7 ans, idéalement avec un parent. Le niveau Étudiant donne du fil à retordre aux ados comme aux adultes.' },
      { q: 'Faut-il Internet ?', a: 'Pour jouer à plusieurs, oui : chacun rejoint le salon depuis son téléphone. Les autres modes se jouent seul.' },
      { q: 'Dans quelles langues ?', a: 'Français, arabe et anglais. Dans une même partie, chacun peut jouer dans la sienne.' }
    ]
  },
  final: {
    title: 'Ce soir, qui monte sur le podium ?',
    lead: 'Ouvrez le quiz dans votre navigateur, ou installez l’application. La première partie commence en une minute.',
    play: 'Lancer une partie'
  },
  footer: {
    privacy: 'Confidentialité',
    testers: 'Donner mon avis',
    rights: '© 2026 Nour Studios',
    tagline: 'Le Quiz sur l’Adab'
  }
};

const en: LandingTexts = {
  nav: { how: 'How to play', themes: 'Topics', parents: 'Parents', faq: 'FAQ', play: 'Play' },
  hero: {
    tag: 'The Islamic quiz for the whole family',
    titleA: 'You bring the family,',
    titleB: 'we bring the questions.',
    lead: 'Over 1,000 questions on adab and the basics of Islam. Everyone on their own phone, everyone around the table, and the source after every answer.',
    play: 'Play now',
    appStoreSmall: 'Download on the',
    appStore: 'App Store',
    androidSmall: 'App for',
    android: 'Android',
    facts: ['Free', 'No ads', 'No account', 'Français · العربية · English'],
    shotAlt: 'NOUR quiz home screen'
  },
  modes: {
    title: 'So, how do we play?',
    lead: 'Alone to revise, together to settle the score. Four ways to play, one goal: learning while having fun.',
    items: [
      { title: 'Play together', text: '2 to 10 players in a private room. The fastest player scores the most points.' },
      { title: 'Adventure Mode', text: '9 adventures of 5 steps. Up to 15 stars to earn in each one.' },
      { title: 'Thematic Quiz', text: 'Pick a topic and a level, and off you go: Beginner, Intermediate or Student.' },
      { title: '2-minute challenge', text: 'As many right answers as you can before time runs out. Your record is waiting.' }
    ]
  },
  family: {
    title: '…and gather everyone, at home or from afar',
    lead: 'Nobody has anything to buy or an account to create. One phone per player, one code to share, and everyone answers in their own language.',
    steps: [
      { title: 'Create a room', text: 'One player starts the game from the home screen.' },
      { title: 'Share the code', text: 'The others type the 5-character code on their phone.' },
      { title: 'May the best one win', text: '10 questions, 20 seconds each, then the podium. Rematch?' }
    ],
    shotAlt: 'Private room in Play together mode'
  },
  themes: {
    big: '1,000+',
    title: 'questions, with the source every time',
    lead: 'Adab comes first: honouring your parents, staying patient, choosing the right words. Then 8 more great topics to go further.',
    list: [
      'Adab and good manners',
      'Belief and tawhid',
      'Quran and surahs',
      'Prayer and purification',
      'Fasting, zakat and hajj',
      'Life of the Prophet ﷺ',
      'Prophets and messengers',
      'Companions and caliphs',
      'Ethics and supplications'
    ],
    sourceBold: 'No answer is left to chance.',
    source: ' Every answer is explained, with its source: a verse of the Quran or an authentic hadith.',
    shotAlt: 'A question with its explanation and source'
  },
  parents: {
    title: 'For parents, everything is clear',
    lead: 'A game you can hand to a child without watching the screen over their shoulder.',
    items: [
      { title: 'Truly free', text: 'No ads, no in-app purchases, no subscription. Nothing.' },
      { title: 'No account', text: 'No sign-up, no e-mail, no chat between players.' },
      { title: 'Sources cited', text: 'Quran and authentic hadiths, shown after every answer.' },
      { title: 'Progress that motivates', text: 'Stars, levels from Curious to Forever a Student, achievements and a daily bonus.' }
    ],
    faqTitle: 'Still have questions?',
    faq: [
      { q: 'From what age?', a: 'From 7, ideally with a parent. The Student level will challenge teenagers and adults alike.' },
      { q: 'Do we need the Internet?', a: 'To play together, yes: everyone joins the room from their phone. The other modes are played solo.' },
      { q: 'Which languages?', a: 'French, Arabic and English. In the same game, everyone can play in their own.' }
    ]
  },
  final: {
    title: 'Tonight, who takes the podium?',
    lead: 'Open the quiz in your browser, or install the app. Your first game starts in a minute.',
    play: 'Start a game'
  },
  footer: {
    privacy: 'Privacy',
    testers: 'Share feedback',
    rights: '© 2026 Nour Studios',
    tagline: 'The Adab Quiz'
  }
};

const ar: LandingTexts = {
  nav: { how: 'طريقة اللعب', themes: 'المواضيع', parents: 'للآباء', faq: 'أسئلة', play: 'العب' },
  hero: {
    tag: 'المسابقة الإسلامية لكل العائلة',
    titleA: 'أنتم تجمعون العائلة،',
    titleB: 'ونحن نأتي بالأسئلة.',
    lead: 'أكثر من 1000 سؤال عن الأدب وأساسيات الإسلام. كل واحد على هاتفه، والجميع حول المائدة، مع المصدر بعد كل إجابة.',
    play: 'العب الآن',
    appStoreSmall: 'حمّله من',
    appStore: 'App Store',
    androidSmall: 'تطبيق',
    android: 'أندرويد',
    facts: ['مجاني', 'بلا إعلانات', 'بلا حساب', 'Français · العربية · English'],
    shotAlt: 'الشاشة الرئيسية لمسابقة نور'
  },
  modes: {
    title: 'إذن، كيف نلعب؟',
    lead: 'وحدك للمراجعة، ومع الآخرين للمنافسة. أربع طرق للعب، وهدف واحد: أن نتعلّم ونحن نستمتع.',
    items: [
      { title: 'العب مع العائلة', text: 'من لاعبَين إلى 10 لاعبين في غرفة خاصة. الأسرع يجمع نقاطًا أكثر.' },
      { title: 'نمط الرحلة', text: '9 رحلات من 5 مراحل. حتى 15 نجمة في كل رحلة.' },
      { title: 'اختبار موضوعي', text: 'اختر موضوعًا ومستوى وابدأ: مبتدئ أو متوسط أو طالب علم.' },
      { title: 'تحدّي الدقيقتين', text: 'أكبر عدد من الإجابات الصحيحة قبل انتهاء الوقت. رقمك القياسي ينتظرك.' }
    ]
  },
  family: {
    title: '…واجمعوا الجميع، في البيت أو عن بُعد',
    lead: 'لا أحد يشتري شيئًا ولا ينشئ حسابًا. هاتف لكل لاعب، ورمز تتشاركونه، وكلٌّ يجيب بلغته.',
    steps: [
      { title: 'أنشئ غرفة', text: 'يبدأ أحد اللاعبين اللعبة من الشاشة الرئيسية.' },
      { title: 'شارك الرمز', text: 'يكتب الآخرون الرمز المكوّن من 5 أحرف على هواتفهم.' },
      { title: 'وليفز الأفضل', text: '10 أسئلة، 20 ثانية لكل سؤال، ثم منصة التتويج. جولة أخرى؟' }
    ],
    shotAlt: 'غرفة خاصة في نمط العب مع العائلة'
  },
  themes: {
    big: '+1000',
    title: 'سؤال، والمصدر في كل مرة',
    lead: 'الأدب أولًا: بِرّ الوالدين، والصبر، واختيار الكلمة الطيبة. ثم 8 مواضيع كبرى أخرى للتعمّق.',
    list: [
      'الأدب وحسن الخلق',
      'العقيدة والتوحيد',
      'القرآن والسور',
      'الصلاة والطهارة',
      'الصيام والزكاة والحج',
      'السيرة النبوية ﷺ',
      'الأنبياء والرسل',
      'الصحابة والخلفاء',
      'الأخلاق والأذكار'
    ],
    sourceBold: 'لا إجابة بلا دليل.',
    source: ' كل إجابة مشروحة مع مصدرها: آية من القرآن أو حديث صحيح.',
    shotAlt: 'سؤال مع شرحه ومصدره'
  },
  parents: {
    title: 'للآباء، كل شيء واضح',
    lead: 'لعبة يمكن أن تتركها بين يدي طفلك دون أن تراقب الشاشة من فوق كتفه.',
    items: [
      { title: 'مجاني فعلًا', text: 'بلا إعلانات، بلا مشتريات داخل اللعبة، بلا اشتراك.' },
      { title: 'بلا حساب', text: 'بلا تسجيل، بلا بريد إلكتروني، بلا محادثة بين اللاعبين.' },
      { title: 'مصادر موثّقة', text: 'القرآن والأحاديث الصحيحة، تظهر بعد كل إجابة.' },
      { title: 'تقدّم يحفّز', text: 'نجوم، ومستويات من مبتدئ إلى طالب علم دائمًا، وإنجازات ومكافأة يومية.' }
    ],
    faqTitle: 'هل لديكم أسئلة أخرى؟',
    faq: [
      { q: 'من أي عمر؟', a: 'من 7 سنوات، ويُفضَّل مع أحد الوالدين. ومستوى طالب العلم يتحدّى المراهقين والكبار.' },
      { q: 'هل نحتاج إلى الإنترنت؟', a: 'للعب الجماعي نعم: ينضمّ كل لاعب إلى الغرفة من هاتفه. أما بقية الأنماط فتُلعب فرديًا.' },
      { q: 'بأي لغات؟', a: 'الفرنسية والعربية والإنجليزية. وفي اللعبة نفسها، يلعب كلٌّ بلغته.' }
    ]
  },
  final: {
    title: 'الليلة، من يصعد إلى المنصة؟',
    lead: 'افتح المسابقة في متصفحك، أو ثبّت التطبيق. تبدأ أول لعبة في دقيقة.',
    play: 'ابدأ لعبة'
  },
  footer: {
    privacy: 'الخصوصية',
    testers: 'شاركنا رأيك',
    rights: '© 2026 Nour Studios',
    tagline: 'مسابقة الأدب'
  }
};

export const landingTexts: Record<Language, LandingTexts> = { fr, en, ar };
