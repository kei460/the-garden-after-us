import assert from 'node:assert/strict'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { settings, targets, ancestor, remoteRefs, select, archive, operation, transaction, good, site, log, save, read } from './lib.mjs'
import { adapt, collect } from './adapt.mjs'
import { workCheck, digest } from './validate.mjs'

const scope=process.argv[2]
const selected=targets(scope)
const args=process.argv.slice(3)
const options = Object.fromEntries(args.map(a=>{
  const m=a.match(/^--(sha|jiyugaoka|ginza)=([a-f0-9]{40})$/)
  assert(m && (selected.includes(m[1]) || (m[1]==='sha' && selected.length===1)), 'Use --sha=FULL_SHA or --NAME=FULL_SHA')
  return [m[1],m[2]]
}))

operation(scope,id=>{
  const config=settings(), previous=good().at(-1)
  const sources={...previous?.sources}
  for (const k of Object.keys(config)) {
    if (!selected.includes(k)) {
      if (previous) assert.equal(digest(workCheck(k,join(site,k))),previous.sums[k],'Unrelated changes in '+k)
      continue
    }
    const c=config[k], pin=options[k] || options.sha
    sources[k]=select(c,remoteRefs(c.repo),pin)
    const base=previous?.sources[k].sha || c.baseline
    if (base && !pin) assert(ancestor(c.repo,base,sources[k].sha),'Review divergent history for '+k)
    console.log(k,sources[k])
  }
  const record={id,scope,sources,sums:{...previous?.sums}}
  log('building',record)
  transaction(scope,(k,out,work)=>{
    const c=config[k]
    const tree=sources[k].sha+(c.source==='.'?'':':'+c.source)
    archive(c.repo,tree,work,[':!dist',':!node_modules'])
    assert(existsSync(join(work,'package-lock.json')))
    assert.match(read(join(work,'vite.config.ts')),/base:\s*['"]\.\/['"]/)
    adapt(k,work)
    const run=(...args)=>execFileSync('npm',args,{cwd:work,stdio:'inherit'})
    run('ci','--no-audit','--no-fund')
    run('run','build')
    collect(k,work,out)
  },stage=>{
    let bytes=0
    for (const k of Object.keys(config)) {
      const dir=join(selected.includes(k)?stage:site,k)
      if (!selected.includes(k) && !existsSync(dir)) continue
      const list=workCheck(k,dir)
      bytes+=list.reduce((n,f)=>n+f.size,0)
      record.sums[k]=digest(list)
    }
    assert(bytes<1e9,'Pages size limit')
  },()=>{
    log('prepared',record)
    save('candidate',record)
  })
  console.log('Prepared locally. No push.')
})
