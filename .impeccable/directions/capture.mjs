const HELP = `capture.mjs — screenshot a direction's example pages

Opens every .html page of .impeccable/directions/<direction>/ in Playwright's
Chromium, straight from the files (no server), at phone width in light and in
dark, and writes one full-page PNG per page and theme to
.impeccable/review/<direction>/<page>-<theme>.png. It also loads each page at
360 px and reports a horizontal overflow, and reports console errors.

Run it after editing a direction's pages, then look at the PNGs.

Usage:
  node .impeccable/directions/capture.mjs <direction> [page ...]

  <direction>  a folder of .impeccable/directions/, e.g. toile-ciree
  [page ...]   page names without .html; every page when left out

Options:
  --help  Show this help

Requires: pnpm install, and Playwright's Chromium (pnpm exec playwright install chromium).
Exit codes: 0 captured, 1 a page overflows at 360 px or logged an error, 2 a bad argument.
`

import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { chromium } from '@playwright/test'

const [direction, ...pages] = process.argv.slice(2)

if (direction === '--help') {
  console.log(HELP)
  process.exit(0)
}

const folder = fileURLToPath(new URL(`./${direction}/`, import.meta.url))

if (direction === undefined || !existsSync(folder)) {
  console.error(`No such direction: ${direction}\n\n${HELP}`)
  process.exit(2)
}

const output = fileURLToPath(
  new URL(`../review/${direction}/`, import.meta.url)
)
const names =
  pages.length > 0
    ? pages
    : readdirSync(folder)
        .filter((file) => file.endsWith('.html'))
        .map((file) => file.replace(/\.html$/, ''))

mkdirSync(output, { recursive: true })

const browser = await chromium.launch()
const problems = []

for (const theme of ['light', 'dark']) {
  const context = await browser.newContext({
    colorScheme: theme,
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    viewport: { height: 844, width: 390 }
  })
  const page = await context.newPage()

  page.on('console', (message) => {
    if (message.type() === 'error') {
      problems.push(`${page.url()}: ${message.text()}`)
    }
  })
  page.on('pageerror', (error) => {
    problems.push(`${page.url()}: ${error.message}`)
  })

  for (const name of names) {
    const url = pathToFileURL(`${folder}${name}.html`).href

    await page.setViewportSize({ height: 844, width: 390 })
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({
      fullPage: true,
      path: `${output}${name}-${theme}.png`
    })

    if (theme === 'light') {
      await page.setViewportSize({ height: 740, width: 360 })
      await page.goto(url)

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )

      if (overflow > 0) {
        problems.push(`${name}: ${overflow} px too wide at 360 px`)
      }
    }
  }

  await context.close()
}

await browser.close()

console.log(
  `${names.length} pages × 2 themes written to .impeccable/review/${direction}/`
)

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}
