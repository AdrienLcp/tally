import type React from 'react'

import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useI18n } from '@/presentation/i18n/i18n-context'
import { LOCALES, type Locale } from '@/presentation/i18n/locale'

/** The app's language, each one named in itself. */
export const LanguageSwitch: React.FC = () => {
  const { locale, setLocale, translate } = useI18n()

  return (
    <SegmentedChoice<Locale>
      aria-label={translate('language.label')}
      onChange={setLocale}
      options={LOCALES.map((candidate) => ({
        label: translate(`language.names.${candidate}`),
        value: candidate
      }))}
      value={locale}
    />
  )
}
