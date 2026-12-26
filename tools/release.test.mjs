import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { transaction, git, read, select } from './lib.mjs'
import { candidates } from './versions.mjs'
import { previous, extract } from './restore.mjs'
import { required, workCheck } from './validate.mjs'

function put(dir,name,value) {
  mkdirSync(dir,{recursive:true})
  writeFileSync(join(dir,name),value)
}
function fixture(t) {
  const repo=mkdtempSync(join(tmpdir(),'garden-test-'))
  t.after(()=>rmSync(repo,{recursive:true,force:true}))
  const dir=join(repo,'site')
  git(repo,'init','-q','-b','main')
  function commit() {
    git(repo,'add','site')
    git(repo,'-c','user.name=Test','-c','user.email=test@example.invalid','-c','commit.gpgsign=false','commit','-qm','fixture')
    return git(repo,'rev-parse','HEAD')
  }
  const write=(k,v)=>put(join(dir,k),'index.html',v)
  const values=()=>['','jiyugaoka','ginza'].map(k=>read(join(dir,k,'index.html')))
  write('','top');write('jiyugaoka','j0');write('ginza','g0')
  const base=commit()
  return {dir,repo,base,write,values,commit}
}
const noop=()=>{}
const update=(k,out)=>put(out,'index.html','new-'+k)

test('Evening needs both lighting assets, while older daylight releases remain restorable',t=>{
  const dir=mkdtempSync(join(tmpdir(),'garden-light-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const entry=join(dir,'assets')
  const sky='qwantani_sunrise_puresky.hdr'
  for (const file of ['LICENSE.txt',...required.jiyugaoka]) {
    if (file===sky || file==='evening.bin') continue
    const path=join(dir,file)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,'sample')
  }
  put(dir,'third-party.txt','Copyright (c) 2026 norio\nOpenStreetMap\nQwantani Sunrise, CC0')
  put(dir,'index.html','<a href="../">場所を選び直す</a><div data-island="1" id="garden-error"></div><script src="./assets/index-app.js"></script>')
  const check=()=>workCheck('jiyugaoka',dir)
  put(entry,'index-app.js','"daylight.bin"')
  assert.doesNotThrow(check)
  put(entry,'index-app.js',JSON.stringify(['evening.bin',sky]))
  put(dir,'evening.bin','x')
  assert.throws(check,/Mismatched probe grids/)
  put(dir,'evening.bin','sample')
  assert.throws(check,/Missing qwantani/)
  put(dir,sky,'sky')
  assert.doesNotThrow(check)
  const station='<a href="../">場所を選び直す</a><div id="garden-error"></div><button id="audio"></button><div id="view-menu"></div><button data-year="2027"></button><button data-year="2127"></button><script src="./assets/index-app.js"></script>'
  put(dir,'index.html',station)
  assert.doesNotThrow(check)
  for(const control of ['id="transfer"','data-island="1"']){
    put(dir,'index.html',station+'<button '+control+'></button>')
    assert.throws(check,/data-island/)
  }
})

test('No new release when the remote is unchanged',t=>{
  const {repo,base}=fixture(t)
  const refs={main:base}
  assert.equal(candidates(repo,refs,base,'main').state,'current')
  assert.equal(previous([{status:'verified',hash:'a'}],'site','a'),undefined)
})
test('Only the selected work changes',t=>{
  const {dir,values}=fixture(t)
  transaction('ginza',update,noop,noop,dir)
  assert.deepEqual(values(),['top','j0','new-ginza'])
})
test('Reject an unpublished pin and flag diverging branches for review',t=>{
  const {repo,base,write,commit}=fixture(t)
  write('ginza','first')
  const first=commit()
  const refs={main:first}
  assert.equal(candidates(repo,refs,base,'main').state,'advance')
  git(repo,'switch','-q','-c','other',base)
  write('ginza','another')
  const other=commit()
  assert.throws(()=>select({repo,branch:'main'},refs,other))
  const options=candidates(repo,{...refs,other},base,'main')
  assert.equal(options.state,'review')
  assert.equal(options.heads.length,2)
  assert.equal(select({repo,branch:'main'},refs,base).sha,base)
})
test('Adding a third work is atomic and a two-work snapshot restores only the original gallery',t=>{
  const {dir,repo,base,values}=fixture(t)
  const bridge=join(dir,'nihonbashi')
  assert.throws(()=>transaction('all',(k,out)=>{
    if(k==='nihonbashi') throw Error('third build failed')
    update(k,out)
  },noop,noop,dir),/third build failed/)
  assert.deepEqual(values(),['top','j0','g0'])
  assert(!existsSync(bridge))
  transaction('all',update,noop,noop,dir)
  assert.equal(read(join(bridge,'index.html')),'new-nihonbashi')
  transaction('site',(k,out,w)=>extract(repo,base,k,out,w),noop,noop,dir)
  assert(!existsSync(bridge))
  assert.deepEqual(values(),['top','j0','g0'])
})
test('Second build fails, neither work is replaced',t=>{
  const {dir,values}=fixture(t)
  const before=values()
  assert.throws(()=>transaction('all',(k,out)=>{
    if(k==='ginza')throw Error('build failed')
    update(k,out)
  },noop,noop,dir),/build failed/)
  assert.deepEqual(values(),before)
})
test('Restore one work from committed files, skipping repeated and failed releases',t=>{
  const {repo,dir,base,write,commit,values}=fixture(t)
  write('','new top');write('jiyugaoka','j1');write('ginza','g1')
  const head=commit()
  const rows=[{status:'verified',commit:base,sums:{jiyugaoka:'old'}},{status:'failed',commit:'bad'},
    {status:'verified',commit:head,sums:{jiyugaoka:'new'}}]
  const target=previous(rows,'jiyugaoka','new')
  assert.equal(target.commit,base)
  transaction('jiyugaoka',(k,out,w)=>extract(repo,target.commit,k,out,w),noop,noop,dir)
  assert.deepEqual(values(),['new top','j0','g1'])
  assert.equal(git(repo,'rev-parse','HEAD'),head)
})
test('Restore the full site without reverting tooling or rewriting history',t=>{
  const {repo,dir,base,write,commit,values}=fixture(t)
  write('','new top');write('jiyugaoka','j1');write('ginza','g1')
  const head=commit()
  put(repo,'README.md','keep')
  transaction('site',(k,out,w)=>extract(repo,base,k,out,w),noop,noop,dir)
  assert.deepEqual(values(),['top','j0','g0'])
  assert.equal(read(join(repo,'README.md')),'keep')
  assert.equal(git(repo,'rev-parse','HEAD'),head)
})
test('Validation or local record failure rolls back both staged directories',t=>{
  const {dir,values}=fixture(t)
  const before=values()
  const fail=()=>{throw Error('abort')}
  for(const [check,complete] of [[fail,noop],[noop,fail]]) {
    assert.throws(()=>transaction('all',update,check,complete,dir),/abort/)
    assert.deepEqual(values(),before)
  }
})
