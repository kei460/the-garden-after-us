// Static credit pages work from a file, on Pages, and without JavaScript.
// Keep each full notice available alongside its typeset version.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { read, site } from './lib.mjs'

export const notices = {
  jiyugaoka:'jiyugaoka/third-party.txt',
  ginza:'ginza/CREDITS.txt',
  nihonbashi:'nihonbashi/CREDITS.txt',
  roppongi:'roppongi/CREDITS.txt',
  three:'roppongi/THREE-LICENSE.txt',
  cormorant:'media/cormorant-license.txt'
}
const licenses = {three:'Three.js',cormorant:'Cormorant Garamond'}
// Only edit the lead on each HTML page, leaving the source notices intact.
const trafficNotice = '実際の交通規制などを示すものではありません。'
const introEdits = {
  jiyugaoka:[
    '自由が丘駅周辺の建物は、目黒区の3D都市モデルにある寸法をもとに、本作の制作者が配置と形状を簡略化しました。非公式の作品です。',
    '本作は、目黒区の3D都市モデルをもとに構成したフィクションです。'+trafficNotice
  ],
  ginza:[
    '銀座の街並みは、本作の制作者が中央区の3D都市モデルを加工し、建物や植生を加えて描きました。非公式の作品です。',
    '本作は、中央区の3D都市モデルをもとに構成したフィクションです。'+trafficNotice
  ],
  nihonbashi:[
    [
      '公表資料と時期の異なる写真をもとに構成した非公式作品です。',
      '橋、工事、階段、灯器、移転前の広場と川の高さ、交通と冬の日射には推定と演出を含みます。',
      '実際の交通規制や運航予定を示すものではありません。写真・図面の原画像は収録していません。'
    ].join('\n'),
    '本作は、公表資料や写真を元に構成したフィクションです。'+trafficNotice
  ],
  roppongi:[
    '本作は独立したフィクションです。',
    '本作は、フィクションです。'
  ]
}
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lang = text => /[ぁ-ヿ一-龯]/u.test(text) ? '' : ' lang="en"'
const version = file => createHash('sha256').update(read(file)).digest('hex').slice(0,12)

// A single work can be restored from a release with numbered headings.
// Render its page without having to modify the restored text file.
export function creditHeading(text) {
  return text.replace(/^The Garden After Us 03\r?\n日本橋・滝の広場　/,'The Garden After Us — 日本橋・滝の広場\n\n')
    .replace(/^The Garden After Us 04　/,'The Garden After Us — ')
}

// The supplied notices mix plain URLs, Markdown links and local license paths.
function link(key,ref,label,source=false) {
  let href = ref
  if (!/^https?:\/\//.test(ref)) {
    assert(/^[\w./-]+\.(txt|md)$|^LICENSE$/.test(ref) && !ref.includes('..') && !ref.startsWith('/'),ref)
    const path = ref.replace(/^public\//,'').replace(/^LICENSE$/,'LICENSE.txt').replace(/^MS-LICENSE\.txt$/,'models/walk/MS-LICENSE.txt')
    href = key==='roppongi' && path==='THREE-LICENSE.txt' ? './three.html' : '../'+key+'/'+path
  }
  return '<a'+(source?' class="source"':'')+' href="'+escape(href)+'">'+escape(label)+'</a>'
}

function inline(key,text) {
  const tokens = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|https?:\/\/[^\s)]+|(?:models\/walk\/|models\/|basis\/)?(?:MS-LICENSE|THREE-LICENSE|MESHOPT|LICENSE|third-party)\.txt|models\/walk\/NOTICE\.md/g
  let html = '', pos = 0
  for (const m of text.matchAll(tokens)) {
    html += escape(text.slice(pos,m.index))
    if (m[1]) html += link(key,m[2],m[1])
    else if (m[3]) html += '<strong>'+escape(m[3])+'</strong>'
    else html += link(key,m[0],m[0])
    pos = m.index+m[0].length
  }
  return html+escape(text.slice(pos))
}

// Use the source name instead of wrapping long dataset addresses on small screens.
const references = {
  'plateau-13101-chiyoda-ku-2025':'千代田区の3D都市モデル（2025年度）',
  'plateau-13102-chuo-ku-2025':'中央区の3D都市モデル（2025年度）',
  'plateau-13103-minato-ku-2025':'港区の3D都市モデル（2025年度）',
  'plateau-13108-koto-ku-2025':'江東区の3D都市モデル（2025年度）',
  'plateau-13110-meguro-ku-2023':'目黒区の3D都市モデル（2023年度）',
  'site-policy':'PLATEAU ウェブサイトの利用条件',
  'public_data_license_v1.0':'公共データ利用規約（第1.0版）',
  'KsjTmplt-N03-2025.html':'国土数値情報　行政区域データ',
  'agreement.html':'国土数値情報の利用条件',
  'kudekannrisurufunatukiba.html':'中央区「区で管理する船着場」',
  'mizube8_siryou5.pdf':'中央区の資料（mizube8_siryou5.pdf）',
  '2.pdf':'中央区の資料（2.pdf）',
  'road_trivia_20230925.html':'JAF Mate Online',
  'nishigashibasi.htm':'西河岸橋（mport.info）',
  '4.0':'CC BY 4.0',
  fleet24:'Valdrada · fleet24',
  peds24:'Valdrada · peds24'
}

const byName = new Intl.Collator('en',{sensitivity:'base',numeric:true}).compare

// Each package travels with its entire notice. Leave the source text files untouched.
function orderSoftware(blocks) {
  const start = blocks.findIndex(s=>s.startsWith('Jiyūgaoka WebGPU study · '))
  if (start < 0) return
  const end = blocks.findIndex((s,i)=>i>start && s.startsWith('# '))
  const software = blocks.splice(start,(end<0 ? blocks.length : end)-start)
  const [name,...byline] = software.shift().split(' · ')
  const packages = [{name,body:[byline.join(' · ')]}]
  for (const block of software) {
    if (/^(three|ktx-parse|gputex|three-mesh-bvh|zstddec)$/.test(block)) {
      packages.push({name:block,body:[]})
    } else if (block==='BSD License') {
      packages.push({name:'Zstandard',body:[block]})
    } else if (block!=='***') packages.at(-1).body.push(block)
  }
  blocks.push('# Software')
  for (const entry of packages.sort((a,b)=>byName(a.name,b.name))) {
    blocks.push('## '+entry.name,...entry.body)
  }
}

// Keep the WebGPU study and its subsequent development notes in sequence.
// They refer to the preceding sections by position.
function orderAssetHeadings(blocks) {
  const output = [], entries = []
  function flush() {
    for (const entry of entries.sort((a,b)=>byName(a[0],b[0]))) output.push(...entry)
    entries.length = 0
  }
  for (const block of blocks) {
    if (block.startsWith('# ') || block.startsWith('Web edition —')) flush()
    if (/^## (Skies and surfaces|Poster photos and sound|WebGPU study|The Garden After Us|NISSAN CROSSING display car)$/.test(block)) {
      entries.push([block])
    } else (entries.at(-1) || output).push(block)
  }
  flush()
  return output
}

// A list item can credit multiple assets to the same author. Keep it intact.
function assetName(item) {
  return item.match(/^- (?:Previous study only — )?\[([^\]]+)\]/)?.[1]
    || item.match(/^- (?:\*\*)?(CARLA Simulator|Microsoft Rocketbox Avatar Library)/)?.[1]
}
function orderAssets(blocks) {
  return orderAssetHeadings(blocks).map(block=>{
    if (block.startsWith('表面素材\nPoly Haven')) {
      const [title,provider,...items] = block.split('\n')
      const note = items.pop()
      return [title,provider,...items.sort(byName),note].join('\n')
    }
    if (!block.startsWith('- ') || block.startsWith('- [Three.js]')) return block
    const items = block.split(/\n(?=- )/)
    const assets = items.filter(assetName)
    if (assets.length<2) return block
    const notes = items.filter(item=>!assetName(item))
    assets.sort((a,b)=>byName(assetName(a),assetName(b)))
    return [...assets,...notes].join('\n')
  })
}

// The Nihonbashi source combines several independent credits in one paragraph.
// Split only at known attribution boundaries, never inside the terms or source links.
function orderProduction(blocks) {
  const start = blocks.findIndex(s=>s.startsWith('The Garden After Us 共通の表示'))
  if (start<0) return
  const end = blocks.findIndex((s,i)=>i>start && s.startsWith('環境音と効果音'))
  const text = blocks.splice(start,(end<0 ? blocks.length : end)-start).join('\n')
  const [intro,...items] = text.replace('. Basis Universal,','.\nBasis Universal,')
    .split(/\n(?=WebGPU study based on |Three\.js and add-ons,|KTX, |Basis Universal,|Meshoptimizer by |Poly Haven,|Signal housing |CARLA Simulator |Microsoft Rocketbox |100STYLE by )/)
  blocks.splice(start,0,intro,...items.sort(byName))
}

// Unwrap hard-wrapped prose, keeping references and list entries on their own lines.
function paragraph(key,block) {
  if (/^[-*] /.test(block)) {
    const items = block.split(/\n(?=[*-] )/).map(s=>'<li>'+inline(key,s.slice(2))+'</li>')
    return '<ul'+lang(block)+'>'+items.join('\n')+'</ul>'
  }
  const parts = []
  let previous = ''
  // Where a citation already names the dataset, make that citation the link.
  const lines = block.replace(/^(.+(?:都市モデル|千代田区).+」)\n(https:\/\/www\.geospatial\.jp\/\S+)$/gm,'$1　$2')
  for (const line of lines.split('\n')) {
    const ref = line.match(/^(?:(.+)　)?(https?:\/\/\S+)$/)
    if (ref) {
      const [,label,href] = ref
      const name = new URL(href).pathname.split('/').filter(Boolean).at(-1)
      parts.push(link(key,href,label || references[name] || href,true))
      previous = ''
      continue
    }
    if (previous) {
      if (line.includes('　') || /https?:\/\//.test(line+previous)) parts.push('<br>')
      else if (/[。！」]$/.test(previous)) parts.push('<br class="sentence">')
      else if (!previous.endsWith('、')) parts.push(' ')
    }
    parts.push(inline(key,line))
    previous = line
  }
  return '<p'+lang(block)+'>'+parts.join('')+'</p>'
}

function sections(key,blocks) {
  const groups = []
  let group
  function start(label) {
    group = {label,items:[]}
    groups.push(group)
  }
  start(licenses[key]?'License':'Credits')
  for (const block of blocks) {
    const [first,...rest] = block.split('\n')
    let body = rest.join('\n')
    if (/^# /.test(first)) start(first.slice(2))
    else if (first.startsWith('出典　')) {
      start('出典')
      body = block.slice('出典　'.length)
    }
    else if (['地理データ','表面素材','形状と配置の参考','環境音と効果音'].includes(first)) start(first)
    else if (/^(## |PREAMBLE$|DEFINITIONS$|PERMISSION & CONDITIONS$|TERMINATION$|DISCLAIMER$)/.test(first)) {
      group.items.push('<h3 lang="en">'+escape(first.replace(/^## /,''))+'</h3>')
    } else if (block==='***') continue
    else if (/^-{5,}$/.test(first)) {
      group.items.push('<h3 lang="en">'+escape(rest[0])+'</h3>')
      continue
    } else {
      if (first.startsWith('The Garden After Us 共通の表示')) start('制作・技術')
      if (first.startsWith('Three.js　MIT')) start('ライセンス')
      body = block
    }
    if (body) group.items.push(paragraph(key,body))
  }
  // Retain the full notices in the text versions. Three.js also has its own page.
  const textOnly = {nihonbashi:'環境音と効果音',roppongi:'ライセンス'}
  const visible = groups.filter(g=>g.label!==textOnly[key])
  return visible.map(({label,items})=>
    '    <section>\n      <h2'+lang(label)+'>'+escape(label)+'</h2>\n      <div class="copy">\n        '+
    items.join('\n        ')+'\n      </div>\n    </section>'
  ).join('\n')
}

export function creditPage(dir,key) {
  const source = notices[key]
  const blocks = creditHeading(read(join(dir,source))).replaceAll('\r','').trim().split(/\n\s*\n/)
  const prefix = 'The Garden After Us — '
  const title = licenses[key] ? prefix+licenses[key] : blocks.shift()
  assert(title.startsWith(prefix) && !title.includes('\n'),'Check the heading of '+source)
  // Use the work description as the intro.
  if (key==='nihonbashi' && blocks[0]==='2027年1月上旬') blocks.shift()
  if (key==='roppongi' && blocks[0].startsWith('地理データ\n')) {
    const last = blocks.pop().split('\n')
    const intro = last.pop()
    assert(intro.startsWith('本作は'),'Review the Roppongi introduction')
    blocks.unshift(intro)
    if (last.length) blocks.push(last.join('\n'))
  }
  if (introEdits[key]) blocks[0] = blocks[0].replace(...introEdits[key])
  if (key==='nihonbashi') orderProduction(blocks)
  // Keep the introductory PLATEAU citation if the detailed credit ever loses its link.
  if (key==='jiyugaoka' || key==='ginza') {
    const citation = blocks[0].match(/\n出典　国土交通省 Project PLATEAU「.+」\n(https:\/\/www\.geospatial\.jp\/ckan\/dataset\/plateau-[\w-]+)$/)
    if (citation && blocks.slice(1).some(block=>block.match(/https?:\/\/[^\s)]+/g)?.includes(citation[1]))) {
      blocks[0] = blocks[0].slice(0,citation.index)
    }
    orderSoftware(blocks)
  }
  const name = title.slice(prefix.length)
  const css = file => version(join(dir,file))
  return [
    '<!doctype html>',
    '<html lang="ja">',
    '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '  <title>'+escape(title)+'</title>',
    '  <meta name="theme-color" content="#f3f2ec">',
    '  <link rel="icon" type="image/svg+xml" href="../media/sprig.svg?v=branch">',
    '  <link rel="stylesheet" href="../garden.css?v='+css('garden.css')+'">',
    '  <link rel="stylesheet" href="./credits.css?v='+css('credits/credits.css')+'">',
    '</head>',
    '<body class="credits">',
    '  <header>',
    '    <nav aria-label="サイト内の移動">',
    '      <a class="choose" href="../index.html"><svg viewBox="0 0 16 24" aria-hidden="true"><path d="M8 0v22m-7-7 7 7 7-7"/></svg><span class="hover-line">トップに戻る</span></a>',
    '      <img class="sprig" src="../media/branch.svg" width="120" height="56" alt="">',
    '    </nav>',
    '    <h1><i lang="en">The Garden After Us</i> <span'+lang(name)+'>— '+escape(name)+'</span></h1>',
    '  </header>',
    '  <main>',
    sections(key,licenses[key] ? blocks : orderAssets(blocks)),
    '  </main>',
    '</body>',
    '</html>',
    ''
  ].join('\n')
}

export function writeCredits(dir) {
  for (const key of Object.keys(notices)) {
    writeFileSync(join(dir,'credits',key+'.html'),creditPage(dir,key))
  }
}
if (import.meta.main) writeCredits(site)
