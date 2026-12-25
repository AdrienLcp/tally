import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** Five players round a table. */
export const TarotMark: React.FC = () => (
  <Mark>
    <circle className='red' cx='24' cy='9' r='6.5' />
    <circle className='blue' cx='38.7' cy='19.7' r='6.5' />
    <circle className='yellow' cx='33.1' cy='37' r='6.5' />
    <circle className='green' cx='14.9' cy='37' r='6.5' />
    <circle className='violet' cx='9.3' cy='19.7' r='6.5' />
  </Mark>
)
