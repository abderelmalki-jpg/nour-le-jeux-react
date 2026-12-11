import type { Timestamp } from 'firebase/firestore';
import type { RoomLevel } from './constants';

export type RoomStatus = 'lobby' | 'question' | 'reveal' | 'finished';

/** Résultat d'une question, publié par le créateur une fois la question corrigée. */
export interface RevealInfo {
  qIndex: number;
  correctIndex: number;
  /** Points gagnés à cette question, par joueur. */
  gains: Record<string, number>;
}

/** rooms/{code} */
export interface RoomDoc {
  hostUid: string;
  status: RoomStatus;
  questionIds: string[];
  qIndex: number;
  qStartedAt: Timestamp | null;
  qSeconds: number;
  /** Sans minuteur : pas de bonus de rapidité. Absent pour les salles créées avant cette option. */
  untimed?: boolean;
  /** Niveau de la salle (absent = mixte). */
  level?: RoomLevel;
  playerCount: number;
  maxPlayers: number;
  /** Augmente à chaque revanche pour séparer les réponses d'une manche à l'autre. */
  round: number;
  reveal: RevealInfo | null;
  createdAt: Timestamp | null;
  expireAt: Timestamp;
}

/** rooms/{code}/players/{uid} */
export interface PlayerDoc {
  uid: string;
  pseudo: string;
  avatar: string;
  score: number;
  totalMs: number;
  ready: boolean;
  joinedAt: Timestamp | null;
  lastSeen: Timestamp | null;
  expireAt: Timestamp;
}

/** rooms/{code}/answers/{round}_{qIndex}_{uid} : une seule réponse par joueur et par question. */
export interface AnswerDoc {
  uid: string;
  round: number;
  qIndex: number;
  choice: number;
  answeredAt: Timestamp | null;
  expireAt: Timestamp;
}

export type MpErrorCode = 'not-found' | 'started' | 'full' | 'invalid-code' | 'network' | 'auth';

export class MpError extends Error {
  code: MpErrorCode;
  constructor(code: MpErrorCode, message?: string) {
    super(message ?? code);
    this.code = code;
  }
}
