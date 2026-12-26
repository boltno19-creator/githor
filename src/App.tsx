import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import Envelope from '@/components/Envelope';
import Letter from '@/components/Letter';
import { GoldenDustLayer, TwinkleLayer, StarWatermark } from '@/components/atmosphere';
import { usePersonalization } from '@/lib/personalization';
import { setMuted } from '@/lib/audio';
import { GIFT_MESSAGE, GIFT_SENDER, GIFT_SUBTITLE, type GiftMessageDraft } from '@/config/giftMessage';
import DevEditor from '@/components/DevEditor';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [draft, setDraft] = useState<GiftMessageDraft | null>(null);
  const [editorVisible, setEditorVisible] = useState(true);
  const personalization = usePersonalization();

  const message = {
    paragraphs: draft?.paragraphs ?? GIFT_MESSAGE,
    subtitle: draft?.subtitle ?? GIFT_SUBTITLE,
    sender: draft?.sender ?? GIFT_SENDER,
  };
  const scrollTimeoutRef = useRef<number | null>(null);

  // Lock scrolling until the envelope is opened; reset to top on load/reload.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const root = document.documentElement;
    const body = document.body;
    if (!opened) {
      root.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    } else {
      root.style.overflow = '';
      body.style.overflow = '';
    }
    return () => {
      root.style.overflow = '';
      body.style.overflow = '';
    };
  }, [opened]);

  // Block wheel / touch / keyboard scroll attempts while locked.
  useEffect(() => {
    if (opened) return;
    const prevent = (e: Event) => {
      e.preventDefault();
    };
    const preventKeys = (e: KeyboardEvent) => {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (keys.includes(e.key)) e.preventDefault();
    };
    window.addEventListener('wheel', prevent, { passive: false });
    window.addEventListener('touchmove', prevent, { passive: false });
    window.addEventListener('keydown', preventKeys);
    return () => {
      window.removeEventListener('wheel', prevent);
      window.removeEventListener('touchmove', prevent);
      window.removeEventListener('keydown', preventKeys);
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    setOpened((prev) => {
      if (prev) return prev;
      scrollTimeoutRef.current = window.setTimeout(() => {
        document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 1800);
      return true;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <main className="min-h-screen bg-navy text-parchment">
      {/* Section 1 — Hero & Envelope */}
      <section
        className={`relative flex min-h-screen flex-col items-center overflow-hidden bg-navy ${opened ? '' : 'fixed inset-0'}`}
      >
        <GoldenDustLayer count={36} />
        <TwinkleLayer count={26} />
        <StarWatermark />
        {/* soft radial glow behind the envelope */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 44%, rgba(197,160,89,0.13) 0%, transparent 70%)' }}
        />

        <header className="relative z-10 flex w-full flex-col items-center pb-2 pt-12 sm:pt-16">
          <p className="font-cinzel text-[11px] tracking-luxe text-gold/60">ORZI 1998</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-px w-10 bg-gold/40" />
            <span className="h-1 w-1 rotate-45 bg-gold/60" />
            <span className="h-px w-10 bg-gold/40" />
          </div>
        </header>

        <div className="relative z-10 flex flex-1 items-center justify-center px-6 pb-10 pt-2">
          <Envelope opened={opened} onOpen={handleOpen} personalization={personalization} />
        </div>

        {/* minimal mute/unmute control */}
        <button
          type="button"
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          onClick={() => {
            setMuted(!muted);
            setMutedState(!muted);
          }}
          className={`fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy/80 text-gold-soft backdrop-blur-sm transition-all duration-300 hover:border-gold/70 hover:text-gold-faint ${
            opened ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          {muted ? <VolumeX className="h-4 w-4" strokeWidth={1.5} /> : <Volume2 className="h-4 w-4" strokeWidth={1.5} />}
        </button>
      </section>

      {/* Section 2 — The Letter (revealed after opening) */}
      <section
        className={`relative flex w-full flex-col items-center overflow-hidden bg-navy transition-opacity duration-1000 ${
          opened ? 'opacity-100' : 'pointer-events-none h-0 opacity-0'
        }`}
        aria-hidden={!opened}
      >
        <TwinkleLayer count={18} />
        <Letter personalization={personalization} message={message} />
      </section>

      {/* Footer */}
      <footer
        className={`relative border-t border-gold/20 bg-navy-deep px-6 py-10 text-center transition-opacity duration-1000 ${
          opened ? 'opacity-100' : 'hidden'
        }`}
      >
        <p className="font-cinzel text-[11px] tracking-wide2 text-parchment/60 sm:text-xs">
          TIMELESS. REFINED. AUTHENTIC.
        </p>
        <a
          href="https://orzi1998.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block font-letter text-base text-gold-soft underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-faint sm:text-lg"
        >
          orzi1998.com
        </a>
      </footer>

      {import.meta.env.DEV && editorVisible && (
        <DevEditor draft={draft} onChange={setDraft} onClose={() => setEditorVisible(false)} />
      )}
    </main>
  );
}
