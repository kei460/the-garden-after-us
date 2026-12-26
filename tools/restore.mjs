import { join } from 'node:path'
import { cpSync } from 'node:fs'
import assert from 'node:assert/strict'
import { archive, operation, targets, keys, good, site, root, git, save, transaction, log } from './lib.mjs'
import { validate, workCheck, digest } from './validate.mjs'

export function previous(rows,scope,liveHash) {
  const value=r=>scope==='site'?r.hash:r.sums[scope]
  return rows.findLast(row=>row.status==='verified' && value(row) && value(row)!==liveHash)
}

export function extract(repo,sha,name,out,work) {
  const path=name==='site'?'site':'site/'+name
  archive(repo,sha,work,[path])
  cpSync(join(work,path),out,{recursive:true})
}

if (import.meta.main) {
  const scope=process.argv[2]
  const parts=scope==='site'?keys:targets(scope)
  assert.equal(git(root,'status','--porcelain','--','site'),'','Commit or isolate local edits first')
  const rows=good(), latest=rows.at(-1)
  assert(latest,'No verified release')
  const head=git(root,'rev-parse','HEAD')
  const known=[...rows].reverse().find(r=>r.commit===head)
  const explicit=process.argv[3]
  if (!known) {
    assert(explicit && process.env.GARDEN_EXPECTED_HEAD===head,'Review the unverified HEAD and provide a verified target explicitly')
  }
  const live=known || latest
  const target=explicit ? rows.findLast(r=>r.commit===explicit)
    : previous(rows,scope,scope==='site'?live.hash:live.sums[scope])
  assert(target,'No distinct verified release. Do not guess.')
  if (scope!=='site') assert(live.sums[scope] && target.sums[scope],'Choose a release containing this work')
  if (scope!=='site') for (const k of keys.filter(k=>k!==scope && live.sums[k]))
    assert.equal(digest(workCheck(k,join(site,k))),live.sums[k],'Unexpected changes in '+k)
  operation(scope,id=>{
    const record={id,scope,from:head,restored:target.commit,sources:{...live.sources},sums:{...live.sums}}
    for(const k of parts){
      if (!target.sums[k]) {
        delete record.sources[k]
        delete record.sums[k]
        continue
      }
      record.sources[k]=target.sources[k]
      record.sums[k]=target.sums[k]
    }
    log('building',record)
    transaction(scope,(k,out,work)=>extract(root,target.commit,k,out,work),stage=>{
      if (scope==='site') assert.equal(validate(join(stage,'site')).hash,target.hash)
      else assert.equal(digest(workCheck(scope,join(stage,scope))),target.sums[scope])
    },()=>{
      log('prepared',record)
      save('candidate',record)
    })
    console.log('Restored locally',scope,target.commit,'— inspect the diff and preview before publishing.')
  })
}
