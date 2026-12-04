import { Option } from '@detaditya/gado'
import { SkipInput } from './skip-input'

// --- Unit ---

export type SkipSource = 'key' | 'wheel' | 'swipe'

/** The visitor wants to move on, so the intro should jump to its end. */
export type SkipIntent = { readonly source: SkipSource }

// --- Private ---

const FORWARD_KEYS: ReadonlySet<string> = new Set(['ArrowDown', 'PageDown', 'End', ' ', 'Enter', 'Escape'])
const MIN_SWIPE_UP_PX = 24

const intent = (source: SkipSource): Option<SkipIntent> => Option.some({ source })

// --- Constructors ---

/**
 * Only moving forward skips: scrolling down, swiping up, or a forward key. Scrolling up or any
 * other key must not end the intro.
 */
export const parseSkipIntent = (input: SkipInput): Option<SkipIntent> =>
  SkipInput.match(input, {
    keyPressed: ({ key }) => (FORWARD_KEYS.has(key) ? intent('key') : Option.none()),
    wheeled: ({ deltaY }) => (deltaY > 0 ? intent('wheel') : Option.none()),
    swiped: ({ startY, currentY }) => (startY - currentY > MIN_SWIPE_UP_PX ? intent('swipe') : Option.none()),
  })
