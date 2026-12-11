import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { spawnSync } from 'node:child_process'

const root = resolve(import.meta.dirname, '..')
const scratch = mkdtempSync(join(tmpdir(), 'pipa-package-smoke-'))
const run = (command, args, cwd = scratch) => {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', timeout: 180_000 })
  assert.equal(result.status, 0, `${command} failed: ${result.stderr}\n${result.stdout}`)
  return result.stdout
}

try {
  let spec
  if (process.argv[2] === '--git-ref') {
    assert.match(process.argv[3] ?? '', /^[a-f0-9]{40}$/)
    spec = `git+file://${root}#${process.argv[3]}`
  } else {
    const result = JSON.parse(run('npm', ['pack', '--json', '--pack-destination', scratch], root))
    spec = join(scratch, result[0].filename)
  }
  writeFileSync(join(scratch, 'package.json'), JSON.stringify({ name: 'pipa-consumer-smoke', private: true, type: 'module' }))
  run('npm', ['install', '--no-audit', '--no-fund', spec, 'react@19.3.1', 'react-dom@19.3.1', 'tailwindcss@4.3.5', '@tailwindcss/cli@4.3.5', 'typescript@5.9.3', '@types/react@19.3.3'])
  writeFileSync(join(scratch, 'probe.mjs'), `import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { Button, createThemeInitScript, NavLink } from 'pipa-design-system';
assert.equal(typeof document, 'undefined');
assert.equal(typeof Button, 'function'); assert.equal(typeof NavLink, 'function');
assert.equal(typeof createThemeInitScript(), 'string');
assert.equal(createRequire(import.meta.url)('pipa-design-system').Button, Button);
`)
  run(process.execPath, [join(scratch, 'probe.mjs')])
  writeFileSync(join(scratch, 'probe.mts'), `import { Button, type ButtonProps, createThemeInitScript } from 'pipa-design-system';
const props: ButtonProps = { variant: 'primary', disabled: true };
Button(props); createThemeInitScript({ theme: 'example-theme', rail: 'example-rail' });
`)
  run(join(scratch, 'node_modules/.bin/tsc'), ['--noEmit', '--strict', '--skipLibCheck', '--module', 'NodeNext', '--target', 'ES2022', 'probe.mts'])
  writeFileSync(join(scratch, 'input.css'), '@import "pipa-design-system/styles.css";\n')
  run(join(scratch, 'node_modules/.bin/tailwindcss'), ['-i', 'input.css', '-o', 'output.css', '--minify'])
  const css = readFileSync(join(scratch, 'output.css'), 'utf8')
  for (const width of ['75%', '70%', '60%', '40%', '35%']) assert.ok(css.includes(`width:${width}`), `missing package utility: ${width}`)
  for (const file of ['tokens.css', 'theme-bridge.css', 'status-previous.css']) assert.ok(readFileSync(join(scratch, 'node_modules/pipa-design-system', file), 'utf8').length)
  if (process.argv.includes('--next')) {
    run('npm', ['install', '--no-audit', '--no-fund', 'next@16.5.0'])
    mkdirSync(join(scratch, 'app'))
    writeFileSync(join(scratch, 'app/layout.jsx'), `import { ThemeProvider, createThemeInitScript } from 'pipa-design-system';
export default function Layout({children}) { return <html><head><script dangerouslySetInnerHTML={{__html:createThemeInitScript()}} /></head><body><ThemeProvider>{children}</ThemeProvider></body></html> }`)
    writeFileSync(join(scratch, 'app/page.jsx'), `import { Button, ThemeControl } from 'pipa-design-system';
export default function Page() { return <main><Button>Example</Button><ThemeControl /></main> }`)
    writeFileSync(join(scratch, 'next.config.mjs'), 'export default { experimental: { cpus: 1 } };')
    run(join(scratch, 'node_modules/.bin/next'), ['build', '--webpack'])
    assert.ok(readFileSync(join(scratch, '.next/server/app/index.html'), 'utf8').includes('Example'))
    console.log('server layout with client theme exports: PASS (Next16.5.0 production build)')
  }
  console.log(`packed consumption: PASS (${process.version}; ${process.argv[2] === '--git-ref' ? 'Git prepare' : 'tarball'}; import, require, declarations, package-only utility scan)`)
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
