// Quiz multijoueur de Nour : réglages du jeu (voir le cahier des charges « quiz familial »).

/** Codes de salle : sans 0/O ni 1/I pour éviter les confusions à l'oral. */
export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const ROOM_CODE_LENGTH = 5;
export const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{5}$/;

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 10;
export const QUESTIONS_PER_GAME = 10;
export const QUESTION_SECONDS = 20;

/** Niveau de la salle : « mixte » = toutes les questions ; sinon le niveau de la banque (facile, moyen, difficile). */
export const LEVEL_CHOICES = ['petits', 'facile', 'moyen', 'difficile', 'mixte'] as const;
export type RoomLevel = (typeof LEVEL_CHOICES)[number];

/** Minuteur de la salle : 20 s, 45 s, ou sans minuteur (pas de bonus de rapidité, on attend tout le monde). */
export const TIMER_CHOICES = [
  { id: '20', seconds: 20, untimed: false },
  { id: '45', seconds: 45, untimed: false },
  { id: 'none', seconds: 300, untimed: true },
] as const;
export type TimerChoiceId = (typeof TIMER_CHOICES)[number]['id'];
export const REVEAL_SECONDS = 6;
/** Marge accordée à une réponse qui arrive juste après la fin du temps (latence réseau). */
export const ANSWER_GRACE_MS = 1000;

export const POINTS_CORRECT = 100;
export const POINTS_SPEED_BONUS_MAX = 50;

export const PSEUDO_MAX_LENGTH = 16;

/** Présence : un joueur qui ne donne plus signe de vie depuis STALE_MS est considéré déconnecté. */
export const HEARTBEAT_MS = 10_000;
export const STALE_MS = 35_000;
/** Si le créateur disparaît ce temps-là, un autre joueur peut reprendre la salle. */
export const HOST_STALE_MS = 45_000;

/** Les salles et leurs données sont supprimées automatiquement (politique TTL sur `expireAt`). */
export const ROOM_TTL_HOURS = 6;

/** Avatars strictement inanimés (objets, symboles, végétaux) : aucun être vivant, aucun visage. */
export const AVATARS = ['🌙', '⭐', '🌴', '🕌', '📖', '🏺', '🌹', '🏮', '💠', '☪️'];

/**
 * Applications iOS / Android : pas de texte libre (public jeune, règles des stores sur les contenus d'utilisateurs).
 * Le joueur choisit son nom dans cette liste de prénoms ; le site web garde le pseudo libre.
 */
export const NATIVE_NAMES = [
  'Amine', 'Yassir', 'Salma', 'Ines', 'Idris', 'Maryam', 'Zayd', 'Hana',
  'Ilyas', 'Lina', 'Anas', 'Safiya', 'Ayoub', 'Nadia', 'Bilal', 'Aya',
];

export const STORAGE_KEYS = {
  avatar: 'nour_mp_avatar',
  session: 'nour_mp_session',
} as const;
