import { classNames } from '@adrienlcp/react'
import type React from 'react'

import './mark.sass'

type MarkProps = {
  /** Circles, each of a pawn's colour by its class: `red`, `blue`, `yellow`, `green`, `violet`. */
  children: React.ReactNode
  className?: string
}

/** A mark drawn in pawns on a 48 by 48 board: the app's own, a game's on the hub. Decorative beside its name. */
export const Mark: React.FC<MarkProps> = ({ children, className }) => (
  <svg
    aria-hidden='true'
    className={classNames('mark', className)}
    viewBox='0 0 48 48'
  >
    {children}
  </svg>
)
