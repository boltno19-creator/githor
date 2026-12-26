import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Download, X } from 'lucide-react';
import {
  GIFT_MESSAGE,
  GIFT_SENDER,
  GIFT_SUBTITLE,
  type GiftMessageDraft,
} from '@/config/giftMessage';

interface DevEditorProps {
  draft: GiftMessageDraft | null;
  onChange: (draft: GiftMessageDraft) => void;
  onClose: () => void;
}

function buildConfigFile(d: GiftMessageDraft): string {
  const paragraphs = d.paragraphs.map((p) => `  ${JSON.stringify(p)},`).join('\n');
  return `/**
 * Central gift message.
 *
 * This is the ONLY place the letter's words are defined — edit the values
 * below (or use the in-app editor bar in dev mode, which generates this
 * exact file) and the whole page updates.
 */

export interface GiftMessageDraft {
  paragraphs: string[];
  subtitle: string;
  sender: string;
}

/** The letter's body, one paragraph per entry. In the editor, paragraphs are separated by a blank line. */
export const GIFT_MESSAGE: string[] = [
${paragraphs}
];

/** Italic line under the recipient's name. */
export const GIFT_SUBTITLE = ${JSON.stringify(d.subtitle)};

/** Sign-off line at the end of the letter. */
export const GIFT_SENDER = ${JSON.stringify(d.sender)};
`;
}

export default function DevEditor({ draft, onChange, onClose }: DevEditorProps) {
  const [expanded, setExpanded] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const current: GiftMessageDraft = draft ?? {
    paragraphs: GIFT_MESSAGE,
    subtitle: GIFT_SUBTITLE,
    sender: GIFT_SENDER,
  };

  const update = (patch: Partial<GiftMessageDraft>) => {
    onChange({ ...current, ...patch });
  };

  const handleParagraphs = (value: string) => {
    update({
      paragraphs: value
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildConfigFile(current));
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2200);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildConfigFile(current)], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'giftMessage.ts';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-gold/40 bg-navy-deep/95 text-parchment shadow-[0_-10px_30px_rgba(0,0,0,0.4)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-cinzel text-[10px] tracking-wide2 text-gold-soft sm:text-[11px]">
            MESSAGE EDITOR — DEV ONLY
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? 'Collapse editor' : 'Expand editor'}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 text-gold-soft transition-colors hover:border-gold/70 hover:text-gold-faint"
            >
              {expanded ? <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} /> : <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.5} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Hide editor bar"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 text-gold-soft transition-colors hover:border-gold/70 hover:text-gold-faint"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {expanded && (
          <>
            <textarea
              value={current.paragraphs.join('\n\n')}
              onChange={(e) => handleParagraphs(e.target.value)}
              spellCheck={false}
              placeholder={'Paste or type the message here.\n\nSeparate paragraphs with a blank line.'}
              className="h-40 w-full resize-y rounded-sm border border-gold/30 bg-navy/80 px-3 py-2.5 font-mono text-xs leading-relaxed text-parchment placeholder:text-parchment/40 focus:border-gold/60 focus:outline-none"
            />

            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="font-cinzel text-[9px] tracking-wide2 text-parchment/60">SUBTITLE</span>
                <input
                  type="text"
                  value={current.subtitle}
                  onChange={(e) => update({ subtitle: e.target.value })}
                  className="rounded-sm border border-gold/30 bg-navy/80 px-3 py-1.5 text-xs text-parchment focus:border-gold/60 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-cinzel text-[9px] tracking-wide2 text-parchment/60">SIGN-OFF</span>
                <input
                  type="text"
                  value={current.sender}
                  onChange={(e) => update({ sender: e.target.value })}
                  className="rounded-sm border border-gold/30 bg-navy/80 px-3 py-1.5 text-xs text-parchment focus:border-gold/60 focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-2 rounded-sm border border-gold/60 bg-gold/15 px-4 py-2 font-cinzel text-[10px] tracking-wide2 text-gold-faint transition-colors hover:bg-gold/25"
              >
                {copied ? <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />}
                {copied ? 'COPIED' : 'COPY CONFIG CODE'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-sm border border-gold/30 px-4 py-2 font-cinzel text-[10px] tracking-wide2 text-gold-soft transition-colors hover:border-gold/60 hover:text-gold-faint"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                DOWNLOAD CONFIG.TS
              </button>
              {copyError && (
                <span className="text-[11px] text-[#e8a0a0]">Copy failed — use Download instead.</span>
              )}
            </div>
            <p className="text-[10px] leading-relaxed text-parchment/50">
              Paste the copied code over the contents of <span className="font-mono">src/config/giftMessage.ts</span> (or
              drop the downloaded file in its place) before downloading the project.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
