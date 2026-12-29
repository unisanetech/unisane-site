// Local preview of the two publications that share the production host.
import { createReadStream, readdirSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve } from 'node:path'
import next from 'next'

const root = resolve('../../.pos-preview')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.docx':
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

// Only serve known export files. All other paths belong to the site.
const files = new Map()
for (const file of readdirSync(root, { recursive: true })) {
  if (
    !/^(en-in\/(pos|resources)\/|en-in\/pos\.html$|marketing\/pos\/|pos-share\/)/.test(
      file,
    )
  )
    continue
  const type = types[extname(file)]
  if (type)
    files.set('/' + file.replace(/\.html$/, ''), {
      path: resolve(root, file),
      type,
    })
}

const hostname = '127.0.0.1'
const port = 3107
const app = next({ hostname, port, dev: false })
await app.prepare()
const handle = app.getRequestHandler()
createServer((req, res) => {
  let file
  try {
    file = files.get(decodeURIComponent(req.url.split('?')[0]))
  } catch {
    return res.writeHead(400).end()
  }
  if (!file) return handle(req, res)
  res.setHeader('Content-Type', file.type)
  res.setHeader('Cache-Control', 'no-store')
  createReadStream(file.path)
    .on('error', () => res.destroy())
    .pipe(res)
}).listen(port, hostname, () => {
  process.stdout.write(`Unisane preview at http://${hostname}:${port}\n`)
})
