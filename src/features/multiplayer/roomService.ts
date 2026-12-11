// Quiz multijoueur : accès Firebase (connexion anonyme + Firestore en temps réel).
// Modèle « le créateur arbitre » : il corrige chaque question et publie les points. Les autres joueurs écrivent
// seulement leur propre réponse. Les règles de sécurité (firestore.rules) empêchent de toucher au score des autres.
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { RoomLevel } from './constants';
import { connectAuthEmulator, getAuth, signInAnonymously, type User } from 'firebase/auth';
import { app, db } from '../../firebase';
import {
  MAX_PLAYERS,
  QUESTION_SECONDS,
  ROOM_CODE_ALPHABET,
  ROOM_CODE_LENGTH,
  ROOM_CODE_PATTERN,
  ROOM_TTL_HOURS,
} from './constants';
import { QUESTION_BY_ID, computeGain } from './questions';
import { AnswerDoc, MpError, PlayerDoc, RoomDoc } from './types';

const USE_EMULATOR = import.meta.env.VITE_FIREBASE_EMULATOR === '1';

// --- Connexion anonyme -------------------------------------------------------------------------

let userPromise: Promise<User> | null = null;

/** Connecte le joueur de façon anonyme (aucun compte, aucune adresse e-mail). */
export function ensureUser(): Promise<User> {
  if (!userPromise) {
    const auth = getAuth(app);
    if (USE_EMULATOR) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    userPromise = auth
      .authStateReady()
      .then(async () => auth.currentUser ?? (await signInAnonymously(auth)).user)
      .catch((e) => {
        userPromise = null;
        throw new MpError('auth', String(e?.code ?? e));
      });
  }
  return userPromise;
}

// --- Références --------------------------------------------------------------------------------

const roomRef = (code: string) => doc(db, 'rooms', code);
const playersCol = (code: string) => collection(db, 'rooms', code, 'players');
const playerRef = (code: string, uid: string) => doc(db, 'rooms', code, 'players', uid);
const answersCol = (code: string) => collection(db, 'rooms', code, 'answers');
const answerRef = (code: string, id: string) => doc(db, 'rooms', code, 'answers', id);

const expireAt = () => Timestamp.fromMillis(Date.now() + ROOM_TTL_HOURS * 3600 * 1000);

export function normalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, ROOM_CODE_LENGTH);
}

export function sanitizePseudo(raw: string, max: number): string {
  return raw.replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function randomCode(): string {
  const bytes = new Uint8Array(ROOM_CODE_LENGTH);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => ROOM_CODE_ALPHABET[b % ROOM_CODE_ALPHABET.length]).join('');
}

// --- Salle : créer, rejoindre, quitter ---------------------------------------------------------

export async function createRoom(pseudo: string, avatar: string): Promise<string> {
  const user = await ensureUser();
  for (let attempt = 0; attempt < 6; attempt++) {
    const code = randomCode();
    try {
      await setDoc(roomRef(code), {
        hostUid: user.uid,
        status: 'lobby',
        questionIds: [],
        qIndex: 0,
        qStartedAt: null,
        qSeconds: QUESTION_SECONDS,
        untimed: false,
        level: 'mixte',
        playerCount: 1,
        maxPlayers: MAX_PLAYERS,
        round: 0,
        reveal: null,
        createdAt: serverTimestamp(),
        expireAt: expireAt(),
      });
    } catch (e: any) {
      // Code déjà pris : les règles refusent d'écraser une salle existante, on retente avec un autre code.
      if (e?.code === 'permission-denied' && attempt < 5) continue;
      throw new MpError('network', String(e?.code ?? e));
    }
    await setDoc(playerRef(code, user.uid), {
      pseudo,
      avatar,
      score: 0,
      totalMs: 0,
      ready: true,
      joinedAt: serverTimestamp(),
      lastSeen: serverTimestamp(),
      expireAt: expireAt(),
    });
    return code;
  }
  throw new MpError('network');
}

export async function joinRoom(rawCode: string, pseudo: string, avatar: string): Promise<string> {
  const code = normalizeCode(rawCode);
  if (!ROOM_CODE_PATTERN.test(code)) throw new MpError('invalid-code');
  const user = await ensureUser();
  const rRef = roomRef(code);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(rRef);
      if (!snap.exists()) throw new MpError('not-found');
      const room = snap.data() as RoomDoc;
      const pRef = playerRef(code, user.uid);
      const mine = await tx.get(pRef);
      if (mine.exists()) {
        // Retour dans une salle déjà rejointe (page rechargée, appli rouverte).
        tx.update(pRef, { lastSeen: serverTimestamp() });
        return;
      }
      if (room.status !== 'lobby') throw new MpError('started');
      if (room.playerCount >= room.maxPlayers) throw new MpError('full');
      tx.set(pRef, {
        pseudo,
        avatar,
        score: 0,
        totalMs: 0,
        ready: false,
        joinedAt: serverTimestamp(),
        lastSeen: serverTimestamp(),
        expireAt: expireAt(),
      });
      tx.update(rRef, { playerCount: room.playerCount + 1 });
    });
  } catch (e) {
    if (e instanceof MpError) throw e;
    throw new MpError('network', String((e as { code?: string })?.code ?? e));
  }
  return code;
}

export async function leaveRoom(code: string, room: RoomDoc | null, players: PlayerDoc[], activeUids: string[]): Promise<void> {
  try {
    const user = await ensureUser();
    const others = players.filter((p) => p.uid !== user.uid);
    if (room && room.hostUid === user.uid) {
      // Le créateur part : il passe la main à un joueur encore connecté, ou ferme la salle s'il est seul.
      const next = others.find((p) => activeUids.includes(p.uid));
      if (next) await updateDoc(roomRef(code), { hostUid: next.uid });
      else {
        await deleteDoc(playerRef(code, user.uid));
        await deleteDoc(roomRef(code));
        return;
      }
    }
    await deleteDoc(playerRef(code, user.uid));
    if (room && room.status === 'lobby' && room.hostUid !== user.uid) {
      await updateDoc(roomRef(code), { playerCount: Math.max(0, room.playerCount - 1) }).catch(() => {});
    }
  } catch {
    // Quitter ne doit jamais bloquer : la salle sera de toute façon supprimée par la politique TTL.
  }
}

// --- Écoute en temps réel ----------------------------------------------------------------------

export function watchRoom(code: string, onRoom: (room: RoomDoc | null) => void, onError: (e: unknown) => void): () => void {
  return onSnapshot(
    roomRef(code),
    (snap) => onRoom(snap.exists() ? (snap.data({ serverTimestamps: 'estimate' }) as RoomDoc) : null),
    onError,
  );
}

export function watchPlayers(code: string, onPlayers: (players: PlayerDoc[]) => void, onError: (e: unknown) => void): () => void {
  return onSnapshot(
    playersCol(code),
    (snap) =>
      onPlayers(snap.docs.map((d) => ({ ...(d.data({ serverTimestamps: 'estimate' }) as Omit<PlayerDoc, 'uid'>), uid: d.id }))),
    onError,
  );
}

/** Écoute des réponses d'une question (réservé au créateur par les règles). */
export function watchAnswers(code: string, round: number, qIndex: number, onAnswers: (a: AnswerDoc[]) => void): () => void {
  return onSnapshot(
    query(answersCol(code), where('round', '==', round), where('qIndex', '==', qIndex)),
    (snap) => onAnswers(snap.docs.map((d) => d.data() as AnswerDoc)),
    () => {},
  );
}

// --- Présence et heure du serveur --------------------------------------------------------------

export async function heartbeat(code: string): Promise<void> {
  const user = await ensureUser();
  await updateDoc(playerRef(code, user.uid), { lastSeen: serverTimestamp() });
}

/**
 * Écart entre l'heure du serveur et celle du téléphone (en ms), pour afficher un compte à rebours juste.
 * Les points, eux, ne dépendent jamais de l'horloge du téléphone.
 */
export async function calibrateServerOffset(code: string): Promise<number> {
  const user = await ensureUser();
  const t0 = Date.now();
  await updateDoc(playerRef(code, user.uid), { lastSeen: serverTimestamp() });
  const snap = await getDocFromServer(playerRef(code, user.uid));
  const t1 = Date.now();
  const ts = snap.data()?.lastSeen as Timestamp | undefined;
  return ts ? ts.toMillis() - (t0 + t1) / 2 : 0;
}

/** Réglages choisis par l'hôte dans le salon : niveau et minuteur. Ne fonctionne que dans le salon (avant le départ). */
export async function setRoomSettings(code: string, level: RoomLevel, timer: { seconds: number; untimed: boolean }): Promise<void> {
  await updateDoc(roomRef(code), { level, qSeconds: timer.seconds, untimed: timer.untimed });
}

export async function setReady(code: string, ready: boolean): Promise<void> {
  const user = await ensureUser();
  await updateDoc(playerRef(code, user.uid), { ready });
}

// --- Déroulement de la partie ------------------------------------------------------------------

export async function startGame(code: string, questionIds: string[]): Promise<void> {
  const user = await ensureUser();
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(roomRef(code));
    const room = snap.data() as RoomDoc | undefined;
    if (!room || room.hostUid !== user.uid || room.status !== 'lobby') return;
    tx.update(roomRef(code), { status: 'question', questionIds, qIndex: 0, qStartedAt: serverTimestamp(), reveal: null });
  });
}

/** Envoie la réponse du joueur. Une réponse validée ne peut plus être modifiée (règles Firestore). */
export async function submitAnswer(code: string, round: number, qIndex: number, choice: number): Promise<boolean> {
  const user = await ensureUser();
  try {
    await setDoc(answerRef(code, `${round}_${qIndex}_${user.uid}`), {
      uid: user.uid,
      round,
      qIndex,
      choice,
      answeredAt: serverTimestamp(),
      expireAt: expireAt(),
    });
    return true;
  } catch {
    return false;
  }
}

/** Créateur : corrige la question en cours, ajoute les points et publie le résultat. Sans effet si déjà corrigée. */
export async function scoreQuestion(code: string, round: number, qIndex: number): Promise<void> {
  const [answersSnap, playersSnap] = await Promise.all([
    getDocs(query(answersCol(code), where('round', '==', round), where('qIndex', '==', qIndex))),
    getDocs(playersCol(code)),
  ]);
  const answers = new Map(answersSnap.docs.map((d) => [(d.data() as AnswerDoc).uid, d.data() as AnswerDoc]));
  const uids = playersSnap.docs.map((d) => d.id);
  await runTransaction(db, async (tx) => {
    const roomSnap = await tx.get(roomRef(code));
    const room = roomSnap.data() as RoomDoc | undefined;
    if (!room || room.status !== 'question' || room.qIndex !== qIndex || room.round !== round || !room.qStartedAt) return;
    const entry = QUESTION_BY_ID.get(room.questionIds[qIndex]);
    if (!entry) return;
    const startMs = room.qStartedAt.toMillis();
    const players = await Promise.all(uids.map((uid) => tx.get(playerRef(code, uid))));
    const gains: Record<string, number> = {};
    for (const snap of players) {
      if (!snap.exists()) continue;
      const p = snap.data() as PlayerDoc;
      const answer = answers.get(snap.id);
      const answeredMs = answer?.answeredAt ? answer.answeredAt.toMillis() : null;
      const elapsed = answeredMs === null ? room.qSeconds * 1000 : Math.max(0, answeredMs - startMs);
      const gain = answer ? computeGain(answer.choice === entry.correctIndex, elapsed, room.qSeconds, room.untimed === true) : 0;
      gains[snap.id] = gain;
      tx.update(snap.ref, { score: (p.score ?? 0) + gain, totalMs: (p.totalMs ?? 0) + Math.min(elapsed, room.qSeconds * 1000) });
    }
    tx.update(roomRef(code), { status: 'reveal', reveal: { qIndex, correctIndex: entry.correctIndex, gains } });
  });
}

/** Créateur : passe à la question suivante, ou termine la partie. */
export async function advanceQuestion(code: string, round: number, qIndex: number): Promise<void> {
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(roomRef(code));
    const room = snap.data() as RoomDoc | undefined;
    if (!room || room.status !== 'reveal' || room.qIndex !== qIndex || room.round !== round) return;
    const next = qIndex + 1;
    if (next >= room.questionIds.length) tx.update(roomRef(code), { status: 'finished' });
    else tx.update(roomRef(code), { status: 'question', qIndex: next, qStartedAt: serverTimestamp(), reveal: null });
  });
}

/** Créateur : revanche, mêmes joueurs, scores remis à zéro, nouvelles questions au lancement. */
export async function rematch(code: string, hostUid: string, round: number): Promise<void> {
  const playersSnap = await getDocs(playersCol(code));
  const batch = writeBatch(db);
  playersSnap.docs.forEach((d) => batch.update(d.ref, { score: 0, totalMs: 0, ready: d.id === hostUid }));
  batch.update(roomRef(code), {
    status: 'lobby',
    round: round + 1,
    questionIds: [],
    qIndex: 0,
    qStartedAt: null,
    reveal: null,
    expireAt: expireAt(),
  });
  await batch.commit();
}

/** Un joueur reprend la salle si le créateur ne donne plus signe de vie (les règles vérifient le délai). */
export async function claimHost(code: string): Promise<boolean> {
  try {
    const user = await ensureUser();
    await updateDoc(roomRef(code), { hostUid: user.uid });
    return true;
  } catch {
    return false;
  }
}

export async function roomExists(code: string): Promise<boolean> {
  try {
    return (await getDoc(roomRef(code))).exists();
  } catch {
    return false;
  }
}
