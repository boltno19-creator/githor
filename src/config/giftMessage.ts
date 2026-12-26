/**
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
  'My dearest,',
  'Before anything else — thank you. Thank you for every ordinary morning you have turned into something I look forward to, and for being the warmest, truest thing in my life.',
  'There is a quiet kind of magic in the way you move through the world: the softness in your voice, the light you bring into a room, the way everything slows down and settles when we are together. For me, all of it points back to you. You are the brightest part of every memory I treasure — and of every one I have not made yet.',
  'Inside this box is something small and carefully made — but it is not really about the piece itself. It is about what it stands for. Just like the hands that shaped it, some things only grow more beautiful with time. Like us. Like this.',
  'So keep it close. Let it catch the light the way you catch everyone\u2019s attention without even trying. And whenever you wear it, remember this: you are loved more deeply than you know, today and always.',
  'May your days be warm, your heart be light, and everything ahead be everything you hoped for.',
];

/** Italic line under the recipient's name. */
export const GIFT_SUBTITLE = 'A timeless piece, for a timeless bond';

/** Sign-off line at the end of the letter. */
export const GIFT_SENDER = 'Always Yours';
