import { hash } from 'node:crypto'
import { readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Keep literal URLs in CSS, markup and social metadata. No build or runtime manifest.
const web = fileURLToPath(new URL('../apps/web/', import.meta.url))
const root = join(web, 'public')
const unversioned = (file) => file.replace(/\.[a-f0-9]{12}(?=\.[^./]+$)/, '')
const changes = new Map()
const versions = new Map()
for (const entry of readdirSync(root, { recursive: true })) {
  const file = entry.replaceAll('\\', '/')
  if (!/\.(?:avif|ico|jpe?g|png|svg|webp)$/.test(file)) continue
  const name = unversioned(file)
  if (versions.has(name))
    throw new Error(`Keep only one copy of ${name} before versioning`)
  const digest = hash('sha256', readFileSync(join(root, file))).slice(0, 12)
  const next = name.replace(/\.[^.]+$/, `.${digest}$&`)
  versions.set(name, next)
  if (file !== next) changes.set(file, next)
}

for (const [file, next] of changes)
  renameSync(join(root, file), join(root, next))

for (const folder of ['app', 'components', 'lib']) {
  const dir = join(web, folder)
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!/\.(?:tsx?|css)$/.test(file)) continue
    const path = join(dir, file)
    const source = readFileSync(path, 'utf8')
    const updated = source.replace(
      /(["'`])\/([^"'`\s]+)\1/g,
      (url, quote, asset) => {
        const next = versions.get(unversioned(asset))
        return next ? quote + '/' + next + quote : url
      },
    )
    if (updated !== source) writeFileSync(path, updated)
  }
}
console.log(`Versioned ${changes.size} of ${versions.size} static images.`)
