/**
 * The most fingers a draw asks a screen to carry: what an iPhone holds, and
 * what both phones measured held (`docs/architecture.md`, _The draw_).
 */
export const MAX_FINGERS = 5

/** One finger resting on the surface. */
export type Finger = {
  /** The browser's own name for the touch. */
  readonly id: number
  /** Which of the five places it took, the lowest one free: its colour. */
  readonly seat: number
  readonly x: number
  readonly y: number
}

/** A finger just gone, drawn while it leaves. */
export type LeavingFinger = Finger & { readonly key: string }

export type FingerTable = {
  /** The fingers that take part, five at most, in the order they came down. */
  readonly fingers: readonly Finger[]
  /** The touches past the fifth, by their id: nothing is drawn while one rests. */
  readonly extraIds: readonly number[]
  readonly leaving: readonly LeavingFinger[]
  /** Grows with each finger that comes or goes: the wait starts again with it. */
  readonly gathering: number
  /** How many fingers in a row the system took back, none lifted or laid between. */
  readonly takenBackInRow: number
}

export type Touch =
  | {
      readonly id: number
      readonly type: 'down'
      readonly x: number
      readonly y: number
    }
  | {
      readonly id: number
      readonly type: 'moved'
      readonly x: number
      readonly y: number
    }
  | { readonly id: number; readonly type: 'lifted' }
  /** The system ended the touch itself: `pointercancel`. */
  | { readonly id: number; readonly type: 'taken-back' }
  /** A leaving finger is out of sight. */
  | { readonly key: string; readonly type: 'gone' }
  /** The table draws again, from no finger. */
  | { readonly type: 'cleared' }

export const EMPTY_FINGER_TABLE: FingerTable = {
  extraIds: [],
  fingers: [],
  gathering: 0,
  leaving: [],
  takenBackInRow: 0
}

const SEATS = Array.from({ length: MAX_FINGERS }, (_, seat) => seat)

const withFingerDown = (
  table: FingerTable,
  { id, x, y }: { id: number; x: number; y: number }
): FingerTable => {
  if (table.extraIds.includes(id)) {
    return table
  }

  if (table.fingers.some((finger) => finger.id === id)) {
    return withFingerMoved(table, { id, x, y })
  }

  const freeSeat = SEATS.find((seat) =>
    table.fingers.every((finger) => finger.seat !== seat)
  )
  const came = {
    ...table,
    gathering: table.gathering + 1,
    takenBackInRow: 0
  }

  return freeSeat === undefined
    ? { ...came, extraIds: [...table.extraIds, id] }
    : { ...came, fingers: [...table.fingers, { id, seat: freeSeat, x, y }] }
}

const withFingerMoved = (
  table: FingerTable,
  { id, x, y }: { id: number; x: number; y: number }
): FingerTable => ({
  ...table,
  fingers: table.fingers.map((finger) =>
    finger.id === id ? { ...finger, x, y } : finger
  )
})

const withFingerGone = ({
  id,
  table,
  wasTakenBack
}: {
  id: number
  table: FingerTable
  wasTakenBack: boolean
}): FingerTable => {
  const went = { ...table, gathering: table.gathering + 1 }

  if (table.extraIds.includes(id)) {
    return { ...went, extraIds: table.extraIds.filter((extra) => extra !== id) }
  }

  const gone = table.fingers.find((finger) => finger.id === id)

  if (gone === undefined) {
    return table
  }

  return {
    ...went,
    fingers: table.fingers.filter((finger) => finger !== gone),
    leaving: [
      ...table.leaving,
      { ...gone, key: `${table.gathering}:${gone.seat}` }
    ],
    takenBackInRow: wasTakenBack ? table.takenBackInRow + 1 : 0
  }
}

export const touchFingerTable = (
  table: FingerTable,
  touch: Touch
): FingerTable => {
  switch (touch.type) {
    case 'down':
      return withFingerDown(table, touch)
    case 'moved':
      return withFingerMoved(table, touch)
    case 'lifted':
      return withFingerGone({ id: touch.id, table, wasTakenBack: false })
    case 'taken-back':
      return withFingerGone({ id: touch.id, table, wasTakenBack: true })
    case 'gone':
      return {
        ...table,
        leaving: table.leaving.filter((finger) => finger.key !== touch.key)
      }
    case 'cleared':
      return { ...EMPTY_FINGER_TABLE, gathering: table.gathering + 1 }
    default:
      return touch satisfies never
  }
}

/**
 * Where a table stands before its draw:
 * - `'empty'` — no finger rests
 * - `'short'` — fewer than the draw needs
 * - `'gathered'` — enough of them: the wait runs
 * - `'overfull'` — one finger too many, resting past the fifth or, on a
 *   screen that carries five and takes them all back at the sixth, just gone
 *   with the five others
 */
export type FingerTableStatus = 'empty' | 'gathered' | 'overfull' | 'short'

export const fingerTableStatus = ({
  fewest,
  table
}: {
  /** The fewest fingers the draw asked for decides anything between. */
  fewest: number
  table: FingerTable
}): FingerTableStatus => {
  if (table.extraIds.length > 0 || table.takenBackInRow >= MAX_FINGERS) {
    return 'overfull'
  }

  if (table.fingers.length === 0) {
    return 'empty'
  }

  return table.fingers.length < fewest ? 'short' : 'gathered'
}
