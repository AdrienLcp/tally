#!/usr/bin/env node
// Checks that every local link of the design-direction pages opens a file.
//
// When: after adding, renaming or removing a direction or one of its pages,
// before announcing the index.
//
// Usage:   node .impeccable/directions/links.mjs
// Options: --help   print this header
// Needs:   Node only. Reads the files; writes nothing.
// Exit:    0 every local link has its file, 1 at least one is missing.
//
// Example: node .impeccable/directions/links.mjs
//          → 28 pages, 207 local links, 0 missing

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))

if (process.argv.includes('--help')) {
  const header = readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 13)
  console.log(header.map((line) => line.replace(/^\/\/ ?/, '')).join('\n'))
  process.exit(0)
}

const pages = readdirSync(root, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => join(root, file))

let links = 0
const missing = []

for (const page of pages) {
  const html = readFileSync(page, 'utf8')
  for (const [, target] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const path = target.split(/[?#]/)[0]
    // An address with a scheme, or a bare fragment, is not a local file.
    if (path === '' || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(target)) continue
    links += 1
    if (!existsSync(resolve(dirname(page), path))) {
      missing.push(`${relative(root, page)} → ${target}`)
    }
  }
}

for (const line of missing) console.log(`missing: ${line}`)
console.log(`${pages.length} pages, ${links} local links, ${missing.length} missing`)
process.exit(missing.length === 0 ? 0 : 1)
