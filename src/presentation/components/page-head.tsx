import type React from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { IconLink } from './icon-button'
import { BackIcon } from './icons'

import './page-head.sass'

type PageHeadProps = {
  /** One icon at the far end: what this page opens beside itself. */
  action?: React.ReactNode
  /** Where the way back leads. */
  backHref: string
  /** What tells this page from another of its name: a sheet's variant. */
  caption?: string
  title: string
}

/** The head of a page off the hub: the way back, then its name. */
export const PageHead: React.FC<PageHeadProps> = ({
  action,
  backHref,
  caption,
  title
}) => {
  const translate = useTranslate()

  return (
    <header className='page-head'>
      <IconLink href={backHref} label={translate('common.back')}>
        <BackIcon aria-hidden='true' />
      </IconLink>
      <div className='page-names'>
        <h1 className='page-name'>{title}</h1>
        {caption !== undefined && <p className='page-caption'>{caption}</p>}
      </div>
      {action}
    </header>
  )
}
