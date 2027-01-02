import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { join, dirname, resolve, relative } from 'node:path'
import { readdirSync, readFileSync, lstatSync, existsSync } from 'node:fs'
import { site, keys, read, json, root, url, git } from './lib.mjs'
import { notices, creditPage } from './credits.mjs'

export const required = json(join(root,'tools/required.json'))
const front = ['index.html','garden.js','garden.css','media/share.jpg','media/branch.svg','media/sprig.svg',
  ...['jiyugaoka','ginza'].flatMap(k=>[2026,2126].map(y=>'media/'+k+'-'+y+'.webp'))]
const film = [
  'media/garden-loop.mp4', 'media/garden-loop-portrait.mp4',
  'media/garden-poster.webp', 'media/garden-poster-portrait.webp',
  'media/cormorant-normal.woff2', 'media/cormorant-italic.woff2', 'media/cormorant-license.txt'
]
const unsafe = /(?:\/Users\/|\/private\/var\/|localhost|127\.0\.0\.1|file:\/\/[/a-z]|sourceMappingURL|github\.com\/kei460\/|codex\/|gh[pousr]_[\w]{30,}|github_pat_[\w]+|BEGIN [A-Z ]*PRIVATE KEY|https?:\/\/[^/\s]+:[^/\s]+@)/i

export function scan(dir,work) {
  const list = []
  function visit(prefix) {
    for (const name of readdirSync(join(dir,prefix)).sort()) {
      const path = join(prefix,name)
      const s = lstatSync(join(dir,path))
      // Finder can create this ignored file while the local gallery is open.
      // Staged sites and tracked files must always pass the full check.
      if (dir === site && path === '.DS_Store' && s.isFile() &&
          git(root,'ls-files','--others','--ignored','--exclude-standard','--','site/.DS_Store')) continue
      assert(!s.isSymbolicLink() && !name.startsWith('.'),'Hidden file or symlink '+path)
      if (s.isDirectory()) { visit(path); continue }
      assert(s.isFile() && s.size>0 && s.size<=100*1024**2,'Invalid file size '+path)
      const data = readFileSync(join(dir,path))
      assert(!data.subarray(0,80).toString().includes('git-lfs.github.com/spec'),'LFS pointer '+path)
      if (/\.(js|css|json|svg|md|txt|html)$/.test(name)) {
        const text = data.toString('utf8')
        assert(!unsafe.test(text),'Review private or local reference in '+path)
        if (name.endsWith('.json')) JSON.parse(text)
        if (name.endsWith('.html')) {
          for (const [,ref] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
            if (/^(#|https:)/.test(ref) || ref==='../') continue
            // A staged work is checked in isolation. The full site scan resolves this link.
            if (work && path==='index.html' && ref==='../credits/'+work+'.html') continue
            if (ref==='http://scripts.sil.org/OFL' && path==='credits/cormorant.html') continue
            const file = ref.split(/[?#]/,1)[0]
            assert(file && !file.startsWith('/') && existsSync(resolve(dir,dirname(path),file)),'Bad URL '+path+' '+ref)
          }
        }
      }
      list.push({path,size:s.size,hash:createHash('sha256').update(data).digest('hex')})
    }
  }
  visit('')
  return list
}
export function digest(list) {
  return createHash('sha256').update(JSON.stringify(list)).digest('hex')
}
export function workCheck(key,dir) {
  const list = scan(dir,key)
  const expected = new Set(['index.html',...required[key]])
  if (key!=='roppongi') expected.add('LICENSE.txt')
  const html = read(join(dir,'index.html'))
  const entry = html.match(/<script [^>]*src="\.\/(assets\/index-[\w-]+\.js)"/)
  assert(entry,'Missing entry module')
  if (key==='jiyugaoka') {
    // Earlier verified releases use daylight in both eras and must remain restorable.
    const bundle=read(join(dir,entry[1]))
    const assets=['evening.bin','qwantani_sunrise_puresky.hdr']
    if (assets.some(file=>bundle.includes(file))) {
      for (const file of assets) assert(bundle.includes(file),'Missing lighting reference '+file)
      assert.match(read(join(dir,'third-party.txt')),/Qwantani Sunrise.*CC0/)
      assert.equal(lstatSync(join(dir,'evening.bin')).size,lstatSync(join(dir,'daylight.bin')).size,'Mismatched probe grids')
    } else {
      for (const file of assets) expected.delete(file)
    }
  }
  for (const {path} of list) {
    if (expected.delete(path)) continue
    if (key==='roppongi') {
      assert(/^assets\/(?:index-[\w-]+\.(?:js|css)|engine-[\w-]+\.js)$/.test(path),'Review new asset '+path)
      continue
    }
    if (key==='nihonbashi' && /^assets\/engine-[\w-]+\.js$/.test(path)) continue
    assert(/^assets\/(index|three-(core|renderer|tsl)|basis_transcoder)-[\w-]+\.(js|css|wasm)$/.test(path),'Review new asset '+path)
  }
  assert.equal(expected.size,0,'Missing '+[...expected].join(', '))
  assert.match(html,/href="\.\.\/">場所を選び直す/)
  assert.match(html,/id="garden-error"/)
  assert(!/(?:compare|review|pass\d+)\//.test(html))
  if (key!=='roppongi') assert.match(read(join(dir,'third-party.txt')),/Copyright \(c\) 2026 norio/)
  if (key==='nihonbashi'||key==='roppongi') {
    assert.equal(html.match(/href="\.\.\/">場所を選び直す/g)?.length,3)
    for (const year of [2027,2127]) assert(html.includes('data-year="'+year+'"'))
    assert.equal(list.filter(f=>/^assets\/engine-[\w-]+\.js$/.test(f.path)).length,1)
  }
  if (key==='roppongi') {
    assert.match(html,/id="garden-loading"/)
    assert.match(html,/id="audio"/)
    assert(html.includes('href="./CREDITS.txt"') || html.includes('href="../credits/roppongi.html"'))
    assert(html.includes('href="./sprig.svg?v=branch"'))
    const assets=list.filter(f=>f.path.startsWith('assets/'))
    assert.equal(assets.length,3,'Expected one module, one engine and one stylesheet')
    const engine=assets.find(f=>f.path.startsWith('assets/engine-'))
    const bundle=read(join(dir,entry[1]))
    assert(bundle.includes(engine.path.slice('assets/'.length)),'Engine import missing')
    assert(assets.some(f=>f.path.endsWith('.css') && html.includes('./'+f.path)),'Stylesheet missing')
    for (const file of required[key]) {
      if (file.endsWith('.bin')) {
        assert(bundle.includes(file.slice(0,-4)) && lstatSync(join(dir,file)).size>1024,'Check model '+file)
      }
      if (file.startsWith('surface/')) assert(bundle.includes(file.slice(8)),'Check texture '+file)
    }
    const credits=read(join(dir,'CREDITS.txt'))
    for (const item of ['PLATEAU','国土数値情報','Poly Haven','CC0','Three.js','THREE-LICENSE.txt']) assert(credits.includes(item))
    const license=read(join(dir,'THREE-LICENSE.txt'))
    assert.match(license,/three\.js authors/)
    assert.match(license,/Permission is hereby granted/)
  } else if (key==='nihonbashi') {
    const credits = read(join(dir,'CREDITS.txt'))
    for (const item of ['PLATEAU','CC BY 4.0','Microsoft','CARLA','100STYLE','Basis Universal']) assert(credits.includes(item))
    assert.equal(json(join(dir,'models/walk/rig.json')).persons.length,8)
  } else if (key==='ginza') {
    const credits = read(join(dir,'CREDITS.txt'))
    for (const item of ['PLATEAU','CC BY-SA 4.0','Microsoft','CARLA','100STYLE','Karol Miklas','Basis Universal']) assert(credits.includes(item))
    assert.equal(json(join(dir,'models/walk/rig.json')).persons.length,8)
  } else {
    // Earlier releases offered both platforms. Keep them available for restoration.
    if (html.includes('id="view-menu"')) {
      assert.match(html,/data-year="2027"/)
      assert.match(html,/data-year="2127"/)
      assert.match(html,/id="audio"/)
      assert.doesNotMatch(html,/data-island|id="transfer"|5・6番線/)
    } else assert.match(html,/data-island="1"/)
    assert.match(read(join(dir,'third-party.txt')),/OpenStreetMap/)
  }
  return list
}
export function checkFront(html, paths) {
  // A site restored from before the film has just the original gallery.
  const expected = /<video\b/i.test(html) ? [...front,...film] : [...front]
  const styled = html.includes('href="./credits/')
  if (styled) {
    expected.push('credits/credits.css')
    for (const key of Object.keys(notices)) {
      const page='credits/'+key+'.html'
      expected.push(page)
      assert(html.includes('href="./'+page+'"'),'Missing credits link for '+key)
    }
  }
  for (const k of ['nihonbashi','roppongi']) {
    if (!html.includes('href="./'+k+'/"')) continue
    expected.push('media/'+k+'-2027.webp','media/'+k+'-2127.webp')
    if (!styled) assert(html.includes('href="./'+k+'/CREDITS.txt"'))
  }
  if (html.includes('href="./roppongi/"')) {
    assert(html.includes('href="./nihonbashi/"'))
    if (!styled) assert(html.includes('href="./roppongi/THREE-LICENSE.txt"'))
  }
  assert.deepEqual([...paths].sort(),expected.sort())
}
export function validate(dir=site) {
  // Validate older two- and three-work galleries against their own manifests.
  const works = keys.filter(k=>k==='jiyugaoka' || k==='ginza' || existsSync(join(dir,k)))
  for (const key of works) workCheck(key,join(dir,key))
  const files = scan(dir)
  const top = files.filter(f=>!keys.includes(f.path.split('/')[0]))
  const html = read(join(dir,'index.html'))
  checkFront(html,top.map(f=>f.path))
  if (html.includes('href="./credits/')) {
    for (const key of Object.keys(notices)) {
      const path=join(dir,'credits',key+'.html')
      assert(read(path)===creditPage(dir,key),'Stale credits for '+key+' — run npm run credits')
    }
  }
  for (const k of keys) assert.equal(html.includes('href="./'+k+'/"'),works.includes(k),'Gallery mismatch for '+k)
  assert(html.includes(url+'media/share.jpg'))
  const bytes = files.reduce((n,f)=>n+f.size,0)
  assert(bytes<1e9,'Pages size limit')
  return {files,bytes,hash:digest(files)}
}
if (import.meta.main) {
  const {files,bytes,hash} = validate()
  const sizes = {}
  for (const k of keys) sizes[k]=files.filter(f=>f.path.startsWith(k+'/')).reduce((n,f)=>n+f.size,0)
  console.log({files:files.length,bytes,...sizes,largest:files.sort((a,b)=>b.size-a.size)[0],hash})
}
