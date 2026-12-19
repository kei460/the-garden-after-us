import { createServer } from 'node:http'
import { readFile, realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = await realpath(process.env.GARDEN_PREVIEW || fileURLToPath(new URL('../site', import.meta.url)))
const base = '/the-garden-after-us/'
const port = Number(process.env.PORT || 4173)
const types = {
  html:'text/html', js:'text/javascript', css:'text/css', json:'application/json',
  svg:'image/svg+xml', webp:'image/webp', jpg:'image/jpeg', png:'image/png', avif:'image/avif',
  txt:'text/plain', wasm:'application/wasm', glb:'model/gltf-binary', ktx2:'image/ktx2',
  mp3:'audio/mpeg', wav:'audio/wav', ogg:'audio/ogg', m4a:'audio/mp4', woff2:'font/woff2'
}
createServer(async (req, res) => {
  const redirect = location => res.writeHead(302, {location}).end()
  try {
    const url = new URL(req.url, 'http://127.0.0.1')
    const name = decodeURIComponent(url.pathname)
    if (name === '/' || name === base.slice(0,-1)) return redirect(base)
    if (!name.startsWith(base)) throw Error()
    const tail = name.slice(base.length)
    if (tail.split('/').some(s => s.startsWith('.'))) throw Error()
    const target = await realpath(path.join(root, tail, name.endsWith('/') ? 'index.html' : ''))
    if (!target.startsWith(root + path.sep)) throw Error()
    if ((await stat(target)).isDirectory()) return redirect(url.pathname + '/' + url.search)
    const bytes = await readFile(target)
    const mime = types[path.extname(target).slice(1)] || 'application/octet-stream'
    res.writeHead(200, {'Content-Type': mime + (mime.startsWith('text/') ? '; charset=utf-8' : ''), 'Content-Length':bytes.length, 'Cache-Control':'no-store'})
    res.end(req.method === 'HEAD' ? undefined : bytes)
  } catch {
    res.writeHead(404).end('Not found')
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + base))
