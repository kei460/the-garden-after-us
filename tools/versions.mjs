import { ancestor, git, settings, good, remoteRefs, keys } from './lib.mjs'
export function candidates(repo, refs, base, branch) {
  const branches = Object.entries(refs).map(([name,sha])=>{
    const relation = sha===base ? 'same' : ancestor(repo,sha,base) ? 'included'
      : ancestor(repo,base,sha) ? 'ahead' : 'diverged'
    return {name,sha,relation}
  })
  const changes = branches.filter(b=>['ahead','diverged'].includes(b.relation))
  const heads = changes.filter(b=>!changes.some(c=>b.sha!==c.sha && ancestor(repo,b.sha,c.sha)))
  let state = 'review'
  if (refs[branch] && !changes.length && refs[branch]===base) state='current'
  if (heads.length===1 && heads[0].relation==='ahead' && refs[branch]===heads[0].sha) state='advance'
  return {state,branches,heads}
}
if (import.meta.main) {
  const config=settings(), last=good().at(-1)
  for (const key of keys) {
    const c=config[key], base=last?.sources[key]?.sha || c.baseline
    const refs=remoteRefs(c.repo)
    const info=candidates(c.repo,refs,base,c.branch)
    console.log(key,base,c.branch,info.state)
    console.table(info.branches)
    for (const {name,sha} of info.heads) {
      console.log(name,git(c.repo,'log','--oneline','-10',base+'..'+sha))
      console.log(git(c.repo,'diff','--shortstat',base,sha,'--',c.source))
    }
  }
}
