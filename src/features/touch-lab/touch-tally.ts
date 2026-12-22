/** One finger resting on the surface, and where. */
export type Finger = {
  id: number
  x: number
  y: number
}

/**
 * One try, from the first finger down to the last one gone. Its figures stay
 * until the next first finger, so they are read with both hands free.
 */
export type TouchTally = {
  fingers: readonly Finger[]
  highestCount: number
  /** Fingers the system took back while they were still down. */
  takenAwayCount: number
}

export type TouchChange =
  | { finger: Finger; type: 'down' }
  | { finger: Finger; type: 'moved' }
  | { fingerId: number; type: 'lifted' }
  | { fingerId: number; type: 'taken-away' }

export const EMPTY_TOUCH_TALLY: TouchTally = {
  fingers: [],
  highestCount: 0,
  takenAwayCount: 0
}

const isDown = (tally: TouchTally, fingerId: number): boolean =>
  tally.fingers.some((finger) => finger.id === fingerId)

const fingersWithout = (
  tally: TouchTally,
  fingerId: number
): readonly Finger[] => tally.fingers.filter((finger) => finger.id !== fingerId)

const withFingerDown = (tally: TouchTally, finger: Finger): TouchTally => {
  const startsTry = tally.fingers.length === 0
  const fingers = [...fingersWithout(tally, finger.id), finger]

  return {
    fingers,
    highestCount: Math.max(startsTry ? 0 : tally.highestCount, fingers.length),
    takenAwayCount: startsTry ? 0 : tally.takenAwayCount
  }
}

export const tallyTouch = (
  tally: TouchTally,
  change: TouchChange
): TouchTally => {
  switch (change.type) {
    case 'down':
      return withFingerDown(tally, change.finger)
    case 'moved':
      return {
        ...tally,
        fingers: tally.fingers.map((finger) =>
          finger.id === change.finger.id ? change.finger : finger
        )
      }
    case 'lifted':
      return { ...tally, fingers: fingersWithout(tally, change.fingerId) }
    case 'taken-away':
      return isDown(tally, change.fingerId)
        ? {
            ...tally,
            fingers: fingersWithout(tally, change.fingerId),
            takenAwayCount: tally.takenAwayCount + 1
          }
        : tally
    default:
      return change satisfies never
  }
}
