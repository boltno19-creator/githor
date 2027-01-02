# Project memory

## Product intent & audience

- Standalone gift message page, deliberately separate from the "ORZI 1998" project.
- Delivers a single animated/unfolding gift card + letter experience meant to be handed off as a static bundle.
- Hard constraint: no database, no backend, no auth, no extra dependencies — lightweight, download-and-upload deployment (manual static hosting).
- Workflow: user edits the message via the dev-only editor, copies the config snippet, pastes it into `src/config/giftMessage.ts`, then downloads the project as-is.

## Brand personality & voice

- Quiet luxury: restrained, intimate, timeless; a personal token rather than a marketing page.
- Letter-style voice with a subtitle ("A timeless piece, for a timeless bond") and a sign-off ("Always Yours").

## Visual design & UX direction

- Palette: Deep Navy `#243247`, Warm Beige `#e7ddcc`, subtle gold accents (hairlines).
- Typography: Cinzel for headings; **Amiri** (Google Fonts) for the letter message body with `font-family: 'Amiri', serif` and **RTL direction** — the message is intended to be Arabic. Greeting line, sign-off, and headings keep the existing elegant serif styling.
- Main card layout stays clean and uncluttered; editor chrome must never affect the guest-facing presentation.
- Blank lines in the editor textarea map to letter paragraphs; subtitle and sign-off are also editable inline with live preview.

## Decisions, constraints & rationale

- Single source of truth: `src/config/giftMessage.ts` exports `GIFT_MESSAGE`, `GIFT_SENDER`, `GIFT_SUBTITLE`; all rendering derives from it.
- Dev-only editor bar gated by `import.meta.env.DEV` / excluded via `import.meta.env.PROD` so it never ships in production builds.
- Editor bar includes: textarea for message, subtitle/sign-off fields, "Copy Config Code" (clipboard of the ready-to-paste config snippet), "Download Config.ts" fallback (for clipboard-blocked browsers), plus collapse/hide controls.
- Amiri loaded via Google Fonts link so the font ships with the static download; RTL applies only to message paragraphs, not the rest of the card.
- Framework: Vite + React. Typecheck and production build verified passing.
- No authentication anywhere; nothing sensitive to store.

## Open questions & assumptions

- Assumes manual deployment (download → upload) is the permanent workflow, not a temporary step.
- Current config message text is still English but renders RTL in Amiri; user is expected to paste the real Arabic message via the editor.
- Whether the sign-off/subtitle should also switch to Amiri/RTL is unconfirmed — for now they remain in the original serif styling.