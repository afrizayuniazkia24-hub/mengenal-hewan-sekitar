import { useState, type ReactNode } from 'react';
import { HelpCircle, Play, Square, Volume2 } from 'lucide-react';
import {
  ANIMALS,
  FOOD,
  FOOD_PAIRS,
  GOALS,
  PARTS,
  TUBUH_QUIZ,
  animal,
  type AnimalKey,
  type Part,
  type PartAnimal,
  type Result,
} from '../lib/data';
import { playSound, speak, stopAll } from '../lib/audio';
import { AnimalImg, BigBtn, PageHeader, SpeakerButton } from './ui';
import { Quiz } from './Quiz';

const SAPAAN = 'Halo, anak-anak! Hari ini kita akan belajar mengenal berbagai hewan. Yuk, belajar bersama!';
const PETUNJUK_TEXT =
  'Petunjuk. Ketuk tombol besar untuk memilih. Ketuk tombol speaker untuk mendengar suara. Tekan Selanjutnya untuk maju. Tekan Kembali untuk kembali. Tekan Beranda untuk ke halaman awal. Kamu boleh duduk saat belajar. Guru juga boleh membantu menekan tombol.';

// ---------- Beranda ----------
export function HomePage({ onStart, onPetunjuk }: { onStart: () => void; onPetunjuk: () => void }) {
  return (
    <div className="relative min-h-[calc(100vh-3rem)] overflow-hidden rounded-[2.5rem] border-4 border-white bg-gradient-to-b from-langit via-sky-100 to-krem shadow-xl">
      <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-kuning-tua shadow-[0_0_0_12px_rgba(255,243,176,0.8)]" />
      <div className="anim-cloud absolute top-10 h-10 w-32 rounded-full bg-white/90" style={{ animationDelay: '-10s' }} />
      <div className="anim-cloud absolute top-28 h-8 w-24 rounded-full bg-white/80" style={{ animationDelay: '-35s' }} />
      <div className="absolute -bottom-24 -left-16 h-64 w-[130%] rounded-[50%] bg-daun" />
      <div className="absolute -bottom-32 -right-20 h-72 w-[90%] rounded-[50%] bg-daun-tua/40" />
      <div className="absolute bottom-16 right-8 h-14 w-44 rounded-[50%] bg-air shadow-inner" />

      <div className="relative z-10 flex flex-col items-center px-4 pt-8 text-center">
        <p className="rounded-full bg-white/85 px-5 py-2 text-lg font-extrabold text-air-tua">
          🌿 Petualangan Seru Mengenal Hewan 🌿
        </p>
        <h1 className="mt-4 text-4xl font-black leading-tight text-daun-tua drop-shadow-sm md:text-6xl">
          MENGENAL HEWAN
          <br />
          DI SEKITAR KITA
        </h1>
      </div>

      <div className="relative z-10 mx-auto mt-8 grid max-w-3xl grid-cols-4 items-end gap-3 px-4 md:grid-cols-7">
        {ANIMALS.map((a, i) => (
          <div key={a.key} className="anim-float flex flex-col items-center" style={{ animationDelay: `${i * 0.3}s` }}>
            <AnimalImg src={a.img} emoji={a.emoji} alt={a.name} className="h-20 w-20 md:h-28 md:w-28" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto mt-10 flex max-w-md flex-col gap-4 px-4 pb-20">
        <BigBtn onClick={onStart} icon={<Play />} className="w-full">
          MULAI BELAJAR
        </BigBtn>
        <BigBtn variant="blue" onClick={onPetunjuk} icon={<HelpCircle />} className="w-full">
          PETUNJUK
        </BigBtn>
        <div className="flex justify-center">
          <SpeakerButton sound={{ text: SAPAAN }} label="Dengarkan Sapaan" />
        </div>
      </div>
    </div>
  );
}

// ---------- Petunjuk ----------
export function PetunjukPage({ onStart }: { onStart: () => void }) {
  const rows = [
    { icon: '👆', text: 'Ketuk tombol besar untuk memilih jawaban.' },
    { icon: '🔊', text: 'Ketuk tombol speaker untuk mendengar suara.' },
    { icon: '➡️', text: 'Tekan SELANJUTNYA untuk maju.' },
    { icon: '⬅️', text: 'Tekan KEMBALI untuk kembali.' },
    { icon: '🏠', text: 'Tekan BERANDA untuk ke halaman awal.' },
    { icon: '🪑', text: 'Semua kegiatan bisa dilakukan sambil duduk.' },
    { icon: '🧑‍🏫', text: 'Guru boleh membantu menekan tombol.' },
  ];
  return (
    <div className="page-in space-y-6">
      <PageHeader title="PETUNJUK" subtitle="Cara belajar dengan media ini" speak={PETUNJUK_TEXT} />
      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.text} className="flex items-center gap-4 rounded-3xl border-4 border-white bg-white p-4 shadow">
            <span className="text-4xl">{r.icon}</span>
            <p className="text-xl font-bold text-stone-700">{r.text}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <BigBtn onClick={onStart} icon={<Play />}>
          MULAI BELAJAR
        </BigBtn>
      </div>
    </div>
  );
}

// ---------- Tujuan ----------
export function TujuanPage() {
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Tujuan Pembelajaran"
        subtitle="Setelah belajar, kamu dapat:"
        speak="Tujuan pembelajaran. Setelah belajar, kamu dapat mengikuti enam tujuan berikut. Ketuk speaker untuk mendengar setiap tujuan."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {GOALS.map((g, i) => (
          <div key={g.text} className="flex items-center gap-4 rounded-3xl border-4 border-white bg-white p-4 shadow-lg">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-kuning">
              {g.animal ? (
                <AnimalImg src={animal(g.animal).img} emoji={animal(g.animal).emoji} alt="" className="h-20 w-20" />
              ) : (
                <span className="text-5xl">{g.emoji}</span>
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-air-tua">TUJUAN {i + 1}</p>
              <p className="text-xl font-bold leading-snug text-stone-800 md:text-2xl">{g.text}</p>
            </div>
            <SpeakerButton sound={{ text: `Tujuan ${i + 1}. ${g.text}` }} label="Dengarkan" iconOnly className="shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Materi 1: Nama Hewan ----------
export function NamaPage() {
  const [sel, setSel] = useState<AnimalKey | null>(null);
  const a = sel ? animal(sel) : null;

  const choose = (k: AnimalKey) => {
    const b = animal(k);
    stopAll();
    setSel(k);
    playSound(b.sound);
  };

  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Mengenal Nama Hewan"
        subtitle="Ketuk gambar hewan untuk mendengar namanya dan suaranya."
        speak="Mengenal nama hewan. Ketuk gambar hewan untuk mendengar namanya dan suaranya."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {ANIMALS.map((b) => {
          const on = sel === b.key;
          return (
            <button
              key={b.key}
              type="button"
              onClick={() => choose(b.key)}
              className={`flex flex-col items-center gap-2 rounded-3xl border-4 bg-white p-3 shadow-lg transition active:scale-95 ${on ? 'border-kuning-tua bg-kuning' : 'border-white'}`}
            >
              <AnimalImg src={b.img} emoji={b.emoji} alt={b.name} className="h-28 w-28 md:h-32 md:w-32" />
              <span className="text-2xl font-black text-stone-800">{b.name}</span>
            </button>
          );
        })}
      </div>

      {a ? (
        <div className="flex flex-col items-center gap-5 rounded-[2rem] border-4 border-white bg-white p-6 shadow-xl md:flex-row md:justify-center">
          <AnimalImg src={a.img} emoji={a.emoji} alt={a.name} className="h-56 w-56 md:h-72 md:w-72" />
          <div className="flex flex-col items-center gap-4">
            <p className="text-6xl font-black text-daun-tua">{a.name.toUpperCase()}</p>
            <BigBtn variant="blue" onClick={() => { stopAll(); speak(a.name); }} icon={<Volume2 />}>
              SEBUT NAMA
            </BigBtn>
            <BigBtn variant="green" onClick={() => { stopAll(); playSound(a.sound); }} icon={<Volume2 />}>
              DENGAR SUARA
            </BigBtn>
            <BigBtn variant="cream" onClick={stopAll} icon={<Square />}>
              BERHENTI
            </BigBtn>
          </div>
        </div>
      ) : (
        <p className="rounded-3xl bg-white/80 p-6 text-center text-2xl font-bold text-stone-600">
          Ketuk salah satu gambar hewan di atas.
        </p>
      )}
    </div>
  );
}

// ---------- Materi 2: Bagian Tubuh ----------
const PART_KEYS: PartAnimal[] = ['kucing', 'ayam', 'burung', 'ikan'];

export function TubuhPage({ onFinish }: { onFinish: (r: Result) => void }) {
  const [mode, setMode] = useState<'belajar' | 'tunjuk'>('belajar');
  const [key, setKey] = useState<PartAnimal>('kucing');
  const [sel, setSel] = useState<number | null>(null);
  const a = animal(key);
  const parts = PARTS[key];
  const part = parts.find((p) => p.n === sel) ?? null;

  const changeAnimal = (k: PartAnimal) => {
    stopAll();
    setKey(k);
    setSel(null);
  };

  const pickPart = (p: Part) => {
    stopAll();
    setSel(p.n);
    speak(p.say);
  };

  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Bagian Tubuh Hewan"
        subtitle="Ketuk tanda angka pada gambar atau tombol bagian tubuh."
        speak="Bagian tubuh hewan. Ketuk tanda angka pada gambar untuk mendengar nama bagian tubuh hewan."
      />

      <div className="flex flex-wrap justify-center gap-3">
        <BigBtn variant={mode === 'belajar' ? 'green' : 'cream'} onClick={() => { stopAll(); setMode('belajar'); }}>
          BELAJAR
        </BigBtn>
        <BigBtn variant={mode === 'tunjuk' ? 'green' : 'cream'} onClick={() => { stopAll(); setMode('tunjuk'); }}>
          LATIHAN TUNJUK
        </BigBtn>
      </div>

      {mode === 'belajar' ? (
        <>
          <div className="flex flex-wrap justify-center gap-3">
            {PART_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => changeAnimal(k)}
                className={`min-h-[60px] rounded-3xl border-4 px-5 text-lg font-extrabold transition active:scale-95 ${key === k ? 'border-kuning-tua bg-kuning text-stone-900' : 'border-white bg-white text-daun-tua'}`}
              >
                {animal(k).name}
              </button>
            ))}
          </div>

          <div className="grid items-start gap-6 md:grid-cols-2">
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <img src={a.img} alt={a.name} draggable={false} className="absolute inset-0 h-full w-full object-contain mix-blend-multiply" />
              {parts.map((p) => (
                <button
                  key={p.n}
                  type="button"
                  onClick={() => pickPart(p)}
                  aria-label={`${p.n}. ${p.label}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white text-xl font-black shadow-lg transition md:h-12 md:w-12 ${sel === p.n ? 'anim-pulse scale-110 bg-daun-tua text-white' : 'bg-kuning-tua text-stone-900'}`}
                >
                  {p.n}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {parts.map((p) => (
                  <button
                    key={p.n}
                    type="button"
                    onClick={() => pickPart(p)}
                    className={`min-h-[72px] rounded-3xl border-4 px-3 text-xl font-extrabold transition active:scale-95 ${sel === p.n ? 'border-daun-tua bg-daun text-white' : 'border-white bg-white text-stone-800'}`}
                  >
                    {p.n}. {p.label}
                  </button>
                ))}
              </div>
              <div className="rounded-3xl border-4 border-kuning-tua bg-kuning p-5 shadow">
                {part ? (
                  <>
                    <p className="text-sm font-extrabold text-stone-600">BAGIAN YANG DIPILIH</p>
                    <p className="text-4xl font-black text-daun-tua">{part.label}</p>
                    <p className="mt-2 text-xl font-semibold text-stone-800">{part.say}</p>
                    <div className="mt-3">
                      <SpeakerButton sound={{ text: part.say }} label="Dengarkan" />
                    </div>
                  </>
                ) : (
                  <p className="text-xl font-bold text-stone-700">Ketuk salah satu bagian tubuh hewan.</p>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <Quiz def={TUBUH_QUIZ} onFinish={onFinish} />
      )}
    </div>
  );
}

// ---------- Materi 3: Makanan ----------
export function MakananPage() {
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Apa Makanan Hewan?"
        subtitle="Ketuk gambar makanan untuk mendengar makanan hewan."
        speak="Apa makanan hewan? Ketuk gambar makanan untuk mendengar penjelasannya."
      />
      <div className="space-y-4">
        {FOOD_PAIRS.map((row) => {
          const a = animal(row.animal);
          return (
            <div key={row.animal} className="flex flex-col gap-4 rounded-[2rem] border-4 border-white bg-white p-4 shadow-lg md:flex-row md:items-center">
              <div className="flex items-center gap-3 md:w-56">
                <AnimalImg src={a.img} emoji={a.emoji} alt={a.name} className="h-24 w-24 shrink-0" />
                <span className="text-2xl font-black text-stone-800">{a.name}</span>
              </div>
              <span className="hidden text-3xl text-daun md:block">➜</span>
              <div className="flex flex-1 flex-wrap gap-3">
                {row.foods.map((f) => (
                  <button
                    key={f.food}
                    type="button"
                    onClick={() => { stopAll(); speak(f.say); }}
                    className="flex min-h-[110px] min-w-[130px] flex-col items-center justify-center gap-1 rounded-3xl border-4 border-daun/40 bg-krem p-3 transition active:scale-95"
                  >
                    <span className="text-5xl">{FOOD[f.food].emoji}</span>
                    <span className="text-lg font-extrabold text-stone-800">{FOOD[f.food].label}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Kotak kegiatan berbentuk pemandangan ----------
function SceneSection({
  title,
  speakText,
  bg,
  children,
}: {
  title: string;
  speakText: string;
  bg: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-lg">
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
        <h3 className="text-2xl font-black text-daun-tua md:text-3xl">{title}</h3>
        <SpeakerButton sound={{ text: speakText }} label="Dengarkan Penjelasan" />
      </div>
      <div className={`relative h-72 overflow-hidden md:h-80 ${bg}`}>{children}</div>
    </section>
  );
}

// ---------- Materi 4: Cara Bergerak ----------
export function GerakPage() {
  const darat: AnimalKey[] = ['kucing', 'ayam', 'sapi', 'kelinci'];
  const burung = animal('burung');
  const ikan = animal('ikan');
  const bebek = animal('bebek');
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Cara Hewan Bergerak"
        subtitle="Ada tiga kelompok: berjalan, terbang, dan berenang."
        speak="Cara hewan bergerak. Ada tiga kelompok. Hewan yang berjalan di darat, hewan yang terbang di udara, dan hewan yang berenang di air."
      />

      <SceneSection
        title="1. Berjalan di Darat"
        speakText="Hewan ini bergerak dengan berjalan menggunakan kaki."
        bg="bg-gradient-to-b from-langit to-kuning"
      >
        <div className="absolute inset-x-0 bottom-0 h-16 bg-daun" />
        <div className="absolute inset-x-0 bottom-10 flex items-end justify-around px-2">
          {darat.map((k, i) => {
            const a = animal(k);
            return (
              <div key={k} className="anim-walk" style={{ animationDelay: `${i * 0.25}s` }}>
                <AnimalImg src={a.img} emoji={a.emoji} alt={a.name} className="h-28 w-28 md:h-40 md:w-40" />
              </div>
            );
          })}
        </div>
      </SceneSection>

      <SceneSection
        title="2. Terbang di Udara"
        speakText="Burung dapat terbang menggunakan sayap."
        bg="bg-gradient-to-b from-air to-langit"
      >
        <div className="anim-cloud absolute top-6 h-10 w-32 rounded-full bg-white" />
        <div className="anim-cloud absolute top-28 h-8 w-24 rounded-full bg-white/90" style={{ animationDelay: '-25s' }} />
        <div className="anim-fly absolute left-[12%] top-[18%]">
          <AnimalImg src={burung.img} emoji={burung.emoji} alt={burung.name} className="anim-flap h-32 w-32 md:h-44 md:w-44" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-daun" />
      </SceneSection>

      <SceneSection
        title="3. Berenang di Air"
        speakText="Ikan berenang menggunakan sirip. Bebek dapat berenang menggunakan kakinya yang berselaput."
        bg="bg-gradient-to-b from-langit to-air"
      >
        <div className="absolute inset-x-0 bottom-0 h-2/5 rounded-t-[3rem] bg-air-tua/70" />
        <div className="anim-swim absolute bottom-[32%] left-[10%]">
          <AnimalImg src={ikan.img} emoji={ikan.emoji} alt={ikan.name} className="h-24 w-24 md:h-36 md:w-36" />
        </div>
        <div className="anim-float absolute bottom-[22%] right-[10%]">
          <AnimalImg src={bebek.img} emoji={bebek.emoji} alt={bebek.name} className="h-28 w-28 md:h-40 md:w-40" />
        </div>
      </SceneSection>
    </div>
  );
}

// ---------- Materi 5: Tempat Hidup ----------
export function TempatPage() {
  const darat: AnimalKey[] = ['kucing', 'ayam', 'sapi', 'kelinci'];
  const burung = animal('burung');
  const ikan = animal('ikan');
  const bebek = animal('bebek');
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Tempat Hidup Hewan"
        subtitle="Hewan hidup di darat, di pohon, dan di air."
        speak="Tempat hidup hewan. Ketuk speaker pada setiap gambar untuk mendengar penjelasannya."
      />

      <SceneSection
        title="1. Darat (Kebun dan Halaman Rumah)"
        speakText="Kucing, ayam, sapi, dan kelinci dapat hidup di darat."
        bg="bg-gradient-to-b from-langit to-kuning"
      >
        <span className="absolute left-6 top-4 text-5xl">☀️</span>
        <span className="absolute right-6 top-8 text-4xl">🌻</span>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-daun" />
        <div className="absolute inset-x-0 bottom-8 flex items-end justify-around px-2">
          {darat.map((k) => {
            const a = animal(k);
            return <AnimalImg key={k} src={a.img} emoji={a.emoji} alt={a.name} className="h-24 w-24 md:h-36 md:w-36" />;
          })}
        </div>
      </SceneSection>

      <SceneSection
        title="2. Pohon (Bertengger dan Bersarang)"
        speakText="Burung dapat bertengger dan bersarang di pohon atau tempat lain yang sesuai."
        bg="bg-gradient-to-b from-langit to-sky-100"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[9rem] leading-none">🌳</div>
        <div className="anim-float absolute left-[12%] top-[10%]">
          <AnimalImg src={burung.img} emoji={burung.emoji} alt={burung.name} className="h-28 w-28 md:h-40 md:w-40" />
        </div>
        <span className="absolute right-[18%] top-[45%] text-5xl">🪺</span>
      </SceneSection>

      <SceneSection
        title="3. Air (Kolam dan Sungai)"
        speakText="Ikan hidup di air. Bebek dapat hidup di sekitar perairan dan juga berjalan di darat."
        bg="bg-gradient-to-b from-langit to-air"
      >
        <div className="absolute inset-x-0 bottom-0 h-2/5 rounded-t-[3rem] bg-air-tua/70" />
        <div className="anim-swim absolute bottom-[32%] left-[12%]">
          <AnimalImg src={ikan.img} emoji={ikan.emoji} alt={ikan.name} className="h-24 w-24 md:h-36 md:w-36" />
        </div>
        <div className="anim-float absolute bottom-[22%] right-[12%]">
          <AnimalImg src={bebek.img} emoji={bebek.emoji} alt={bebek.name} className="h-28 w-28 md:h-40 md:w-40" />
        </div>
      </SceneSection>
    </div>
  );
}

// ---------- Materi 6: Cara Merawat ----------
const BAIK = [
  { emoji: '🥣', label: 'Memberi makan hewan' },
  { emoji: '💧', label: 'Memberi minum hewan' },
  { emoji: '🧹', label: 'Membersihkan kandang' },
  { emoji: '🤗', label: 'Menyayangi hewan' },
  { emoji: '🕊️', label: 'Tidak menyakiti hewan' },
];
const TIDAK_BAIK = [
  { emoji: '👊', label: 'Memukul hewan' },
  { emoji: '😾', label: 'Mengganggu hewan' },
  { emoji: '🚫', label: 'Tidak memberi makan' },
  { emoji: '🗑️', label: 'Membiarkan kandang kotor' },
];

export function RawatPage() {
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Cara Merawat Hewan"
        subtitle="Ketuk gambar perilaku untuk mendengar penjelasannya."
        speak="Cara merawat hewan. Perilaku yang baik membuat hewan senang. Ketuk gambar untuk mendengar penjelasannya."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-[2rem] border-4 border-white bg-white p-4 shadow-lg">
          <p className="rounded-2xl bg-daun-tua px-4 py-3 text-center text-2xl font-black text-white">✔ PERILAKU BAIK</p>
          {BAIK.map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => { stopAll(); speak(`${b.label}. Ini perilaku baik.`); }}
              className="flex w-full min-h-[88px] items-center gap-4 rounded-3xl border-4 border-daun/40 bg-krem px-4 py-3 text-left transition active:scale-95"
            >
              <span className="text-4xl">{b.emoji}</span>
              <span className="text-xl font-extrabold text-stone-800">{b.label}</span>
            </button>
          ))}
        </div>
        <div className="space-y-3 rounded-[2rem] border-4 border-white bg-white p-4 shadow-lg">
          <p className="rounded-2xl bg-orange-500 px-4 py-3 text-center text-2xl font-black text-white">✖ PERILAKU TIDAK BAIK</p>
          {TIDAK_BAIK.map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => { stopAll(); speak(`${b.label}. Ini perilaku tidak baik.`); }}
              className="flex w-full min-h-[88px] items-center gap-4 rounded-3xl border-4 border-orange-200 bg-orange-50 px-4 py-3 text-left transition active:scale-95"
            >
              <span className="text-4xl">{b.emoji}</span>
              <span className="text-xl font-extrabold text-stone-800">{b.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
