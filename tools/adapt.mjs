import assert from 'node:assert/strict'
import { join } from 'node:path'
import { writeFileSync, copyFileSync, cpSync, readdirSync, mkdirSync } from 'node:fs'
import { read, site, url } from './lib.mjs'
import { creditHeading } from './credits.mjs'

function replace(text, pattern, replacement) {
  const out = text.replace(pattern,replacement)
  assert.notEqual(text,out,'Review upstream changes near '+pattern)
  return out
}

const back = '<a class="places" href="../">場所を選び直す</a>'
const signature = key => `<div class="signature">
        <span class="garden-branch" aria-hidden="true"></span>
        <div><h1 class="title">${key==='jiyugaoka'?'JIYŪGAOKA':'GINZA'}</h1><div class="subtitle" lang="en">The Garden After Us</div></div>
        <div class="garden-links">${back}</div>
      </div>`
const creditFile = {jiyugaoka:'third-party.txt',ginza:'CREDITS.txt'}
// The HTML credits and the downloadable notices share these attributions.
const attribution = {
  jiyugaoka: `The Garden After Us — 自由が丘駅

自由が丘駅周辺の建物は、目黒区の3D都市モデルにある寸法をもとに、本作の制作者が配置と形状を簡略化しました。非公式の作品です。
出典　国土交通省 Project PLATEAU「3D都市モデル（Project PLATEAU）目黒区（2023年度）」
https://www.geospatial.jp/ckan/dataset/plateau-13110-meguro-ku-2023`,
  ginza: `The Garden After Us — 銀座四丁目交差点

銀座の街並みは、本作の制作者が中央区の3D都市モデルを加工し、建物や植生を加えて描きました。非公式の作品です。
出典　国土交通省 Project PLATEAU「3D都市モデル（Project PLATEAU）中央区（2025年度）」
https://www.geospatial.jp/ckan/dataset/plateau-13102-chuo-ku-2025`
}
const fail = "document.dispatchEvent(new Event('garden-failed'))"
const integration = (key,credits) =>  `
<style>
.places,.garden-links a{color:inherit;pointer-events:auto;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#fff9}
.garden-links{display:flex;gap:20px;align-items:center;font:12px/1.7 system-ui;letter-spacing:.06em}
body.${key}{--edge:clamp(22px,3.3vw,72px)}
body.${key} header{padding-top:calc(var(--edge)*.79 + env(safe-area-inset-top));padding-left:calc(var(--edge) + env(safe-area-inset-left));text-shadow:none}
header .signature{display:flex;position:relative;align-items:center;gap:13px;width:max-content;min-height:54px;white-space:nowrap;color:#fffdf1;filter:drop-shadow(0 1px 5px #09140cb3)}
.signature .garden-branch{width:clamp(72px,5.6vw,104px);aspect-ratio:120/56;background:url('./src/branch.svg?inline') center/contain no-repeat;filter:brightness(0) invert(1)}
.signature .title,.signature .subtitle{font-family:'Times New Roman','Yu Mincho',serif;font-weight:400;line-height:1.1}
.signature .title{margin:0;letter-spacing:.149em;font-size:clamp(23px,2.03vw,37px)}
.signature .subtitle{letter-spacing:.068em;font-size:clamp(14px,1.17vw,22px);font-style:italic;margin-top:5px;color:#f2f0dd}
.signature .garden-links{position:absolute;top:100%;left:0;padding-top:10px}
.signature .places{letter-spacing:inherit}
.signature .places:hover{text-decoration-color:currentColor}
.garden-links a,.places{padding-block:7px;text-shadow:0 1px 4px #0a1816,0 1px 9px #071715}
body.locked .garden-links,body.ready #garden-loading{display:none}
#garden-loading{position:fixed;left:0;top:calc(50% + 118px);width:100%;text-align:center;font:13px system-ui;z-index:7}
#garden-error{position:fixed;inset:0;z-index:100;background:#192a22;color:#f3f2ec;display:grid;place-content:center;padding:26px;text-align:center;font:15px/1.9 system-ui}
#garden-error[hidden]{display:none}
#garden-error h1{font:normal 30px/1.25 Georgia,serif;letter-spacing:.035em}
#garden-error p{max-width:30em;margin:1em auto;text-wrap:pretty}
#garden-error .garden-links{justify-content:center;font-size:14px;margin-top:1em}
@media(max-width:790px),(max-height:530px){
  body.${key}{--edge:17px}
  header .signature{gap:7px;min-height:44px}
  .signature .garden-branch{width:54px}
  .signature .title{font-size:18px;letter-spacing:.1em}
  .signature .subtitle{font-size:13px;margin-top:3px}
  .signature .garden-links{padding-top:3px;font-size:11px}
}
@media(max-width:700px){
  body.${key} nav{top:calc(var(--edge)*.79 + env(safe-area-inset-top) + 90px);left:calc(var(--edge) + env(safe-area-inset-left));right:auto}
  body.${key} section{max-width:49vw}
  body.${key} select{min-width:0}
  body.${key} footer{max-width:49vw;line-height:1.4;padding-bottom:3.5vh}
  body.${key} footer span{margin:0;font-size:10px;white-space:normal}
}
@media(max-width:375px){
  body.${key}{--edge:10px}
  .signature .garden-branch{width:44px}
}
@media(max-width:355px){
  .signature .title{font-size:16px}
  .signature .subtitle{font-size:12px}
}
@media(max-height:300px){#garden-loading{top:auto;bottom:3vh}}
</style>
<div id="garden-loading">${back}</div>
<div id="garden-error" role="alert" lang="ja" hidden>
  <div>
    <h1 lang="en">The Garden After Us</h1>
    <p id="garden-reason">3Dの初期化に失敗しました。通信状態と、ブラウザのグラフィック アクセラレーションを確認してから再読み込みしてください。</p>
    <div class="garden-links">${back}<a href="./${credits}" target="_blank" rel="noopener">クレジット ↗</a></div>
  </div>
</div>
<script>
(() => {
  document.body.classList.add('${key}')
  function failed(){
    const panel = document.getElementById('garden-error')
    if (!panel.hidden) return
    if (document.pointerLockElement) document.exitPointerLock()
    if (!navigator.gpu) document.getElementById('garden-reason').textContent =
      'この環境ではWebGPUを利用できません。3Dの探索にはWebGPU対応のPCブラウザをお使いください。トップでは両年代の風景を楽しめます。'
    panel.hidden = false
    for (const item of document.body.children) if (item !== panel) item.inert = true
    panel.querySelector('a').focus()
  }
  document.addEventListener('pointerlockchange', () => document.body.classList.toggle('locked', !!document.pointerLockElement))
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.pointerLockElement) document.exitPointerLock()
  })
  document.addEventListener('garden-failed', failed)
  window.addEventListener('error', e => {
    if (!document.body.classList.contains('ready') && (e.error || e.target?.tagName === 'SCRIPT')) failed()
  },true)
  window.addEventListener('unhandledrejection', () => { if (!document.body.classList.contains('ready')) failed() })
  if (!navigator.gpu) failed()
})()
</script>
`

function stationEntrance(work) {
  // Keep the studs and both parts of the inner rib parallel to the tracks.
  // The cross-platform strips at the stair landings stay in place.
  const deck = join(work,'src/deck.ts')
  const current = read(deck)
  const offsets = ['3.18','2.997','2.992']
  // New station builds keep the entire strip straight in the source.
  if (/^\s*const recess\s*=\s*0\s*;?\s*$/m.test(current)) {
    for (const x of offsets) assert(current.includes('('+x+'+recess)*sign'),'Check the straight tactile strip')
    return
  }
  if (offsets.every(x=>current.includes(x+'*sign')) && !current.includes('+recess')) return
  let paving = replace(current,/^[ \t]*\/\/ Step towards the door[^\n]*\n[ \t]*const recess=[^\n]+\n/m,'')
  for (const x of offsets) {
    paving = replace(paving,'('+x+'+recess)*sign',x+'*sign')
  }
  writeFileSync(deck,paving)
}

export function adapt(key,work) {
  const station = key==='jiyugaoka'
  const credits = creditFile[key]
  const index = join(work,'index.html'), src = join(work,'src/main.ts')
  let html = read(index)
  const integrated = key==='nihonbashi' || key==='roppongi'
  const name = {jiyugaoka:'自由が丘駅',ginza:'銀座四丁目交差点',nihonbashi:'日本橋',roppongi:'六本木ヒルズ'}[key]
  const years = integrated || html.includes('>2027</button>') ? '2027年と2127年' : '2026年と2126年'
  const meta = '<meta name="description" content="'+name+'の'+years+'を歩く、WebGPUによる3D作品。">\n'+
    '<meta property="og:title" content="'+name+' — The Garden After Us">\n'+
    '<meta property="og:url" content="'+url+key+'/">\n'+
    '<meta property="og:image" content="'+url+'media/share.jpg">\n'
  html = replace(html,'</head>',meta+'</head>')
  // These works provide their own signature, loading and failure states.
  if (integrated) {
    html = replace(html,'href="data:,"','href="./sprig.svg?v=branch"')
    html = html.replaceAll('href="'+url+'"','href="../"')
    assert.equal(html.match(/href="\.\.\/">場所を選び直す/g)?.length,3)
    copyFileSync(join(site,'media/sprig.svg'),join(work,'public/sprig.svg'))
    writeFileSync(index,html)
    return
  }
  let main = read(src)
  html = replace(html,'sprig.svg"','sprig.svg?v=branch"')
  copyFileSync(join(site,'media/sprig.svg'),join(work,'public/sprig.svg'))
  if (station) {
    html = replace(html, /<header>.*?<\/header>/, '<header>'+signature(key)+'</header>')
    stationEntrance(work)
    const ui = join(work,'src/ui.ts')
    writeFileSync(ui, replace(read(ui),"element('loading').classList.add('failed')",fail+"\n      element('loading').classList.add('failed')"))
  } else {
    html = replace(html, /<header>The Garden After Us<small>GINZA[^\n]*?<\/small><\/header>/, '<header>'+signature(key)+'</header>')
    main = replace(main,/^ *if\(params\.has\(['"](?:studio|gait)['"]\)\)return .*$/gm,'')
    main = replace(main,/^ *if\(!\('gpu' in navigator\)\).*$/m,'')
    main = replace(main,/renderer\.onDeviceLost=.*$/m,'renderer.onDeviceLost=()=>{'+fail+'}')
    main = replace(main,'status(String(e))',fail)
  }
  main = replace(main,/boot\(\)\.catch\(/,'if(Reflect.get(navigator,"gpu"))boot().catch(')
  html = replace(html,'</body>',integration(key,credits)+'</body>')
  writeFileSync(index,html)
  writeFileSync(src,main)
}

// Apply the same changes to the public copies on every build, after Vite
// has finished resolving links relative to the individual work.
export function formatCredits(key,out) {
  const index = join(out,'index.html')
  const notice = creditFile[key] || 'CREDITS.txt'
  const link = 'href="../credits/'+key+'.html"'
  const html = read(index).replace('href="./'+notice+'"',link)
  assert(html.includes(link),'Missing credits link for '+key)
  writeFileSync(index,html)
  if (key==='nihonbashi'||key==='roppongi') {
    const file = join(out,notice)
    const text = creditHeading(read(file))
    assert(text.startsWith('The Garden After Us — '),'Review the credits heading for '+key)
    writeFileSync(file,text)
  }
}

export function collect(key,work,out) {
  const dist = join(work,key==='nihonbashi'?'quality/estuary':'dist')
  mkdirSync(out)
  for (const name of readdirSync(dist)) {
    if (/^(compare|review|pass\d+)$/.test(name)) continue
    cpSync(join(dist,name),join(out,name),{recursive:true,filter:path=>!['models/car.glb','models/human.glb'].some(retired=>path===join(dist,retired))})
  }
  formatCredits(key,out)
  if (key==='nihonbashi'||key==='roppongi') return
  copyFileSync(join(work,'LICENSE'),join(out,'LICENSE.txt'))
  if (key==='ginza') {
    const file = join(out,'CREDITS.txt')
    // Retain copyright, author, attribution, license and modification notices.
    const credits = read(file).replace(/^- Based on \[[^\]]+\]\(https:\/\/github.com\/[^)]+\)\. Original copyright/m,
      '- Based on The Garden After Us — Jiyūgaoka (kei460). Original copyright')
      .replace('[reference register](references/README.md)','the original reference register')
      .replace(' using [scripts/lion.py](scripts/lion.py)','')
    writeFileSync(file,credits)
  }
  for (const name of key==='ginza'?['CREDITS.txt','third-party.txt']:['third-party.txt']) {
    const file = join(out,name)
    const intro = name===creditFile[key] ? attribution[key]+'\n\n' : ''
    writeFileSync(file,intro+read(file).replaceAll('](public/','](').replaceAll('](LICENSE)','](LICENSE.txt)')+
      '\n\nWeb edition — The Garden After Us\nNavigation, deployment paths and startup messages adapted for web distribution.\n'+
      (name==='CREDITS.txt' ? 'Additional software notices and full license texts follow.\n\n'+read(join(out,'third-party.txt')) : ''))
  }
}
