import { copyFile } from 'node:fs/promises'

await copyFile('src/schema.d.ts', 'dist/schema.d.ts')
