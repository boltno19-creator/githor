import { useMemo } from 'react';

interface Particle {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: string;
  opacity: number;
}

function makeRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function useGoldenDust(count: number, seed = 42): Particle[] {
  return useMemo(() => {
    const rand = makeRandom(seed);
    return Array.from({ length: count }, () => {
      const size = 2 + rand() * 4;
      return {
        left: `${rand() * 100}%`,
        size,
        duration: 9 + rand() * 16,
        delay: -rand() * 25,
        drift: `${(rand() - 0.5) * 12}vw`,
        opacity: 0.3 + rand() * 0.55,
      };
    });
  }, [count, seed]);
}

export function GoldenDustLayer({ count = 36 }: { count?: number }) {
  const particles = useGoldenDust(count);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="dust-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ['--p-drift' as string]: p.drift,
            ['--p-opacity' as string]: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

interface Twinkle {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
}

export function TwinkleLayer({ count = 26, seed = 42 }: { count?: number; seed?: number }) {
  const twinkles = useMemo<Twinkle[]>(() => {
    const rand = makeRandom(seed);
    return Array.from({ length: count }, () => ({
      left: `${rand() * 100}%`,
      top: `${rand() * 100}%`,
      size: 1 + rand() * 2.2,
      dur: 2.5 + rand() * 4,
      delay: rand() * 5,
    }));
  }, [count, seed]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {twinkles.map((t, i) => (
        <span
          key={i}
          className="twinkle"
          style={{
            left: t.left,
            top: t.top,
            width: t.size,
            height: t.size,
            ['--t-dur' as string]: `${t.dur}s`,
            ['--t-delay' as string]: `${t.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function StarWatermark() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
      <svg
        className="star-drift opacity-[0.05]"
        width="620"
        height="620"
        viewBox="0 0 200 200"
        fill="none"
        stroke="#c5a059"
        strokeWidth="0.6"
      >
        <circle cx="100" cy="100" r="88" />
        <circle cx="100" cy="100" r="60" />
        <path d="M100 14 L118 82 L186 100 L118 118 L100 186 L82 118 L14 100 L82 82 Z" />
        <path d="M100 40 L110 90 L160 100 L110 110 L100 160 L90 110 L40 100 L90 90 Z" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * 60}
              y1={100 + Math.sin(a) * 60}
              x2={100 + Math.cos(a) * 88}
              y2={100 + Math.sin(a) * 88}
            />
          );
        })}
      </svg>
    </div>
  );
}
