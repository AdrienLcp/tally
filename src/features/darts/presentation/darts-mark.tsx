import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** The board from the front, a dart beside its bull. */
export const DartsMark: React.FC = () => (
  <Mark>
    <circle className='green' cx='24' cy='24' r='20' />
    <circle className='yellow' cx='24' cy='24' r='12.5' />
    <circle className='red' cx='24' cy='24' r='5' />
    <circle className='blue' cx='38' cy='12' r='4.5' />
  </Mark>
)
