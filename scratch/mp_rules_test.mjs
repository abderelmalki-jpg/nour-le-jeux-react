// Test des règles Firestore du multijoueur contre l'émulateur local (jamais contre la production).
import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, signInAnonymously } from 'firebase/auth';
import {
  Timestamp, addDoc, collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getDocs, getFirestore,
  serverTimestamp, setDoc, updateDoc, writeBatch,
} from 'firebase/firestore';

const cfg = { apiKey: 'fake-key', projectId: 'nour-le-jeux' };
let pass = 0, fail = 0;
const results = [];

async function client(name) {
  const app = initializeApp(cfg, name);
  const auth = getAuth(app);
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  const { user } = await signInAnonymously(auth);
  return { db, uid: user.uid };
}
const note = (ok, label, detail = '') => { ok ? pass++ : fail++; results.push(`${ok ? 'OK    ' : 'ECHEC '} ${label}${detail ? ' — ' + detail : ''}`); };
async function ok(label, p) { try { await p; note(true, label); } catch (e) { note(false, label, String(e.code ?? e.message).slice(0, 80)); } }
async function denied(label, p) {
  try { await p; note(false, label, 'accepté alors qu\'il devait être refusé'); }
  catch (e) { note(e.code === 'permission-denied', label, e.code === 'permission-denied' ? '' : String(e.code ?? e.message).slice(0, 80)); }
}

const H = await client('host'), A = await client('a'), B = await client('b');
const CODE = 'K7M2P';
const exp = () => Timestamp.fromMillis(Date.now() + 3600e3);
const roomDoc = (c, extra = {}) => ({ hostUid: H.uid, status: 'lobby', questionIds: [], qIndex: 0, qStartedAt: null, qSeconds: 20, playerCount: 1, maxPlayers: 10, round: 0, reveal: null, createdAt: serverTimestamp(), expireAt: exp(), ...extra });
const playerDoc = (extra = {}) => ({ pseudo: 'Test', avatar: '🌙', score: 0, totalMs: 0, ready: false, joinedAt: serverTimestamp(), lastSeen: serverTimestamp(), expireAt: exp(), ...extra });
const R = (c) => (x) => doc(x.db, 'rooms', c);
const P = (x, c, uid) => doc(x.db, 'rooms', c, 'players', uid);
const ANS = (x, c, id) => doc(x.db, 'rooms', c, 'answers', id);

// --- création de salle
await denied('création : code invalide refusé', setDoc(doc(H.db, 'rooms', 'abc12'), roomDoc()));
await denied('création : au nom d\'un autre créateur refusée', setDoc(doc(H.db, 'rooms', 'M3M3M'), roomDoc('x', { hostUid: A.uid })));
await denied('création : statut « question » refusé', setDoc(doc(H.db, 'rooms', 'M4M4M'), roomDoc('x', { status: 'question' })));
await ok('création : salle valide', setDoc(R(CODE)(H), roomDoc()));
await denied('création : écraser une salle existante refusé', setDoc(R(CODE)(A), roomDoc('x', { hostUid: A.uid })));
await ok('création : joueur-créateur', setDoc(P(H, CODE, H.uid), playerDoc({ ready: true })));

// --- rejoindre
const join = async (x) => { const b = writeBatch(x.db); b.set(P(x, CODE, x.uid), playerDoc()); b.update(R(CODE)(x), { playerCount: 2 }); await b.commit(); };
await ok('rejoindre : joueur A (joueur + compteur)', join(A));
await ok('rejoindre : joueur B', (async () => { const b = writeBatch(B.db); b.set(P(B, CODE, B.uid), playerDoc()); b.update(R(CODE)(B), { playerCount: 3 }); await b.commit(); })());
await denied('rejoindre : score de départ truqué refusé', setDoc(P(A, CODE, 'intrus'), playerDoc({ score: 5 })));
await denied('rejoindre : un joueur ne crée pas le profil d\'un autre', setDoc(P(A, CODE, B.uid), playerDoc()));
await denied('rejoindre : champ inconnu refusé', setDoc(P(A, CODE, A.uid + 'x'), playerDoc({ admin: true })));
await ok('lecture : une salle par son code', getDoc(R(CODE)(A)));
await denied('lecture : lister toutes les salles refusé', getDocs(collection(A.db, 'rooms')));

// --- triche sur les scores et la salle
await denied('score : modifier son propre score refusé', updateDoc(P(A, CODE, A.uid), { score: 999 }));
await ok('prêt : modifier son propre « prêt »', updateDoc(P(A, CODE, A.uid), { ready: true }));
await denied('score : modifier celui d\'un autre refusé', updateDoc(P(A, CODE, B.uid), { score: 999 }));
await denied('salle : un joueur change le statut refusé', updateDoc(R(CODE)(A), { status: 'finished' }));
await denied('salle : un joueur change les questions refusé', updateDoc(R(CODE)(A), { questionIds: ['x'] }));

// --- lancement
await ok('lancement : le créateur démarre la partie', updateDoc(R(CODE)(H), { status: 'question', questionIds: ['aq_01', 'aq_02'], qIndex: 0, qStartedAt: serverTimestamp(), reveal: null }));
await denied('rejoindre : après le lancement, un nouveau joueur est refusé', setDoc(P((await client('late')), CODE, 'late'), playerDoc()));

// --- réponses
const idOf = (x, q = 0, r = 0) => `${r}_${q}_${x.uid}`;
const ans = (x, extra = {}) => ({ uid: x.uid, round: 0, qIndex: 0, choice: 1, answeredAt: serverTimestamp(), expireAt: exp(), ...extra });
await ok('réponse : A répond à la question 1', setDoc(ANS(A, CODE, idOf(A)), ans(A)));
await denied('réponse : une seconde réponse (modification) refusée', setDoc(ANS(A, CODE, idOf(A)), ans(A, { choice: 2 })));
await denied('réponse : répondre à la place de B refusé', setDoc(ANS(A, CODE, idOf(B)), ans(B)));
await denied('réponse : mauvais identifiant de document refusé', setDoc(ANS(B, CODE, 'nimportequoi'), ans(B)));
await denied('réponse : choix hors 0-3 refusé', setDoc(ANS(B, CODE, idOf(B)), ans(B, { choice: 4 })));
await denied('réponse : horodatage du téléphone refusé', setDoc(ANS(B, CODE, idOf(B)), ans(B, { answeredAt: Timestamp.now() })));
await denied('réponse : mauvaise question refusée', setDoc(ANS(B, CODE, idOf(B, 1)), ans(B, { qIndex: 1 })));
await denied('réponse : champ en trop refusé', setDoc(ANS(B, CODE, idOf(B)), ans(B, { bonus: 100 })));
await denied('lecture : un joueur ne lit pas les réponses des autres', getDocs(collection(B.db, 'rooms', CODE, 'answers')));
await ok('lecture : le créateur lit les réponses', getDocs(collection(H.db, 'rooms', CODE, 'answers')));
await ok('réponse : le créateur joue aussi', setDoc(ANS(H, CODE, idOf(H)), ans(H, { choice: 0 })));
// réponse tardive : on recule le début de la question de 30 s
await ok('test : recul du début de question (créateur)', updateDoc(R(CODE)(H), { qStartedAt: Timestamp.fromMillis(Date.now() - 30000) }));
await denied('réponse : hors du temps refusée', setDoc(ANS(B, CODE, idOf(B)), ans(B)));

// --- correction par le créateur
await ok('correction : le créateur ajoute les points', (async () => { const b = writeBatch(H.db); b.update(P(H, CODE, A.uid), { score: 140, totalMs: 4000 }); b.update(R(CODE)(H), { status: 'reveal', reveal: { qIndex: 0, correctIndex: 1, gains: { [A.uid]: 140 } } }); await b.commit(); })());
await denied('réponse : après la correction, plus de réponse', setDoc(ANS(B, CODE, idOf(B)), ans(B)));

// --- reprise de la salle si le créateur disparaît
await denied('reprise : refusée tant que le créateur est présent', updateDoc(R(CODE)(A), { hostUid: A.uid }));
await ok('test : le créateur disparaît (signe de vie vieux de 60 s)', updateDoc(P(H, CODE, H.uid), { lastSeen: Timestamp.fromMillis(Date.now() - 60000) }));
await ok('reprise : A reprend la salle', updateDoc(R(CODE)(A), { hostUid: A.uid }));
await denied('reprise : B ne peut pas reprendre une salle dont l\'hôte est présent', updateDoc(R(CODE)(B), { hostUid: B.uid }));
await denied('reprise : changer autre chose en même temps refusé', updateDoc(R(CODE)(B), { hostUid: B.uid, status: 'finished' }));

// --- suppressions
await denied('suppression : retirer un autre joueur refusé (non créateur)', deleteDoc(P(B, CODE, A.uid)));
await ok('suppression : un joueur se retire', deleteDoc(P(B, CODE, B.uid)));
await denied('suppression : la salle par un non-créateur refusée', deleteDoc(R(CODE)(B)));
await ok('suppression : la salle par le créateur', deleteDoc(R(CODE)(A)));

// --- usages existants du site, et collections fermées
await ok('compteur : site_stats/global en écriture', setDoc(doc(A.db, 'site_stats', 'global'), { totalVisits: 1 }, { merge: true }));
await ok('compteur : site_stats/day_2026-12-02 en écriture', setDoc(doc(A.db, 'site_stats', 'day_2026-12-02'), { visits: 1 }, { merge: true }));
await denied('compteur : lecture refusée', getDoc(doc(A.db, 'site_stats', 'global')));
await denied('compteur : autre document refusé', setDoc(doc(A.db, 'site_stats', 'autre'), { x: 1 }));
await ok('formulaire testeurs : création', addDoc(collection(A.db, 'feedbacks'), { message: 'bonjour', createdAt: serverTimestamp() }));
await denied('formulaire testeurs : lecture refusée', getDocs(collection(A.db, 'feedbacks')));
await denied('ancien classement : écriture refusée', addDoc(collection(A.db, 'quiz_leaderboard'), { pseudo: 'x', score: 1 }));
await denied('ancien classement : lecture refusée', getDocs(collection(A.db, 'quiz_leaderboard')));

console.log(results.join('\n'));
console.log(`\n${pass} réussis, ${fail} en échec`);
process.exit(fail ? 1 : 0);
