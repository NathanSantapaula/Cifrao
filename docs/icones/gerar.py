# Fonte dos ícones do Cifrão no formato da skill generate-icons (E:\skills\generate-icons).
# Escreve icon-style.json e icons.json; depois: validate.py e aplicar.py (leva os paths para o app).
# Visão geral = casa; categoria Casa = sofá; Pessoal = pessoa (busto); Conta = pessoa no avatar redondo; Rendas = seta descendo sobre a linha (como o antigo); Rendimentos = seta subindo (pedidos do dono, 2026-11-30).
# Linguagem "Inflado" (escolhida em 2026-11-30): formas gordinhas e redondas, como vidro soprado, com metáforas próprias.
# Dois tons: "line" (traço, identifica o ícone sozinho) e "glass" (corpo em vidro esculpido: gradiente de cima para baixo).
import json, os
D = os.path.dirname(os.path.abspath(__file__))
L = lambda d: {"type": "path", "d": d}
G = lambda s: dict(s, tone="glass", paint="fill")
C = lambda cx, cy, r: {"type": "circle", "cx": cx, "cy": cy, "r": r}
R = lambda x, y, w, h, rx: {"type": "rect", "x": x, "y": y, "width": w, "height": h, "rx": rx}
DOT = lambda cx, cy, r: {"type": "circle", "cx": cx, "cy": cy, "r": r, "paint": "fill"}
B = lambda s: [G(s), s]  # peça de vidro com contorno
P = lambda d: B(L(d))

CHAT = "M12 3.5c4.7 0 8.5 3.2 8.5 7.3s-3.8 7.2-8.5 7.2c-1 0-2-.1-2.9-.4L5 19.5l.9-3.6c-1.5-1.3-2.4-3.1-2.4-5.1C3.5 6.7 7.3 3.5 12 3.5z"
PEN = "M4 20v-3.5L15.5 5a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L7.5 20z"
TEL = "M6.5 3.5h2.2l1.6 4.2-2 1.4a11 11 0 0 0 6.6 6.6l1.4-2 4.2 1.6v2.2a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"
HEART = "M12 20.5C5.5 15.2 3 11.6 3 8.4A4.4 4.4 0 0 1 7.4 4c1.9 0 3.6 1.1 4.6 2.7C13 5.1 14.7 4 16.6 4A4.4 4.4 0 0 1 21 8.4c0 3.2-2.5 6.8-9 12.1z"
PLUS = "M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z"
TICKET = "M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"
STAR = "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"
REC = "M6 3.5h12v17l-2.4-1.5-2.4 1.5-1.2-.8-1.2.8-2.4-1.5L6 20.5z"
DOLAR = "M14.6 9.4c-.4-.8-1.4-1.3-2.6-1.3-1.5 0-2.5.8-2.5 1.8 0 2.6 5.2 1.3 5.2 4 0 1.1-1.1 1.9-2.7 1.9-1.3 0-2.3-.6-2.7-1.5M12 6.5v1.6M12 15.9v1.6"
GIFT = B(R(4.5, 11, 15, 9.5, 2.5)) + B(R(3.5, 7.5, 17, 4, 2)) + [L("M12 7.5v13")] + P("M12 7.5C10.5 4.5 7.5 4 7.5 6s3 1.5 4.5 1.5z") + P("M12 7.5c1.5-3 4.5-3.5 4.5-1.5s-3 1.5-4.5 1.5z")
OUTROS = B(C(8.5, 8.5, 4.5)) + B(R(12.5, 12.5, 8, 8, 3))

ICONS = {
 # navegação e telas (objeto I em src/comum/ui.js)
 "geral": ("Visão geral", "nav", P("M4 11.2c0-.8.4-1.5 1-2l5.5-4.3a2.4 2.4 0 0 1 3 0L19 9.2c.6.5 1 1.2 1 2V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18z") + [R(10, 14, 4, 6.5, 2)]),
 "rendas": ("Rendas", "nav", [L("M12 3.5v8")] + P("M7.5 10.5h9L12 15.5z") + B(R(4, 18, 16, 2.5, 1.25))),
 "despesas": ("Despesas", "nav", B(R(3.5, 7, 17, 13.5, 4)) + B(R(13.5, 11.5, 7, 5, 2.5)) + [L("M6.5 7l8-3a1.5 1.5 0 0 1 2 1.4V7")]),
 "inv": ("Investimentos", "nav", B(R(3.5, 13, 4.6, 7.5, 2.3)) + B(R(9.7, 9, 4.6, 11.5, 2.3)) + B(R(15.9, 4, 4.6, 16.5, 2.3))),
 "pro": ("Proventos", "nav", B(C(12, 12, 8.5)) + [L(DOLAR)]),
 "cart": ("Carteira", "nav", P("M11 4.6A7.5 7.5 0 1 0 19.4 13H11z") + P("M13.5 3.2A7.5 7.5 0 0 1 20.8 10.5H13.5z")),
 "clientes": ("Clientes", "nav", [C(16, 7.5, 3), L("M15 13.3c3-.4 5.5 1.6 6 5.2")] + B(C(9, 8.5, 3.8)) + P("M3 20.5a6 6 0 0 1 12 0z")),
 "relatorio": ("Relatório", "nav", B(R(5, 3, 14, 18, 4)) + [L("M8.5 7.5h5M9 17v-3M12 17v-6M15 17v-4.5")]),
 "mais": ("Mais", "nav", [DOT(5.5, 12, 1.7), DOT(12, 12, 1.7), DOT(18.5, 12, 1.7)]),
 "chat": ("Conversa", "nav", P(CHAT) + [DOT(8.5, 10.8, 1.1), DOT(12, 10.8, 1.1), DOT(15.5, 10.8, 1.1)]),
 "lock": ("Cadeado", "nav", [L("M8 10V7.5a4 4 0 0 1 8 0V10")] + B(R(4.5, 10, 15, 11, 4)) + [DOT(12, 14.4, 1.5), L("M12 15v2.5")]),
 "user": ("Conta", "nav", B(C(12, 12, 9)) + [C(12, 10, 3), L("M6.6 18.4c1.2-2 3-3 5.4-3s4.2 1 5.4 3")]),
 "edit": ("Editar", "nav", P(PEN) + [L("M13.5 7l3.5 3.5")]),
 "mail": ("E-mail", "nav", B(R(3, 5.5, 18, 13, 4)) + [L("M6 9l6 4 6-4")]),
 "tel": ("Telefone", "nav", P(TEL)),
 # categorias de gasto (BAS_CAT_IC)
 "cat-comida": ("Comida", "gasto", P("M4.5 10C4.5 6.5 8 4 12 4s7.5 2.5 7.5 6z") + [R(3.5, 12, 17, 2.8, 1.4)] + P("M4.5 16.8h15v1.2a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z")),
 "cat-mercado": ("Mercado", "gasto", [L("M3 4h1.5a1 1 0 0 1 1 .8l.5 1.7")] + P("M5.5 6.5h14a1 1 0 0 1 1 1.2l-1.3 5.6a2 2 0 0 1-2 1.7H8.2a2 2 0 0 1-2-1.6z") + B(C(9, 19, 1.8)) + B(C(16.5, 19, 1.8))),
 "cat-casa": ("Casa", "gasto", B(R(5, 6, 14, 8, 3)) + B(R(3, 10, 4, 8.5, 2)) + B(R(17, 10, 4, 8.5, 2)) + B(R(7, 13, 10, 4.5, 1.5)) + [L("M5 18.5v2M19 18.5v2")]),
 "cat-carro": ("Transporte", "gasto", P("M3.5 16v-2.5a3 3 0 0 1 3-3h.4l2-3.3A2.5 2.5 0 0 1 11 6h2.8a2.5 2.5 0 0 1 2.1 1.2l2 3.3h.6a2 2 0 0 1 2 2V16z") + B(C(7.5, 17, 2.6)) + B(C(16.5, 17, 2.6))),
 "cat-saude": ("Saúde", "gasto", P(PLUS)),
 "cat-lazer": ("Lazer", "gasto", B(C(8.5, 8.5, 2.6)) + B(C(15.5, 8.5, 2.6)) + B(C(12, 6.8, 3)) + P("M5.5 10h13l-1.6 10.5H7.1z") + [L("M12 11v9")]),
 "cat-compras": ("Compras", "gasto", P("M5 8.5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1l-.8 10.3a2 2 0 0 1-2 1.7H7.8a2 2 0 0 1-2-1.7z") + [L("M9 10V7a3 3 0 0 1 6 0v3")]),
 "cat-contas": ("Contas", "gasto", P(REC) + [L("M9 8h6M9 11.5h6M9 15h3")]),
 "cat-educacao": ("Educação", "gasto", P("M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5z") + P("M12 6.5c2-1.5 5-2 8.5-1.5v13c-3.5-.5-6.5 0-8.5 1.5z")),
 "cat-pessoal": ("Pessoal", "gasto", B(C(12, 8, 4)) + P("M4.5 20.5c.6-3.8 3.6-6 7.5-6s6.9 2.2 7.5 6z")),
 "cat-coracao": ("Relacionamento", "gasto", P(HEART) + [L("M7 7.3a2.5 2.5 0 0 1 2-1.2")]),
 "cat-pet": ("Pets", "gasto", B(C(5.5, 10.5, 2)) + B(C(9.5, 6, 2)) + B(C(14.5, 6, 2)) + B(C(18.5, 10.5, 2)) + P("M7 17.5c0-2.9 2.2-5.8 5-5.8s5 2.9 5 5.8c0 2-2 2.7-5 2.7s-5-.7-5-2.7z")),
 "cat-viagem": ("Viagem", "gasto", [L("M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2")] + B(R(4, 7.5, 16, 13, 4)) + [L("M4 12.5h16M9.5 12.5v2M14.5 12.5v2")]),
 "cat-tech": ("Tecnologia", "gasto", B(R(6.5, 3, 11, 18, 3.5)) + [L("M10.5 6h3"), DOT(12, 17.5, 1)]),
 "cat-assin": ("Assinaturas", "gasto", B(R(3.5, 4.5, 17, 12.5, 4)) + P("M10.5 8.5v4.5l4-2.25z") + [L("M8.5 20.5h7")]),
 "cat-esporte": ("Esporte", "gasto", B(R(4.5, 7, 4, 10, 2)) + B(R(15.5, 7, 4, 10, 2)) + [L("M3.2 10.5v3M20.8 10.5v3M8.5 12h7")]),
 "presente": ("Presente", "gasto", GIFT),
 "outros": ("Outros", "gasto", OUTROS),
 # fontes de entrada (BAS_REN_IC)
 "ren-salario": ("Salário", "entrada", P("M10.5 7.5C6.5 9 4.5 12.5 4.5 15.5c0 3 2.5 5 7.5 5s7.5-2 7.5-5c0-3-2-6.5-6-8z") + P("M9 3.5h6l-1.5 4h-3z") + [L("M13.5 12.4c-.3-.6-.9-.9-1.6-.9-.9 0-1.6.5-1.6 1.2 0 1.6 3.3.8 3.3 2.5 0 .7-.7 1.2-1.7 1.2-.8 0-1.4-.4-1.7-1M12 10.5v.9M12 16.5v.9")]),
 "ren-vale": ("Vale-refeição", "entrada", P(TICKET) + [L("M9 9v6M7.5 9v1.5a1.5 1.5 0 0 0 3 0V9M14 10.5h3M14 13.5h2")]),
 "ren-cartao": ("Benefício", "entrada", B(R(3, 5, 18, 14, 4)) + B(R(6, 8.5, 4.5, 3.5, 1.2)) + [L("M6 15.5h3.5")]),
 "ren-freela": ("Freela", "entrada", B(R(4, 4.5, 16, 11, 3)) + [L("M3 19h18M10 8.5 8 10l2 1.5M14 8.5l2 1.5-2 1.5")]),
 "ren-negocio": ("Negócio", "entrada", B(R(5.5, 11, 13, 9.5, 2)) + P("M4 9.5 5.3 5.2A1.5 1.5 0 0 1 6.7 4h10.6a1.5 1.5 0 0 1 1.4 1.2L20 9.5a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 9.5z") + [L("M10 20.5v-4h4v4")]),
 "ren-aluguel": ("Aluguel", "entrada", [L("M11.2 11.8 18.5 4.5M15.5 7.5l2 2M17.5 5.5l2 2")] + B(C(8, 15, 4.5)) + [C(8, 15, 1.5)]),
 "ren-invest": ("Rendimentos", "entrada", [G(L("M3.5 16l5.5-5.5 4 4 7-7v13H3.5z")), L("M3.5 16l5.5-5.5 4 4 7.5-7.5M15 7h5v5")]),
 "ren-bonus": ("Bônus", "entrada", P(STAR)),
 "ren-pix": ("Transferência", "entrada", [L("M4 8.5h10")] + P("M13.5 5 18.5 8.5 13.5 12z") + [L("M20 15.5H10")] + P("M10.5 12 5.5 15.5l5 3.5z")),
}
style = {"name": "cifrao-inflado", "grid": 24, "live": 20, "paint": "stroke", "prefix": "cf",
 "stroke": {"width": 1.8, "linecap": "round", "linejoin": "round"}, "radius": {"outer": 4, "inner": 2},
 "tones": {"line": {"fallbackOpacity": 1}, "glass": {"fallbackOpacity": 0.45}},
 "palette": {"light": {"default": {"line": "#0B1A66", "glass": "#C9D1FF"}, "active": {"line": {"hex": "#1F3BFF", "token": "--accent"}, "glass": "#C9D1FF"}},
             "dark": {"default": {"line": "#FFFFFF", "glass": "#3A4FCC"}}},
 "sizes": [16, 20, 24], "darkMode": "both", "darkSelector": ["[data-theme=\"dark\"]"],
 "context": {"font": "-apple-system, Inter, sans-serif", "radius": 14, "brand": "#1F3BFF", "onBrand": "#FFFFFF",
   "surface": "#FFFFFF", "sidebar": "#F4F6FF", "text": "#0B1A66", "border": "#E3E7F7",
   "surfaceDark": "#0A1450", "sidebarDark": "#0E1C6E", "textDark": "#FFFFFF", "borderDark": "#22308A"},
 "rationale": [{"decision": "linguagem Inflado", "because": "escolha do dono entre 4 desenhos", "source": "docs/icones/desenhos.html"},
   {"decision": "acabamento vidro esculpido (máscara em gradiente sobre currentColor)", "because": "escolha do dono entre 5 estilos; vidro é marca", "source": "docs/icones/estilos.html"},
   {"decision": "traço 1.8, pontas redondas", "because": "igual ao app hoje", "source": "src/app/app.css:15"}]}
if __name__ == "__main__":
    json.dump(style, open(os.path.join(D, "icon-style.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"package": {"name": "cifrao-icones", "version": "2.0.0"}, "framework": "svg", "style": "./icon-style.json",
      "icons": [{"name": k, "label": v[0], "group": v[1], "shapes": v[2]} for k, v in ICONS.items()]},
      open(os.path.join(D, "icons.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(ICONS), "ícones")
