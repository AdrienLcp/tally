import { createI18n } from '@adrienlcp/i18n'

import { FR_DICTIONARY } from './dictionary-fr'

/** French is the reference every key is typed from; English is held to it. */
export const i18n = createI18n({
  defaultLocale: 'fr',
  dictionaries: {
    en: () => import('./dictionary-en'),
    fr: FR_DICTIONARY
  }
})
