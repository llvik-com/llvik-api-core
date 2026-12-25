import { readFile, writeFile } from 'node:fs/promises'
import openapiTS, { astToString } from 'openapi-typescript'
import ts from 'typescript'
import { parse } from 'yaml'

const spec = parse(await readFile('openapi.yaml', 'utf8'))
const uploads = {}
const downloads = []
const routes = {}
for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(methods)) {
    if (!op.operationId) continue
    if (Object.hasOwn(routes, op.operationId))
      throw Error('Duplicate operation: ' + op.operationId)
    routes[op.operationId] = [method.toUpperCase(), path]
    for (const [type, body] of Object.entries(op.requestBody?.content ?? {})) {
      if (body.schema?.format === 'binary')
        uploads[method.toUpperCase() + ' ' + path] = type
    }
    for (const res of Object.values(op.responses)) {
      if (
        Object.values(res.content ?? {}).some(
          (item) => item.schema?.format === 'binary',
        )
      )
        downloads.push(method.toUpperCase() + ' ' + path)
    }
  }
}
const ast = await openapiTS(spec, {
  transform(schema, { path }) {
    if (schema.type !== 'string' || schema.format !== 'binary') return
    const ref = (name) => ts.factory.createTypeReferenceNode(name)
    if (path?.includes('/responses/')) return ref('Blob')
    return ts.factory.createUnionTypeNode(
      ['Blob', 'ArrayBuffer', 'Uint8Array'].map(ref),
    )
  },
})
const banner = '// Generated from openapi.yaml with npm run generate.\n'
const outputs = {
  'src/schema.d.ts': banner + astToString(ast),
  'src/media.ts':
    banner +
    'export const routes = {\n' +
    Object.entries(routes)
      .map(
        ([id, route]) =>
          '  ' + JSON.stringify(id) + ': ' + JSON.stringify(route) + ',',
      )
      .join('\n') +
    '\n} as const\n' +
    'export const uploads: Readonly<Record<string, string>> = ' +
    JSON.stringify(uploads, null, 2) +
    '\n' +
    'export const downloads: readonly string[] = ' +
    JSON.stringify(downloads, null, 2) +
    '\n',
}
for (const [file, body] of Object.entries(outputs)) {
  if (process.argv.includes('--check')) {
    if ((await readFile(file, 'utf8')) !== body)
      throw Error('Run npm run generate to update ' + file)
  } else await writeFile(file, body)
}
console.error(
  Object.keys(routes).length,
  'operations,',
  Object.keys(spec.webhooks).length,
  'webhook events',
)
