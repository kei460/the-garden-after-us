import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { root } from './lib.mjs'
import { checkFront, scan } from './validate.mjs'
import { creditHeading, creditPage, notices } from './credits.mjs'

test('The gallery and the filmed homepage each require their own complete manifest', () => {
  const gallery = ['index.html','garden.js','garden.css','media/share.jpg','media/branch.svg','media/sprig.svg',
    'media/jiyugaoka-2026.webp','media/jiyugaoka-2126.webp','media/ginza-2026.webp','media/ginza-2126.webp']
  const filmed = [...gallery,'media/garden-loop.mp4','media/garden-loop-portrait.mp4',
    'media/garden-poster.webp','media/garden-poster-portrait.webp',
    'media/cormorant-normal.woff2','media/cormorant-italic.woff2','media/cormorant-license.txt']
  const movie = '<header><video muted playsinline loop></video></header>'
  checkFront('<header></header>',gallery)
  checkFront(movie,filmed)
  const three=movie+'<a href="./nihonbashi/"></a><a href="./nihonbashi/CREDITS.txt"></a>'
  const expanded=[...filmed,'media/nihonbashi-2027.webp','media/nihonbashi-2127.webp']
  checkFront(three,expanded)
  const tower='<a href="./roppongi/"></a><a href="./roppongi/CREDITS.txt"></a><a href="./roppongi/THREE-LICENSE.txt"></a>'
  const four=[...expanded,'media/roppongi-2027.webp','media/roppongi-2127.webp']
  checkFront(three+tower,four)
  for (const path of four) assert.throws(()=>checkFront(three+tower,four.filter(f=>f!==path)))
  assert.throws(()=>checkFront(three,four))
  assert.throws(()=>checkFront(three+tower.replace('THREE-LICENSE.txt','missing'),four))
  assert.throws(()=>checkFront(movie+tower,four.filter(f=>!f.includes('nihonbashi'))))
  assert.throws(()=>checkFront(three,filmed))
  assert.throws(()=>checkFront(movie,expanded))
  assert.throws(()=>checkFront(three,expanded.slice(0,-1)))
  assert.throws(() => checkFront('<header></header>',filmed))
  for (const path of filmed) assert.throws(() => checkFront(movie,filmed.filter(name => name !== path)))
  for (const file of ['media/take.mp4','media/frame.png','media/source.mov','other.js']) {
    assert.throws(() => checkFront(movie,[...filmed,file]))
  }
})

test('The four-work homepage keeps all credit links available without scripts', t => {
  const html = readFileSync(join(root,'site','index.html'),'utf8')
  if (!html.includes('href="./roppongi/"')) return t.skip('Earlier gallery')
  const links = body => Array.from(body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),m=>m[1]).sort()
  const dialog = html.match(/<dialog id="credits"[^>]*>([\s\S]*?)<\/dialog>/)[1]
  const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]
  assert.deepEqual(links(fallback),links(dialog))
  const paths = Object.keys(notices).map(name=>'./credits/'+name+'.html')
  if (links(dialog).some(path=>path.startsWith('./credits/'))) assert.deepEqual(links(dialog),paths.sort())
  else assert.deepEqual(links(dialog),Object.values(notices).map(path=>'./'+path).sort())
})

test('Credit pages use the full notices, preserve destinations and link back without scripts', t=>{
  const site = join(root,'site')
  const text = path=>readFileSync(join(site,path),'utf8')
  if (!text('index.html').includes('href="./credits/')) return t.skip('Earlier gallery')
  const places = {jiyugaoka:'自由が丘駅',ginza:'銀座四丁目交差点',nihonbashi:'日本橋・滝の広場',roppongi:'六本木ヒルズ展望台'}
  const intros = {
    jiyugaoka:'本作は、目黒区の3D都市モデルをもとに構成したフィクションです。実際の交通規制などを示すものではありません。',
    ginza:'本作は、中央区の3D都市モデルをもとに構成したフィクションです。実際の交通規制などを示すものではありません。',
    nihonbashi:'本作は、公表資料や写真を元に構成したフィクションです。実際の交通規制などを示すものではありません。',
    roppongi:'本作は、フィクションです。施設の公式案内ではありません。'
  }
  const names = {...places,three:'Three.js',cormorant:'Cormorant Garamond'}
  for (const [key,path] of Object.entries(notices)) {
    const page = text('credits/'+key+'.html')
    const source = text(path)
    const title = 'The Garden After Us — '+names[key]
    assert.equal(page,creditPage(site,key))
    assert(page.includes('<title>'+title+'</title>'))
    assert.equal(page.match(/<h1>(.*)<\/h1>/)[1].replace(/<[^>]*>/g,''),title)
    assert.match(page,/<nav [^>]*>\s*<a [^>]*href="\.\.\/index.html">.*<span class="hover-line">トップに戻る<\/span>/)
    assert.doesNotMatch(page,/テキスト版を開く|class="original"/)
    if (key==='jiyugaoka') assert(page.includes('href="../'+path+'">dependency notices</a>'))
    assert.doesNotMatch(page,/<script\b|<pre\b/)
    if (key in places) {
      const styled = text(key+'/index.html').includes('href="../credits/'+key+'.html"')
      assert((styled ? source : creditHeading(source)).startsWith(title+'\n'))
      const intro = page.match(/<main>\s*<section>\s*<h2 lang="en">Credits<\/h2>\s*<div class="copy">\s*<p>([^<]+)<\/p>/)
      assert.equal(intro?.[1],intros[key],key)
    }
    if (key==='nihonbashi') {
      assert.doesNotMatch(page,/2027年1月上旬|環境音と効果音|日本橋の交通音/)
      assert(page.includes('<p>'+intros[key]+'</p>'))
    }
    if (key==='roppongi') {
      assert.match(page,/<h2 lang="en">Credits<\/h2>[^]*?<p>本作は[^]*?<h2>地理データ<\/h2>/)
      assert.equal(page.match(/施設の公式案内ではありません。/g)?.length,1)
      assert.doesNotMatch(page,/<h2>ライセンス<\/h2>|THREE-LICENSE\.txt/)
      assert(source.includes('THREE-LICENSE.txt'))
      assert(text('index.html').includes('href="./credits/three.html"'))
    }
    const urls = source.match(/https?:\/\/[^\s)]+/g) || []
    if (key==='jiyugaoka' || key==='ginza') {
      const dataset = urls.shift()
      assert.match(dataset,/^https:\/\/www\.geospatial\.jp\/ckan\/dataset\/plateau-/)
      assert.equal(urls.filter(url=>url===dataset).length,1)
      const details = page.slice(page.indexOf('</section>'))
      assert(details.includes('href="'+dataset+'"'))
      assert(details.includes('国土交通省 Project PLATEAU'))
    }
    // Display order can change, but every destination and its multiplicity must survive.
    const links = [...page.matchAll(/href="(https?:[^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'))
    assert.deepEqual(links.sort(),urls.sort())
  }
})

test('Area credits keep the introduction first and sort intact attributions by name', t=>{
  const site = join(root,'site')
  if (!readFileSync(join(site,'index.html'),'utf8').includes('href="./credits/')) return t.skip('Earlier gallery')
  const page = key=>creditPage(site,key)
  const inOrder = (text,names)=>{
    const positions = names.map(name=>text.indexOf(name))
    for (const [i,pos] of positions.entries()) assert(pos>=0 && (!i || pos>positions[i-1]),names[i])
  }
  for (const key of ['jiyugaoka','ginza']) {
    const html = page(key)
    inOrder(html,['>Credits</h2>','>Asset credits</h2>','>Software</h2>'])
    const software = html.split('>Software</h2>')[1].split('</section>')[0]
    const names = [...software.matchAll(/<h3 lang="en">([^<]+)<\/h3>/g)].map(m=>m[1])
    assert.deepEqual(names,['gputex','Jiyūgaoka WebGPU study','ktx-parse','three','three-mesh-bvh','Zstandard','zstddec'])
    const notices = software.split(/<h3 lang="en">[^<]+<\/h3>/).slice(1)
    const owners = ['GPUtex contributors','norio','Don McCurdy','three.js authors','Garrett Johnson','Yann Collet','Don McCurdy']
    notices.forEach((entry,i)=>{
      assert(entry.includes(owners[i]),names[i])
      assert(entry.includes(names[i]==='Zstandard' ? 'Redistribution and use' : 'Permission is hereby granted'),names[i])
      assert(entry.includes('AS IS'),names[i])
    })
    for (const group of html.split('>Skies and surfaces</h3>').slice(1)) {
      inOrder(group.split('</ul>')[0],['>Asphalt 02<','>Concrete Floor<','>Corrugated Iron<','>Qwantani Sunrise<','>Rusty Metal 04<'])
    }
  }
  inOrder(page('nihonbashi'),['>Credits</h2>','>制作・技術</h2>','100STYLE by','Basis Universal,','CARLA Simulator','KTX, Zstandard','Meshoptimizer by','Microsoft Rocketbox','Poly Haven,','Signal housing','Three.js and add-ons','WebGPU study based on'])
  inOrder(page('roppongi'),['>Credits</h2>','>表面素材</h2>','Concrete Floor Worn 001','Concrete Moss','Fine Grained Wood','Forest Floor','Rusty Metal 04'])
})

test('Numbered notices retain the place, date and body when formatted', ()=>{
  const bridge = 'The Garden After Us 03\n日本橋・滝の広場　2027年1月上旬\n\n出典'
  const tower = 'The Garden After Us 04　六本木ヒルズ展望台\n\n地理データ'
  assert.equal(creditHeading(bridge),'The Garden After Us — 日本橋・滝の広場\n\n2027年1月上旬\n\n出典')
  assert.equal(creditHeading(tower),'The Garden After Us — 六本木ヒルズ展望台\n\n地理データ')
  for (const source of [bridge,tower]) assert.equal(creditHeading(creditHeading(source)),creditHeading(source))
})

test('Hidden files are still rejected in staged site directories', t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-files-'))
  t.after(() => rmSync(dir,{recursive:true,force:true}))
  writeFileSync(join(dir,'.DS_Store'),'excluded')
  assert.throws(() => scan(dir),/Hidden file/)
})

test('A versioned favicon still requires the referenced SVG', t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-icon-'))
  t.after(() => rmSync(dir,{recursive:true,force:true}))
  writeFileSync(join(dir,'index.html'),'<link rel="icon" href="./sprig.svg?v=branch">')
  assert.throws(() => scan(dir),/Bad URL/)
  writeFileSync(join(dir,'sprig.svg'),'<svg xmlns="http://www.w3.org/2000/svg"/>')
  assert.equal(scan(dir).length,2)
})

test('Local preview serves MP4 content, metadata, byte ranges and unsatisfiable requests', {timeout:15000}, async t => {
  const dir = mkdtempSync(join(tmpdir(),'garden-media-'))
  const data = Buffer.from('0123456789')
  writeFileSync(join(dir,'sample.mp4'),data)
  const server = spawn(process.execPath,[join(root,'tools/preview.mjs')],{
    env:{...process.env,PORT:'0',GARDEN_PREVIEW:dir},stdio:['ignore','pipe','inherit']
  })
  t.after(() => {
    server.kill()
    rmSync(dir,{recursive:true,force:true})
  })
  const [line] = await Promise.race([
    once(server.stdout,'data'),
    once(server,'exit').then(() => { throw Error('Preview server exited') })
  ])
  const url = line.toString().trim() + 'sample.mp4'
  for (const [method,range,status,contentRange,body] of [
    ['GET',null,200,null,'0123456789'],
    ['HEAD',null,200,null,''],
    ['GET','bytes=0-1',206,'bytes 0-1/10','01'],
    ['GET','bytes=3-',206,'bytes 3-9/10','3456789'],
    ['GET','bytes=8-100',206,'bytes 8-9/10','89'],
    ['GET','bytes=-3',206,'bytes 7-9/10','789'],
    ['GET','bytes=10-',416,'bytes */10',''],
    ['GET','bytes=6-2',416,'bytes */10',''],
    ['GET','bytes=-0',416,'bytes */10','']
  ]) {
    const response = await fetch(url,{method,headers:range ? {Range:range} : {}})
    assert.equal(response.status,status,method + ' ' + range)
    assert.equal(response.headers.get('accept-ranges'),'bytes')
    assert.equal(response.headers.get('content-type'),'video/mp4')
    assert.equal(response.headers.get('content-range'),contentRange)
    assert.equal(response.headers.get('content-length'),String(method === 'HEAD' ? data.length : body.length))
    assert.equal(await response.text(),body)
  }
})
