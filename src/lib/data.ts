import kucingImg from '../assets/images/kucing.png';
import ayamImg from '../assets/images/ayam.png';
import burungImg from '../assets/images/burung.png';
import ikanImg from '../assets/images/ikan.png';
import bebekImg from '../assets/images/bebek.png';
import sapiImg from '../assets/images/sapi.png';
import kelinciImg from '../assets/images/kelinci.png';
import type { Sound } from './audio';

export type AnimalKey = 'kucing' | 'ayam' | 'burung' | 'ikan' | 'bebek' | 'sapi' | 'kelinci';
export type PartAnimal = 'kucing' | 'ayam' | 'burung' | 'ikan';
export type FoodKey = 'ikan' | 'biji' | 'rumput' | 'wortel' | 'buah' | 'pelet' | 'airtanaman' | 'cacing';

export interface Animal {
  key: AnimalKey;
  name: string;
  img: string;
  emoji: string;
  sound: Sound;
}

export const ANIMALS: Animal[] = [
  { key: 'kucing', name: 'Kucing', img: kucingImg, emoji: '🐱', sound: { clip: 'kucing', fallback: 'meong' } },
  { key: 'ayam', name: 'Ayam', img: ayamImg, emoji: '🐔', sound: { clip: 'ayam', fallback: 'kukuruyuk' } },
  { key: 'burung', name: 'Burung', img: burungImg, emoji: '🐦', sound: { clip: 'burung', fallback: 'kicau' } },
  { key: 'ikan', name: 'Ikan', img: ikanImg, emoji: '🐟', sound: { text: 'Ini adalah ikan.' } },
  { key: 'bebek', name: 'Bebek', img: bebekImg, emoji: '🦆', sound: { clip: 'bebek', fallback: 'kwek' } },
  { key: 'sapi', name: 'Sapi', img: sapiImg, emoji: '🐄', sound: { clip: 'sapi', fallback: 'moo' } },
  { key: 'kelinci', name: 'Kelinci', img: kelinciImg, emoji: '🐰', sound: { text: 'Ini adalah kelinci.' } },
];

export function animal(key: AnimalKey): Animal {
  const a = ANIMALS.find((x) => x.key === key);
  if (!a) throw new Error(`Hewan tidak ditemukan: ${key}`);
  return a;
}

export const FOOD: Record<FoodKey, { emoji: string; label: string }> = {
  ikan: { emoji: '🐟', label: 'Ikan' },
  biji: { emoji: '🌾', label: 'Biji-bijian' },
  rumput: { emoji: '🌿', label: 'Rumput' },
  wortel: { emoji: '🥕', label: 'Wortel' },
  buah: { emoji: '🍎', label: 'Buah' },
  pelet: { emoji: '🥣', label: 'Pelet ikan' },
  airtanaman: { emoji: '🌱', label: 'Tumbuhan air' },
  cacing: { emoji: '🐛', label: 'Hewan kecil' },
};

export const FOOD_PAIRS: { animal: AnimalKey; foods: { food: FoodKey; say: string }[] }[] = [
  { animal: 'kucing', foods: [{ food: 'ikan', say: 'Kucing makan ikan.' }] },
  { animal: 'ayam', foods: [{ food: 'biji', say: 'Ayam makan biji-bijian.' }] },
  {
    animal: 'burung',
    foods: [
      { food: 'biji', say: 'Burung makan biji-bijian.' },
      { food: 'buah', say: 'Burung makan buah.' },
    ],
  },
  { animal: 'ikan', foods: [{ food: 'pelet', say: 'Ikan makan pelet ikan.' }] },
  {
    animal: 'bebek',
    foods: [
      { food: 'airtanaman', say: 'Bebek makan tumbuhan air.' },
      { food: 'biji', say: 'Bebek makan biji-bijian.' },
      { food: 'cacing', say: 'Bebek makan hewan kecil, seperti cacing.' },
    ],
  },
  { animal: 'sapi', foods: [{ food: 'rumput', say: 'Sapi makan rumput.' }] },
  {
    animal: 'kelinci',
    foods: [
      { food: 'rumput', say: 'Kelinci makan rumput.' },
      { food: 'wortel', say: 'Kelinci makan sayuran, seperti wortel.' },
    ],
  },
];

// Titik penanda (x, y dalam persen dari sisi gambar)
export interface Part {
  n: number;
  label: string;
  x: number;
  y: number;
  say: string;
}

export const PARTS: Record<PartAnimal, Part[]> = {
  kucing: [
    { n: 1, label: 'Kepala', x: 30, y: 30, say: 'Ini adalah kepala kucing.' },
    { n: 2, label: 'Mata', x: 22, y: 39, say: 'Ini adalah mata kucing.' },
    { n: 3, label: 'Mulut', x: 27, y: 46, say: 'Ini adalah mulut kucing.' },
    { n: 4, label: 'Kaki', x: 34, y: 78, say: 'Ini adalah kaki kucing. Kucing berjalan menggunakan kaki.' },
    { n: 5, label: 'Ekor', x: 81, y: 24, say: 'Ini adalah ekor kucing.' },
  ],
  ayam: [
    { n: 1, label: 'Kepala', x: 38, y: 34, say: 'Ini adalah kepala ayam.' },
    { n: 2, label: 'Mata', x: 29, y: 27, say: 'Ini adalah mata ayam.' },
    { n: 3, label: 'Mulut', x: 19, y: 30, say: 'Ini adalah mulut ayam. Mulut ayam disebut paruh.' },
    { n: 4, label: 'Kaki', x: 38, y: 86, say: 'Ini adalah kaki ayam.' },
    { n: 5, label: 'Ekor', x: 78, y: 30, say: 'Ini adalah ekor ayam.' },
    { n: 6, label: 'Sayap', x: 54, y: 56, say: 'Ini adalah sayap ayam.' },
  ],
  burung: [
    { n: 1, label: 'Kepala', x: 37, y: 24, say: 'Ini adalah kepala burung.' },
    { n: 2, label: 'Mata', x: 38, y: 34, say: 'Ini adalah mata burung.' },
    { n: 3, label: 'Mulut', x: 22, y: 36, say: 'Ini adalah mulut burung. Mulut burung disebut paruh.' },
    { n: 4, label: 'Kaki', x: 45, y: 78, say: 'Ini adalah kaki burung.' },
    { n: 5, label: 'Ekor', x: 80, y: 67, say: 'Ini adalah ekor burung.' },
    { n: 6, label: 'Sayap', x: 54, y: 55, say: 'Ini adalah sayap burung. Burung dapat terbang menggunakan sayap.' },
  ],
  ikan: [
    { n: 1, label: 'Kepala', x: 34, y: 42, say: 'Ini adalah kepala ikan.' },
    { n: 2, label: 'Mata', x: 27, y: 49, say: 'Ini adalah mata ikan.' },
    { n: 3, label: 'Mulut', x: 19, y: 57, say: 'Ini adalah mulut ikan.' },
    { n: 4, label: 'Sirip', x: 48, y: 56, say: 'Ini adalah sirip ikan. Ikan berenang menggunakan sirip.' },
    { n: 5, label: 'Ekor', x: 80, y: 51, say: 'Ini adalah ekor ikan.' },
  ],
};

export const GOALS: { text: string; animal?: AnimalKey; emoji?: string }[] = [
  { text: 'Mengenal dan menyebutkan nama hewan.', animal: 'kelinci' },
  { text: 'Mengenal bagian tubuh hewan.', animal: 'ayam' },
  { text: 'Mengetahui makanan hewan.', emoji: '🥕' },
  { text: 'Mengetahui cara hewan bergerak.', animal: 'burung' },
  { text: 'Mengenal tempat hidup hewan.', animal: 'ikan' },
  { text: 'Mengetahui cara merawat hewan dengan baik.', animal: 'kucing' },
];

// ---------- Tipe kuis ----------
export interface Opt {
  id: string;
  label: string;
  emoji?: string;
  img?: string;
  correct?: boolean;
}

export interface Hot {
  n: number;
  x: number;
  y: number;
}

export interface Stage {
  prompt: string;
  speak: string;
  ok: string;
  img?: string;
  emoji?: string;
  hotspots?: Hot[];
  options: Opt[];
}

export interface QuizDef {
  id: string;
  title: string;
  intro: string;
  stages: Stage[];
}

export interface Result {
  pct: number;
  first: number;
  total: number;
}

export type Results = Partial<Record<string, Result>>;

function rotate<T>(arr: T[], k: number): T[] {
  return arr.map((_, i) => arr[(i + k) % arr.length]);
}

// Permainan 1: Tebak Nama Hewan
const G1_OPTS: Record<AnimalKey, string[]> = {
  kucing: ['Burung', 'Kucing', 'Sapi'],
  ayam: ['Ayam', 'Ikan', 'Kelinci'],
  burung: ['Bebek', 'Burung', 'Kucing'],
  ikan: ['Sapi', 'Ikan', 'Ayam'],
  bebek: ['Kelinci', 'Ayam', 'Bebek'],
  sapi: ['Sapi', 'Burung', 'Kucing'],
  kelinci: ['Kelinci', 'Bebek', 'Ayam'],
};

export const GAME1: QuizDef = {
  id: 'game1',
  title: 'Permainan 1: Tebak Nama Hewan',
  intro: 'Lihat gambar hewan. Pilih nama yang benar.',
  stages: ANIMALS.map((a) => ({
    img: a.img,
    prompt: 'Ini hewan apa?',
    speak: 'Ini hewan apa? Pilih nama yang benar.',
    ok: `Benar! Ini ${a.name.toLowerCase()}.`,
    options: G1_OPTS[a.key].map((label, i) => ({
      id: String(i),
      label: label.toUpperCase(),
      correct: label === a.name,
    })),
  })),
};

// Permainan 2: Pilih Makanan Hewan (pilih hewan dulu, lalu pilih makanannya)
const G2_ROWS: {
  target: AnimalKey;
  food: FoodKey;
  wrongFood: [FoodKey, FoodKey];
  wrongAnimals: [AnimalKey, AnimalKey];
  say: string;
}[] = [
  { target: 'kucing', food: 'ikan', wrongFood: ['wortel', 'biji'], wrongAnimals: ['sapi', 'bebek'], say: 'Kucing makan ikan.' },
  { target: 'ayam', food: 'biji', wrongFood: ['ikan', 'buah'], wrongAnimals: ['kucing', 'burung'], say: 'Ayam makan biji-bijian.' },
  { target: 'ikan', food: 'pelet', wrongFood: ['rumput', 'wortel'], wrongAnimals: ['kelinci', 'sapi'], say: 'Ikan makan pelet ikan.' },
  { target: 'sapi', food: 'rumput', wrongFood: ['ikan', 'buah'], wrongAnimals: ['bebek', 'ayam'], say: 'Sapi makan rumput.' },
  { target: 'kelinci', food: 'wortel', wrongFood: ['ikan', 'buah'], wrongAnimals: ['burung', 'kucing'], say: 'Kelinci makan sayuran, seperti wortel.' },
];

const animalOpt = (k: AnimalKey, correct = false): Opt => ({
  id: k,
  label: animal(k).name,
  img: animal(k).img,
  correct,
});
const foodOpt = (k: FoodKey, correct = false): Opt => ({
  id: k,
  label: FOOD[k].label,
  emoji: FOOD[k].emoji,
  correct,
});

export const GAME2: QuizDef = {
  id: 'game2',
  title: 'Permainan 2: Pilih Makanan Hewan',
  intro: 'Pilih gambar hewan dulu. Lalu pilih makanan yang sesuai.',
  stages: G2_ROWS.flatMap((r) => {
    const a = animal(r.target);
    const name = a.name.toLowerCase();
    const pickAnimal: Stage = {
      prompt: `Pilih gambar ${name}.`,
      speak: `Pilih gambar ${name}.`,
      ok: `Benar! Ini ${name}.`,
      options: [
        animalOpt(r.wrongAnimals[0]),
        animalOpt(r.target, true),
        animalOpt(r.wrongAnimals[1]),
      ],
    };
    const pickFood: Stage = {
      img: a.img,
      prompt: `Apa makanan ${name}?`,
      speak: `Apa makanan ${name}?`,
      ok: r.say,
      options: [foodOpt(r.wrongFood[0]), foodOpt(r.food, true), foodOpt(r.wrongFood[1])],
    };
    return [pickAnimal, pickFood];
  }),
};

// Permainan 3: Bagaimana Hewan Bergerak?
const MOVES: Opt[] = [
  { id: 'jalan', label: 'Berjalan', emoji: '🐾' },
  { id: 'terbang', label: 'Terbang', emoji: '🕊️' },
  { id: 'renang', label: 'Berenang', emoji: '🏊' },
];

const G3_ROWS: { a: AnimalKey; m: string; ok: string }[] = [
  { a: 'kucing', m: 'jalan', ok: 'Benar! Kucing berjalan menggunakan kaki.' },
  { a: 'burung', m: 'terbang', ok: 'Benar! Burung terbang menggunakan sayap.' },
  { a: 'ikan', m: 'renang', ok: 'Benar! Ikan berenang menggunakan sirip.' },
  { a: 'sapi', m: 'jalan', ok: 'Benar! Sapi berjalan menggunakan kaki.' },
  { a: 'kelinci', m: 'jalan', ok: 'Benar! Kelinci berjalan menggunakan kaki.' },
];

export const GAME3: QuizDef = {
  id: 'game3',
  title: 'Permainan 3: Bagaimana Hewan Bergerak?',
  intro: 'Lihat gambar hewan. Pilih cara hewan itu bergerak.',
  stages: G3_ROWS.map((r, i) => {
    const a = animal(r.a);
    const name = a.name.toLowerCase();
    return {
      img: a.img,
      prompt: `Bagaimana ${name} bergerak?`,
      speak: `Bagaimana ${name} bergerak?`,
      ok: r.ok,
      options: rotate(MOVES, i).map((m) => ({ ...m, correct: m.id === r.m })),
    };
  }),
};

// Permainan 4: Di Mana Hewan Hidup?
const PLACES: Opt[] = [
  { id: 'darat', label: 'Darat', emoji: '🏡' },
  { id: 'air', label: 'Air', emoji: '💧' },
  { id: 'pohon', label: 'Pohon', emoji: '🌳' },
];

const G4_ROWS: { a: AnimalKey; p: string; ok: string }[] = [
  { a: 'kucing', p: 'darat', ok: 'Benar! Kucing hidup di darat.' },
  { a: 'ikan', p: 'air', ok: 'Benar! Ikan hidup di air.' },
  { a: 'burung', p: 'pohon', ok: 'Benar! Burung hidup di pohon.' },
  { a: 'sapi', p: 'darat', ok: 'Benar! Sapi hidup di darat.' },
  { a: 'bebek', p: 'air', ok: 'Benar! Bebek hidup di air dan juga bisa berjalan di darat.' },
];

export const GAME4: QuizDef = {
  id: 'game4',
  title: 'Permainan 4: Di Mana Hewan Hidup?',
  intro: 'Lihat gambar hewan. Pilih tempat hidupnya.',
  stages: G4_ROWS.map((r, i) => {
    const a = animal(r.a);
    const name = a.name.toLowerCase();
    return {
      img: a.img,
      prompt: `Di mana ${name} hidup?`,
      speak: `Di mana ${name} hidup?`,
      ok: r.ok,
      options: rotate(PLACES, i).map((p) => ({ ...p, correct: p.id === r.p })),
    };
  }),
};

// Permainan 5: Sayangi Hewan
const G5_ROWS: { ok: string; opts: Opt[] }[] = [
  {
    ok: 'Benar! Memberi makan hewan itu baik.',
    opts: [
      { id: 'a', label: 'Memberi makan hewan', emoji: '🥣', correct: true },
      { id: 'b', label: 'Memukul hewan', emoji: '👊' },
      { id: 'c', label: 'Membiarkan kandang kotor', emoji: '🗑️' },
    ],
  },
  {
    ok: 'Benar! Membersihkan kandang itu baik untuk hewan.',
    opts: [
      { id: 'a', label: 'Mengganggu hewan', emoji: '😾' },
      { id: 'b', label: 'Membersihkan kandang', emoji: '🧹', correct: true },
      { id: 'c', label: 'Tidak memberi makan', emoji: '🚫' },
    ],
  },
  {
    ok: 'Benar! Memberi minum hewan itu baik.',
    opts: [
      { id: 'a', label: 'Memukul hewan', emoji: '👊' },
      { id: 'b', label: 'Mengganggu hewan', emoji: '😾' },
      { id: 'c', label: 'Memberi minum hewan', emoji: '💧', correct: true },
    ],
  },
  {
    ok: 'Benar! Mengelus hewan dengan lembut itu menyayangi hewan.',
    opts: [
      { id: 'a', label: 'Tidak memberi makan', emoji: '🚫' },
      { id: 'b', label: 'Mengelus hewan dengan lembut', emoji: '🤗', correct: true },
      { id: 'c', label: 'Memukul hewan', emoji: '👊' },
    ],
  },
  {
    ok: 'Benar! Tidak menyakiti hewan itu baik.',
    opts: [
      { id: 'a', label: 'Mengganggu hewan', emoji: '😾' },
      { id: 'b', label: 'Membiarkan kandang kotor', emoji: '🗑️' },
      { id: 'c', label: 'Tidak menyakiti hewan', emoji: '🕊️', correct: true },
    ],
  },
];

export const GAME5: QuizDef = {
  id: 'game5',
  title: 'Permainan 5: Sayangi Hewan',
  intro: 'Pilih perilaku yang baik terhadap hewan.',
  stages: G5_ROWS.map((r) => ({
    prompt: 'Manakah cara menyayangi hewan?',
    speak: 'Manakah cara menyayangi hewan? Pilih perilaku yang baik.',
    ok: r.ok,
    options: r.opts,
  })),
};

// Latihan tunjuk bagian tubuh (dipakai di Materi 2)
const TUBUH_TARGETS: { k: PartAnimal; target: string }[] = [
  { k: 'kucing', target: 'Ekor' },
  { k: 'ayam', target: 'Sayap' },
  { k: 'burung', target: 'Mulut' },
  { k: 'ikan', target: 'Sirip' },
];

export const TUBUH_QUIZ: QuizDef = {
  id: 'tubuh',
  title: 'Latihan Tunjuk Bagian Tubuh',
  intro: 'Lihat angka pada gambar. Pilih nama bagian tubuh yang diminta.',
  stages: TUBUH_TARGETS.map(({ k, target }) => {
    const a = animal(k);
    const parts = PARTS[k];
    const t = parts.find((p) => p.label === target);
    const name = a.name.toLowerCase();
    return {
      img: a.img,
      hotspots: parts.map((p) => ({ n: p.n, x: p.x, y: p.y })),
      prompt: `Tunjuk ${target.toLowerCase()} ${name}!`,
      speak: `Tunjuk ${target.toLowerCase()} ${name}!`,
      ok: t ? t.say : '',
      options: parts.map((p) => ({
        id: String(p.n),
        label: `${p.n}. ${p.label}`,
        correct: p.label === target,
      })),
    };
  }),
};
