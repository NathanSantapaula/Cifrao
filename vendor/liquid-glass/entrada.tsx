// Ponte do Liquid Glass (github.com/bilalgursen/liquid-glass, MIT) para o site sem React:
// a camada original (glass-layer.tsx, copiada sem mudanças) é desenhada com Preact e o
// <canvas> dela vai para dentro do botão, como primeiro filho (é assim que ela acha o botão).
// Gerar de novo: npm run vidro
import { h, options, render } from 'preact'
import { GLASS_CSS, GlassLayer } from './glass-layer'
import { COHESION } from './engine'

// no app os vidros ficam colados (dias do calendário, botões numa fileira): cada um com a sua forma, sem derreter no vizinho
COHESION.on = false

// um vidro que falha não pode travar a fila de efeitos do Preact (os outros vidros nunca desenhariam): só registra
;(options as unknown as { __e: (e: unknown) => void }).__e = (e) => console.error('[vidro]', e)

const ligados = new Map<HTMLElement, HTMLElement>()
const opcoesDe = new WeakMap<HTMLElement, Opcoes>()
const religado = new WeakMap<HTMLElement, number>() // quando foi religado pela última vez

type Opcoes = { material?: 'clear' | 'tinted'; tint?: number; blur?: number; swell?: boolean; pull?: boolean; live?: boolean }

// O Preact desenha num "pai" de mentira que insere tudo no começo do botão: o <canvas> já nasce
// dentro dele, antes de os efeitos da camada rodarem (ela acha o botão por canvas.parentElement).
function paiNoComeco(host: HTMLElement) {
  const filhos: Node[] = []
  const pai = {
    nodeType: 1,
    parentNode: host,
    ownerDocument: document,
    namespaceURI: host.namespaceURI,
    get firstChild() { return filhos[0] ?? null },
    get childNodes() { return filhos },
    insertBefore(n: Node, ref: Node | null) {
      const i = ref ? filhos.indexOf(ref) : -1
      if (i >= 0) {
        filhos.splice(i, 0, n)
        host.insertBefore(n, ref)
      } else {
        const ultimo = filhos[filhos.length - 1]
        host.insertBefore(n, ultimo ? ultimo.nextSibling : host.firstChild)
        filhos.push(n)
      }
      return n
    },
    appendChild(n: Node) { return pai.insertBefore(n, null) },
    removeChild(n: Node) { const i = filhos.indexOf(n); if (i >= 0) filhos.splice(i, 1); (n as ChildNode).remove(); return n },
    contains: (n: Node) => filhos.includes(n),
  }
  return pai as unknown as HTMLElement
}

function ligar(host: HTMLElement, op: Opcoes = {}) {
  if (ligados.has(host)) return
  host.setAttribute('data-glass-host', '')
  const pai = paiNoComeco(host)
  render(h(GlassLayer, op), pai)
  // o <style> que a camada desenha é posto uma vez no <head> (iniciar): o do botão sai
  for (const n of [...host.children]) if (n.tagName === 'STYLE' && n.getAttribute('href') === 'liquid-glass') n.remove()
  ligados.set(host, pai)
  opcoesDe.set(host, op)
}

function desligar(host: HTMLElement) {
  const pai = ligados.get(host)
  if (!pai) return
  render(null, pai)
  ligados.delete(host)
}

// Vidro que nasceu fora da tela dentro de algo que entra animado (a folha do Início sobe por transform,
// ou por uma View Transition) pode não saber que apareceu: já na tela e ainda sem desenhar, é ligado de novo.
function reavivar() {
  const agora = performance.now()
  for (const host of [...ligados.keys()]) {
    if (!host.isConnected || 'glassReady' in host.dataset) continue
    if (agora - (religado.get(host) ?? -1e9) < 1500) continue
    const r = host.getBoundingClientRect()
    if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue
    const op = opcoesDe.get(host) ?? {}
    if (op.material === 'tinted') continue
    religado.set(host, agora)
    desligar(host)
    ligar(host, op)
  }
}

function limpar() {
  for (const host of [...ligados.keys()]) if (!host.isConnected) desligar(host)
}

function iniciar(sel: string, opcoes: (el: HTMLElement) => Opcoes | null) {
  if (!document.getElementById('lg-css')) {
    const st = document.createElement('style')
    st.id = 'lg-css'
    st.textContent = GLASS_CSS
    document.head.append(st)
  }
  const passar = () => {
    limpar()
    // a tela mudou (janela fechou, aba trocou): cada vidro tira uma nova cópia do que tem atrás
    for (const host of ligados.keys()) host.dispatchEvent(new Event('glass-measure'))
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (ligados.has(el) || el.closest('[data-glass-skip]')) continue
      const op = opcoes(el)
      if (op) ligar(el, op)
    }
    setTimeout(reavivar, 700)
  }
  let pendente = false
  // só o que o app muda: o <canvas> que o próprio vidro põe ou tira não conta (senão um religa o outro sem fim)
  const nosso = (n: Node) => n.nodeName === 'CANVAS' || n.nodeName === 'STYLE'
  new MutationObserver((ms) => {
    if (ms.every((m) => [...m.addedNodes, ...m.removedNodes].every(nosso))) return
    if (pendente) return
    pendente = true
    requestAnimationFrame(() => { pendente = false; passar() })
  }).observe(document.body, { childList: true, subtree: true })
  passar()
  for (const ms of [1200, 3000, 6000]) setTimeout(reavivar, ms)
  let parou = 0
  addEventListener('scroll', () => { clearTimeout(parou); parou = window.setTimeout(reavivar, 250) }, { passive: true, capture: true })
}

;(window as unknown as { LiquidGlass: unknown }).LiquidGlass = { iniciar, ligar, desligar, reavivar }
