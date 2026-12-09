import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Crown, LogOut, Play, RotateCcw, Share2, Trophy, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { isNativeApp } from '../../utils/platform';
import { loadSavedPseudo, savePseudo } from '../../utils/quizLeaderboard';
import { AVATARS, MIN_PLAYERS, NATIVE_NAMES, PSEUDO_MAX_LENGTH, QUESTIONS_PER_GAME, REVEAL_SECONDS, ROOM_CODE_LENGTH, STORAGE_KEYS } from './constants';
import { isPlayerActive, rankPlayers, useCountdown, useGameEngine, useNow, useRoomSession, type RoomSession } from './hooks';
import { recordMpGame } from '../../utils/gamification';
import { MP_TEXTS, type MpTexts } from './i18n';
import { QUESTION_BY_ID, pickQuestionIds, toQuizLang } from './questions';
import { createRoom, joinRoom, leaveRoom, normalizeCode, rematch, sanitizePseudo, setReady, startGame, submitAnswer } from './roomService';
import { MpError, PlayerDoc } from './types';

interface Props {
  onClose: () => void;
  /** Code reçu par lien d'invitation (?salle=ABCDE) : pré-rempli dans « Rejoindre ». */
  initialCode?: string;
}

const CARD = 'bg-[#fbf7ee] text-[#3a2312] border-[3px] border-[#3a2312] rounded-2xl shadow-[0_5px_0_#241407]';
const BTN_GOLD =
  'bg-gradient-to-b from-[#ffd978] to-[#e69a2c] border-[3px] border-[#4a2a0e] text-[#1c0e05] font-black rounded-xl shadow-[0_4px_0_#4a2a0e] active:translate-y-0.5 active:shadow-[0_2px_0_#4a2a0e] transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer';
const BTN_SAND =
  'bg-[#ebdfc8] border-[3px] border-[#3a2312] text-[#3a2312] font-bold rounded-xl shadow-[0_3px_0_#3a2312] active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-45';

function readSession(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session);
    return raw ? (JSON.parse(raw).code as string) : null;
  } catch {
    return null;
  }
}
function writeSession(code: string | null) {
  try {
    if (code) localStorage.setItem(STORAGE_KEYS.session, JSON.stringify({ code }));
    else localStorage.removeItem(STORAGE_KEYS.session);
  } catch {
    /* stockage indisponible : on ne reprend simplement pas la partie */
  }
}

function errorText(e: unknown, L: MpTexts): string {
  const code = e instanceof MpError ? e.code : 'network';
  switch (code) {
    case 'not-found':
      return L.errNotFound;
    case 'started':
      return L.errStarted;
    case 'full':
      return L.errFull;
    case 'invalid-code':
      return L.errInvalid;
    case 'auth':
      return L.errAuth;
    default:
      return L.errNetwork;
  }
}

export default function MultiplayerModal({ onClose, initialCode }: Props) {
  const { language, isRtl } = useLanguage();
  const lang = toQuizLang(language);
  const L = MP_TEXTS[lang];

  const [pseudo, setPseudo] = useState(() => {
    const saved = sanitizePseudo(loadSavedPseudo(), PSEUDO_MAX_LENGTH);
    // Applications : uniquement un prénom de la liste
    if (isNativeApp) return NATIVE_NAMES.includes(saved) ? saved : NATIVE_NAMES[0];
    return saved;
  });
  const [avatar, setAvatar] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.avatar) || AVATARS[0];
    } catch {
      return AVATARS[0];
    }
  });
  const [codeInput, setCodeInput] = useState(initialCode ? normalizeCode(initialCode) : '');
  const [roomCode, setRoomCode] = useState<string | null>(() => (initialCode ? null : readSession()));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const identity = (): { name: string; avatar: string } | null => {
    const name = sanitizePseudo(pseudo, PSEUDO_MAX_LENGTH);
    if (!name) {
      setError(L.errNeedName);
      return null;
    }
    savePseudo(name);
    try {
      localStorage.setItem(STORAGE_KEYS.avatar, avatar);
    } catch {
      /* ignoré */
    }
    return { name, avatar };
  };

  const enter = (code: string) => {
    writeSession(code);
    setRoomCode(code);
    setError('');
  };

  const handleCreate = async () => {
    const id = identity();
    if (!id) return;
    setBusy(true);
    setError('');
    try {
      enter(await createRoom(id.name, id.avatar));
    } catch (e) {
      setError(errorText(e, L));
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async () => {
    const id = identity();
    if (!id) return;
    setBusy(true);
    setError('');
    try {
      enter(await joinRoom(codeInput, id.name, id.avatar));
    } catch (e) {
      setError(errorText(e, L));
    } finally {
      setBusy(false);
    }
  };

  const leaveToHome = (message = '') => {
    writeSession(null);
    setRoomCode(null);
    setError(message);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[250] bg-[#1a0f07] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={L.title}
    >
      <div className="mx-auto w-full max-w-xl min-h-full px-3 py-3 sm:py-6 flex flex-col gap-3">
        {roomCode ? (
          <RoomScreen code={roomCode} L={L} lang={lang} onLeft={leaveToHome} />
        ) : (
          <>
            <Header title={L.title} onClose={onClose} />
            <div className={`${CARD} p-4 flex flex-col gap-4`}>
              <p className="text-sm font-semibold leading-snug">{L.subtitle}</p>

              {isNativeApp ? (
                <div className="flex flex-col gap-1.5" data-mp-name-list>
                  <span className="text-xs font-black uppercase tracking-wider text-[#8c5a2b]">{L.pickName}</span>
                  <div className="grid grid-cols-4 gap-2">
                    {NATIVE_NAMES.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPseudo(n)}
                        aria-pressed={pseudo === n}
                        dir="ltr"
                        className={`rounded-xl border-[3px] px-1 py-2 text-sm font-black cursor-pointer transition-all ${
                          pseudo === n ? 'border-[#d97c27] bg-[#ffe9b8] scale-105' : 'border-[#3a2312]/40 bg-white'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-[#8c5a2b]">{L.yourName}</span>
                  <input
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value.slice(0, PSEUDO_MAX_LENGTH))}
                    placeholder={L.namePlaceholder}
                    maxLength={PSEUDO_MAX_LENGTH}
                    className="w-full rounded-xl border-[3px] border-[#3a2312] bg-white px-3 py-2.5 text-base font-bold outline-none focus:border-[#d97c27]"
                  />
                </label>
              )}

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-[#8c5a2b]">{L.chooseAvatar}</span>
                <div className="grid grid-cols-5 gap-2">
                  {AVATARS.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAvatar(a)}
                      aria-pressed={avatar === a}
                      className={`aspect-square rounded-xl border-[3px] text-2xl flex items-center justify-center cursor-pointer transition-all ${
                        avatar === a ? 'border-[#d97c27] bg-[#ffe9b8] scale-105' : 'border-[#3a2312]/40 bg-white'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" onClick={handleCreate} disabled={busy} className={`${BTN_GOLD} py-3 text-base`}>
                {L.create}
              </button>

              <div className="flex items-center gap-3 text-xs font-bold text-[#8c5a2b]">
                <span className="h-px flex-1 bg-[#3a2312]/25" />
                {L.orJoin}
                <span className="h-px flex-1 bg-[#3a2312]/25" />
              </div>

              <div className="flex gap-2">
                <input
                  value={codeInput}
                  onChange={(e) => setCodeInput(normalizeCode(e.target.value))}
                  placeholder={L.codePlaceholder}
                  maxLength={ROOM_CODE_LENGTH}
                  inputMode="text"
                  autoCapitalize="characters"
                  autoComplete="off"
                  dir="ltr"
                  className="min-w-0 flex-1 rounded-xl border-[3px] border-[#3a2312] bg-white px-3 py-2.5 text-center text-xl font-black tracking-[0.35em] outline-none focus:border-[#d97c27]"
                />
                <button type="button" onClick={handleJoin} disabled={busy || codeInput.length < ROOM_CODE_LENGTH} className={`${BTN_SAND} px-5`}>
                  {L.join}
                </button>
              </div>

              {error && (
                <p role="alert" className="rounded-lg border-2 border-red-700/50 bg-red-50 px-3 py-2 text-sm font-bold text-red-800">
                  {error}
                </p>
              )}

              <p className="text-[11px] leading-snug text-[#6b4a2b]">{L.privacyNote}</p>
              {isNativeApp && <p className="text-[11px] font-bold leading-snug text-[#6b4a2b]">{L.parentNote}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Header({ title, onClose, closeLabel }: { title: string; onClose: () => void; closeLabel?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-1">
      <h2 className="font-cinzel text-xl sm:text-2xl font-black text-[#ffd978] drop-shadow">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel ?? 'Close'}
        className="rounded-xl border-[3px] border-[#d9ae5f] bg-[#2a190f] p-2 text-[#ffd978] cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------

interface RoomScreenProps {
  code: string;
  L: MpTexts;
  lang: 'fr' | 'en' | 'ar';
  onLeft: (message?: string) => void;
}

function RoomScreen({ code, L, lang, onLeft }: RoomScreenProps) {
  const session = useRoomSession(code);
  useGameEngine(code, session);
  const { uid, room, players, offsetMs, error } = session;
  const now = useNow(1000);

  const me = players.find((p) => p.uid === uid);
  const isHost = !!room && !!uid && room.hostUid === uid;

  // Compteur local de parties terminées (pour les succès « en famille »)
  const mpCountedRef = useRef<string | null>(null);
  useEffect(() => {
    if (room?.status === 'finished' && mpCountedRef.current !== code) {
      mpCountedRef.current = code;
      recordMpGame();
    }
  }, [room?.status, code]);

  // La salle a disparu, ou on n'en fait plus partie.
  const gone = room === null || (room && players.length > 0 && !!uid && !me);
  useEffect(() => {
    if (gone) onLeft(L.roomClosed);
  }, [gone]);

  const activeUids = players.filter((p) => isPlayerActive(p, now + offsetMs)).map((p) => p.uid);

  const leave = async () => {
    if (room && (room.status === 'question' || room.status === 'reveal') && !window.confirm(`${L.leave} ?`)) return;
    await leaveRoom(code, room ?? null, players, activeUids);
    onLeft();
  };

  if (error && !room) {
    return (
      <>
        <Header title={L.title} onClose={() => onLeft()} />
        <p className={`${CARD} p-4 font-bold`}>{error === 'auth' ? L.errAuth : L.errNetwork}</p>
      </>
    );
  }
  if (!room || !uid) {
    return (
      <>
        <Header title={L.title} onClose={() => onLeft()} />
        <p className={`${CARD} p-4 font-bold`}>{L.loading}</p>
      </>
    );
  }

  const title = room.status === 'lobby' ? L.lobby : room.status === 'finished' ? L.results : L.title;
  return (
    <div className="contents" data-mp-phase={room.status} data-mp-q={room.qIndex} data-mp-round={room.round} data-mp-host={isHost ? '1' : '0'}>
      <Header title={title} onClose={leave} closeLabel={L.leave} />
      {room.status === 'lobby' && <Lobby code={code} L={L} players={players} uid={uid} hostUid={room.hostUid} isHost={isHost} activeUids={activeUids} onLeave={leave} />}
      {(room.status === 'question' || room.status === 'reveal') && (
        <Game code={code} L={L} lang={lang} session={session} me={me} activeUids={activeUids} />
      )}
      {room.status === 'finished' && <Finished code={code} L={L} players={players} uid={uid} isHost={isHost} round={room.round} hostUid={room.hostUid} onLeave={leave} />}
    </div>
  );
}

const PlayerRow: React.FC<{ p: PlayerDoc; L: MpTexts; isMe: boolean; isHost: boolean; offline: boolean; extra?: React.ReactNode }> = ({ p, L, isMe, isHost, offline, extra }) => {
  return (
    <li className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2 ${isMe ? 'border-[#d97c27] bg-[#fff1cf]' : 'border-[#3a2312]/25 bg-white'} ${offline ? 'opacity-55' : ''}`}>
      <span className="text-2xl leading-none">{p.avatar}</span>
      <span className="min-w-0 flex-1 truncate font-bold">
        {p.pseudo}
        {isMe && <span className="ms-1 text-xs font-semibold text-[#8c5a2b]">({L.you})</span>}
      </span>
      {isHost && <Crown className="h-4 w-4 shrink-0 text-[#d97c27]" aria-label={L.host} />}
      {offline && <span className="text-[11px] font-bold text-red-700">{L.offline}</span>}
      {extra}
    </li>
  );
};

function Lobby({ code, L, players, uid, hostUid, isHost, activeUids, onLeave }: {
  code: string;
  L: MpTexts;
  players: PlayerDoc[];
  uid: string;
  hostUid: string;
  isHost: boolean;
  activeUids: string[];
  onLeave: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const me = players.find((p) => p.uid === uid);
  const others = players.filter((p) => p.uid !== hostUid);
  const allReady = others.every((p) => p.ready);
  const canStart = players.length >= MIN_PLAYERS && allReady;
  // Dans l'application, l'adresse locale n'est pas partageable : le lien ouvre la version web (ou on donne le code)
  const link = `${isNativeApp ? 'https://playnour.online' : window.location.origin}/play?salle=${code}`;

  const invite = async () => {
    const text = `${L.shareText} ${code}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'NOUR', text, url: link });
        return;
      }
    } catch {
      /* partage annulé : on copie le lien à la place */
    }
    try {
      await navigator.clipboard.writeText(`${text} : ${link}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  return (
    <>
      <div className={`${CARD} p-4 flex flex-col items-center gap-2`}>
        <span className="text-xs font-black uppercase tracking-wider text-[#8c5a2b]">{L.codeLabel}</span>
        <span dir="ltr" className="font-cinzel text-5xl font-black tracking-[0.3em] ps-[0.3em] text-[#3a2312]">
          {code}
        </span>
        <button type="button" onClick={invite} className={`${BTN_SAND} mt-1 flex items-center gap-2 px-4 py-2 text-sm`}>
          {copied ? <Check className="h-4 w-4" /> : navigator.share ? <Share2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? L.copied : L.invite}
        </button>
      </div>

      <div className={`${CARD} p-4 flex flex-col gap-3`}>
        <h3 className="text-sm font-black uppercase tracking-wider text-[#8c5a2b]">
          {L.players} ({players.length})
        </h3>
        <ul className="flex flex-col gap-2">
          {players.map((p) => (
            <PlayerRow
              key={p.uid}
              p={p}
              L={L}
              isMe={p.uid === uid}
              isHost={p.uid === hostUid}
              offline={!activeUids.includes(p.uid)}
              extra={
                p.uid !== hostUid ? (
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-black ${p.ready ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-200 text-zinc-600'}`}>
                    {p.ready ? L.ready : L.notReady}
                  </span>
                ) : null
              }
            />
          ))}
        </ul>

        {isHost ? (
          <>
            <button
              type="button"
              disabled={!canStart || busy}
              onClick={async () => {
                setBusy(true);
                soundManager.playSelect();
                try {
                  await startGame(code, pickQuestionIds(QUESTIONS_PER_GAME));
                } finally {
                  setBusy(false);
                }
              }}
              className={`${BTN_GOLD} flex items-center justify-center gap-2 py-3 text-base`}
            >
              <Play className="h-5 w-5" />
              {L.start}
            </button>
            {!canStart && (
              <p className="text-center text-xs font-semibold text-[#6b4a2b]">{players.length < MIN_PLAYERS ? L.needPlayers : L.waitReady}</p>
            )}
          </>
        ) : (
          <>
            <button type="button" onClick={() => setReady(code, !me?.ready)} className={`${me?.ready ? BTN_SAND : BTN_GOLD} py-3 text-base`}>
              {me?.ready ? L.cancelReady : L.imReady}
            </button>
            <p className="text-center text-xs font-semibold text-[#6b4a2b]">{L.waitHost}</p>
          </>
        )}
      </div>

      <button type="button" onClick={onLeave} className={`${BTN_SAND} flex items-center justify-center gap-2 py-2.5 text-sm`}>
        <LogOut className="h-4 w-4" />
        {L.leave}
      </button>
    </>
  );
}

function Game({ code, L, lang, session, me, activeUids }: {
  code: string;
  L: MpTexts;
  lang: 'fr' | 'en' | 'ar';
  session: RoomSession;
  me: PlayerDoc | undefined;
  activeUids: string[];
}) {
  const { room, players, uid, offsetMs } = session;
  const [picked, setPicked] = useState<{ key: string; choice: number } | null>(null);
  const remaining = useCountdown(room, offsetMs);
  const [revealAt, setRevealAt] = useState<number>(Date.now());
  const now = useNow(500);

  const key = room ? `${room.round}_${room.qIndex}` : '';
  const myChoice = picked && picked.key === key ? picked.choice : null;
  const status = room?.status;
  useEffect(() => {
    if (status === 'reveal') setRevealAt(Date.now());
  }, [status, key]);

  const entry = useMemo(() => (room ? QUESTION_BY_ID.get(room.questionIds[room.qIndex]) : undefined), [room?.questionIds, room?.qIndex]);
  if (!room || !entry || !uid) return null;
  const loc = entry[lang];
  const isAr = lang === 'ar';
  const isReveal = room.status === 'reveal' && room.reveal?.qIndex === room.qIndex;
  const reveal = isReveal ? room.reveal : null;
  const timeUp = room.status === 'question' && remaining <= 0;
  const gain = reveal ? reveal.gains[uid] ?? 0 : 0;

  const answer = async (choice: number) => {
    if (myChoice !== null || room.status !== 'question' || timeUp) return;
    soundManager.playSelect();
    setPicked({ key, choice });
    await submitAnswer(code, room.round, room.qIndex, choice);
  };

  const ranked = rankPlayers(players);

  return (
    <>
      <div className="flex items-center justify-between rounded-xl border-[3px] border-[#d9ae5f] bg-[#2a190f] px-3 py-2 text-[#ffd978]">
        <span className="text-sm font-black">
          {L.question} {room.qIndex + 1} {L.of} {room.questionIds.length}
        </span>
        {room.status === 'question' ? (
          <span dir="ltr" className={`font-cinzel text-xl font-black ${remaining <= 5 ? 'text-red-400' : ''}`}>
            {Math.ceil(remaining)}
            {L.seconds}
          </span>
        ) : (
          <span className="text-sm font-black">{L.nextIn} {Math.max(0, REVEAL_SECONDS - Math.floor((now - revealAt) / 1000))}{L.seconds}</span>
        )}
        <span className="text-sm font-black">
          {me?.score ?? 0} {L.pts}
        </span>
      </div>

      {room.status === 'question' && (
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#3a2312]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#ffd978] to-[#e69a2c] transition-[width] duration-150" style={{ width: `${(remaining / room.qSeconds) * 100}%` }} />
        </div>
      )}

      <div className={`${CARD} p-4 flex flex-col gap-3`}>
        <span className="text-[11px] font-black uppercase tracking-wider text-[#8c5a2b]">{loc.category}</span>
        <p dir={isAr ? 'rtl' : 'ltr'} className={`font-bold leading-snug ${isAr ? 'font-amiri text-2xl leading-[1.8]' : 'text-lg'}`}>
          {loc.question}
        </p>

        <div className="flex flex-col gap-2">
          {loc.options.map((text, i) => {
            const isCorrect = reveal?.correctIndex === i;
            const isMine = myChoice === i;
            const wrongMine = isReveal && isMine && !isCorrect;
            const style = isCorrect
              ? 'border-emerald-700 bg-emerald-100'
              : wrongMine
              ? 'border-red-700 bg-red-100'
              : isMine
              ? 'border-[#d97c27] bg-[#ffe9b8]'
              : 'border-[#3a2312]/60 bg-white';
            return (
              <button
                key={i}
                type="button"
                disabled={room.status !== 'question' || myChoice !== null || timeUp}
                onClick={() => answer(i)}
                className={`flex items-center gap-3 rounded-xl border-[3px] px-3 py-2.5 text-start transition-all cursor-pointer disabled:cursor-default ${style} ${
                  room.status === 'question' && myChoice === null && !timeUp ? 'active:translate-y-0.5 hover:border-[#d97c27]' : ''
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3a2312] text-sm font-black text-[#ffd978]">{'ABCD'[i]}</span>
                <span dir={isAr ? 'rtl' : 'ltr'} className={`min-w-0 flex-1 font-semibold ${isAr ? 'font-amiri text-xl leading-[1.7]' : 'text-[15px] leading-snug'}`}>
                  {text}
                </span>
                {isReveal && isCorrect && <Check className="h-5 w-5 shrink-0 text-emerald-700" />}
                {wrongMine && <X className="h-5 w-5 shrink-0 text-red-700" />}
              </button>
            );
          })}
        </div>

        {room.status === 'question' && myChoice !== null && <p className="text-center text-sm font-bold text-[#6b4a2b]">{L.answerSent}</p>}
        {timeUp && myChoice === null && <p className="text-center text-sm font-bold text-red-800">{L.timeUp}</p>}
      </div>

      {isReveal && (
        <>
          <div className={`${CARD} p-4 flex flex-col gap-2`}>
            <p className={`text-base font-black ${myChoice === reveal?.correctIndex ? 'text-emerald-800' : 'text-red-800'}`}>
              {myChoice === null ? L.noAnswer : myChoice === reveal?.correctIndex ? `${L.correct} +${gain} ${L.pts}` : L.wrong}
            </p>
            <p dir={isAr ? 'rtl' : 'ltr'} className={`leading-snug ${isAr ? 'font-amiri text-lg leading-[1.8]' : 'text-sm'}`}>
              {loc.explanation}
            </p>
            {loc.ref && (
              <p dir={isAr ? 'rtl' : 'ltr'} className="text-xs font-semibold text-[#8c5a2b]">
                {L.source} : {loc.ref}
              </p>
            )}
          </div>

          <ul className={`${CARD} p-3 flex flex-col gap-2`}>
            {ranked.map((p) => (
              <PlayerRow
                key={p.uid}
                p={p}
                L={L}
                isMe={p.uid === uid}
                isHost={p.uid === room.hostUid}
                offline={!activeUids.includes(p.uid)}
                extra={
                  <span className="flex items-center gap-2 text-sm font-black">
                    {(reveal?.gains[p.uid] ?? 0) > 0 && <span className="text-emerald-700">+{reveal?.gains[p.uid]}</span>}
                    <span>{p.score}</span>
                  </span>
                }
              />
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Finished({ code, L, players, uid, isHost, round, hostUid, onLeave }: {
  code: string;
  L: MpTexts;
  players: PlayerDoc[];
  uid: string;
  isHost: boolean;
  round: number;
  hostUid: string;
  onLeave: () => void;
}) {
  const ranked = rankPlayers(players);
  const podium = ranked.slice(0, 3);
  const heights = ['h-28', 'h-20', 'h-14'];
  const order = podium.length === 3 ? [1, 0, 2] : podium.map((_, i) => i);
  const [busy, setBusy] = useState(false);

  return (
    <>
      <div className={`${CARD} p-4 flex flex-col items-center gap-3`}>
        <Trophy className="h-8 w-8 text-[#d97c27]" />
        {ranked[0] && (
          <p className="text-center text-lg font-black">
            {L.winner} : {ranked[0].avatar} {ranked[0].pseudo}
          </p>
        )}
        <div className="flex w-full items-end justify-center gap-2 pt-2">
          {order.map((idx) => {
            const p = podium[idx];
            return (
              <div key={p.uid} className="flex w-1/3 max-w-[8rem] flex-col items-center gap-1">
                <span className="text-3xl">{p.avatar}</span>
                <span className="w-full truncate text-center text-sm font-black">{p.pseudo}</span>
                <span className="text-xs font-bold text-[#8c5a2b]">
                  {p.score} {L.pts}
                </span>
                <div className={`flex w-full items-start justify-center rounded-t-lg border-[3px] border-[#4a2a0e] bg-gradient-to-b from-[#ffd978] to-[#e69a2c] pt-1 font-cinzel text-xl font-black ${heights[idx]}`}>
                  {idx + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ul className={`${CARD} p-3 flex flex-col gap-2`}>
        {ranked.map((p, i) => (
          <PlayerRow
            key={p.uid}
            p={p}
            L={L}
            isMe={p.uid === uid}
            isHost={p.uid === hostUid}
            offline={false}
            extra={
              <span className="flex items-center gap-2 text-sm font-black">
                <span className="text-[#8c5a2b]">#{i + 1}</span>
                <span>{p.score}</span>
              </span>
            }
          />
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        {isHost ? (
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await rematch(code, hostUid, round);
              } finally {
                setBusy(false);
              }
            }}
            className={`${BTN_GOLD} flex items-center justify-center gap-2 py-3 text-base`}
          >
            <RotateCcw className="h-5 w-5" />
            {L.rematch}
          </button>
        ) : (
          <p className="text-center text-sm font-semibold text-[#ebdfc8]">{L.waitRematch}</p>
        )}
        <button type="button" onClick={onLeave} className={`${BTN_SAND} flex items-center justify-center gap-2 py-2.5 text-sm`}>
          <LogOut className="h-4 w-4" />
          {L.leave}
        </button>
      </div>
    </>
  );
}
