import assert from 'node:assert/strict'
import { join } from 'node:path'
import { writeFileSync, copyFileSync, cpSync, readdirSync, mkdirSync } from 'node:fs'
import { read, url } from './lib.mjs'

function replace(text, pattern, replacement) {
  const out = text.replace(pattern,replacement)
  assert.notEqual(text,out,'Review upstream changes near '+pattern)
  return out
}

const back = '<a class="places" href="../">場所を選び直す</a>'
const creditFile = {jiyugaoka:'third-party.txt',ginza:'CREDITS.txt'}
// Both the homepage and the works link directly to these notices.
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
.signature{position:relative}
.signature .garden-links{position:absolute;top:100%;left:0;padding-top:10px;white-space:nowrap}
.garden-links a,.places{padding-block:7px;text-shadow:0 1px 4px #0a1816,0 1px 9px #071715}
body.locked .garden-links,body.ready #garden-loading{display:none}
#garden-loading{position:fixed;left:0;top:calc(50% + 118px);width:100%;text-align:center;font:13px system-ui;z-index:7}
#garden-error{position:fixed;inset:0;z-index:100;background:#192a22;color:#f3f2ec;display:grid;place-content:center;padding:26px;text-align:center;font:15px/1.9 system-ui}
#garden-error[hidden]{display:none}
#garden-error h1{font:normal 30px/1.25 Georgia,serif;letter-spacing:.035em}
#garden-error p{max-width:30em;margin:1em auto;text-wrap:pretty}
#garden-error .garden-links{justify-content:center;font-size:14px;margin-top:1em}
@media(max-width:700px){
  .signature .garden-links{gap:14px;padding-top:3px;font-size:11px}
  body.ginza small{letter-spacing:.09em;font-size:10px;line-height:2}
  body.ginza nav{top:calc(4.25vh + 64px)}
  body.ginza section{max-width:49vw}
  body.ginza select{min-width:0}
  body.ginza footer{max-width:49vw;line-height:1.4;padding-bottom:3.5vh}
  body.ginza footer span{margin:0;font-size:10px;white-space:normal}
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

function stationEntrance(work,main) {
  // Keep the studs and both parts of the inner rib parallel to the tracks.
  // The cross-platform strips at the stair landings stay in place.
  const deck = join(work,'src/deck.ts')
  let paving = replace(read(deck),/^[ \t]*\/\/ Step towards the door[^\n]*\n[ \t]*const recess=[^\n]+\n/m,'')
  for (const x of ['3.18','2.997','2.992']) {
    paving = replace(paving,'('+x+'+recess)*sign',x+'*sign')
  }
  writeFileSync(deck,paving)

  const layout = join(work,'src/layout.ts')
  writeFileSync(layout,replace(read(layout),'home:[2.42,12.85,...homeDirection]','home:[2.25,-9.45,-Math.PI,0]'))
  const walk = join(work,'src/walk.ts')
  let motion = replace(read(walk),'const [x,z,yaw,pitch]=Object.hasOwn(studyViews,name)?studyViews[name]:studyViews.home',
    'const view=Object.hasOwn(studyViews,name)?studyViews[name]:studyViews.home\nconst [x,z,yaw,pitch]=view')
  motion = replace(motion,'  return (dt:number,t:number)=>{',`  function frameHome(){
    if(view!==studyViews.home)return
    // Screen x = 2/3 corresponds to +1/3 in normalized device coordinates.
    // Reframe on resize only while the visitor is still at the starting view.
    const atHome=pos.x===start.x && pos.y===start.z && aim===start.yaw && tilt===start.pitch
    start.yaw=studyViews.home[2]+Math.atan(1/(3*camera.projectionMatrix.elements[0]))
    if(atHome)yaw=aim=start.yaw
  }
  function walk(dt:number,t:number){`)
  motion = replace(motion,'    return weight\n  }','    return weight\n  }\n  return {walk,frameHome}')
  writeFileSync(walk,motion)

  // Use the final projection, including portrait framing and any lens override.
  main = replace(main,'const walk=walker(','const {walk,frameHome}=walker(')
  main = replace(main,'camera.updateProjectionMatrix()','camera.updateProjectionMatrix()\n    frameHome()')
  const lens = '68-(camera.aspect-1)*9'
  return replace(main,lens,`params.has('view') && params.get('view')!=='home' ? ${lens} : 63-(camera.aspect-1.6)*9`)
}

export function adapt(key,work) {
  const station = key==='jiyugaoka'
  const credits = creditFile[key]
  const index = join(work,'index.html'), src = join(work,'src/main.ts')
  let html = read(index), main = read(src)
  if (station) {
    html = replace(html, '<div class="signature">', '<div class="signature"><div class="garden-links">'+back+
      '<a href="./third-party.txt" target="_blank" rel="noopener">クレジット ↗</a></div>')
    main = stationEntrance(work,main)
    const ui = join(work,'src/ui.ts')
    writeFileSync(ui, replace(read(ui),"element('loading').classList.add('failed')",fail+"\n      element('loading').classList.add('failed')"))
  } else {
    html = replace(html, /<a href="\.\/pass\d+\/"[^>]*>比較<\/a>/,back).replace('>Credits</a>','>クレジット ↗</a>')
    main = replace(main,/^ *if\(params\.has\(['"](?:studio|gait)['"]\)\)return .*$/gm,'')
    main = replace(main,/^ *if\(!\('gpu' in navigator\)\).*$/m,'')
    main = replace(main,/renderer\.onDeviceLost=.*$/m,'renderer.onDeviceLost=()=>{'+fail+'}')
    main = replace(main,'status(String(e))',fail)
  }
  main = replace(main,/boot\(\)\.catch\(/,'if(Reflect.get(navigator,"gpu"))boot().catch(')
  const name = station ? '自由が丘駅' : '銀座四丁目交差点'
  const meta = '<meta name="description" content="'+name+'の2026年と2126年を歩く、WebGPUによる3D作品。">\n'+
    '<meta property="og:title" content="'+name+' — The Garden After Us">\n'+
    '<meta property="og:url" content="'+url+key+'/">\n'+
    '<meta property="og:image" content="'+url+'media/share.jpg">\n'
  html = replace(html,'</head>',meta+'</head>')
  html = replace(html,'</body>',integration(key,credits)+'</body>')
  writeFileSync(index,html)
  writeFileSync(src,main)
}

export function collect(key,work,out) {
  const dist = join(work,'dist')
  mkdirSync(out)
  for (const name of readdirSync(dist)) {
    if (/^(compare|review|pass\d+)$/.test(name)) continue
    cpSync(join(dist,name),join(out,name),{recursive:true,filter:path=>!['models/car.glb','models/human.glb'].some(retired=>path===join(dist,retired))})
  }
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
