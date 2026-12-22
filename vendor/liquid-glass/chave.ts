// Interruptor em Liquid Glass (Switch de liquidglass.onemorethink.dev, sem React): o botão do app continua
// sendo quem liga e desliga (clique, teclado, data-act); aqui só o desenho vira o trilho e o botão de vidro.
import { drawTrack, scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { getGlassRuntime } from './controls/glass/runtime'

const H = 60
const KNOB_H = 51
const PAD = (H - KNOB_H) / 2
const MARGIN = { x: 60, top: 50, bottom: 130 }
// a tela é refeita a cada toque (data-act): o interruptor novo começa de onde o antigo estava e viaja até o lado novo
const ultimo = new Map<string, number>()
const vivos = new Map<HTMLElement, () => void>()

const chave = (el: HTMLElement) => `${el.dataset.act || ''}|${el.getAttribute('aria-label') || ''}|${el.querySelector('input')?.getAttribute('name') || ''}`
const ligado = (el: HTMLElement) => (el.getAttribute('aria-checked') ?? String(!!el.querySelector<HTMLInputElement>('input')?.checked)) === 'true'

function hex(c: string) {
  const n = (c.match(/[\d.]+/g) || []).map(Number)
  return '#' + n.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}
// o fundo de verdade atrás do interruptor (o vidro refrata essa cor onde não há trilho)
function fundo(el: HTMLElement) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const c = getComputedStyle(p).backgroundColor
    const a = c.match(/[\d.]+/g)
    if (a && (a.length < 4 || +a[3] > 0.6)) return c
  }
  return getComputedStyle(document.body).backgroundColor
}
const claro = (c: string) => {
  const [r, g, b] = (c.match(/[\d.]+/g) || []).map(Number)
  return 0.299 * r + 0.587 * g + 0.114 * b > 140
}

function montar(host: HTMLElement, cor: string) {
  const w = host.offsetWidth, h = host.offsetHeight
  const unit = h / H
  const TW = w / unit
  const KW = Math.min(TW * 0.59, TW - PAD * 2 - 8)
  const travel = TW - KW - PAD * 2
  const k = chave(host)
  const on = () => ligado(host)
  const pos: Spring = { x: ultimo.has(k) ? ultimo.get(k)! : on() ? 1 : 0, v: 0 }
  const press: Spring = { x: 0, v: 0 }
  let pressed = false
  // arrastar a bolinha com o dedo: ela segue o dedo e, ao soltar, fica do lado mais perto (ou do lado do puxão rápido)
  let arrasto: { id: number; x0: number; p0: number; mexeu: boolean; rastro: { x: number; t: number }[] } | null = null
  let dedo: number | null = null
  let engolir = 0
  let pular = false
  const bg = fundo(host)
  host.setAttribute('data-glass-tema', claro(bg) ? 'light' : 'dark')
  host.style.setProperty('--glass-surface', hex(bg))
  const canvas = document.createElement('canvas')
  canvas.setAttribute('data-glass-sw', '')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = `position:absolute;pointer-events:none;z-index:2;left:${-MARGIN.x * unit}px;top:${-MARGIN.top * unit}px;width:${(TW + MARGIN.x * 2) * unit}px;height:${(H + MARGIN.top + MARGIN.bottom) * unit}px`
  host.append(canvas)
  let handle: { invalidate: () => void; dispose: () => void } | null = null
  let fim = false
  Promise.resolve(getGlassRuntime())
    .then((rt) => rt.createView(canvas, () => ({
      width: (TW + MARGIN.x * 2) * unit,
      height: (H + MARGIN.top + MARGIN.bottom) * unit,
      unit,
      cursorLight: true,
      step(dt, reduced) {
        const alvo = dedo ?? (on() ? 1 : 0)
        if (reduced) {
          pos.x = alvo
          pos.v = 0
          press.x = pressed ? 1 : 0
          return false
        }
        const indo = dedo === null && Math.abs(pos.x - alvo) > 0.08
        const a = dedo !== null ? stepSpring(pos, alvo, 40, 1, dt) : stepSpring(pos, alvo, 15, 0.7, dt)
        ultimo.set(k, pos.x)
        const b = stepSpring(press, pressed || indo ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
        return a || b
      },
      draw(ctx, _fg, tokens) {
        drawTrack(ctx, { x: MARGIN.x * unit, y: (MARGIN.top + H / 2) * unit, length: w, height: h, fillEnd: MARGIN.x * unit + w, track: tokens.track, accent: cor, fillOpacity: saturate(pos.x) })
        const o = { ...scaleOptics(sliderOptics, (KNOB_H * 1.55) / 120), refraction: 26, cornerRadius: 999 }
        const lens = pressedLens(press.x, { w: KW, h: KNOB_H }, { w: KW * 1.55, h: KNOB_H * 1.55 }, 1, o)
        return { ...lens, x: MARGIN.x + PAD + KW / 2 + pos.x * travel, y: MARGIN.top + H / 2, stretchX: 1, stretchY: 1, shiftX: 0, frostCenter: '#ffffff', frostEdge: '#e9ebef' }
      },
    })))
    .then((v) => {
      if (fim) return v.dispose()
      handle = v
      requestAnimationFrame(() => host.setAttribute('data-glass-sw-pronto', ''))
    })
    .catch(() => canvas.remove())
  const solta = () => {
    pressed = false
    handle?.invalidate()
  }
  const px = (e: PointerEvent) => e.clientX - host.getBoundingClientRect().left
  const aperta = (e: PointerEvent) => {
    pressed = true
    if (!arrasto && e.button === 0) {
      arrasto = { id: e.pointerId, x0: px(e), p0: on() ? 1 : 0, mexeu: false, rastro: [{ x: px(e), t: e.timeStamp }] }
      try { host.setPointerCapture(e.pointerId) } catch { /* sem captura, segue pelo window */ }
    }
    handle?.invalidate()
  }
  const move = (e: PointerEvent) => {
    const d = arrasto
    if (!d || e.pointerId !== d.id) return
    d.rastro.push({ x: px(e), t: e.timeStamp })
    while (d.rastro.length > 2 && e.timeStamp - d.rastro[0].t > 80) d.rastro.shift()
    const dx = px(e) - d.x0
    if (!d.mexeu && Math.abs(dx) < 4) return
    d.mexeu = true
    dedo = saturate(d.p0 + dx / (travel * unit))
    handle?.invalidate()
  }
  const larga = (e: PointerEvent) => {
    const d = arrasto
    if (!d || e.pointerId !== d.id) return
    arrasto = null
    pressed = false
    if (!d.mexeu) return handle?.invalidate()
    const p = dedo ?? d.p0
    dedo = null
    // o clique que o navegador manda depois de arrastar não pode inverter de novo
    engolir = performance.now() + 450
    if (e.type === 'pointerup') {
      const f = d.rastro[0], dt = e.timeStamp - f.t
      const vel = dt > 0 && dt <= 160 ? (px(e) - f.x) / dt : 0
      const quer = Math.abs(vel) >= 0.11 ? vel > 0 : p > 0.5
      ultimo.set(k, p)
      if (quer !== on()) {
        pular = true
        ;(host.querySelector<HTMLInputElement>('input') || host).click()
      }
    }
    handle?.invalidate()
  }
  host.style.touchAction = 'pan-y'
  host.addEventListener('pointermove', move)
  host.addEventListener('pointerup', larga)
  host.addEventListener('pointercancel', larga)
  host.addEventListener('click', (e) => {
    if (pular) { pular = false; return }
    if (performance.now() < engolir) {
      e.preventDefault()
      e.stopImmediatePropagation()
    }
  }, true)
  const olho = new MutationObserver(() => handle?.invalidate())
  olho.observe(host, { attributes: true, attributeFilter: ['aria-checked'] })
  host.addEventListener('pointerdown', aperta)
  host.addEventListener('change', () => handle?.invalidate())
  addEventListener('pointerup', solta)
  addEventListener('pointercancel', solta)
  vivos.set(host, () => {
    fim = true
    handle?.dispose()
    olho.disconnect()
    removeEventListener('pointerup', solta)
    removeEventListener('pointercancel', solta)
    canvas.remove()
  })
}

export function chaves(sel: string) {
  for (const [host, tirar] of [...vivos]) if (!host.isConnected) { tirar(); vivos.delete(host) }
  if (typeof WebGL2RenderingContext === 'undefined') return
  for (const host of document.querySelectorAll<HTMLElement>(sel)) {
    if (vivos.has(host) || !host.offsetHeight || host.closest('[data-glass-skip]')) continue
    // a cor de ligado é a do próprio app (destaque ou verde), lida do CSS do interruptor ligado
    const trilho = host.matches('button') ? host : host.querySelector<HTMLElement>('span')
    if (!trilho) continue
    let cor = getComputedStyle(trilho).getPropertyValue('--glass-sw-on').trim()
    if (!cor) {
      const st = getComputedStyle(trilho)
      cor = ligado(host) ? (st.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g) || []).pop() || st.backgroundColor : getComputedStyle(document.documentElement).getPropertyValue('--bas-tom-1').trim() || '#1F45FF'
    }
    montar(host, cor)
  }
}
