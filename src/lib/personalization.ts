import { useMemo } from 'react';

export interface Personalization {
  to: string | null;
  from: string | null;
}

function readNames(): Personalization {
  if (typeof window === 'undefined') return { to: null, from: null };
  try {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to')?.trim();
    const from = params.get('from')?.trim();
    return {
      to: to ? to.slice(0, 40) : null,
      from: from ? from.slice(0, 40) : null,
    };
  } catch {
    return { to: null, from: null };
  }
}

export function usePersonalization(): Personalization {
  return useMemo(readNames, []);
}

/** "For {Name}" when ?to= is present; otherwise "For Someone Special". */
export function headingFor(p: Personalization | null): { line1: string; line2: string | null } {
  if (p?.to) return { line1: 'For', line2: p.to };
  return { line1: 'For', line2: 'Someone Special' };
}

/** "With all my love, Ahmed" when ?from= is present; otherwise null (fall back to default). */
export function fromLine(p: Personalization | null): string | null {
  return p?.from ? `With all my love, ${p.from}` : null;
}
