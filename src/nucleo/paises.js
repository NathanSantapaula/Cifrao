/* País de residência: código, código do telefone e o idioma do app que combina com ele. Os nomes vêm do próprio aparelho (Intl) e as bandeiras são o emoji. */
'use strict';
const PAISES = 'BR55 PT351 US1 ES34 AR54 AF93 ZA27 AL355 DE49 AD376 AO244 AG1268 SA966 DZ213 AM374 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BE32 BZ501 BJ229 BY375 BO591 BA387 BW267 BN673 BG359 BF226 BI257 BT975 CV238 CM237 KH855 CA1 QA974 KZ7 TD235 CL56 CN86 CY357 CO57 KM269 CG242 CD243 KP850 KR82 CI225 CR506 HR385 CU53 DK45 DJ253 DM1767 EG20 SV503 AE971 EC593 ER291 SK421 SI386 EE372 SZ268 ET251 FJ679 PH63 FI358 FR33 GA241 GM220 GH233 GE995 GD1473 GR30 GT502 GY592 GN224 GQ240 GW245 HT509 HN504 HK852 HU36 YE967 MH692 SB677 IN91 ID62 IR98 IQ964 IE353 IS354 IL972 IT39 JM1876 JP81 JO962 KI686 XK383 KW965 LA856 LS266 LV371 LB961 LR231 LY218 LI423 LT370 LU352 MO853 MK389 MG261 MY60 MW265 MV960 ML223 MT356 MA212 MU230 MR222 MX52 MM95 FM691 MZ258 MD373 MC377 MN976 ME382 NA264 NR674 NP977 NI505 NE227 NG234 NO47 NZ64 OM968 NL31 PW680 PS970 PA507 PG675 PK92 PY595 PE51 PL48 PR1787 KE254 KG996 GB44 CF236 CZ420 DO1809 RO40 RW250 RU7 WS685 SM378 LC1758 KN1869 ST239 VC1784 SC248 SN221 SL232 RS381 SG65 SY963 SO252 LK94 SD249 SS211 SE46 CH41 SR597 TH66 TW886 TJ992 TZ255 TL670 TG228 TO676 TT1868 TN216 TM993 TR90 TV688 UA380 UG256 UY598 UZ998 VU678 VA39 VE58 VN84 ZM260 ZW263'
  .split(' ').map((x) => [x.slice(0, 2), x.slice(2)]); // os cinco primeiros aparecem no alto da lista
const paisDdi = (c) => (PAISES.find((x) => x[0] === c) || PAISES[0])[1];
const paisNome = (c) => { try { return new Intl.DisplayNames([idiomaAtual() === 'pt' ? 'pt-BR' : idiomaAtual()], { type: 'region' }).of(c); } catch (e) { return c; } };
const paisBandeira = (c) => (/Windows/.test(navigator.userAgent) ? '' : String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0)))); // o Windows não desenha bandeiras
const paisIdioma = (c) => (/^(BR|PT|AO|MZ|CV|GW|ST|TL)$/.test(c) ? 'pt' : /^(ES|AR|MX|CO|CL|PE|UY|PY|BO|EC|VE|CR|PA|GT|HN|SV|NI|DO|CU|GQ|PR)$/.test(c) ? 'es' : 'en');
const paisDaqui = () => { const m = /-([A-Z]{2})\b/.exec(navigator.language || ''); return m && PAISES.some((x) => x[0] === m[1]) ? m[1] : 'BR'; }; // palpite pelo aparelho
// lista para um <select>: os mais comuns e depois todos em ordem; `rotulo(código, ddi)` escreve cada linha
function paisOpcoes(rotulo) {
  const op = ([c, d]) => `<option value="${c}">${esc(`${paisBandeira(c)} ${rotulo(c, d)}`.trim())}</option>`, nome = new Map(PAISES.map((x) => [x[0], paisNome(x[0])]));
  return `<optgroup label="Mais comuns">${PAISES.slice(0, 5).map(op).join('')}</optgroup><optgroup label="Todos os países">${PAISES.slice(5).sort((a, b) => nome.get(a[0]).localeCompare(nome.get(b[0]))).map(op).join('')}</optgroup>`;
}
