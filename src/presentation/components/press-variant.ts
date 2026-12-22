/**
 * How a button, or a link that looks like one, is drawn (default: `'bare'`):
 * - `'primary'` — a pill filled with the ink, the page's one main action
 * - `'pill'` — a pill, the actions beside it
 * - `'small'` — a shorter pill, at the head of a list it acts on
 * - `'quiet'` — underlined words, for an action that must not draw the eye
 * - `'bare'` — no look: the caller styles it
 */
export type PressVariant = 'bare' | 'pill' | 'primary' | 'quiet' | 'small'
