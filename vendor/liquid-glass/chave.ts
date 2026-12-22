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

// o estado vem do próprio interruptor ou do botão em volta (a chave do Modo escuro desenha num <span> dentro do botão)
const dono = (el: HTMLElement) => el.closest<HTMLElement>('[aria-checked]') || el
const chave = (el: HTMLElement) => `${dono(el).dataset.act || ''}|${dono(el).getAttribute('aria-label') || ''}|${el.querySelector('input')?.getAttribute('name') || ''}`
const ligado = (el: HTMLElement) => (dono(el).getAttribute('aria-checked') ?? String(!!el.querySelector<HTMLInputElement>('input')?.checked)) === 'true'
const mistura = (a: string, b: string, t: number) => '#' + [0, 2, 4].map((i) => Math.round(parseInt(a.slice(1 + i, 3 + i), 16) * (1 - t) + parseInt(b.slice(1 + i, 3 + i), 16) * t).toString(16).padStart(2, '0')).join('')
// Modo escuro: bolinha de vidro amarela com o sol (dia) que vira azul com a lua e a estrela (noite), mudando junto com o caminho
const DIA = { c: '#ffe81a', e: '#d9a800' }, NOITE = { c: '#2f7bff', e: '#0430c8' }
// a luz da bolinha se espalha pelo trilho (como na referência): um brilho da cor dela que vai sumindo para o outro lado
function brilho(ctx: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number, cx: number, cor: string) {
  ctx.save()
  ctx.beginPath(); ctx.roundRect(x0, y0 - h / 2, w, h, h / 2); ctx.clip()
  // luz contida perto da bolinha: espalhada, ela tingia o trilho inteiro de amarelo ou azul
  const g = ctx.createRadialGradient(cx, y0, h * 0.35, cx, y0, w * 0.5)
  g.addColorStop(0, cor + '66'); g.addColorStop(0.5, cor + '22'); g.addColorStop(1, cor + '00')
  ctx.fillStyle = g; ctx.fillRect(x0, y0 - h / 2, w, h)
  ctx.restore()
}
function sol(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) {
  if (a <= 0) return
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = ctx.fillStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.22
  ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, Math.PI * 2); ctx.fill()
  for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(t) * r * 0.68, y + Math.sin(t) * r * 0.68); ctx.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); ctx.stroke() }
  ctx.restore()
}
function lua(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) {
  if (a <= 0) return
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'
  // a lua: um disco menos outro (o recorte só apaga dentro dela, o resto do fg está vazio ali)
  ctx.beginPath(); ctx.arc(x - r * 0.12, y + r * 0.06, r * 0.74, 0, Math.PI * 2); ctx.fill()
  ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x + r * 0.26, y - r * 0.24, r * 0.6, 0, Math.PI * 2); ctx.fill()
  ctx.globalCompositeOperation = 'source-over'
  const sx = x + r * 0.62, sy = y - r * 0.55, q = r * 0.26 // a estrela de quatro pontas
  ctx.beginPath(); ctx.moveTo(sx, sy - q); ctx.quadraticCurveTo(sx, sy, sx + q, sy); ctx.quadraticCurveTo(sx, sy, sx, sy + q); ctx.quadraticCurveTo(sx, sy, sx - q, sy); ctx.quadraticCurveTo(sx, sy, sx, sy - q); ctx.fill()
  ctx.restore()
}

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
  const modo = host.matches('.bas-cf-ceu')
  const KW = Math.min(TW * (modo ? 0.62 : 0.59), TW - PAD * 2 - 8)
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
      draw(ctx, fg, tokens, tema) {
        const escuro = tema === 'dark'
        drawTrack(ctx, { x: MARGIN.x * unit, y: (MARGIN.top + H / 2) * unit, length: w, height: h, fillEnd: MARGIN.x * unit + w, track: modo ? (escuro ? '#2b2c33' : '#d9dade') : tokens.track, accent: cor, fillOpacity: modo ? 0 : saturate(pos.x) })
        if (modo) {
          const t = saturate(pos.x), cx = (MARGIN.x + PAD + KW / 2 + pos.x * travel) * unit, cy = (MARGIN.top + H / 2) * unit, r = KNOB_H * unit * 0.34
          brilho(ctx, MARGIN.x * unit, cy, w, h, cx, mistura(DIA.c, NOITE.c, t))
          sol(fg, cx, cy, r, 1 - t * 2)
          lua(fg, cx, cy, r, t * 2 - 1)
        }
        const o = { ...scaleOptics(sliderOptics, (KNOB_H * 1.55) / 120), refraction: 26, cornerRadius: 999 }
        const lens = pressedLens(press.x, { w: KW, h: KNOB_H }, { w: KW * 1.55, h: KNOB_H * 1.55 }, 1, o)
        const t = saturate(pos.x)
        return { ...lens, x: MARGIN.x + PAD + KW / 2 + pos.x * travel, y: MARGIN.top + H / 2, stretchX: 1, stretchY: 1, shiftX: 0,
          frostCenter: modo ? mistura(DIA.c, NOITE.c, t) : '#ffffff', frostEdge: modo ? mistura(DIA.e, NOITE.e, t) : escuro ? '#d4d7de' : '#e9ebef' } // bolinha branca nos dois temas, como no iPhone (pedido do Nathan); no escuro o trilho é que escurece. Era grafite: parecia cinzaa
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
        ;(host.querySelector<HTMLInputElement>('input') || dono(host)).click()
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
  olho.observe(dono(host), { attributes: true, attributeFilter: ['aria-checked'] })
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
    const trilho = host.matches('button, .bas-cf-ceu') ? host : host.querySelector<HTMLElement>('span')
    if (!trilho) continue
    let cor = getComputedStyle(trilho).getPropertyValue('--glass-sw-on').trim()
    if (!cor) {
      const st = getComputedStyle(trilho)
      cor = ligado(host) ? (st.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g) || []).pop() || st.backgroundColor : getComputedStyle(document.documentElement).getPropertyValue('--bas-tom-1').trim() || '#1F45FF'
    }
    montar(host, cor)
  }
}
