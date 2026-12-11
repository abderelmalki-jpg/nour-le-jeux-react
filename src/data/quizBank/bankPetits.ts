// Banque « Petits » (jusqu'à 7 ans) : questions très simples, à relire par un adulte compétent avant publication.
// Format identique aux autres banques (FR / AR / EN). Les références sont à vérifier avant mise en ligne.
import type { TrilingualQuizEntry } from './bankPart1';

/** Entrée « Petits » : même forme, niveau propre au multijoueur (le mode solo ne le connaît pas). */
export type PetitsQuizEntry = Omit<TrilingualQuizEntry, 'difficulty'> & { difficulty: 'petits' };

export const QUIZ_BANK_PETITS: PetitsQuizEntry[] = [
{
  id: "petits_01",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les bases de la foi",
    question: "Combien de prières fait un musulman chaque jour ?",
    options: ["3", "5", "7", "10"],
    explanation: "Un musulman prie cinq fois par jour : Fajr, Dhuhr, Asr, Maghrib et Isha.",
    ref: "Sahih al-Bukhari 8 (les cinq piliers)"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "كَمْ صَلَاةً يُصَلِّي الْمُسْلِمُ كُلَّ يَوْمٍ؟",
    options: ["3", "5", "7", "10"],
    explanation: "يُصَلِّي الْمُسْلِمُ خَمْسَ صَلَوَاتٍ كُلَّ يَوْمٍ: الْفَجْرُ وَالظُّهْرُ وَالْعَصْرُ وَالْمَغْرِبُ وَالْعِشَاءُ.",
    ref: "صحيح البخاري 8 (أركان الإسلام الخمسة)"
  },
  en: {
    category: "The basics of faith",
    question: "How many prayers does a Muslim pray each day?",
    options: ["3", "5", "7", "10"],
    explanation: "A Muslim prays five times a day: Fajr, Dhuhr, Asr, Maghrib and Isha.",
    ref: "Sahih al-Bukhari 8 (the five pillars)"
  }
},
{
  id: "petits_02",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les bases de la foi",
    question: "Quel est le nom du Dieu des musulmans ?",
    options: ["Allah", "Jésus", "Moïse", "Abraham"],
    explanation: "Le Dieu des musulmans s'appelle Allah, le seul Dieu.",
    ref: "Coran, sourate Al-Ikhlas (112)"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَا اسْمُ إِلَهِ الْمُسْلِمِينَ؟",
    options: ["اللَّهُ", "عِيسَى", "مُوسَى", "إِبْرَاهِيمُ"],
    explanation: "إِلَهُ الْمُسْلِمِينَ اسْمُهُ اللَّهُ، وَهُوَ الْوَاحِدُ الْأَحَدُ.",
    ref: "القرآن الكريم، سورة الإخلاص (112)"
  },
  en: {
    category: "The basics of faith",
    question: "What is the name of God in Islam?",
    options: ["Allah", "Jesus", "Moses", "Abraham"],
    explanation: "The God of Muslims is called Allah, the one and only God.",
    ref: "Quran, Surah Al-Ikhlas (112)"
  }
},
{
  id: "petits_03",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Prophète",
    question: "Comment s'appelle le prophète des musulmans ?",
    options: ["Moïse", "Muhammad ﷺ", "Noé", "Jésus"],
    explanation: "Le prophète des musulmans est Muhammad, que la paix et les bénédictions d'Allah soient sur lui.",
    ref: "Coran, sourate Al-Ahzab (33:40)"
  },
  ar: {
    category: "النَّبِيُّ ﷺ",
    question: "مَا اسْمُ نَبِيِّ الْمُسْلِمِينَ؟",
    options: ["مُوسَى", "مُحَمَّدٌ ﷺ", "نُوحٌ", "عِيسَى"],
    explanation: "نَبِيُّ الْمُسْلِمِينَ هُوَ مُحَمَّدٌ ﷺ، صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.",
    ref: "القرآن الكريم، سورة الأحزاب (33:40)"
  },
  en: {
    category: "The Prophet",
    question: "What is the name of the Prophet of the Muslims?",
    options: ["Moses", "Muhammad ﷺ", "Noah", "Jesus"],
    explanation: "The Prophet of the Muslims is Muhammad, peace and blessings be upon him.",
    ref: "Quran, Surah Al-Ahzab (33:40)"
  }
},
{
  id: "petits_04",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Ramadan",
    question: "Dans quel mois jeûne-t-on ?",
    options: ["Ramadan", "Muharram", "Chawwal", "Rajab"],
    explanation: "Les musulmans jeûnent pendant le mois de Ramadan, de l'aube jusqu'au coucher du soleil.",
    ref: "Coran, sourate Al-Baqara (2:185)"
  },
  ar: {
    category: "رَمَضَانُ",
    question: "فِي أَيِّ شَهْرٍ يَصُومُ الْمُسْلِمُونَ؟",
    options: ["رَمَضَانُ", "الْمُحَرَّمُ", "شَوَّالُ", "رَجَبٌ"],
    explanation: "يَصُومُ الْمُسْلِمُونَ شَهْرَ رَمَضَانَ مِنَ الْفَجْرِ إِلَى غُرُوبِ الشَّمْسِ.",
    ref: "القرآن الكريم، سورة البقرة (2:185)"
  },
  en: {
    category: "Ramadan",
    question: "In which month do Muslims fast?",
    options: ["Ramadan", "Muharram", "Shawwal", "Rajab"],
    explanation: "Muslims fast during the month of Ramadan, from dawn until sunset.",
    ref: "Quran, Surah Al-Baqara (2:185)"
  }
},
{
  id: "petits_05",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Coran",
    question: "Quel est le livre sacré des musulmans ?",
    options: ["La Bible", "Le Coran", "La Torah", "L'Évangile"],
    explanation: "Le Coran est le livre que Dieu a révélé à Muhammad ﷺ.",
    ref: "Coran, sourate Al-Baqara (2:2)"
  },
  ar: {
    category: "الْقُرْآنُ",
    question: "مَا الْكِتَابُ الْمُقَدَّسُ عِنْدَ الْمُسْلِمِينَ؟",
    options: ["التَّوْرَاةُ", "الْقُرْآنُ", "الْإِنْجِيلُ", "الزَّبُورُ"],
    explanation: "الْقُرْآنُ الْكَرِيمُ هُوَ الْكِتَابُ الَّذِي أَنْزَلَهُ اللَّهُ عَلَى مُحَمَّدٍ ﷺ.",
    ref: "القرآن الكريم، سورة البقرة (2:2)"
  },
  en: {
    category: "The Quran",
    question: "What is the holy book of Muslims?",
    options: ["The Bible", "The Quran", "The Torah", "The Gospel"],
    explanation: "The Quran is the book that God revealed to Muhammad ﷺ.",
    ref: "Quran, Surah Al-Baqara (2:2)"
  }
},
{
  id: "petits_06",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La vie quotidienne",
    question: "Que dit-on avant de manger ?",
    options: ["Alhamdulillah", "Bismillah", "Subhanallah", "Allahu Akbar"],
    explanation: "On dit « Bismillah » (au nom d'Allah) avant de manger, puis « Alhamdulillah » (louange à Allah) après.",
    ref: "Sunna : invocation avant le repas"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَقُولُ قَبْلَ الطَّعَامِ؟",
    options: ["الْحَمْدُ لِلَّهِ", "بِسْمِ اللَّهِ", "سُبْحَانَ اللَّهِ", "اللَّهُ أَكْبَرُ"],
    explanation: "نَقُولُ « بِسْمِ اللَّهِ » قَبْلَ الطَّعَامِ، وَ« الْحَمْدُ لِلَّهِ » بَعْدَهُ.",
    ref: "السنة: الدعاء قبل الطعام"
  },
  en: {
    category: "Daily life",
    question: "What do we say before eating?",
    options: ["Alhamdulillah", "Bismillah", "Subhanallah", "Allahu Akbar"],
    explanation: "We say « Bismillah » (in the name of Allah) before eating, and « Alhamdulillah » (praise be to Allah) after.",
    ref: "Sunnah: supplication before eating"
  }
},
{
  id: "petits_07",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La vie quotidienne",
    question: "Que dit-on après avoir mangé ?",
    options: ["Alhamdulillah", "Bismillah", "Astaghfirullah", "Ya Allah"],
    explanation: "Après le repas, on remercie Allah en disant « Alhamdulillah ».",
    ref: "Sunna : invocation après le repas"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَقُولُ بَعْدَ الطَّعَامِ؟",
    options: ["الْحَمْدُ لِلَّهِ", "بِسْمِ اللَّهِ", "أَسْتَغْفِرُ اللَّهَ", "يَا اللَّهُ"],
    explanation: "بَعْدَ الطَّعَامِ نَشْكُرُ اللَّهَ فَنَقُولُ « الْحَمْدُ لِلَّهِ ».",
    ref: "السنة: الدعاء بعد الطعام"
  },
  en: {
    category: "Daily life",
    question: "What do we say after eating?",
    options: ["Alhamdulillah", "Bismillah", "Astaghfirullah", "Ya Allah"],
    explanation: "After the meal, we thank Allah by saying « Alhamdulillah ».",
    ref: "Sunnah: supplication after eating"
  }
},
{
  id: "petits_08",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les lieux saints",
    question: "Dans quelle ville se trouve la Kaaba ?",
    options: ["Médine", "La Mecque", "Jérusalem", "Le Caire"],
    explanation: "La Kaaba, vers laquelle les musulmans se tournent pour prier, se trouve à La Mecque.",
    ref: "Coran, sourate Al-Baqara (2:144)"
  },
  ar: {
    category: "الْأَمَاكِنُ الْمُقَدَّسَةُ",
    question: "فِي أَيِّ مَدِينَةٍ تَقَعُ الْكَعْبَةُ؟",
    options: ["الْمَدِينَةُ", "مَكَّةُ", "الْقُدْسُ", "الْقَاهِرَةُ"],
    explanation: "الْكَعْبَةُ الَّتِي يَتَّجِهُ إِلَيْهَا الْمُسْلِمُونَ فِي الصَّلَاةِ تَقَعُ فِي مَكَّةَ.",
    ref: "القرآن الكريم، سورة البقرة (2:144)"
  },
  en: {
    category: "Holy places",
    question: "In which city is the Kaaba?",
    options: ["Medina", "Mecca", "Jerusalem", "Cairo"],
    explanation: "The Kaaba, which Muslims face when they pray, is in Mecca.",
    ref: "Quran, Surah Al-Baqara (2:144)"
  }
},
{
  id: "petits_09",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La vie quotidienne",
    question: "Que dit-on quand on entre dans la maison ?",
    options: ["Au revoir", "As-salamu alaykum", "Bonne nuit", "Merci"],
    explanation: "On dit « As-salamu alaykum » (que la paix soit sur vous) en entrant ou en saluant.",
    ref: "Sunna : le salam"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَقُولُ عِنْدَ دُخُولِ الْبَيْتِ؟",
    options: ["مَعَ السَّلَامَةِ", "السَّلَامُ عَلَيْكُمْ", "تُصْبِحُ عَلَى خَيْرٍ", "شُكْرًا"],
    explanation: "نَقُولُ « السَّلَامُ عَلَيْكُمْ » عِنْدَ الدُّخُولِ أَوِ السَّلَامِ.",
    ref: "السنة: السلام"
  },
  en: {
    category: "Daily life",
    question: "What do we say when we enter the house?",
    options: ["Goodbye", "As-salamu alaykum", "Good night", "Thank you"],
    explanation: "We say « As-salamu alaykum » (peace be upon you) when entering or greeting someone.",
    ref: "Sunnah: greeting with peace"
  }
},
{
  id: "petits_10",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Coran",
    question: "Quelle est la première sourate du Coran ?",
    options: ["Al-Fatiha", "Al-Baqara", "Al-Ikhlas", "Yasin"],
    explanation: "La première sourate du Coran est Al-Fatiha, « l'Ouverture ».",
    ref: "Coran, sourate Al-Fatiha (1)"
  },
  ar: {
    category: "الْقُرْآنُ",
    question: "مَا أَوَّلُ سُورَةٍ فِي الْقُرْآنِ؟",
    options: ["الْفَاتِحَةُ", "الْبَقَرَةُ", "الْإِخْلَاصُ", "يس"],
    explanation: "أَوَّلُ سُورَةٍ فِي الْقُرْآنِ هِيَ الْفَاتِحَةُ.",
    ref: "القرآن الكريم، سورة الفاتحة (1)"
  },
  en: {
    category: "The Quran",
    question: "What is the first surah of the Quran?",
    options: ["Al-Fatiha", "Al-Baqara", "Al-Ikhlas", "Yasin"],
    explanation: "The first surah of the Quran is Al-Fatiha, « The Opening ».",
    ref: "Quran, Surah Al-Fatiha (1)"
  }
},
{
  id: "petits_11",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les bases de la foi",
    question: "Quel jour de la semaine les musulmans se réunissent-ils pour la prière collective ?",
    options: ["Le vendredi", "Le lundi", "Le dimanche", "Le mercredi"],
    explanation: "Le vendredi, les musulmans se réunissent à la mosquée pour la prière du vendredi (Joumou'a).",
    ref: "Coran, sourate Al-Jumu'a (62:9)"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "أَيُّ يَوْمٍ مِنَ الْأُسْبُوعِ يَجْتَمِعُ فِيهِ الْمُسْلِمُونَ لِلصَّلَاةِ الْجَامِعَةِ؟",
    options: ["يَوْمُ الْجُمُعَةِ", "يَوْمُ الِاثْنَيْنِ", "يَوْمُ الْأَحَدِ", "يَوْمُ الْأَرْبِعَاءِ"],
    explanation: "يَجْتَمِعُ الْمُسْلِمُونَ يَوْمَ الْجُمُعَةِ فِي الْمَسْجِدِ لِصَلَاةِ الْجُمُعَةِ.",
    ref: "القرآن الكريم، سورة الجمعة (62:9)"
  },
  en: {
    category: "The basics of faith",
    question: "Which day of the week do Muslims gather for the congregational prayer?",
    options: ["Friday", "Monday", "Sunday", "Wednesday"],
    explanation: "On Friday, Muslims gather in the mosque for the Friday prayer (Jumu'ah).",
    ref: "Quran, Surah Al-Jumu'a (62:9)"
  }
},
{
  id: "petits_12",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les prophètes",
    question: "Qui a construit la Kaaba avec son fils Ismaël ?",
    options: ["Moïse", "Ibrahim (Abraham)", "Yusuf (Joseph)", "Isa (Jésus)"],
    explanation: "Ibrahim, que la paix soit sur lui, a reconstruit la Kaaba avec son fils Ismaël.",
    ref: "Coran, sourate Al-Baqara (2:127)"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنِ الَّذِي بَنَى الْكَعْبَةَ مَعَ ابْنِهِ إِسْمَاعِيلَ؟",
    options: ["مُوسَى", "إِبْرَاهِيمُ", "يُوسُفُ", "عِيسَى"],
    explanation: "بَنَى إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ الْكَعْبَةَ مَعَ ابْنِهِ إِسْمَاعِيلَ.",
    ref: "القرآن الكريم، سورة البقرة (2:127)"
  },
  en: {
    category: "The prophets",
    question: "Who built the Kaaba with his son Ismail?",
    options: ["Moses", "Ibrahim (Abraham)", "Yusuf (Joseph)", "Isa (Jesus)"],
    explanation: "Ibrahim, peace be upon him, rebuilt the Kaaba with his son Ismail.",
    ref: "Quran, Surah Al-Baqara (2:127)"
  }
},
{
  id: "petits_13",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La vie quotidienne",
    question: "Que dit-on quand on remercie quelqu'un ?",
    options: ["Bonne nuit", "Au revoir", "Jazak Allahu khayran", "Bonne journée"],
    explanation: "On dit « Jazak Allahu khayran » (qu'Allah te récompense en bien) pour remercier.",
    ref: "Sunna : remercier avec une invocation"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَقُولُ لِمَنْ يَشْكُرُنَا؟",
    options: ["تُصْبِحُ عَلَى خَيْرٍ", "مَعَ السَّلَامَةِ", "جَزَاكَ اللَّهُ خَيْرًا", "نَهَارُكَ سَعِيدٌ"],
    explanation: "نَقُولُ « جَزَاكَ اللَّهُ خَيْرًا » لِنَشْكُرَ غَيْرَنَا.",
    ref: "السنة: الشكر بالدعاء"
  },
  en: {
    category: "Daily life",
    question: "What do we say to thank someone?",
    options: ["Good night", "Goodbye", "Jazak Allahu khayran", "Have a good day"],
    explanation: "We say « Jazak Allahu khayran » (may Allah reward you with good) to thank someone.",
    ref: "Sunnah: thanking with a supplication"
  }
},
{
  id: "petits_14",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La vie quotidienne",
    question: "Que dit-on quand on éternue ?",
    options: ["Bismillah", "Alhamdulillah", "Salam", "Inshallah"],
    explanation: "Quand on éternue, on dit « Alhamdulillah » (louange à Allah).",
    ref: "Sunna : dire « Alhamdulillah » en éternuant"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَقُولُ عِنْدَ الْعُطَاسِ؟",
    options: ["بِسْمِ اللَّهِ", "الْحَمْدُ لِلَّهِ", "السَّلَامُ", "إِنْ شَاءَ اللَّهُ"],
    explanation: "عِنْدَ الْعُطَاسِ نَقُولُ « الْحَمْدُ لِلَّهِ ».",
    ref: "السنة: الحمد لله عند العطاس"
  },
  en: {
    category: "Daily life",
    question: "What do we say when we sneeze?",
    options: ["Bismillah", "Alhamdulillah", "Salam", "Inshallah"],
    explanation: "When we sneeze, we say « Alhamdulillah » (praise be to Allah).",
    ref: "Sunnah: saying « Alhamdulillah » when sneezing"
  }
},
{
  id: "petits_15",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La prière",
    question: "Avant de prier, que fait-on pour se purifier ?",
    options: ["On fait les ablutions (woudou')", "On prend un bain de mer", "On s'assoit", "On mange"],
    explanation: "Avant la prière, on fait les ablutions (woudou') : on lave les mains, le visage et les pieds.",
    ref: "Coran, sourate Al-Ma'ida (5:6)"
  },
  ar: {
    category: "الصَّلَاةُ",
    question: "مَاذَا نَفْعَلُ قَبْلَ الصَّلَاةِ لِلتَّطَهُّرِ؟",
    options: ["نَتَوَضَّأُ", "نَسْبَحُ فِي الْبَحْرِ", "نَجْلِسُ", "نَأْكُلُ"],
    explanation: "قَبْلَ الصَّلَاةِ نَتَوَضَّأُ: نَغْسِلُ الْيَدَيْنِ وَالْوَجْهَ وَالرِّجْلَيْنِ.",
    ref: "القرآن الكريم، سورة المائدة (5:6)"
  },
  en: {
    category: "Prayer",
    question: "Before praying, what do we do to purify ourselves?",
    options: ["We perform wudu' (ablution)", "We swim in the sea", "We sit down", "We eat"],
    explanation: "Before prayer, we perform wudu' (ablution): we wash the hands, face and feet.",
    ref: "Quran, Surah Al-Ma'ida (5:6)"
  }
},
{
  id: "petits_16",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La prière",
    question: "Sur quoi pose-t-on le front quand on prie ?",
    options: ["Sur le sol, sur le tapis de prière", "Sur une chaise", "Sur un livre", "Sur un oreiller"],
    explanation: "Dans la prière, on pose le front sur le sol, sur un tapis propre (la sujud, la prosternation).",
    ref: "Sahih Muslim (la prosternation)"
  },
  ar: {
    category: "الصَّلَاةُ",
    question: "عَلَى مَاذَا نَضَعُ جَبْهَتَنَا فِي السُّجُودِ؟",
    options: ["عَلَى الْأَرْضِ، عَلَى سَجَّادَةِ الصَّلَاةِ", "عَلَى كُرْسِيٍّ", "عَلَى كِتَابٍ", "عَلَى وِسَادَةٍ"],
    explanation: "فِي السُّجُودِ نَضَعُ الْجَبْهَةَ عَلَى الْأَرْضِ أَوْ عَلَى سَجَّادَةٍ نَظِيفَةٍ.",
    ref: "صحيح مسلم (السجود)"
  },
  en: {
    category: "Prayer",
    question: "What do we place our forehead on during prayer?",
    options: ["On the ground, on the prayer mat", "On a chair", "On a book", "On a pillow"],
    explanation: "In prostration (sujud), we place the forehead on the ground, on a clean mat.",
    ref: "Sahih Muslim (prostration)"
  }
},
{
  id: "petits_17",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les bases de la foi",
    question: "Avec quel mot finit-on la prière ?",
    options: ["Alhamdulillah", "Bismillah", "Salam : « As-salamu alaykum wa rahmatullah »", "Allahu Akbar"],
    explanation: "On termine la prière en tournant la tête à droite puis à gauche en disant « As-salamu alaykum wa rahmatullah ».",
    ref: "Sahih Muslim (fin de la prière)"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "بِمَاذَا تُخْتَمُ الصَّلَاةُ؟",
    options: ["الْحَمْدُ لِلَّهِ", "بِسْمِ اللَّهِ", "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", "اللَّهُ أَكْبَرُ"],
    explanation: "تُخْتَمُ الصَّلَاةُ بِالتَّسْلِيمِ: « السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ ».",
    ref: "صحيح مسلم (التسليم في الصلاة)"
  },
  en: {
    category: "The basics of faith",
    question: "What do we say to end the prayer?",
    options: ["Alhamdulillah", "Bismillah", "Peace: « As-salamu alaykum wa rahmatullah »", "Allahu Akbar"],
    explanation: "We end the prayer by turning the head right then left, saying « As-salamu alaykum wa rahmatullah ».",
    ref: "Sahih Muslim (ending the prayer)"
  }
},
{
  id: "petits_18",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Adab & Bonnes Manières",
    question: "Quand on fait quelque chose de bien, que faut-il dire ?",
    options: ["Ma sha Allah", "Bonne chance", "Bravo pour toi", "Merci beaucoup"],
    explanation: "Pour admirer un bien, on dit « Ma sha Allah » (ce qu'Allah a voulu).",
    ref: "Coran, sourate Al-Kahf (18:39)"
  },
  ar: {
    category: "الْأَدَبُ وَالْحِلْمُ",
    question: "مَاذَا نَقُولُ عِنْدَ رُؤْيَةِ شَيْءٍ جَمِيلٍ؟",
    options: ["مَا شَاءَ اللَّهُ", "بِالتَّوْفِيقِ", "أَحْسَنْتَ", "شُكْرًا جَزِيلًا"],
    explanation: "عِنْدَ رُؤْيَةِ شَيْءٍ جَمِيلٍ نَقُولُ « مَا شَاءَ اللَّهُ ».",
    ref: "القرآن الكريم، سورة الكهف (18:39)"
  },
  en: {
    category: "Adab & Good Manners",
    question: "What do we say when we see something beautiful or good?",
    options: ["Ma sha Allah", "Good luck", "Well done", "Thank you very much"],
    explanation: "When we admire something good, we say « Ma sha Allah » (what Allah has willed).",
    ref: "Quran, Surah Al-Kahf (18:39)"
  }
}
];
