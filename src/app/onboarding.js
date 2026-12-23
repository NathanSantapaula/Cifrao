/* Onboarding: do mapa financeiro à compra. Vale para quem toca em "Descobrir meu plano" (ainda sem conta) e para quem acabou de criar uma.
   A ideia: um mapa das finanças que se revela. A pessoa diz o que quer resolver (gastos, patrimônio, investimentos, um sonho), o que atrapalha,
   quanto entra e sai, o que já tem e como lida com risco; o app devolve quanto ela terá em 10 anos no ritmo de hoje e com um pouco mais. Uma névoa
   azul cobre a tela, abre um pouco a cada resposta e se rompe quando a pessoa segura o selo para firmar o plano: do outro lado está o mapa.
   No fim vem a oferta; quem não tem conta cria uma ali (bvEmailAbrir) e segue direto para o pagamento. Sonho só aparece para quem marcou "Realizar um sonho".
   Os objetos são os 3D do app: o vivo (sonhos-3d.js) na vitrine de sonhos e no mapa; no resto, a imagem dele (assets/img/o3).
   Respostas em S.ob (core.js: obGuarda guarda no aparelho, initOb traz de volta, finishOb grava no perfil). Cálculo em E.mapaFinanceiro (testado).
   A tela (ONB.el) é uma só e sobrevive ao render(): onboardingHtml desenha só o lugar e onbLigar, no drawAll, põe a tela nele.
   Dois atores também não são refeitos: o Cifrão (cif) e o objeto 3D do que ela quer resolver (obj). Cada passo marca o lugar deles com <i data-ator>, e eles vão até lá.
   Com S.ob.quiz, a mesma tela faz só o teste de perfil de investidor (refazerPerfil, em painel.js). */
'use strict';
// tipo: [nome no cartão, "sua viagem", "minha viagem", feminino, "Quanto..." (custa ou juntar), [mínimo, sugerido, máximo] em reais]
const ONB_SONHOS = {
  imovel: ['Casa própria', 'sua casa', 'minha casa', 1, 'custa', [50000, 400000, 5e6]], viagem: ['Viagem', 'sua viagem', 'minha viagem', 1, 'custa', [2000, 15000, 3e5]],
  independencia: ['Liberdade financeira', 'sua liberdade', 'minha liberdade', 1, 'juntar', [1e5, 1e6, 2e7]], carro: ['Carro', 'seu carro', 'meu carro', 0, 'custa', [10000, 80000, 1e6]],
  casamento: ['Casamento', 'seu casamento', 'meu casamento', 0, 'custa', [5000, 50000, 1e6]], negocio: ['Negócio próprio', 'seu negócio', 'meu negócio', 0, 'custa', [5000, 80000, 3e6]],
  filhos: ['Filhos', 'o futuro dos seus filhos', 'o futuro dos meus filhos', 0, 'juntar', [10000, 200000, 3e6]], aposentadoria: ['Aposentadoria', 'sua aposentadoria', 'minha aposentadoria', 1, 'juntar', [1e5, 1e6, 2e7]],
  educacao: ['Estudos', 'seu curso', 'meu curso', 0, 'custa', [2000, 50000, 1e6]], reserva: ['Reserva de emergência', 'sua reserva', 'minha reserva', 1, 'juntar', [2000, 20000, 5e5]] };
// o que resolver primeiro: [título, detalhe, objeto 3D]
const ONB_FOCOS = { gastos: ['Organizar meus gastos', 'Saber para onde vai', 'reserva'], patrimonio: ['Ver meu patrimônio', 'Tudo num lugar só', 'reserva-cofre'],
  investir: ['Investir melhor', 'Com o meu perfil', 'independencia-grafico'], sonho: ['Realizar um sonho', 'Com data para chegar', 'viagem'] };
const ONB_PESA = ['Moradia', 'Mercado', 'Delivery', 'Transporte', 'Parcelas', 'Lazer', 'Compras', 'Assinaturas'];
const ONB_RISCO = [0, 2, 3]; // perguntas do teste de perfil (E.QUIZ) feitas aqui: prazo, reação a uma queda e experiência; o teste inteiro continua no Perfil
// o que atrapalha: [resposta, o que o Cifrão devolve no passo seguinte, plano que resolve, título e motivo da oferta]
const ONB_TRAVAS = {
  gasto: ['O dinheiro some e eu não vejo onde', 'Então eu começo por aí: mostrar para onde vai cada real.', 'investidor', 'Nunca mais pergunte para onde foi o dinheiro', 'Você disse que o dinheiro some. Com os bancos conectados, cada gasto aparece sozinho.'],
  sobra: ['Nunca sobra para guardar', 'Quando o dinheiro tem destino, sobrar fica mais fácil.', 'investidor', 'Faça sobrar para o que importa', 'Você disse que nunca sobra. Vendo tudo junto, dá para achar de onde sai o valor do seu plano.'],
  para: ['Começo a controlar e paro', 'Planilha depende de você lembrar. Eu não.', 'investidor', 'Desta vez, não depende de você lembrar', 'Você disse que começa e para. Com os bancos conectados, o controle continua sem você anotar.'],
  onde: ['Guardo, mas não sei onde investir', 'Guardar você já sabe. Falta direção, e isso se resolve.', 'completo', 'Direção para o dinheiro que você já guarda', 'Você disse que falta direção. Na Assessoria, a carteira é montada com você e revisada de perto.'] };
const ONB_RET = 8; // hipótese conservadora do rendimento, em % ao ano: quem ainda não fez o teste de perfil não recebe projeção otimista
const ONB_CURVA = 'cubic-bezier(.22, 1, .32, 1)';
let ONB = null;
const onbImg = (k) => `assets/img/o3/${k}.png?v=4`;
const onbCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const onbSom = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); };
const onbVibra = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
const onbSonho = () => ONB_SONHOS[S.ob.sonho] || ONB_SONHOS.viagem;
const onbValor = () => +obObj(S.ob).valor || 0;
const onbQuer = (f) => (S.ob.focos || []).includes(f);
const onbObjeto = () => (S.ob.sonho && ((S.ob.focos || [])[0] === 'sonho' || ['sonho', 'valor'].includes(S.ob.passo)) ? S.ob.sonho : (ONB_FOCOS[(S.ob.focos || [])[0]] || ONB_FOCOS.gastos)[2]);
const onbMapa = () => E.mapaFinanceiro({ valor: onbQuer('sonho') ? onbValor() : 0, patrimonio: S.ob.patrimonio, hoje: S.ob.hoje, renda: S.ob.renda, retorno: ONB_RET });
const onbMil = (v) => (v >= 1e6 ? `R$ ${String(+(v / 1e6).toFixed(1)).replace('.', ',')} ${v >= 1.95e6 ? 'milhões' : 'milhão'}` : v >= 10000 ? `R$ ${nf0(v / 1000)} mil` : onbR(v));
const onbData = (n) => { const d = new Date(); const m = d.getMonth() + n; return { ano: d.getFullYear() + Math.floor(m / 12), mes: m % 12 }; };
const onbDataTxt = (n) => { const d = onbData(n); return `${MES_LONGO[d.mes].toLowerCase()} de ${d.ano}`; };
const onbTempo = (n, tudo) => { const a = Math.floor(n / 12), m = n % 12; const A = a ? `${a} ${a === 1 ? 'ano' : 'anos'}` : '', M = m ? `${m} ${m === 1 ? 'mês' : 'meses'}` : ''; return (a >= 3 && !tudo) || !M ? A || M : A ? `${A} e ${M}` : M; };
// quanto do trabalho da pessoa um valor custa (220 horas por mês, dias de 8 horas)
const onbTrabalho = (v) => { const h = v / (S.ob.renda / 220); if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`; if (h < 8) { const m = Math.round((h % 1) * 60); return m === 60 ? `${Math.floor(h) + 1}h` : `${Math.floor(h)}h${m ? String(m).padStart(2, '0') : ''}`; }
  if (h < 220) { const d = Math.round(h / 8); return `${d} ${d === 1 ? 'dia' : 'dias'}`; } const m = Math.round(h / 220); return m < 24 ? `${m} ${m === 1 ? 'mês' : 'meses'}` : `${Math.round(m / 12)} anos`; };

/* ---------- respostas (S.ob) ---------- */
const obObj = (o) => (o.objs[0] = o.objs[0] || { tipo: 'viagem', nome: '', valor: '', ano: NOW_Y + 5 });
function obObjetivosFinais(o) { const g = obObj(o); return E.normObjetivos({ objetivos: (o.focos || []).includes('sonho') && +g.valor > 0 ? [{ id: uid(), tipo: g.tipo, nome: g.nome || '', valor: +g.valor, ano: +g.ano || null, pct: 100 }] : [] }, uid); }

/* ---------- passos ---------- */
const onbRisco = (k, i) => ({ id: 'risco' + i, nev: .68 - i * .04, html: () => onbPergunta(E.QUIZ[k].q, i ? '' : `${obPn(S.ob) ? `${obPn(S.ob)}, a` : 'A'}gora o seu jeito de investir. São só três.`) + onbOpcoes(E.QUIZ[k].o.map(([t], n) => [String(n), t]), S.ob.resp[k] == null ? '' : String(S.ob.resp[k])),
  escolhe: (v) => { S.ob.resp[k] = +v; if (i === ONB_RISCO.length - 1) S.ob.perfil = E.scorePerfil(S.ob.resp); } });
const ONB_PASSOS = [
  { id: 'foco', nev: 0, html: onbFocoHtml, botao: 'Montar meu mapa', nota: 'Dois minutos. Sem criar conta agora.', liga: onbFocoVe, ok: () => (S.ob.focos || []).length > 0 },
  { id: 'trava', nev: .96, html: () => onbPergunta('O que mais atrapalha hoje?', 'Escolha o que mais pesa. Eu começo por aí.', false, true) + onbOpcoes(Object.entries(ONB_TRAVAS).map(([k, t]) => [k, t[0]]), S.ob.trava), escolhe: (v) => { S.ob.trava = v; } },
  { id: 'nome', nev: .93, pula: () => !!(S.profile && S.profile.nome) && !S.ob.pediuNome, html: () => onbPergunta('Como posso te chamar?', (ONB_TRAVAS[S.ob.trava] || [])[1]) +
      `<div class="onb-campo"><input data-onb-nome type="text" autocomplete="given-name" autocapitalize="words" enterkeyhint="go" maxlength="40" placeholder="Seu nome" aria-label="Seu nome" value="${esc(S.ob.nome || '')}"></div>`,
    botao: 'Continuar', liga: onbNomeLiga, ok: () => { const v = ONB.el.querySelector('[data-onb-nome]').value.trim(); if (v.length < 2) return false; S.ob.nome = v; S.ob.pediuNome = 1; return true; } },
  { id: 'renda', nev: .9, html: () => onbPergunta(`${obPn(S.ob) ? `${obPn(S.ob)}, quanto` : 'Quanto'} entra por mês?`, 'Pode arredondar. É só para montar o seu mapa.') + onbRegua('renda'), botao: 'Continuar', pular: ['Prefiro não dizer', () => { S.ob.renda = 0; }],
    regua: () => ({ lista: onbFaixas([1000, 10000, 250], [10000, 30000, 1000], [30000, 200000, 5000]), v: +S.ob.renda || 5000, usa: (v) => { S.ob.renda = v; } }) },
  { id: 'gastos', nev: .86, pula: () => !(S.ob.renda > 0), html: () => onbPergunta('E quanto sai?', 'Conte tudo: contas, cartão e dia a dia.') + onbRegua('gastos') + '<div class="onb-vidro onb-div"><div class="onb-div-b"><i></i><b></b></div><p><span><small>Sai</small><b class="s"></b></span><span><small class="t"></small><b class="f"></b></span></p></div>', botao: 'Continuar',
    regua: () => { const r = S.ob.renda, st = E.degraus(10, 1e6).find((x) => /^(1|2|25|5)0*$/.test(x) && x >= r / 80) || 10; return { lista: Array.from({ length: Math.ceil(r * 1.3 / st) + 1 }, (_, i) => i * st), v: S.ob.gastos == null ? Math.round(r * .85 / st) * st : +S.ob.gastos, usa: onbGastosMuda }; } },
  { id: 'pesa', nev: .82, html: () => onbPergunta('Onde o dinheiro mais vai?', 'Escolha até três.') + `<div class="onb-pesa">${ONB_PESA.map((n) => `<button type="button" role="checkbox" aria-checked="${(S.ob.pesa || []).includes(n)}" class="onb-op" data-onb="pesa" data-v="${n}">${typeof basCatIc === 'function' ? `<span class="ic" aria-hidden="true">${basCatIc({ Delivery: 'Restaurante', Parcelas: 'Contas' }[n] || n)}</span>` : ''}<span>${n}</span></button>`).join('')}</div>`, botao: 'Continuar' },
  { id: 'hora', nev: .8, pula: () => !(S.ob.renda > 0), html: onbHoraHtml, botao: 'Faz sentido', liga: onbHoraLiga },
  { id: 'hoje', nev: .78, pula: () => S.ob.renda > 0, html: () => onbPergunta('Quanto você guarda por mês hoje?', 'O valor de um mês comum, sem cobrança.') + onbRegua('hoje'), botao: 'Continuar',
    regua: () => ({ lista: [0].concat(E.degraus(50, 5e4)), v: +S.ob.hoje || 0, zero: 'Ainda não consigo', usa: (v) => { S.ob.hoje = v; } }) },
  { id: 'guardado', nev: .74, html: () => onbPergunta('Quanto você tem hoje?', 'Some contas, poupança e investimentos. É o seu patrimônio de partida.') + onbRegua('guardado'), botao: 'Continuar',
    regua: () => ({ lista: [0].concat(E.degraus(100, 5e6)), v: +S.ob.patrimonio || 0, zero: 'Começando do zero', usa: (v) => { S.ob.patrimonio = v; } }) },
].concat(ONB_RISCO.map(onbRisco), [
  { id: 'sonho', nev: .9, pula: () => !onbQuer('sonho'), html: onbSonhoHtml, liga: onbSonhoLiga, botao: ' ' },
  { id: 'valor', nev: .6, pula: () => !onbQuer('sonho'), html: () => { const s = onbSonho(); return onbPergunta(s[4] === 'custa' ? `Quanto custa ${onbComArtigo()}?` : `Quanto juntar para ${onbComArtigo()}?`, 'Um valor aproximado já serve.', false, true) + onbRegua('valor'); },
    botao: 'Ver onde eu chego', regua: () => { const [a, b, c] = onbSonho()[5]; return { lista: E.degraus(a, c), v: onbValor() || b, usa: (v) => { obObj(S.ob).valor = v; } }; }, ok: () => onbValor() > 0 },
  { id: 'ma', nev: .97, html: onbMaHtml, botao: 'Quero mudar isso', liga: onbMaLiga },
  { id: 'boa', nev: .5, html: onbBoaHtml, botao: 'Esse é o meu ritmo', regua: () => { const P = onbMapa(); return { lista: P.lista, v: P.lista.includes(+S.ob.metaAporte) ? +S.ob.metaAporte : P.sugerido, usa: onbBoaMuda }; } },
  { id: 'firma', nev: .8, html: onbFirmaHtml, liga: onbFirmaLiga },
  { id: 'mapa', nev: 0, limpo: true, html: onbMapaHtml, botao: 'Ver como chegar lá', liga: (el) => { onbSom('conquista'); const p = el.querySelector('.onb-3d'); onb3d(p, onbObjeto(), () => p.classList.add('vivo')); } },
  { id: 'oferta', nev: 0, limpo: true, html: onbOfertaHtml, liga: onbOfertaLiga },
]);
const ONB_QUIZ = E.QUIZ.map((q, k) => ({ id: 'q' + k, html: () => onbPergunta(q.q, k ? '' : 'Sete perguntas rápidas. Não há resposta certa.') + onbOpcoes(q.o.map(([t], i) => [String(i), t]), S.ob.resp[k] == null ? '' : String(S.ob.resp[k])), escolhe: (v) => { S.ob.resp[k] = +v; } }))
  .concat([{ id: 'perfil', html: () => { const pf = E.PERFIS[(S.ob.perfil = E.scorePerfil(S.ob.resp)).resultado]; return onbPergunta(`Seu perfil é ${pf.nome.toLowerCase()}`, pf.desc) +
    `<div class="onb-vidro onb-pf"><div class="onb-pf-b" role="img" aria-label="Referência: ${pf.alvo.rendaFixa}% renda fixa e ${pf.alvo.bolsa}% renda variável"><i style="flex:${pf.alvo.rendaFixa}"></i><b style="flex:${pf.alvo.bolsa}"></b></div><p><span>Renda fixa <b>${pf.alvo.rendaFixa}%</b></span><span>Renda variável <b>${pf.alvo.bolsa}%</b></span></p></div><p class="onb-nota">Questionário simplificado. Não substitui a análise de adequação da assessoria.</p>`; }, botao: 'Salvar meu perfil', ok: () => { onbPerfilSalva(); return false; } }]);
const onbLista = () => (S.ob.quiz ? ONB_QUIZ : ONB_PASSOS);
const obPn = (o) => String(o.nome || '').trim().split(/\s+/)[0] || '';
const onbComArtigo = () => { const s = onbSonho(); return S.ob.sonho === 'filhos' ? s[1] : `${s[3] ? 'a' : 'o'} ${s[1]}`; };

const onbMinha = () => { const s = onbSonho(); return S.ob.sonho === 'filhos' ? s[2] : `${s[3] ? 'a' : 'o'} ${s[2]}`; };

/* ---------- peças ---------- */
const onbPergunta = (t, sub, cru, entre) => `<div class="onb-q">${entre ? '<div class="onb-entre"><i class="onb-lug" data-ator="cif"></i><span></span><i class="onb-lug" data-ator="obj"></i></div>' : '<i class="onb-lug" data-ator="cif"></i>'}<h1 tabindex="-1">${esc(t)}</h1>${sub ? `<p>${cru ? sub : esc(sub)}</p>` : ''}</div>`;
const onbOpcoes = (L, sel) => `<div class="onb-ops" role="radiogroup">${L.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === sel}" class="onb-op" data-onb="escolhe" data-v="${v}"><span>${esc(t)}</span><i aria-hidden="true">${I.check}</i></button>`).join('')}</div>`;
const onbRegua = (k) => `<div class="onb-rg"><label class="onb-num"><small>R$</small><input inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-label="Valor em reais" data-k="${k}"></label><span class="onb-zero"></span>
  <div class="onb-tr" role="slider" tabindex="0" aria-label="Arraste para mudar o valor"><div class="onb-tk"></div></div></div>`;
// a régua: rolagem do próprio celular (com inércia) encaixando em cada traço; o número também pode ser digitado
function onbReguaLiga(el, R) {
  const tr = el.querySelector('.onb-tr'), tk = tr.firstElementChild, inp = el.querySelector('.onb-num input'), zero = el.querySelector('.onb-zero'); const P = 13, L = R.lista; let i = -1, surdo = 0;
  tk.innerHTML = L.map((v) => `<i${/^[125]0*$/.test(String(v)) || !v ? ' class="g"' : ''}></i>`).join('');
  const mostra = (v) => { const t = nf0(v); inp.value = t; inp.style.width = `${Math.max(1, t.length) * .6 + .1}em`; el.querySelector('.onb-num').style.setProperty('--n', Math.max(5, t.length)); if (zero) zero.textContent = v || !R.zero ? '' : R.zero; tr.setAttribute('aria-valuetext', v || !R.zero ? `R$ ${t}` : R.zero); };
  const perto = (v) => { let b = 0; L.forEach((x, k) => { if (Math.abs(x - v) < Math.abs(L[b] - v)) b = k; }); return b; };
  const vai = (k, suave) => { surdo = performance.now() + 60; tr.scrollTo({ left: k * P, behavior: suave && !onbCalmo() ? 'smooth' : 'auto' }); };
  const pega = (k, som) => { if (k === i) return; i = k; mostra(L[k]); R.usa(L[k], true); if (som) { onbSom('dente', L[k]); onbVibra(3); } };
  tr.setAttribute('aria-valuemin', 0); tr.setAttribute('aria-valuemax', L.length - 1); i = perto(R.v); mostra(R.v); R.usa(R.v); vai(i); requestAnimationFrame(() => vai(i)); // a largura só existe depois de entrar na página
  tr.addEventListener('scroll', () => { const k = Math.max(0, Math.min(L.length - 1, Math.round(tr.scrollLeft / P))); tr.setAttribute('aria-valuenow', k); if (performance.now() < surdo || document.activeElement === inp) return; pega(k, true); }, { passive: true });
  tr.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d) return; e.preventDefault(); const k = Math.max(0, Math.min(L.length - 1, i + d)); pega(k, true); vai(k); });
  let m = null; tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; m = { x: e.clientX, s: tr.scrollLeft }; tr.setPointerCapture(e.pointerId); tr.classList.add('pega'); }); // no computador, arrasta com o mouse
  tr.addEventListener('pointermove', (e) => { if (m) tr.scrollLeft = m.s + m.x - e.clientX; }); const solta = () => { if (!m) return; m = null; tr.classList.remove('pega'); vai(i, true); }; tr.addEventListener('pointerup', solta); tr.addEventListener('pointercancel', solta);
  inp.addEventListener('focus', () => inp.select()); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
  inp.addEventListener('input', () => { const v = Math.min(1e8, +inp.value.replace(/\D/g, '') || 0); mostra(v); R.usa(v); i = -1; vai(perto(v)); });
  inp.addEventListener('blur', () => { if (R.min && +inp.value.replace(/\D/g, '') < R.min) { mostra(R.min); R.usa(R.min); vai(perto(R.min)); } if (typeof bvSolta === 'function') bvSolta(); });
}
const onbFaixas = (...F) => F.flatMap(([a, b, st], k) => Array.from({ length: Math.round((b - a) / st) + (k === F.length - 1 ? 1 : 0) }, (_, i) => a + i * st));
const nf0 = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const onbR = (v) => 'R$ ' + nf0(v); // aqui o olho não vale: são os números que a pessoa acabou de escolher

/* ---------- o que resolver: quatro frentes do app, quantas quiser ---------- */
function onbFocoHtml() {
  return `<div class="onb-q onb-q-s"><h1 tabindex="-1">O que você quer resolver primeiro?</h1><p>Marque quantos quiser, em ordem.</p></div>
    <div class="onb-focos">${Object.entries(ONB_FOCOS).map(([k, f], i) => `<button type="button" role="checkbox" aria-checked="${onbQuer(k)}" class="onb-fo" data-onb="foco" data-v="${k}" style="--i:${i}"><img src="${onbImg(f[2])}" alt="" draggable="false"><b>${f[0]}</b><small>${f[1]}</small><i aria-hidden="true"></i></button>`).join('')}</div>`;
}
function onbFocoVe() {
  const L = S.ob.focos || []; ONB.passo.querySelectorAll('.onb-fo').forEach((b) => { const n = L.indexOf(b.dataset.v); b.setAttribute('aria-checked', n >= 0); if (n >= 0) b.lastElementChild.textContent = n + 1; }); ONB.pe.querySelector('.bv-b').classList.toggle('ap', !L.length);
}
// a régua dos gastos mostra na hora quanto sobra: é o que a pessoa consegue guardar hoje
function onbGastosMuda(v) {
  const r = S.ob.renda, s = r - v, q = (x) => ONB.passo.querySelector('.onb-div ' + x); S.ob.gastos = v; S.ob.hoje = Math.max(0, s); const f = Math.max(0, Math.min(1, v / r));
  q('i').style.flexGrow = f; q('.onb-div-b b').style.flexGrow = 1 - f; q('.s').textContent = `${Math.round((v / r) * 100)}% do que entra`; q('.t').textContent = s < 0 ? 'Falta por mês' : 'Sobra por mês'; q('.f').textContent = onbR(Math.abs(s)); q('.f').parentNode.classList.toggle('neg', s <= 0);
}

/* ---------- o sonho: os objetos 3D numa vitrine ---------- */
function onbSonhoHtml() {
  return `<div class="onb-q onb-q-s"><h1 tabindex="-1">E o sonho, qual é?</h1><p>Escolha o primeiro. Ele entra no seu mapa.</p></div>
    <div class="onb-vit"><i class="onb-luz" aria-hidden="true"></i><div class="onb-leque" role="radiogroup" aria-label="Seu sonho">${Object.entries(ONB_SONHOS).map(([k, s]) => `<button type="button" role="radio" aria-checked="false" class="onb-ct" data-onb="cartao" data-v="${k}"><img src="${onbImg(k)}" alt="" draggable="false"><b>${esc(s[0])}</b></button>`).join('')}</div>
      <div class="onb-3d" data-o3m="1" aria-hidden="true">${obj3dHtml('viagem')}</div></div>`;
}
function onbSonhoLiga(el) {
  const lq = el.querySelector('.onb-leque'), cs = [...lq.children], vivo = el.querySelector('.onb-3d'); let at = -1, raf = 0, para = 0;
  // parou num objeto: o 3D de verdade entra no lugar da imagem; ao deslizar de novo, volta a imagem
  const acende = () => { if (!el.isConnected || !ONB || ONB.passo !== el) return; onb3d(vivo, S.ob.sonho, () => { if (cs[at].dataset.v === S.ob.sonho && !raf) { el.classList.add('vivo'); } }); };
  const pinta = () => { raf = 0; const meio = lq.scrollLeft + lq.clientWidth / 2; let b = 0, bd = 1e9;
    cs.forEach((c, i) => { const d = (c.offsetLeft + c.offsetWidth / 2 - meio) / c.offsetWidth, a = Math.min(1, Math.abs(d)); if (Math.abs(d) < bd) { bd = Math.abs(d); b = i; } if (Math.abs(d) > 2.5) return;
      const im = c.firstElementChild; im.style.transform = onbCalmo() ? '' : `translate3d(${(-d * 20).toFixed(1)}%, ${(a * 9).toFixed(1)}%, 0) rotate(${(d * 7).toFixed(1)}deg) scale(${(1.36 - a * .66).toFixed(3)})`; im.style.opacity = (1 - a * .62).toFixed(2); c.lastElementChild.style.opacity = Math.max(0, 1 - a * 1.9).toFixed(2); });
    if (bd > .03) { el.classList.remove('vivo'); } clearTimeout(para); para = setTimeout(acende, at < 0 ? 1000 : 140); // na chegada, o 3D espera a tela entrar: prepará-lo ocupa o navegador
    if (b === at) return; const primeira = at < 0; at = b; cs.forEach((c, i) => c.setAttribute('aria-checked', i === b)); const k = cs[b].dataset.v; if (S.ob.sonho !== k) { S.ob.sonho = k; const g = obObj(S.ob); if (g.tipo !== k) { g.tipo = k; g.valor = ''; } obGuarda(); }
    bvRola(ONB.pe.querySelector('.bv-b > span'), `Quero ${onbMinha()}`, onbCalmo() || primeira); if (!primeira) { onbSom('carta'); onbVibra(5); } };
  lq.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(pinta); }, { passive: true });
  const c = cs[Math.max(0, cs.findIndex((x) => x.dataset.v === (S.ob.sonho || 'viagem')))]; lq.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - lq.clientWidth / 2; pinta();
}
// liga o 3D num palco do onboarding (um renderizador só no app); sem WebGL, a imagem continua
function onb3d(palco, tipo, pronto) {
  if (typeof o3Ligar !== 'function') return; const d = palco.querySelector('.ob3d'); d.dataset.tipo = tipo; if (typeof O3 !== 'undefined' && O3) O3.tipo = ''; // repete a entrada do objeto
  o3Ligar(palco, tipo, () => palco.classList.add('sem-3d')); let n = 0; const ve = () => { if (!palco.isConnected || n++ > 160) return; if (d.classList.contains('gl-ok') && O3 && O3.tipo === tipo) return pronto && pronto(); requestAnimationFrame(ve); }; ve();
}

/* ---------- 2. nome ---------- */
function onbNomeLiga(el) {
  const i = el.querySelector('input'); const ve = () => ONB.pe.querySelector('.bv-b').classList.toggle('ap', i.value.trim().length < 2); ve(); i.addEventListener('input', ve);
  i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); onbAvanca(); } }); i.addEventListener('blur', () => { if (typeof bvSolta === 'function') bvSolta(); }); if (matchMedia('(pointer: fine)').matches) i.focus({ preventScroll: true });
}

/* ---------- 3. a hora de trabalho ---------- */
function onbHoraHtml() {
  const L = [['Um delivery', 45], ['Uma corrida de app', 28], ['Um tênis', 300]]; const g = S.ob.gastos || S.ob.renda; const lg = (v) => Math.max(.06, Math.min(1, Math.log(1 + v) / Math.log(1 + g)));
  return `<div class="onb-q"><i class="onb-lug" data-ator="cif"></i><h1 tabindex="-1">Uma hora do seu trabalho vale</h1><b class="onb-big" data-conta="${(S.ob.renda / 220).toFixed(2)}">${brl0(S.ob.renda / 220)}</b></div>
    <ul class="onb-vidro onb-hs">${L.map(([n, v]) => `<li><span>${n} de ${onbR(v)}</span><b>${onbTrabalho(v)}</b><i style="--w:${lg(v).toFixed(3)}"></i></li>`).join('')}<li class="s"><span>Tudo o que sai no mês</span><b>${onbTrabalho(g)}</b><i style="--w:1"></i></li></ul>
    <p class="onb-nota">Conta com 220 horas por mês, na renda que você informou.</p>`;
}
function onbHoraLiga(el) { const b = el.querySelector('[data-conta]'); onbConta(b, +b.dataset.conta, (v) => `R$ ${v < 100 ? v.toFixed(2).replace('.', ',') : nf0(v)}`, 900); }
function onbConta(n, ate, f, ms) { if (onbCalmo()) { n.textContent = f(ate); return; } const t0 = performance.now(); const q = (t) => { if (!n.isConnected) return; const p = Math.min(1, (t - t0) / ms); n.textContent = f(ate * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }

/* ---------- a má notícia: de tudo o que passa pela conta, o que fica ---------- */
function onbMaHtml() {
  const P = onbMapa(), h = +S.ob.hoje || 0, bom = P.taxa != null ? P.taxa >= .2 : h >= 1000, n = P.meses(h); const cem = P.taxa == null ? 0 : Math.round(P.taxa * 100);
  const frase = P.taxa == null ? (h ? 'Dá para chegar bem mais longe do que isso.' : 'Sem guardar por mês, ele quase não sai do lugar.') : cem < 1 ? 'Do que entra hoje, nada fica com você.' : bom ? `De cada R$ 100 que entram, R$ ${cem} ficam. Você já guarda bem, e dá para ir mais longe.` : `De cada R$ 100 que entram, só R$ ${cem} ${cem === 1 ? 'fica' : 'ficam'} com você.`;
  const sonho = onbQuer('sonho') && onbValor() ? (n === 0 ? `E você já tem o valor para ${onbComArtigo()}.` : n == null ? `E ${onbComArtigo()} fica sem data.` : `E ${onbComArtigo()} ${n > 24 ? 'só ' : ''}chega em ${onbDataTxt(n)}.`) : '';
  return `<div class="onb-q onb-ma"><i class="onb-lug" data-ator="cif"></i><h1 tabindex="-1">No ritmo de hoje, em 10 anos você terá</h1><b class="onb-big" data-v="${P.em(h)}">R$ 0</b>
    ${P.passa ? `<div class="onb-vidro onb-pass"><p><small>Vai passar pela sua conta</small><b>${onbMil(P.passa)}</b></p><div class="onb-pass-b"><i style="--f:${Math.max(.012, Math.min(1, P.taxa)).toFixed(3)}"></i></div></div>` : ''}
    <p class="onb-ma-p">${esc(frase)}${sonho ? ` ${esc(sonho)}` : ''}</p><p class="onb-nota">Simulação com rendimento hipotético de ${ONB_RET}% ao ano. Não é promessa de rentabilidade.</p></div>`;
}
function onbMaLiga(el) {
  const b = el.querySelector('.onb-big'), pe = ONB.pe, v = +b.dataset.v, P = onbMapa(), fim = () => { if (!ONB || ONB.passo !== el) return; el.classList.add('fim'); pe.classList.remove('espera'); }; if (onbCalmo()) { b.textContent = onbMil(v); return fim(); }
  pe.classList.add('espera'); setTimeout(() => { if (!b.isConnected) return; el.classList.add('corre'); let u = 0; onbConta(b, v, (x) => { const k = Math.floor((x / (v || 1)) * 14); if (k !== u) { u = k; onbSom('dente'); onbVibra(3); } return onbMil(x); }, 1500); }, 520);
  setTimeout(() => { const bom = P.taxa != null && P.taxa >= .2; if (ONB && ONB.passo === el) { onbSom(bom ? 'bom' : 'serio'); onbVibra(16); try { window.Cifrao.tristeza(ONB.cif.querySelector('.cifrao'), bom ? 0 : 1); } catch (e) { /* sem mascote */ } } fim(); }, 2100);
}

/* ---------- a boa notícia: a régua muda os próximos 10 anos ---------- */
function onbBoaHtml() {
  return `<div class="onb-q onb-boa"><h1 tabindex="-1">E se você guardasse um pouco mais?</h1></div>
    <div class="onb-vidro onb-gf"><div class="onb-gf-t"><small>Em 10 anos</small><span class="onb-an"></span><b class="onb-dt"></b></div>
      <div class="onb-gf-c"><svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="onb-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcff" stop-opacity=".42"/><stop offset="1" stop-color="#8fdcff" stop-opacity="0"/></linearGradient></defs><path class="h"/><path class="a" fill="url(#onb-g)"/><path class="n"/></svg><i class="onb-lug bola" data-ator="obj"></i><span class="onb-gf-h">Hoje</span><span class="onb-gf-h f">${NOW_Y + 10}</span></div>
      ${onbQuer('sonho') && onbValor() ? '<p class="onb-gf-s"></p>' : ''}</div>
    ${onbRegua('boa')}<p class="onb-de"></p>`;
}
function onbBoaMuda(v) {
  const el = ONB.passo, P = onbMapa(), h = +S.ob.hoje || 0, tot = P.em(v), hj = P.em(h); S.ob.metaAporte = v; el.querySelector('.onb-dt').textContent = onbMil(tot); el.querySelector('.onb-an').textContent = `+ ${onbMil(tot - hj)}`;
  const pesa = (S.ob.pesa || []).map((x) => x.toLowerCase()); const de = pesa.length > 1 ? `${pesa.slice(0, -1).join(', ')} e ${pesa[pesa.length - 1]}` : pesa[0]; el.querySelector('.onb-de').textContent = `por mês. São ${onbR(v - h)} a mais${de ? `, e dá para tirar de ${de}` : ' do que hoje'}.`;
  const s = el.querySelector('.onb-gf-s'); if (s) { const n = P.meses(v), a = P.meses(h); s.innerHTML = n === 0 ? `Você já tem o valor para <b>${esc(onbComArtigo())}</b>.` : n == null ? `${esc(cap(onbSonho()[1]))}: guarde mais para ter data.` : `${esc(cap(onbSonho()[1]))} em <b>${onbDataTxt(n)}</b>${a == null ? '' : a > n ? `, ${onbTempo(a - n)} antes` : ''}`; }
  const topo = P.em(Math.min(P.lista[P.lista.length - 1], v * 1.7)) || 1, i = Math.pow(1 + ONB_RET / 100, 1 / 12) - 1, ini = +S.ob.patrimonio || 0; const Y = (x) => 114 - Math.pow(x / topo, .62) * 92; // raiz: a curva de hoje continua visível ao lado da nova
  const linha = (ap) => { let d = ''; for (let k = 0; k <= 30; k++) { const t = k * 4, q = Math.pow(1 + i, t); d += `${k ? 'L' : 'M'}${k * 10} ${Y(ini * q + (ap * (q - 1)) / i).toFixed(1)}`; } return d; };
  const nova = linha(v); el.querySelector('.n').setAttribute('d', nova); el.querySelector('.a').setAttribute('d', `${nova}L300 120L0 120Z`); el.querySelector('.h').setAttribute('d', linha(h));
  el.querySelector('.bola').style.top = `${((Y(tot) / 120) * 100).toFixed(1)}%`; if (ONB.assentou) onbAtores(true); onbNevoa(.7 - Math.max(0, P.lista.indexOf(v)) / Math.max(1, P.lista.length - 1) * .4);
}

/* ---------- 6. firmar: segurar o selo rompe a névoa ---------- */
function onbFirmaHtml() {
  const P = onbMapa(), nome = obPn(S.ob), v = +S.ob.metaAporte, n = P.meses(v), sonho = onbQuer('sonho') && onbValor();
  const L = [S.ob.renda > v ? `Vou gastar até <b>${onbR(S.ob.renda - v)}</b> por mês.` : '', `Vou guardar <b>${onbR(v)}</b> por mês.`, sonho ? (n ? `Vou realizar <b>${esc(onbMinha())}</b> em <b>${onbDataTxt(n)}</b>.` : `Vou cuidar do valor para <b>${esc(onbMinha())}</b>.`) : `Em 10 anos, quero ter <b>${onbMil(P.em(v))}</b>.`];
  return `<div class="onb-q onb-q-f"><h1 tabindex="-1">Agora é com você${nome ? `, ${esc(nome)}` : ''}.</h1><p>Firme o plano para abrir o seu mapa financeiro.</p></div>
    <div class="onb-vidro onb-doc"><small>Meu compromisso</small>${L.filter(Boolean).map((x) => `<p>${x}</p>`).join('')}<span class="onb-carimbo" aria-hidden="true">Firmado<i>${new Date().toLocaleDateString('pt-BR')}</i></span></div>
    <button type="button" class="onb-selo" aria-label="Segure para firmar o plano"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55"/><circle class="v" cx="60" cy="60" r="55" pathLength="100"/></svg><i class="onb-lug" data-ator="cif"></i></button><p class="onb-seg" aria-hidden="true">Segure para firmar</p>`;
}
function onbFirmaLiga(el) {
  const b = el.querySelector('.onb-selo'), arco = b.querySelector('.v'), seg = el.querySelector('.onb-seg'); let p = 0, on = false, raf = 0, ant = 0, passo = 0, feito = false;
  const luz = () => { const r = b.getBoundingClientRect(), o = ONB.el.getBoundingClientRect(); const x = r.left - o.left + r.width / 2, y = r.top - o.top + r.height / 2; const R = Math.hypot(Math.max(x, o.width - x), y) + 40; const k = feito ? 1 : p * p * .5; const raio = 56 + (R - 56) * k;
    ONB.viva.style.clipPath = p ? `circle(${raio.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)` : 'circle(0px at 50% 80%)'; ONB.anel.style.cssText = p && !feito ? `left:${x}px;top:${y}px;width:${raio * 2}px;height:${raio * 2}px;opacity:${Math.min(1, p * 3)}` : 'opacity:0'; };
  const pinta = () => { arco.style.strokeDashoffset = 100 - p * 100; el.style.setProperty('--p', p.toFixed(3)); luz(); };
  const fecha = () => { feito = true; cancelAnimationFrame(raf); S.ob.firmou = Date.now(); el.classList.add('firmado'); seg.textContent = 'Firmado'; onbSom('sonho-ok'); onbVibra(40); arco.style.strokeDashoffset = 0; ONB.anel.style.opacity = 0;
    const de = ONB.viva.style.clipPath; const r = b.getBoundingClientRect(), o = ONB.el.getBoundingClientRect(); const c = `at ${r.left - o.left + r.width / 2}px ${r.top - o.top + r.height / 2}px`; ONB.viva.style.clipPath = 'none'; ONB.el.classList.add('aberta');
    if (!onbCalmo()) { ONB.viva.animate([{ clipPath: de.startsWith('circle') ? de : `circle(56px ${c})` }, { clipPath: `circle(${Math.hypot(o.width, o.height)}px ${c})` }], { duration: 900, easing: 'cubic-bezier(.5, 0, .1, 1)' }); el.querySelector('.onb-carimbo').animate([{ opacity: 0, transform: 'rotate(-20deg) scale(2.4)' }, { opacity: 1, transform: 'rotate(-9deg) scale(.94)', offset: .6 }, { opacity: 1, transform: 'rotate(-9deg) scale(1)' }], { duration: 380, delay: 120, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'backwards' }); onbExpr('comemorando'); }
    setTimeout(() => { if (ONB && ONB.passo === el) onbAvanca(); }, onbCalmo() ? 700 : 1500); };
  const quadro = (t) => { if (!ONB || ONB.passo !== el) return; const dt = Math.min(120, t - (ant || t)); ant = t; p = Math.max(0, Math.min(1, p + (on ? dt / 1500 : -dt / 420))); const k = Math.floor(p * 12); if (on && k > passo) { onbSom('vidrinho', { h: p }); onbVibra(4 + k); } passo = k; pinta(); if (p >= 1) return fecha(); raf = on || p > 0 ? requestAnimationFrame(quadro) : 0; if (!raf) ant = 0; };
  const aperta = (v) => { if (feito || on === v) return; on = v; b.classList.toggle('aperta', v); seg.textContent = v ? 'Continue segurando' : 'Segure para firmar'; ant = 0; if (!raf) raf = requestAnimationFrame(quadro); if (v) onbSom('pega'); };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; b.setPointerCapture(e.pointerId); aperta(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((x) => b.addEventListener(x, () => aperta(false))); b.addEventListener('contextmenu', (e) => e.preventDefault()); b.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aperta(true); } }); b.addEventListener('keyup', () => aperta(false)); b.addEventListener('click', (e) => { if (!e.detail && !feito && !on) { p = 1; fecha(); } }); // leitor de tela: um toque firma
}

/* ---------- o mapa: tudo o que ela contou, junto ---------- */
function onbMapaHtml() {
  const P = onbMapa(), v = +S.ob.metaAporte, n = P.meses(v), pf = E.PERFIS[(S.ob.perfil || {}).resultado], k = onbObjeto(), sonho = onbQuer('sonho') && onbValor(); let i = 0;
  const q = (t, b, s, cls = '') => `<div class="onb-vidro ${cls}" style="--i:${i++}"><small>${t}</small><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div>`; const pesa = (S.ob.pesa || []).slice(0, 2).join(' e ');
  return `<div class="onb-3d grande" aria-hidden="true">${obj3dHtml(k)}<img src="${onbImg(k)}" alt=""></div><div class="onb-pl"><h1 tabindex="-1">${obPn(S.ob) ? `${esc(obPn(S.ob))}, este` : 'Este'} é o seu mapa</h1><div class="onb-bento">
    ${q('Em 10 anos', onbMil(P.em(v)), `Guardando ${onbR(v)} por mês`, 'g')}
    ${q('Patrimônio hoje', onbMil(+S.ob.patrimonio || 0), +S.ob.patrimonio ? 'Seu ponto de partida' : 'Começa agora')}${S.ob.renda ? q('Limite de gastos', onbR(Math.max(0, S.ob.renda - v)), pesa ? `De olho em ${esc(pesa.toLowerCase())}` : 'Por mês') : q('Meta por mês', onbR(v), 'Para guardar')}
    ${pf ? q('Perfil inicial', esc(pf.nome), `${pf.alvo.rendaFixa}% em renda fixa`) : ''}${sonho ? q(esc(onbSonho()[0]), n ? `${MES[onbData(n).mes].toLowerCase()} ${onbData(n).ano}` : 'Já dá', onbMil(onbValor())) : q('Reserva ideal', onbMil((S.ob.gastos || S.ob.renda || v * 5) * 6), '6 meses de gastos')}</div>
    <p class="onb-nota">Simulação com rendimento hipotético de ${ONB_RET}% ao ano. Não é promessa de rentabilidade.</p></div>`;
}

/* ---------- 8. a oferta ---------- */
const onbPlanoRec = () => (+S.ob.patrimonio >= 300000 ? 'completo' : (ONB_TRAVAS[S.ob.trava] || ONB_TRAVAS.gasto)[2]);
const onbVoce = { investidor: ['Tudo entra sozinho', 'Bancos e cartões conectados. Você não anota nada.'], completo: [`${primeiroNome()} do seu lado`, 'Um assessor de verdade revisa o seu plano com você.'] };
function onbRosca() { const f = [[46, '#8fdcff'], [28, '#5b7cff'], [16, '#22D67A'], [10, '#FFC83D']]; let a = 0; return `<svg class="onb-rosca" viewBox="0 0 120 120" aria-hidden="true">${f.map(([p, c], i) => { const s = `<circle cx="60" cy="60" r="44" pathLength="100" stroke="${c}" stroke-dasharray="${p - 3} ${103 - p}" stroke-dashoffset="${-a}" style="--i:${i}"/>`; a += p; return s; }).join('')}</svg>`; }
function onbCenas(id) {
  const s = onbSonho(); const banco = ['Seus bancos num lugar só', 'Conecte uma vez. Cada gasto aparece sozinho.', bvMoedas()];
  const cart = id === 'completo' ? ['Carteira recomendada', 'Montada para o seu perfil e revisada com você.', onbRosca()] : ['Onde investir agora', 'A carteira mostra para onde vai o próximo aporte.', onbRosca()];
  const sonho = ['Seu patrimônio, mês a mês', onbQuer('sonho') ? `Crescendo até ${s[2]}.` : 'Tudo o que você tem, sempre atualizado.', `<div class="onb-mini"><svg viewBox="0 0 200 100" aria-hidden="true"><path pathLength="100" d="M4 94C60 90 120 70 176 20"/></svg><img src="${onbImg(onbObjeto())}" alt=""></div>`];
  const ass = [`O ${primeiroNome()} do seu lado`, 'Um assessor de verdade acompanha o seu planejamento.', `<div class="onb-ass"><img src="${esc(CFG.foto)}" alt=""></div>`];
  return id === 'completo' ? [ass, cart, banco] : [banco, sonho, cart];
}
function onbOfertaHtml() {
  const rec = onbPlanoRec(), sel = S.ob.plano || rec, t = ONB_TRAVAS[S.ob.trava] || ONB_TRAVAS.gasto; const L = rec === 'completo' ? ['completo', 'investidor'] : ['investidor', 'completo'];
  const linha = (id) => { const de = id === 'completo' && !naLoja() && CFG.precoRegular > precoPlano(id); return `<button type="button" role="radio" aria-checked="${id === sel}" class="onb-of-p" data-onb="plano" data-v="${id}"><i aria-hidden="true">${I.check}</i><span><b>${esc(nomePlano(id))}${id === rec ? '<em>Para o seu plano</em>' : ''}</b><small>${esc(id === 'completo' ? `Tudo do Investidor e o ${primeiroNome()} com você` : 'Bancos conectados, carteira e patrimônio')}</small></span><strong>${de ? `<s><span class="hp-sr">De </span>${esc(brl(CFG.precoRegular))}</s>` : ''}${esc(precoTxt(id))}<small>por mês</small></strong></button>`; };
  return `<div class="onb-of"><h1 tabindex="-1">${esc(t[3])}</h1><div class="onb-cenas" data-n="0"></div>
    <div class="onb-vidro onb-of-c"><p class="onb-of-m">${esc(+S.ob.patrimonio >= 300000 && t[2] !== 'completo' ? 'Com o que você já juntou, vale ter alguém revisando o plano com você.' : t[4])}</p><div role="radiogroup" aria-label="Escolha o plano">${L.map(linha).join('')}</div><p class="onb-of-d"></p></div></div>`;
}
function onbOfertaLiga(el) {
  const pe = ONB.pe; pe.innerHTML = `${bvBotao('', 'data-onb="assina"')}<button type="button" class="bv-tem" data-onb="gratis">Começar pelo gratuito</button>`; pe.querySelector('.bv-b').classList.add('fim'); onbOfertaMuda(el, true);
}
function onbOfertaMuda(el, seco) {
  const id = S.ob.plano || onbPlanoRec(); el.querySelectorAll('.onb-of-p').forEach((b) => b.setAttribute('aria-checked', b.dataset.v === id)); const preco = precoPlano(id), d = el.querySelector('.onb-of-d');
  d.textContent = naLoja() && !lojaPacotes[id] ? 'Cancele quando quiser.' : preco > 0 ? `${brl(preco / 30)} por dia${S.ob.renda > 0 ? `, ou ${onbTrabalho(preco)} do seu trabalho por mês` : ''}.` : '';
  bvRola(ONB.pe.querySelector('.bv-b > span'), `Quero o ${nomePlano(id)}`.replace('o Assessoria', 'a Assessoria'), seco || onbCalmo());
  const cx = el.querySelector('.onb-cenas'); if (cx.dataset.de === id) return; cx.dataset.de = id; clearInterval(ONB.tCena); const C = onbCenas(id);
  cx.innerHTML = `<div class="onb-cn-t">${C.map(([t, s, a], i) => `<figure class="${i ? '' : 'on'}"><div class="onb-cn-a">${a}</div><figcaption><b>${esc(t)}</b><span>${esc(s)}</span></figcaption></figure>`).join('')}</div><div class="onb-cn-p" aria-hidden="true">${C.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
  if (seco && !onbCalmo()) { cx.classList.add('espera'); setTimeout(() => cx.classList.remove('espera'), 760); } // os desenhos entram depois da tela: juntos, as moedas de vidro travavam a chegada
  const tr = cx.firstElementChild; const vai = (i) => { cx.dataset.n = i; [...tr.children].forEach((f, k) => f.classList.toggle('on', k === i)); [...cx.lastElementChild.children].forEach((f, k) => f.classList.toggle('on', k === i)); };
  tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); if (i !== +cx.dataset.n) vai(i); }, { passive: true }); vai(0);
  if (!onbCalmo()) { ONB.tCena = setInterval(() => { if (!tr.isConnected) return clearInterval(ONB.tCena); if (document.hidden || BVM) return; tr.scrollTo({ left: ((+cx.dataset.n + 1) % C.length) * tr.clientWidth, behavior: 'smooth' }); }, 4200); tr.addEventListener('pointerdown', () => clearInterval(ONB.tCena), { once: true }); }
}
// a escolha fica guardada: sem conta, cria uma e o entrar() (core.js) termina daqui; com conta, termina agora
function onbFim(plano, bt) {
  S.ob.quer = plano; S.ob.plano = plano === 'gratis' ? S.ob.plano : plano; obGuarda(); onbVibra(12); onbSom(plano === 'gratis' ? 'abre' : 'ok');
  if (!S.user) return bvEmailAbrir(bt, false, 'nova'); finishOb(plano); render(); flush();
}

/* ---------- palco: fundo, atores e a troca de passo ---------- */
function onboardingHtml() { return '<div id="onb-lugar"></div>'; }
function onbLigar() {
  const lug = document.getElementById('onb-lugar'); if (!lug) return; if (ONB && ONB.ob !== S.ob) onbSome(); if (!ONB) onbMonta(); if (ONB.el.parentNode !== lug) lug.append(ONB.el);
  if (!ONB.id) { document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#02040f'); const L = onbLista(); let p = L.find((x) => x.id === S.ob.passo) || L[0]; if (!S.ob.quiz && !(S.ob.focos || []).length) p = L[0]; if (!S.ob.quiz && p.id !== 'foco') onbFundo(); onbMostra(p, 0); }
}
function onbSome() { if (!ONB) return; clearInterval(ONB.tCena); removeEventListener('resize', ONB.mede); ONB.el.remove(); ONB = null; }
function onbMonta() {
  const el = document.createElement('div'); el.className = 'bv onb'; el.dataset.glassSkip = '';
  el.innerHTML = `<i class="bv-chao" aria-hidden="true"></i><div class="onb-fd" aria-hidden="true"><canvas width="32" height="64"></canvas><i class="onb-nv"></i><div class="onb-viva"><i class="r"></i><i class="p"></i><i class="p b"></i></div><i class="onb-anel"></i></div>
    <header class="onb-top"><button type="button" class="onb-x bvm-mt" data-onb="volta" aria-label="Voltar">${I.chev}</button><span class="onb-pg" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="100"><i></i></span></header>
    <main class="onb-meio"></main><footer class="onb-pe"></footer>
    <div class="onb-at onb-cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</div><div class="onb-at onb-obj" aria-hidden="true"><img alt=""></div><i class="bv-topo" aria-hidden="true"></i>`;
  const q = (s) => el.querySelector(s); ONB = { el, ob: S.ob, meio: q('.onb-meio'), pe: q('.onb-pe'), cif: q('.onb-cif'), obj: q('.onb-obj'), viva: q('.onb-viva'), nev: q('.onb-nv'), anel: q('.onb-anel'), id: '', mede: () => onbAtores(true) };
  addEventListener('resize', ONB.mede);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-onb]'); if (!b || ONB.troca) return; const v = b.dataset.v;
    switch (b.dataset.onb) {
      case 'volta': return onbVolta();
      case 'vai': return onbAvanca();
      case 'pular': { const p = onbDe(ONB.id); p.pular[1](); return onbAvanca(true); }
      case 'cartao': { const lq = b.parentNode; if (b.getAttribute('aria-checked') === 'true') return onbAvanca(); return lq.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - lq.clientWidth / 2, behavior: onbCalmo() ? 'auto' : 'smooth' }); }
      case 'escolhe': { b.parentNode.querySelectorAll('[role="radio"]').forEach((x) => x.setAttribute('aria-checked', x === b)); b.parentNode.classList.add('tem'); onbDe(ONB.id).escolhe(v); onbSom('ok'); onbVibra(8); onbExpr('sim'); ONB.troca = true; return setTimeout(() => { if (!ONB) return; ONB.troca = false; onbAvanca(); }, onbCalmo() ? 60 : 460); }
      case 'foco': { const L = S.ob.focos = S.ob.focos || [], i = L.indexOf(v); if (i < 0) L.push(v); else L.splice(i, 1); obGuarda(); onbFocoVe(); onbSom(i < 0 ? 'encaixa' : 'desliga'); return onbVibra(8); }
      case 'pesa': { const L = S.ob.pesa = S.ob.pesa || [], i = L.indexOf(v); if (i >= 0) L.splice(i, 1); else { if (L.length > 2) { const t = L.shift(); b.parentNode.querySelector(`[data-v="${t}"]`).setAttribute('aria-checked', 'false'); } L.push(v); } b.setAttribute('aria-checked', i < 0); obGuarda(); onbSom(i < 0 ? 'encaixa' : 'desliga'); return onbVibra(6); }
      case 'plano': S.ob.plano = v; obGuarda(); onbSom('cor'); onbVibra(6); return onbOfertaMuda(ONB.passo);
      case 'assina': return onbFim(S.ob.plano || onbPlanoRec(), b);
      case 'gratis': return onbFim('gratis', b);
    } });
}
const onbDe = (id) => onbLista().find((p) => p.id === id);
const onbExpr = (n) => { try { window.Cifrao.expressao(ONB.cif.querySelector('.cifrao'), n); } catch (e) { /* sem mascote */ } };
function onbAvanca(pulou) {
  if (!ONB || ONB.troca) return; const L = onbLista(), p = onbDe(ONB.id); if (document.activeElement && ONB.el.contains(document.activeElement)) document.activeElement.blur();
  if (!pulou && p.ok && !p.ok()) { if (ONB && !S.ob.quiz) { onbSom('erro'); onbVibra(20); ONB.passo.animate([0, -8, 6, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 340 }); } return; }
  let i = L.indexOf(p) + 1; while (L[i] && L[i].pula && L[i].pula()) i++; if (!L[i]) return; if (p.id === 'foco' || p.id === 'sonho') onbAbre();
  if (L[i].id === 'firma') { const n = onbMapa().meses(+S.ob.metaAporte); obObj(S.ob).ano = onbData(n || 0).ano; }
  S.ob.passo = L[i].id; obGuarda(); onbSom('vira'); onbMostra(L[i], 1);
}
function onbVolta() {
  const L = onbLista(); let i = L.findIndex((p) => p.id === ONB.id) - 1; while (i >= 0 && L[i].pula && L[i].pula()) i--;
  if (i < 0) { if (S.ob.quiz) { onbSome(); S.ob = null; S.screen = 'app'; render(); } else if (!S.user) { onbSome(); S.ob = null; S.profile = null; S.screen = 'landing'; render(); const t = document.querySelector('.bv-trilho'); if (t) t.scrollLeft = t.scrollWidth; } return; }
  S.ob.passo = L[i].id; obGuarda(); onbSom('volta'); onbMostra(L[i], -1);
}
// a luz do sonho na névoa: o próprio objeto em 32 x 64 px, ampliado até a tela toda (um filtro de desfoque desse tamanho pesava no iPhone)
function onbFundo() {
  const url = onbImg(onbObjeto()); if (ONB.fundo === url) return; ONB.fundo = url; const im = ONB.obj.querySelector('img'); im.src = url;
  const c = ONB.el.querySelector('canvas').getContext('2d'), p = document.createElement('canvas'); p.width = 7; p.height = 14; const pinta = () => { const q = p.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(im, -5, 1, 17, 17); c.imageSmoothingQuality = 'high'; c.clearRect(0, 0, 32, 64); c.drawImage(p, 0, 0, 32, 64); }; if (im.complete && im.naturalWidth) pinta(); else im.onload = pinta;
}
const onbNevoa = (v) => { ONB.nev.style.opacity = v; };
// o objeto escolhido sai do cartão (ou da vitrine) e vai para o lugar dele no passo seguinte
function onbAbre() {
  ONB.fundo = ''; const im = ONB.passo.querySelector(ONB.id === 'foco' ? `.onb-fo[data-v="${S.ob.focos[0]}"] img` : '[aria-checked="true"] img'); ONB.obj.querySelector('img').src = im.src; if (onbCalmo()) return; const r = ONB.passo.querySelector(ONB.id === 'foco' ? `.onb-fo[data-v="${S.ob.focos[0]}"] img` : '[aria-checked="true"] img').getBoundingClientRect(), o = ONB.el.getBoundingClientRect(); ONB.passo.classList.add('foi'); ONB.passo.classList.remove('vivo');
  ONB.obj.style.transition = 'none'; ONB.obj.style.transform = `translate3d(${r.left - o.left}px, ${r.top - o.top}px, 0) scale(${r.width / 100})`; ONB.obj.style.opacity = 1; void ONB.obj.offsetWidth;
}
function onbMostra(p, dir) {
  const velho = ONB.passo, calmo = onbCalmo(); const el = document.createElement('section'); el.className = `onb-p onb-p-${p.id}`; el.innerHTML = p.html(); ONB.passo = el; ONB.id = p.id; ONB.assentou = false; ONB.el.dataset.passo = p.id; ONB.el.classList.toggle('limpo', !!p.limpo);
  if (p.id === 'foco') ONB.el.classList.remove('tem-sonho'); else if (!S.ob.quiz) { ONB.el.classList.add('tem-sonho'); onbFundo(); }
  if (!p.limpo) { ONB.el.classList.remove('aberta'); ONB.viva.style.clipPath = 'circle(0px at 50% 80%)'; } else { ONB.el.classList.add('aberta'); ONB.viva.style.clipPath = 'none'; } ONB.anel.style.opacity = 0; if (p.nev != null) onbNevoa(p.nev);
  const L = onbLista(), i = L.indexOf(p), pct = Math.round(((i + 1) / L.length) * 100); const pg = ONB.el.querySelector('.onb-pg'); pg.setAttribute('aria-valuenow', pct); pg.firstElementChild.style.transform = `scaleX(${pct / 100})`;
  ONB.pe.className = 'onb-pe'; ONB.pe.innerHTML = (p.botao ? bvBotao(p.botao, 'data-onb="vai"') : '') + (p.pular ? `<button type="button" class="bv-tem" data-onb="pular">${esc(p.pular[0])}</button>` : p.nota && !S.user ? `<p class="onb-pe-n">${p.nota}</p>` : '');
  if (velho) { velho.inert = true; if (calmo) velho.remove(); else velho.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translate3d(${dir * -46}px, 0, 0) scale(.97)` }], { duration: 220, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' }).onfinish = () => velho.remove(); }
  ONB.meio.append(el); if (p.regua) onbReguaLiga(el, Object.assign({ min: ['valor', 'renda'].includes(p.id) ? 100 : p.id === 'boa' ? 10 : 0 }, p.regua())); if (p.liga) p.liga(el);
  const entra = [...el.querySelectorAll('.onb-q > :not(.onb-lug, .onb-ma-p), .onb-op, .onb-campo, .onb-rg, .onb-vidro, .onb-vit, .onb-fo, .onb-de, .onb-nota, .onb-selo, .onb-seg, .onb-3d.grande, .onb-pl > :not(.onb-vidro), .onb-of > h1, .onb-cenas')]; if (p.id !== 'ma') entra.push(...ONB.pe.children);
  if (!calmo) entra.forEach((x, k) => x.animate([{ opacity: 0, transform: dir < 0 ? 'translate3d(-34px, 0, 0)' : `translate3d(${dir ? 34 : 0}px, ${dir ? 8 : 26}px, 0)` }, { opacity: 1, transform: 'none' }], { duration: 620, delay: (velho ? 130 : 60) + Math.min(k, 8) * 48, easing: ONB_CURVA, fill: 'backwards' }));
  onbAtores(false, !velho); try { window.Cifrao.tristeza(ONB.cif.querySelector('.cifrao'), 0); } catch (e) { /* sem mascote */ } if (velho && p.id !== 'ma') setTimeout(() => { if (ONB && ONB.id === p.id) onbExpr({ boa: 'animado', firma: 'confiante', perfil: 'comemorando', hora: 'calculando', guardado: 'plim', risco1: 'susto' }[p.id] || 'curioso'); }, 520);
  setTimeout(() => { if (ONB && ONB.passo === el) { ONB.assentou = true; onbAtores(true); } }, calmo ? 0 : 760); if (dir) el.querySelector('h1')?.focus({ preventScroll: true });
}
// leva o Cifrão e a foto pequena até o lugar marcado no passo; sem lugar, somem. seco: acompanha sem animar (a régua movendo a data, a tela mudando de tamanho)
function onbAtores(seco, primeira) {
  if (!ONB || !ONB.passo) return; 
  [['cif', ONB.cif], ['obj', ONB.obj]].forEach(([k, a]) => { const l = ONB.passo.querySelector(`[data-ator="${k}"]`); if (!l) { a.style.opacity = 0; return; } let x = 0, y = 0; for (let n = l; n && n !== ONB.el; n = n.offsetParent) { x += n.offsetLeft - (n.scrollLeft || 0); y += n.offsetTop - (n.scrollTop || 0); } const w = l.offsetWidth; const some = a.style.opacity !== '1';
    a.style.transition = seco || primeira || some || onbCalmo() ? (seco && !some ? 'transform .28s cubic-bezier(.2, .8, .3, 1)' : 'opacity .4s .2s') : 'transform .74s cubic-bezier(.3, 1.18, .4, 1), opacity .3s'; a.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${w / 100})`; a.style.opacity = 1; });
}
// o botão das boas-vindas cresce até virar o onboarding; a cena antiga fica embaixo até ele cobrir tudo
function onbComeca(bt) {
  if (ONB) return; S.profile = S.profile || hydrateProfile({}); initOb(); S.ob.quer = ''; S.screen = 'onboarding'; if (typeof BVM !== 'undefined' && BVM) BVM.some(); onbSom('abre'); onbVibra(8); const calmo = onbCalmo(), velho = document.querySelector('.bv'); const r = bt.getBoundingClientRect(); render(); if (calmo || !ONB) return;
  if (velho) { velho.inert = true; velho.style.zIndex = 0; document.body.append(velho); } ONB.el.style.zIndex = 40; ONB.el.classList.add('nasce');
  ONB.el.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 29px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 640, easing: 'cubic-bezier(.32, .72, 0, 1)' }).onfinish = () => { if (velho) velho.remove(); if (ONB) ONB.el.classList.remove('nasce'); };
}

/* ---------- teste de perfil (refazer) ---------- */
function refazerPerfil() { closeAdmin(); initOb(); Object.assign(S.ob, { quiz: true, resp: [], perfil: null, passo: '', sonho: '' }); S.screen = 'onboarding'; render(); }
function onbPerfilSalva() {
  const r = S.ob.perfil; S.profile.perfilInvestidor = { resultado: r.resultado, pontos: r.pontos, respostas: S.ob.resp }; S.profile.retornoAnual = E.RETORNO_PADRAO[r.resultado]; touch('profile'); onbSome(); S.ob = null; S.screen = 'app'; render(); flush(); toast('Perfil de investidor salvo.');
}
