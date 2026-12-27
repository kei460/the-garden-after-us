import { execFileSync, spawnSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync, mkdtempSync } from 'node:fs'
import { join, resolve, relative, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'

export const root = fileURLToPath(new URL('../', import.meta.url))
export const site = join(root,'site')
export const keys = ['jiyugaoka','ginza','nihonbashi','roppongi']
export const local = resolve(root,process.env.GARDEN_LOCAL || '../.local')
export const history = join(local,'releases.jsonl')
export const url = 'https://kei460.github.io/the-garden-after-us/'
export const read = file => readFileSync(file,'utf8')
export const json = file => JSON.parse(read(file))
export const git = (cwd,...args) => execFileSync('git',args,{cwd,encoding:'utf8',maxBuffer:16*1024*1024}).trim()
export function targets(scope) {
  if (scope === 'all') return [...keys]
  assert(keys.includes(scope),'Specify '+keys.join(', ')+' or all')
  return [scope]
}
export function pins(scope,args) {
  const selected = targets(scope), result = {}
  for (const arg of args) {
    const m=arg.match(/^--([a-z]+)=([a-f0-9]{40})$/)
    assert(m,'Use --sha=FULL_SHA or --NAME=FULL_SHA')
    const name=m[1]==='sha' && selected.length===1 ? selected[0] : m[1]
    assert(selected.includes(name) && !Object.hasOwn(result,name),'Unexpected or duplicate revision for '+name)
    result[name]=m[2]
  }
  return result
}
export function settings() {
  const configs = json(process.env.GARDEN_SOURCES || join(local,'sources.json'))
  assert.deepEqual(Object.keys(configs).sort(),[...keys].sort(),'Check the local work configuration')
  for (const k of keys) {
    const c = configs[k]
    c.repo = resolve(root,c.repo)
    c.branch = process.env[k.toUpperCase()+'_BRANCH'] || c.branch
    assert(!isAbsolute(c.source) && !c.source.split('/').includes('..'))
    assert.equal(git(c.repo,'rev-parse','--show-toplevel'),c.repo)
    git(c.repo,'check-ref-format','--branch',c.branch)
    assert(relative(root,c.repo).startsWith('../'))
  }
  return configs
}
export function events() {
  return existsSync(history) ? read(history).trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)) : []
}
export const good = () => events().filter(r => r.status==='verified')
export function log(status, data) {
  assert(relative(root,local).startsWith('../'))
  mkdirSync(local,{recursive:true,mode:0o700})
  const row = {...data, status, at:new Date().toISOString()}
  appendFileSync(history,JSON.stringify(row)+'\n',{mode:0o600})
  return row
}
export function save(name,data) {
  const file = join(local,name+'.json')
  writeFileSync(file+'.tmp',JSON.stringify(data,null,2)+'\n',{mode:0o600})
  renameSync(file+'.tmp',file)
}
export function ancestor(repo,a,b) {
  const r = spawnSync('git',['merge-base','--is-ancestor',a,b],{cwd:repo,stdio:'inherit'})
  assert([0,1].includes(r.status),'Cannot compare commits')
  return r.status===0
}
export function remoteRefs(repo) {
  git(repo,'fetch','--no-tags','--prune','origin','+refs/heads/*:refs/remotes/origin/*')
  return Object.fromEntries(git(repo,'for-each-ref','--format=%(refname:strip=3) %(objectname)','refs/remotes/origin/')
    .split('\n').map(line=>line.split(' ')).filter(([name])=>name!=='HEAD'))
}
export function select(c,refs,pin) {
  const sha = pin || refs[c.branch]
  assert.match(sha || '',/^[a-f0-9]{40}$/,'Missing remote branch or invalid SHA')
  assert(refs[c.branch] && ancestor(c.repo,sha,refs[c.branch]),'Commit is not on the selected remote branch')
  return {branch:c.branch,sha}
}
export function archive(repo,tree,dest,filters=[]) {
  mkdirSync(dest,{recursive:true})
  const tar = join(dest,'snapshot.tar')
  execFileSync('git',['archive','--format=tar','--output',tar,tree,'--',...filters],{cwd:repo})
  execFileSync('tar',['-xf',tar,'-C',dest])
  rmSync(tar)
}

// Construct the entire replacement outside the public working tree. Keep the old
// tree until selection, validation and writing the local record have succeeded.
export function transaction(scope, prepare, check, complete, dest=site) {
  const work = mkdtempSync(join(tmpdir(),'garden-build-'))
  const stage = mkdtempSync(join(dest,'..','.stage-'))
  const saved = join(stage,'previous')
  const parts = scope==='site' ? ['site'] : targets(scope)
  const live = scope==='site' ? resolve(dest,'..') : dest
  const moved = []
  let keep = false
  try {
    mkdirSync(saved)
    for (const k of parts) prepare(k,join(stage,k),join(work,k))
    check(stage)
    for (const k of parts) {
      const path = join(live,k), old = join(saved,k)
      if (existsSync(path)) renameSync(path,old)
      const step = {path,old,k,installed:false}
      moved.push(step)
      renameSync(join(stage,k),path)
      step.installed=true
    }
    complete()
  } catch (error) {
    try {
      for (const {path,old,k,installed} of moved.reverse()) {
        if (installed) renameSync(path,join(stage,k))
        if (existsSync(old)) renameSync(old,path)
      }
    } catch (rollback) {
      keep=true
      throw new AggregateError([error,rollback],'Recovery files retained in '+stage)
    }
    throw error
  } finally {
    if (!keep) rmSync(stage,{recursive:true,force:true})
    rmSync(work,{recursive:true,force:true})
  }
}
export function operation(scope,fn) {
  assert(relative(root,local).startsWith('../'))
  const lock = join(local,'operation.lock')
  mkdirSync(local,{recursive:true,mode:0o700})
  mkdirSync(lock)
  const id = randomUUID()
  try { fn(id) }
  catch (e) { log('failed',{id,scope,reason:String(e.message).split('\n')[0].slice(0,200)}); throw e }
  finally { rmSync(lock,{recursive:true}) }
}
