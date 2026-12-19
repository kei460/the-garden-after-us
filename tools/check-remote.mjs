import { createHash } from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'
import assert from 'node:assert/strict'
import { url, git, root, save } from './lib.mjs'
import { validate } from './validate.mjs'

const commit=git(root,'rev-parse','HEAD')
assert.equal(git(root,'status','--porcelain','--','site'),'')
const {files,hash,bytes}=validate()
const queue=files.slice().sort((a,b)=>a.size-b.size)
let verified=0
async function check() {
  while (queue.length) {
    const file=queue.shift()
    const path=file.path.replace(/(^|\/)index\.html$/,'$1')
    for (let n=0;;n++) {
      try {
        const response=await fetch(url+path+(n?'?v='+commit:''),{cache:'no-cache',signal:AbortSignal.timeout(150000)})
        assert.equal(response.status,200,file.path+' '+response.status)
        const mime=response.headers.get('content-type')
        if (path.endsWith('.js')) assert.match(mime,/javascript/)
        if (path.endsWith('.wasm')) assert.match(mime,/wasm/)
        if (path.endsWith('.css')) assert.match(mime,/css/)
        const data=Buffer.from(await response.arrayBuffer())
        assert.equal(createHash('sha256').update(data).digest('hex'),file.hash,file.path+' SHA-256 mismatch')
        verified++
        if (verified%25===0) console.log(verified,'/',files.length)
        break
      } catch (error) {
        if (n===2) throw error
        console.warn('Retrying',file.path,error.message)
        await wait(3000*(n+1))
      }
    }
  }
}
await Promise.all(Array.from({length:5},check))
const proof={commit,url,hash,bytes,verified,at:new Date().toISOString()}
save('remote',proof)
console.log(proof)
