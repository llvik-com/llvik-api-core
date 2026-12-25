import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  appendFileSync,
  copyFileSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
assert.equal(pkg.name, '@llvik/api-core')
assert.equal(
  pkg.repository.url,
  'git+https://github.com/llvik-com/llvik-api-core.git',
)
assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
if (process.env.GITHUB_REF_TYPE === 'tag')
  assert.equal(process.env.GITHUB_REF_NAME, 'v' + pkg.version)

const [bundle] = JSON.parse(
  execFileSync('npm', ['pack', '--ignore-scripts', '--json'], {
    encoding: 'utf8',
  }),
)
assert.equal(bundle.name, pkg.name)
assert.equal(bundle.version, pkg.version)
assert.deepEqual(
  bundle.files.map((f) => f.path).sort(),
  [
    'LICENSE',
    'README.md',
    'package.json',
    'openapi.yaml',
    'dist/index.js',
    'dist/index.d.ts',
    'dist/media.js',
    'dist/media.d.ts',
    'dist/schema.d.ts',
  ].sort(),
)

const archive = resolve(bundle.filename)
const sha512 = createHash('sha512').update(readFileSync(archive)).digest('hex')
assert.equal(
  bundle.integrity,
  'sha512-' + Buffer.from(sha512, 'hex').toString('base64'),
)
const tmp = mkdtempSync(join(tmpdir(), 'llvik-sdk-check-'))
try {
  writeFileSync(
    join(tmp, 'package.json'),
    JSON.stringify({ name: 'sdk-check', private: true, type: 'module' }),
  )
  const opts = { cwd: tmp, stdio: 'inherit' }
  execFileSync(
    'npm',
    ['install', '--ignore-scripts', '--no-audit', '--no-fund', archive],
    opts,
  )
  copyFileSync('test/types.ts', join(tmp, 'types.ts'))
  const compiler = fileURLToPath(import.meta.resolve('typescript/bin/tsc'))
  execFileSync(
    process.execPath,
    [
      compiler,
      '--target',
      'ES2022',
      '--module',
      'NodeNext',
      '--lib',
      'ES2022,DOM,DOM.Iterable',
      '--strict',
      '--noEmit',
      'types.ts',
    ],
    opts,
  )
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
    import assert from 'node:assert/strict'
    import {prepareOperation} from '@llvik/api-core'
    import {readFileSync} from 'node:fs'
    const contract = new URL(import.meta.resolve('@llvik/api-core/openapi.yaml'))
    assert.match(readFileSync(contract, 'utf8'), /^openapi: 3[.]1/m)
    assert.equal(prepareOperation('listDevices',{}).target,'/v1/devices')
    assert.equal(prepareOperation('organizationDevices',{path:{organization_id:'sample'}}).target,'/v1/organizations/sample/devices')
  `,
    ],
    opts,
  )
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
console.log('Tested', bundle.filename, bundle.integrity)
if (process.env.GITHUB_OUTPUT)
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    'sha512=' +
      sha512 +
      '\narchive=' +
      bundle.filename +
      '\nversion=' +
      pkg.version +
      '\n',
  )
