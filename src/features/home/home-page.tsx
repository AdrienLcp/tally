import type React from 'react'

import { useUpdateAtRest } from '@/infrastructure/pwa/app-update'
import { Main } from '@/presentation/components/main'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { ThemeSwitch } from '@/presentation/theme-switch'

import { BrandMark } from './brand-mark'

import './home-page.sass'

export const HomePage: React.FC = () => {
  const translate = useTranslate()
  useUpdateAtRest()

  return (
    <Main className='home-page'>
      <header className='brand'>
        <BrandMark />
        <h1 className='app-name'>{translate('app.name')}</h1>
      </header>
      <ThemeSwitch />
    </Main>
  )
}
