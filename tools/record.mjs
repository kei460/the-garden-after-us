import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { git, local, json, events, keys, site, root, log, url } from './lib.mjs'
import { digest, workCheck, validate } from './validate.mjs'

const [status,detail] = process.argv.slice(2)
const candidate = json(join(local,'candidate.json'))
const commit = git(root,'rev-parse','HEAD')
const rows = events().filter(e=>e.commit===commit && e.id===candidate.id)
const deployed = rows.findLast(e=>e.status==='deployed')
assert(['deployed','verified','failed'].includes(status) && detail,'Specify status and run ID or test summary')
if (status==='failed') {
  log(status,{...candidate,commit,reason:detail})
} else {
  assert.equal(git(root,'branch','--show-current'),'main')
  assert.equal(git(root,'status','--porcelain','--','site'),'')
  const {hash,bytes,files}=validate()
  const works=keys.filter(k=>files.some(f=>f.path.startsWith(k+'/')))
  assert.deepEqual(Object.keys(candidate.sources).sort(),[...works].sort())
  for(const k of works){
    assert(candidate.sources[k].sha && candidate.sources[k].branch)
    assert.equal(digest(workCheck(k,join(site,k))),candidate.sums[k])
  }
  const record={...candidate,commit,url,hash,bytes}
  if (status==='deployed') {
    assert.match(detail,/^\d+$/)
    const run=JSON.parse(execFileSync('gh',['run','view',detail,'--json','headSha,headBranch,status,conclusion,updatedAt,url,workflowName'],{cwd:root,encoding:'utf8'}))
    assert.equal(run.headSha,commit)
    assert.equal(run.headBranch,'main')
    assert.equal(run.workflowName,'Pages')
    assert.equal(run.conclusion,'success')
    assert.equal(run.status,'completed')
    console.log(log(status,{...record,publishedAt:run.updatedAt,run:run.url}))
  } else {
    assert(deployed,'Log deployment first')
    const proof=json(join(local,'remote.json'))
    assert.equal(proof.commit,commit)
    assert.equal(proof.hash,hash)
    assert.equal(proof.verified,files.length)
    assert.equal(proof.url,url)
    assert(Date.parse(proof.at)>=Date.parse(deployed.publishedAt),'Re-check the deployed site')
    console.log(log(status,{...record,run:deployed.run,publishedAt:deployed.publishedAt,checks:detail,proof}))
  }
}
