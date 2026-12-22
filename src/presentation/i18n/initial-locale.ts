import { preferredLocales } from '@/infrastructure/browser'
import { readStoredLocale } from '@/infrastructure/storage/locale-storage'

import { i18n } from './i18n'
import type { Locale } from './locale'

/**
 * The locale the app opens in: the one chosen on this device, else the one
 * negotiated over the browser's languages. Stamped on `<html lang>` so the
 * browser does not offer to translate French text it believes is English.
 */
export const applyInitialLocale = (): Locale => {
  const stored = readStoredLocale()
  const locale =
    stored.status === 'success' && stored.data !== null
      ? stored.data
      : i18n.negotiate(preferredLocales())

  document.documentElement.lang = locale

  return locale
}
