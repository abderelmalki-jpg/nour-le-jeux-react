// Banque « Petits » (niveau Enfant, 7–10 ans) : 103 questions issues du classeur
// 103_questions_quiz_islamique_enfants.xlsx (ENF-001 à ENF-103). À relire par un adulte compétent avant publication.
// Format identique aux autres banques (FR / AR / EN). Les références sont celles du classeur, à vérifier avant mise en ligne.
// Les versions arabe et anglaise ont été rédigées à partir du texte français.
import type { TrilingualQuizEntry } from './bankPart1';

/** Entrée « Petits » : même forme, niveau propre au multijoueur (le mode solo ne le connaît pas). */
export type PetitsQuizEntry = Omit<TrilingualQuizEntry, 'difficulty'> & { difficulty: 'petits' };

export const QUIZ_BANK_PETITS: PetitsQuizEntry[] = [
{
  // ENF-001
  id: "petits_001",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Allah et l'adoration",
    question: "Qui a créé les cieux, la terre et tout ce qui existe ?",
    options: ["Allah","Les anges","Les hommes","Le soleil"],
    explanation: "C'est Allah qui a créé les cieux, la terre et tout ce qui existe.",
    ref: "Coran 6:102 ; 39:62"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَكُلَّ مَا فِيهِمَا؟",
    options: ["اللَّهُ","الْمَلَائِكَةُ","النَّاسُ","الشَّمْسُ"],
    explanation: "اللَّهُ هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَمَا فِيهِمَا.",
    ref: "Coran 6:102 ; 39:62"
  },
  en: {
    category: "Allah and worship",
    question: "Who created the heavens, the earth and everything that exists?",
    options: ["Allah","The angels","People","The sun"],
    explanation: "Allah created the heavens, the earth and everything that exists.",
    ref: "Coran 6:102 ; 39:62"
  }
},
{
  // ENF-002
  id: "petits_002",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Allah et l'adoration",
    question: "Qui est notre Seigneur ?",
    options: ["Moïse","Allah, le Seigneur et le Créateur de toute chose","Le soleil","Personne"],
    explanation: "Allah est notre Seigneur, le Créateur de toute chose.",
    ref: "Coran 1:2 ; 39:62"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَنْ رَبُّنَا؟",
    options: ["مُوسَى","اللَّهُ، الرَّبُّ وَالْخَالِقُ لِكُلِّ شَيْءٍ.","الشَّمْسُ","لَا أَحَدَ"],
    explanation: "اللَّهُ رَبُّنَا وَخَالِقُ كُلِّ شَيْءٍ.",
    ref: "Coran 1:2 ; 39:62"
  },
  en: {
    category: "Allah and worship",
    question: "Who is our Lord?",
    options: ["Moses","Allah, the Lord and Creator of everything.","The sun","No one"],
    explanation: "Allah is our Lord and the Creator of everything.",
    ref: "Coran 1:2 ; 39:62"
  }
},
{
  // ENF-003
  id: "petits_003",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Allah et l'adoration",
    question: "Qui devons-nous adorer ?",
    options: ["Nos ancêtres","Les prophètes","Allah seul","Les rois"],
    explanation: "Nous adorons Allah seul.",
    ref: "Coran 1:5 ; 21:25"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَنِ الَّذِي نَعْبُدُهُ؟",
    options: ["الْأَجْدَادَ","الْأَنْبِيَاءَ","اللَّهَ وَحْدَهُ","الْمُلُوكَ"],
    explanation: "نَعْبُدُ اللَّهَ وَحْدَهُ.",
    ref: "Coran 1:5 ; 21:25"
  },
  en: {
    category: "Allah and worship",
    question: "Who should we worship?",
    options: ["Our ancestors","The prophets","Allah alone","Kings"],
    explanation: "We worship Allah alone.",
    ref: "Coran 1:5 ; 21:25"
  }
},
{
  // ENF-004
  id: "petits_004",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Allah et l'adoration",
    question: "Peut-on adorer quelqu'un d'autre qu'Allah ?",
    options: ["Oui, tout le monde","Oui, les personnes importantes","Oui, si on le veut","Non. L'adoration est réservée à Allah seul"],
    explanation: "Non. L'adoration est réservée à Allah seul.",
    ref: "Coran 4:36 ; 17:23"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "هَلْ يَجُوزُ أَنْ نَعْبُدَ غَيْرَ اللَّهِ؟",
    options: ["نَعَمْ، الْجَمِيعُ","نَعَمْ، الْكِبَارُ","نَعَمْ إِنْ أَرَدْنَا","لَا، فَالْعِبَادَةُ لِلَّهِ وَحْدَهُ."],
    explanation: "لَا، فَالْعِبَادَةُ لِلَّهِ وَحْدَهُ.",
    ref: "Coran 4:36 ; 17:23"
  },
  en: {
    category: "Allah and worship",
    question: "Is it allowed to worship anyone other than Allah?",
    options: ["Yes, everyone","Yes, important people","Yes, if we want to","No. Worship belongs to Allah alone."],
    explanation: "No. Worship belongs to Allah alone.",
    ref: "Coran 4:36 ; 17:23"
  }
},
{
  // ENF-005
  id: "petits_005",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Allah et l'adoration",
    question: "Que signifie « La ilaha illa Allah » ?",
    options: ["Nul ne mérite d'être adoré en vérité sauf Allah","Allah est très grand","Louange à Allah","Allah est mon ami"],
    explanation: "La ilaha illa Allah signifie : nul ne mérite d'être adoré en vérité sauf Allah.",
    ref: "Coran 47:19"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَاذَا تَعْنِي «لَا إِلَهَ إِلَّا اللَّهُ»؟",
    options: ["لَا مَعْبُودَ بِحَقٍّ إِلَّا اللَّهُ.","اللَّهُ أَكْبَرُ","الْحَمْدُ لِلَّهِ","اللَّهُ صَدِيقِي"],
    explanation: "مَعْنَاهَا: لَا يَسْتَحِقُّ الْعِبَادَةَ إِلَّا اللَّهُ.",
    ref: "Coran 47:19"
  },
  en: {
    category: "Allah and worship",
    question: "What does « La ilaha illa Allah » mean?",
    options: ["Nothing deserves to be worshipped in truth except Allah.","Allah is the greatest","Praise be to Allah","Allah is my friend"],
    explanation: "It means: nothing deserves to be worshipped except Allah.",
    ref: "Coran 47:19"
  }
},
{
  // ENF-006
  id: "petits_006",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Allah et l'adoration",
    question: "Allah a-t-Il besoin de notre aide ou de notre nourriture ?",
    options: ["Oui, beaucoup","Non. Allah se suffit à Lui-même et n'a besoin de personne","Oui, un peu","Seulement le vendredi"],
    explanation: "Non. Allah se suffit à Lui-même et n'a besoin de personne.",
    ref: "Coran 35:15 ; 112:2"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "هَلْ يَحْتَاجُ اللَّهُ إِلَى عَوْنِنَا أَوْ طَعَامِنَا؟",
    options: ["نَعَمْ كَثِيرًا","لَا، اللَّهُ غَنِيٌّ عَنِ الْخَلْقِ.","نَعَمْ قَلِيلًا","فَقَطْ يَوْمَ الْجُمُعَةِ"],
    explanation: "لَا، اللَّهُ غَنِيٌّ عَنِ الْخَلْقِ، وَلَا يَحْتَاجُ إِلَى أَحَدٍ.",
    ref: "Coran 35:15 ; 112:2"
  },
  en: {
    category: "Allah and worship",
    question: "Does Allah need our help or our food?",
    options: ["Yes, very much","No. Allah is self-sufficient and needs no one.","Yes, a little","Only on Friday"],
    explanation: "No. Allah is self-sufficient and needs no one.",
    ref: "Coran 35:15 ; 112:2"
  }
},
{
  // ENF-007
  id: "petits_007",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Allah et l'adoration",
    question: "Allah sait-Il ce que nous faisons même lorsque personne ne nous voit ?",
    options: ["Non, jamais","Seulement le jour","Oui. Allah sait et voit toute chose","Il ne regarde que les grands"],
    explanation: "Oui. Allah sait et voit toute chose, même quand personne ne nous voit.",
    ref: "Coran 20:7 ; 57:4"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "هَلْ يَعْلَمُ اللَّهُ مَا نَفْعَلُهُ حِينَ لَا يَرَانَا أَحَدٌ؟",
    options: ["أَبَدًا لَا","فَقَطْ فِي النَّهَارِ","نَعَمْ، اللَّهُ يَرَى كُلَّ شَيْءٍ.","إِنَّهُ يَنْظُرُ إِلَى الْكِبَارِ فَقَطْ"],
    explanation: "نَعَمْ، اللَّهُ يَعْلَمُ وَيَرَى كُلَّ شَيْءٍ.",
    ref: "Coran 20:7 ; 57:4"
  },
  en: {
    category: "Allah and worship",
    question: "Does Allah know what we do even when no one sees us?",
    options: ["No, never","Only during the day","Yes, Allah sees everything.","He only watches adults"],
    explanation: "Yes. Allah knows and sees everything, even when no one sees us.",
    ref: "Coran 20:7 ; 57:4"
  }
},
{
  // ENF-008
  id: "petits_008",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Allah et l'adoration",
    question: "À qui demandons-nous de nous aider et de nous guider en premier ?",
    options: ["À nos amis","Au soleil","Au roi","À Allah, tout en utilisant les moyens permis"],
    explanation: "On demande d'abord l'aide d'Allah, tout en utilisant les moyens permis.",
    ref: "Coran 1:5-6"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مِنْ أَوَّلِ مَنْ نَطْلُبُ مِنْهُ الْعَوْنَ وَالْهِدَايَةَ؟",
    options: ["مِنْ أَصْدِقَائِنَا","مِنَ الشَّمْسِ","مِنَ الْمَلِكِ","مِنَ اللَّهِ، مَعَ الْأَخْذِ بِالْأَسْبَابِ الْمُبَاحَةِ."],
    explanation: "نَطْلُبُ الْعَوْنَ مِنَ اللَّهِ أَوَّلًا، وَنَأْخُذُ بِالْأَسْبَابِ الْمُبَاحَةِ.",
    ref: "Coran 1:5-6"
  },
  en: {
    category: "Allah and worship",
    question: "Who do we ask first for help and guidance?",
    options: ["Our friends","The sun","The king","Allah, while using permitted means."],
    explanation: "We ask Allah first for help, while using the permitted means.",
    ref: "Coran 1:5-6"
  }
},
{
  // ENF-009
  id: "petits_009",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Allah et l'adoration",
    question: "Qui peut nous pardonner nos péchés si nous nous repentons sincèrement ?",
    options: ["Allah","Notre professeur","Personne","Nos parents seulement"],
    explanation: "Seul Allah pardonne les péchés à celui qui se repent sincèrement.",
    ref: "Coran 39:53"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَنِ الَّذِي يَغْفِرُ الذُّنُوبَ لِمَنْ تَابَ تَوْبَةً صَادِقَةً؟",
    options: ["اللَّهُ","مُعَلِّمُنَا","لَا أَحَدَ","الْوَالِدَانِ فَقَطْ"],
    explanation: "اللَّهُ هُوَ الَّذِي يَغْفِرُ الذُّنُوبَ لِمَنْ تَابَ تَوْبَةً صَادِقَةً.",
    ref: "Coran 39:53"
  },
  en: {
    category: "Allah and worship",
    question: "Who can forgive our sins if we sincerely repent?",
    options: ["Allah","Our teacher","No one","Only our parents"],
    explanation: "Only Allah forgives sins for someone who sincerely repents.",
    ref: "Coran 39:53"
  }
},
{
  // ENF-010
  id: "petits_010",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Allah et l'adoration",
    question: "Allah ressemble-t-Il à Ses créatures ?",
    options: ["Oui, un peu","Non. Rien ne Lui ressemble","Oui, beaucoup","Cela dépend"],
    explanation: "Non. Rien ne Lui ressemble.",
    ref: "Coran 42:11"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "هَلْ يُشْبِهُ اللَّهُ مَخْلُوقَاتِهِ؟",
    options: ["نَعَمْ قَلِيلًا","لَا، لَيْسَ كَمِثْلِهِ شَيْءٌ.","نَعَمْ كَثِيرًا","يَتَوَقَّفُ عَلَى الْأَحْوَالِ"],
    explanation: "لَا، لَيْسَ كَمِثْلِهِ شَيْءٌ.",
    ref: "Coran 42:11"
  },
  en: {
    category: "Allah and worship",
    question: "Does Allah resemble His creation?",
    options: ["Yes, a little","No, nothing is like Him.","Yes, a lot","It depends"],
    explanation: "No. Nothing is like Him.",
    ref: "Coran 42:11"
  }
},
{
  // ENF-011
  id: "petits_011",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Allah et l'adoration",
    question: "Quel est le nom du Seigneur que nous adorons ?",
    options: ["Jésus","Moïse","Allah","Abraham"],
    explanation: "Le nom de notre Seigneur est Allah.",
    ref: "Coran 1:1-2"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَا اسْمُ الرَّبِّ الَّذِي نَعْبُدُهُ؟",
    options: ["عِيسَى","مُوسَى","اللَّهُ","إِبْرَاهِيمُ"],
    explanation: "اسْمُ رَبِّنَا اللَّهُ.",
    ref: "Coran 1:1-2"
  },
  en: {
    category: "Allah and worship",
    question: "What is the name of the Lord we worship?",
    options: ["Jesus","Moses","Allah","Abraham"],
    explanation: "The name of our Lord is Allah.",
    ref: "Coran 1:1-2"
  }
},
{
  // ENF-012
  id: "petits_012",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Allah et l'adoration",
    question: "Pourquoi Allah nous a-t-Il créés ?",
    options: ["Pour jouer","Pour manger seulement","Pour rien","Pour L'adorer"],
    explanation: "Allah nous a créés pour L'adorer.",
    ref: "Coran 51:56"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "لِمَاذَا خَلَقَنَا اللَّهُ؟",
    options: ["لِنَلْعَبَ","لِنَأْكُلَ فَقَطْ","بِلَا سَبَبٍ","لِنَعْبُدَهُ."],
    explanation: "خَلَقَنَا اللَّهُ لِنَعْبُدَهُ.",
    ref: "Coran 51:56"
  },
  en: {
    category: "Allah and worship",
    question: "Why did Allah create us?",
    options: ["To play","Only to eat","For no reason","To worship Him."],
    explanation: "Allah created us to worship Him.",
    ref: "Coran 51:56"
  }
},
{
  // ENF-013
  id: "petits_013",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Allah et l'adoration",
    question: "Que devons-nous faire lorsque nous avons peur ou besoin de quelque chose ?",
    options: ["Invoquer Allah et Lui demander secours","Crier très fort","Nous cacher","Attendre sans rien dire"],
    explanation: "Lorsque nous avons peur ou besoin, nous invoquons Allah et Lui demandons secours.",
    ref: "Coran 2:186 ; 40:60"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَاذَا نَفْعَلُ إِذَا خِفْنَا أَوِ احْتَجْنَا إِلَى شَيْءٍ؟",
    options: ["نَدْعُو اللَّهَ وَنَطْلُبُ مِنْهُ الْعَوْنَ.","نَصْرُخُ بِصَوْتٍ عَالٍ","نَخْتَبِئُ","نَنْتَظِرُ دُونَ أَنْ نَقُولَ شَيْئًا"],
    explanation: "نَدْعُو اللَّهَ وَنَطْلُبُ مِنْهُ الْعَوْنَ عِنْدَ الْخَوْفِ وَالْحَاجَةِ.",
    ref: "Coran 2:186 ; 40:60"
  },
  en: {
    category: "Allah and worship",
    question: "What should we do when we are scared or need something?",
    options: ["Call on Allah and ask Him for help.","Shout very loudly","Hide","Wait without saying anything"],
    explanation: "When we are scared or in need, we call on Allah and ask Him for help.",
    ref: "Coran 2:186 ; 40:60"
  }
},
{
  // ENF-014
  id: "petits_014",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Allah et l'adoration",
    question: "Allah entend-Il nos invocations ?",
    options: ["Non, jamais","Oui, Allah entend et répond comme Il le veut et au moment qu'Il veut","Seulement les adultes","Il entend mais ne répond jamais"],
    explanation: "Oui, Allah entend nos invocations et répond comme Il le veut, au moment qu'Il veut.",
    ref: "Coran 2:186"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "هَلْ يَسْمَعُ اللَّهُ دُعَاءَنَا؟",
    options: ["أَبَدًا لَا","نَعَمْ، يَسْمَعُ وَيُجِيبُ كَمَا يَشَاءُ.","الْكِبَارُ فَقَطْ","يَسْمَعُ وَلَا يُجِيبُ أَبَدًا"],
    explanation: "نَعَمْ، اللَّهُ يَسْمَعُ دُعَاءَنَا وَيُجِيبُ كَمَا يَشَاءُ وَفِي الْوَقْتِ الَّذِي يَشَاءُ.",
    ref: "Coran 2:186"
  },
  en: {
    category: "Allah and worship",
    question: "Does Allah hear our supplications?",
    options: ["No, never","Yes, He hears and answers as He wills.","Only adults","He hears but never answers"],
    explanation: "Yes, Allah hears our supplications and answers as He wills, at the time He wills.",
    ref: "Coran 2:186"
  }
},
{
  // ENF-015
  id: "petits_015",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Allah et l'adoration",
    question: "Quel grand péché consiste à donner à autre qu'Allah une part de l'adoration ?",
    options: ["Le mensonge","Le manque de sommeil","Le shirk, c'est-à-dire associer à Allah","L'oubli"],
    explanation: "Le shirk consiste à associer quelqu'un ou quelque chose à Allah dans l'adoration. C'est le plus grand péché.",
    ref: "Coran 31:13 ; 4:48"
  },
  ar: {
    category: "اللَّهُ وَالْعِبَادَةُ",
    question: "مَا الذَّنْبُ الْعَظِيمُ الَّذِي يَعْنِي أَنْ نَجْعَلَ لِغَيْرِ اللَّهِ نَصِيبًا مِنَ الْعِبَادَةِ؟",
    options: ["الْكَذِبُ","قِلَّةُ النَّوْمِ","الشِّرْكُ، أَيْ إِشْرَاكُ غَيْرِ اللَّهِ مَعَهُ.","النِّسْيَانُ"],
    explanation: "الشِّرْكُ هُوَ إِشْرَاكُ غَيْرِ اللَّهِ مَعَهُ فِي الْعِبَادَةِ، وَهُوَ أَعْظَمُ الذُّنُوبِ.",
    ref: "Coran 31:13 ; 4:48"
  },
  en: {
    category: "Allah and worship",
    question: "Which great sin means giving part of worship to someone other than Allah?",
    options: ["Lying","Lack of sleep","Shirk (associating others with Allah)","Forgetting"],
    explanation: "Shirk means associating anyone or anything with Allah in worship. It is the greatest sin.",
    ref: "Coran 31:13 ; 4:48"
  }
},
{
  // ENF-016
  id: "petits_016",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les bases de la foi",
    question: "Combien y a-t-il de piliers de l'islam ?",
    options: ["Trois","Sept","Dix","Cinq"],
    explanation: "Il y a cinq piliers de l'islam.",
    ref: "Sahih al-Bukhari 8 ; Sahih Muslim 16a"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "كَمْ عَدَدُ أَرْكَانِ الْإِسْلَامِ؟",
    options: ["ثَلَاثَةٌ","سَبْعَةٌ","عَشَرَةٌ","خَمْسَةٌ"],
    explanation: "أَرْكَانُ الْإِسْلَامِ خَمْسَةٌ.",
    ref: "Sahih al-Bukhari 8 ; Sahih Muslim 16a"
  },
  en: {
    category: "The basics of faith",
    question: "How many pillars of Islam are there?",
    options: ["Three","Seven","Ten","Five"],
    explanation: "There are five pillars of Islam.",
    ref: "Sahih al-Bukhari 8 ; Sahih Muslim 16a"
  }
},
{
  // ENF-017
  id: "petits_017",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les bases de la foi",
    question: "Quel est le premier pilier de l'islam ?",
    options: ["Attester qu'il n'y a aucune divinité digne d'adoration sauf Allah et que Muhammad est le Messager d'Allah","La prière","Le jeûne","Le pèlerinage"],
    explanation: "Le premier pilier est la shahada : témoigner qu'il n'y a de dieu qu'Allah et que Muhammad ﷺ est Son Messager.",
    ref: "Sahih al-Bukhari 8"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَا أَوَّلُ أَرْكَانِ الْإِسْلَامِ؟",
    options: ["الشَّهَادَتَانِ: لَا إِلَهَ إِلَّا اللَّهُ وَمُحَمَّدٌ رَسُولُ اللَّهِ","الصَّلَاةُ","الصَّوْمُ","الْحَجُّ"],
    explanation: "أَوَّلُ الْأَرْكَانِ الشَّهَادَتَانِ: لَا إِلَهَ إِلَّا اللَّهُ، وَمُحَمَّدٌ رَسُولُ اللَّهِ ﷺ.",
    ref: "Sahih al-Bukhari 8"
  },
  en: {
    category: "The basics of faith",
    question: "What is the first pillar of Islam?",
    options: ["The shahada: testifying there is no god but Allah and that Muhammad is His Messenger","Prayer","Fasting","Pilgrimage"],
    explanation: "The first pillar is the shahada: testifying that there is no god but Allah and that Muhammad ﷺ is His Messenger.",
    ref: "Sahih al-Bukhari 8"
  }
},
{
  // ENF-018
  id: "petits_018",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les bases de la foi",
    question: "Combien y a-t-il de piliers de la foi ?",
    options: ["Quatre","Six","Cinq","Huit"],
    explanation: "Il y a six piliers de la foi.",
    ref: "Sahih Muslim 8a ; Coran 2:285"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "كَمْ عَدَدُ أَرْكَانِ الْإِيمَانِ؟",
    options: ["أَرْبَعَةٌ","سِتَّةٌ","خَمْسَةٌ","ثَمَانِيَةٌ"],
    explanation: "أَرْكَانُ الْإِيمَانِ سِتَّةٌ.",
    ref: "Sahih Muslim 8a ; Coran 2:285"
  },
  en: {
    category: "The basics of faith",
    question: "How many pillars of faith are there?",
    options: ["Four","Six","Five","Eight"],
    explanation: "There are six pillars of faith.",
    ref: "Sahih Muslim 8a ; Coran 2:285"
  }
},
{
  // ENF-019
  id: "petits_019",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les bases de la foi",
    question: "Quels sont les six piliers de la foi ?",
    options: ["Prier, jeûner, donner la zakat, faire le hajj","Aimer ses parents et ses amis","Croire en Allah, Ses anges, Ses Livres, Ses messagers, au Jour dernier et au destin, bon ou mauvais","Lire le Coran chaque jour"],
    explanation: "Les six piliers de la foi sont : croire en Allah, Ses anges, Ses Livres, Ses messagers, le Jour dernier, et au destin, bon ou mauvais.",
    ref: "Sahih Muslim 8a"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَا أَرْكَانُ الْإِيمَانِ السِّتَّةُ؟",
    options: ["الصَّلَاةُ وَالصَّوْمُ وَالزَّكَاةُ وَالْحَجُّ","حُبُّ الْوَالِدَيْنِ وَالْأَصْدِقَاءِ","الْإِيمَانُ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَالْقَدَرِ خَيْرِهِ وَشَرِّهِ","قِرَاءَةُ الْقُرْآنِ كُلَّ يَوْمٍ"],
    explanation: "أَرْكَانُ الْإِيمَانِ السِّتَّةُ: الْإِيمَانُ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَبِالْقَدَرِ خَيْرِهِ وَشَرِّهِ.",
    ref: "Sahih Muslim 8a"
  },
  en: {
    category: "The basics of faith",
    question: "What are the six pillars of faith?",
    options: ["Praying, fasting, giving zakat, and Hajj","Loving our parents and friends","Believing in Allah, His angels, His Books, His messengers, the Last Day and the divine decree, good and bad","Reading the Quran every day"],
    explanation: "The six pillars of faith are: believing in Allah, His angels, His Books, His messengers, the Last Day, and the divine decree, good and bad.",
    ref: "Sahih Muslim 8a"
  }
},
{
  // ENF-020
  id: "petits_020",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les bases de la foi",
    question: "Qui est le dernier prophète et messager ?",
    options: ["Musa","Nuh","Ibrahim","Muhammad ﷺ"],
    explanation: "Muhammad ﷺ est le dernier des prophètes et messagers.",
    ref: "Coran 33:40"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَنْ آخِرُ الْأَنْبِيَاءِ وَالرُّسُلِ؟",
    options: ["مُوسَى","نُوحٌ","إِبْرَاهِيمُ","مُحَمَّدٌ ﷺ"],
    explanation: "مُحَمَّدٌ ﷺ آخِرُ الْأَنْبِيَاءِ وَالرُّسُلِ.",
    ref: "Coran 33:40"
  },
  en: {
    category: "The basics of faith",
    question: "Who is the last prophet and messenger?",
    options: ["Musa","Nuh","Ibrahim","Muhammad ﷺ"],
    explanation: "Muhammad ﷺ is the last of the prophets and messengers.",
    ref: "Coran 33:40"
  }
},
{
  // ENF-021
  id: "petits_021",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les bases de la foi",
    question: "Quel est le livre révélé à Muhammad ﷺ ?",
    options: ["Le Coran","La Torah","L'Évangile","Le Zabur"],
    explanation: "Le livre révélé à Muhammad ﷺ est le Coran.",
    ref: "Coran 26:192-195"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَا الْكِتَابُ الَّذِي أُنْزِلَ عَلَى مُحَمَّدٍ ﷺ؟",
    options: ["الْقُرْآنُ","التَّوْرَاةُ","الْإِنْجِيلُ","الزَّبُورُ"],
    explanation: "الْكِتَابُ الَّذِي أُنْزِلَ عَلَى مُحَمَّدٍ ﷺ هُوَ الْقُرْآنُ الْكَرِيمُ.",
    ref: "Coran 26:192-195"
  },
  en: {
    category: "The basics of faith",
    question: "What book was revealed to Muhammad ﷺ?",
    options: ["The Quran","The Torah","The Gospel","The Zabur"],
    explanation: "The book revealed to Muhammad ﷺ is the Quran.",
    ref: "Coran 26:192-195"
  }
},
{
  // ENF-022
  id: "petits_022",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les bases de la foi",
    question: "Qui a transmis la révélation au Prophète ﷺ ?",
    options: ["Un roi","L'ange Jibril (Gabriel), avec la permission d'Allah","Son oncle","Un marchand"],
    explanation: "L'ange Jibril (Gabriel) a apporté la révélation au Prophète ﷺ, avec la permission d'Allah.",
    ref: "Coran 2:97"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَنْ نَقَلَ الْوَحْيَ إِلَى النَّبِيِّ ﷺ؟",
    options: ["مَلِكٌ","الْمَلَكُ جِبْرِيلُ عَلَيْهِ السَّلَامُ","عَمُّهُ","تَاجِرٌ"],
    explanation: "الْمَلَكُ جِبْرِيلُ عَلَيْهِ السَّلَامُ نَقَلَ الْوَحْيَ إِلَى النَّبِيِّ ﷺ بِإِذْنِ اللَّهِ.",
    ref: "Coran 2:97"
  },
  en: {
    category: "The basics of faith",
    question: "Who brought the revelation to the Prophet ﷺ?",
    options: ["A king","The angel Jibril (Gabriel)","His uncle","A merchant"],
    explanation: "The angel Jibril (Gabriel) brought the revelation to the Prophet ﷺ, by Allah's permission.",
    ref: "Coran 2:97"
  }
},
{
  // ENF-023
  id: "petits_023",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les bases de la foi",
    question: "Les anges désobéissent-ils à Allah ?",
    options: ["Oui, souvent","Oui, parfois","Non, ils exécutent les ordres d'Allah","On ne sait pas"],
    explanation: "Non. Les anges exécutent les ordres d'Allah sans jamais désobéir.",
    ref: "Coran 66:6"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "هَلْ تَعْصِي الْمَلَائِكَةُ اللَّهَ؟",
    options: ["نَعَمْ، كَثِيرًا","نَعَمْ، أَحْيَانًا","لَا، يُنَفِّذُونَ أَوَامِرَ اللَّهِ.","لَا نَعْرِفُ"],
    explanation: "لَا، الْمَلَائِكَةُ يُنَفِّذُونَ أَوَامِرَ اللَّهِ وَلَا يَعْصُونَهُ.",
    ref: "Coran 66:6"
  },
  en: {
    category: "The basics of faith",
    question: "Do angels disobey Allah?",
    options: ["Yes, often","Yes, sometimes","No, they carry out Allah's orders.","We don't know"],
    explanation: "No. The angels carry out Allah's orders and never disobey Him.",
    ref: "Coran 66:6"
  }
},
{
  // ENF-024
  id: "petits_024",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les bases de la foi",
    question: "Quel jour les humains seront-ils ressuscités ?",
    options: ["Le jour de l'Aïd","Le jour de la fête","Le lundi","Le Jour de la Résurrection, au Jour dernier"],
    explanation: "Les humains seront ressuscités le Jour de la Résurrection, qu'on appelle aussi le Jour dernier.",
    ref: "Coran 23:15-16"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "فِي أَيِّ يَوْمٍ يُبْعَثُ النَّاسُ؟",
    options: ["يَوْمَ الْعِيدِ","يَوْمَ الْعُطْلَةِ","يَوْمَ الِاثْنَيْنِ","يَوْمَ الْقِيَامَةِ"],
    explanation: "يُبْعَثُ النَّاسُ يَوْمَ الْقِيَامَةِ، وَهُوَ الْيَوْمُ الْآخِرُ.",
    ref: "Coran 23:15-16"
  },
  en: {
    category: "The basics of faith",
    question: "On what day will people be resurrected?",
    options: ["The day of Eid","A holiday","Monday","The Day of Resurrection"],
    explanation: "People will be resurrected on the Day of Resurrection, also called the Last Day.",
    ref: "Coran 23:15-16"
  }
},
{
  // ENF-025
  id: "petits_025",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les bases de la foi",
    question: "Qui connaît parfaitement l'heure de la fin du monde ?",
    options: ["Allah seul","Les anges","Les savants","Les prophètes"],
    explanation: "Seul Allah connaît l'heure de la fin du monde.",
    ref: "Coran 7:187"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَنِ الَّذِي يَعْلَمُ وَقْتَ قِيَامِ السَّاعَةِ بِدِقَّةٍ؟",
    options: ["اللَّهُ وَحْدَهُ","الْمَلَائِكَةُ","الْعُلَمَاءُ","الْأَنْبِيَاءُ"],
    explanation: "اللَّهُ وَحْدَهُ يَعْلَمُ وَقْتَ قِيَامِ السَّاعَةِ.",
    ref: "Coran 7:187"
  },
  en: {
    category: "The basics of faith",
    question: "Who knows exactly when the end of the world will come?",
    options: ["Allah alone","The angels","Scholars","The prophets"],
    explanation: "Only Allah knows when the Hour will come.",
    ref: "Coran 7:187"
  }
},
{
  // ENF-026
  id: "petits_026",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les bases de la foi",
    question: "Que signifie croire au destin ?",
    options: ["Penser que tout est un hasard","Croire qu'Allah sait toute chose et que rien n'arrive en dehors de Sa volonté et de Son décret","Ne rien faire de sa vie","Croire aux horoscopes"],
    explanation: "Croire au destin, c'est croire qu'Allah sait tout et que rien n'arrive sans Sa volonté ni Son décret.",
    ref: "Sahih Muslim 8a ; Coran 54:49"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَاذَا يَعْنِي الْإِيمَانُ بِالْقَدَرِ؟",
    options: ["أَنَّ كُلَّ شَيْءٍ صُدْفَةٌ","أَنَّ اللَّهَ يَعْلَمُ كُلَّ شَيْءٍ وَلَا يَقَعُ شَيْءٌ إِلَّا بِمَشِيئَتِهِ","أَلَّا نَفْعَلَ شَيْئًا فِي حَيَاتِنَا","تَصْدِيقُ الْأَبْرَاجِ"],
    explanation: "الْإِيمَانُ بِالْقَدَرِ: أَنَّ اللَّهَ يَعْلَمُ كُلَّ شَيْءٍ، وَلَا يَقَعُ شَيْءٌ إِلَّا بِمَشِيئَتِهِ وَقَدَرِهِ.",
    ref: "Sahih Muslim 8a ; Coran 54:49"
  },
  en: {
    category: "The basics of faith",
    question: "What does it mean to believe in destiny?",
    options: ["That everything is by chance","That Allah knows everything and nothing happens without His will","Doing nothing with our lives","Believing in horoscopes"],
    explanation: "Believing in destiny means that Allah knows everything and nothing happens without His will and decree.",
    ref: "Sahih Muslim 8a ; Coran 54:49"
  }
},
{
  // ENF-027
  id: "petits_027",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les bases de la foi",
    question: "Qu'est-ce que l'ihsan, en termes simples ?",
    options: ["Manger beaucoup","Dormir tôt","Adorer Allah en sachant qu'Il nous voit, même si nous ne Le voyons pas","Faire du sport"],
    explanation: "L'ihsan, c'est adorer Allah comme si on Le voyait, en sachant qu'Il nous voit même si nous ne Le voyons pas.",
    ref: "Sahih Muslim 8a"
  },
  ar: {
    category: "أُسُسُ الْإِيمَانِ",
    question: "مَا مَعْنَى الْإِحْسَانِ بِبَسَاطَةٍ؟",
    options: ["أَنْ نَأْكُلَ كَثِيرًا","أَنْ نَنَامَ مُبَكِّرًا","أَنْ نَعْبُدَ اللَّهَ وَنَعْلَمَ أَنَّهُ يَرَانَا وَإِنْ لَمْ نَرَهُ","أَنْ نُمَارِسَ الرِّيَاضَةَ"],
    explanation: "الْإِحْسَانُ أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.",
    ref: "Sahih Muslim 8a"
  },
  en: {
    category: "The basics of faith",
    question: "In simple terms, what is ihsan?",
    options: ["Eating a lot","Sleeping early","Worshipping Allah knowing that He sees us, even if we do not see Him","Doing sports"],
    explanation: "Ihsan means worshipping Allah as if you see Him, knowing that He sees you even if you cannot see Him.",
    ref: "Sahih Muslim 8a"
  }
},
{
  // ENF-028
  id: "petits_028",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les prophètes",
    question: "Qui est le premier homme et le premier prophète ?",
    options: ["Nuh (Noé)","Ibrahim (Abraham)","Musa (Moïse)","Adam"],
    explanation: "Adam est le premier homme et le premier prophète, créé par Allah.",
    ref: "Coran 2:30-37"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنْ أَوَّلُ الْبَشَرِ وَأَوَّلُ الْأَنْبِيَاءِ؟",
    options: ["نُوحٌ عَلَيْهِ السَّلَامُ","إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ","مُوسَى عَلَيْهِ السَّلَامُ","آدَمُ عَلَيْهِ السَّلَامُ"],
    explanation: "آدَمُ عَلَيْهِ السَّلَامُ هُوَ أَوَّلُ الْبَشَرِ وَأَوَّلُ الْأَنْبِيَاءِ، خَلَقَهُ اللَّهُ.",
    ref: "Coran 2:30-37"
  },
  en: {
    category: "The prophets",
    question: "Who is the first human and the first prophet?",
    options: ["Nuh (Noah)","Ibrahim (Abraham)","Musa (Moses)","Adam (peace be upon him)"],
    explanation: "Adam (peace be upon him) was the first human and the first prophet, created by Allah.",
    ref: "Coran 2:30-37"
  }
},
{
  // ENF-029
  id: "petits_029",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les prophètes",
    question: "Qui a construit l'arche sur l'ordre d'Allah ?",
    options: ["Nuh (Noé)","Ibrahim (Abraham)","Yunus (Jonas)","Musa (Moïse)"],
    explanation: "Nuh construisit l'arche sur l'ordre d'Allah et y fit monter les croyants.",
    ref: "Coran 11:36-44"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنِ الَّذِي صَنَعَ السَّفِينَةَ بِأَمْرِ اللَّهِ؟",
    options: ["نُوحٌ عَلَيْهِ السَّلَامُ","إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ","يُونُسُ عَلَيْهِ السَّلَامُ","مُوسَى عَلَيْهِ السَّلَامُ"],
    explanation: "صَنَعَ نُوحٌ عَلَيْهِ السَّلَامُ السَّفِينَةَ بِأَمْرِ اللَّهِ، وَحَمَلَ فِيهَا الْمُؤْمِنِينَ.",
    ref: "Coran 11:36-44"
  },
  en: {
    category: "The prophets",
    question: "Who built the ark on Allah's command?",
    options: ["Nuh (Noah)","Ibrahim (Abraham)","Yunus (Jonah)","Musa (Moses)"],
    explanation: "Nuh (Noah) built the ark on Allah's command and carried the believers in it.",
    ref: "Coran 11:36-44"
  }
},
{
  // ENF-030
  id: "petits_030",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète a été jeté dans le feu, mais Allah l'a protégé ?",
    options: ["Musa (Moïse)","Ibrahim (Abraham)","Yusuf (Joseph)","Isa (Jésus)"],
    explanation: "Son peuple le jeta dans le feu, mais Allah rendit le feu frais et sûr pour Ibrahim.",
    ref: "Coran 21:68-69"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ أَلْقَوْهُ فِي النَّارِ فَأَنْجَاهُ اللَّهُ؟",
    options: ["مُوسَى عَلَيْهِ السَّلَامُ","إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ","يُوسُفُ عَلَيْهِ السَّلَامُ","عِيسَى عَلَيْهِ السَّلَامُ"],
    explanation: "أَلْقَاهُ قَوْمُهُ فِي النَّارِ، فَجَعَلَهَا اللَّهُ بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ عَلَيْهِ السَّلَامُ.",
    ref: "Coran 21:68-69"
  },
  en: {
    category: "The prophets",
    question: "Which prophet was thrown into the fire, but Allah protected him?",
    options: ["Musa (Moses)","Ibrahim (Abraham)","Yusuf (Joseph)","Isa (Jesus)"],
    explanation: "His people threw Ibrahim (Abraham) into the fire, but Allah made it cool and safe for him.",
    ref: "Coran 21:68-69"
  }
},
{
  // ENF-031
  id: "petits_031",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète a aidé Ibrahim à élever les fondations de la Kaaba ?",
    options: ["Ishaq (Isaac)","Yaqub (Jacob)","Isma'il (Ismaël)","Idris (Hénoch)"],
    explanation: "Isma'il aida son père Ibrahim à élever les fondations de la Kaaba.",
    ref: "Coran 2:127"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنِ الَّذِي سَاعَدَ إِبْرَاهِيمَ فِي رَفْعِ قَوَاعِدِ الْكَعْبَةِ؟",
    options: ["إِسْحَاقُ عَلَيْهِ السَّلَامُ","يَعْقُوبُ عَلَيْهِ السَّلَامُ","إِسْمَاعِيلُ عَلَيْهِ السَّلَامُ","إِدْرِيسُ عَلَيْهِ السَّلَامُ"],
    explanation: "سَاعَدَ إِسْمَاعِيلُ عَلَيْهِ السَّلَامُ وَالِدَهُ إِبْرَاهِيمَ فِي رَفْعِ قَوَاعِدِ الْكَعْبَةِ.",
    ref: "Coran 2:127"
  },
  en: {
    category: "The prophets",
    question: "Which prophet helped Ibrahim (Abraham) raise the foundations of the Kaaba?",
    options: ["Ishaq (Isaac)","Yaqub (Jacob)","Isma'il (Ishmael)","Idris (Enoch)"],
    explanation: "Isma'il (Ishmael) helped his father Ibrahim (Abraham) raise the foundations of the Kaaba.",
    ref: "Coran 2:127"
  }
},
{
  // ENF-032
  id: "petits_032",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète a été avalé par un grand poisson ?",
    options: ["Ayyub (Job)","Musa (Moïse)","Nuh (Noé)","Yunus (Jonas)"],
    explanation: "Le poisson avala Yunus, qui invoqua Allah et fut sauvé.",
    ref: "Coran 37:139-148 ; 21:87"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ ابْتَلَعَهُ الْحُوتُ؟",
    options: ["أَيُّوبُ عَلَيْهِ السَّلَامُ","مُوسَى عَلَيْهِ السَّلَامُ","نُوحٌ عَلَيْهِ السَّلَامُ","يُونُسُ عَلَيْهِ السَّلَامُ"],
    explanation: "ابْتَلَعَ الْحُوتُ يُونُسَ عَلَيْهِ السَّلَامُ، فَدَعَا اللَّهَ فَنَجَّاهُ.",
    ref: "Coran 37:139-148 ; 21:87"
  },
  en: {
    category: "The prophets",
    question: "Which prophet was swallowed by a big fish?",
    options: ["Ayyub (Job)","Musa (Moses)","Nuh (Noah)","Yunus (Jonah)"],
    explanation: "A big fish swallowed Yunus (Jonah), who called on Allah and was saved.",
    ref: "Coran 37:139-148 ; 21:87"
  }
},
{
  // ENF-033
  id: "petits_033",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète a reçu la Torah ?",
    options: ["Musa (Moïse)","Dawud (David)","Isa (Jésus)","Ibrahim (Abraham)"],
    explanation: "La Torah a été révélée à Musa.",
    ref: "Coran 5:44"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ أُنْزِلَتْ عَلَيْهِ التَّوْرَاةُ؟",
    options: ["مُوسَى عَلَيْهِ السَّلَامُ","دَاوُدُ عَلَيْهِ السَّلَامُ","عِيسَى عَلَيْهِ السَّلَامُ","إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ"],
    explanation: "أُنْزِلَتِ التَّوْرَاةُ عَلَى مُوسَى عَلَيْهِ السَّلَامُ.",
    ref: "Coran 5:44"
  },
  en: {
    category: "The prophets",
    question: "Which prophet received the Torah?",
    options: ["Musa (Moses)","Dawud (David)","Isa (Jesus)","Ibrahim (Abraham)"],
    explanation: "The Torah was revealed to Musa (Moses).",
    ref: "Coran 5:44"
  }
},
{
  // ENF-034
  id: "petits_034",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète Allah a-t-Il envoyé à Pharaon ?",
    options: ["Ibrahim (Abraham)","Musa (Moïse)","Nuh (Noé)","Yunus (Jonas)"],
    explanation: "Allah envoya Musa à Pharaon pour l'appeler à adorer Allah seul.",
    ref: "Coran 20:43-47"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ أَرْسَلَهُ اللَّهُ إِلَى فِرْعَوْنَ؟",
    options: ["إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ","مُوسَى عَلَيْهِ السَّلَامُ","نُوحٌ عَلَيْهِ السَّلَامُ","يُونُسُ عَلَيْهِ السَّلَامُ"],
    explanation: "أَرْسَلَ اللَّهُ مُوسَى عَلَيْهِ السَّلَامُ إِلَى فِرْعَوْنَ يَدْعُوهُ إِلَى التَّوْحِيدِ.",
    ref: "Coran 20:43-47"
  },
  en: {
    category: "The prophets",
    question: "Which prophet did Allah send to Pharaoh?",
    options: ["Ibrahim (Abraham)","Musa (Moses)","Nuh (Noah)","Yunus (Jonah)"],
    explanation: "Allah sent Musa (Moses) to Pharaoh, calling him to worship Allah alone.",
    ref: "Coran 20:43-47"
  }
},
{
  // ENF-035
  id: "petits_035",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète pouvait, par la permission d'Allah, guérir des malades et rendre la vie aux morts ?",
    options: ["Yahya (Jean)","Zakariyya (Zacharie)","'Isa (Jésus)","Dawud (David)"],
    explanation: "Isa guérissait les malades et ressuscitait les morts, par la permission d'Allah.",
    ref: "Coran 3:49"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ كَانَ يَشْفِي الْمَرْضَى وَيُحْيِي الْمَوْتَى بِإِذْنِ اللَّهِ؟",
    options: ["يَحْيَى عَلَيْهِ السَّلَامُ","زَكَرِيَّا عَلَيْهِ السَّلَامُ","عِيسَى عَلَيْهِ السَّلَامُ","دَاوُدُ عَلَيْهِ السَّلَامُ"],
    explanation: "كَانَ عِيسَى عَلَيْهِ السَّلَامُ يَشْفِي الْمَرْضَى وَيُحْيِي الْمَوْتَى بِإِذْنِ اللَّهِ.",
    ref: "Coran 3:49"
  },
  en: {
    category: "The prophets",
    question: "Which prophet could heal the sick and bring the dead back to life, by Allah's permission?",
    options: ["Yahya (John)","Zakariyya (Zechariah)","Isa (Jesus)","Dawud (David)"],
    explanation: "Isa (Jesus) healed the sick and brought the dead back to life, by Allah's permission.",
    ref: "Coran 3:49"
  }
},
{
  // ENF-036
  id: "petits_036",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les prophètes",
    question: "Qui est la mère de 'Isa عليه السلام ?",
    options: ["Khadija","Aïcha","Fatima","Maryam (Marie)"],
    explanation: "Maryam est la mère de 'Isa, et Allah l'a choisie.",
    ref: "Coran 3:45-47"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنْ هِيَ أُمُّ عِيسَى عَلَيْهِ السَّلَامُ؟",
    options: ["خَدِيجَةُ","عَائِشَةُ","فَاطِمَةُ","مَرْيَمُ"],
    explanation: "مَرْيَمُ عَلَيْهَا السَّلَامُ هِيَ أُمُّ عِيسَى عَلَيْهِ السَّلَامُ، وَقَدِ اصْطَفَاهَا اللَّهُ.",
    ref: "Coran 3:45-47"
  },
  en: {
    category: "The prophets",
    question: "Who is the mother of Isa (Jesus)?",
    options: ["Khadija","Aisha","Fatima","Maryam (Mary)"],
    explanation: "Maryam (Mary) is the mother of Isa (Jesus), and Allah chose her.",
    ref: "Coran 3:45-47"
  }
},
{
  // ENF-037
  id: "petits_037",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète a reçu le Zabur (les Psaumes) ?",
    options: ["Dawud (David)","Sulayman (Salomon)","Musa (Moïse)","Yusuf (Joseph)"],
    explanation: "Le Zabur (les Psaumes) a été révélé à Dawud.",
    ref: "Coran 4:163 ; 17:55"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ أُنْزِلَ عَلَيْهِ الزَّبُورُ؟",
    options: ["دَاوُدُ عَلَيْهِ السَّلَامُ","سُلَيْمَانُ عَلَيْهِ السَّلَامُ","مُوسَى عَلَيْهِ السَّلَامُ","يُوسُفُ عَلَيْهِ السَّلَامُ"],
    explanation: "أُنْزِلَ الزَّبُورُ عَلَى دَاوُدَ عَلَيْهِ السَّلَامُ.",
    ref: "Coran 4:163 ; 17:55"
  },
  en: {
    category: "The prophets",
    question: "Which prophet received the Zabur (Psalms)?",
    options: ["Dawud (David)","Sulayman (Solomon)","Musa (Moses)","Yusuf (Joseph)"],
    explanation: "The Zabur (Psalms) was revealed to Dawud (David).",
    ref: "Coran 4:163 ; 17:55"
  }
},
{
  // ENF-038
  id: "petits_038",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les prophètes",
    question: "Quel prophète comprenait le langage des oiseaux ?",
    options: ["Yusuf (Joseph)","Sulayman (Salomon)","Yunus (Jonas)","Idris (Hénoch)"],
    explanation: "Allah enseigna à Sulayman le langage des oiseaux.",
    ref: "Coran 27:16"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "أَيُّ نَبِيٍّ كَانَ يَفْهَمُ لُغَةَ الطَّيْرِ؟",
    options: ["يُوسُفُ عَلَيْهِ السَّلَامُ","سُلَيْمَانُ عَلَيْهِ السَّلَامُ","يُونُسُ عَلَيْهِ السَّلَامُ","إِدْرِيسُ عَلَيْهِ السَّلَامُ"],
    explanation: "عَلَّمَ اللَّهُ سُلَيْمَانَ عَلَيْهِ السَّلَامُ مَنْطِقَ الطَّيْرِ.",
    ref: "Coran 27:16"
  },
  en: {
    category: "The prophets",
    question: "Which prophet could understand the language of birds?",
    options: ["Yusuf (Joseph)","Sulayman (Solomon)","Yunus (Jonah)","Idris (Enoch)"],
    explanation: "Allah taught Sulayman (Solomon) the language of birds.",
    ref: "Coran 27:16"
  }
},
{
  // ENF-039
  id: "petits_039",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les prophètes",
    question: "Qui est le prophète envoyé comme miséricorde pour les mondes ?",
    options: ["Musa (Moïse)","Nuh (Noé)","Muhammad ﷺ","Ibrahim (Abraham)"],
    explanation: "Allah a envoyé Muhammad ﷺ comme une miséricorde pour tous les mondes.",
    ref: "Coran 21:107"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "مَنِ النَّبِيُّ الَّذِي أَرْسَلَهُ اللَّهُ رَحْمَةً لِلْعَالَمِينَ؟",
    options: ["مُوسَى عَلَيْهِ السَّلَامُ","نُوحٌ عَلَيْهِ السَّلَامُ","مُحَمَّدٌ ﷺ","إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ"],
    explanation: "أَرْسَلَ اللَّهُ مُحَمَّدًا ﷺ رَحْمَةً لِلْعَالَمِينَ.",
    ref: "Coran 21:107"
  },
  en: {
    category: "The prophets",
    question: "Which prophet did Allah send as a mercy to all the worlds?",
    options: ["Musa (Moses)","Nuh (Noah)","Muhammad ﷺ","Ibrahim (Abraham)"],
    explanation: "Allah sent Muhammad ﷺ as a mercy to all the worlds.",
    ref: "Coran 21:107"
  }
},
{
  // ENF-040
  id: "petits_040",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les prophètes",
    question: "Dans quelle ville le Prophète Muhammad ﷺ est-il né ?",
    options: ["À Médine","À Jérusalem","Au Caire","À La Mecque"],
    explanation: "Le Prophète ﷺ est né à La Mecque.",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "فِي أَيِّ مَدِينَةٍ وُلِدَ النَّبِيُّ ﷺ؟",
    options: ["فِي الْمَدِينَةِ","فِي الْقُدْسِ","فِي الْقَاهِرَةِ","فِي مَكَّةَ"],
    explanation: "وُلِدَ النَّبِيُّ ﷺ فِي مَكَّةَ الْمُكَرَّمَةِ.",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  },
  en: {
    category: "The prophets",
    question: "In which city was the Prophet Muhammad ﷺ born?",
    options: ["In Madinah","In Jerusalem","In Cairo","In Makkah (Mecca)"],
    explanation: "The Prophet Muhammad ﷺ was born in Makkah (Mecca).",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  }
},
{
  // ENF-041
  id: "petits_041",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les prophètes",
    question: "Dans quelle ville le Prophète ﷺ a-t-il émigré depuis La Mecque ?",
    options: ["À Médine","À La Mecque","À Jérusalem","À Damas"],
    explanation: "Le Prophète ﷺ a quitté La Mecque pour Médine.",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  },
  ar: {
    category: "الْأَنْبِيَاءُ",
    question: "إِلَى أَيِّ مَدِينَةٍ هَاجَرَ النَّبِيُّ ﷺ مِنْ مَكَّةَ؟",
    options: ["إِلَى الْمَدِينَةِ","إِلَى الْقُدْسِ","إِلَى دِمَشْقَ","إِلَى الْقَاهِرَةِ"],
    explanation: "هَاجَرَ النَّبِيُّ ﷺ مِنْ مَكَّةَ إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ.",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  },
  en: {
    category: "The prophets",
    question: "To which city did the Prophet ﷺ migrate from Makkah?",
    options: ["To Madinah","To Jerusalem","To Damascus","To Cairo"],
    explanation: "The Prophet ﷺ migrated from Makkah to Madinah.",
    ref: "Sira : biographie prophétique classique ; à confirmer selon la source éditoriale retenue"
  }
},
{
  // ENF-042
  id: "petits_042",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Coran",
    question: "Quel est le livre sacré révélé au Prophète Muhammad ﷺ ?",
    options: ["La Torah","Le Coran","L'Évangile","Le Zabur"],
    explanation: "Le Coran est la parole d'Allah, révélée au Prophète Muhammad ﷺ.",
    ref: "Coran 17:9"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَا الْكِتَابُ الْمُقَدَّسُ الَّذِي أُنْزِلَ عَلَى النَّبِيِّ ﷺ؟",
    options: ["التَّوْرَاةُ","الْقُرْآنُ الْكَرِيمُ","الْإِنْجِيلُ","الزَّبُورُ"],
    explanation: "الْقُرْآنُ الْكَرِيمُ هُوَ كَلَامُ اللَّهِ الَّذِي أُنْزِلَ عَلَى النَّبِيِّ ﷺ.",
    ref: "Coran 17:9"
  },
  en: {
    category: "The Quran",
    question: "What is the holy book revealed to the Prophet Muhammad ﷺ?",
    options: ["The Torah","The Quran","The Gospel","The Zabur"],
    explanation: "The Quran is the word of Allah, revealed to the Prophet Muhammad ﷺ.",
    ref: "Coran 17:9"
  }
},
{
  // ENF-043
  id: "petits_043",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Le Coran",
    question: "En quelle langue le Coran a-t-il été révélé ?",
    options: ["En latin","En français","En langue arabe","En hébreu"],
    explanation: "Le Coran a été révélé en langue arabe, claire et précise.",
    ref: "Coran 12:2 ; 43:3"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "بِأَيِّ لُغَةٍ نَزَلَ الْقُرْآنُ الْكَرِيمُ؟",
    options: ["بِاللُّغَةِ اللَّاتِينِيَّةِ","بِاللُّغَةِ الْفَرَنْسِيَّةِ","بِاللُّغَةِ الْعَرَبِيَّةِ","بِاللُّغَةِ الْعِبْرِيَّةِ"],
    explanation: "نَزَلَ الْقُرْآنُ الْكَرِيمُ بِاللُّغَةِ الْعَرَبِيَّةِ الْمُبِينَةِ.",
    ref: "Coran 12:2 ; 43:3"
  },
  en: {
    category: "The Quran",
    question: "In which language was the Quran revealed?",
    options: ["In Latin","In French","In Arabic","In Hebrew"],
    explanation: "The Quran was revealed in clear Arabic.",
    ref: "Coran 12:2 ; 43:3"
  }
},
{
  // ENF-044
  id: "petits_044",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Le Coran",
    question: "Quelle est la première sourate du Coran ?",
    options: ["Al-Baqara","Al-Ikhlas","Yasin","Al-Fatiha"],
    explanation: "Al-Fatiha est la première sourate du Mushaf.",
    ref: "Mushaf : sourate 1"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَا أَوَّلُ سُورَةٍ فِي الْقُرْآنِ الْكَرِيمِ؟",
    options: ["سُورَةُ الْبَقَرَةِ","سُورَةُ الْإِخْلَاصِ","سُورَةُ يَاسِينَ","سُورَةُ الْفَاتِحَةِ"],
    explanation: "سُورَةُ الْفَاتِحَةِ هِيَ أَوَّلُ سُورَةٍ فِي الْمُصْحَفِ.",
    ref: "Mushaf : sourate 1"
  },
  en: {
    category: "The Quran",
    question: "What is the first surah of the Quran?",
    options: ["Al-Baqarah","Al-Ikhlas","Yasin","Al-Fatiha"],
    explanation: "Al-Fatiha is the first surah in the mushaf (the written Quran).",
    ref: "Mushaf : sourate 1"
  }
},
{
  // ENF-045
  id: "petits_045",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Coran",
    question: "Quelle sourate récitons-nous dans chaque unité de prière ?",
    options: ["Al-Fatiha","Al-Baqara","Al-Ikhlas","Al-Kawthar"],
    explanation: "Dans chaque rak'a, on récite Al-Fatiha.",
    ref: "Sahih al-Bukhari 756 ; Sahih Muslim 394"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "أَيُّ سُورَةٍ نَقْرَؤُهَا فِي كُلِّ رَكْعَةٍ مِنَ الصَّلَاةِ؟",
    options: ["سُورَةُ الْفَاتِحَةِ","سُورَةُ الْبَقَرَةِ","سُورَةُ الْإِخْلَاصِ","سُورَةُ الْكَوْثَرِ"],
    explanation: "نَقْرَأُ سُورَةَ الْفَاتِحَةِ فِي كُلِّ رَكْعَةٍ مِنَ الصَّلَاةِ.",
    ref: "Sahih al-Bukhari 756 ; Sahih Muslim 394"
  },
  en: {
    category: "The Quran",
    question: "Which surah do we recite in every rak'ah of prayer?",
    options: ["Al-Fatiha","Al-Baqarah","Al-Ikhlas","Al-Kawthar"],
    explanation: "We recite Al-Fatiha in every rak'ah of prayer.",
    ref: "Sahih al-Bukhari 756 ; Sahih Muslim 394"
  }
},
{
  // ENF-046
  id: "petits_046",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Coran",
    question: "Quelle sourate parle de l'unicité d'Allah et commence par « Qul huwa Allahu ahad » ?",
    options: ["Al-Fatiha","Al-Ikhlas","Al-Falaq","Al-Kawthar"],
    explanation: "Al-Ikhlas affirme qu'Allah est Unique.",
    ref: "Coran, sourate 112"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَا اسْمُ السُّورَةِ الَّتِي تَبْدَأُ بِـ«قُلْ هُوَ اللَّهُ أَحَدٌ»؟",
    options: ["سُورَةُ الْفَاتِحَةِ","سُورَةُ الْإِخْلَاصِ","سُورَةُ الْفَلَقِ","سُورَةُ الْكَوْثَرِ"],
    explanation: "سُورَةُ الْإِخْلَاصِ تُبَيِّنُ أَنَّ اللَّهَ وَاحِدٌ أَحَدٌ.",
    ref: "Coran, sourate 112"
  },
  en: {
    category: "The Quran",
    question: "What is the surah that begins with « Qul huwa Allahu ahad »?",
    options: ["Al-Fatiha","Al-Ikhlas","Al-Falaq","Al-Kawthar"],
    explanation: "Al-Ikhlas explains that Allah is One and Unique.",
    ref: "Coran, sourate 112"
  }
},
{
  // ENF-047
  id: "petits_047",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Le Coran",
    question: "Quelle est la plus longue sourate du Coran ?",
    options: ["Al-Fatiha","Al-Ikhlas","Al-Baqara","Yasin"],
    explanation: "Al-Baqara est la sourate la plus longue du Coran.",
    ref: "Mushaf : sourate 2"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَا أَطْوَلُ سُورَةٍ فِي الْقُرْآنِ الْكَرِيمِ؟",
    options: ["سُورَةُ الْفَاتِحَةِ","سُورَةُ الْإِخْلَاصِ","سُورَةُ الْبَقَرَةِ","سُورَةُ يَاسِينَ"],
    explanation: "سُورَةُ الْبَقَرَةِ هِيَ أَطْوَلُ سُورَةٍ فِي الْقُرْآنِ الْكَرِيمِ.",
    ref: "Mushaf : sourate 2"
  },
  en: {
    category: "The Quran",
    question: "What is the longest surah of the Quran?",
    options: ["Al-Fatiha","Al-Ikhlas","Al-Baqarah","Yasin"],
    explanation: "Al-Baqarah is the longest surah of the Quran.",
    ref: "Mushaf : sourate 2"
  }
},
{
  // ENF-048
  id: "petits_048",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Le Coran",
    question: "Quel est le nom de la nuit durant laquelle le Coran a commencé à être révélé ?",
    options: ["La nuit de l'Aïd","La nuit du vendredi","La nuit de l'Hégire","Laylat al-Qadr, la nuit du Destin"],
    explanation: "Laylat al-Qadr est la nuit où le Coran a commencé à être révélé. Elle vaut mieux que mille mois.",
    ref: "Coran 97:1"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَا اسْمُ اللَّيْلَةِ الَّتِي بَدَأَ فِيهَا نُزُولُ الْقُرْآنِ الْكَرِيمِ؟",
    options: ["لَيْلَةُ الْعِيدِ","لَيْلَةُ الْجُمُعَةِ","لَيْلَةُ الْهِجْرَةِ","لَيْلَةُ الْقَدْرِ"],
    explanation: "لَيْلَةُ الْقَدْرِ هِيَ اللَّيْلَةُ الَّتِي بَدَأَ فِيهَا نُزُولُ الْقُرْآنِ الْكَرِيمِ، وَهِيَ خَيْرٌ مِنْ أَلْفِ شَهْرٍ.",
    ref: "Coran 97:1"
  },
  en: {
    category: "The Quran",
    question: "What is the name of the night when the Quran first began to be revealed?",
    options: ["The night of Eid","The night of Friday","The night of Hijra","Laylat al-Qadr (the Night of Decree)"],
    explanation: "Laylat al-Qadr, the Night of Decree, is the night when the Quran began to be revealed. It is better than a thousand months.",
    ref: "Coran 97:1"
  }
},
{
  // ENF-049
  id: "petits_049",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Coran",
    question: "Quel ange a apporté le Coran au Prophète ﷺ ?",
    options: ["Jibril (Gabriel)","Mikaïl (Michel)","Israfil","Azra'il"],
    explanation: "Jibril a apporté le Coran au Prophète ﷺ, par la permission d'Allah.",
    ref: "Coran 2:97 ; 26:193"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "أَيُّ مَلَكٍ نَزَلَ بِالْقُرْآنِ عَلَى النَّبِيِّ ﷺ؟",
    options: ["جِبْرِيلُ عَلَيْهِ السَّلَامُ","مِيكَائِيلُ عَلَيْهِ السَّلَامُ","إِسْرَافِيلُ عَلَيْهِ السَّلَامُ","عِزْرَائِيلُ عَلَيْهِ السَّلَامُ"],
    explanation: "نَزَلَ جِبْرِيلُ عَلَيْهِ السَّلَامُ بِالْقُرْآنِ عَلَى النَّبِيِّ ﷺ بِإِذْنِ اللَّهِ.",
    ref: "Coran 2:97 ; 26:193"
  },
  en: {
    category: "The Quran",
    question: "Which angel brought the Quran to the Prophet ﷺ?",
    options: ["Jibril (Gabriel)","Mikail (Michael)","Israfil","Azrail"],
    explanation: "The angel Jibril (Gabriel) brought the Quran to the Prophet ﷺ, by Allah's permission.",
    ref: "Coran 2:97 ; 26:193"
  }
},
{
  // ENF-050
  id: "petits_050",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Coran",
    question: "Que devons-nous faire lorsque nous écoutons la récitation du Coran ?",
    options: ["Parler très fort pendant la récitation","Écouter attentivement et garder le respect","Interrompre pour jouer","Partir sans écouter"],
    explanation: "Allah dit : « Quand le Coran est récité, écoutez-le et gardez le silence. » (7:204)",
    ref: "Coran 7:204"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "مَاذَا نَفْعَلُ عِنْدَ سَمَاعِ تِلَاوَةِ الْقُرْآنِ الْكَرِيمِ؟",
    options: ["نَتَكَلَّمُ بِصَوْتٍ عَالٍ","نُصْغِي بِانْتِبَاهٍ وَنَحْتَرِمُهُ","نَلْعَبُ وَنَضْحَكُ","نَخْرُجُ دُونَ اسْتِئْذَانٍ"],
    explanation: "قَالَ تَعَالَى: ﴿وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنْصِتُوا﴾.",
    ref: "Coran 7:204"
  },
  en: {
    category: "The Quran",
    question: "What should we do when we listen to the recitation of the Quran?",
    options: ["Talk loudly","Listen carefully and show respect","Play and laugh","Leave without permission"],
    explanation: "Allah says: « When the Quran is recited, listen to it and be silent » (7:204).",
    ref: "Coran 7:204"
  }
},
{
  // ENF-051
  id: "petits_051",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Le Coran",
    question: "Quel livre Allah a-t-Il promis de préserver ?",
    options: ["La Torah","L'Évangile","Le Coran","Le Zabur"],
    explanation: "Allah a promis de préserver le Coran : « Nous avons fait descendre le Rappel, et Nous en serons certainement les gardiens. » (15:9)",
    ref: "Coran 15:9"
  },
  ar: {
    category: "الْقُرْآنُ الْكَرِيمُ",
    question: "أَيُّ كِتَابٍ وَعَدَ اللَّهُ بِحِفْظِهِ؟",
    options: ["التَّوْرَاةُ","الْإِنْجِيلُ","الْقُرْآنُ الْكَرِيمُ","الزَّبُورُ"],
    explanation: "وَعَدَ اللَّهُ بِحِفْظِ الْقُرْآنِ الْكَرِيمِ، قَالَ تَعَالَى: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾.",
    ref: "Coran 15:9"
  },
  en: {
    category: "The Quran",
    question: "Which book did Allah promise to preserve?",
    options: ["The Torah","The Gospel","The Quran","The Zabur"],
    explanation: "Allah says: « Indeed, We have sent down the Reminder, and indeed, We will be its guardian » (15:9).",
    ref: "Coran 15:9"
  }
},
{
  // ENF-052
  id: "petits_052",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La purification et la prière",
    question: "Que fait-on avant la prière lorsqu'on a perdu ses ablutions ?",
    options: ["On fait la sieste","On prie sans rien faire","On mange d'abord","On fait les ablutions (wudu)"],
    explanation: "On fait les ablutions (wudu) avant la prière si elles ont été rompues.",
    ref: "Coran 5:6"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَاذَا نَفْعَلُ قَبْلَ الصَّلَاةِ إِذَا انْتَقَضَ وُضُوؤُنَا؟",
    options: ["نَنَامُ قَلِيلًا","نَأْكُلُ أَوَّلًا","نَلْعَبُ","نَتَوَضَّأُ"],
    explanation: "نَتَوَضَّأُ قَبْلَ الصَّلَاةِ إِذَا انْتَقَضَ وُضُوؤُنَا.",
    ref: "Coran 5:6"
  },
  en: {
    category: "Purification and prayer",
    question: "What do we do before prayer if our wudu (ablution) has been broken?",
    options: ["We take a nap","We eat first","We play","We make wudu"],
    explanation: "We make wudu (ablution) before prayer if it has been broken.",
    ref: "Coran 5:6"
  }
},
{
  // ENF-053
  id: "petits_053",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La purification et la prière",
    question: "Avec quoi fait-on normalement les ablutions ?",
    options: ["Avec de l'eau pure","Avec du lait","Avec du jus de fruit","Avec du café"],
    explanation: "On fait normalement ses ablutions avec de l'eau propre et pure.",
    ref: "Coran 5:6"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "بِمَاذَا نَتَوَضَّأُ عَادَةً؟",
    options: ["بِالْمَاءِ الطَّاهِرِ","بِالْحَلِيبِ","بِعَصِيرِ الْفَوَاكِهِ","بِالْقَهْوَةِ"],
    explanation: "نَتَوَضَّأُ عَادَةً بِالْمَاءِ الطَّاهِرِ.",
    ref: "Coran 5:6"
  },
  en: {
    category: "Purification and prayer",
    question: "What do we normally use to make wudu?",
    options: ["Clean, pure water","Milk","Fruit juice","Coffee"],
    explanation: "We normally make wudu with clean, pure water.",
    ref: "Coran 5:6"
  }
},
{
  // ENF-054
  id: "petits_054",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La purification et la prière",
    question: "Quelle partie du corps lave-t-on en premier dans le verset des ablutions ?",
    options: ["Les pieds","Le visage","Les oreilles","Les cheveux seulement"],
    explanation: "Allah dit : « Lavez vos visages. » (5:6) Le visage est donc lavé en premier.",
    ref: "Coran 5:6"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "أَيُّ عُضْوٍ نَغْسِلُهُ أَوَّلًا فِي الْوُضُوءِ حَسَبَ الْآيَةِ؟",
    options: ["الْقَدَمَيْنِ","الْوَجْهَ","الْأُذُنَيْنِ","الشَّعْرَ فَقَطْ"],
    explanation: "قَالَ تَعَالَى: ﴿فَاغْسِلُوا وُجُوهَكُمْ﴾، فَالْوَجْهُ أَوَّلُ مَا نَغْسِلُهُ.",
    ref: "Coran 5:6"
  },
  en: {
    category: "Purification and prayer",
    question: "In the wudu verse, which body part do we wash first?",
    options: ["The feet","The face","The ears","Only the hair"],
    explanation: "Allah says: « Wash your faces » (5:6), so the face is washed first.",
    ref: "Coran 5:6"
  }
},
{
  // ENF-055
  id: "petits_055",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La purification et la prière",
    question: "Combien de prières obligatoires y a-t-il chaque jour ?",
    options: ["Trois","Sept","Cinq","Dix"],
    explanation: "Il y a cinq prières obligatoires chaque jour.",
    ref: "Sahih al-Bukhari 46 ; Sahih Muslim 11"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "كَمْ عَدَدُ الصَّلَوَاتِ الْمَفْرُوضَةِ فِي الْيَوْمِ؟",
    options: ["ثَلَاثٌ","سَبْعٌ","خَمْسٌ","عَشْرٌ"],
    explanation: "الصَّلَوَاتُ الْمَفْرُوضَةُ فِي الْيَوْمِ خَمْسٌ.",
    ref: "Sahih al-Bukhari 46 ; Sahih Muslim 11"
  },
  en: {
    category: "Purification and prayer",
    question: "How many obligatory prayers are there each day?",
    options: ["Three","Seven","Five","Ten"],
    explanation: "There are five obligatory prayers each day.",
    ref: "Sahih al-Bukhari 46 ; Sahih Muslim 11"
  }
},
{
  // ENF-056
  id: "petits_056",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La purification et la prière",
    question: "Quelles sont les cinq prières obligatoires ?",
    options: ["Fajr, Dhuhr et 'Asr seulement","Maghrib, 'Isha et le vendredi","Fajr, Ramadan et Hajj","Fajr, Dhuhr, 'Asr, Maghrib et 'Isha"],
    explanation: "Les cinq prières sont : Fajr, Dhuhr, 'Asr, Maghrib et 'Isha.",
    ref: "Coran 17:78 ; hadiths sur les horaires"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَا أَسْمَاءُ الصَّلَوَاتِ الْخَمْسِ الْمَفْرُوضَةِ؟",
    options: ["الْفَجْرُ وَالظُّهْرُ وَالْعَصْرُ فَقَطْ","الْمَغْرِبُ وَالْعِشَاءُ وَالْجُمُعَةُ","الْفَجْرُ وَرَمَضَانُ وَالْحَجُّ","الْفَجْرُ وَالظُّهْرُ وَالْعَصْرُ وَالْمَغْرِبُ وَالْعِشَاءُ"],
    explanation: "الصَّلَوَاتُ الْخَمْسُ: الْفَجْرُ وَالظُّهْرُ وَالْعَصْرُ وَالْمَغْرِبُ وَالْعِشَاءُ.",
    ref: "Coran 17:78 ; hadiths sur les horaires"
  },
  en: {
    category: "Purification and prayer",
    question: "What are the five obligatory prayers?",
    options: ["Fajr, Dhuhr and 'Asr only","Maghrib, 'Isha and Jumu'ah","Fajr, Ramadan and Hajj","Fajr, Dhuhr, 'Asr, Maghrib and 'Isha"],
    explanation: "The five prayers are Fajr, Dhuhr, 'Asr, Maghrib and 'Isha.",
    ref: "Coran 17:78 ; hadiths sur les horaires"
  }
},
{
  // ENF-057
  id: "petits_057",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La purification et la prière",
    question: "Dans quelle direction les musulmans se tournent-ils pour prier ?",
    options: ["Vers la Kaaba, à La Mecque","Vers Médine","Vers Jérusalem","Vers le soleil"],
    explanation: "Les musulmans se tournent vers la Kaaba, à La Mecque, pour prier.",
    ref: "Coran 2:144"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "نَحْوَ أَيِّ جِهَةٍ نَتَّجِهُ لِلصَّلَاةِ؟",
    options: ["نَحْوَ الْكَعْبَةِ الْمُشَرَّفَةِ فِي مَكَّةَ","نَحْوَ الْمَدِينَةِ","نَحْوَ الْقُدْسِ","نَحْوَ الشَّمْسِ"],
    explanation: "نَتَّجِهُ نَحْوَ الْكَعْبَةِ فِي مَكَّةَ عِنْدَ الصَّلَاةِ.",
    ref: "Coran 2:144"
  },
  en: {
    category: "Purification and prayer",
    question: "In which direction do Muslims turn to pray?",
    options: ["Toward the Kaaba in Makkah","Toward Madinah","Toward Jerusalem","Toward the sun"],
    explanation: "Muslims turn toward the Kaaba in Makkah when they pray.",
    ref: "Coran 2:144"
  }
},
{
  // ENF-058
  id: "petits_058",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La purification et la prière",
    question: "Comment appelle-t-on l'appel qui annonce l'heure de la prière ?",
    options: ["La du'a","L'adhan","Le takbir de l'Aïd","Le Coran récité"],
    explanation: "L'adhan est l'appel qui annonce l'entrée du temps de la prière.",
    ref: "Sahih al-Bukhari 604 ; Sahih Muslim 377"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَا اسْمُ النِّدَاءِ الَّذِي يُعْلِنُ وَقْتَ الصَّلَاةِ؟",
    options: ["الدُّعَاءُ","الْأَذَانُ","تَكْبِيرُ الْعِيدِ","تِلَاوَةُ الْقُرْآنِ"],
    explanation: "الْأَذَانُ هُوَ النِّدَاءُ الَّذِي يُعْلِنُ دُخُولَ وَقْتِ الصَّلَاةِ.",
    ref: "Sahih al-Bukhari 604 ; Sahih Muslim 377"
  },
  en: {
    category: "Purification and prayer",
    question: "What is the call that announces the time of prayer?",
    options: ["The du'a","The adhan","The takbir of Eid","The recited Quran"],
    explanation: "The adhan is the call that announces the start of the prayer time.",
    ref: "Sahih al-Bukhari 604 ; Sahih Muslim 377"
  }
},
{
  // ENF-059
  id: "petits_059",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La purification et la prière",
    question: "Qui appelle les musulmans à la prière avec l'adhan ?",
    options: ["L'imam","Le juge","Le muezzin","Le marchand"],
    explanation: "Le muezzin est la personne qui récite l'adhan.",
    ref: "Sahih al-Bukhari 604"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَنْ يَرْفَعُ الْأَذَانَ لِلصَّلَاةِ؟",
    options: ["الْإِمَامُ","الْقَاضِي","الْمُؤَذِّنُ","التَّاجِرُ"],
    explanation: "الْمُؤَذِّنُ هُوَ الَّذِي يَرْفَعُ الْأَذَانَ لِلصَّلَاةِ.",
    ref: "Sahih al-Bukhari 604"
  },
  en: {
    category: "Purification and prayer",
    question: "Who calls the adhan for prayer?",
    options: ["The imam","The judge","The muezzin","The merchant"],
    explanation: "The muezzin is the person who calls the adhan for prayer.",
    ref: "Sahih al-Bukhari 604"
  }
},
{
  // ENF-060
  id: "petits_060",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La purification et la prière",
    question: "Comment s'appelle la prière accomplie en se prosternant devant Allah ?",
    options: ["Le jeûne","Le pèlerinage","L'aumône","La salat (prière)"],
    explanation: "La salat est l'adoration par laquelle on s'incline et on se prosterne devant Allah.",
    ref: "Coran 2:43"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَا اسْمُ الْعِبَادَةِ الَّتِي نَرْكَعُ فِيهَا وَنَسْجُدُ لِلَّهِ؟",
    options: ["الصِّيَامُ","الْحَجُّ","الزَّكَاةُ","الصَّلَاةُ"],
    explanation: "الصَّلَاةُ عِبَادَةٌ نَرْكَعُ فِيهَا وَنَسْجُدُ لِلَّهِ.",
    ref: "Coran 2:43"
  },
  en: {
    category: "Purification and prayer",
    question: "What is the worship in which we bow and prostrate before Allah?",
    options: ["Fasting","Pilgrimage","Charity","Salat (prayer)"],
    explanation: "Salat (prayer) is the worship in which we bow and prostrate before Allah.",
    ref: "Coran 2:43"
  }
},
{
  // ENF-061
  id: "petits_061",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La purification et la prière",
    question: "Que dit-on en commençant la prière ?",
    options: ["Allahu akbar","Subhan Allah","Al-hamdu lillah","Astaghfirullah"],
    explanation: "On commence la prière en disant « Allahu akbar » (Allah est le plus grand).",
    ref: "Sahih Muslim 397"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "بِمَاذَا نَبْدَأُ الصَّلَاةَ؟",
    options: ["اللَّهُ أَكْبَرُ","سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","أَسْتَغْفِرُ اللَّهَ"],
    explanation: "نَبْدَأُ الصَّلَاةَ بِقَوْلِ: اللَّهُ أَكْبَرُ.",
    ref: "Sahih Muslim 397"
  },
  en: {
    category: "Purification and prayer",
    question: "What do we say to begin the prayer?",
    options: ["Allahu akbar","Subhan Allah","Al-hamdu lillah","Astaghfirullah"],
    explanation: "We begin the prayer by saying « Allahu akbar » (Allah is the greatest).",
    ref: "Sahih Muslim 397"
  }
},
{
  // ENF-062
  id: "petits_062",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La purification et la prière",
    question: "Quelle sourate doit-on réciter dans la prière ?",
    options: ["Al-Ikhlas","Al-Fatiha","Al-Falaq","Al-Kawthar"],
    explanation: "On doit réciter Al-Fatiha dans chaque prière.",
    ref: "Sahih al-Bukhari 756"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَا السُّورَةُ الَّتِي يَجِبُ قِرَاءَتُهَا فِي الصَّلَاةِ؟",
    options: ["سُورَةُ الْإِخْلَاصِ","سُورَةُ الْفَاتِحَةِ","سُورَةُ الْفَلَقِ","سُورَةُ الْكَوْثَرِ"],
    explanation: "لَا تَصِحُّ الصَّلَاةُ إِلَّا بِقِرَاءَةِ سُورَةِ الْفَاتِحَةِ.",
    ref: "Sahih al-Bukhari 756"
  },
  en: {
    category: "Purification and prayer",
    question: "Which surah must be recited in prayer?",
    options: ["Al-Ikhlas","Al-Fatiha","Al-Falaq","Al-Kawthar"],
    explanation: "Al-Fatiha must be recited in every prayer.",
    ref: "Sahih al-Bukhari 756"
  }
},
{
  // ENF-063
  id: "petits_063",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La purification et la prière",
    question: "Sur quoi pose-t-on le front pendant la prosternation ?",
    options: ["Sur une table","En l'air","Sur le sol, avec le nez","Sur le dos de la main"],
    explanation: "Pendant la prosternation, le front et le nez touchent le sol, avec les autres membres indiqués dans la Sunna.",
    ref: "Sahih al-Bukhari 812 ; Sahih Muslim 490"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "عَلَى مَاذَا نَضَعُ الْجَبْهَةَ فِي السُّجُودِ؟",
    options: ["عَلَى الطَّاوِلَةِ","فِي الْهَوَاءِ","عَلَى الْأَرْضِ، مَعَ الْأَنْفِ","عَلَى ظَهْرِ الْيَدِ"],
    explanation: "فِي السُّجُودِ تَمَسُّ الْجَبْهَةُ وَالْأَنْفُ الْأَرْضَ، مَعَ بَقِيَّةِ الْأَعْضَاءِ الَّتِي ذَكَرَتْهَا السُّنَّةُ.",
    ref: "Sahih al-Bukhari 812 ; Sahih Muslim 490"
  },
  en: {
    category: "Purification and prayer",
    question: "On what do we place the forehead during prostration?",
    options: ["On a table","In the air","On the ground, with the nose","On the back of the hand"],
    explanation: "During prostration, the forehead and nose touch the ground, along with the other body parts mentioned in the Sunnah.",
    ref: "Sahih al-Bukhari 812 ; Sahih Muslim 490"
  }
},
{
  // ENF-064
  id: "petits_064",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La purification et la prière",
    question: "À quel âge le Prophète ﷺ a-t-il demandé aux parents d'ordonner aux enfants de prier ?",
    options: ["À trois ans","À dix ans","À quinze ans","À sept ans"],
    explanation: "Le Prophète ﷺ a dit : « Ordonnez à vos enfants de prier à l'âge de sept ans. »",
    ref: "Sunan Abi Dawud 495 (hasan sahih selon al-Albani)"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "فِي أَيِّ سِنٍّ يُؤْمَرُ الطِّفْلُ بِالصَّلَاةِ؟",
    options: ["فِي ثَلَاثِ سِنِينَ","فِي عَشْرِ سِنِينَ","فِي خَمْسَ عَشْرَةَ سَنَةً","فِي سَبْعِ سِنِينَ"],
    explanation: "قَالَ النَّبِيُّ ﷺ: « مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ ».",
    ref: "Sunan Abi Dawud 495 (hasan sahih selon al-Albani)"
  },
  en: {
    category: "Purification and prayer",
    question: "At what age did the Prophet ﷺ say children should be told to pray?",
    options: ["At three years old","At ten years old","At fifteen years old","At seven years old"],
    explanation: "The Prophet ﷺ said: « Order your children to pray when they are seven years old ».",
    ref: "Sunan Abi Dawud 495 (hasan sahih selon al-Albani)"
  }
},
{
  // ENF-065
  id: "petits_065",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La purification et la prière",
    question: "Quelle prière se fait avant le lever du soleil ?",
    options: ["Fajr","Dhuhr","Maghrib","'Isha"],
    explanation: "La prière de Fajr se fait avant le lever du soleil.",
    ref: "Coran 17:78"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "أَيُّ صَلَاةٍ تُؤَدَّى قَبْلَ طُلُوعِ الشَّمْسِ؟",
    options: ["الْفَجْرُ","الظُّهْرُ","الْمَغْرِبُ","الْعِشَاءُ"],
    explanation: "صَلَاةُ الْفَجْرِ تُؤَدَّى قَبْلَ طُلُوعِ الشَّمْسِ.",
    ref: "Coran 17:78"
  },
  en: {
    category: "Purification and prayer",
    question: "Which prayer is performed before sunrise?",
    options: ["Fajr","Dhuhr","Maghrib","Isha"],
    explanation: "Fajr is prayed before the sun rises.",
    ref: "Coran 17:78"
  }
},
{
  // ENF-066
  id: "petits_066",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La purification et la prière",
    question: "Quelle prière se fait après le coucher du soleil ?",
    options: ["Fajr","Maghrib","Dhuhr","'Asr"],
    explanation: "La prière de Maghrib se fait après le coucher du soleil.",
    ref: "Coran 17:78 ; horaires prophétiques"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "أَيُّ صَلَاةٍ تُؤَدَّى بَعْدَ غُرُوبِ الشَّمْسِ؟",
    options: ["الْفَجْرُ","الْمَغْرِبُ","الظُّهْرُ","الْعَصْرُ"],
    explanation: "صَلَاةُ الْمَغْرِبِ تُؤَدَّى بَعْدَ غُرُوبِ الشَّمْسِ.",
    ref: "Coran 17:78 ; horaires prophétiques"
  },
  en: {
    category: "Purification and prayer",
    question: "Which prayer is performed after sunset?",
    options: ["Fajr","Maghrib","Dhuhr","'Asr"],
    explanation: "Maghrib is prayed after the sun sets.",
    ref: "Coran 17:78 ; horaires prophétiques"
  }
},
{
  // ENF-067
  id: "petits_067",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La purification et la prière",
    question: "Que doit-on faire si l'on ne connaît pas encore bien une partie de la prière ?",
    options: ["Attendre d'être adulte pour apprendre","Ne jamais demander d'aide","L'apprendre progressivement auprès d'un adulte qui sait prier","Copier sans rien comprendre"],
    explanation: "On apprend la prière petit à petit, auprès d'un adulte qui sait bien prier.",
    ref: "Sunan Abi Dawud 495 ; principe pédagogique"
  },
  ar: {
    category: "الطَّهَارَةُ وَالصَّلَاةُ",
    question: "مَاذَا نَفْعَلُ إِذَا لَمْ نَحْفَظْ بَعْدُ جُزْءًا مِنَ الصَّلَاةِ؟",
    options: ["نَنْتَظِرُ أَنْ نَكْبُرَ لِنَتَعَلَّمَ","لَا نَسْأَلُ أَحَدًا أَبَدًا","نَتَعَلَّمُهُ شَيْئًا فَشَيْئًا مِنْ كَبِيرٍ يُحْسِنُ الصَّلَاةَ","نَنْسَخُ دُونَ أَنْ نَفْهَمَ"],
    explanation: "نَتَعَلَّمُ الصَّلَاةَ شَيْئًا فَشَيْئًا مِنْ شَخْصٍ بَالِغٍ يُحْسِنُهَا.",
    ref: "Sunan Abi Dawud 495 ; principe pédagogique"
  },
  en: {
    category: "Purification and prayer",
    question: "What should we do if we do not yet know a part of the prayer well?",
    options: ["Wait until we are grown up to learn","Never ask anyone for help","Learn it step by step from an adult who knows how to pray","Copy without understanding"],
    explanation: "We learn the prayer step by step from an adult who prays well. Asking helps us learn.",
    ref: "Sunan Abi Dawud 495 ; principe pédagogique"
  }
},
{
  // ENF-068
  id: "petits_068",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Quel mois les musulmans jeûnent-ils ?",
    options: ["Chawwal","Mouharram","Rajab","Le mois de Ramadan"],
    explanation: "Les musulmans jeûnent le mois de Ramadan, comme Allah l'a ordonné.",
    ref: "Coran 2:185"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "أَيَّ شَهْرٍ يَصُومُ الْمُسْلِمُونَ؟",
    options: ["شَوَّالَ","مُحَرَّمَ","رَجَبَ","شَهْرَ رَمَضَانَ"],
    explanation: "يَصُومُ الْمُسْلِمُونَ شَهْرَ رَمَضَانَ، كَمَا أَمَرَ اللَّهُ.",
    ref: "Coran 2:185"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "Which month do Muslims fast?",
    options: ["Shawwal","Muharram","Rajab","The month of Ramadan"],
    explanation: "Muslims fast during the month of Ramadan, as Allah commanded.",
    ref: "Coran 2:185"
  }
},
{
  // ENF-069
  id: "petits_069",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Que signifie jeûner pendant Ramadan ?",
    options: ["S'abstenir de manger, boire et des choses qui annulent le jeûne, de l'aube au coucher du soleil, avec l'intention","Ne rien faire de la journée","Manger seulement le matin","Dormir toute la journée"],
    explanation: "Le jeûne consiste à s'abstenir de manger et de boire de l'aube au coucher du soleil, avec l'intention.",
    ref: "Coran 2:187"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "مَاذَا يَعْنِي الصِّيَامُ فِي رَمَضَانَ؟",
    options: ["الْإِمْسَاكُ عَنِ الْأَكْلِ وَالشُّرْبِ وَالْمُفَطِّرَاتِ مِنَ الْفَجْرِ إِلَى غُرُوبِ الشَّمْسِ مَعَ النِّيَّةِ","أَنْ لَا نَفْعَلَ شَيْئًا طَوَالَ الْيَوْمِ","أَنْ نَأْكُلَ فَقَطْ صَبَاحًا","أَنْ نَنَامَ طَوَالَ النَّهَارِ"],
    explanation: "الصِّيَامُ: الْإِمْسَاكُ عَنِ الْأَكْلِ وَالشُّرْبِ مِنَ الْفَجْرِ إِلَى غُرُوبِ الشَّمْسِ، مَعَ النِّيَّةِ.",
    ref: "Coran 2:187"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What does fasting during Ramadan mean?",
    options: ["Abstaining from eating, drinking and other things that break the fast, from dawn to sunset, with intention","Doing nothing all day","Eating only in the morning","Sleeping all day"],
    explanation: "Fasting means abstaining from eating, drinking and other things that break the fast, from dawn until sunset, with the intention to fast.",
    ref: "Coran 2:187"
  }
},
{
  // ENF-070
  id: "petits_070",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Quel repas prend-on avant l'aube pendant le Ramadan ?",
    options: ["L'iftar","Le suhur","Le goûter","Le dîner"],
    explanation: "Le suhur est le repas pris avant l'aube, pour tenir le jeûne.",
    ref: "Sahih al-Bukhari 1923 ; Sahih Muslim 1095"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "مَا الْوَجْبَةُ الَّتِي نَتَنَاوَلُهَا قَبْلَ الْفَجْرِ فِي رَمَضَانَ؟",
    options: ["الْإِفْطَارُ","السَّحُورُ","الْغَدَاءُ","الْعَشَاءُ"],
    explanation: "السَّحُورُ وَجْبَةٌ نَتَنَاوَلُهَا قَبْلَ الْفَجْرِ لِنَتَقَوَّى عَلَى الصِّيَامِ.",
    ref: "Sahih al-Bukhari 1923 ; Sahih Muslim 1095"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What meal do we eat before dawn during Ramadan?",
    options: ["Iftar","Suhur","Lunch","Dinner"],
    explanation: "Suhur is the meal eaten before dawn in Ramadan, to help us fast.",
    ref: "Sahih al-Bukhari 1923 ; Sahih Muslim 1095"
  }
},
{
  // ENF-071
  id: "petits_071",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Comment appelle-t-on le repas qui rompt le jeûne au coucher du soleil ?",
    options: ["Le suhur","Le déjeuner","L'iftar","Les sucreries"],
    explanation: "L'iftar est le repas qui rompt le jeûne au coucher du soleil.",
    ref: "Sahih al-Bukhari 1957 ; Sahih Muslim 1098"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "كَيْفَ يُسَمَّى الطَّعَامُ الَّذِي نُفْطِرُ عَلَيْهِ عِنْدَ غُرُوبِ الشَّمْسِ؟",
    options: ["السَّحُورُ","الْغَدَاءُ","الْإِفْطَارُ","الْحَلْوَى"],
    explanation: "الْإِفْطَارُ هُوَ الطَّعَامُ الَّذِي نُفْطِرُ عَلَيْهِ عِنْدَ غُرُوبِ الشَّمْسِ.",
    ref: "Sahih al-Bukhari 1957 ; Sahih Muslim 1098"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What is the meal that breaks the fast at sunset called?",
    options: ["Suhur","Lunch","Iftar","Sweets"],
    explanation: "Iftar is the meal we eat at sunset to break the fast.",
    ref: "Sahih al-Bukhari 1957 ; Sahih Muslim 1098"
  }
},
{
  // ENF-072
  id: "petits_072",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Quelle fête marque la fin du Ramadan ?",
    options: ["Mawlid","'Achoura","'Eid al-Adha","'Eid al-Fitr"],
    explanation: "La fête de 'Eid al-Fitr marque la fin du mois de Ramadan.",
    ref: "Sahih al-Bukhari 1992 ; Sahih Muslim 884"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "أَيُّ عِيدٍ يَأْتِي بَعْدَ انْتِهَاءِ رَمَضَانَ؟",
    options: ["عِيدُ الْأَضْحَى","الْمَوْلِدُ النَّبَوِيُّ","عَاشُورَاءُ","عِيدُ الْفِطْرِ"],
    explanation: "عِيدُ الْفِطْرِ يَأْتِي بَعْدَ انْتِهَاءِ شَهْرِ رَمَضَانَ.",
    ref: "Sahih al-Bukhari 1992 ; Sahih Muslim 884"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "Which festival marks the end of Ramadan?",
    options: ["Mawlid","Ashura","'Eid al-Adha","'Eid al-Fitr"],
    explanation: "'Eid al-Fitr is celebrated at the end of Ramadan.",
    ref: "Sahih al-Bukhari 1992 ; Sahih Muslim 884"
  }
},
{
  // ENF-073
  id: "petits_073",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Quel est le nom de la maison sacrée vers laquelle les musulmans prient ?",
    options: ["La Kaaba","La Mosquée bleue","Le Dôme du Rocher","Le minaret"],
    explanation: "La Kaaba est la maison sacrée vers laquelle les musulmans se tournent pour prier.",
    ref: "Coran 2:125"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "مَا اسْمُ الْبَيْتِ الْحَرَامِ الَّذِي نُصَلِّي نَحْوَهُ؟",
    options: ["الْكَعْبَةُ الْمُشَرَّفَةُ","الْمَسْجِدُ الْأَزْرَقُ","قُبَّةُ الصَّخْرَةِ","الْمِئْذَنَةُ"],
    explanation: "الْكَعْبَةُ الْمُشَرَّفَةُ هِيَ الْبَيْتُ الَّذِي نُصَلِّي نَحْوَهُ.",
    ref: "Coran 2:125"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What is the sacred house that Muslims pray towards?",
    options: ["The Kaaba","The Blue Mosque","The Dome of the Rock","The minaret"],
    explanation: "The Kaaba is the sacred house that we face when we pray.",
    ref: "Coran 2:125"
  }
},
{
  // ENF-074
  id: "petits_074",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Dans quelle ville se trouve la Kaaba ?",
    options: ["À Médine","À La Mecque","À Jérusalem","Au Caire"],
    explanation: "La Kaaba se trouve à La Mecque.",
    ref: "Coran 3:96"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "فِي أَيِّ مَدِينَةٍ تَقَعُ الْكَعْبَةُ؟",
    options: ["فِي الْمَدِينَةِ الْمُنَوَّرَةِ","فِي مَكَّةَ الْمُكَرَّمَةِ","فِي الْقُدْسِ","فِي الْقَاهِرَةِ"],
    explanation: "تَقَعُ الْكَعْبَةُ فِي مَكَّةَ الْمُكَرَّمَةِ.",
    ref: "Coran 3:96"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "In which city is the Kaaba?",
    options: ["In Madinah","In Makkah (Mecca)","In Jerusalem","In Cairo"],
    explanation: "The Kaaba is in Makkah (Mecca).",
    ref: "Coran 3:96"
  }
},
{
  // ENF-075
  id: "petits_075",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Comment s'appelle le pèlerinage à La Mecque ?",
    options: ["La zakat","Le suhur","Le Hajj","La fête de l'Aïd"],
    explanation: "Le Hajj est le pèlerinage à La Mecque, où l'on accomplit ses rites.",
    ref: "Coran 3:97"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "مَا اسْمُ الرِّحْلَةِ الْمُبَارَكَةِ إِلَى مَكَّةَ؟",
    options: ["الزَّكَاةُ","السَّحُورُ","الْحَجُّ","الْعِيدُ"],
    explanation: "الْحَجُّ هُوَ الْعِبَادَةُ الَّتِي نَقْصِدُ فِيهَا مَكَّةَ لِأَدَاءِ الْمَنَاسِكِ.",
    ref: "Coran 3:97"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What is the pilgrimage to Makkah called?",
    options: ["Zakat","Suhur","Hajj","Eid"],
    explanation: "Hajj is the pilgrimage to Makkah, where we perform its rites.",
    ref: "Coran 3:97"
  }
},
{
  // ENF-076
  id: "petits_076",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les piliers et Ramadan",
    question: "Tous les musulmans doivent-ils faire le Hajj chaque année ?",
    options: ["Oui, chaque année","Oui, chaque mois","Non, jamais","Non. Il est obligatoire une fois dans la vie pour celui qui en a la capacité"],
    explanation: "Le Hajj est obligatoire une fois dans la vie pour celui qui en a la capacité.",
    ref: "Coran 3:97 ; Sahih Muslim 1337"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "هَلْ يَجِبُ الْحَجُّ عَلَى كُلِّ مُسْلِمٍ كُلَّ عَامٍ؟",
    options: ["نَعَمْ، كُلَّ عَامٍ","نَعَمْ، كُلَّ شَهْرٍ","أَبَدًا لَا","لَا، يَجِبُ مَرَّةً وَاحِدَةً فِي الْعُمُرِ عَلَى مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا"],
    explanation: "الْحَجُّ وَاجِبٌ مَرَّةً وَاحِدَةً فِي الْعُمُرِ عَلَى مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا.",
    ref: "Coran 3:97 ; Sahih Muslim 1337"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "Must every Muslim perform Hajj every year?",
    options: ["Yes, every year","Yes, every month","Never","No. It is required once in a lifetime for those who are able to do it"],
    explanation: "No. Hajj is required once in a lifetime for those who are able to do it.",
    ref: "Coran 3:97 ; Sahih Muslim 1337"
  }
},
{
  // ENF-077
  id: "petits_077",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les piliers et Ramadan",
    question: "À quoi sert la zakat ?",
    options: ["À donner une part obligatoire de certains biens aux catégories de personnes qui y ont droit","Une fête en famille","Un jeûne d'un jour","Une visite à la mosquée"],
    explanation: "La zakat est une part obligatoire de certains biens, donnée à ceux qui y ont droit.",
    ref: "Coran 9:60 ; Sahih al-Bukhari 1395"
  },
  ar: {
    category: "أَرْكَانُ الْإِسْلَامِ وَرَمَضَانُ",
    question: "مَا فَائِدَةُ الزَّكَاةِ؟",
    options: ["إِخْرَاجُ جُزْءٍ وَاجِبٍ مِنْ بَعْضِ الْأَمْوَالِ لِمُسْتَحِقِّيهِ","الِاحْتِفَالُ بِالْعِيدِ","صِيَامُ يَوْمٍ وَاحِدٍ","زِيَارَةُ الْمَسْجِدِ"],
    explanation: "الزَّكَاةُ جُزْءٌ وَاجِبٌ مِنْ بَعْضِ الْأَمْوَالِ يُعْطَى لِمُسْتَحِقِّيهِ.",
    ref: "Coran 9:60 ; Sahih al-Bukhari 1395"
  },
  en: {
    category: "The pillars and Ramadan",
    question: "What is zakat for?",
    options: ["Giving a required part of certain possessions to those entitled to it","Celebrating a festival","Fasting one day","Visiting the mosque"],
    explanation: "Zakat is a required part of certain possessions, given to those who are entitled to it.",
    ref: "Coran 9:60 ; Sahih al-Bukhari 1395"
  }
},
{
  // ENF-078
  id: "petits_078",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que dit-on avant de manger ?",
    options: ["Alhamdulillah","Bismillah","Astaghfirullah","Subhanallah"],
    explanation: "On dit « Bismillah » (au nom d'Allah) avant de manger, et on remercie Allah après.",
    ref: "Sunan Abi Dawud 3767 ; Jami' at-Tirmidhi 1858"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَقُولُ قَبْلَ أَنْ نَأْكُلَ؟",
    options: ["الْحَمْدُ لِلَّهِ","بِسْمِ اللَّهِ","أَسْتَغْفِرُ اللَّهَ","سُبْحَانَ اللَّهِ"],
    explanation: "نَقُولُ « بِسْمِ اللَّهِ » قَبْلَ الطَّعَامِ، وَنَحْمَدُ اللَّهَ بَعْدَهُ.",
    ref: "Sunan Abi Dawud 3767 ; Jami' at-Tirmidhi 1858"
  },
  en: {
    category: "Supplications and good manners",
    question: "What do we say before eating?",
    options: ["Alhamdulillah","Bismillah","Astaghfirullah","Subhanallah"],
    explanation: "We say « Bismillah » (in the name of Allah) before eating, and we praise Allah after eating.",
    ref: "Sunan Abi Dawud 3767 ; Jami' at-Tirmidhi 1858"
  }
},
{
  // ENF-079
  id: "petits_079",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que dit-on après avoir mangé ?",
    options: ["Bismillah","Astaghfirullah","Al-hamdu lillah","Allahu akbar"],
    explanation: "On dit « Al-hamdu lillah » (louange à Allah) après avoir mangé, pour remercier Allah.",
    ref: "Sahih Muslim 2734"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَقُولُ بَعْدَ أَنْ نَأْكُلَ؟",
    options: ["بِسْمِ اللَّهِ","أَسْتَغْفِرُ اللَّهَ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ"],
    explanation: "نَحْمَدُ اللَّهَ بَعْدَ الطَّعَامِ عَلَى نِعْمَتِهِ.",
    ref: "Sahih Muslim 2734"
  },
  en: {
    category: "Supplications and good manners",
    question: "What do we say after eating?",
    options: ["Bismillah","Astaghfirullah","Alhamdulillah","Allahu akbar"],
    explanation: "We say « Alhamdulillah » (praise be to Allah) after eating, thanking Allah for His blessing.",
    ref: "Sahih Muslim 2734"
  }
},
{
  // ENF-080
  id: "petits_080",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Avec quelle main le musulman mange-t-il selon la Sunna ?",
    options: ["La main gauche","Avec les pieds","On ne sait pas","La main droite"],
    explanation: "Selon la Sunna, on mange avec la main droite.",
    ref: "Sahih Muslim 2020"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "بِأَيِّ يَدٍ يَأْكُلُ الْمُسْلِمُ حَسَبَ السُّنَّةِ؟",
    options: ["بِالْيَدِ الْيُسْرَى","بِالْقَدَمِ","لَا فَرْقَ","بِالْيَدِ الْيُمْنَى"],
    explanation: "السُّنَّةُ أَنْ يَأْكُلَ الْمُسْلِمُ بِيَدِهِ الْيُمْنَى.",
    ref: "Sahih Muslim 2020"
  },
  en: {
    category: "Supplications and good manners",
    question: "Which hand does a Muslim eat with, according to the Sunnah?",
    options: ["The left hand","With the feet","It does not matter","The right hand"],
    explanation: "According to the Sunnah, a Muslim eats with the right hand.",
    ref: "Sahih Muslim 2020"
  }
},
{
  // ENF-081
  id: "petits_081",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que dit-on lorsqu'on éternue ?",
    options: ["Al-hamdu lillah","Bismillah","Astaghfirullah","Subhanallah"],
    explanation: "Quand on éternue, on dit « Al-hamdu lillah » ; celui qui l'entend répond « Yarhamuka Allah ». ",
    ref: "Sahih al-Bukhari 6224"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَقُولُ إِذَا عَطَسْنَا؟",
    options: ["الْحَمْدُ لِلَّهِ","بِسْمِ اللَّهِ","أَسْتَغْفِرُ اللَّهَ","سُبْحَانَ اللَّهِ"],
    explanation: "إِذَا عَطَسَ الْمُسْلِمُ قَالَ: الْحَمْدُ لِلَّهِ، وَيَرُدُّ مَنْ سَمِعَهُ: يَرْحَمُكَ اللَّهُ.",
    ref: "Sahih al-Bukhari 6224"
  },
  en: {
    category: "Supplications and good manners",
    question: "What do we say when we sneeze?",
    options: ["Alhamdulillah","Bismillah","Astaghfirullah","Subhanallah"],
    explanation: "When we sneeze we say « Alhamdulillah » (praise be to Allah), and the one who hears says « Yarhamuka Allah » (may Allah have mercy on you).",
    ref: "Sahih al-Bukhari 6224"
  }
},
{
  // ENF-082
  id: "petits_082",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que répond-on à un musulman qui dit « as-salamu alaykum » ?",
    options: ["Bonjour, comment ça va ?","Wa alaykum as-salam","Au revoir","Merci beaucoup"],
    explanation: "On répond « Wa alaykum as-salam » (et que la paix soit sur vous aussi).",
    ref: "Coran 4:86"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "بِمَاذَا نَرُدُّ عَلَى مَنْ يَقُولُ: السَّلَامُ عَلَيْكُمْ؟",
    options: ["مَعَ السَّلَامَةِ","وَعَلَيْكُمُ السَّلَامُ","صَبَاحُ الْخَيْرِ","شُكْرًا"],
    explanation: "نَرُدُّ السَّلَامَ بِأَحْسَنَ مِنْهُ أَوْ بِمِثْلِهِ: وَعَلَيْكُمُ السَّلَامُ.",
    ref: "Coran 4:86"
  },
  en: {
    category: "Supplications and good manners",
    question: "How do we reply to « As-salamu alaykum »?",
    options: ["Good morning","Wa alaykum as-salam","Goodbye","Thank you"],
    explanation: "We reply « Wa alaykum as-salam » (and upon you be peace).",
    ref: "Coran 4:86"
  }
},
{
  // ENF-083
  id: "petits_083",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Comment devons-nous traiter nos parents ?",
    options: ["En les ignorant","En leur parlant sans respect","Avec bonté, respect et douceur","En leur obéissant seulement quand on veut"],
    explanation: "Allah dit : « Sois bon envers tes deux parents. » (17:23) On les traite avec douceur et respect.",
    ref: "Coran 17:23-24 ; 31:14"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "كَيْفَ نُعَامِلُ وَالِدَيْنَا؟",
    options: ["بِتَجَاهُلِهِمَا","بِكَلَامٍ غَيْرِ مُحْتَرَمٍ","بِالْإِحْسَانِ وَالِاحْتِرَامِ وَاللُّطْفِ","بِالطَّاعَةِ حِينَ نُرِيدُ فَقَطْ"],
    explanation: "قَالَ تَعَالَى: ﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾، فَنُعَامِلُهُمَا بِاللُّطْفِ وَالِاحْتِرَامِ.",
    ref: "Coran 17:23-24 ; 31:14"
  },
  en: {
    category: "Supplications and good manners",
    question: "How should we treat our parents?",
    options: ["By ignoring them","By speaking to them disrespectfully","With kindness, respect and gentleness","By obeying them only when we want to"],
    explanation: "Allah says: « Be kind to your parents » (17:23). We treat them with kindness, respect and gentleness.",
    ref: "Coran 17:23-24 ; 31:14"
  }
},
{
  // ENF-084
  id: "petits_084",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que doit-on faire lorsqu'on promet quelque chose ?",
    options: ["L'oublier vite","Faire semblant de ne l'avoir jamais promis","La donner à quelqu'un d'autre","Tenir sa promesse"],
    explanation: "Tenir sa promesse fait partie du bon caractère demandé par l'islam.",
    ref: "Coran 17:34"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَفْعَلُ إِذَا وَعَدْنَا بِشَيْءٍ؟",
    options: ["نَنْسَاهُ بِسُرْعَةٍ","نُنْكِرُ أَنَّنَا وَعَدْنَا","نُعْطِيهِ لِغَيْرِنَا","نَفِي بِوَعْدِنَا"],
    explanation: "الْوَفَاءُ بِالْوَعْدِ مِنْ أَخْلَاقِ الْمُسْلِمِ.",
    ref: "Coran 17:34"
  },
  en: {
    category: "Supplications and good manners",
    question: "What should we do when we promise something?",
    options: ["Forget it quickly","Pretend we never promised","Give it to someone else","Keep our promise"],
    explanation: "Keeping our promises is part of good character in Islam.",
    ref: "Coran 17:34"
  }
},
{
  // ENF-085
  id: "petits_085",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Est-il permis de mentir pour tromper les autres ?",
    options: ["Non, le musulman doit dire la vérité","Oui, si c'est pour rire","Oui, si on a peur d'être grondé","Oui, si personne ne le voit"],
    explanation: "Le musulman doit toujours dire la vérité. Le mensonge est un signe d'hypocrisie.",
    ref: "Coran 9:119 ; Sahih al-Bukhari 6094"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "هَلْ يَجُوزُ أَنْ نَكْذِبَ لِنَخْدَعَ غَيْرَنَا؟",
    options: ["لَا، يَجِبُ أَنْ نَصْدُقَ","نَعَمْ، إِذَا كَانَ لِلْمَزْحِ","نَعَمْ، إِذَا خِفْنَا مِنَ الْعِقَابِ","نَعَمْ، إِذَا لَمْ يَرَنَا أَحَدٌ"],
    explanation: "الصِّدْقُ وَاجِبٌ عَلَى الْمُسْلِمِ، وَالْكَذِبُ مِنْ عَلَامَاتِ النِّفَاقِ.",
    ref: "Coran 9:119 ; Sahih al-Bukhari 6094"
  },
  en: {
    category: "Supplications and good manners",
    question: "Is it allowed to lie to trick others?",
    options: ["No, a Muslim must tell the truth","Yes, if it is a joke","Yes, if we are afraid of being scolded","Yes, if no one sees"],
    explanation: "No. A Muslim must always tell the truth. Lying is one of the signs of a hypocrite.",
    ref: "Coran 9:119 ; Sahih al-Bukhari 6094"
  }
},
{
  // ENF-086
  id: "petits_086",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que doit-on faire si l'on se met en colère ?",
    options: ["Crier et frapper","Se maîtriser et chercher refuge auprès d'Allah contre Satan","Partir en courant et ne pas revenir","Ne parler à personne"],
    explanation: "On se maîtrise et on demande refuge à Allah contre Satan.",
    ref: "Sahih al-Bukhari 6115 ; Sahih Muslim 2609"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَفْعَلُ إِذَا غَضِبْنَا؟",
    options: ["نَصْرُخُ وَنَضْرِبُ","نَكْظِمُ غَيْظَنَا وَنَسْتَعِيذُ بِاللَّهِ مِنَ الشَّيْطَانِ","نَهْرُبُ وَلَا نَعُودُ","لَا نُكَلِّمُ أَحَدًا أَبَدًا"],
    explanation: "إِذَا غَضِبْنَا نَسْكُتُ وَنَتَعَوَّذُ بِاللَّهِ مِنَ الشَّيْطَانِ، فَذَلِكَ يُهَدِّئُنَا.",
    ref: "Sahih al-Bukhari 6115 ; Sahih Muslim 2609"
  },
  en: {
    category: "Supplications and good manners",
    question: "What should we do when we get angry?",
    options: ["Shout and hit","Control ourselves and seek refuge in Allah from Satan","Run away and never come back","Never talk to anyone"],
    explanation: "When we are angry, we control ourselves and seek refuge in Allah from Satan.",
    ref: "Sahih al-Bukhari 6115 ; Sahih Muslim 2609"
  }
},
{
  // ENF-087
  id: "petits_087",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Comment doit-on traiter les plus petits et les personnes âgées ?",
    options: ["Les ignorer","Se moquer d'eux","Avec miséricorde et respect","Les éviter"],
    explanation: "Le Prophète ﷺ a dit : « Celui qui n'est pas miséricordieux envers nos petits et ne respecte pas nos anciens n'est pas des nôtres. »",
    ref: "Jami' at-Tirmidhi 1919"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "كَيْفَ نُعَامِلُ الصِّغَارَ وَكِبَارَ السِّنِّ؟",
    options: ["بِتَجَاهُلِهِمْ","بِالسُّخْرِيَةِ مِنْهُمْ","بِالرَّحْمَةِ وَالِاحْتِرَامِ","بِالْقَسْوَةِ"],
    explanation: "قَالَ النَّبِيُّ ﷺ: « لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا، وَيُوَقِّرْ كَبِيرَنَا ».",
    ref: "Jami' at-Tirmidhi 1919"
  },
  en: {
    category: "Supplications and good manners",
    question: "How should we treat the young and the elderly?",
    options: ["By ignoring them","By making fun of them","With mercy and respect","With harshness"],
    explanation: "The Prophet ﷺ said: « He is not one of us who does not show mercy to our young or respect to our elders ».",
    ref: "Jami' at-Tirmidhi 1919"
  }
},
{
  // ENF-088
  id: "petits_088",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Est-il bien de se moquer d'un autre enfant ?",
    options: ["C'est très drôle, c'est permis","C'est permis si l'autre rit aussi","C'est permis si on n'aime pas la personne","Non. Allah interdit de se moquer des autres"],
    explanation: "Allah dit : « Qu'un peuple ne se moque pas d'un autre peuple. » (49:11)",
    ref: "Coran 49:11"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "هَلْ يَجُوزُ أَنْ نَسْخَرَ مِنْ طِفْلٍ آخَرَ؟",
    options: ["نَعَمْ، إِذَا كَانَ مُضْحِكًا","نَعَمْ، إِذَا ضَحِكَ هُوَ أَيْضًا","نَعَمْ، إِذَا لَمْ يَسْمَعْ","لَا، نَهَانَا اللَّهُ عَنِ السُّخْرِيَةِ مِنَ الْآخَرِينَ"],
    explanation: "قَالَ تَعَالَى: ﴿لَا يَسْخَرْ قَوْمٌ مِنْ قَوْمٍ﴾ [الحجرات: ١١]، فَلَا نَسْخَرُ مِنْ أَحَدٍ.",
    ref: "Coran 49:11"
  },
  en: {
    category: "Supplications and good manners",
    question: "Is it good to make fun of another child?",
    options: ["Yes, if it is funny","Yes, if the other child laughs too","Yes, if no one hears","No. Allah forbids us to mock others"],
    explanation: "Allah says: « Let not a people ridicule another people » (49:11). So we do not mock anyone.",
    ref: "Coran 49:11"
  }
},
{
  // ENF-089
  id: "petits_089",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Les invocations et le bon comportement",
    question: "Que doit-on faire si l'on fait une mauvaise action ?",
    options: ["Se repentir, demander pardon à Allah et essayer de réparer son tort","Cacher sa faute pour toujours","Se moquer de celui qui a fauté","Attendre que tout le monde oublie"],
    explanation: "On se repent, on demande pardon à Allah et on essaie de réparer ce qu'on a abîmé.",
    ref: "Coran 3:135 ; 11:114"
  },
  ar: {
    category: "الدُّعَاءُ وَحُسْنُ الْخُلُقِ",
    question: "مَاذَا نَفْعَلُ إِذَا أَخْطَأْنَا؟",
    options: ["نَتُوبُ إِلَى اللَّهِ وَنَسْتَغْفِرُهُ وَنُصْلِحُ خَطَأَنَا","نُخْفِي خَطَأَنَا لِلْأَبَدِ","نَسْخَرُ مِمَّنْ أَخْطَأَ","نَنْتَظِرُ أَنْ يَنْسَى الْجَمِيعُ"],
    explanation: "نَتُوبُ إِلَى اللَّهِ وَنَسْتَغْفِرُهُ، وَنُصْلِحُ مَا أَفْسَدْنَاهُ، فَاللَّهُ يَغْفِرُ لِلتَّائِبِينَ.",
    ref: "Coran 3:135 ; 11:114"
  },
  en: {
    category: "Supplications and good manners",
    question: "What should we do if we do something wrong?",
    options: ["Repent, ask Allah for forgiveness and try to make amends","Hide it forever","Make fun of the one who did wrong","Wait until everyone forgets"],
    explanation: "We repent, ask Allah for forgiveness, and try to make right what we did wrong.",
    ref: "Coran 3:135 ; 11:114"
  }
},
{
  // ENF-090
  id: "petits_090",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La vie quotidienne",
    question: "Que signifie « halal » ?",
    options: ["Ce qui est interdit","Ce qu'Allah a rendu permis","Ce qui est dangereux","Ce qui est sucré"],
    explanation: "Le halal est ce qu'Allah a rendu permis pour nous.",
    ref: "Coran 2:168"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَا مَعْنَى «حَلَالٍ»؟",
    options: ["مَا حَرَّمَهُ اللَّهُ","مَا أَبَاحَهُ اللَّهُ","مَا هُوَ ضَارٌّ","مَا هُوَ حُلْوٌ"],
    explanation: "الْحَلَالُ هُوَ مَا أَبَاحَهُ اللَّهُ لَنَا.",
    ref: "Coran 2:168"
  },
  en: {
    category: "Daily life",
    question: "What does « halal » mean?",
    options: ["What Allah has forbidden","What Allah has made permitted","What is dangerous","What is sweet"],
    explanation: "Halal means what Allah has made permitted for us.",
    ref: "Coran 2:168"
  }
},
{
  // ENF-091
  id: "petits_091",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La vie quotidienne",
    question: "Que signifie « haram » ?",
    options: ["Ce qu'Allah a rendu permis","Ce qui est bon pour la santé","Ce qu'Allah a interdit","Ce qui est sucré"],
    explanation: "Le haram est ce qu'Allah a interdit pour nous.",
    ref: "Coran 16:116"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَا مَعْنَى «حَرَامٍ»؟",
    options: ["مَا أَبَاحَهُ اللَّهُ","مَا هُوَ مُفِيدٌ لِلصِّحَّةِ","مَا حَرَّمَهُ اللَّهُ","مَا هُوَ حُلْوٌ"],
    explanation: "الْحَرَامُ هُوَ مَا حَرَّمَهُ اللَّهُ عَلَيْنَا.",
    ref: "Coran 16:116"
  },
  en: {
    category: "Daily life",
    question: "What does « haram » mean?",
    options: ["What Allah has permitted","What is good for health","What Allah has forbidden","What is sweet"],
    explanation: "Haram means what Allah has forbidden for us.",
    ref: "Coran 16:116"
  }
},
{
  // ENF-092
  id: "petits_092",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La vie quotidienne",
    question: "Le musulman peut-il gaspiller la nourriture et l'eau ?",
    options: ["Oui, si on a beaucoup d'argent","Oui, si on n'a pas faim","Oui, si personne ne le voit","Non, il doit éviter le gaspillage"],
    explanation: "Allah dit : « Mangez et buvez, mais ne gaspillez pas. » (7:31)",
    ref: "Coran 7:31"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "هَلْ يَجُوزُ لِلْمُسْلِمِ أَنْ يُسْرِفَ فِي الطَّعَامِ وَالْمَاءِ؟",
    options: ["نَعَمْ، إِذَا كَانَ غَنِيًّا","نَعَمْ، إِذَا لَمْ يَشْعُرْ بِالْجُوعِ","نَعَمْ، إِذَا لَمْ يَرَهُ أَحَدٌ","لَا، عَلَيْهِ أَنْ يَتَجَنَّبَ الْإِسْرَافَ"],
    explanation: "قَالَ تَعَالَى: ﴿وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا﴾، فَلَا نُسْرِفُ فِي الطَّعَامِ وَالْمَاءِ.",
    ref: "Coran 7:31"
  },
  en: {
    category: "Daily life",
    question: "Can a Muslim waste food and water?",
    options: ["Yes, if he is rich","Yes, if he is not hungry","Yes, if no one sees","No, he must avoid waste"],
    explanation: "Allah says: « Eat and drink, but do not waste » (7:31). So we avoid wasting food and water.",
    ref: "Coran 7:31"
  }
},
{
  // ENF-093
  id: "petits_093",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "La vie quotidienne",
    question: "Que doit-on faire avant d'entrer chez quelqu'un ?",
    options: ["Demander la permission et saluer les habitants","Entrer sans frapper ni saluer","Crier son nom avant d'entrer","Entrer en courant"],
    explanation: "Allah dit : « N'entrez pas dans des maisons autres que les vôtres avant d'avoir demandé la permission et salué leurs habitants. » (24:27)",
    ref: "Coran 24:27"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَفْعَلُ قَبْلَ أَنْ نَدْخُلَ بَيْتَ أَحَدٍ؟",
    options: ["نَسْتَأْذِنُ وَنُسَلِّمُ عَلَى أَهْلِ الْبَيْتِ","نَدْخُلُ دُونَ أَنْ نَتَكَلَّمَ","نَصِيحُ بِاسْمِنَا بِصَوْتٍ عَالٍ","نَجْرِي إِلَى الدَّاخِلِ"],
    explanation: "قَالَ تَعَالَى: ﴿لَا تَدْخُلُوا بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّى تَسْتَأْنِسُوا وَتُسَلِّمُوا عَلَى أَهْلِهَا﴾.",
    ref: "Coran 24:27"
  },
  en: {
    category: "Daily life",
    question: "What should we do before entering someone's house?",
    options: ["Ask permission and greet the people inside","Enter without speaking","Shout our name loudly","Run inside"],
    explanation: "Allah says: « Do not enter houses other than your own until you ask permission and greet their people » (24:27).",
    ref: "Coran 24:27"
  }
},
{
  // ENF-094
  id: "petits_094",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "La vie quotidienne",
    question: "Comment doit-on parler aux autres ?",
    options: ["Avec des cris et des insultes","Avec de bonnes paroles et sans les blesser","Avec des mots qui blessent","En se moquant des autres"],
    explanation: "Allah dit : « Dites aux gens de belles paroles. » (2:83) On parle avec douceur et on ne blesse personne.",
    ref: "Coran 2:83 ; 17:53"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "كَيْفَ نَتَكَلَّمُ مَعَ النَّاسِ؟",
    options: ["بِالصُّرَاخِ وَالسَّبِّ","بِالْكَلَامِ الطَّيِّبِ الَّذِي لَا يَجْرَحُ","بِكَلِمَاتٍ تُؤْذِي الْآخَرِينَ","بِالسُّخْرِيَةِ مِنَ الْآخَرِينَ"],
    explanation: "قَالَ تَعَالَى: ﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾، فَنَتَكَلَّمُ بِالطَّيِّبِ وَلَا نُؤْذِي أَحَدًا.",
    ref: "Coran 2:83 ; 17:53"
  },
  en: {
    category: "Daily life",
    question: "How should we speak to others?",
    options: ["With shouting and insults","With good words that do not hurt them","With words that hurt others","By making fun of others"],
    explanation: "Allah says: « Speak good words to people » (2:83). So we speak kindly and do not hurt anyone.",
    ref: "Coran 2:83 ; 17:53"
  }
},
{
  // ENF-095
  id: "petits_095",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "La vie quotidienne",
    question: "Que fait-on lorsqu'on trouve un objet qui ne nous appartient pas ?",
    options: ["Le garder, c'est une chance","Le cacher pour le donner plus tard","On ne le garde pas pour soi : on cherche son propriétaire ou on le remet à un adulte responsable","Le donner à son ami"],
    explanation: "Il ne faut pas garder ce qui n'est pas à nous : on cherche son propriétaire ou on le confie à un adulte responsable.",
    ref: "Coran 4:58 ; principe de restitution des dépôts"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "مَاذَا نَفْعَلُ إِذَا وَجَدْنَا شَيْئًا لَيْسَ لَنَا؟",
    options: ["نَأْخُذُهُ لِأَنَّهُ وُجِدَ","نُخْفِيهِ عَنِ الْجَمِيعِ","لَا نَحْتَفِظُ بِهِ، بَلْ نَبْحَثُ عَنْ صَاحِبِهِ أَوْ نُسَلِّمُهُ لِلْكَبِيرِ الْمَسْؤُولِ","نَبِيعُهُ لِأَحَدٍ"],
    explanation: "لَا يَحِلُّ لَنَا أَنْ نَأْخُذَ مَا لَيْسَ لَنَا، فَنَبْحَثُ عَنْ صَاحِبِهِ أَوْ نُسَلِّمُهُ لِمَنْ يَتَوَلَّى أَمْرَهُ.",
    ref: "Coran 4:58 ; principe de restitution des dépôts"
  },
  en: {
    category: "Daily life",
    question: "What do we do when we find something that does not belong to us?",
    options: ["We keep it because we found it","We hide it from everyone","We do not keep it. We look for its owner or give it to a responsible adult","We sell it to someone"],
    explanation: "We do not keep what is not ours. We look for its owner or give it to a responsible adult.",
    ref: "Coran 4:58 ; principe de restitution des dépôts"
  }
},
{
  // ENF-096
  id: "petits_096",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "La vie quotidienne",
    question: "Pourquoi doit-on garder son corps et ses vêtements propres pour la prière ?",
    options: ["Parce que c'est joli","Pour faire plaisir à ses parents","Parce que les vêtements sales coûtent cher","Parce que la purification fait partie des conditions de la prière"],
    explanation: "La purification fait partie des conditions pour que la prière soit valable.",
    ref: "Coran 5:6 ; Sahih Muslim 223"
  },
  ar: {
    category: "الْحَيَاةُ الْيَوْمِيَّةُ",
    question: "لِمَاذَا نَحْرِصُ عَلَى نَظَافَةِ جِسْمِنَا وَثِيَابِنَا عِنْدَ الصَّلَاةِ؟",
    options: ["لِأَنَّهُ جَمِيلٌ فَقَطْ","لِيُعْجِبَ النَّاسَ","لِأَنَّ الثِّيَابَ غَالِيَةٌ","لِأَنَّ الطَّهَارَةَ شَرْطٌ مِنْ شُرُوطِ الصَّلَاةِ"],
    explanation: "الطَّهَارَةُ شَرْطٌ مِنْ شُرُوطِ صِحَّةِ الصَّلَاةِ، وَلِذَلِكَ نَحْرِصُ عَلَيْهَا.",
    ref: "Coran 5:6 ; Sahih Muslim 223"
  },
  en: {
    category: "Daily life",
    question: "Why must we keep our body and clothes clean for prayer?",
    options: ["Because it looks nice","To please other people","Because clean clothes are expensive","Because purity is one of the conditions of prayer"],
    explanation: "Purity is one of the conditions for a valid prayer, so we take care of it.",
    ref: "Coran 5:6 ; Sahih Muslim 223"
  }
},
{
  // ENF-097
  id: "petits_097",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Prophète ﷺ et ses compagnons",
    question: "Quel est le nom du père du Prophète Muhammad ﷺ ?",
    options: ["'Abdullah ibn 'Abd al-Muttalib","Abu Talib","Hamza","Abu Bakr"],
    explanation: "Le père du Prophète ﷺ était 'Abdullah ibn 'Abd al-Muttalib.",
    ref: "Sira : biographie prophétique classique"
  },
  ar: {
    category: "النَّبِيُّ ﷺ وَأَصْحَابُهُ",
    question: "مَا اسْمُ وَالِدِ النَّبِيِّ ﷺ؟",
    options: ["عَبْدُ اللَّهِ بْنُ عَبْدِ الْمُطَّلِبِ","أَبُو طَالِبٍ","حَمْزَةُ","أَبُو بَكْرٍ"],
    explanation: "وَالِدُ النَّبِيِّ ﷺ هُوَ عَبْدُ اللَّهِ بْنُ عَبْدِ الْمُطَّلِبِ.",
    ref: "Sira : biographie prophétique classique"
  },
  en: {
    category: "The Prophet ﷺ and his companions",
    question: "What is the name of the father of the Prophet ﷺ?",
    options: ["'Abdullah ibn 'Abd al-Muttalib","Abu Talib","Hamza","Abu Bakr"],
    explanation: "The father of the Prophet ﷺ was 'Abdullah ibn 'Abd al-Muttalib.",
    ref: "Sira : biographie prophétique classique"
  }
},
{
  // ENF-098
  id: "petits_098",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Prophète ﷺ et ses compagnons",
    question: "Quel est le nom de la mère du Prophète Muhammad ﷺ ?",
    options: ["Khadija","Amina bint Wahb","Aïcha","Fatima"],
    explanation: "La mère du Prophète ﷺ était Amina bint Wahb.",
    ref: "Sira : biographie prophétique classique"
  },
  ar: {
    category: "النَّبِيُّ ﷺ وَأَصْحَابُهُ",
    question: "مَا اسْمُ وَالِدَةِ النَّبِيِّ ﷺ؟",
    options: ["خَدِيجَةُ","آمِنَةُ بِنْتُ وَهْبٍ","عَائِشَةُ","فَاطِمَةُ"],
    explanation: "وَالِدَةُ النَّبِيِّ ﷺ هِيَ آمِنَةُ بِنْتُ وَهْبٍ.",
    ref: "Sira : biographie prophétique classique"
  },
  en: {
    category: "The Prophet ﷺ and his companions",
    question: "What is the name of the mother of the Prophet ﷺ?",
    options: ["Khadija","Amina bint Wahb","Aisha","Fatima"],
    explanation: "The mother of the Prophet ﷺ was Amina bint Wahb.",
    ref: "Sira : biographie prophétique classique"
  }
},
{
  // ENF-099
  id: "petits_099",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Le Prophète ﷺ et ses compagnons",
    question: "Quel compagnon était le premier calife après le décès du Prophète ﷺ ?",
    options: ["Omar ibn al-Khattab","Ali ibn Abi Talib","Abu Bakr as-Siddiq","Hamza"],
    explanation: "Abu Bakr as-Siddiq fut le premier calife après la mort du Prophète ﷺ.",
    ref: "Sira / histoire des califes bien guidés"
  },
  ar: {
    category: "النَّبِيُّ ﷺ وَأَصْحَابُهُ",
    question: "مَنْ أَوَّلُ الْخُلَفَاءِ بَعْدَ وَفَاةِ النَّبِيِّ ﷺ؟",
    options: ["عُمَرُ بْنُ الْخَطَّابِ","عَلِيُّ بْنُ أَبِي طَالِبٍ","أَبُو بَكْرٍ الصِّدِّيقُ","حَمْزَةُ"],
    explanation: "أَبُو بَكْرٍ الصِّدِّيقُ هُوَ أَوَّلُ خَلِيفَةٍ بَعْدَ وَفَاةِ النَّبِيِّ ﷺ.",
    ref: "Sira / histoire des califes bien guidés"
  },
  en: {
    category: "The Prophet ﷺ and his companions",
    question: "Which companion was the first caliph after the death of the Prophet ﷺ?",
    options: ["Umar ibn al-Khattab","Ali ibn Abi Talib","Abu Bakr as-Siddiq","Hamza"],
    explanation: "Abu Bakr as-Siddiq was the first caliph after the death of the Prophet ﷺ.",
    ref: "Sira / histoire des califes bien guidés"
  }
},
{
  // ENF-100
  id: "petits_100",
  difficulty: "petits",
  correctIndex: 3,
  fr: {
    category: "Le Prophète ﷺ et ses compagnons",
    question: "Quel compagnon était connu pour appeler à la prière ?",
    options: ["Salman al-Farisi","Khalid ibn al-Walid","Mus'ab ibn 'Umayr","Bilal ibn Rabah"],
    explanation: "Bilal ibn Rabah était le muezzin du Prophète ﷺ.",
    ref: "Sira et récits authentiques de l'adhan"
  },
  ar: {
    category: "النَّبِيُّ ﷺ وَأَصْحَابُهُ",
    question: "مَنِ الصَّحَابِيُّ الَّذِي اشْتُهِرَ بِالْأَذَانِ؟",
    options: ["سَلْمَانُ الْفَارِسِيُّ","خَالِدُ بْنُ الْوَلِيدِ","مُصْعَبُ بْنُ عُمَيْرٍ","بِلَالُ بْنُ رَبَاحٍ"],
    explanation: "بِلَالُ بْنُ رَبَاحٍ رَضِيَ اللَّهُ عَنْهُ كَانَ مُؤَذِّنَ النَّبِيِّ ﷺ.",
    ref: "Sira et récits authentiques de l'adhan"
  },
  en: {
    category: "The Prophet ﷺ and his companions",
    question: "Which companion was known for calling the adhan?",
    options: ["Salman al-Farisi","Khalid ibn al-Walid","Mus'ab ibn 'Umayr","Bilal ibn Rabah"],
    explanation: "Bilal ibn Rabah was the muezzin of the Prophet ﷺ.",
    ref: "Sira et récits authentiques de l'adhan"
  }
},
{
  // ENF-101
  id: "petits_101",
  difficulty: "petits",
  correctIndex: 0,
  fr: {
    category: "Le Prophète ﷺ et ses compagnons",
    question: "Comment appelle-t-on les musulmans qui ont rencontré le Prophète ﷺ en croyant en lui ?",
    options: ["Les compagnons (Sahaba)","Les anges","Les prophètes","Les rois du passé"],
    explanation: "On les appelle les compagnons du Prophète (Sahaba). Ils l'ont rencontré en croyant en lui.",
    ref: "Définition classique du Sahabi"
  },
  ar: {
    category: "النَّبِيُّ ﷺ وَأَصْحَابُهُ",
    question: "مَا اسْمُ الْمُسْلِمِينَ الَّذِينَ لَقُوا النَّبِيَّ ﷺ وَآمَنُوا بِهِ؟",
    options: ["الصَّحَابَةُ","الْمَلَائِكَةُ","الْأَنْبِيَاءُ","مُلُوكُ الزَّمَنِ الْقَدِيمِ"],
    explanation: "الصَّحَابَةُ هُمُ الْمُسْلِمُونَ الَّذِينَ لَقُوا النَّبِيَّ ﷺ مُؤْمِنِينَ بِهِ وَمَاتُوا عَلَى الْإِسْلَامِ.",
    ref: "Définition classique du Sahabi"
  },
  en: {
    category: "The Prophet ﷺ and his companions",
    question: "What are the Muslims called who met the Prophet ﷺ and believed in him?",
    options: ["The Sahaba (companions)","The angels","The prophets","Kings of the past"],
    explanation: "They are called the Sahaba (companions of the Prophet ﷺ). They met him and believed in him.",
    ref: "Définition classique du Sahabi"
  }
},
{
  // ENF-102
  id: "petits_102",
  difficulty: "petits",
  correctIndex: 1,
  fr: {
    category: "Le Jour dernier",
    question: "Que se passera-t-il après la mort, selon la foi musulmane ?",
    options: ["Rien du tout, tout s'arrête","Les humains seront ressuscités et rendront compte de leurs actes devant Allah","On revient sur terre pour toujours","On dort sans jamais rendre de comptes"],
    explanation: "Après la mort, les humains seront ressuscités le Jour dernier et devront rendre compte de leurs actes.",
    ref: "Coran 23:15-16 ; 99:6-8"
  },
  ar: {
    category: "الْيَوْمُ الْآخِرُ",
    question: "مَاذَا يَحْدُثُ بَعْدَ الْمَوْتِ فِي الْعَقِيدَةِ الْإِسْلَامِيَّةِ؟",
    options: ["لَا شَيْءَ، كُلُّ شَيْءٍ يَنْتَهِي","يُبْعَثُ النَّاسُ وَيُحَاسَبُونَ عَلَى أَعْمَالِهِمْ أَمَامَ اللَّهِ","يَعُودُ الْإِنْسَانُ إِلَى الدُّنْيَا لِلْأَبَدِ","يَنَامُ الْإِنْسَانُ دُونَ حِسَابٍ"],
    explanation: "بَعْدَ الْمَوْتِ يُبْعَثُ النَّاسُ يَوْمَ الْقِيَامَةِ، فَيُحَاسَبُونَ عَلَى أَعْمَالِهِمْ أَمَامَ اللَّهِ.",
    ref: "Coran 23:15-16 ; 99:6-8"
  },
  en: {
    category: "The Last Day",
    question: "What happens after death, according to the Muslim faith?",
    options: ["Nothing at all, everything ends","People will be resurrected and account for their deeds before Allah","People return to this life forever","People sleep without any account"],
    explanation: "After death, people will be resurrected on the Day of Resurrection and will account for their deeds before Allah.",
    ref: "Coran 23:15-16 ; 99:6-8"
  }
},
{
  // ENF-103
  id: "petits_103",
  difficulty: "petits",
  correctIndex: 2,
  fr: {
    category: "Le Jour dernier",
    question: "Quelles sont les deux demeures finales mentionnées dans le Coran pour les gens ?",
    options: ["La mer et la montagne","La terre et le ciel seulement","Le Paradis et l'Enfer","La maison et l'école"],
    explanation: "Le Paradis est la demeure des croyants, et l'Enfer la demeure de ceux qui rejettent la foi.",
    ref: "Coran 3:133 ; 3:131"
  },
  ar: {
    category: "الْيَوْمُ الْآخِرُ",
    question: "مَا الدَّارَانِ الْأَبَدِيَّتَانِ اللَّتَانِ ذَكَرَهُمَا الْقُرْآنُ لِلنَّاسِ؟",
    options: ["الْبَحْرُ وَالْجَبَلُ","الْأَرْضُ وَالسَّمَاءُ فَقَطْ","الْجَنَّةُ وَالنَّارُ","الْبَيْتُ وَالْمَدْرَسَةُ"],
    explanation: "الْجَنَّةُ دَارُ النَّعِيمِ لِأَهْلِ الْإِيمَانِ، وَالنَّارُ دَارُ الْعَذَابِ لِمَنْ كَفَرَ.",
    ref: "Coran 3:133 ; 3:131"
  },
  en: {
    category: "The Last Day",
    question: "What are the two final abodes mentioned in the Quran for people?",
    options: ["The sea and the mountain","Only earth and sky","Paradise and Hell","The house and the school"],
    explanation: "Paradise is the abode of blessings for believers, and Hell is the abode of punishment for those who reject faith.",
    ref: "Coran 3:133 ; 3:131"
  }
}
];
