import { useState } from 'react';
import { Check, Printer, RotateCcw, Send, Star, X } from 'lucide-react';
import { animal, type Result, type Results } from '../lib/data';
import { playSfx } from '../lib/audio';
import { BigBtn, PageHeader } from './ui';

// ---------- Penilaian ----------
const ABILITIES = [
  { key: 'game1', title: 'Mengenal nama hewan', icon: '🏷️' },
  { key: 'tubuh', title: 'Mengenal bagian tubuh hewan', icon: '🧩' },
  { key: 'game2', title: 'Mencocokkan hewan dengan makanannya', icon: '🍽️' },
  { key: 'game3', title: 'Mengelompokkan hewan berdasarkan cara bergerak', icon: '🐾' },
  { key: 'game5', title: 'Memilih cara merawat hewan dengan baik', icon: '💚' },
];

const EXTRA = { key: 'game4', title: 'Latihan tambahan: tempat hidup hewan', icon: '🌳' };

function levelOf(r: Result | undefined): { text: string; stars: number } {
  if (!r) return { text: 'Belum dikerjakan', stars: 0 };
  if (r.pct >= 80) return { text: 'Sangat baik', stars: 3 };
  if (r.pct >= 50) return { text: 'Baik', stars: 2 };
  return { text: 'Perlu bimbingan guru', stars: 1 };
}

function AbilityCard({ title, icon, r }: { title: string; icon: string; r: Result | undefined }) {
  const lv = levelOf(r);
  return (
    <div className="flex flex-col gap-3 rounded-[2rem] border-4 border-white bg-white p-5 shadow-lg">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{icon}</span>
        <p className="text-xl font-extrabold leading-snug text-stone-800">{title}</p>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-5xl font-black text-air-tua">{r ? r.pct : '-'}</p>
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <Star key={i} className={`h-8 w-8 ${i <= lv.stars ? 'fill-kuning-tua text-kuning-tua' : 'text-stone-300'}`} />
          ))}
        </div>
      </div>
      <p className="text-lg font-bold text-daun-tua">{lv.text}</p>
      {r && (
        <p className="text-base text-stone-600">
          Benar pada percobaan pertama: {r.first} dari {r.total} soal
        </p>
      )}
    </div>
  );
}

export function PenilaianPage({ results }: { results: Results }) {
  const doneList = ABILITIES.map((a) => results[a.key]).filter((x): x is Result => !!x);
  const avg = doneList.length ? Math.round(doneList.reduce((s, r) => s + r.pct, 0) / doneList.length) : null;
  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="Hasil Penilaian"
        subtitle="Hasil setiap kegiatan ditampilkan terpisah."
        speak="Penilaian. Ini hasil belajarmu untuk setiap kegiatan."
      />

      <div className="rounded-[2rem] border-4 border-kuning-tua bg-kuning p-5 text-center shadow-lg">
        <p className="text-lg font-extrabold text-stone-700">Rata-rata kegiatan yang sudah dikerjakan</p>
        <p className="text-6xl font-black text-daun-tua">{avg ?? '-'}</p>
        <p className="text-base font-semibold text-stone-700">
          {doneList.length} dari {ABILITIES.length} kemampuan utama sudah dinilai
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {ABILITIES.map((a) => (
          <AbilityCard key={a.key} title={a.title} icon={a.icon} r={results[a.key]} />
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-xl font-extrabold text-stone-700">Tambahan</p>
        <AbilityCard title={EXTRA.title} icon={EXTRA.icon} r={results[EXTRA.key]} />
      </div>

      <div className="rounded-3xl border-4 border-white bg-white/90 p-5 text-lg font-semibold text-stone-700 shadow">
        Penilaian ini mengukur pemahaman, bukan kecepatan menekan tombol atau kemampuan gerak. Jawaban dengan lisan,
        menunjuk, tatapan mata, atau dibantu guru tetap dapat dinilai.
      </div>
    </div>
  );
}

// ---------- LKPD Digital ----------
interface LOpt {
  id: string;
  label: string;
  emoji?: string;
  correct?: boolean;
}
interface LItem {
  id: string;
  img?: string;
  prompt: string;
  options: LOpt[];
}
interface LAct {
  title: string;
  instruction: string;
  items: LItem[];
}

const ACTS: LAct[] = [
  {
    title: 'Mengenal Nama Hewan',
    instruction: 'Lihat gambar hewan. Pilih nama hewan yang benar.',
    items: [
      { id: '1a', img: animal('sapi').img, prompt: 'Ini hewan apa?', options: [{ id: 'a', label: 'Kelinci' }, { id: 'b', label: 'Sapi', correct: true }, { id: 'c', label: 'Bebek' }] },
      { id: '1b', img: animal('ikan').img, prompt: 'Ini hewan apa?', options: [{ id: 'a', label: 'Ayam' }, { id: 'b', label: 'Ikan', correct: true }, { id: 'c', label: 'Kucing' }] },
      { id: '1c', img: animal('kelinci').img, prompt: 'Ini hewan apa?', options: [{ id: 'a', label: 'Burung' }, { id: 'b', label: 'Kelinci', correct: true }, { id: 'c', label: 'Sapi' }] },
    ],
  },
  {
    title: 'Mengenal Makanan Hewan',
    instruction: 'Pilih makanan yang sesuai untuk setiap hewan.',
    items: [
      { id: '2a', img: animal('kucing').img, prompt: 'Kucing makan apa?', options: [{ id: 'a', label: 'Wortel', emoji: '🥕' }, { id: 'b', label: 'Ikan', emoji: '🐟', correct: true }, { id: 'c', label: 'Rumput', emoji: '🌿' }] },
      { id: '2b', img: animal('sapi').img, prompt: 'Sapi makan apa?', options: [{ id: 'a', label: 'Ikan', emoji: '🐟' }, { id: 'b', label: 'Rumput', emoji: '🌿', correct: true }, { id: 'c', label: 'Buah', emoji: '🍎' }] },
      { id: '2c', img: animal('ikan').img, prompt: 'Ikan makan apa?', options: [{ id: 'a', label: 'Rumput', emoji: '🌿' }, { id: 'b', label: 'Pelet ikan', emoji: '🥣', correct: true }, { id: 'c', label: 'Biji-bijian', emoji: '🌾' }] },
    ],
  },
  {
    title: 'Cara Hewan Bergerak',
    instruction: 'Pilih cara setiap hewan bergerak: terbang, berenang, atau berjalan.',
    items: [
      { id: '3a', img: animal('burung').img, prompt: 'Burung bergerak dengan?', options: [{ id: 'a', label: 'Berjalan', emoji: '🐾' }, { id: 'b', label: 'Berenang', emoji: '🏊' }, { id: 'c', label: 'Terbang', emoji: '🕊️', correct: true }] },
      { id: '3b', img: animal('ikan').img, prompt: 'Ikan bergerak dengan?', options: [{ id: 'a', label: 'Terbang', emoji: '🕊️' }, { id: 'b', label: 'Berenang', emoji: '🏊', correct: true }, { id: 'c', label: 'Berjalan', emoji: '🐾' }] },
      { id: '3c', img: animal('kucing').img, prompt: 'Kucing bergerak dengan?', options: [{ id: 'a', label: 'Berenang', emoji: '🏊' }, { id: 'b', label: 'Terbang', emoji: '🕊️' }, { id: 'c', label: 'Berjalan', emoji: '🐾', correct: true }] },
    ],
  },
  {
    title: 'Tempat Hidup Hewan',
    instruction: 'Pilih lingkungan tempat hidup setiap hewan.',
    items: [
      { id: '4a', img: animal('ikan').img, prompt: 'Ikan hidup di?', options: [{ id: 'a', label: 'Darat', emoji: '🏡' }, { id: 'b', label: 'Air', emoji: '💧', correct: true }, { id: 'c', label: 'Pohon', emoji: '🌳' }] },
      { id: '4b', img: animal('burung').img, prompt: 'Burung hidup di?', options: [{ id: 'a', label: 'Darat', emoji: '🏡' }, { id: 'b', label: 'Air', emoji: '💧' }, { id: 'c', label: 'Pohon', emoji: '🌳', correct: true }] },
      { id: '4c', img: animal('sapi').img, prompt: 'Sapi hidup di?', options: [{ id: 'a', label: 'Darat', emoji: '🏡', correct: true }, { id: 'b', label: 'Air', emoji: '💧' }, { id: 'c', label: 'Pohon', emoji: '🌳' }] },
    ],
  },
  {
    title: 'Menyayangi Hewan',
    instruction: 'Pilih gambar yang menunjukkan cara merawat hewan dengan baik.',
    items: [
      { id: '5a', prompt: 'Mana cara merawat hewan dengan baik?', options: [{ id: 'a', label: 'Memberi makan hewan', emoji: '🥣', correct: true }, { id: 'b', label: 'Memukul hewan', emoji: '👊' }] },
      { id: '5b', prompt: 'Mana cara menyayangi hewan?', options: [{ id: 'a', label: 'Membersihkan kandang', emoji: '🧹', correct: true }, { id: 'b', label: 'Membiarkan kandang kotor', emoji: '🗑️' }] },
    ],
  },
];

const FIELDS: { key: 'nama' | 'kelas' | 'tanggal'; label: string }[] = [
  { key: 'nama', label: 'Nama' },
  { key: 'kelas', label: 'Kelas' },
  { key: 'tanggal', label: 'Tanggal' },
];

export function LKPDPage() {
  const [ident, setIdent] = useState({ nama: '', kelas: '', tanggal: '' });
  const [ans, setAns] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const choose = (itemId: string, optId: string) => {
    if (sent) return;
    setAns((p) => ({ ...p, [itemId]: optId }));
    playSfx('klik');
  };

  const isCorrect = (it: LItem) => {
    const chosen = ans[it.id];
    return !!chosen && !!it.options.find((o) => o.id === chosen)?.correct;
  };

  const summary = ACTS.map((act) => {
    const c = act.items.filter(isCorrect).length;
    return { title: act.title, c, t: act.items.length };
  });

  const totalC = summary.reduce((s, x) => s + x.c, 0);
  const totalT = summary.reduce((s, x) => s + x.t, 0);
  const unanswered = ACTS.reduce((s, act) => s + act.items.filter((it) => !ans[it.id]).length, 0);

  const submit = () => {
    setSent(true);
    playSfx(totalC === totalT ? 'benar' : 'lembut');
    window.scrollTo(0, 0);
  };

  const reset = () => {
    setAns({});
    setSent(false);
  };

  return (
    <div className="page-in space-y-6">
      <PageHeader
        title="LKPD: AYO KENALI HEWAN!"
        subtitle="Pilih jawaban yang benar dengan menekan pilihan. Guru boleh membantu."
        speak="Lembar kerja. Ayo kenali hewan! Pilih jawaban yang benar, lalu tekan kirim jawaban."
      />

      <div className="rounded-[2rem] border-4 border-white bg-white p-5 shadow-lg">
        <p className="mb-3 text-2xl font-black text-daun-tua">Identitas</p>
        <div className="grid gap-4 md:grid-cols-3">
          {FIELDS.map((f) => (
            <label key={f.key} className="flex flex-col gap-2 text-lg font-bold text-stone-700">
              {f.label}:
              <input
                type={f.key === 'tanggal' ? 'date' : 'text'}
                value={ident[f.key]}
                onChange={(e) => setIdent((p) => ({ ...p, [f.key]: e.target.value }))}
                className="rounded-2xl border-4 border-daun/40 bg-krem px-4 py-3 text-xl"
              />
            </label>
          ))}
        </div>
      </div>

      {ACTS.map((act, ai) => (
        <section key={act.title} className="rounded-[2rem] border-4 border-white bg-white p-5 shadow-lg">
          <p className="text-sm font-extrabold text-air-tua">KEGIATAN {ai + 1}</p>
          <h3 className="text-2xl font-black text-daun-tua md:text-3xl">{act.title}</h3>
          <p className="mb-4 text-lg text-stone-600">{act.instruction}</p>
          <div className="space-y-4">
            {act.items.map((it) => {
              const chosenId = ans[it.id];
              const correctNow = isCorrect(it);
              return (
                <div key={it.id} className="flex flex-col items-center gap-4 rounded-3xl bg-krem p-4 md:flex-row">
                  {it.img && <img src={it.img} alt="" draggable={false} className="h-32 w-32 shrink-0 object-contain mix-blend-multiply" />}
                  <div className="w-full flex-1">
                    <p className="text-xl font-bold text-stone-800">{it.prompt}</p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {it.options.map((o) => {
                        const chosen = chosenId === o.id;
                        let cls = chosen ? 'border-air-tua bg-air text-white' : 'border-daun/40 bg-white text-stone-800';
                        if (sent && o.correct) cls = 'border-daun-tua bg-daun text-white';
                        else if (sent && chosen) cls = 'border-orange-500 bg-orange-200 text-stone-800';
                        return (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => choose(it.id, o.id)}
                            disabled={sent}
                            className={`flex min-h-[72px] items-center justify-center gap-2 rounded-2xl border-4 px-3 py-3 text-lg font-extrabold transition active:scale-95 ${cls}`}
                          >
                            {o.emoji && <span className="text-3xl">{o.emoji}</span>}
                            <span>{o.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {sent && (
                      <p className="mt-2 flex items-center gap-2 text-lg font-bold text-stone-700">
                        {!chosenId ? (
                          'Belum dijawab'
                        ) : correctNow ? (
                          <>
                            <Check className="h-6 w-6 text-daun-tua" /> Benar
                          </>
                        ) : (
                          <>
                            <X className="h-6 w-6 text-orange-600" /> Belum tepat, coba lagi bersama guru
                          </>
                        )}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {sent && (
        <section className="space-y-3 rounded-[2rem] border-4 border-kuning-tua bg-kuning p-5 shadow-lg">
          <p className="text-2xl font-black text-stone-800">Hasil LKPD</p>
          {summary.map((s) => (
            <div key={s.title} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3">
              <span className="text-lg font-extrabold text-stone-800">{s.title}</span>
              <span className="text-lg font-bold text-daun-tua">
                {s.c} dari {s.t} benar —{' '}
                {s.c === s.t ? 'Hebat!' : s.c >= s.t / 2 ? 'Bagus, coba lagi ya.' : 'Ayo belajar lagi bersama guru.'}
              </span>
            </div>
          ))}
          <p className="text-xl font-black text-daun-tua">
            Total: {totalC} dari {totalT} benar
          </p>
          {unanswered > 0 && <p className="text-lg font-bold text-stone-700">Masih ada {unanswered} soal yang belum dijawab.</p>}
        </section>
      )}

      <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
        <BigBtn onClick={submit} disabled={sent} icon={<Send />}>
          KIRIM JAWABAN
        </BigBtn>
        <BigBtn variant="cream" onClick={reset} icon={<RotateCcw />}>
          ULANGI LKPD
        </BigBtn>
        <BigBtn variant="blue" onClick={() => window.print()} icon={<Printer />}>
          CETAK LKPD
        </BigBtn>
      </div>
    </div>
  );
}

// ---------- LKPD Versi Cetak (hanya tampil saat dicetak) ----------
export function LKPDPrint() {
  return (
    <div className="hidden bg-white p-2 text-black print:block">
      <h1 className="mb-1 text-center text-2xl font-black">LKPD: AYO KENALI HEWAN!</h1>
      <p className="mb-4 text-center text-sm">Mengenal Hewan di Sekitar Kita · Kelas 3 SDLB · IPAS</p>
      <div className="mb-4 space-y-3 text-base">
        <p>Nama : ..............................................................................</p>
        <p>Kelas : ........................................ Tanggal : ........................................</p>
      </div>

      {ACTS.map((act, ai) => (
        <section key={act.title} className="mb-5 border-2 border-black p-3">
          <p className="text-base font-black">
            Kegiatan {ai + 1} – {act.title}
          </p>
          <p className="mb-2 text-sm">{act.instruction} Beri tanda ✓ atau lingkari jawabanmu.</p>
          {act.items.map((it) => (
            <div key={it.id} className="mb-3 flex items-center gap-4">
              {it.img && <img src={it.img} alt="" className="h-20 w-20 shrink-0 object-contain" />}
              <div className="flex-1">
                <p className="text-sm font-bold">{it.prompt}</p>
                <div className="mt-1 flex flex-wrap gap-5 text-sm">
                  {it.options.map((o) => (
                    <span key={o.id}>
                      ☐ {o.emoji ? `${o.emoji} ` : ''}
                      {o.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <p className="mt-2 text-sm">Catatan / cara lain: ..........................................................................</p>
          <div className="mt-2 h-14 border border-black" />
        </section>
      ))}
    </div>
  );
}
