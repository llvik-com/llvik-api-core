import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { parse } from 'yaml'
import { prepareOperation, isOperation, serializeBody } from '@llvik/api-core'

const spec = parse(
  await readFile(
    new URL(import.meta.resolve('@llvik/api-core/openapi.yaml')),
    'utf8',
  ),
)

test('each callable operation resolves its method, path, media and query', () => {
  let count = 0
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [verb, op] of Object.entries(methods)) {
      if (!op.operationId) continue
      count++
      const method = verb.toUpperCase()
      assert(isOperation(op.operationId, method, path))
      assert(!isOperation(op.operationId, method, path + '/other'))
      const params = Object.fromEntries(
        Array.from(path.matchAll(/\{(\w+)\}/g), (m) => [m[1], 'a?b#']),
      )
      const result = prepareOperation(op.operationId, {
        path: params,
        query: new URLSearchParams({ cursor: 'a+b/' }),
      })
      assert.equal(result.method, method)
      assert.equal(
        result.target,
        path.replaceAll(/\{\w+\}/g, 'a%3Fb%23') + '?cursor=a%2Bb%2F',
      )
      const media = Object.entries(op.requestBody?.content ?? {}).find(
        ([, item]) => item.schema.format === 'binary',
      )?.[0]
      assert.equal(result.mediaType, media)
      assert.equal(result.binary, op.operationId === 'downloadCsr')
    }
  }
  assert.equal(count, 85)
  assert.equal(Object.keys(spec.webhooks).length, 4)
})

test('reject invalid path segments and unknown operations', () => {
  for (const bad of ['.', '..', 'a/b', 'a\\b', '', undefined])
    assert.throws(
      () =>
        prepareOperation('organizationDevices', {
          path: { organization_id: bad },
        }),
      TypeError,
    )
  for (const op of [
    'constructor',
    'unknown',
    'onDeviceEnrolled',
    '__proto__',
  ]) {
    assert.throws(() => prepareOperation(op, {}), TypeError)
    assert.equal(isOperation(op, 'GET', '/v1/devices'), false)
  }
})

test('keep binary inputs intact and serialize JSON once', () => {
  const bytes = new Uint8Array([0, 1, 2])
  for (const data of [bytes.subarray(1), bytes.buffer, new Blob([bytes])])
    assert.equal(serializeBody(data), data)
  assert.equal(serializeBody({ a: 1 }), '{"a":1}')
})

test('the published runtime is limited to contract handling', async () => {
  const manifest = JSON.parse(await readFile('package.json', 'utf8'))
  assert.deepEqual(Object.keys(manifest.dependencies ?? {}), [])
  for (const file of manifest.files.filter((file) => file.endsWith('.js'))) {
    const source = await readFile(file, 'utf8')
    assert.doesNotMatch(
      source,
      /\b(fetch|XMLHttpRequest|WebSocket|document|localStorage|sessionStorage|process)\b/,
    )
    assert.doesNotMatch(
      source,
      /Bearer |Authorization|Set-Cookie|\/v1\/session|llvik_sa_/i,
    )
  }
})
