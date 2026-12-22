import type React from 'react'

import { useUpdateAtRest } from '@/infrastructure/pwa/app-update'
import { Main } from '@/presentation/components/main'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './home-page.sass'

export const HomePage: React.FC = () => {
  const translate = useTranslate()
  useUpdateAtRest()

  return (
    <Main className='home-page'>
      <h1>{translate('app.name')}</h1>
      <p>{translate('home.tagline')}</p>
    </Main>
  )
}
