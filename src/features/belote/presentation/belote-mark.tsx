import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** Four players round a table, partners facing each other. */
export const BeloteMark: React.FC = () => (
  <Mark>
    <circle className='red' cx='24' cy='9.5' r='7.5' />
    <circle className='blue' cx='38.5' cy='24' r='7.5' />
    <circle className='red' cx='24' cy='38.5' r='7.5' />
    <circle className='blue' cx='9.5' cy='24' r='7.5' />
  </Mark>
)
