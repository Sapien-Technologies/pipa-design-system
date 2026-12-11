import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sourceIssues } from '../scripts/check-source.mjs'

test('rejects module await even inside initializers and for-await loops', () => {
  for (const source of ['await load()', 'export const value = await load()', 'for await (const row of rows) {}']) {
    assert.deepEqual(sourceIssues(source), ['module-level await'])
  }
})

test('allows async functions without breaking native require of the module graph', () => {
  assert.deepEqual(sourceIssues('export const load = async (): Promise<void> => { await task() }'), [])
})

test('rejects unsafe types and product package dependencies', () => {
  assert.deepEqual(sourceIssues('export const x: any = 1'), ['any type'])
  assert.deepEqual(sourceIssues('import { NAME } from "@atlas/brand"'), ['product dependency'])
})
