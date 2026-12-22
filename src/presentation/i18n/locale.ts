/** Every locale the app ships, the reference first. */
export const LOCALES = ['fr', 'en'] as const

export type Locale = (typeof LOCALES)[number]
