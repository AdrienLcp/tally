import { useState } from 'react'

/**
 * `value`, or the last one it held while it is `null`: what a block that
 * folds away keeps showing until it is gone.
 */
export const useLast = <Value>(value: Value | null): Value | null => {
  const [last, setLast] = useState(value)

  if (value !== null && value !== last) {
    setLast(value)
  }

  return value ?? last
}
