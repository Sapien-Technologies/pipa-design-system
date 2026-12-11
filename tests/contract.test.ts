import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { RAIL_STORAGE_KEY, THEME_STORAGE_KEY } from '../src/index'

const root = resolve(import.meta.dirname, '..')
const files = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? files(path) : [path]
  })
const shipped = [...files(join(root, 'src')), ...['styles.css', 'tokens.css', 'theme-bridge.css', 'status-previous.css'].map((name) => join(root, name))]

describe('the package contract a consumer relies on', () => {
  it('keeps its default storage keys, which a consumer with its own stored keys must override', () => {
    expect(THEME_STORAGE_KEY).toBe('pipa-theme')
    expect(RAIL_STORAGE_KEY).toBe('pipa-rail')
  })

  it('ships no product name in any source or stylesheet', () => {
    for (const path of shipped) expect(readFileSync(path, 'utf8'), path).not.toMatch(/atlas/i)
  })

  it('marks every module that calls a React hook as a client module', () => {
    const hook = /\buse(State|Effect|LayoutEffect|Ref|Context|SyncExternalStore|Id|Callback|Memo|Reducer|Presence|Theme)\(/
    for (const path of shipped.filter((file) => /\.tsx?$/.test(file))) {
      const text = readFileSync(path, 'utf8')
      if (hook.test(text)) expect(text.startsWith("'use client'"), path).toBe(true)
    }
  })

  it('asks for React only from a consumer that renders the components', () => {
    const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
      peerDependencies: Record<string, string>
      peerDependenciesMeta: Record<string, { optional?: boolean }>
    }
    for (const name of ['react', 'react-dom']) {
      expect(manifest.peerDependencies[name]).toBe('^19.0.0')
      expect(manifest.peerDependenciesMeta[name]?.optional).toBe(true)
    }
  })
})
