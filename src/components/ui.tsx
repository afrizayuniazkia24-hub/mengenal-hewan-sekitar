import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { playSound, speak, stopAll, type Sound } from '../lib/audio';

type Variant = 'green' | 'blue' | 'yellow' | 'cream';

const VARIANT_CLASS: Record<Variant, string> = {
  green: 'bg-daun-tua border-daun-tua text-white',
  blue: 'bg-air-tua border-air-tua text-white',
  yellow: 'bg-kuning-tua border-kuning-tua text-stone-900',
  cream: 'bg-white border-daun text-daun-tua',
};

interface BigBtnProps {
  children: ReactNode;
  onClick: () => void;
  variant?: Variant;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function BigBtn({ children, onClick, variant = 'green', icon, disabled = false, className = '' }: BigBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-[72px] items-center justify-center gap-3 rounded-3xl border-4 px-6 py-4 text-xl font-extrabold shadow-[0_6px_0_rgba(0,0,0,0.15)] transition active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 md:text-2xl ${VARIANT_CLASS[variant]} ${className}`}
    >
      {icon && <span className="shrink-0 [&>svg]:h-7 [&>svg]:w-7">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

interface SpeakerProps {
  sound: Sound;
  label?: string;
  iconOnly?: boolean;
  className?: string;
}

export function SpeakerButton({ sound, label = 'Dengarkan', iconOnly = false, className = '' }: SpeakerProps) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    if (playing) {
      stopAll();
      window.clearTimeout(timer.current);
      setPlaying(false);
      return;
    }
    stopAll();
    setPlaying(true);
    window.clearTimeout(timer.current);
    if ('text' in sound) {
      speak(sound.text, () => setPlaying(false));
      // cadangan bila perangkat tidak mengirim sinyal selesai
      timer.current = window.setTimeout(() => setPlaying(false), 3000 + sound.text.length * 100);
    } else {
      playSound(sound, () => setPlaying(false));
    }
  };

  const text = playing ? 'Berhenti' : label;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={text}
      title={text}
      className={`inline-flex min-h-[64px] items-center justify-center gap-3 rounded-full border-4 border-daun bg-white px-6 py-3 text-lg font-extrabold text-daun-tua shadow transition active:scale-95 ${iconOnly ? 'h-20 w-20 px-0 py-0' : ''} ${className}`}
    >
      {playing ? <Square className="h-7 w-7 shrink-0" /> : <Volume2 className="h-7 w-7 shrink-0" />}
      {!iconOnly && <span>{text}</span>}
    </button>
  );
}

interface AnimalImgProps {
  src: string;
  emoji: string;
  alt: string;
  className?: string;
}

// Gambar hewan dengan cadangan emoji bila gambar gagal dimuat
export function AnimalImg({ src, emoji, alt, className = '' }: AnimalImgProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span role="img" aria-label={alt} className={`flex items-center justify-center text-7xl ${className}`}>
        {emoji}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      onError={() => setFailed(true)}
      className={`object-contain mix-blend-multiply select-none ${className}`}
    />
  );
}

export function PageHeader({ title, subtitle, speak: text }: { title: string; subtitle?: string; speak?: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border-4 border-white bg-white/90 p-5 shadow-lg md:flex-row md:items-center md:justify-between md:p-6">
      <div>
        <h2 className="text-3xl font-black leading-tight text-daun-tua md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-1 text-lg font-semibold text-stone-600 md:text-xl">{subtitle}</p>}
      </div>
      {text && <SpeakerButton sound={{ text }} label="Dengarkan Halaman" className="self-start md:self-auto" />}
    </div>
  );
}
