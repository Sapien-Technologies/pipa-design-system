# Dependencies

## Libraries

none: `package.json` has no dependencies, peerDependencies or optionalDependencies.
CSS custom properties are platform features; Tailwind v4 belongs to consumer builds.

## Development only

none: no devDependencies, lockfile, Node engine constraint or package scripts are
declared. `npm pack --dry-run` is an inspection command, not an npm test script.
Workspace KB tools are external validation tooling rather than runtime dependencies.
The bootstrap's `tests/test_kb_contract.py` uses Python's standard library only;
run it directly with Python 3. It is not an npm script or a package dependency.
