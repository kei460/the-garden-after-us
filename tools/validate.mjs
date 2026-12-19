import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { join, dirname, resolve, relative } from 'node:path'
import { readdirSync, readFileSync, lstatSync, existsSync } from 'node:fs'
import { site, keys, read, json, root, url } from './lib.mjs'

export const required = json(join(root,'tools/required.json'))
const front = ['index.html','garden.js','garden.css','media/share.jpg','media/branch.svg','media/sprig.svg',
  ...keys.flatMap(k=>[2026,2126].map(y=>'media/'+k+'-'+y+'.webp'))]
const unsafe = /(?:\/Users\/|\/private\/var\/|localhost|127\.0\.0\.1|file:\/\/[/a-z]|sourceMappingURL|github\.com\/kei460\/|codex\/|gh[pousr]_[\w]{30,}|github_pat_[\w]+|BEGIN [A-Z ]*PRIVATE KEY|https?:\/\/[^/\s]+:[^/\s]+@)/i

export function scan(dir) {
  const list = []
  function visit(prefix) {
    for (const name of readdirSync(join(dir,prefix)).sort()) {
      const path = join(prefix,name)
      const s = lstatSync(join(dir,path))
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
            assert(!ref.startsWith('/') && existsSync(resolve(dir,dirname(path),ref)),'Bad URL '+path+' '+ref)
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
  const list = scan(dir)
  const expected = new Set(['index.html','LICENSE.txt',...required[key]])
  for (const {path} of list) {
    if (expected.delete(path)) continue
    assert(/^assets\/(index|three-(core|renderer|tsl)|basis_transcoder)-[\w-]+\.(js|css|wasm)$/.test(path),'Review new asset '+path)
  }
  assert.equal(expected.size,0,'Missing '+[...expected].join(', '))
  const html = read(join(dir,'index.html'))
  assert.match(html,/href="\.\.\/">場所を選び直す/)
  assert.match(html,/id="garden-error"/)
  assert.match(html,/<script [^>]*src="\.\/assets\/index-[^"]+\.js"/)
  assert(!/(?:compare|review|pass\d+)\//.test(html))
  assert.match(read(join(dir,'third-party.txt')),/Copyright \(c\) 2026 norio/)
  if (key==='ginza') {
    const credits = read(join(dir,'CREDITS.txt'))
    for (const item of ['PLATEAU','CC BY-SA 4.0','Microsoft','CARLA','100STYLE','Karol Miklas','Basis Universal']) assert(credits.includes(item))
    assert.equal(json(join(dir,'models/walk/rig.json')).persons.length,8)
  } else {
    assert.match(html,/data-island="1"/)
    assert.match(read(join(dir,'third-party.txt')),/OpenStreetMap/)
  }
  return list
}
export function validate(dir=site) {
  for (const key of keys) workCheck(key,join(dir,key))
  const files = scan(dir)
  const top = files.filter(f=>!keys.includes(f.path.split('/')[0]))
  assert.deepEqual(top.map(f=>f.path).sort(),front.slice().sort())
  const html = read(join(dir,'index.html'))
  for (const k of keys) assert(html.includes('href="./'+k+'/"'))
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
