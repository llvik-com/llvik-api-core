import { downloads, routes, uploads } from './media.js'
import type { operations } from './schema.js'
export type { components, operations, paths, webhooks } from './schema.js'

/** Only callable OpenAPI paths are included. Webhook events are separate. */
export type OperationId = keyof typeof routes
export type OperationParameters<O extends OperationId> = Pick<
  operations[O]['parameters'],
  'path'
> & { query?: URLSearchParams | string }

export function isOperation(
  name: string,
  method: string,
  path: string,
): name is OperationId {
  if (!Object.hasOwn(routes, name)) return false
  const [verb, template] = routes[name as OperationId]
  return verb === method && template === path
}

export function uploadMediaType(
  method: string,
  template: string,
): string | undefined {
  return uploads[method.toUpperCase() + ' ' + template]
}

export function isBinaryDownload(method: string, template: string): boolean {
  return downloads.includes(method.toUpperCase() + ' ' + template)
}

export function serializeBody(body: unknown) {
  if (
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    body instanceof Uint8Array
  )
    return body
  return JSON.stringify(body)
}

/** Build a relative API target using the contract's method and path template. */
export function prepareOperation<O extends OperationId>(
  operation: O,
  params: OperationParameters<NoInfer<O>>,
) {
  if (!Object.hasOwn(routes, operation))
    throw new TypeError('Unknown Llvik operation')
  const [method, template] = routes[operation]
  const path: Record<string, string> = params.path ?? {}
  const pathname = template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = path[key]
    if (
      !Object.hasOwn(path, key) ||
      typeof value !== 'string' ||
      !value ||
      value === '.' ||
      value === '..' ||
      /[\\/]/.test(value)
    )
      throw new TypeError('Invalid path parameter: ' + key)
    return encodeURIComponent(value)
  })
  const query = new URLSearchParams(params.query).toString()
  return {
    method,
    target: pathname + (query ? '?' + query : ''),
    mediaType: uploadMediaType(method, template),
    binary: isBinaryDownload(method, template),
  }
}
