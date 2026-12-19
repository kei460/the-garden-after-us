for (const card of document.querySelectorAll('article')) {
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
  if (preview.decode) preview.decode().then(ready, () => {
    if (preview.complete) ready()
    else preview.addEventListener('load', ready, {once:true})
  })
  else if (preview.complete) ready()
  else preview.addEventListener('load', ready, {once:true})
  link.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return
    hovering = true
    update()
  })
  link.addEventListener('pointerleave', () => { hovering = false; update() })
  link.addEventListener('focus', () => { focused = link.matches(':focus-visible'); update() })
  link.addEventListener('blur', () => { focused = false; update() })
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    pinned = index === 1
    update()
  }))
  window.addEventListener('pagehide', () => { hovering = focused = pinned = false; update() })
}

for (const button of document.querySelectorAll('footer button')) {
  const panel = document.getElementById(button.getAttribute('aria-controls'))
  button.addEventListener('click', () => {
    // Native dialogs restore the opener synchronously, including after Escape.
    button.focus({preventScroll:true})
    panel.showModal()
  })
  panel.addEventListener('click', event => {
    if (event.target !== panel) return
    const r = panel.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close()
  })
}
