// Messages affichés quand la jauge du Waswâs change (français, anglais, arabe).
// Les textes propres à une scène viennent des données du chapitre ; ceux-ci sont les messages de l'interface.

export type WaswasMessageKey =
  | 'questDone'
  | 'quizMistake'
  | 'quizRight'
  | 'realAction'
  | 'giveInDoubt'
  | 'goodChoice'
  | 'knowledgeChallenge'
  | 'defaultGain'
  | 'defaultLoss'
  | 'beatLoss'
  | 'beatGain';

const MESSAGES: Record<WaswasMessageKey, { fr: string; en: string; ar: string }> = {
  questDone: {
    fr: "Quête accomplie : L'Ombre recule",
    en: 'Quest completed: the Shadow recedes',
    ar: 'أُنجزت المهمة: الظل يتراجع',
  },
  quizMistake: {
    fr: 'Erreur au Quiz : Le Waswâs prend de la force !',
    en: 'Quiz mistake: the Waswas grows stronger!',
    ar: 'خطأ في المسابقة: الوسواس يزداد قوة!',
  },
  quizRight: {
    fr: 'Bonne réponse : Le Waswâs recule !',
    en: 'Right answer: the Waswas recedes!',
    ar: 'إجابة صحيحة: الوسواس يتراجع!',
  },
  realAction: {
    fr: "Action réelle accomplie : L'Ombre recule !",
    en: 'Real-life action done: the Shadow recedes!',
    ar: 'تم العمل في الواقع: الظل يتراجع!',
  },
  giveInDoubt: {
    fr: 'Céder au doute renforce le Waswâs (+15)',
    en: 'Giving in to doubt strengthens the Waswas (+15)',
    ar: 'الاستسلام للشك يقوّي الوسواس (+15)',
  },
  goodChoice: {
    fr: 'Bon choix : Le Waswâs recule !',
    en: 'Good choice: the Waswas recedes!',
    ar: 'اختيار موفق: الوسواس يتراجع!',
  },
  knowledgeChallenge: {
    fr: 'Défi de Savoir validé : Le Waswâs recule !',
    en: 'Knowledge challenge passed: the Waswas recedes!',
    ar: 'اجتزت تحدي المعرفة: الوسواس يتراجع!',
  },
  defaultGain: {
    fr: 'Le Waswâs gagne en emprise...',
    en: 'The Waswas gains ground...',
    ar: 'الوسواس يزداد سيطرة...',
  },
  defaultLoss: {
    fr: "L'Ombre se dissipe",
    en: 'The Shadow fades',
    ar: 'الظل يتلاشى',
  },
  beatLoss: {
    fr: "L'Ombre recule...",
    en: 'The Shadow recedes...',
    ar: 'الظل يتراجع...',
  },
  beatGain: {
    fr: "Le doute s'insinue...",
    en: 'Doubt creeps in...',
    ar: 'الشك يتسلل...',
  },
};

export function waswasMessage(language: string, key: WaswasMessageKey): string {
  const lang = language === 'ar' ? 'ar' : language === 'en' ? 'en' : 'fr';
  return MESSAGES[key][lang];
}
