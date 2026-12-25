import type React from 'react'

import { Mark } from '@/presentation/components/mark'

import './yams-mark.sass'

/** A five, thrown. */
export const YamsMark: React.FC = () => (
  <Mark>
    <circle className='violet' cx='24' cy='24' r='20' />
    <g className='mark-pips'>
      <circle cx='15.5' cy='15.5' r='3.4' />
      <circle cx='32.5' cy='15.5' r='3.4' />
      <circle cx='24' cy='24' r='3.4' />
      <circle cx='15.5' cy='32.5' r='3.4' />
      <circle cx='32.5' cy='32.5' r='3.4' />
    </g>
  </Mark>
)
