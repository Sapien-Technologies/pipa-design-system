import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { gallery } from '../tests/browser/gallery.mjs'

const root = resolve(import.meta.dirname, '..')
const source = resolve(process.argv[2])
const provenance = JSON.parse(readFileSync(join(root, 'tests/fixtures/upstream/provenance.json'), 'utf8'))
for (const path of provenance.paths) {
  const original = execFileSync('git', ['show', `${provenance.sha}:${path}`], { cwd: source })
  assert.deepEqual(readFileSync(join(source, path)), original, `source moved: ${path}`)
}
const require = createRequire(join(source, 'package.json'))
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const design = await import(pathToFileURL(join(source, 'packages/design/src/index.ts')).href)
const variants = Object.fromEntries([false, true].map(collapsed => [collapsed ? 'collapsed' : 'expanded', renderToStaticMarkup(gallery(design, createElement, collapsed))]))
writeFileSync(join(root, 'tests/fixtures/upstream/gallery.json'), JSON.stringify({ sha: provenance.sha, variants }, null, 2) + '\n')
console.log('Captured immutable original component markup; source files matched pinned revision.')
