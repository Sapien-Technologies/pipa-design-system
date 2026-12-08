import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { MOTION_LEAVE_MS } from '../src/index.js'

const repo = join(__dirname, 'fixtures')
const motion = readFileSync(join(__dirname, '..', 'src', 'styles', 'motion.css'), 'utf8')
const proto = readFileSync(join(repo, 'prototype-css.txt'), 'utf8')
const protoMotion = proto.slice(proto.indexOf('MOTION = r"""'))

const values = (css: string) => Object.fromEntries([...css.matchAll(/(--(?:motion|ease)-[a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]?.trim()]))
const keyframes = (css: string) => [...css.matchAll(/@keyframes (overlay-[a-z-]+) \{([^}]*\{[^}]*\})\s*\}/g)].map((m) => `${m[1]} ${m[2]?.replace(/\s+/g, ' ').trim()}`).sort()

describe('motion.css', () => {
  it('names the same values as the prototype generator', () => {
    expect(Object.keys(values(motion)).sort()).toEqual(['--ease-enter', '--ease-leave', '--ease-linear', '--ease-out', '--ease-standard', '--motion-enter', '--motion-fade', '--motion-feedback', '--motion-hint-delay', '--motion-layout', '--motion-leave', '--motion-pulse', '--motion-shimmer'])
    expect(values(motion)).toEqual(values(protoMotion))
  })

  it('draws the same keyframes as the prototype generator', () => {
    expect(keyframes(motion).length).toBe(8)
    expect(keyframes(motion)).toEqual(keyframes(protoMotion))
  })

  it('keeps the helper that waits for the leave in step with the leave value', () => {
    expect(values(motion)['--motion-leave']).toBe(`${MOTION_LEAVE_MS}ms`)
  })

  it('gives every kind of overlay an enter rule, a leave rule and no motion under reduced motion', () => {
    for (const kind of ['backdrop', 'panel', 'rise']) {
      expect(motion, kind).toMatch(new RegExp(`\\[data-motion="${kind}"\\] \\{ animation: overlay-[a-z-]+-in `))
      expect(motion, kind).toMatch(new RegExp(`\\[data-motion="${kind}"\\]\\[data-state="closing"\\] \\{ animation: overlay-[a-z-]+-out `))
    }
    expect(motion).toMatch(/prefers-reduced-motion: reduce\) \{ \[data-motion\] \{ animation: none !important; \} \}/)
    expect(motion).toMatch(/\[data-motion\]\[data-state="closing"\] \{ pointer-events: none; \}/)
  })

  it('uses no raw duration or curve outside the named values', () => {
    const rules = motion.slice(motion.indexOf('@keyframes'))
    expect(rules).not.toMatch(/\d+m?s\b/)
    expect(rules).not.toMatch(/cubic-bezier/)
  })
})
