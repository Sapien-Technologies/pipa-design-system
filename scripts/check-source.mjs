import { readFileSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

export const sourceIssues = (text, filename = 'probe.ts') => {
  const issues = []
  const ast = ts.createSourceFile(filename, text, ts.ScriptTarget.Latest, true)
  const visit = (node, depth = 0) => {
    if (depth === 0 && (ts.isAwaitExpression(node) || (ts.isForOfStatement(node) && node.awaitModifier))) issues.push('module-level await')
    if (node.kind === ts.SyntaxKind.AnyKeyword) issues.push('any type')
    if (ts.isImportDeclaration(node) && node.moduleSpecifier.text.startsWith('@atlas/')) issues.push('product dependency')
    ts.forEachChild(node, child => visit(child, depth + (ts.isFunctionLike(node) ? 1 : 0)))
  }
  visit(ast)
  return issues
}

const files = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = join(directory, entry.name)
  return entry.isDirectory() ? files(path) : /\.tsx?$/.test(path) ? [path] : []
})

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const problems = files(resolve(import.meta.dirname, '../src')).flatMap(path => sourceIssues(readFileSync(path, 'utf8'), path).map(problem => `${path}: ${problem}`))
  if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1 }
  else console.log('source lint: PASS (no module-level await, any or product dependency)')
}
