# Terceira passada (2026-11-30): as ideias novas de cada ícone no traço fino original do app
# (linha 1.8 aberta, cantos de 2 a 2.5, setas abertas). "OLD" = volta exatamente ao desenho antigo.
# Uso: python fino.py validar | prancha <saida.html> | app [raiz]
import os, sys, json, glob, html, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerar import ICONS, L, C, R, CHAT, PEN, TEL, HEART, REC, STAR, DOLAR
from extras import X, ENG
# engrenagem: o desenho antigo vem do commit de antes dos ícones novos
_g = subprocess.run(['git', '-C', os.path.dirname(os.path.abspath(__file__)), 'show', 'f5be15b:src/app/app.js'], capture_output=True, text=True, encoding='utf-8').stdout
_i = _g.index("const I_ENGRENAGEM = ic('") + len("const I_ENGRENAGEM = ic('"); X[_g[_i:_g.index("')", _i)]] = ('Configurações', ENG)
from aplicar import el, svgd
D = os.path.dirname(os.path.abspath(__file__))
OLD = 'OLD'
P = lambda *ds: [L(d) for d in ds]
CAL = [R(3.5, 5, 17, 15.5, 2.5), L("M3.5 10h17M8 3.5v3M16 3.5v3")]
CAL_D = CAL + [L("M8 14.5h.01M12 14.5h.01M16 14.5h.01")]
CARRO = P("M3.5 16.5V13l2.5-1 2.2-3.7A2 2 0 0 1 10 7.5h4.2a2 2 0 0 1 1.7 1L18 12l2.5 1v3.5", "M3.5 16.5h1.5M9.5 16.5h5M19 16.5h1.5") + [C(7.25, 16.5, 2.2), C(16.75, 16.5, 2.2)]
CARTEIRA = [R(3.5, 7, 17, 13, 2.5)] + P("M20.5 11.5h-4a2 2 0 0 0 0 4h4", "M6.5 7l8.5-3 1.5 3")
CADEADO = [R(5, 10.5, 14, 10, 2.5)] + P("M8 10.5V7.5a4 4 0 0 1 8 0v3", "M12 14.5v2")

# primeira leva (gerar.ICONS): chave -> formas finas ou o SVG antigo exato
F1 = {
 'geral': P("M4 11.5 12 4l8 7.5", "M6 10v9h12v-9", "M10 19v-5h4v5"),
 'rendas': '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/>',
 'despesas': CARTEIRA,
 'inv': [R(4, 13.5, 3.5, 6.5, 1), R(10.25, 9.5, 3.5, 10.5, 1), R(16.5, 4, 3.5, 16, 1)],
 'pro': [C(12, 12, 8.5), L(DOLAR)],
 'cart': P("M11 4.6A7.5 7.5 0 1 0 19.4 13H11z", "M13.5 3.2A7.5 7.5 0 0 1 20.8 10.5H13.5z"),
 'clientes': [C(9, 8.5, 3.2)] + P("M3.5 19c.6-3.2 2.8-4.8 5.5-4.8s4.9 1.6 5.5 4.8", "M16 5.6a3 3 0 0 1 0 5.8M17.5 14.5c2 .4 3.2 1.9 3.5 4.5"),
 'relatorio': [R(5, 3, 14, 18, 2.5), L("M8.5 7.5h5M9 17v-3M12 17v-6M15 17v-4.5")],
 'chat': P(CHAT, "M8.5 10.8h.01M12 10.8h.01M15.5 10.8h.01"),
 'lock': CADEADO,
 'user': [C(12, 12, 9), C(12, 10, 3), L("M6.6 18.4c1.2-2 3-3 5.4-3s4.2 1 5.4 3")],
 'edit': P(PEN, "M13.5 7l3.5 3.5"),
 'mail': [R(3.5, 5.5, 17, 13, 2.5), L("m4.5 7.5 7.5 5.5 7.5-5.5")],
 'tel': P(TEL),
 'cat-comida': P("M4.5 10C4.5 6.5 8 4 12 4s7.5 2.5 7.5 6z", "M3.5 13.5h17", "M4.5 17h15v1a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z"),
 'cat-mercado': [L("M3 4h2l2.4 11h10.2l2-8H6.2"), C(9, 19.5, 1.3), C(17, 19.5, 1.3)],
 'cat-casa': P("M5.5 10V8a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 1 18.5 8v2", "M3.5 12.5a1.5 1.5 0 0 1 3 0V14h11v-1.5a1.5 1.5 0 0 1 3 0V18h-17z", "M5.5 18v2M18.5 18v2"),
 'cat-carro': CARRO,
 'cat-saude': P("M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"),
 'cat-lazer': P("M6 10a2.5 2.5 0 0 1 2.6-3.5 3 3 0 0 1 5.6-.6A2.5 2.5 0 0 1 18 10", "M5.5 10h13l-1.6 10.5H7.1z", "M10 10.5l.5 9.5M14 10.5l-.5 9.5"),
 'cat-compras': P("M5.5 8h13l-1 12.5h-11z", "M9 10.5V7a3 3 0 0 1 6 0v3.5"),
 'cat-contas': P(REC, "M9 8h6M9 11.5h6M9 15h3"),
 'cat-educacao': P("M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5z", "M12 6.5c2-1.5 5-2 8.5-1.5v13c-3.5-.5-6.5 0-8.5 1.5z"),
 'cat-pessoal': [C(12, 8, 4), L("M4 21a8 8 0 0 1 16 0")],
 'cat-coracao': P(HEART),
 'cat-pet': [C(6, 10, 1.8), C(10, 6, 1.8), C(14, 6, 1.8), C(18, 10, 1.8), L("M8 17.5c0-2.5 1.8-5 4-5s4 2.5 4 5c0 1.8-1.6 2.5-4 2.5s-4-.7-4-2.5z")],
 'cat-viagem': [R(4, 8, 16, 12, 2.5)] + P("M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8", "M8.5 8v12M15.5 8v12"),
 'cat-tech': [R(6.5, 3, 11, 18, 2.5), L("M10.5 6h3M11 18h2")],
 'cat-assin': [R(3.5, 4.5, 17, 12.5, 2.5)] + P("M10.5 8.5v4.5l4-2.25z", "M8.5 20h7"),
 'cat-esporte': P("M6.5 7v10M17.5 7v10M3.5 10v4M20.5 10v4M6.5 12h11"),
 'presente': P("M4 11h16v10H4zM3 7.5h18V11H3zM12 7.5V21M12 7.5C10.4 5 7 4.6 7 6.4s3.2 1.1 5 1.1c1.8 0 5 .7 5-1.1S13.6 5 12 7.5z"),
 'outros': [C(8.5, 8.5, 4.5), R(12.5, 12.5, 8, 8, 2)],
 'ren-salario': P("M10.5 7.5C6.5 9 4.5 12.5 4.5 15.5c0 3 2.5 5 7.5 5s7.5-2 7.5-5c0-3-2-6.5-6-8z", "M9 3.5h6l-1.5 4h-3z", "M13.5 12.4c-.3-.6-.9-.9-1.6-.9-.9 0-1.6.5-1.6 1.2 0 1.6 3.3.8 3.3 2.5 0 .7-.7 1.2-1.7 1.2-.8 0-1.4-.4-1.7-1M12 10.5v.9M12 16.5v.9"),
 'ren-vale': P("M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4z", "M9 9v6M7.5 9v1.5a1.5 1.5 0 0 0 3 0V9M14 10.5h3M14 13.5h2"),
 'ren-cartao': [R(3, 5, 18, 14, 2.5), R(6, 8.5, 4.5, 3.5, 1), L("M6 15.5h3.5")],
 'ren-freela': [R(4, 4.5, 16, 11, 2)] + P("M3 19h18", "M10 8.5 8 10l2 1.5M14 8.5l2 1.5-2 1.5"),
 'ren-negocio': P("M4 9.5h16l-1.5-5h-13zM4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0", "M5.5 12v8h13v-8M10 20v-4.5h4V20"),
 'ren-aluguel': [L("M11.2 11.8 18.5 4.5M15.5 7.5l2 2M17.5 5.5l2 2"), C(8, 15, 4.5), C(8, 15, 1.5)],
 'ren-invest': '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
 'ren-bonus': P(STAR),
 'ren-pix': '<path d="M17 3l3.5 3.5L17 10M3.5 6.5h17M7 21l-3.5-3.5L7 14M20.5 17.5h-17"/>',
}
# segunda leva (extras.X, pelo nome): formas finas, ou OLD = o desenho antigo exato
F2 = {n: OLD for n in ['Voltar', 'Avançar', 'Abrir', 'Abrir (pílula)', 'Fechar', 'Gasto (saída)', 'Enviar', 'Entrada', 'Mais', 'Menos', 'Seta subindo',
  'Ordenar', 'Alça', 'Pausa', 'Tocar', 'Meta', 'Meta (solto)', 'Meta (aviso)', 'Proventos', 'Proventos (aviso)', 'Carteira', 'Tema', 'Claro', 'Escuro', 'Aplicar',
  'Microfone', 'Teclado', 'Importar', 'Importar extrato', 'Raio-X', 'Buscar', 'Buscar (solto)', 'Compartilhar', 'Conquista', 'Globo', 'Segurança', 'Vibração',
  'Termos', 'Documento', 'Sair', 'Excluir', 'Excluir (solto)', 'Cartão', 'Educação', 'Negócio', 'Configurações', 'Simular', 'Histórico', 'Expandir',
  'Seta (painel)', 'Buscar (painel)', 'Organizar', 'Alça (painel)']}
F2.update({
 'Cadeado': CADEADO, 'Saldo': CARTEIRA, 'Carro': CARRO,
 'Falar': P("M5 10v4M9 7v10M13 4.5v15M17 8v8"),
 'Câmera': [R(3, 7, 18, 13, 2.5)] + P("M8.5 7l1.3-2.2a1.5 1.5 0 0 1 1.3-.8h1.8a1.5 1.5 0 0 1 1.3.8L15.5 7") + [C(12, 13.5, 3.5)],
 'Baixar dados': [R(5, 3, 14, 18, 2.5), L("M12 7.5v7m0 0-3-3m3 3 3-3")],
 'Período': CAL_D, 'Calendário': CAL_D, 'Calendário do topo': CAL_D,
 'Contas a vencer': CAL + [L("M9.5 15l1.8 1.8 3.5-3.5")], 'Constância': CAL + [L("M9.5 15l1.8 1.8 3.5-3.5")],
 'Resumo': [R(3.5, 3.5, 17, 17, 2.5), L("M8 16v-4M12 16V8M16 16v-6")],
 'Recorde': P("M7 4h10v5a5 5 0 0 1-10 0z", "M7 6H5a2 2 0 0 0 0 4h2.2M17 6h2a2 2 0 0 1 0 4h-2.2M12 14v4M8.5 20.5h7"),
 'Limite': [L("M3.5 16.5a8.5 8.5 0 1 1 17 0"), L("M12 16.5l4-5"), C(12, 16.5, 1.2)],
 'Planejamento': [R(5, 4.5, 14, 16.5, 2.5), R(9, 3, 6, 3.5, 1), L("M8.5 11l1.5 1.5 2.5-2.5M8.5 16l1.5 1.5 2.5-2.5M14.5 12h1.5M14.5 17h1.5")],
 'Aparência': [L("M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.6-2.1-.5-1.3.3-2.4 1.7-2.4h2.2c1.7 0 3-1.3 3-3 0-5.3-3.8-9.5-8.5-9.5z"), C(8, 10.5, 1.1), C(11, 7.2, 1.1), C(15.2, 7.8, 1.1)],
 'Independência': P("M4.5 16.5a7.5 7.5 0 0 1 15 0", "M3 19.5h18", "M12 4v2M5.6 7.6l1.4 1.4M18.4 7.6 17 9"),
 'Imóvel': [R(5, 3.5, 14, 17, 2)] + P("M9 8h.01M15 8h.01M9 12h.01M15 12h.01", "M10.5 20.5V17h3v3.5"),
 'Filhos': [C(9, 8, 3.2), C(16.5, 10.5, 2.4)] + P("M3.5 20.5a5.5 5.5 0 0 1 11 0M13.5 20.5a3.5 3.5 0 0 1 7 0"),
})
novo = lambda v: v if isinstance(v, str) else ''.join(el(s) for s in v)
formas = lambda d: ["ic('%s')" % d, "'%s'" % d, '<svg viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % d]

def pares():  # (nome, desenho de agora no código, desenho fino)
    out = [(ICONS[k][0], svgd(k), novo(v)) for k, v in F1.items()]
    por_nome = {nm: (old, sh) for old, (nm, sh) in X.items()}
    for nm, v in F2.items():
        old, sh = por_nome[nm]; out.append((nm, ''.join(el(s) for s in sh), old if v == OLD else novo(v)))
    return out

def validar():
    st = json.load(open(os.path.join(D, 'icon-style.json'), encoding='utf-8')); p = os.path.join(D, 'fino.json')
    ics = [{"name": 'f%d' % i, "label": n, "shapes": (F1.get(k) if False else v)} for i, (n, v) in enumerate(
        [(ICONS[k][0], v) for k, v in F1.items() if not isinstance(v, str)] + [(n, v) for n, v in F2.items() if v != OLD])]
    json.dump({"package": {"name": "x"}, "framework": "svg", "style": st, "icons": ics}, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    r = subprocess.run([sys.executable, 'E:/skills/generate-icons/scripts/validate.py', p], capture_output=True, text=True); out = r.stdout + r.stderr
    for i in range(len(ics) - 1, -1, -1): out = out.replace("'f%d'" % i, "'%s'" % ics[i]['label'])
    print(out.strip()[-1500:])

def prancha(out):
    sv = lambda d: '<svg viewBox="0 0 24 24">%s</svg>' % d
    cards = ''.join('<div class="c"><div class="p"><i>%s</i><span>→</span><i class="n">%s</i></div><b>%s</b></div>' % (sv(a), sv(b), html.escape(n)) for n, a, b in pares())
    css = open(os.path.join(D, 'prancha.html'), encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><title>Ícones Cifrão: traço fino</title><style>%s</style><h1>Desenho novo, traço de antes</h1><p class="s">Esquerda: Inflado (no ar). Direita: a mesma ideia no traço fino original.</p><div class="g">%s</div><h2>Num cartão claro</h2><div class="claro">%s</div>' % (css, cards, ''.join('<i>%s</i>' % sv(b) for _, _, b in pares())))
    print('prancha:', out)

def app(root):
    fs = [f for d in ('src/app', 'src/comum', 'src/assistente', 'src/saas') for f in glob.glob(os.path.join(root, d, '*.js'))]
    tot = 0
    for f in fs:
        b = open(f, 'rb').read(); t = b.decode('utf-8'); t0 = t
        for _, a, c in pares():
            if a == c: continue
            for x, y in zip(formas(a), formas(c)): tot += t.count(x); t = t.replace(x, y)
        if t != t0: open(f, 'wb').write(t.encode('utf-8'))
    print('trocas:', tot)

if __name__ == '__main__':
    a = sys.argv[1]
    validar() if a == 'validar' else prancha(sys.argv[2]) if a == 'prancha' else app(sys.argv[2] if len(sys.argv) > 2 else os.path.abspath(os.path.join(D, '..', '..')))
