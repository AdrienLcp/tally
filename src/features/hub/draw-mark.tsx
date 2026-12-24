import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** The draw's mark: five fingertips on the screen, one of them ringed. */
export const DrawMark: React.FC = () => (
  <Mark className='draw-mark'>
    <circle className='red' cx='10' cy='14' r='4.5' />
    <circle className='drawn-ring' cx='34' cy='12' r='9.5' />
    <circle className='blue' cx='34' cy='12' r='5' />
    <circle className='yellow' cx='41' cy='33' r='4.5' />
    <circle className='green' cx='22' cy='41' r='4.5' />
    <circle className='violet' cx='7' cy='33' r='4.5' />
  </Mark>
)
