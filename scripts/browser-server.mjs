import { createServer } from 'node:http'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'

const root = resolve(import.meta.dirname, '..')
const output = join(root, 'test-results/parity-assets')
mkdirSync(output, { recursive: true })
await build({ entryPoints: [join(root, 'tests/browser/app.tsx')], bundle: true, format: 'esm', outfile: join(output, 'app.js'), jsx: 'automatic' })
const baseline = '@import "tailwindcss";\n@import "../../tokens.css";\n@import "../../theme-bridge.css";\n' +
  ['shell', 'motion', 'orb'].map(name => `@import "../../tests/fixtures/upstream/${name}.css";`).join('\n') +
  '\n@import "../../tests/fixtures/approved-departures.css";\n@source "../../dist";\n'
writeFileSync(join(output, 'baseline-input.css'), baseline)
for (const [input, name] of [['styles.css', 'current'], [join(output, 'baseline-input.css'), 'baseline']]) {
  execFileSync(join(root, 'node_modules/.bin/tailwindcss'), ['-i', input, '-o', join(output, `${name}.css`)], { cwd: root, stdio: 'pipe' })
}
const original = JSON.parse(readFileSync(join(root, 'tests/fixtures/upstream/gallery.json'), 'utf8'))
createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:4317')
  const asset = { '/app.js': ['app.js', 'text/javascript'], '/current.css': ['current.css', 'text/css'], '/baseline.css': ['baseline.css', 'text/css'] }[url.pathname]
  if (asset) { res.setHeader('Content-Type', asset[1]); res.end(readFileSync(join(output, asset[0]))); return }
  const isBaseline = url.searchParams.get('source') === 'baseline'
  const theme = url.searchParams.get('theme') === 'dark' ? 'dark' : 'light'
  const html = isBaseline ? original.variants[url.searchParams.get('collapsed') === '1' ? 'collapsed' : 'expanded'] : ''
  res.setHeader('Content-Type', 'text/html')
  res.end(`<!doctype html><html data-theme="${theme}"><head><link rel="stylesheet" href="/${isBaseline ? 'baseline' : 'current'}.css"></head><body><div id="root">${html}</div>${isBaseline ? '' : '<script type="module" src="/app.js"></script>'}</body></html>`)
}).listen(4317, '127.0.0.1')
