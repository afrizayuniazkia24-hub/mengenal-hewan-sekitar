import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Home, Sparkles } from 'lucide-react';
import { GAME1, GAME2, GAME3, GAME4, GAME5, type Result, type Results } from './lib/data';
import { stopAll } from './lib/audio';
import { BigBtn } from './components/ui';
import {
  GerakPage,
  HomePage,
  MakananPage,
  NamaPage,
  PetunjukPage,
  RawatPage,
  TempatPage,
  TubuhPage,
  TujuanPage,
} from './components/Pages';
import { Quiz } from './components/Quiz';
import { LKPDPage, LKPDPrint, PenilaianPage } from './components/Assessment';

type Screen =
  | 'home'
  | 'petunjuk'
  | 'tujuan'
  | 'nama'
  | 'game1'
  | 'tubuh'
  | 'makanan'
  | 'game2'
  | 'gerak'
  | 'game3'
  | 'tempat'
  | 'game4'
  | 'rawat'
  | 'game5'
  | 'nilai'
  | 'lkpd';

interface Step {
  id: Screen;
  title: string;
  noFooter?: boolean;
}

const STEPS: Step[] = [
  { id: 'tujuan', title: 'Tujuan Pembelajaran' },
  { id: 'nama', title: 'Materi 1: Mengenal Nama Hewan' },
  { id: 'game1', title: 'Permainan 1: Tebak Nama Hewan', noFooter: true },
  { id: 'tubuh', title: 'Materi 2: Bagian Tubuh Hewan' },
  { id: 'makanan', title: 'Materi 3: Apa Makanan Hewan?' },
  { id: 'game2', title: 'Permainan 2: Pilih Makanan Hewan', noFooter: true },
  { id: 'gerak', title: 'Materi 4: Cara Hewan Bergerak' },
  { id: 'game3', title: 'Permainan 3: Bagaimana Hewan Bergerak?', noFooter: true },
  { id: 'tempat', title: 'Materi 5: Tempat Hidup Hewan' },
  { id: 'game4', title: 'Permainan 4: Di Mana Hewan Hidup?', noFooter: true },
  { id: 'rawat', title: 'Materi 6: Cara Merawat Hewan' },
  { id: 'game5', title: 'Permainan 5: Sayangi Hewan', noFooter: true },
  { id: 'nilai', title: 'Penilaian' },
  { id: 'lkpd', title: 'LKPD: Ayo Kenali Hewan!' },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [results, setResults] = useState<Results>({});
  const [completed, setCompleted] = useState<string[]>([]);
  const [motion, setMotion] = useState(true);

  const idx = STEPS.findIndex((s) => s.id === screen);
  const step = idx >= 0 ? STEPS[idx] : null;
  const title = step ? step.title : 'Petunjuk';
  const doneCount = STEPS.filter((s) => completed.includes(s.id)).length;

  useEffect(() => {
    stopAll();
    window.scrollTo(0, 0);
  }, [screen]);

  const markDone = (id: string) => setCompleted((c) => (c.includes(id) ? c : [...c, id]));

  const finish = (id: string, r: Result) => {
    setResults((p) => ({ ...p, [id]: r }));
    markDone(id);
  };

  const goNext = () => {
    if (!step) return;
    markDone(step.id);
    if (idx + 1 < STEPS.length) setScreen(STEPS[idx + 1].id);
  };

  const goBack = () => {
    if (idx > 0) setScreen(STEPS[idx - 1].id);
    else setScreen('home');
  };

  const goHome = () => setScreen('home');

  const renderScreen = (): ReactNode => {
    switch (screen) {
      case 'home':
        return <HomePage onStart={() => setScreen('tujuan')} onPetunjuk={() => setScreen('petunjuk')} />;
      case 'petunjuk':
        return <PetunjukPage onStart={() => setScreen('tujuan')} />;
      case 'tujuan':
        return <TujuanPage />;
      case 'nama':
        return <NamaPage />;
      case 'game1':
        return <Quiz def={GAME1} onFinish={(r) => finish('game1', r)} onNext={goNext} />;
      case 'tubuh':
        return <TubuhPage onFinish={(r) => finish('tubuh', r)} />;
      case 'makanan':
        return <MakananPage />;
      case 'game2':
        return <Quiz def={GAME2} onFinish={(r) => finish('game2', r)} onNext={goNext} />;
      case 'gerak':
        return <GerakPage />;
      case 'game3':
        return <Quiz def={GAME3} onFinish={(r) => finish('game3', r)} onNext={goNext} />;
      case 'tempat':
        return <TempatPage />;
      case 'game4':
        return <Quiz def={GAME4} onFinish={(r) => finish('game4', r)} onNext={goNext} />;
      case 'rawat':
        return <RawatPage />;
      case 'game5':
        return <Quiz def={GAME5} onFinish={(r) => finish('game5', r)} onNext={goNext} />;
      case 'nilai':
        return <PenilaianPage results={results} />;
      case 'lkpd':
        return <LKPDPage />;
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-langit/50 via-krem to-krem font-sans text-stone-800 ${motion ? '' : 'reduce-motion'}`}
    >
      <div className="print:hidden">
        {screen !== 'home' && (
          <header className="sticky top-0 z-30 border-b-4 border-daun/40 bg-krem/95 shadow-md backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
              <BigBtn variant="cream" onClick={goBack} icon={<ArrowLeft />} className="min-h-[56px] px-4 text-base">
                KEMBALI
              </BigBtn>
              <div className="min-w-0 flex-1">
                {step && (
                  <p className="text-sm font-extrabold text-air-tua">
                    Bagian {idx + 1} dari {STEPS.length}
                  </p>
                )}
                <h1 className="truncate text-lg font-black text-daun-tua md:text-2xl">{title}</h1>
              </div>
              <BigBtn variant="blue" onClick={goHome} icon={<Home />} className="min-h-[56px] px-4 text-base">
                BERANDA
              </BigBtn>
            </div>
            {step && (
              <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 pb-3">
                <div className="flex flex-1 gap-1">
                  {STEPS.map((s, i) => (
                    <span
                      key={s.id}
                      title={s.title}
                      className={`h-3 flex-1 rounded-full ${completed.includes(s.id) ? 'bg-daun-tua' : i === idx ? 'bg-kuning-tua' : 'bg-white'}`}
                    />
                  ))}
                </div>
                <span className="whitespace-nowrap text-sm font-bold text-stone-700">
                  {doneCount}/{STEPS.length} selesai
                </span>
                <button
                  type="button"
                  onClick={() => setMotion((m) => !m)}
                  className="whitespace-nowrap rounded-full border-2 border-daun bg-white px-3 py-1 text-sm font-bold text-daun-tua"
                >
                  {motion ? 'Animasi: Aktif' : 'Animasi: Mati'}
                </button>
              </div>
            )}
          </header>
        )}

        <main key={screen} className="page-in mx-auto max-w-5xl px-4 py-6">
          {renderScreen()}
        </main>

        {step && !step.noFooter && idx < STEPS.length - 1 && (
          <nav className="mx-auto flex max-w-5xl justify-end px-4 pb-10">
            <BigBtn onClick={goNext} icon={<ArrowRight />}>
              SELANJUTNYA
            </BigBtn>
          </nav>
        )}

        {screen === 'home' && (
          <button
            type="button"
            onClick={() => setMotion((m) => !m)}
            className="fixed bottom-3 left-3 flex items-center gap-2 rounded-full border-2 border-daun bg-white px-3 py-2 text-sm font-bold text-daun-tua shadow"
          >
            <Sparkles className="h-4 w-4" />
            {motion ? 'Animasi: Aktif' : 'Animasi: Mati'}
          </button>
        )}
      </div>

      <LKPDPrint />
    </div>
  );
}
