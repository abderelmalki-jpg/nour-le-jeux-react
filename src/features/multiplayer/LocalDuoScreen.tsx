import React, { useMemo, useState } from 'react';
import { ChevronLeft, RotateCcw, Smartphone, Trophy } from 'lucide-react';
import { soundManager } from '../../utils/audio';
import { pickQuestionIds, QUESTION_BY_ID } from './questions';
import type { QuizLang } from './questions';
import { DecorBackdrop } from '../../components/game/ui';

interface LocalDuoScreenProps {
  lang: QuizLang;
  onExit: () => void;
}

const TOTAL_QUESTIONS = 6; // 3 questions par joueur

export const LocalDuoScreen: React.FC<LocalDuoScreenProps> = ({ lang, onExit }) => {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    const ids = pickQuestionIds(TOTAL_QUESTIONS, 'mixte');
    return ids.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
  }, [seed]);

  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [picked, setPicked] = useState<number | null>(null);

  const playerIdx = idx % 2; // 0 = Joueur 1, 1 = Joueur 2
  const finished = idx >= questions.length;
  const q = questions[idx];

  const restart = () => {
    soundManager.playSelect();
    setIdx(0);
    setScores([0, 0]);
    setPicked(null);
    setSeed((s) => s + 1);
  };

  if (finished) {
    const winner =
      scores[0] > scores[1]
        ? 'Joueur 1 gagne !'
        : scores[1] > scores[0]
        ? 'Joueur 2 gagne !'
        : 'Égalité parfaite !';

    return (
      <div className="n-screen n-root z-[250] select-none">
        <DecorBackdrop name="esplanade-podium" pos="50% 74%" />
        <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center gap-4 px-5 py-6 text-center">
          <Trophy className="h-20 w-20 text-[#ffd23f]" />
          <h2 className="text-2xl font-extrabold n-on-bg">{winner}</h2>

          <div className="grid w-full grid-cols-2 gap-3">
            <div className="n-card p-4">
              <div className="text-xs font-extrabold uppercase text-[#a2762c]">Joueur 1</div>
              <div className="mt-1 text-3xl font-extrabold text-[#0a3d56]">{scores[0]}</div>
            </div>
            <div className="n-card p-4">
              <div className="text-xs font-extrabold uppercase text-[#a2762c]">Joueur 2</div>
              <div className="mt-1 text-3xl font-extrabold text-[#0a3d56]">{scores[1]}</div>
            </div>
          </div>

          <div className="mt-2 flex w-full flex-col gap-3">
            <button type="button" onClick={restart} className="n-btn n-btn-green w-full">
              <RotateCcw className="h-5 w-5" />
              Rejouer à 2
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playSelect();
                onExit();
              }}
              className="n-btn n-btn-gold w-full"
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    );
  }

  const content = q[lang];

  return (
    <div className="n-screen n-root z-[250] select-none">
      <DecorBackdrop name="bibliotheque" pos="50% 42%" />
      <div className="relative mx-auto flex min-h-full w-full max-w-md flex-col px-4 pb-6 pt-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            className="n-icon-btn"
            aria-label="Retour"
            onClick={() => {
              soundManager.playSelect();
              onExit();
            }}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <span className="n-pill">
            <Smartphone className="h-4 w-4" />
            Tour du Joueur {playerIdx + 1}
          </span>
          <span className="n-pill tabular-nums">
            {idx + 1}/{questions.length}
          </span>
        </div>

        <div className="n-card my-auto mt-4 p-5">
          <div className="mb-2 flex justify-between text-xs font-extrabold text-[#a2762c]">
            <span>J1 : {scores[0]} pts</span>
            <span>J2 : {scores[1]} pts</span>
          </div>

          <h2 className="text-lg font-extrabold leading-snug text-[#0a3d56]">
            {content.question}
          </h2>

          <div className="mt-4 flex flex-col gap-2.5">
            {content.options.map((opt, i) => {
              const isPicked = picked === i;
              const isRight = i === q.correctIndex;
              let cls = 'border-[#e3cd9f] bg-white hover:bg-[#fff8e3] text-[#0a3d56]';
              if (picked !== null) {
                if (isRight) cls = 'border-[#2e9f61] bg-[#e6f7ed] text-[#145230]';
                else if (isPicked) cls = 'border-[#d64545] bg-[#fde8e8] text-[#8a1f1f]';
                else cls = 'border-[#e3cd9f] bg-white/60 text-[#0a3d56]/50';
              }

              return (
                <button
                  key={i}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i);
                    if (i === q.correctIndex) {
                      soundManager.playSelect();
                      setScores((prev) => {
                        const next: [number, number] = [...prev] as [number, number];
                        next[playerIdx] += 1;
                        return next;
                      });
                    } else {
                      soundManager.playSelect();
                    }
                  }}
                  className={`rounded-2xl border-2 px-4 py-3 text-start text-sm font-bold transition-all ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <button
              type="button"
              onClick={() => {
                soundManager.playSelect();
                setPicked(null);
                setIdx((n) => n + 1);
              }}
              className="n-btn n-btn-gold mt-4 w-full"
            >
              {idx + 1 >= questions.length ? 'Voir le résultat' : `Passer au Joueur ${((idx + 1) % 2) + 1} →`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
