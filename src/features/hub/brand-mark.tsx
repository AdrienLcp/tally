import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** Tally's mark: the five of a die, each pip a pawn of the box. */
export const BrandMark: React.FC = () => (
  <Mark className='brand-mark'>
    <circle className='red' cx='10.5' cy='10.5' r='6.5' />
    <circle className='blue' cx='37.5' cy='10.5' r='6.5' />
    <circle className='yellow' cx='24' cy='24' r='6.5' />
    <circle className='green' cx='10.5' cy='37.5' r='6.5' />
    <circle className='violet' cx='37.5' cy='37.5' r='6.5' />
  </Mark>
)
