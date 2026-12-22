import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** Two boules and the jack. */
export const PetanqueMark: React.FC = () => (
  <Mark>
    <circle className='red' cx='13.5' cy='31.5' r='11' />
    <circle className='blue' cx='34.5' cy='15' r='11' />
    <circle className='yellow' cx='37.5' cy='38.5' r='4.5' />
  </Mark>
)
