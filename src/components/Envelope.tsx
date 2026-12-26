import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Personalization } from '@/lib/personalization';
import { startThemeMusic } from '@/lib/audio';

interface EnvelopeProps {
  opened: boolean;
  onOpen: () => void;
  personalization?: Personalization | null;
}

const CONFETTI_COLORS = ['#c5a059', '#e8d6ab', '#b89a58', '#7a2021', '#2d4739', '#f2ebde'];

function ConfettiBurst() {
  const pieces = Array.from({ length: 34 }, (_, i) => {
    const angle = (i / 34) * Math.PI * 2 + (i % 5) * 0.13;
    const dist = 90 + ((i * 37) % 130);
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist * 0.75 - 60,
      rot: (i % 2 === 0 ? 1 : -1) * (180 + (i * 47) % 240),
      size: 4 + (i % 4) * 2,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      dur: 1.1 + ((i * 13) % 9) / 10,
      delay: ((i * 7) % 10) / 40,
      round: i % 3 === 0,
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0 z-40" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            width: p.size,
            height: p.round ? p.size : p.size * 1.8,
            borderRadius: p.round ? '9999px' : '1px',
            backgroundColor: p.color,
            boxShadow: '0 0 6px rgba(197,160,89,0.6)',
            ['--c-x' as string]: `${p.x}px`,
            ['--c-y' as string]: `${p.y}px`,
            ['--c-rot' as string]: `${p.rot}deg`,
            ['--c-dur' as string]: `${p.dur}s`,
            ['--c-delay' as string]: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function WaxSeal() {
  return (
    <div className="relative flex h-[76px] w-[76px] items-center justify-center sm:h-[88px] sm:w-[88px]">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 32% 30%, #a13a38 0%, #7a2021 45%, #560f10 100%)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.45), inset 0 2px 5px rgba(255,255,255,0.18), inset 0 -4px 8px rgba(0,0,0,0.4)',
        }}
      />
      {/* irregular wax edge */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-[#7a2021]" fill="currentColor" aria-hidden="true">
        <path d="M50 2 C62 0 70 8 79 10 C90 13 96 24 95 34 C101 44 99 56 93 63 C96 74 88 84 78 86 C70 95 58 99 49 95 C38 99 27 94 22 85 C11 82 4 72 6 62 C-1 54 -1 42 5 35 C3 25 10 14 20 11 C28 5 40 4 50 2 Z" />
      </svg>
      <div className="relative z-10 flex flex-col items-center">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e8d6ab" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
        </svg>
      </div>
      {/* embossed gold rim */}
      <div className="absolute inset-[9px] rounded-full border border-gold/50" style={{ boxShadow: 'inset 0 1px 3px rgba(197,160,89,0.45)' }} />
    </div>
  );
}

export default function Envelope({ opened, onOpen, personalization }: EnvelopeProps) {
  const [burstKey, setBurstKey] = useState(0);
  const sealBroken = opened;

  const handleClick = () => {
    if (opened) return;
    setBurstKey((k) => k + 1);
    startThemeMusic();
    onOpen();
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      <div
        role="button"
        tabIndex={0}
        aria-label="Open the envelope"
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        className={`envelope-scene relative w-[min(88vw,400px)] select-none ${opened ? 'is-open cursor-default' : 'cursor-pointer'}`}
      >
        {/* confetti burst lives on top */}
        {burstKey > 0 && <ConfettiBurst key={burstKey} />}

        {/* back / pocket of the envelope */}
        <div
          className="paper-grain relative rounded-sm"
          style={{
            aspectRatio: '10 / 6.6',
            backgroundColor: '#e7ddcc',
            boxShadow: '0 22px 60px rgba(0,0,0,0.55), 0 4px 14px rgba(0,0,0,0.35)',
          }}
        >
          {/* fine gold foil border trim */}
          <div className="pointer-events-none absolute inset-[5px] border border-gold/55" />
          <div className="pointer-events-none absolute inset-[8px] border border-gold/25" />

          {/* side folds shading */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(0,0,0,0.10) 0%, transparent 28%, transparent 72%, rgba(0,0,0,0.10) 100%), linear-gradient(to top, rgba(0,0,0,0.12) 0%, transparent 30%)',
            }}
          />

          {/* peeking letter card */}
          <div className="pointer-events-none absolute inset-x-[7%] top-[8%] bottom-0">
            <div
              className="letter-card paper-grain h-full w-full rounded-sm px-4 pt-5 text-center"
              style={{ backgroundColor: '#f2ebde', boxShadow: '0 -6px 22px rgba(0,0,0,0.35)' }}
            >
              <div className="pointer-events-none absolute inset-[4px] border border-gold/40" />
              <p className="font-cinzel text-[10px] font-semibold tracking-luxe text-gold-deep sm:text-xs">
                {personalization?.to ? `For ${personalization.to}` : 'For Someone Special'}
              </p>
              <p className="mt-1 font-cinzel text-[8px] tracking-wide2 text-[#7a2021]/70 sm:text-[10px]">
                A GIFT NOTE
              </p>
              <div className="mx-auto mt-2 h-px w-10 bg-gold/50" />
              <p className="mt-2 font-letter text-[11px] italic text-[#4a3c2a]/80 sm:text-sm">
                A note, written for you
              </p>
            </div>
          </div>
        </div>

        {/* front fold (V shape) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: 'polygon(0 100%, 0 34%, 50% 68%, 100% 34%, 100% 100%)',
            backgroundColor: '#dfcfc0',
            boxShadow: 'inset 0 -10px 24px rgba(0,0,0,0.14)',
          }}
        >
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(160deg, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(0,0,0,0.10) 100%)' }}
          />
        </div>
        <div className="pointer-events-none absolute inset-[5px] border border-gold/55" style={{ clipPath: 'polygon(0 100%, 0 34%, 50% 68%, 100% 34%, 100% 100%)' }} />

        {/* top flap (3D opens) */}
        <div
          className="envelope-flap pointer-events-none absolute inset-x-0 top-0"
          style={{
            height: '56%',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          }}
        >
          <div
            className="paper-grain absolute inset-0"
            style={{
              backgroundColor: '#e0d2bd',
              background: 'linear-gradient(185deg, #e9dfd0 0%, #ddcdb4 70%, #cdbb9e 100%)',
              backfaceVisibility: 'hidden',
            }}
          />
          {/* flap back (visible once opened) */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(355deg, #d3c1a6 0%, #e2d4bd 100%)',
              transform: 'rotateX(180deg) translateZ(1px)',
              backfaceVisibility: 'hidden',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gold/40" style={{ transform: 'rotateX(0deg) translateZ(2px)' }} />
        </div>

        {/* wax seal — centered on flap tip */}
        <button
          type="button"
          aria-label="Break the seal"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className={`wax-seal absolute left-1/2 top-[52%] z-30 -translate-x-1/2 -translate-y-1/2 ${sealBroken ? 'is-broken pointer-events-none' : ''}`}
        >
          <WaxSeal />
        </button>
      </div>

      {/* prompt text + scroll cue */}
      <div className="mt-10 flex flex-col items-center text-center">
        <p
          className={`font-cinzel text-[11px] tracking-wide2 text-gold-soft transition-opacity duration-700 sm:text-sm ${
            opened ? 'opacity-0' : 'opacity-100'
          }`}
        >
          A Gift Note Awaits You
        </p>
        <p
          className={`mt-1.5 font-cinzel text-[10px] tracking-wide2 text-gold/60 transition-opacity duration-700 sm:text-xs ${
            opened ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {personalization?.to ? `Tap to open, ${personalization.to}` : 'Tap the Envelope to Open'}
        </p>
        <a
          href="#letter"
          aria-label="Scroll to the letter"
          className={`mt-8 text-gold transition-opacity duration-700 ${opened ? 'opacity-100' : 'opacity-0'}`}
        >
          <ChevronDown className="scroll-cue h-7 w-7" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
