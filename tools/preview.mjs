import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { realpath, stat } from 'node:fs/promises'
import { pipeline } from 'node:stream/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = await realpath(process.env.GARDEN_PREVIEW || fileURLToPath(new URL('../site', import.meta.url)))
const base = '/the-garden-after-us/'
const port = Number(process.env.PORT || 4173)
const types = {
  html:'text/html', js:'text/javascript', css:'text/css', json:'application/json',
  svg:'image/svg+xml', webp:'image/webp', jpg:'image/jpeg', png:'image/png', avif:'image/avif',
  txt:'text/plain', md:'text/plain', wasm:'application/wasm', glb:'model/gltf-binary', ktx2:'image/ktx2',
  mp3:'audio/mpeg', wav:'audio/wav', ogg:'audio/ogg', m4a:'audio/mp4', mp4:'video/mp4', woff2:'font/woff2'
}

// A media player may probe just the first bytes, then seek within the file.
function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim())
  if (!match || (!match[1] && !match[2])) return null
  const [, first, last] = match
  const start = first ? Number(first) : Math.max(0, size - Number(last))
  const end = first && last ? Math.min(size - 1, Number(last)) : size - 1
  return start <= end ? {start, end} : null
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
    const file = await stat(target)
    if (file.isDirectory()) return redirect(url.pathname + '/' + url.search)
    if (!file.isFile()) throw Error()
    const {size} = file
    const mime = types[path.extname(target).slice(1)] || 'application/octet-stream'
    const headers = {
      'Content-Type': mime + (mime.startsWith('text/') ? '; charset=utf-8' : ''),
      'Accept-Ranges':'bytes', 'Cache-Control':'no-store', 'Content-Length':size
    }
    let range
    if (req.headers.range && req.method === 'GET') {
      range = byteRange(req.headers.range, size)
      if (!range) {
        res.writeHead(416, {...headers, 'Content-Range':'bytes */' + size, 'Content-Length':0}).end()
        return
      }
      headers['Content-Length'] = range.end - range.start + 1
      headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + size
    }
    res.writeHead(range ? 206 : 200, headers)
    if (req.method === 'HEAD') return res.end()
    await pipeline(createReadStream(target,range),res)
  } catch {
    if (!res.headersSent) res.writeHead(404).end('Not found')
  }
}).listen(port, '127.0.0.1', function () {
  console.log('http://127.0.0.1:' + this.address().port + base)
})
