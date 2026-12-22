/** Epoch milliseconds, the one read of the wall clock. */
export const nowMs = (): number => Date.now()

const twoDigits = (value: number): string => String(value).padStart(2, '0')

/** The device's calendar day, as `2026-12-22`: the one a backup file is named by. */
export const todayIsoDay = (): string => {
  const now = new Date(nowMs())

  return [
    now.getFullYear(),
    twoDigits(now.getMonth() + 1),
    twoDigits(now.getDate())
  ].join('-')
}

/** An ISO day as the reader's language writes a date, « 22 décembre 2026 »; the day itself when it is not one. */
export const dayInWords = ({
  isoDay,
  locale
}: {
  isoDay: string
  locale: string
}): string => {
  const day = new Date(isoDay)

  return Number.isNaN(day.getTime())
    ? isoDay
    : new Intl.DateTimeFormat(locale, {
        dateStyle: 'long',
        timeZone: 'UTC'
      }).format(day)
}
