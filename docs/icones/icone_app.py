"""Gera um ícone alternativo do app (Android e iPhone) a partir de um PNG quadrado (ideal 1024 px, opaco).
Uso: python docs/icones/icone_app.py preto assets/img/icon-preto-512.png "#010101"
  - Android: mipmap-*/ic_launcher_<id>[_round|_foreground].png e mipmap-anydpi-v26/ic_launcher_<id>[_round].xml,
    no mesmo encaixe dos ícones de hoje (medido no ic_launcher do azul); a cor de fundo vai em values/ic_launcher_background.xml.
  - iPhone: Assets.xcassets/Icone<Id>.appiconset (1024 px).
Depois: activity-alias .Icone<Id> no AndroidManifest.xml e a entrada em BAS_ICONES (src/app/app.js)."""
import json, os, re, sys
from PIL import Image

ident, fonte, cor = sys.argv[1], sys.argv[2], sys.argv[3]
Id = ident[0].upper() + ident[1:]
raiz = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
res = os.path.join(raiz, 'android/app/src/main/res')
src = Image.open(fonte).convert('RGBA')

for pasta in sorted(os.listdir(res)):
    if not pasta.startswith('mipmap-') or pasta.endswith('v26'): continue
    for sufixo in ('', '_round', '_foreground'):
        modelo = Image.open(os.path.join(res, pasta, f'ic_launcher{sufixo}.png')).convert('RGBA')
        caixa = modelo.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        novo = Image.new('RGBA', modelo.size, (0, 0, 0, 0))
        pedaco = src.resize((caixa[2] - caixa[0], caixa[3] - caixa[1]), Image.LANCZOS)
        mascara = modelo.getchannel('A').crop(caixa)  # mesma forma (cantos, círculo) do ícone de hoje
        pedaco.putalpha(Image.composite(pedaco.getchannel('A'), Image.new('L', pedaco.size, 0), mascara))
        novo.paste(pedaco, caixa[:2])
        novo.save(os.path.join(res, pasta, f'ic_launcher_{ident}{sufixo}.png'))

for sufixo in ('', '_round'):
    with open(os.path.join(res, 'mipmap-anydpi-v26', f'ic_launcher_{ident}{sufixo}.xml'), 'w', encoding='utf-8') as f:
        f.write(f'''<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_{ident}_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_{ident}_foreground"/>
</adaptive-icon>
''')

cores = os.path.join(res, 'values/ic_launcher_background.xml')
txt = open(cores, encoding='utf-8').read()
linha = f'    <color name="ic_launcher_{ident}_background">{cor}</color>\n'
txt = re.sub(rf' *<color name="ic_launcher_{ident}_background">[^<]*</color>\n', '', txt).replace('</resources>', linha + '</resources>')
open(cores, 'w', encoding='utf-8').write(txt)

ios = os.path.join(raiz, f'ios/App/App/Assets.xcassets/Icone{Id}.appiconset')
os.makedirs(ios, exist_ok=True)
fundo = Image.new('RGBA', (1024, 1024), cor)
fundo.alpha_composite(src.resize((1024, 1024), Image.LANCZOS))
fundo.convert('RGB').save(os.path.join(ios, f'Icone{Id}-1024.png'))
json.dump({'images': [{'filename': f'Icone{Id}-1024.png', 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'}],
           'info': {'author': 'xcode', 'version': 1}}, open(os.path.join(ios, 'Contents.json'), 'w'), indent=2)
print('ok', ident)
