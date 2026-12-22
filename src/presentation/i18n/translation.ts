import type { DotPath, PlainKey, Translator } from '@adrienlcp/i18n'

import type { FR_DICTIONARY } from './dictionary-fr'

export type TranslationKey = DotPath<typeof FR_DICTIONARY>

export type PlainTranslationKey = PlainKey<typeof FR_DICTIONARY>

export type Translate = Translator<typeof FR_DICTIONARY>
