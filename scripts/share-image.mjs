const HELP = `pnpm share:image — draw the card a shared link shows

Writes public/og-image.png from the app's icon (scripts/icons/icon.svg) and
its name in Rubik. The size is the one index.html announces (og:image:width,
og:image:height). Run it after a change of the icon, then commit the PNG.

Usage: pnpm share:image [--help]

Requires: pnpm install and Chromium for Playwright.
Exit codes: 0 done, 1 the drawing failed, 2 a bad option.
`

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from '@playwright/test'

const args = process.argv.slice(2)
if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(HELP)
  process.exit(0)
}
if (args.length > 0) {
  process.stderr.write(
    `share:image: unknown option ${args.join(' ')}\n\n${HELP}`
  )
  process.exit(2)
}

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (path) => readFileSync(`${root}${path}`)
const announced = (side) =>
  Number(
    new RegExp(`content="(\\d+)" property="og:image:${side}"`).exec(
      read('index.html').toString()
    )?.[1]
  )
const viewport = { height: announced('height'), width: announced('width') }
const font = read('public/fonts/rubik-latin.woff2').toString('base64')

const browser = await chromium.launch({ args: ['--mute-audio'] })
try {
  const page = await browser.newPage({ viewport })
  await page.setContent(`
    <style>
      @font-face { font-family: Rubik; font-weight: 300 900; src: url(data:font/woff2;base64,${font}) }
      body { align-items: center; background: #181c39; color: #f5f0e6; display: flex; font: 700 240px/1 Rubik; gap: 40px; height: 100vh; justify-content: center; letter-spacing: -0.03em; margin: 0 }
      svg { height: 440px; width: 440px }
    </style>
    ${read('scripts/icons/icon.svg')}<span>Tally</span>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${root}public/og-image.png` })
  process.stdout.write(
    `share:image: public/og-image.png (${viewport.width} × ${viewport.height})\n`
  )
} finally {
  await browser.close()
}
