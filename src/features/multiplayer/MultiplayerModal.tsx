import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, Copy, Crown, House, LogOut, Play, RotateCcw, Share2, Smartphone, Star, Trophy, X } from 'lucide-react';
import { LocalDuoScreen } from './LocalDuoScreen';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { haptics } from '../../utils/haptics';
import { isNativeApp } from '../../utils/platform';
import { loadSavedPseudo, savePseudo } from '../../utils/quizLeaderboard';
import { AVATARS, LEVEL_CHOICES, MIN_PLAYERS, NATIVE_NAMES, PSEUDO_MAX_LENGTH, QUESTIONS_PER_GAME, REVEAL_SECONDS, ROOM_CODE_LENGTH, STORAGE_KEYS, TIMER_CHOICES, type RoomLevel, type TimerChoiceId } from './constants';
import { isPlayerActive, rankPlayers, useCountdown, useGameEngine, useNow, useRoomSession, type RoomSession } from './hooks';
import { recordMpGame } from '../../utils/gamification';
import { MP_TEXTS, type MpTexts } from './i18n';
import { QUESTION_BY_ID, pickQuestionIds, toQuizLang } from './questions';
import { createRoom, joinRoom, leaveRoom, normalizeCode, rematch, sanitizePseudo, setReady, setRoomSettings, startGame, submitAnswer } from './roomService';
import { MpError, PlayerDoc, type RoomDoc } from './types';
import { DecorBackdrop, Medal, useT, type DecorName } from '../../components/game/ui';
import { Confetti, PodiumReveal, StarBurst, TreasureChest } from '../../components/game/celebrate';
import { announceRank, checkAchievementsNow } from '../../utils/rewards';
import { trackEvent } from '../../utils/analytics';
import { setTopBack } from '../../utils/backStack';

interface Props {
  onClose: () => void;
  /** Code reçu par lien d'invitation (?salle=ABCDE) : pré-rempli dans « Rejoindre ». */
  initialCode?: string;
}

const LABEL = 'text-xs font-extrabold uppercase tracking-wide text-[#a2762c]';
const ERROR_BOX = 'n-card-inset !bg-[#ffe3e0] !border-[#f3b4aa] px-3 py-2 text-sm font-bold text-[#a12a16]';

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

/** Écran du jeu en famille : même charte que l'accueil (décor, parchemin, or), contenu centré. */
function Shell({ decor, pos, title, closeLabel, onClose, children }: {
  decor: DecorName;
  pos?: string;
  title: React.ReactNode;
  closeLabel?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { isRtl } = useLanguage();
  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-screen n-root z-[250] select-none" role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : 'NOUR'}>
      <DecorBackdrop name={decor} pos={pos} />
      <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col px-4 pb-4 pt-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="n-icon-btn"
            aria-label={closeLabel ?? 'Fermer'}
            onClick={() => { soundManager.playSelect(); onClose(); }}
          >
            <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
          </button>
          <span className="n-pill flex-1 justify-center text-base sm:text-lg">
            <House className="h-5 w-5" />
            {title}
          </span>
          <span className="w-11" />
        </div>
        <div className="my-auto flex flex-col gap-3 py-3">{children}</div>
      </div>
    </div>
  );
}

export default function MultiplayerModal({ onClose, initialCode }: Props) {
  const { language } = useLanguage();
  const lang = toQuizLang(language);
  const L = MP_TEXTS[lang];
  const t = useT();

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
      const code = await createRoom(id.name, id.avatar);
      trackEvent('mp_room_created');
      enter(code);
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
      const code = await joinRoom(codeInput, id.name, id.avatar);
      trackEvent('mp_room_joined', { via_link: initialCode ? 1 : 0 });
      enter(code);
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

  const [localDuo, setLocalDuo] = useState(false);

  if (localDuo) {
    return <LocalDuoScreen lang={lang} onExit={() => setLocalDuo(false)} />;
  }

  if (roomCode) {
    return <RoomScreen code={roomCode} L={L} lang={lang} onLeft={leaveToHome} />;
  }

  return (
    <Shell decor="arche-parchemin" pos="50% 38%" title={t.playFamily} onClose={onClose}>
      <div className="n-card n-rise flex flex-col gap-4 p-4">
        <p className="text-sm font-bold leading-snug text-[#0a3d56]">{L.subtitle}</p>

        {/* Option 1 : Sur le même téléphone (instantané, sans code) */}
        <div className="n-card-inset flex flex-col gap-2 px-3 py-3">
          <div className="flex flex-col gap-0.5">
            <span className={LABEL}>{L.localModeTitle}</span>
            <p className="text-xs font-semibold leading-snug text-[#4e3819]">{L.localModeSub}</p>
          </div>
          <button
            type="button"
            onClick={() => { soundManager.playSelect(); trackEvent('mp_local_duo_open'); setLocalDuo(true); }}
            className="n-btn n-btn-gold w-full"
          >
            <Smartphone className="h-5 w-5" />
            {L.localModeBtn}
          </button>
        </div>

        {/* Séparateur clair vers le mode multi-appareils */}
        <div className="flex items-center gap-3 text-center text-[11px] font-extrabold uppercase tracking-wide text-[#a2762c]">
          <span className="h-px flex-1 bg-[#e3cd9f]" />
          <span>{L.onlineDivider}</span>
          <span className="h-px flex-1 bg-[#e3cd9f]" />
        </div>

        {/* Option 2 : Salon privé sur plusieurs téléphones */}
        <div className="n-card-inset flex flex-col gap-1.5 px-3 py-2.5 text-xs">
          <span className={LABEL}>{L.howTitle}</span>
          <ol className="flex flex-col gap-1 font-semibold leading-snug text-[#4e3819]">
            <li className="flex items-start gap-2">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f6b52e] text-[10px] font-extrabold text-[#0a3d56]">1</span>
              <span>{L.howStep1}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f6b52e] text-[10px] font-extrabold text-[#0a3d56]">2</span>
              <span>{L.howStep2}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f6b52e] text-[10px] font-extrabold text-[#0a3d56]">3</span>
              <span>{L.howStep3}</span>
            </li>
          </ol>
        </div>

        {isNativeApp ? (
          <div className="flex flex-col gap-1.5" data-mp-name-list>
            <span className={LABEL}>{L.pickName}</span>
            <div className="grid grid-cols-4 gap-2">
              {NATIVE_NAMES.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPseudo(n)}
                  aria-pressed={pseudo === n}
                  dir="ltr"
                  className={`rounded-xl border-2 px-1 py-2 text-sm font-extrabold transition-all cursor-pointer ${
                    pseudo === n ? 'border-[#f6b52e] bg-[#fff1c9] shadow-[0_0_0_3px_rgba(246,181,46,0.45)]' : 'border-[#e3cd9f] bg-white hover:bg-[#fff8e3]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <label className="flex flex-col gap-1.5">
            <span className={LABEL}>{L.yourName}</span>
            <input
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value.slice(0, PSEUDO_MAX_LENGTH))}
              placeholder={L.namePlaceholder}
              maxLength={PSEUDO_MAX_LENGTH}
              className="n-field"
            />
          </label>
        )}

        <div className="flex flex-col gap-1.5">
          <span className={LABEL}>{L.chooseAvatar}</span>
          <div className="grid grid-cols-5 gap-2">
            {AVATARS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => { soundManager.playSelect(); setAvatar(a); }}
                aria-pressed={avatar === a}
                className={`grid aspect-square place-items-center rounded-2xl border-2 text-2xl transition-all cursor-pointer ${
                  avatar === a
                    ? 'border-[#f6b52e] bg-[#fff1c9] shadow-[0_0_0_3px_rgba(246,181,46,0.45),0_3px_8px_rgba(60,35,5,0.25)]'
                    : 'border-[#e3cd9f] bg-white hover:bg-[#fff8e3]'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <button type="button" onClick={handleCreate} disabled={busy} className="n-btn n-btn-gold w-full text-lg">
          {L.create}
        </button>

        <div className="flex items-center gap-3 text-xs font-extrabold text-[#a2762c]">
          <span className="h-px flex-1 bg-[#e3cd9f]" />
          {L.orJoin}
          <span className="h-px flex-1 bg-[#e3cd9f]" />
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
            className="n-field min-w-0 flex-1 text-center text-xl font-extrabold tracking-[0.35em]"
          />
          <button type="button" onClick={handleJoin} disabled={busy || codeInput.length < ROOM_CODE_LENGTH} className="n-btn n-btn-teal shrink-0">
            {L.join}
          </button>
        </div>

        {error && <p role="alert" className={ERROR_BOX}>{error}</p>}

        <p className="text-[11px] leading-snug text-[#8a6d45]">{L.privacyNote}</p>
        {isNativeApp && <p className="text-[11px] font-bold leading-snug text-[#8a6d45]">{L.parentNote}</p>}
      </div>
    </Shell>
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
  const t = useT();
  const session = useRoomSession(code);
  useGameEngine(code, session);
  const { uid, room, players, offsetMs, error } = session;
  const now = useNow(1000);

  const me = players.find((p) => p.uid === uid);
  const isHost = !!room && !!uid && room.hostUid === uid;

  // Compteur local de parties terminées (pour les succès « en famille »)
  const mpCountedRef = useRef<string | null>(null);
  useEffect(() => {
    // Une fois par manche (la revanche relance une manche dans la même salle)
    const key = `${code}-${room?.round ?? 0}`;
    if (room?.status === 'finished' && mpCountedRef.current !== key) {
      mpCountedRef.current = key;
      const ranked = rankPlayers(players);
      const position = Math.max(1, ranked.findIndex((p) => p.uid === uid) + 1);
      announceRank('famille', me?.score ?? 0, { position, players: ranked.length });
      recordMpGame();
      checkAchievementsNow();
    }
  }, [room?.status, room?.round, code, players, uid, me?.score]);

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

  // Bouton retour du téléphone : dans une salle, il quitte la salle (avec confirmation en pleine question)
  const leaveRef = useRef(leave);
  leaveRef.current = leave;
  useEffect(() => {
    setTopBack(() => { void leaveRef.current(); });
    return () => setTopBack(null);
  }, []);

  if (error && !room) {
    return (
      <Shell decor="arche-parchemin" title={t.playFamily} onClose={() => onLeft()}>
        <p className={`${ERROR_BOX} font-extrabold`}>{error === 'auth' ? L.errAuth : L.errNetwork}</p>
        <button type="button" onClick={() => onLeft()} className="n-btn n-btn-gold">{L.leave}</button>
      </Shell>
    );
  }
  if (!room || !uid) {
    return (
      <Shell decor="arche-parchemin" title={t.playFamily} onClose={() => onLeft()}>
        <p className="n-card p-4 text-center text-base font-extrabold">{L.loading}</p>
      </Shell>
    );
  }

  const title = room.status === 'lobby' ? L.lobby : room.status === 'finished' ? L.results : t.playFamily;
  const decor: DecorName = room.status === 'finished' ? 'esplanade-podium' : room.status === 'lobby' ? 'arche-parchemin' : 'salle-lecture';
  const pos = room.status === 'finished' ? '50% 70%' : room.status === 'lobby' ? '50% 38%' : '50% 58%';
  return (
    <Shell decor={decor} pos={pos} title={title} onClose={leave} closeLabel={L.leave}>
      <div className="contents" data-mp-phase={room.status} data-mp-q={room.qIndex} data-mp-round={room.round} data-mp-host={isHost ? '1' : '0'}>
        {room.status === 'lobby' && <Lobby code={code} L={L} room={room} players={players} uid={uid} hostUid={room.hostUid} isHost={isHost} activeUids={activeUids} onLeave={leave} />}
        {(room.status === 'question' || room.status === 'reveal') && (
          <Game code={code} L={L} lang={lang} session={session} me={me} activeUids={activeUids} />
        )}
        {room.status === 'finished' && <Finished code={code} L={L} players={players} uid={uid} isHost={isHost} round={room.round} hostUid={room.hostUid} onLeave={leave} />}
      </div>
    </Shell>
  );
}

const PlayerRow: React.FC<{ p: PlayerDoc; L: MpTexts; isMe: boolean; isHost: boolean; offline: boolean; extra?: React.ReactNode }> = ({ p, L, isMe, isHost, offline, extra }) => {
  return (
    <li className={`n-card-inset flex items-center gap-3 px-3 py-2 ${isMe ? '!border-[#f6b52e] !bg-[#fff1c9]' : ''} ${offline ? 'opacity-55' : ''}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xl leading-none shadow-[0_1px_3px_rgba(60,35,5,0.25)]">{p.avatar}</span>
      <span className="min-w-0 flex-1 truncate font-extrabold">
        {p.pseudo}
        {isMe && <span className="ms-1 text-xs font-bold text-[#a2762c]">({L.you})</span>}
      </span>
      {isHost && <Crown className="h-4 w-4 shrink-0 fill-[#f6b52e] text-[#b86f0c]" aria-label={L.host} />}
      {offline && <span className="text-[11px] font-bold text-[#a12a16]">{L.offline}</span>}
      {extra}
    </li>
  );
};

function Lobby({ code, L, room, players, uid, hostUid, isHost, activeUids, onLeave }: {
  code: string;
  L: MpTexts;
  room: RoomDoc;
  players: PlayerDoc[];
  uid: string;
  hostUid: string;
  isHost: boolean;
  activeUids: string[];
  onLeave: () => void;
}) {
  const [copied, setCopied] = useState<'link' | 'code' | null>(null);
  const [busy, setBusy] = useState(false);
  const me = players.find((p) => p.uid === uid);
  const others = players.filter((p) => p.uid !== hostUid);
  const allReady = others.every((p) => p.ready);
  const canStart = players.length >= MIN_PLAYERS && allReady;
  const level: RoomLevel = room.level ?? 'mixte';
  const timerId: TimerChoiceId = room.untimed ? 'none' : room.qSeconds >= 45 ? '45' : '20';
  const LEVEL_LABEL: Record<RoomLevel, string> = { petits: L.levelPetits, facile: L.levelFacile, moyen: L.levelMoyen, difficile: L.levelDifficile, mixte: L.levelMixte };
  const TIMER_LABEL: Record<TimerChoiceId, string> = { '20': L.timer20, '45': L.timer45, none: L.timerNone };
  const chip = (active: boolean) => `rounded-full border-2 px-3 py-1.5 text-sm font-extrabold transition-colors ${active ? 'border-[#f6c85a] bg-[#0a3d56] text-[#ffe9a8]' : 'border-[#e6d3ac] bg-[#fffaf0] text-[#0a3d56]'}`;
  // Dans l'application, l'adresse locale n'est pas partageable : le lien ouvre la version web (ou on donne le code)
  const link = `${isNativeApp ? 'https://playnour.online' : window.location.origin}/play?salle=${code}`;

  const invite = async () => {
    const text = `${L.shareText} ${code}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'NOUR', text, url: link });
        trackEvent('mp_invite_clicked', { method: 'share' });
        return;
      }
    } catch {
      /* partage annulé : on copie le lien à la place */
    }
    try {
      await navigator.clipboard.writeText(`${text} : ${link}`);
      trackEvent('mp_invite_clicked', { method: 'copy_link' });
      setCopied('link');
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  const copyCodeOnly = async () => {
    try {
      await navigator.clipboard.writeText(code);
      trackEvent('mp_invite_clicked', { method: 'copy_code' });
      setCopied('code');
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  return (
    <>
      <div className="n-card n-rise flex flex-col items-center gap-2 p-4 text-center">
        <span className={LABEL}>{L.codeLabel}</span>
        <span dir="ltr" className="text-5xl font-extrabold tracking-[0.3em] ps-[0.3em] text-[#0a3d56]">{code}</span>
        <p className="max-w-xs text-xs font-semibold leading-snug text-[#6b5230]">{L.inviteLinkHint}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={invite} className="n-btn n-btn-teal n-btn-sm">
            {copied === 'link' ? <Check className="h-4 w-4" /> : navigator.share ? <Share2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied === 'link' ? L.copied : L.invite}
          </button>
          <button type="button" onClick={copyCodeOnly} className="rounded-full border-2 border-[#e3cd9f] bg-[#fffaf0] px-3 py-1.5 text-xs font-extrabold text-[#0a3d56] transition-colors hover:bg-[#fff1c9] cursor-pointer flex items-center gap-1.5">
            {copied === 'code' ? <Check className="h-3.5 w-3.5 text-[#1f7a2b]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === 'code' ? L.copied : L.copyCode}
          </button>
        </div>
      </div>

      <div className="n-card n-rise flex flex-col gap-3 p-4 [animation-delay:80ms]">
        <h3 className={LABEL}>
          {L.players} ({players.length})
        </h3>
        {isHost ? (
          <div className="flex flex-col gap-2 rounded-2xl border-2 border-[#e6d3ac] bg-[#fdf7ea] p-3">
            <span className={LABEL}>{L.settingsLevel}</span>
            <div className="flex flex-wrap gap-2">
              {LEVEL_CHOICES.map((lv) => (
                <button key={lv} type="button" disabled={busy} className={chip(level === lv)}
                  onClick={async () => { soundManager.playSelect(); setBusy(true); try { await setRoomSettings(code, lv, { seconds: room.qSeconds, untimed: !!room.untimed }); } finally { setBusy(false); } }}>
                  {LEVEL_LABEL[lv]}
                </button>
              ))}
            </div>
            <span className={LABEL}>{L.settingsTimer}</span>
            <div className="flex flex-wrap gap-2">
              {TIMER_CHOICES.map((t) => (
                <button key={t.id} type="button" disabled={busy} className={chip(timerId === t.id)}
                  onClick={async () => { soundManager.playSelect(); setBusy(true); try { await setRoomSettings(code, level, { seconds: t.seconds, untimed: t.untimed }); } finally { setBusy(false); } }}>
                  {TIMER_LABEL[t.id]}
                </button>
              ))}
            </div>
            {timerId === 'none' && <p className="text-xs font-bold text-[#8a6d45]">{L.settingsNote}</p>}
          </div>
        ) : (
          <p className="rounded-2xl border-2 border-[#e6d3ac] bg-[#fdf7ea] p-3 text-sm font-bold text-[#6b5230]">
            {LEVEL_LABEL[level]} · {TIMER_LABEL[timerId]}
            <br />
            <span className="text-xs">{L.settingsHostOnly}</span>
          </p>
        )}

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
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${p.ready ? 'bg-[#dff5dc] text-[#1f7a2b]' : 'bg-[#ece4d2] text-[#8a6d45]'}`}>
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
                  await startGame(code, pickQuestionIds(QUESTIONS_PER_GAME, room.level ?? 'mixte'));
                  trackEvent('mp_game_started', { room_level: room.level ?? 'mixte', untimed: room.untimed ? 1 : 0, seconds: room.untimed ? 0 : room.qSeconds, players: players.length });
                } finally {
                  setBusy(false);
                }
              }}
              className="n-btn n-btn-gold w-full text-lg"
            >
              <Play className="h-5 w-5 fill-current" />
              {L.start}
            </button>
            {!canStart && (
              <p className="n-card-inset px-3 py-2 text-center text-xs font-extrabold text-[#7a5214]">{players.length < MIN_PLAYERS ? L.needPlayers : L.waitReady}</p>
            )}
          </>
        ) : (
          <>
            <button type="button" onClick={() => { soundManager.playSelect(); setReady(code, !me?.ready); }} className={`n-btn w-full text-lg ${me?.ready ? 'n-btn-teal' : 'n-btn-gold'}`}>
              {me?.ready ? L.cancelReady : L.imReady}
            </button>
            <p className="text-center text-xs font-bold text-[#8a6d45]">{me?.ready ? L.waitHost : L.tapReadyHint}</p>
          </>
        )}
      </div>

      <button type="button" onClick={onLeave} className="n-btn n-btn-teal n-btn-sm">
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
  const [burst, setBurst] = useState(0);
  const lastBurstKey = useRef('');
  useEffect(() => {
    if (!reveal || gain <= 0) return;
    const key = `${room.round}-${room.qIndex}`;
    if (lastBurstKey.current === key) return;
    lastBurstKey.current = key;
    setBurst((b) => b + 1);
  }, [reveal, gain, room.round, room.qIndex]);
  const lastHapticKey = useRef('');
  useEffect(() => {
    if (!reveal || myChoice === null) return;
    const key = `${room.round}-${room.qIndex}`;
    if (lastHapticKey.current === key) return;
    lastHapticKey.current = key;
    if (myChoice === reveal.correctIndex) haptics.success(); else haptics.wrong();
  }, [reveal, myChoice, room.round, room.qIndex]);

  const answer = async (choice: number) => {
    if (myChoice !== null || room.status !== 'question' || timeUp) return;
    soundManager.playSelect();
    haptics.tap();
    setPicked({ key, choice });
    await submitAnswer(code, room.round, room.qIndex, choice);
  };

  const ranked = rankPlayers(players);
  const secondsLeft = room.status === 'question' ? Math.ceil(remaining) : Math.max(0, REVEAL_SECONDS - Math.floor((now - revealAt) / 1000));
  const total = room.status === 'question' ? room.qSeconds : REVEAL_SECONDS;
  const urgent = room.status === 'question' && remaining <= 5;
  const C = 2 * Math.PI * 24;

  return (
    <>
      <Confetti burst={burst} count={36} mode="center" />
      <StarBurst burst={burst} />
      <div className="flex items-center gap-3">
        <span className="n-pill flex-1 justify-center text-sm sm:text-base">
          {L.question} {room.qIndex + 1} {L.of} {room.questionIds.length}
        </span>
        <span className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[#f6c85a]/80 bg-[#0a3d56]/95 ${urgent ? 'animate-pulse' : ''}`}>
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" />
            <circle cx="28" cy="28" r="24" fill="none" stroke={urgent ? '#ef4444' : '#7bd06f'} strokeWidth="5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={room.untimed ? 0 : C * (1 - Math.max(0, Math.min(1, secondsLeft / total)))} />
          </svg>
          <span dir="ltr" className={`text-lg font-extrabold tabular-nums ${urgent ? 'text-red-300' : 'text-[#ffe9a8]'}`}>{room.untimed ? '∞' : `${secondsLeft}${L.seconds}`}</span>
        </span>
        <span className="n-pill tabular-nums text-sm sm:text-base">
          <Star className="h-4 w-4 fill-[#ffd23f] text-[#b86f0c]" />
          {me?.score ?? 0} {L.pts}
        </span>
      </div>

      <div className="n-card n-rise relative p-4 pb-3 sm:p-5">
        <span className="absolute -top-7 start-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-[3px] border-[#f6c85a] bg-gradient-to-b from-[#1a7796] to-[#0c4a63] text-[#ffe9a8] shadow-[0_4px_10px_rgba(2,22,36,0.4)] rtl:translate-x-1/2">
          <House className="h-6 w-6" />
        </span>
        <p className="mt-4 text-center text-[11px] font-extrabold uppercase tracking-wide text-[#a2762c]">{loc.category}</p>
        <p dir={isAr ? 'rtl' : 'ltr'} className={`mt-1 text-center font-extrabold leading-snug ${isAr ? 'font-amiri text-2xl leading-[1.8]' : 'text-lg'}`}>
          {loc.question}
        </p>

        <div className="mt-3 flex flex-col gap-2">
          {loc.options.map((text, i) => {
            const isCorrect = reveal?.correctIndex === i;
            const isMine = myChoice === i;
            const wrongMine = isReveal && isMine && !isCorrect;
            const state = isCorrect ? 'right' : wrongMine ? 'wrong' : isReveal ? 'dim' : isMine ? 'selected' : undefined;
            return (
              <button
                key={i}
                type="button"
                data-state={state}
                data-selected={state === 'selected'}
                disabled={room.status !== 'question' || myChoice !== null || timeUp}
                onClick={() => answer(i)}
                className="n-option"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0a3d56] text-sm font-extrabold text-[#ffe9a8]">{'ABCD'[i]}</span>
                <span dir={isAr ? 'rtl' : 'ltr'} className={`min-w-0 flex-1 ${isAr ? 'font-amiri text-xl leading-[1.7]' : ''}`}>{text}</span>
                {isReveal && isCorrect && <Check className="h-5 w-5 shrink-0 text-[#1f7a2b]" strokeWidth={3.5} />}
                {wrongMine && <X className="h-5 w-5 shrink-0 text-[#a12a16]" strokeWidth={3.5} />}
              </button>
            );
          })}
        </div>
      </div>

      {room.status === 'question' && myChoice !== null && (
        <p className="n-pill self-center text-sm">{L.answerSent}</p>
      )}
      {timeUp && myChoice === null && (
        <p className="n-pill self-center !border-[#ff9a8a] !text-[#ffd3cb] text-sm">{L.timeUp}</p>
      )}

      {isReveal && (
        <>
          <div className="n-card n-rise flex flex-col gap-2 p-4">
            <p className={`text-base font-extrabold ${myChoice === reveal?.correctIndex ? 'text-[#1f7a2b]' : 'text-[#a12a16]'}`}>
              {myChoice === null ? L.noAnswer : myChoice === reveal?.correctIndex ? `${L.correct} +${gain} ${L.pts}` : L.wrong}
            </p>
            <p dir={isAr ? 'rtl' : 'ltr'} className={`leading-snug ${isAr ? 'font-amiri text-lg leading-[1.8]' : 'text-sm'}`}>{loc.explanation}</p>
            {loc.ref && (
              <p dir={isAr ? 'rtl' : 'ltr'} className="rounded-lg bg-[#fff3cf] px-2.5 py-1.5 text-xs font-bold text-[#7a4603]">
                {L.source} : {loc.ref}
              </p>
            )}
          </div>

          <ul className="n-card flex flex-col gap-2 p-3">
            {ranked.map((p) => (
              <PlayerRow
                key={p.uid}
                p={p}
                L={L}
                isMe={p.uid === uid}
                isHost={p.uid === room.hostUid}
                offline={!activeUids.includes(p.uid)}
                extra={
                  <span className="flex items-center gap-2 text-sm font-extrabold tabular-nums">
                    {(reveal?.gains[p.uid] ?? 0) > 0 && <span className="text-[#1f7a2b]">+{reveal?.gains[p.uid]}</span>}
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

const PODIUM = [
  'from-[#ffe08a] to-[#f3a91f]',
  'from-[#f1f3f7] to-[#b9c0cc]',
  'from-[#f8d2ae] to-[#c07a3e]',
];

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
      <div className="n-card n-rise flex flex-col items-center gap-3 p-4">
        <Medal tone="gold" size="h-16 w-16"><Trophy className="h-8 w-8" /></Medal>
        {ranked[0] && (
          <p className="text-center text-lg font-extrabold">
            {L.winner} : {ranked[0].avatar} {ranked[0].pseudo}
          </p>
        )}
        <PodiumReveal rows={podium.map((p) => ({ pseudo: p.pseudo, symbol: p.avatar, score: p.score }))} />
        <div className="flex flex-col items-center gap-1 pt-2">
          <TreasureChest points={players.find((p) => p.uid === uid)?.score ?? 0} label={L.pts} />
        </div>
      </div>

      <ul className="n-card flex flex-col gap-2 p-3">
        {ranked.map((p, i) => (
          <PlayerRow
            key={p.uid}
            p={p}
            L={L}
            isMe={p.uid === uid}
            isHost={p.uid === hostUid}
            offline={false}
            extra={
              <span className="flex items-center gap-2 text-sm font-extrabold tabular-nums">
                <span className="text-[#a2762c]">#{i + 1}</span>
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
              soundManager.playSelect();
              try {
                await rematch(code, hostUid, round);
              } finally {
                setBusy(false);
              }
            }}
            className="n-btn n-btn-gold w-full text-lg"
          >
            <RotateCcw className="h-5 w-5" />
            {L.rematch}
          </button>
        ) : (
          <p className="n-pill self-center text-sm">{L.waitRematch}</p>
        )}
        <button type="button" onClick={onLeave} className="n-btn n-btn-teal n-btn-sm">
          <LogOut className="h-4 w-4" />
          {L.leave}
        </button>
      </div>
    </>
  );
}
