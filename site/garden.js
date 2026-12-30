// The links and the <picture> work before the player has a source.
const hero = document.querySelector('.hero')
const video = hero.querySelector('video')
const play = hero.querySelector('.play')
const place = hero.querySelector('.place')
const year = hero.querySelector('.year')
const portrait = matchMedia(hero.querySelector('source').media)
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const connection = navigator.connection
const economical = () => reduce.matches || connection?.saveData
let wanted = !economical()
let onScreen = false
let away = false
let failed = false
let attempt = 0
let animation
let locationName
let lastOpacity

function caption(time) {
  const ginza = time >= 10 && time < 23
  if (ginza !== locationName) {
    locationName = ginza
    place.textContent = ginza ? '銀座四丁目' : '自由が丘駅'
    if (ginza) {
      const suffix = document.createElement('span')
      suffix.className = 'suffix'
      suffix.textContent = '交差点'
      place.append(suffix)
    }
  }
  const date = time >= 9.4 && time < 20.6 ? '2127' : '2027'
  if (year.textContent !== date) year.textContent = date
  const fade = (start, end) => Math.min(1, Math.max(0, 1 - (time - start) / .24, (time - end) / .24))
  const opacity = Math.min(fade(6, 9.4), fade(19, 20.6))
  if (opacity !== lastOpacity) {
    year.style.opacity = opacity
    year.setAttribute('aria-hidden', String(opacity === 0))
    lastOpacity = opacity
  }
}

function sync() {
  caption(video.classList.contains('ready') ? video.currentTime : 0)
}

function track(_, frame) {
  // At a cut the playback clock can lead the frame on screen.
  if (frame && video.classList.contains('ready')) caption(frame.mediaTime)
  else sync()
  if (video.paused) return
  animation = video.requestVideoFrameCallback
    ? video.requestVideoFrameCallback(track)
    : requestAnimationFrame(track)
}

function state() {
  const running = !video.paused && !failed
  play.classList.toggle('playing', running)
  play.setAttribute('aria-label', running ? '背景動画を一時停止' : '背景動画を再生')
  if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(animation)
  else cancelAnimationFrame(animation)
  track()
}

function available() {
  return onScreen && !away && !document.hidden && !document.querySelector('dialog[open]')
}

function stop() {
  attempt++
  video.pause()
  state()
}

function fallback() {
  failed = true
  wanted = false
  video.classList.remove('ready')
  play.hidden = true
  stop()
}

function loadSource() {
  const src = portrait.matches
    ? './media/garden-loop-portrait.mp4?v=5de330f406cf'
    : './media/garden-loop.mp4?v=ee790f60bdba'
  if (video.getAttribute('src') === src) return
  // Keep the same point in the film across device rotation, including while paused.
  const position = video.currentTime
  attempt++
  video.classList.remove('ready')
  // A paused video with preload="none" cannot seek into a newly selected source in Chrome.
  if (position > 0) video.preload = 'auto'
  video.src = src
  if (position > 0) video.currentTime = position
  sync()
}

function reconcile() {
  if (failed) return
  if (!available() || !wanted) {
    if (!video.paused) stop()
    return
  }
  loadSource()
  if (!video.paused) return
  const id = ++attempt
  video.play().catch(() => {
    if (id !== attempt) return
    if (video.error) return fallback()
    wanted = false
    stop()
  })
}

function initFilm() {
  if (!video.canPlayType('video/mp4')) return
  video.muted = true
  play.hidden = false
  play.addEventListener('click', () => {
    wanted = video.paused
    onScreen = true
    reconcile()
  })
  video.addEventListener('error', fallback)
  for (const event of ['play', 'pause', 'playing']) video.addEventListener(event, state)
  if (!video.requestVideoFrameCallback) video.addEventListener('timeupdate', sync)
  // An autoplay refusal may still load data. Do not uncover the player until a frame exists.
  function reveal() {
    if (!failed && video.readyState >= 2 && (wanted || video.currentTime > 0)) {
      video.classList.add('ready')
      sync()
    }
  }
  video.addEventListener('playing', () => {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal)
    else requestAnimationFrame(reveal)
  })
  video.addEventListener('seeked', reveal)
  portrait.addEventListener('change', () => {
    if (failed || !video.hasAttribute('src') || (!wanted && !video.currentTime)) return
    loadSource()
    reconcile()
  })
  function preference() {
    if (economical()) {
      wanted = false
      stop()
    }
  }
  reduce.addEventListener('change', preference)
  connection?.addEventListener?.('change', preference)
  document.addEventListener('visibilitychange', reconcile)
  window.addEventListener('pagehide', () => { away = true; reconcile() })
  window.addEventListener('pageshow', () => { away = false; reconcile() })
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting && entry.intersectionRect.height > 0
    reconcile()
  }, {threshold:[0, .001]})
  observer.observe(hero)
}

// Scrolling can fire pointerenter under a stationary mouse. Keyboard activation
// has no pointer coordinates, so wait for a move over a photo in either case.
const touchGallery = matchMedia('(hover: none), (pointer: coarse)')
let waitForMove = false
hero.querySelector('.choose').addEventListener('click', () => {
  waitForMove = true
})
for (const card of document.querySelectorAll('#locations article')) {
  const link = card.querySelector('.visit')
  const preview = card.querySelector('.later')
  const buttons = card.querySelectorAll('.switch button')
  let hovering = false, focused = false, pinned = false, decoded = false
  function update() {
    const future = decoded && (hovering || focused || pinned)
    card.classList.toggle('future', future)
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === Number(future))))
  }
  function ready() {
    decoded = preview.naturalWidth > 0
    card.classList.toggle('touch', decoded)
    update()
  }
  if (preview.complete) ready()
  else preview.addEventListener('load', ready, {once:true})
  function hover(e) {
    if (hovering || e.pointerType !== 'mouse' || touchGallery.matches) return
    if (waitForMove && e.type === 'pointerenter') return
    waitForMove = false
    hovering = true
    update()
  }
  link.addEventListener('pointerenter', hover)
  link.addEventListener('pointermove', hover)
  link.addEventListener('pointerleave', () => { hovering = false; update() })
  link.addEventListener('focus', () => { focused = link.matches(':focus-visible'); update() })
  link.addEventListener('blur', () => { focused = false; update() })
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    pinned = index === 1
    update()
  }))
  window.addEventListener('pagehide', () => { hovering = focused = pinned = false; update() })
}

// A click can inherit :focus-visible from a previously focused button or a
// native dialog. Keep focus intact and leave Escape in the opening mode.
document.addEventListener('pointerdown', () => {
  document.documentElement.setAttribute('data-pointer-focus', '')
})
document.addEventListener('keydown', event => {
  if (event.key === 'Tab' || event.key === 'Enter' || event.key === ' ') {
    document.documentElement.removeAttribute('data-pointer-focus')
  }
})

for (const button of document.querySelectorAll('button[aria-controls][aria-haspopup="dialog"]')) {
  const panel = document.getElementById(button.getAttribute('aria-controls'))
  button.addEventListener('click', () => {
    button.focus({preventScroll:true})
    panel.showModal()
    reconcile()
  })
}
for (const panel of document.querySelectorAll('dialog')) {
  panel.addEventListener('close', reconcile)
  panel.addEventListener('click', event => {
    if (event.target !== panel) return
    const r = panel.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close()
  })
}

initFilm()
