// Ponte do Liquid Glass (github.com/bilalgursen/liquid-glass, MIT) para o site sem React:
// a camada original (glass-layer.tsx, copiada sem mudanças) é desenhada com Preact e o
// <canvas> dela vai para dentro do botão, como primeiro filho (é assim que ela acha o botão).
// Gerar de novo: npm run vidro
import { h, options, render } from 'preact'
import { GLASS_CSS, GlassLayer } from './glass-layer'
import { GlassLens } from './glass-lens'
import { CSS as MENU_CSS, GlassPopupAnchor, GlassPopupSurface, useGlassPopup, type GlassPopup } from './glass-popup'
import { COHESION, getGlassEngine, glassEngineState } from './engine'
import { chaves } from './chave'
import { GATHER, canGather, gatherPage, retakePage } from './glass-gather'

// no app os vidros ficam colados (dias do calendário, botões numa fileira): cada um com a sua forma, sem derreter no vizinho
COHESION.on = false

// um vidro que falha não pode travar a fila de efeitos do Preact (os outros vidros nunca desenhariam): só registra
;(options as unknown as { __e: (e: unknown) => void }).__e = (e) => console.error('[vidro]', e)

const ligados = new Map<HTMLElement, HTMLElement>()
const opcoesDe = new WeakMap<HTMLElement, Opcoes>()
const religado = new WeakMap<HTMLElement, number>() // quando foi religado pela última vez

type Opcoes = { material?: 'clear' | 'tinted'; tint?: number; blur?: number; swell?: boolean; pull?: boolean; live?: boolean; backdrop?: string; except?: string; optics?: { mirror?: number }; restHeight?: number; parado?: boolean /* o fundo dele quase não muda: refaz a cópia só quando a tela assenta */ }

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

// ---- Seletores (GlassTabs): a escolha viaja como uma lente (glass-lens.tsx) entre as opções ----
// O app desenha a escolhida com um fundo na própria opção. Aqui esse fundo vira a marca que a lente leva.
type Aba = { pai: HTMLElement; marca: HTMLElement; ops: HTMLElement[]; olho: MutationObserver; tema: string }
// a marca guarda as cores de quando nasceu: mudou o tema, o seletor velho não serve mais
const temaDeAgora = () => { const d = document.documentElement; return `${d.dataset.theme}|${d.dataset.custom}|${d.dataset.topo}|${d.style.cssText}` }
const abasDe = new Map<HTMLElement, Aba>()
const LIGADA = ['aria-pressed', 'aria-selected', 'aria-checked']
const ligada = (o: HTMLElement) => {
  const r = o.previousElementSibling
  return r instanceof HTMLInputElement ? r.checked : o.classList.contains('on') || LIGADA.some((a) => o.getAttribute(a) === 'true')
}
const opcoesAba = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>(':scope > button, :scope > label > span')]
const chaveAba = (root: HTMLElement) => `${root.className}|${root.getAttribute('aria-label')}|${opcoesAba(root).map((o) => o.dataset.act + ':' + o.dataset.v).join()}`

function escolher(root: HTMLElement) {
  const a = abasDe.get(root)
  if (!a) return
  const i = a.ops.findIndex(ligada)
  a.ops.forEach((o, k) => {
    for (const p of ['background', 'box-shadow', 'backdrop-filter', '-webkit-backdrop-filter']) k === i ? o.style.setProperty(p, 'none', 'important') : o.style.removeProperty(p)
    // a borda da escolhida vai na marca: na opção ela ficava como um segundo contorno parado enquanto a lente viaja
    k === i ? o.style.setProperty('border-color', 'transparent', 'important') : o.style.removeProperty('border-color')
  })
  if (i < 0) a.marca.remove()
  else if (a.marca.parentElement !== a.ops[i]) a.ops[i].prepend(a.marca)
  render(h(GlassLens, { value: i }), a.pai)
}

function abas(root: HTMLElement) {
  const ops = opcoesAba(root), on = ops.find(ligada)
  if (abasDe.has(root) || ops.length < 2 || !on || !on.offsetWidth) return
  const c = getComputedStyle(on), marca = document.createElement('span')
  marca.setAttribute('data-glass-highlight', '')
  marca.setAttribute('aria-hidden', 'true')
  const borda = parseFloat(c.borderTopWidth) > 0 && c.borderTopStyle !== 'none' ? `inset 0 0 0 ${c.borderTopWidth} ${c.borderTopColor}` : ''
  marca.style.cssText = `background:${c.background};box-shadow:${[c.boxShadow === 'none' ? '' : c.boxShadow, borda].filter(Boolean).join(',') || 'none'}`
  root.setAttribute('data-glass-abas', '')
  for (const o of ops) o.setAttribute('data-glass-op', '')
  // enquanto a lente viaja, a opção escolhida fica na cor das outras (só fica na cor dela dentro da lente)
  const cor = getComputedStyle(ops.find((o) => o !== on)!).color
  root.style.setProperty('--glass-op', cor)
  if ((cor.match(/[\d.]+/g) || []).slice(0, 3).every((v) => +v > 180)) root.style.setProperty('--glass-op-clara', '1')
  const olho = new MutationObserver(() => escolher(root))
  abasDe.set(root, { pai: paiNoComeco(root), marca, ops, olho, tema: temaDeAgora() })
  escolher(root)
  olho.observe(root, { subtree: true, attributes: true, attributeFilter: ['class', ...LIGADA] })
  root.addEventListener('change', () => escolher(root))
}

// Tocar numa opção redesenha a tela inteira: o seletor antigo volta para o lugar do novo, senão a lente recomeçaria
// parada na escolha nova em vez de viajar. Só quando tudo nele é data-act (nenhum ouvinte preso ao elemento novo).
function reaproveitar(sel: string) {
  for (const [velho, a] of [...abasDe]) {
    if (velho.isConnected) continue
    const k = chaveAba(velho)
    const novo = a.tema === temaDeAgora() && a.ops.every((o) => o.dataset.act) ? [...document.querySelectorAll<HTMLElement>(sel)].find((r) => !abasDe.has(r) && chaveAba(r) === k) : null
    if (!novo) {
      a.olho.disconnect()
      render(null, a.pai)
      abasDe.delete(velho)
      continue
    }
    opcoesAba(novo).forEach((o, i) => {
      const v = a.ops[i]
      v.className = o.className
      for (const at of LIGADA) o.hasAttribute(at) ? v.setAttribute(at, o.getAttribute(at)!) : v.removeAttribute(at)
    })
    novo.replaceWith(velho)
    escolher(velho)
  }
}

function iniciar(sel: string, opcoes: (el: HTMLElement) => Opcoes | null, selAbas = '', selChaves = '') {
  if (!document.getElementById('lg-css')) {
    const st = document.createElement('style')
    st.id = 'lg-css'
    st.textContent = GLASS_CSS + MENU_CSS
    document.head.append(st)
  }
  const passar = () => {
    limpar()
    // um interruptor que falha não pode parar os outros vidros
    if (selChaves) try { chaves(selChaves) } catch (e) { console.error('[vidro]', e) }
    // enquanto o motor é montado em segundo plano, botões e seletores ficam no vidro do CSS (a página não trava)
    const montando = () => glassEngineState() === 'building' && (clearTimeout(volta), (volta = window.setTimeout(pedir, 200)))
    if (selAbas) {
      const todas = document.querySelectorAll<HTMLElement>(selAbas)
      if (todas.length && !montando()) { reaproveitar(selAbas); todas.forEach(abas) }
      else if (!todas.length && abasDe.size) reaproveitar(selAbas)
    }
    // primeiro lê o tamanho de todos, depois liga: ler e ligar um por um refazia o estilo da página inteira a cada botão (segundos no computador)
    const novos: [HTMLElement, Opcoes][] = []
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (ligados.has(el) || el.closest('[data-glass-skip]')) continue
      const op = opcoes(el)
      if (op) novos.push([el, op])
    }
    if (novos.length && !montando()) for (const [el, op] of novos) ligar(el, op)
    assentar()
  }
  // A tela mudou ou parou de rolar: cada vidro tira UMA cópia nova do que tem atrás, só depois de tudo parar.
  // Durante a animação ele fica com a cópia que tem: refazer a cada mudança travava o celular.
  // calmaVidro (core da tela): até quando há um gesto ou uma entrada em curso. Copiar a página nessa hora fazia o cartão engasgar
  const falta = () => Math.max(0, ((window as any).calmaVidro || 0) - performance.now())
  let quieto = 0
  const assentar = () => {
    clearTimeout(quieto)
    quieto = window.setTimeout(() => {
      if (falta()) return assentar()
      for (const host of ligados.keys()) host.dispatchEvent(new Event('glass-measure'))
      reavivar()
    }, 350 + falta())
  }
  let pendente = false, volta = 0
  // só o que o app muda: o <canvas> que o próprio vidro põe ou tira não conta (senão um religa o outro sem fim)
  const nosso = (n: Node) => n.nodeName === 'CANVAS' || n.nodeName === 'STYLE' || (n instanceof Element && n.hasAttribute('data-glass-highlight'))
  const pedir = () => {
    if (pendente) return
    pendente = true
    const vai = () => requestAnimationFrame(() => { if (falta()) return void setTimeout(vai, falta()); pendente = false; passar() })
    vai()
  }
  new MutationObserver((ms) => {
    if (ms.every((m) => [...m.addedNodes, ...m.removedNodes].every(nosso))) return
    pedir()
  }).observe(document.body, { childList: true, subtree: true })
  // um controle que estava escondido ou entrando animado (a caixa de inserir da barra) só tem tamanho depois da animação
  addEventListener('animationend', pedir, { capture: true })
  falta() ? pedir() : passar() // a abertura do app pode estar rodando
  for (const ms of [1200, 3000, 6000]) setTimeout(reavivar, ms)
  addEventListener('scroll', assentar, { passive: true, capture: true })
  // O topo azul clareia e escurece devagar o tempo todo: o vidro que mora nele refaz a cópia uns 10 quadros por segundo
  // (só o pedaço do topo atrás do botão, não a página), senão o botão ficava com a cor de segundos atrás.
  // Todos no mesmo quadro: um por vez, num aparelho lento, cada botão ficava com um azul diferente.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
    if (document.hidden) return
    for (const host of ligados.keys()) {
      const fundo = opcoesDe.get(host)?.backdrop
      if (!fundo || opcoesDe.get(host)?.parado || !('glassReady' in host.dataset) || !host.closest(fundo) || host.closest('#topo')) continue // o topo do computador é parado
      const r = host.getBoundingClientRect()
      if (r.width && r.bottom > 0 && r.top < innerHeight) { host.dataset.glassRapido = ''; host.dispatchEvent(new Event('glass-measure')) }
    }
  }, 120)
}

;// Aviso que chega (efeito do Toast de vidro, sem React): a página se inclina até onde ele vai ficar e solta uma onda ao largá-lo.
// Devolve quanto o aviso deve esperar para subir (ms): 0 quando não há a inclinação (sem WebGL2, reduzir movimento).
// Os interruptores de vidro ficam fora da foto da página: nela eles sairiam com o desenho antigo do CSS
const foraDaFoto = (el: Element) => el.hasAttribute('data-glass-sw-pronto')

// bem de leve (pedido do Nathan): a página só respira. A mesma força para o aviso que chega e para a troca de tema ou de cor
const LEVE = { wake: 0, split: 0, pull: 0.03, crest: 4, trough: 1.5 }

// O aviso fica no desenho dele (sem lente): só a página se mexe.
function chegar(el: HTMLElement) {
  if (glassEngineState() !== 'ready' || !canGather()) return 0
  const r = el.getBoundingClientRect()
  const caixa = el.parentElement || el
  setTimeout(() => {
    Object.assign(GATHER, LEVE)
    if (el.isConnected) gatherPage({ x: r.left + r.width / 2, y: 10 + r.height / 2 }, { skip: (x) => x === caixa || foraDaFoto(x), haze: 0, z: 905 }) // só ondula, sem desfoque: borrava o Cifrão e os textos por mais de um segundo
  }, 40)
  return 40 + 180
}

// A mesma inclinação e onda, a partir de um ponto da tela (troca de tema e de cor). false: não deu (sem WebGL2, reduzir movimento)
// Com `troca`: a página de agora se inclina primeiro e a troca entra quando ela solta a onda.
// A mesma inclinação e onda do aviso, saindo do botão inteiro: ele fica como está (keep) e a página se inclina em volta dele,
// em vez de afunilar num ponto. A troca entra quando a página solta a onda.
function onda(x: number, y: number, troca?: () => void, botao?: Element | null) {
  Object.assign(GATHER, LEVE)
  if (glassEngineState() !== 'ready' || !canGather() || !gatherPage({ x, y }, { skip: foraDaFoto, haze: 0, ...(botao ? { keep: botao } : {}) })) return false
  // a foto da página é refeita com a cor nova: sem isso a onda levava a tela antiga por cima (anéis pretos ao ir para o claro)
  if (troca) setTimeout(() => { troca(); retakePage() }, GATHER.in)
  return true
}

// Menu que sai do próprio botão (GlassDropdownMenu over="edge", sem React nem UI SDK): o vidro do botão cresce até virar a lista e, ao fechar, volta para ele.
// Aqui só o vidro: o conteúdo, o lugar, o teclado e o foco são de vidroLista (src/comum/vidro-lista.js). null = sem WebGL2 (vale o desenho do CSS).
const semEstilos = (el: HTMLElement) => { for (const n of [...el.children]) if (n.tagName === 'STYLE') n.remove() }
function menu(botao: HTMLElement, op: { raiz?: string; tinta?: number } = {}) {
  if (glassEngineState() !== 'ready' || !getGlassEngine()) return null
  let popup!: GlassPopup
  const pai = paiNoComeco(botao)
  const Dono = () => { popup = useGlassPopup({ opening: 'morph', surface: 'liquid', raiz: op.raiz, tinta: op.tinta }); return h(GlassPopupAnchor, { popup }) }
  botao.setAttribute('data-glass-host', '')
  render(h(Dono, {}), pai)
  semEstilos(botao)
  return {
    abrir(caixa: HTMLElement) {
      const dentro = paiNoComeco(caixa)
      caixa.dataset.glassPopup = caixa.dataset.glassSkip = caixa.dataset.open = ''
      render(h(GlassPopupSurface, { popup }), dentro)
      // fecha: a lista só sai da página quando o vidro volta para o botão (é ele que termina a animação de data-glass-hold)
      return (fim: () => void) => {
        let foi = false
        const acaba = () => { if (foi) return; foi = true; render(null, dentro); fim() }
        delete caixa.dataset.open
        caixa.dataset.endingStyle = ''
        const espera = caixa.querySelector('[data-glass-hold]')?.getAnimations() ?? []
        Promise.all(espera.map((a) => a.finished)).then(acaba, acaba)
        setTimeout(acaba, 1500)
      }
    },
    solta() { render(null, pai) },
  }
}

;(window as unknown as { LiquidGlass: unknown }).LiquidGlass = { iniciar, ligar, desligar, reavivar, chegar, onda, menu, estado: glassEngineState }
