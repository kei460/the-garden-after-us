import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { root } from './lib.mjs'
import { checkFront, scan } from './validate.mjs'

test('The gallery and the filmed homepage each require their own complete manifest', () => {
  const gallery = ['index.html','garden.js','garden.css','media/share.jpg','media/branch.svg','media/sprig.svg',
    'media/jiyugaoka-2026.webp','media/jiyugaoka-2126.webp','media/ginza-2026.webp','media/ginza-2126.webp']
  const filmed = [...gallery,'media/garden-loop.mp4','media/garden-loop-portrait.mp4',
    'media/garden-poster.webp','media/garden-poster-portrait.webp',
    'media/cormorant-normal.woff2','media/cormorant-italic.woff2','media/cormorant-license.txt']
  const movie = '<header><video muted playsinline loop></video></header>'
  checkFront('<header></header>',gallery)
  checkFront(movie,filmed)
  const three=movie+'<a href="./nihonbashi/"></a><a href="./nihonbashi/CREDITS.txt"></a>'
  const expanded=[...filmed,'media/nihonbashi-2027.webp','media/nihonbashi-2127.webp']
  checkFront(three,expanded)
  assert.throws(()=>checkFront(three,filmed))
  assert.throws(()=>checkFront(movie,expanded))
  assert.throws(()=>checkFront(three,expanded.slice(0,-1)))
  assert.throws(() => checkFront('<header></header>',filmed))
  for (const path of filmed) assert.throws(() => checkFront(movie,filmed.filter(name => name !== path)))
  for (const file of ['media/take.mp4','media/frame.png','media/source.mov','other.js']) {
    assert.throws(() => checkFront(movie,[...filmed,file]))
  }
})

test('Hidden files are still rejected in staged site directories', t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-files-'))
  t.after(() => rmSync(dir,{recursive:true,force:true}))
  writeFileSync(join(dir,'.DS_Store'),'excluded')
  assert.throws(() => scan(dir),/Hidden file/)
})

test('A versioned favicon still requires the referenced SVG', t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-icon-'))
  t.after(() => rmSync(dir,{recursive:true,force:true}))
  writeFileSync(join(dir,'index.html'),'<link rel="icon" href="./sprig.svg?v=branch">')
  assert.throws(() => scan(dir),/Bad URL/)
  writeFileSync(join(dir,'sprig.svg'),'<svg xmlns="http://www.w3.org/2000/svg"/>')
  assert.equal(scan(dir).length,2)
})

test('Local preview serves MP4 content, metadata, byte ranges and unsatisfiable requests', {timeout:15000}, async t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-media-'))
  const data = Buffer.from('0123456789')
  writeFileSync(join(dir,'sample.mp4'),data)
  const server = spawn(process.execPath,[join(root,'tools/preview.mjs')],{
    env:{...process.env,PORT:'0',GARDEN_PREVIEW:dir},stdio:['ignore','pipe','inherit']
  })
  t.after(() => {
    server.kill()
    rmSync(dir,{recursive:true,force:true})
  })
  const [line] = await Promise.race([
    once(server.stdout,'data'),
    once(server,'exit').then(() => { throw Error('Preview server exited') })
  ])
  const url = line.toString().trim() + 'sample.mp4'
  for (const [method,range,status,contentRange,body] of [
    ['GET',null,200,null,'0123456789'],
    ['HEAD',null,200,null,''],
    ['GET','bytes=0-1',206,'bytes 0-1/10','01'],
    ['GET','bytes=3-',206,'bytes 3-9/10','3456789'],
    ['GET','bytes=8-100',206,'bytes 8-9/10','89'],
    ['GET','bytes=-3',206,'bytes 7-9/10','789'],
    ['GET','bytes=10-',416,'bytes */10',''],
    ['GET','bytes=6-2',416,'bytes */10',''],
    ['GET','bytes=-0',416,'bytes */10','']
  ]) {
    const response = await fetch(url,{method,headers:range ? {Range:range} : {}})
    assert.equal(response.status,status,method + ' ' + range)
    assert.equal(response.headers.get('accept-ranges'),'bytes')
    assert.equal(response.headers.get('content-type'),'video/mp4')
    assert.equal(response.headers.get('content-range'),contentRange)
    assert.equal(response.headers.get('content-length'),String(method === 'HEAD' ? data.length : body.length))
    assert.equal(await response.text(),body)
  }
})
