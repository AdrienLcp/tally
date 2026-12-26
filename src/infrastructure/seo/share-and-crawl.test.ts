import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { expect, it } from 'vitest'

import { GAMES } from '@/features/sheet-frame/game-registry'
import { paths } from '@/infrastructure/router/navigation'
import { SITE_ORIGIN } from '@/infrastructure/site-origin'

const ROOT_DIRECTORY = resolve(import.meta.dirname, '../../..')
const PUBLIC_DIRECTORY = resolve(ROOT_DIRECTORY, 'public')
const INDEX_HTML = readFileSync(resolve(ROOT_DIRECTORY, 'index.html'), 'utf8')

const readPublic = (file: string): string =>
  readFileSync(resolve(PUBLIC_DIRECTORY, file), 'utf8')

const ogProperty = (property: string): string | undefined =>
  new RegExp(`<meta content="([^"]*)" property="og:${property}"`).exec(
    INDEX_HTML
  )?.[1]

/** A PNG's IHDR chunk holds its width then its height, big-endian, from byte 16. */
const pngSize = (bytes: Buffer): string =>
  `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`

it('[seo] names the published site on the share card', () => {
  expect(ogProperty('url')).toBe(`${SITE_ORIGIN}/`)
  expect(ogProperty('image')).toBe(`${SITE_ORIGIN}/og-image.png`)
})

it('[seo] ships the share image at the size it announces', () => {
  expect(pngSize(readFileSync(resolve(PUBLIC_DIRECTORY, 'og-image.png')))).toBe(
    `${ogProperty('image:width')}x${ogProperty('image:height')}`
  )
})

it('[seo] lists every public page in the sitemap, and nothing else', () => {
  const listed = [
    ...readPublic('sitemap.xml').matchAll(/<loc>([^<]*)<\/loc>/g)
  ].map(([, address]) => address)

  expect(listed).toEqual(
    [
      paths.hub,
      ...GAMES.map(({ id }) => `/new/${id}`),
      paths.draw,
      paths.backup,
      paths.legal
    ].map((path) => `${SITE_ORIGIN}${path}`)
  )
})

it('[seo] points crawlers at the sitemap', () => {
  expect(readPublic('robots.txt')).toContain(
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`
  )
})
