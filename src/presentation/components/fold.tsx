import type React from 'react'

import './fold.sass'

type FoldProps = {
  children: React.ReactNode
  isOpen: boolean
}

/**
 * A block that opens and closes its own place: its height folds while it
 * fades, so what stands under it glides instead of jumping. Closed, it stays
 * in the page, out of reach of sight, focus and assistive technology.
 */
export const Fold: React.FC<FoldProps> = ({ children, isOpen }) => (
  <div className='fold' data-closed={isOpen ? undefined : ''} inert={!isOpen}>
    <div className='fold-content'>{children}</div>
  </div>
)
