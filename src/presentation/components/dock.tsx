import type React from 'react'

import { Fold } from './fold'

import './dock.sass'

type DockProps = {
  children: React.ReactNode
  isOpen: boolean
  /** What the dock fills: « Léa, Brelan ». */
  label: string
}

/** Keys stuck to the bottom of the screen while something above them is picked. */
export const Dock: React.FC<DockProps> = ({ children, isOpen, label }) => (
  <div className='dock' data-closed={isOpen ? undefined : ''}>
    <Fold isOpen={isOpen}>
      <section aria-label={label} className='dock-content'>
        {children}
      </section>
    </Fold>
  </div>
)
