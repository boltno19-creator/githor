import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Star } from 'lucide-react';
import { headingFor, fromLine, type Personalization } from '@/lib/personalization';

const PARAGRAPHS = [
  'My dearest,',
  'Before anything else — thank you. Thank you for every ordinary morning you have turned into something I look forward to, and for being the warmest, truest thing in my life.',
  'There is a quiet kind of magic in the way you move through the world: the softness in your voice, the light you bring into a room, the way everything slows down and settles when we are together. For me, all of it points back to you. You are the brightest part of every memory I treasure — and of every one I have not made yet.',
  'Inside this box is something small and carefully made — but it is not really about the piece itself. It is about what it stands for. Just like the hands that shaped it, some things only grow more beautiful with time. Like us. Like this.',
  'So keep it close. Let it catch the light the way you catch everyone\u2019s attention without even trying. And whenever you wear it, remember this: you are loved more deeply than you know, today and always.',
  'May your days be warm, your heart be light, and everything ahead be everything you hoped for.',
];

const CONFETTI_COLORS = ['#c5a059', '#e8d6ab', '#b89a58', '#f2ebde'];

function LetterSparkles({ burst }: { burst: number }) {
  if (burst === 0) return null;
  const pieces = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * Math.PI * 2 + ((i * 17) % 7) * 0.11;
    const dist = 70 + ((i * 53) % 150);
    return {
      x: Math.cos(angle) * dist * 1.6,
      y: Math.sin(angle) * dist * 0.55,
      size: 3 + (i % 4) * 2,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      dur: 1.2 + ((i * 11) % 8) / 10,
      delay: ((i * 5) % 10) / 30,
      round: i % 2 === 0,
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={`${burst}-${i}`}
          className="confetti-piece"
          style={{
            left: '50%',
            top: '18%',
            width: p.size,
            height: p.round ? p.size : p.size * 1.7,
            borderRadius: p.round ? '9999px' : '1px',
            backgroundColor: p.color,
            boxShadow: '0 0 6px rgba(197,160,89,0.55)',
            ['--c-x' as string]: `${p.x}px`,
            ['--c-y' as string]: `${p.y}px`,
            ['--c-rot' as string]: `${(i % 2 ? 1 : -1) * 200}deg`,
            ['--c-dur' as string]: `${p.dur}s`,
            ['--c-delay' as string]: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function WaxSealMark({ size = 64 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-[#7a2021]" fill="currentColor" aria-hidden="true">
        <path d="M50 2 C62 0 70 8 79 10 C90 13 96 24 95 34 C101 44 99 56 93 63 C96 74 88 84 78 86 C70 95 58 99 49 95 C38 99 27 94 22 85 C11 82 4 72 6 62 C-1 54 -1 42 5 35 C3 25 10 14 20 11 C28 5 40 4 50 2 Z" />
      </svg>
      <div className="relative z-10 flex flex-col items-center">
        <svg width={size * 0.3} height={size * 0.3} viewBox="0 0 24 24" fill="none" stroke="#e8d6ab" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
        </svg>
        <span className="font-cinzel font-semibold tracking-widest text-gold-faint" style={{ fontSize: size * 0.14 }}>
          1998
        </span>
      </div>
    </div>
  );
}

interface KeepsakeOptions {
  to: string | null;
  from: string | null;
}

function downloadKeepsake(opts: KeepsakeOptions) {
  const scale = 3;
  const w = 540;
  const h = 960; // 9:16
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  const serif = '"Cormorant Garamond", Georgia, serif';
  const ciny = 'Cinzel, serif';

  // parchment ground with warm vignette
  ctx.fillStyle = '#e7ddcc';
  ctx.fillRect(0, 0, w, h);
  const vign = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.75);
  vign.addColorStop(0, 'rgba(255,252,244,0.35)');
  vign.addColorStop(1, 'rgba(120,96,60,0.18)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, w, h);

  // gold hairline frame (double)
  ctx.strokeStyle = 'rgba(184,154,88,0.9)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.strokeStyle = 'rgba(184,154,88,0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(29, 29, w - 58, h - 58);

  const cx = w / 2;
  ctx.textAlign = 'center';

  // star ornament
  ctx.strokeStyle = '#b89a58';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, 86);
  ctx.lineTo(cx + 11, 108);
  ctx.lineTo(cx + 36, 110);
  ctx.lineTo(cx + 17, 125);
  ctx.lineTo(cx + 23, 149);
  ctx.lineTo(cx, 135);
  ctx.lineTo(cx - 23, 149);
  ctx.lineTo(cx - 17, 125);
  ctx.lineTo(cx - 36, 110);
  ctx.lineTo(cx - 11, 108);
  ctx.closePath();
  ctx.stroke();

  // title
  ctx.fillStyle = '#3a2f1f';
  ctx.font = `600 34px ${ciny}`;
  ctx.fillText('For', cx, 218);
  const toName = opts.to ? opts.to : 'Someone Special';
  ctx.font = `600 26px ${ciny}`;
  ctx.fillStyle = '#7a2021';
  ctx.fillText(toName, cx, 256);

  // subtitle
  ctx.fillStyle = 'rgba(58,47,31,0.75)';
  ctx.font = `italic 400 21px ${serif}`;
  ctx.fillText('A timeless piece, for a timeless bond', cx, 292);

  // divider
  ctx.strokeStyle = 'rgba(184,154,88,0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 70, 322);
  ctx.lineTo(cx + 70, 322);
  ctx.stroke();

  // quote
  ctx.fillStyle = '#40331f';
  ctx.font = `400 24px ${serif}`;
  const body =
    'Just like the handcrafted piece inside this box, some things only grow more beautiful with time. Like us. Like this.';
  const lines: string[] = [];
  let line = '';
  for (const word of body.split(' ')) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > w - 130) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  lines.push(line);
  let y = 380;
  for (const l of lines) {
    ctx.fillText(l, cx, y);
    y += 36;
  }

  // sign-off
  y += 22;
  if (opts.from) {
    ctx.fillStyle = '#7a2021';
    ctx.font = `600 23px ${ciny}`;
    ctx.fillText(`With all my love, ${opts.from}`, cx, y);
    ctx.fillStyle = 'rgba(58,47,31,0.75)';
    ctx.font = `400 15px ${ciny}`;
    ctx.fillText('ALWAYS YOURS', cx, y + 34);
  } else {
    ctx.fillStyle = '#7a2021';
    ctx.font = `600 23px ${ciny}`;
    ctx.fillText('Always Yours', cx, y);
    ctx.fillStyle = 'rgba(58,47,31,0.75)';
    ctx.font = `400 15px ${ciny}`;
    ctx.fillText('WITH ALL MY LOVE, TODAY AND ALWAYS', cx, y + 34);
  }

  // wax seal hallmark
  const sy = y + 116;
  ctx.beginPath();
  ctx.arc(cx, sy, 34, 0, Math.PI * 2);
  ctx.fillStyle = '#7a2021';
  ctx.fill();
  ctx.strokeStyle = 'rgba(197,160,89,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, sy, 25, 0, Math.PI * 2);
  ctx.stroke();
  // star on seal
  ctx.strokeStyle = '#e8d6ab';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, sy - 14);
  ctx.lineTo(cx + 4, sy - 4);
  ctx.lineTo(cx + 14, sy);
  ctx.lineTo(cx + 4, sy + 4);
  ctx.lineTo(cx, sy + 14);
  ctx.lineTo(cx - 4, sy + 4);
  ctx.lineTo(cx - 14, sy);
  ctx.lineTo(cx - 4, sy - 4);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#e8d6ab';
  ctx.font = `600 11px ${ciny}`;
  ctx.fillText('ORZI', cx, sy + 27);
  ctx.font = `400 10px ${ciny}`;
  ctx.fillText('1998', cx, sy + 39);

  // maker's line
  ctx.fillStyle = 'rgba(58,47,31,0.65)';
  ctx.font = `400 13px ${ciny}`;
  ctx.fillText('Crafted with timeless intention', cx, sy + 76);

  // watermark
  ctx.fillStyle = 'rgba(58,47,31,0.45)';
  ctx.font = `400 14px ${ciny}`;
  ctx.fillText('orzi1998.com', cx, h - 52);

  const link = document.createElement('a');
  link.download = 'orzi-1998-gift-keepsake.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

interface LetterProps {
  personalization?: Personalization | null;
  onReplaySparkles?: () => void;
}

export default function Letter({ personalization, onReplaySparkles }: LetterProps) {
  const [burst, setBurst] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const observedRef = useRef(false);

  const heading = headingFor(personalization ?? null);
  const from = fromLine(personalization ?? null);

  const attachRef = useCallback((node: HTMLElement | null) => {
    sectionRef.current = node;
    if (node && !observedRef.current) {
      observedRef.current = true;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setVisible(true);
          });
        },
        { threshold: 0.2 },
      );
      observer.observe(node);
    }
  }, []);

  // one soft shimmer when the letter first appears
  useEffect(() => {
    if (visible) {
      const t = window.setTimeout(() => {
        setBurst((b) => b + 1);
        onReplaySparkles?.();
      }, 900);
      return () => window.clearTimeout(t);
    }
  }, [visible, onReplaySparkles]);

  return (
    <section
      id="letter"
      ref={attachRef}
      className="relative flex w-full flex-col items-center px-5 pb-16 pt-10 sm:px-8 sm:pb-24"
    >
      <LetterSparkles burst={burst} />

      <div
        className="paper-grain relative w-full max-w-xl overflow-hidden rounded-sm"
        style={{
          backgroundColor: '#e7ddcc',
          boxShadow: '0 26px 70px rgba(0,0,0,0.55), 0 6px 18px rgba(0,0,0,0.35)',
        }}
      >
        {/* gold hairline frame */}
        <div className="pointer-events-none absolute inset-0 z-10 m-2.5 border border-gold/60 sm:m-4" />
        <div className="pointer-events-none absolute inset-0 z-10 m-[13px] border border-gold/25 sm:m-[19px]" />

        <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14">
          {/* ornament icon */}
          <div className={`letter-fade ${visible ? 'is-visible' : ''} flex justify-center`}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50">
              <Star className="h-5 w-5 text-gold-deep" strokeWidth={1.3} />
            </span>
          </div>

          <header className={`letter-fade ${visible ? 'is-visible' : ''} mt-6 text-center`} style={{ transitionDelay: '0.15s' }}>
            <h2 className="font-cinzel text-xl font-semibold leading-[120%] tracking-wide text-[#3a2f1f] sm:text-3xl">
              {heading.line1}
              <br />
              {heading.line2}
            </h2>
            <p className="mt-3 font-letter text-base italic text-[#7a2021]/90 sm:text-lg">
              A timeless piece, for a timeless bond
            </p>
            <div className="mx-auto mt-6 flex w-24 items-center gap-2">
              <span className="h-px flex-1 bg-gold/50" />
              <span className="h-1 w-1 rotate-45 bg-gold/70" />
              <span className="h-px flex-1 bg-gold/50" />
            </div>
          </header>

          <div className="mt-8 space-y-6 font-letter text-[1.15rem] leading-[150%] text-[#40331f] sm:space-y-7 sm:text-[1.3rem]">
            {PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className={`letter-fade ${visible ? 'is-visible' : ''} ${i === 0 ? 'text-center text-[1.3rem] italic sm:text-[1.55rem]' : 'text-justify'}`}
                style={{ transitionDelay: `${0.3 + i * 0.25}s` }}
              >
                {p}
              </p>
            ))}
            <div className={`letter-fade ${visible ? 'is-visible' : ''} pt-4 text-center`} style={{ transitionDelay: `${0.3 + PARAGRAPHS.length * 0.25}s` }}>
              {from ? (
                <p className="font-cinzel text-lg font-semibold tracking-wide text-[#7a2021] sm:text-xl">{from}</p>
              ) : null}
              <p className="font-cinzel text-lg font-semibold tracking-wide text-[#7a2021] sm:text-xl">
                Always Yours
              </p>
              {!from ? (
                <p className="mt-1.5 font-cinzel text-[11px] tracking-wide2 text-[#40331f]/70 sm:text-xs">
                  WITH ALL MY LOVE, TODAY AND ALWAYS
                </p>
              ) : null}
            </div>
          </div>

          {/* keepsake download */}
          <div className={`letter-fade ${visible ? 'is-visible' : ''} mt-10 flex justify-center`} style={{ transitionDelay: `${0.5 + PARAGRAPHS.length * 0.25}s` }}>
            <button
              type="button"
              onClick={() => downloadKeepsake({ to: personalization?.to ?? null, from: personalization?.from ?? null })}
              className="shimmer-sweep flex w-full items-center justify-center gap-2 rounded-sm border border-pine/60 bg-pine px-6 py-3 font-cinzel text-[11px] tracking-wide2 text-parchment-bright transition-colors duration-300 hover:bg-[#3a5a4a] sm:w-auto"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              SAVE THIS MEMORY
            </button>
          </div>

          {/* maker's hallmark at the bottom of the sheet */}
          <div className={`letter-fade ${visible ? 'is-visible' : ''} mt-12 flex flex-col items-center border-t border-gold/30 pt-9 text-center`} style={{ transitionDelay: `${0.65 + PARAGRAPHS.length * 0.25}s` }}>
            <WaxSealMark size={64} />
            <p className="mt-5 font-cinzel text-[10px] tracking-wide2 text-[#40331f]/60 sm:text-[11px]">
              CRAFTED WITH TIMELESS INTENTION BY ORZI 1998
            </p>
            <a
              href="https://orzi1998.com/bracelets.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-cinzel text-[11px] tracking-wide2 text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-[#a3813f] sm:text-xs"
            >
              EXPLORE THE BRACELET COLLECTION
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
