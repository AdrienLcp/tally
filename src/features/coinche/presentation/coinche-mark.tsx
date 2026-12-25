import type React from 'react'

import { Mark } from '@/presentation/components/mark'

import './coinche-mark.sass'

/** Belote's table in other colours, struck in its middle: coinched. */
export const CoincheMark: React.FC = () => (
  <Mark>
    <circle className='green' cx='24' cy='9.5' r='7.5' />
    <circle className='yellow' cx='38.5' cy='24' r='7.5' />
    <circle className='green' cx='24' cy='38.5' r='7.5' />
    <circle className='yellow' cx='9.5' cy='24' r='7.5' />
    <circle className='mark-centre' cx='24' cy='24' r='4' />
  </Mark>
)
