# Llvik API core

Shared request utilities and TypeScript definitions generated from the [public Llvik OpenAPI document](./openapi.yaml). This package has no runtime dependencies. It builds relative request targets and leaves authentication, HTTP transport and response handling to the caller.

For a complete server client, use [@llvik/llvik-js](https://github.com/llvik-com/llvik-js).

```sh
npm install @llvik/api-core
```

```ts
import { prepareOperation, type operations } from '@llvik/api-core'

const request = prepareOperation('organizationDevices', {
  path: { organization_id: 'example' },
  query: new URLSearchParams({ state: 'managed' }),
})
// request.method is GET and request.target is /v1/organizations/example/devices?state=managed
```

Use `isOperation` to validate a dynamic operation name, HTTP method and path template. Binary uploads expose `mediaType` and downloads use the `binary` flag. Import generated types for `components`, `operations`, `paths` and `webhooks`. The OpenAPI file is exported at `@llvik/api-core/openapi.yaml`.

## Development

Use Node.js 20 or later. Run `npm ci`, update the public OpenAPI file, run `npm run generate`, then `npm test` and `npm run check:package`. After checks pass on main, push a matching stable version tag to publish the tested archive through GitHub Actions.

[MIT](./LICENSE)
