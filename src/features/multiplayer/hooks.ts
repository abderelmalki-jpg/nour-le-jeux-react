import { useEffect, useRef, useState } from 'react';
import { ANSWER_GRACE_MS, HEARTBEAT_MS, HOST_STALE_MS, REVEAL_SECONDS, STALE_MS } from './constants';
import {
  advanceQuestion,
  calibrateServerOffset,
  claimHost,
  ensureUser,
  heartbeat,
  scoreQuestion,
  watchAnswers,
  watchPlayers,
  watchRoom,
} from './roomService';
import type { PlayerDoc, RoomDoc } from './types';

/** Un joueur est « connecté » s'il a donné signe de vie récemment (présence mise à jour toutes les 10 s). */
export function isPlayerActive(p: PlayerDoc, nowServerMs: number): boolean {
  if (!p.lastSeen) return true;
  return nowServerMs - p.lastSeen.toMillis() < STALE_MS;
}

/** Classement : points, puis temps total de réponse (le plus court gagne), puis pseudo. */
export function rankPlayers(players: PlayerDoc[]): PlayerDoc[] {
  return [...players].sort((a, b) => b.score - a.score || a.totalMs - b.totalMs || a.pseudo.localeCompare(b.pseudo));
}

export function useNow(intervalMs = 250): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export interface RoomSession {
  uid: string | null;
  /** undefined : chargement, null : la salle n'existe pas (ou plus). */
  room: RoomDoc | null | undefined;
  players: PlayerDoc[];
  offsetMs: number;
  error: string | null;
}

/** Suit une salle en temps réel : salle, joueurs, présence et écart avec l'heure du serveur. */
export function useRoomSession(code: string): RoomSession {
  const [uid, setUid] = useState<string | null>(null);
  const [room, setRoom] = useState<RoomDoc | null | undefined>(undefined);
  const [players, setPlayers] = useState<PlayerDoc[]>([]);
  const [offsetMs, setOffsetMs] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    ensureUser()
      .then((u) => alive && setUid(u.uid))
      .catch(() => alive && setError('auth'));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!uid) return;
    const onError = () => setError('network');
    const stopRoom = watchRoom(code, setRoom, onError);
    const stopPlayers = watchPlayers(code, setPlayers, onError);
    return () => {
      stopRoom();
      stopPlayers();
    };
  }, [code, uid]);

  useEffect(() => {
    if (!uid) return;
    let alive = true;
    const calibrate = () =>
      calibrateServerOffset(code)
        .then((o) => alive && setOffsetMs(o))
        .catch(() => {});
    calibrate();
    const beat = window.setInterval(() => heartbeat(code).catch(() => {}), HEARTBEAT_MS);
    const recalibrate = window.setInterval(calibrate, 60_000);
    return () => {
      alive = false;
      window.clearInterval(beat);
      window.clearInterval(recalibrate);
    };
  }, [code, uid]);

  return { uid, room, players, offsetMs, error };
}

/** Secondes restantes pour répondre (fractionnaire), d'après l'heure du serveur. */
export function useCountdown(room: RoomDoc | null | undefined, offsetMs: number): number {
  const now = useNow(150);
  if (!room || room.status !== 'question' || !room.qStartedAt) return room?.qSeconds ?? 0;
  const elapsed = now + offsetMs - room.qStartedAt.toMillis();
  return Math.max(0, room.qSeconds - elapsed / 1000);
}

/**
 * Moteur de partie, côté créateur uniquement :
 * - corrige la question quand tout le monde a répondu, ou à la fin du temps ;
 * - passe à la question suivante après l'affichage du résultat.
 * Si le créateur disparaît, le premier joueur connecté (dans l'ordre des identifiants) reprend la salle.
 */
export function useGameEngine(code: string, session: RoomSession): void {
  const { uid, room, players, offsetMs } = session;
  const playersRef = useRef(players);
  const offsetRef = useRef(offsetMs);
  const roomRef = useRef(room);
  playersRef.current = players;
  offsetRef.current = offsetMs;
  roomRef.current = room;

  const isHost = !!uid && !!room && room.hostUid === uid;
  const status = room?.status;
  const round = room?.round ?? 0;
  const qIndex = room?.qIndex ?? 0;
  const startMs = room?.qStartedAt ? room.qStartedAt.toMillis() : null;
  const qSeconds = room?.qSeconds ?? 20;

  useEffect(() => {
    if (!isHost || status !== 'question' || startMs === null) return;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      scoreQuestion(code, round, qIndex).catch(() => {});
    };
    const deadline = startMs + qSeconds * 1000 + ANSWER_GRACE_MS - offsetRef.current;
    const timer = window.setTimeout(finish, Math.max(0, deadline - Date.now()));
    const stop = watchAnswers(code, round, qIndex, (answers) => {
      const answered = new Set(answers.map((a) => a.uid));
      const nowServer = Date.now() + offsetRef.current;
      const active = playersRef.current.filter((p) => isPlayerActive(p, nowServer));
      if (active.length > 0 && active.every((p) => answered.has(p.uid))) finish();
    });
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [isHost, code, status, round, qIndex, startMs, qSeconds]);

  useEffect(() => {
    if (!isHost || status !== 'reveal') return;
    const timer = window.setTimeout(() => advanceQuestion(code, round, qIndex).catch(() => {}), REVEAL_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [isHost, code, status, round, qIndex]);

  useEffect(() => {
    if (!uid || isHost || !room) return;
    const timer = window.setInterval(() => {
      const current = roomRef.current;
      if (!current) return;
      const nowServer = Date.now() + offsetRef.current;
      const list = playersRef.current;
      const host = list.find((p) => p.uid === current.hostUid);
      const hostGone = !host || (!!host.lastSeen && nowServer - host.lastSeen.toMillis() > HOST_STALE_MS + 3000);
      if (!hostGone) return;
      const candidates = list
        .filter((p) => p.uid !== current.hostUid && isPlayerActive(p, nowServer))
        .map((p) => p.uid)
        .sort();
      if (candidates[0] === uid) claimHost(code);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [uid, isHost, room?.hostUid, code]);
}
