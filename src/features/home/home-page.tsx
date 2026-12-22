import type React from 'react'

import { useUpdateAtRest } from '@/infrastructure/pwa/app-update'
import { paths } from '@/infrastructure/router/navigation'
import { Main } from '@/presentation/components/main'
import { TextLink } from '@/presentation/components/text-link'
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
      {/* Until step 02 is measured: an installed app opens here, with no address bar to reach the lab. */}
      <p>
        <TextLink href={paths.touchLab}>{translate('touchLab.title')}</TextLink>
      </p>
      <ThemeSwitch />
    </Main>
  )
}
