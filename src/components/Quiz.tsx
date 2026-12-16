import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Star, X } from 'lucide-react';
import type { QuizDef, Result, Stage } from '../lib/data';
import { playClip, playSfx, speak, stopAll } from '../lib/audio';
import { BigBtn, SpeakerButton } from './ui';

interface QuizProps {
  def: QuizDef;
  onFinish: (r: Result) => void;
  onNext?: () => void;
}

function Visual({ stage }: { stage: Stage }) {
  if (stage.hotspots && stage.img) {
    return (
      <div className="relative mx-auto h-72 w-72 md:h-96 md:w-96">
        <img src={stage.img} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain mix-blend-multiply" />
        {stage.hotspots.map((h) => (
          <span
            key={h.n}
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-kuning-tua text-lg font-black text-stone-900 shadow-lg"
          >
            {h.n}
          </span>
        ))}
      </div>
    );
  }
  if (stage.img) {
    return <img src={stage.img} alt="" draggable={false} className="mx-auto h-56 w-56 object-contain mix-blend-multiply md:h-72 md:w-72" />;
  }
  if (stage.emoji) {
    return <div className="text-center text-8xl">{stage.emoji}</div>;
  }
  return null;
}

export function Quiz({ def, onFinish, onNext }: QuizProps) {
  const n = def.stages.length;
  const [idx, setIdx] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(timer.current);
      stopAll();
    };
  }, []);

  const stage = def.stages[idx];
  const hintOn = wrong.length >= 2 && !solved;

  const pick = (id: string, correct: boolean) => {
    if (solved || result || wrong.includes(id)) return;
    stopAll();
    if (correct) {
      setSolved(true);
      setScores((s) => [...s, wrong.length === 0 ? 1 : 0.5]);
      playClip('tepuk', 'benar');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => speak('Hebat! Jawabanmu benar!'), 1300);
    } else {
      setWrong((w) => [...w, id]);
      playSfx('lembut');
    }
  };

  const next = () => {
    stopAll();
    window.clearTimeout(timer.current);
    if (idx + 1 < n) {
      setIdx(idx + 1);
      setWrong([]);
      setSolved(false);
      return;
    }
    const sum = scores.reduce((a, b) => a + b, 0);
    const r: Result = {
      pct: Math.round((sum / n) * 100),
      first: scores.filter((s) => s === 1).length,
      total: n,
    };
    setResult(r);
    onFinish(r);
  };

  const restart = () => {
    stopAll();
    window.clearTimeout(timer.current);
    setIdx(0);
    setWrong([]);
    setSolved(false);
    setScores([]);
    setResult(null);
  };

  if (result) {
    const stars = result.pct >= 80 ? 3 : result.pct >= 50 ? 2 : 1;
    const msg =
      result.pct >= 80
        ? 'Hebat sekali! Kamu sudah paham.'
        : result.pct >= 50
          ? 'Bagus! Terus belajar ya.'
          : 'Tidak apa-apa. Ayo belajar lagi bersama guru.';
    return (
      <div className="page-in mx-auto max-w-2xl space-y-6 rounded-[2rem] border-4 border-kuning-tua bg-white p-8 text-center shadow-xl">
        <p className="text-3xl font-black text-daun-tua md:text-4xl">Permainan Selesai!</p>
        <div className="flex justify-center gap-2">
          {[1, 2, 3].map((i) => (
            <Star key={i} className={`h-14 w-14 ${i <= stars ? 'fill-kuning-tua text-kuning-tua' : 'text-stone-300'}`} />
          ))}
        </div>
        <p className="text-6xl font-black text-air-tua">{result.pct}</p>
        <p className="text-xl font-bold text-stone-600">Nilai</p>
        <p className="text-xl text-stone-700">
          Benar pada percobaan pertama: <b>{result.first}</b> dari <b>{result.total}</b> soal
        </p>
        <p className="text-xl font-bold text-stone-700">{msg}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <BigBtn variant="cream" onClick={restart} icon={<RotateCcw />}>
            ULANGI PERMAINAN
          </BigBtn>
          {onNext && (
            <BigBtn onClick={onNext} icon={<ArrowRight />}>
              SELANJUTNYA
            </BigBtn>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-in space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-xl font-extrabold text-stone-700">
          Soal {idx + 1} dari {n}
        </p>
        <div className="h-4 min-w-[180px] flex-1 overflow-hidden rounded-full bg-white shadow-inner">
          <div className="h-full rounded-full bg-daun transition-all duration-500" style={{ width: `${(idx / n) * 100}%` }} />
        </div>
      </div>

      <div className="space-y-6 rounded-[2rem] border-4 border-white bg-white p-5 shadow-xl md:p-8">
        <Visual stage={stage} />
        <p className="text-center text-3xl font-extrabold leading-snug text-stone-800 md:text-4xl">{stage.prompt}</p>
        <div className="flex justify-center">
          <SpeakerButton sound={{ text: stage.speak }} label="Dengarkan Soal" />
        </div>

        <div className={`grid gap-4 ${stage.options.length > 3 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
          {stage.options.map((o) => {
            const isWrong = wrong.includes(o.id);
            const isRight = !!o.correct;
            let cls = 'border-daun/40 bg-krem text-stone-800 hover:bg-kuning';
            if (solved && isRight) cls = 'border-daun-tua bg-daun text-white';
            else if (isWrong) cls = 'border-stone-300 bg-stone-200 text-stone-500';
            else if (hintOn && isRight) cls = 'border-kuning-tua bg-kuning ring-8 ring-kuning-tua/50';
            return (
              <button
                key={o.id}
                type="button"
                disabled={solved || isWrong}
                onClick={() => pick(o.id, isRight)}
                className={`flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-3xl border-4 p-4 text-center text-2xl font-extrabold transition active:scale-95 disabled:cursor-default ${cls}`}
              >
                {o.img && <img src={o.img} alt="" draggable={false} className="h-24 w-24 object-contain mix-blend-multiply" />}
                {o.emoji && <span className="text-5xl">{o.emoji}</span>}
                <span>{o.label}</span>
                {isWrong && <X className="h-7 w-7" />}
                {solved && isRight && <Check className="h-7 w-7" />}
              </button>
            );
          })}
        </div>

        {solved && (
          <div className="rounded-3xl border-4 border-daun bg-daun/15 p-5 text-center">
            <p className="flex items-center justify-center gap-2 text-3xl font-black text-daun-tua">
              <Check className="h-8 w-8" />
              Hebat! Jawabanmu benar!
            </p>
            {stage.ok && <p className="mt-2 text-xl font-bold text-stone-700">{stage.ok}</p>}
            <div className="mt-4 flex justify-center">
              <BigBtn onClick={next} icon={<ArrowRight />}>
                {idx + 1 < n ? 'LANJUT' : 'LIHAT NILAI'}
              </BigBtn>
            </div>
          </div>
        )}

        {!solved && wrong.length > 0 && (
          <div className="rounded-3xl border-4 border-kuning-tua bg-kuning p-5 text-center">
            <p className="text-3xl font-black text-stone-800">Ayo coba lagi!</p>
            {hintOn && <p className="mt-2 text-xl font-bold text-stone-700">Petunjuk: pilihan yang benar diberi tanda kuning.</p>}
            <div className="mt-4 flex justify-center">
              <BigBtn variant="cream" onClick={() => setWrong([])} icon={<RotateCcw />}>
                COBA LAGI
              </BigBtn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
