import type React from 'react'
import { useState } from 'react'
import { flushSync } from 'react-dom'

import { preferredLocales } from '@/infrastructure/browser'
import { warnOnFailure } from '@/infrastructure/diagnostics'
import { writeStoredLocale } from '@/infrastructure/storage/locale-storage'
import { I18nProvider as ReactAriaI18nProvider } from '@/presentation/components/i18n-provider'

import { i18n } from './i18n'
import { I18nContext, useI18n } from './i18n-context'
import type { Locale } from './locale'
import { REGIONAL_LOCALES } from './regional-locales'
import type { Translate } from './translation'

export const useTranslate = (): Translate => useI18n().translate

type Reading = {
  locale: Locale
  translate: Translate
}

type I18nProviderProps = {
  children: React.ReactNode
  /** The language `main.tsx` loaded before the first render. */
  initial: Reading
}

/** Every word changes at once: the page cross-fades into its other language. */
const crossFade = (change: () => void): void => {
  if ('startViewTransition' in document) {
    document.startViewTransition(() => flushSync(change))
  } else {
    change()
  }
}

export const I18nProvider: React.FC<I18nProviderProps> = ({
  children,
  initial
}) => {
  const [reading, setReading] = useState(initial)

  const setLocale = (locale: Locale): void => {
    void i18n
      .load(locale, { formatLocale: preferredLocales() })
      .then((translate) => {
        warnOnFailure(
          writeStoredLocale(locale),
          'The language could not be remembered'
        )
        document.documentElement.lang = locale
        crossFade(() => setReading({ locale, translate }))
      })
  }

  return (
    <I18nContext value={{ ...reading, setLocale }}>
      <ReactAriaI18nProvider locale={REGIONAL_LOCALES[reading.locale]}>
        {children}
      </ReactAriaI18nProvider>
    </I18nContext>
  )
}
