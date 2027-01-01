/* Cifrão, o mascote do Cifrão. Um modelo de pose (posição, giro, olhar, piscada, achatamento)
   interpolado por quadros-chave, com um controlador de atenção que respira, olha em volta e pisca.
   SVG puro: corpo preto/creme, olhos recortados, sem braços nem pernas (cartilha). */
(() => {
'use strict';
const REPOUSO = {
  x: 0, y: 0, rotation: 0, yaw: 0, pitch: 0, scaleX: 1, scaleY: 1,
  gazeX: 0, gazeY: 0, leftWink: 0, rightWink: 0, leftEyeSmile: 0, rightEyeSmile: 0,
  eyeScaleX: 1, leftEyeScaleY: 1, rightEyeScaleY: 1, eyeSpacing: 1, eyeTilt: 0,
  marcas: 0, duvida: 0, dot: 0, skew: 0, brilho: 0, alca: 0,
  // canais novos: pálpebra (+ bravo, − triste) e efeitos que nascem do corpo
  lid: 0, lagrima: 0, coracoes: 0, zzz: 0, suor: 0, raiva: 0, notas: 0, exclama: 0, moedas: 0, pontos: 0, areia: 0,
};
let RELOGIO = 0, LENTO = 1; // relógio dos efeitos e câmera lenta do laboratório
const FOCO = { ...REPOUSO, x: -.022, y: -.022, rotation: -.08, yaw: -.18, pitch: -.05, gazeX: -.04, gazeY: .05, scaleY: 1.03, eyeScaleX: 1.2, leftEyeScaleY: .78, rightEyeScaleY: .9, eyeTilt: -.06 };
const DURACAO = { notice: 1160, focus: 960, acknowledge: 700, hop: 960, wink: 900, proud: 1120, milestone: 1760, 'glance-left': 1580, 'glance-right': 1580, spin: 1800, flip: 1880, sonolento: 2400, confuso: 1700, irritado: 1300, erro: 1500, gelatina: 1100, cocegas: 1200, timido: 1500, espreguica: 1900, danca: 1800, espirro: 1500, soluco: 1400, derrete: 1700, segue: 2000, brilha: 1600, tonto: 2200, destranca: 1750, sobe: 1500, lanca: 1700, soma: 1300 };
const K = {
  'glance-left': [
    { at: 0, pose: {} },
    { at: 160, pose: { gazeX: -.055, gazeY: -.012, eyeScaleX: 1.1, leftEyeScaleY: .88, rightEyeScaleY: 1.05 } },
    { at: 400, pose: { yaw: -.62, x: -.016, rotation: -.055, gazeX: -.035, gazeY: -.014, eyeScaleX: 1.12, leftEyeScaleY: .84, rightEyeScaleY: 1.04 } },
    { at: 810, pose: { yaw: -.58, pitch: -.08, x: -.013, rotation: -.04, gazeX: -.044, gazeY: -.025, eyeScaleX: 1.16, leftEyeScaleY: .9, rightEyeScaleY: 1.1 } },
    { at: 1000, pose: { yaw: -.46, x: -.01, gazeX: .022, gazeY: .005, eyeScaleX: 1.1, leftEyeScaleY: .92, rightEyeScaleY: .96 } },
    { at: 1270, pose: { yaw: .07, rotation: .025, gazeX: .009 } },
    { at: 1580, pose: {} },
  ],
  spin: [
    { at: 0, pose: {} },
    { at: 200, pose: { yaw: -.3, x: -.024, y: .018, rotation: -.065, scaleX: 1.07, scaleY: .9, gazeX: -.045, leftEyeScaleY: .76, rightEyeScaleY: .88 } },
    { at: 400, pose: { yaw: Math.PI * .36, y: -.046, rotation: .035, scaleX: .98, scaleY: 1.05, gazeX: .035, eyeScaleX: 1.22 } },
    { at: 690, pose: { yaw: Math.PI, y: -.063, scaleX: 1.025, scaleY: .99 } },
    { at: 980, pose: { yaw: Math.PI * 1.7, y: -.04, rotation: .035, scaleX: .99, scaleY: 1.025, gazeX: -.025 } },
    { at: 1220, pose: { yaw: Math.PI * 2 + .13, y: .015, rotation: .07, scaleX: 1.07, scaleY: .92, gazeX: .014, eyeScaleX: 1.2, leftEyeScaleY: .84, rightEyeScaleY: .84 } },
    { at: 1450, pose: { yaw: Math.PI * 2, y: -.018, rotation: -.035, rightWink: 1, eyeScaleX: 1.16 } },
    { at: 1800, pose: { yaw: Math.PI * 2 } },
  ],
  flip: [
    { at: 0, pose: {} },
    { at: 210, pose: { pitch: -.24, y: .026, scaleX: 1.1, scaleY: .84, gazeY: .03, leftEyeScaleY: .62, rightEyeScaleY: .62 } },
    { at: 410, pose: { pitch: Math.PI * .35, y: -.068, scaleX: .94, scaleY: 1.09, gazeY: -.035, eyeScaleX: 1.3 } },
    { at: 710, pose: { pitch: Math.PI, y: -.1, rotation: .04 } },
    { at: 1020, pose: { pitch: Math.PI * 1.7, y: -.055, scaleX: .98, scaleY: 1.04, gazeY: .018 } },
    { at: 1260, pose: { pitch: Math.PI * 2 + .12, y: .026, scaleX: 1.12, scaleY: .84, leftEyeScaleY: .57, rightEyeScaleY: .57 } },
    { at: 1480, pose: { pitch: Math.PI * 2 - .035, y: -.027, scaleX: .98, scaleY: 1.035, eyeScaleX: 1.2, gazeY: -.012 } },
    { at: 1660, pose: { pitch: Math.PI * 2, y: .006, scaleX: 1.02, scaleY: .98 } },
    { at: 1880, pose: { pitch: Math.PI * 2 } },
  ],
  // Surpreso: olha de lado, percebe, salta com os olhos arregalados e as marcas "//".
  notice: [
    { at: 0, pose: {} },
    { at: 170, pose: { x: -.022, rotation: -.09, gazeX: -.046, gazeY: -.008, eyeScaleX: .95, leftEyeScaleY: .83, rightEyeScaleY: .83, eyeTilt: -.05 } },
    { at: 370, pose: { x: -.026, rotation: -.11, gazeX: -.05, gazeY: -.012, eyeScaleX: .95, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeTilt: -.05 } },
    { at: 470, pose: { x: .022, y: -.055, rotation: .1, scaleX: .97, scaleY: 1.06, gazeX: .005, gazeY: -.018, eyeScaleX: 1.95, leftEyeScaleY: .89, rightEyeScaleY: .89, eyeSpacing: 1.03, marcas: 1 } },
    { at: 660, pose: { x: .012, y: -.035, rotation: .06, scaleX: 1.02, scaleY: 1.02, gazeY: -.008, eyeScaleX: 1.88, leftEyeScaleY: .87, rightEyeScaleY: .87, eyeSpacing: 1.03, marcas: 1 } },
    { at: 870, pose: { y: .012, scaleX: 1.04, scaleY: .95, eyeScaleX: 1.12, leftEyeScaleY: .92, rightEyeScaleY: .92 } },
    { at: 1160, pose: {} },
  ],
  focus: [
    { at: 0, pose: {} },
    { at: 180, pose: { x: -.018, y: -.018, rotation: -.07, gazeX: -.038, gazeY: .04, yaw: -.09, pitch: -.025, scaleY: 1.03, eyeScaleX: 1.08, leftEyeScaleY: .86, rightEyeScaleY: .86 } },
    { at: 370, pose: { x: -.025, y: -.027, rotation: -.1, gazeX: -.043, gazeY: .05, yaw: -.2, pitch: -.06, scaleY: 1.04, eyeScaleX: 1.2, leftEyeScaleY: .78, rightEyeScaleY: .9, eyeTilt: -.06 } },
    { at: 570, pose: FOCO }, { at: 960, pose: FOCO },
  ],
  acknowledge: [
    { at: 0, pose: {} },
    { at: 110, pose: { y: -.018, scaleY: 1.04, gazeY: -.014, eyeScaleX: 1.15 } },
    { at: 245, pose: { y: .025, rotation: -.035, scaleX: 1.07, scaleY: .88, gazeY: .032, leftEyeScaleY: .68, rightEyeScaleY: .68 } },
    { at: 370, pose: { y: -.033, rotation: .035, scaleX: .97, scaleY: 1.05, gazeY: -.017, eyeScaleX: 1.17, leftEyeScaleY: .91, rightEyeScaleY: .91 } },
    { at: 500, pose: { y: .009, scaleX: 1.03, scaleY: .97 } },
    { at: 700, pose: {} },
  ],
  // Animado / Bounce: agacha, salta e aterrissa com squash & stretch.
  hop: [
    { at: 0, pose: {} },
    { at: 160, pose: { y: .02, scaleX: 1.1, scaleY: .86, gazeY: .022, leftEyeScaleY: .65, rightEyeScaleY: .65 } },
    { at: 275, pose: { x: -.009, y: -.075, rotation: -.06, scaleX: .94, scaleY: 1.09, gazeY: -.026, eyeScaleX: 1.45, leftEyeScaleY: .91, rightEyeScaleY: .91 } },
    { at: 405, pose: { x: .008, y: -.1, rotation: .13, scaleX: 1.04, scaleY: .97, gazeY: -.012, eyeScaleX: 1.4, leftEyeScaleY: .9, rightEyeScaleY: .9 } },
    { at: 550, pose: { x: .012, y: -.03, rotation: .07, scaleX: .97, scaleY: 1.04, gazeY: .024 } },
    { at: 640, pose: { y: .022, rotation: -.035, scaleX: 1.1, scaleY: .86, leftEyeScaleY: .56, rightEyeScaleY: .56 } },
    { at: 770, pose: { y: -.028, scaleX: .98, scaleY: 1.03 } },
    { at: 960, pose: {} },
  ],
  wink: [
    { at: 0, pose: {} },
    { at: 170, pose: { x: -.018, y: .006, rotation: -.09, scaleX: 1.04, scaleY: .95, gazeX: -.015, eyeScaleX: 1.08 } },
    { at: 330, pose: { x: .027, y: -.04, rotation: .16, scaleX: 1.02, scaleY: 1.03, gazeX: .018, rightWink: 1, eyeScaleX: 1.2, leftEyeScaleY: .9, eyeTilt: .07 } },
    { at: 485, pose: { x: .025, y: -.03, rotation: .14, gazeX: .016, rightWink: 1, eyeScaleX: 1.18, leftEyeScaleY: .9, eyeTilt: .06 } },
    { at: 645, pose: { x: -.007, y: .01, rotation: -.035, scaleY: .97 } },
    { at: 900, pose: {} },
  ],
  // Confiante: peito estufado, olhos semicerrados sorrindo.
  proud: [
    { at: 0, pose: {} },
    { at: 170, pose: { y: .019, rotation: -.05, scaleX: 1.07, scaleY: .91, gazeY: .022, leftEyeScaleY: .8, rightEyeScaleY: .8 } },
    { at: 355, pose: { x: -.015, y: -.057, rotation: -.12, scaleX: 1.07, scaleY: 1.05, gazeX: .015, gazeY: -.03, eyeScaleX: 1.23, leftEyeScaleY: .74, rightEyeScaleY: .74, eyeTilt: -.055, leftEyeSmile: .6, rightEyeSmile: .6 } },
    { at: 680, pose: { x: -.015, y: -.047, rotation: -.1, scaleX: 1.06, scaleY: 1.04, gazeX: .015, gazeY: -.025, eyeScaleX: 1.23, leftEyeScaleY: .74, rightEyeScaleY: .74, eyeTilt: -.04, leftEyeSmile: .6, rightEyeSmile: .6 } },
    { at: 890, pose: { y: .012, rotation: .035, scaleX: 1.03, scaleY: .96 } },
    { at: 1120, pose: {} },
  ],
  // Comemorando: preparação, salto com marcas, aterrissagem e piscadela de "conseguimos".
  milestone: [
    { at: 0, pose: {} },
    { at: 190, pose: { y: .022, rotation: -.04, scaleX: 1.1, scaleY: .84, gazeY: .025, leftEyeScaleY: .58, rightEyeScaleY: .58 } },
    { at: 335, pose: { x: -.016, y: -.072, rotation: -.12, scaleX: .95, scaleY: 1.09, gazeY: -.03, eyeScaleX: 1.65, leftEyeScaleY: .91, rightEyeScaleY: .91, marcas: 1 } },
    { at: 480, pose: { x: .009, y: -.1, rotation: .15, scaleX: 1.06, gazeY: -.015, eyeScaleX: 1.48, leftEyeScaleY: .88, rightEyeScaleY: .88, marcas: 1, leftEyeSmile: .8, rightEyeSmile: .8 } },
    { at: 660, pose: { x: .015, y: -.075, rotation: .1, scaleX: 1.09, scaleY: 1.02, eyeScaleX: 1.36, leftEyeScaleY: .8, rightEyeScaleY: .8, marcas: 1, leftEyeSmile: .8, rightEyeSmile: .8 } },
    { at: 830, pose: { y: .023, rotation: -.055, scaleX: 1.1, scaleY: .85, gazeY: .015, leftEyeScaleY: .55, rightEyeScaleY: .55 } },
    { at: 1050, pose: { x: -.02, y: -.054, rotation: -.14, scaleX: 1.07, scaleY: 1.05, gazeY: -.025, gazeX: .018, eyeScaleX: 1.28, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeTilt: -.055 } },
    { at: 1160, pose: { x: -.018, y: -.049, rotation: -.12, scaleX: 1.06, scaleY: 1.04, gazeY: -.02, gazeX: .018, rightWink: 1, eyeScaleX: 1.28, leftEyeScaleY: .85, eyeTilt: -.04 } },
    { at: 1320, pose: { x: -.016, y: -.043, rotation: -.1, scaleX: 1.05, scaleY: 1.03, gazeY: -.016, gazeX: .015, rightWink: 1, eyeScaleX: 1.23, leftEyeScaleY: .85, eyeTilt: -.04 } },
    { at: 1510, pose: { y: .012, rotation: .04, scaleX: 1.04, scaleY: .95 } },
    { at: 1760, pose: {} },
  ],
  // Sonolento / Descansando: afunda, olhos quase fechados, cabeça pende e volta.
  sonolento: [
    { at: 0, pose: {} },
    { at: 500, pose: { y: .02, scaleY: .96, scaleX: 1.03, rotation: .06, pitch: .1, gazeY: .05, leftEyeScaleY: .35, rightEyeScaleY: .4, eyeScaleX: 1.1 } },
    { at: 1300, pose: { y: .028, scaleY: .95, scaleX: 1.04, rotation: .1, pitch: .14, gazeY: .06, leftEyeScaleY: .22, rightEyeScaleY: .3, eyeScaleX: 1.1 } },
    { at: 1650, pose: { y: -.02, scaleY: 1.04, rotation: -.03, eyeScaleX: 1.5, leftEyeScaleY: 1.05, rightEyeScaleY: 1.05 } },
    { at: 2400, pose: {} },
  ],
  // Confuso / Desorientado: inclina, olhos desiguais, interrogação.
  confuso: [
    { at: 0, pose: {} },
    { at: 250, pose: { rotation: .12, yaw: .2, gazeX: .03, gazeY: -.03, leftEyeScaleY: 1.1, rightEyeScaleY: .6, eyeTilt: .1, duvida: 1 } },
    { at: 800, pose: { rotation: .14, yaw: .25, gazeX: -.03, gazeY: -.02, leftEyeScaleY: 1.12, rightEyeScaleY: .55, eyeTilt: .12, duvida: 1 } },
    { at: 1250, pose: { rotation: -.08, yaw: -.15, gazeX: .02, leftEyeScaleY: .9, rightEyeScaleY: 1.05, eyeTilt: -.05, duvida: .6 } },
    { at: 1700, pose: {} },
  ],
  // Irritado: olhos achatados, tremor curto e um sopro (achata).
  irritado: [
    { at: 0, pose: {} },
    { at: 200, pose: { leftEyeScaleY: .42, rightEyeScaleY: .42, eyeTilt: .13, eyeScaleX: 1.2, gazeY: .01, scaleY: .98 } },
    { at: 330, pose: { x: -.012, leftEyeScaleY: .4, rightEyeScaleY: .4, eyeTilt: .13, eyeScaleX: 1.2, scaleY: .98 } },
    { at: 460, pose: { x: .012, leftEyeScaleY: .4, rightEyeScaleY: .4, eyeTilt: .13, eyeScaleX: 1.2, scaleY: .98 } },
    { at: 590, pose: { x: -.008, leftEyeScaleY: .4, rightEyeScaleY: .4, eyeTilt: .13, eyeScaleX: 1.2, scaleY: .98 } },
    { at: 900, pose: { leftEyeScaleY: .45, rightEyeScaleY: .45, eyeTilt: .1, scaleY: .94, scaleX: 1.05, y: .02 } },
    { at: 1300, pose: {} },
  ],
  // Error: algo deu errado. Sobressalto, confusão e "?".
  erro: [
    { at: 0, pose: {} },
    { at: 150, pose: { y: -.04, scaleY: 1.06, scaleX: .96, eyeScaleX: 1.6, leftEyeScaleY: 1.1, rightEyeScaleY: 1.1, marcas: 1 } },
    { at: 450, pose: { rotation: .12, yaw: .2, gazeX: .03, leftEyeScaleY: 1.1, rightEyeScaleY: .6, eyeTilt: .1, duvida: 1 } },
    { at: 1000, pose: { rotation: -.1, yaw: -.2, gazeX: -.03, leftEyeScaleY: .6, rightEyeScaleY: 1.1, eyeTilt: -.1, duvida: 1 } },
    { at: 1500, pose: {} },
  ],
};
K['glance-right'] = K['glance-left'].map(({ at, pose }) => {
  const p = { ...pose };
  for (const k of ['yaw', 'x', 'rotation', 'gazeX']) if (k in p) p[k] = -p[k];
  if ('leftEyeScaleY' in p || 'rightEyeScaleY' in p) [p.leftEyeScaleY, p.rightEyeScaleY] = [p.rightEyeScaleY ?? 1, p.leftEyeScaleY ?? 1];
  return { at, pose: p };
});
// Novas reações: forma que balança, cócegas, timidez, espreguiçar, brilhar, dançar, espirrar, soluçar, derreter, seguir algo com os olhos e ficar tonto.
const RISO = { leftEyeSmile: 1, rightEyeSmile: 1, leftEyeScaleY: .62, rightEyeScaleY: .62, eyeScaleX: 1.15 };
Object.assign(K, {
  gelatina: [
    { at: 0, pose: {} },
    { at: 120, pose: { y: .02, scaleX: 1.1, scaleY: .88, leftEyeScaleY: .7, rightEyeScaleY: .7 } },
    { at: 260, pose: { y: -.02, skew: .22, scaleX: .95, scaleY: 1.06, eyeScaleX: 1.2, leftEyeSmile: .5, rightEyeSmile: .5 } },
    { at: 400, pose: { skew: -.17, scaleX: 1.05, scaleY: .95, leftEyeSmile: .5, rightEyeSmile: .5 } },
    { at: 540, pose: { skew: .11, scaleY: 1.02, leftEyeSmile: .4, rightEyeSmile: .4 } },
    { at: 680, pose: { skew: -.06 } }, { at: 820, pose: { skew: .03 } }, { at: 1100, pose: {} },
  ],
  cocegas: [{ at: 0, pose: {} }, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ at: 110 + i * 105, pose: { ...RISO, rotation: (i % 2 ? -.08 : .08) * (1 - i / 11), x: (i % 2 ? -.01 : .01), y: i % 2 ? -.012 : .006, scaleX: i % 2 ? .97 : 1.05, scaleY: i % 2 ? 1.04 : .95 } })), { at: 1200, pose: {} }],
  timido: [
    { at: 0, pose: {} },
    { at: 220, pose: { y: .03, rotation: -.07, scaleX: 1.06, scaleY: .9, gazeX: -.02, gazeY: .05, leftEyeSmile: .7, rightEyeSmile: .7, leftEyeScaleY: .7, rightEyeScaleY: .7 } },
    { at: 650, pose: { y: .032, rotation: -.1, scaleX: 1.07, scaleY: .89, gazeX: .025, gazeY: .045, leftEyeSmile: .8, rightEyeSmile: .8, leftEyeScaleY: .66, rightEyeScaleY: .66 } },
    { at: 950, pose: { y: .03, rotation: -.09, scaleX: 1.06, scaleY: .9, gazeX: .03, gazeY: -.01, leftEyeSmile: .8, rightEyeSmile: .8, leftEyeScaleY: .7, rightEyeScaleY: .7 } },
    { at: 1180, pose: { y: -.012, scaleY: 1.03 } }, { at: 1500, pose: {} },
  ],
  espreguica: [
    { at: 0, pose: {} },
    { at: 300, pose: { y: .022, scaleX: 1.08, scaleY: .88, leftEyeScaleY: .5, rightEyeScaleY: .5 } },
    { at: 800, pose: { y: -.05, scaleX: .9, scaleY: 1.13, rotation: .05, leftWink: 1, rightWink: 1 } },
    { at: 1120, pose: { y: -.05, scaleX: .9, scaleY: 1.13, rotation: -.05, leftWink: 1, rightWink: 1 } },
    { at: 1400, pose: { y: .012, scaleX: 1.06, scaleY: .94, leftEyeSmile: .8, rightEyeSmile: .8 } }, { at: 1900, pose: {} },
  ],
  danca: [{ at: 0, pose: {} }, ...Array.from({ length: 8 }, (_, i) => ({ at: 120 + i * 200, pose: { x: (i % 2 ? .02 : -.02), y: i % 2 ? -.03 : .012, rotation: i % 2 ? .12 : -.12, skew: i % 2 ? -.06 : .06, scaleX: i % 2 ? .97 : 1.05, scaleY: i % 2 ? 1.05 : .95, leftEyeSmile: .9, rightEyeSmile: .9, leftEyeScaleY: .7, rightEyeScaleY: .7, gazeX: i % 2 ? .02 : -.02 } })), { at: 1800, pose: {} }],
  espirro: [
    { at: 0, pose: {} },
    { at: 300, pose: { y: -.01, pitch: -.12, scaleY: 1.04, leftEyeScaleY: .55, rightEyeScaleY: .55, gazeY: -.02 } },
    { at: 650, pose: { y: -.025, pitch: -.2, scaleY: 1.08, scaleX: .95, leftEyeScaleY: .3, rightEyeScaleY: .3, eyeTilt: .08 } },
    { at: 760, pose: { y: .03, pitch: .18, scaleX: 1.12, scaleY: .86, leftWink: 1, rightWink: 1, marcas: 1 } },
    { at: 900, pose: { x: -.01, y: .015, rotation: -.05, scaleX: 1.05, scaleY: .95, leftWink: 1, rightWink: 1, marcas: .6 } },
    { at: 1100, pose: { x: .008, rotation: .04, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeScaleX: 1.1 } }, { at: 1500, pose: {} },
  ],
  soluco: [
    { at: 0, pose: {} },
    { at: 200, pose: {} },
    { at: 280, pose: { y: -.05, scaleX: .94, scaleY: 1.08, eyeScaleX: 1.5, leftEyeScaleY: 1.05, rightEyeScaleY: 1.05 } },
    { at: 420, pose: { y: .008, scaleX: 1.04, scaleY: .96, eyeScaleX: 1.2 } },
    { at: 800, pose: { gazeX: -.02, eyeScaleX: 1.1 } },
    { at: 880, pose: { y: -.055, rotation: .05, scaleX: .94, scaleY: 1.08, eyeScaleX: 1.6, leftEyeScaleY: 1.05, rightEyeScaleY: 1.05, duvida: .8 } },
    { at: 1030, pose: { y: .008, scaleX: 1.04, scaleY: .96, duvida: .8 } }, { at: 1400, pose: {} },
  ],
  derrete: [
    { at: 0, pose: {} },
    { at: 450, pose: { y: .05, scaleX: 1.13, scaleY: .82, skew: .04, leftEyeScaleY: .45, rightEyeScaleY: .45, gazeY: .03, eyeScaleX: 1.15 } },
    { at: 900, pose: { y: .06, scaleX: 1.13, scaleY: .78, skew: -.04, leftEyeScaleY: .4, rightEyeScaleY: .4, gazeY: .035, eyeScaleX: 1.2 } },
    { at: 1100, pose: { y: -.06, scaleX: .92, scaleY: 1.12, eyeScaleX: 1.4, leftEyeScaleY: 1, rightEyeScaleY: 1 } },
    { at: 1300, pose: { y: .012, scaleX: 1.05, scaleY: .95 } }, { at: 1700, pose: {} },
  ],
  segue: [
    { at: 0, pose: {} },
    { at: 250, pose: { gazeX: .04, gazeY: -.045, yaw: .2, pitch: -.12, rotation: .05 } },
    { at: 700, pose: { gazeX: -.01, gazeY: -.05, yaw: -.05, pitch: -.16, rotation: -.02 } },
    { at: 1150, pose: { gazeX: -.045, gazeY: .01, yaw: -.25, rotation: -.07 } },
    { at: 1450, pose: { gazeY: .05, pitch: .14, y: .015, scaleY: .95 } },
    { at: 1650, pose: { y: -.03, scaleY: 1.04, leftEyeSmile: .9, rightEyeSmile: .9, leftEyeScaleY: .7, rightEyeScaleY: .7 } }, { at: 2000, pose: {} },
  ],
  brilha: [
    { at: 0, pose: {} },
    { at: 200, pose: { y: .018, scaleX: 1.07, scaleY: .9, leftEyeScaleY: .75, rightEyeScaleY: .75 } },
    { at: 450, pose: { y: -.05, rotation: .06, scaleX: 1.02, scaleY: 1.07, eyeScaleX: 1.2, leftEyeSmile: 1, rightEyeSmile: 1, leftEyeScaleY: .7, rightEyeScaleY: .7, brilho: 1 } },
    { at: 1100, pose: { y: -.04, rotation: .04, scaleY: 1.05, eyeScaleX: 1.2, leftEyeSmile: 1, rightEyeSmile: 1, leftEyeScaleY: .7, rightEyeScaleY: .7, brilho: 1 } },
    { at: 1350, pose: { y: .008, brilho: 0 } }, { at: 1600, pose: {} },
  ],
  tonto: [{ at: 0, pose: {} }, ...Array.from({ length: 9 }, (_, i) => ({ at: 160 + i * 190, pose: { gazeX: Math.cos(i * 1.4) * .045, gazeY: Math.sin(i * 1.4) * .04, rotation: Math.sin(i * .9) * .11, x: Math.sin(i * .9) * .012, skew: Math.sin(i * .9) * .06, eyeScaleX: .85, leftEyeScaleY: .75, rightEyeScaleY: .9, eyeTilt: Math.sin(i) * .1, duvida: i > 5 ? .7 : 0 } })), { at: 2200, pose: {} }],
});
// Reações próprias do Cifrão do App, todas de pé (servem no selo do assistente): o "plim" do dinheiro, calcular de olho,
// susto, pulinhos de festa, sim e não com a cabeça, carinho, espiada, crescer de orgulho e tremer de frio.
const SORRI = { leftEyeSmile: .9, rightEyeSmile: .9, leftEyeScaleY: .66, rightEyeScaleY: .66, eyeScaleX: 1.14 };
Object.assign(K, {
  moeda: [
    { at: 0, pose: {} },
    { at: 160, pose: { y: .03, scaleX: 1.14, scaleY: .84, leftEyeScaleY: .6, rightEyeScaleY: .6 } },
    { at: 360, pose: { y: -.09, scaleX: .9, scaleY: 1.12, eyeScaleX: 1.3, leftEyeScaleY: 1.15, rightEyeScaleY: 1.15, brilho: 1 } },
    { at: 560, pose: { y: -.1, scaleX: .96, scaleY: 1.05, ...SORRI, brilho: 1 } },
    { at: 760, pose: { y: .025, scaleX: 1.12, scaleY: .88, ...SORRI, marcas: 1, brilho: .6 } },
    { at: 940, pose: { y: -.012, scaleX: .98, scaleY: 1.03, ...SORRI, marcas: .5 } }, { at: 1300, pose: {} },
  ],
  conta: [
    { at: 0, pose: {} },
    { at: 180, pose: { gazeX: -.045, gazeY: -.04, eyeScaleX: 1.08, leftEyeScaleY: .82, rightEyeScaleY: .92, y: -.006 } },
    { at: 420, pose: { gazeX: .045, gazeY: -.04, eyeScaleX: 1.08, leftEyeScaleY: .92, rightEyeScaleY: .82, y: .004 } },
    { at: 640, pose: { gazeX: -.04, gazeY: -.035, y: -.006 } },
    { at: 860, pose: { gazeX: .04, gazeY: -.035, y: .004 } },
    { at: 1080, pose: { gazeX: 0, gazeY: .01, y: -.03, scaleY: 1.05, eyeScaleX: 1.25, leftEyeScaleY: 1.1, rightEyeScaleY: 1.1, marcas: .8 } }, { at: 1400, pose: {} },
  ],
  susto: [
    { at: 0, pose: {} },
    { at: 90, pose: { y: .03, scaleX: .9, scaleY: .9, eyeScaleX: 1.55, leftEyeScaleY: 1.3, rightEyeScaleY: 1.3, marcas: 1 } },
    ...[0, 1, 2, 3, 4].map((i) => ({ at: 180 + i * 70, pose: { x: i % 2 ? .012 : -.012, y: .02, scaleX: .92, scaleY: .92, eyeScaleX: 1.5, leftEyeScaleY: 1.28, rightEyeScaleY: 1.28, marcas: 1 } })),
    { at: 700, pose: { y: -.02, scaleY: 1.04, eyeScaleX: 1.3, leftEyeScaleY: 1.15, rightEyeScaleY: 1.15, marcas: .4 } }, { at: 1100, pose: {} },
  ],
  pulinhos: [{ at: 0, pose: {} }, ...[0, 1, 2].flatMap((i) => [
    { at: 120 + i * 360, pose: { y: .02, scaleX: 1.1, scaleY: .88, ...SORRI } },
    { at: 300 + i * 360, pose: { y: -.07 - i * .01, scaleX: .94, scaleY: 1.08, ...SORRI, brilho: i === 2 ? 1 : .4 } }]),
    { at: 1240, pose: { y: .018, scaleX: 1.08, scaleY: .92, ...SORRI, brilho: .5 } }, { at: 1600, pose: {} },
  ],
  sim: [{ at: 0, pose: {} }, ...[0, 1].flatMap((i) => [
    { at: 150 + i * 320, pose: { pitch: .16, y: .012, gazeY: .02, ...SORRI } },
    { at: 310 + i * 320, pose: { pitch: -.06, y: -.008, ...SORRI } }]), { at: 1000, pose: {} },
  ],
  nao: [{ at: 0, pose: {} }, ...[0, 1, 2].map((i) => ({ at: 140 + i * 190, pose: { yaw: i % 2 ? -.17 : .17, x: i % 2 ? -.006 : .006, eyeScaleX: 1.12, leftEyeScaleY: .55, rightEyeScaleY: .95, eyeTilt: .1 } })),
    { at: 780, pose: { eyeScaleX: 1.1, leftEyeScaleY: .6, rightEyeScaleY: .95, eyeTilt: .08 } }, { at: 1150, pose: {} },
  ],
  carinho: [
    { at: 0, pose: {} },
    { at: 260, pose: { y: .02, scaleX: 1.06, scaleY: .93, rotation: .05, ...SORRI, leftEyeSmile: 1, rightEyeSmile: 1 } },
    { at: 620, pose: { y: .022, scaleX: 1.06, scaleY: .93, rotation: -.05, ...SORRI, leftEyeSmile: 1, rightEyeSmile: 1, brilho: .5 } },
    { at: 980, pose: { y: .02, scaleX: 1.05, scaleY: .94, rotation: .03, ...SORRI, leftEyeSmile: 1, rightEyeSmile: 1, brilho: .5 } }, { at: 1400, pose: {} },
  ],
  olhada: [
    { at: 0, pose: {} },
    { at: 220, pose: { y: .06, scaleX: 1.1, scaleY: .8, leftEyeScaleY: .5, rightEyeScaleY: .5, gazeY: .03 } },
    { at: 560, pose: { y: .05, scaleX: 1.08, scaleY: .84, gazeX: .045, gazeY: -.04, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeScaleX: 1.15 } },
    { at: 860, pose: { y: .05, scaleX: 1.08, scaleY: .84, gazeX: -.045, gazeY: -.04, leftEyeScaleY: .8, rightEyeScaleY: .8, duvida: .9 } },
    { at: 1120, pose: { y: -.02, scaleY: 1.05, eyeScaleX: 1.25, duvida: .9 } }, { at: 1500, pose: {} },
  ],
  estica: [
    { at: 0, pose: {} },
    { at: 200, pose: { y: .02, scaleX: 1.08, scaleY: .9 } },
    { at: 520, pose: { y: -.06, scaleX: .9, scaleY: 1.13, pitch: -.08, gazeY: -.02, leftEyeScaleY: .7, rightEyeScaleY: .7, leftEyeSmile: .6, rightEyeSmile: .6, brilho: 1 } },
    { at: 1100, pose: { y: -.06, scaleX: .9, scaleY: 1.13, pitch: -.08, leftEyeScaleY: .7, rightEyeScaleY: .7, leftEyeSmile: .6, rightEyeSmile: .6, brilho: 1 } },
    { at: 1350, pose: { y: .012, scaleX: 1.05, scaleY: .95, brilho: 0 } }, { at: 1700, pose: {} },
  ],
  tremor: [{ at: 0, pose: {} }, { at: 140, pose: { y: .02, scaleX: .94, scaleY: .94, leftEyeScaleY: .6, rightEyeScaleY: .6, gazeY: .02 } },
    ...Array.from({ length: 9 }, (_, i) => ({ at: 220 + i * 60, pose: { x: i % 2 ? .006 : -.006, y: .02, scaleX: .94, scaleY: .94, leftEyeScaleY: .6, rightEyeScaleY: .6, gazeY: .02 } })),
    { at: 900, pose: { y: .01, leftEyeScaleY: .8, rightEyeScaleY: .8 } }, { at: 1250, pose: {} },
  ],
});
// Gestos das formas: o cadeado destranca (a alça sobe, gira e fecha com um clique) e a seta dispara para cima e assenta.
Object.assign(K, {
  destranca: [
    { at: 0, pose: {} },
    { at: 240, pose: { y: .018, scaleX: 1.06, scaleY: .92, leftEyeScaleY: .7, rightEyeScaleY: .7 } },
    { at: 470, pose: { y: -.035, scaleX: .97, scaleY: 1.05, alca: 1, eyeScaleX: 1.35, leftEyeScaleY: 1.08, rightEyeScaleY: 1.08 } },
    { at: 950, pose: { y: -.025, rotation: .05, alca: 1, gazeX: .03, gazeY: -.02, leftEyeSmile: .6, rightEyeSmile: .6, leftEyeScaleY: .8, rightEyeScaleY: .8 } },
    { at: 1130, pose: { y: .022, scaleX: 1.09, scaleY: .88, alca: 0, marcas: 1, leftEyeScaleY: .55, rightEyeScaleY: .55 } },
    { at: 1320, pose: { y: -.012, scaleY: 1.03, rightWink: 1, leftEyeSmile: .7, eyeScaleX: 1.15 } },
    { at: 1750, pose: {} },
  ],
  lanca: [
    { at: 0, pose: {} },
    { at: 180, pose: { y: .03, scaleX: 1.1, scaleY: .86, leftEyeScaleY: .6, rightEyeScaleY: .6 } },
    { at: 420, pose: { y: -.2, pitch: Math.PI, scaleY: 1.05, eyeScaleX: 1.3, marcas: 1 } },
    { at: 700, pose: { y: -.24, pitch: Math.PI * 2 } },
    { at: 960, pose: { y: -.06, pitch: Math.PI * 3 } },
    { at: 1120, pose: { y: .025, pitch: Math.PI * 4, scaleX: 1.1, scaleY: .86, leftEyeScaleY: .6, rightEyeScaleY: .6 } },
    { at: 1350, pose: { y: -.015, pitch: Math.PI * 4, rightWink: 1, leftEyeSmile: .7, eyeScaleX: 1.15 } },
    { at: 1700, pose: { pitch: Math.PI * 4 } },
  ],
  soma: [
    { at: 0, pose: {} },
    { at: 160, pose: { y: .015, scaleX: 1.08, scaleY: .9, leftEyeScaleY: .7, rightEyeScaleY: .7 } },
    { at: 330, pose: { scaleX: 1.13, scaleY: 1.13, rotation: .26, brilho: 1, leftEyeSmile: .8, rightEyeSmile: .8, leftEyeScaleY: .75, rightEyeScaleY: .75 } },
    { at: 520, pose: { scaleX: .97, scaleY: .97, rotation: -.08, brilho: 1, leftEyeSmile: .8, rightEyeSmile: .8 } },
    { at: 700, pose: { scaleX: 1.12, scaleY: 1.12, rotation: .1, brilho: 1, leftEyeSmile: .8, rightEyeSmile: .8 } },
    { at: 920, pose: { brilho: .5, leftEyeSmile: .6, rightEyeSmile: .6 } },
    { at: 1300, pose: {} },
  ],
  // Telas de sucesso do app (o deslocamento na tela vem de fora, em basFesta): gasto = jogado para cima, gira e vira moeda,
  // pisca no alto e cai; investimento = gira, vira seta e segue a linha do gráfico.
  celebraGasto: [
    { at: 0, pose: { scaleX: .9, scaleY: 1.1, gazeY: -.03, eyeScaleX: 1.08 } },
    { at: 560, pose: { scaleX: .97, scaleY: 1.03, gazeY: -.015 } },
    { at: 700, pose: { yaw: Math.PI * .5 } },
    { at: 880, pose: { yaw: Math.PI } },
    { at: 1100, pose: { yaw: Math.PI * 2 } },
    { at: 1180, pose: { yaw: Math.PI * 2, eyeScaleX: 1.05 } },
    // piscadinha: só o olho direito fecha; o esquerdo fica aberto
    { at: 1300, pose: { yaw: Math.PI * 2, rightWink: 1, leftEyeScaleY: .92, eyeScaleX: 1.1, rotation: .05, gazeX: .01 } },
    { at: 1480, pose: { yaw: Math.PI * 2, eyeScaleX: 1.08 } },
    { at: 1700, pose: { yaw: Math.PI * 2, gazeY: .02, eyeScaleX: 1.06 } },
    // cai de olhos abertos, olhando para baixo
    { at: 1850, pose: { yaw: Math.PI * 2, scaleX: .94, scaleY: 1.06, gazeY: .035, eyeScaleX: 1.12, leftEyeScaleY: 1.08, rightEyeScaleY: 1.08 } },
    { at: 2300, pose: { yaw: Math.PI * 2, scaleX: .94, scaleY: 1.06, gazeY: .035, eyeScaleX: 1.12, leftEyeScaleY: 1.08, rightEyeScaleY: 1.08 } },
  ],
  celebraInv: [
    { at: 0, pose: { scaleX: .9, scaleY: 1.1, gazeY: -.03, eyeScaleX: 1.08 } },
    { at: 250, pose: { yaw: Math.PI * .5, scaleX: .95, scaleY: 1.05 } },
    { at: 430, pose: { yaw: Math.PI } },
    { at: 650, pose: { yaw: Math.PI * 2 } },
    { at: 800, pose: { yaw: Math.PI * 2, eyeScaleX: 1.08 } },
    { at: 950, pose: { yaw: Math.PI * 2, rightWink: 1, leftEyeScaleY: .92, eyeScaleX: 1.1, rotation: .05 } },
    { at: 1150, pose: { yaw: Math.PI * 2, eyeScaleX: 1.08 } },
    { at: 1450, pose: { yaw: Math.PI * 2, gazeY: -.02 } },
    // agacha e dispara
    { at: 1580, pose: { yaw: Math.PI * 2, scaleX: 1.12, scaleY: .86, leftEyeScaleY: .65, rightEyeScaleY: .65, gazeY: -.02 } },
    { at: 1680, pose: { yaw: Math.PI * 2, scaleX: .86, scaleY: 1.16, gazeY: -.035, eyeScaleX: 1.2 } },
    { at: 1950, pose: { yaw: Math.PI * 2, scaleX: .86, scaleY: 1.16, gazeY: -.035, eyeScaleX: 1.2 } },
  ],
  sobe: [
    { at: 0, pose: {} },
    { at: 200, pose: { y: .03, scaleX: 1.12, scaleY: .84, leftEyeScaleY: .6, rightEyeScaleY: .6, gazeY: .02 } },
    { at: 380, pose: { y: -.13, scaleX: .88, scaleY: 1.13, marcas: 1, eyeScaleX: 1.35, gazeY: -.03 } },
    { at: 700, pose: { y: -.15, scaleX: .97, scaleY: 1.05, marcas: 1, leftEyeSmile: .8, rightEyeSmile: .8, leftEyeScaleY: .8, rightEyeScaleY: .8 } },
    { at: 1000, pose: { y: .025, scaleX: 1.1, scaleY: .88, leftEyeScaleY: .6, rightEyeScaleY: .6 } },
    { at: 1200, pose: { y: -.015, scaleY: 1.03, leftEyeSmile: .6, rightEyeSmile: .6 } },
    { at: 1500, pose: {} },
  ],
});
/* ===== Repertório vivo: humores e situações (servem em qualquer forma), gestos exclusivos de cada forma e roteiros das telas.
   Leitura dos canais: lid + = bravo / − = triste; lagrima, suor, raiva, coracoes, zzz, notas, exclama, moedas, pontos, areia = efeitos. */
const TRISTE = { lid: -.75, leftEyeScaleY: .82, rightEyeScaleY: .82, gazeY: .03, eyeScaleX: 1.05 };
const BRAVO = { lid: .8, leftEyeScaleY: .7, rightEyeScaleY: .7, eyeScaleX: 1.15 };
const ARREGALA = { eyeScaleX: 1.45, leftEyeScaleY: 1.15, rightEyeScaleY: 1.15 };
const FECHA = { leftWink: 1, rightWink: 1 };
const fr = (at, pose = {}) => ({ at, pose });
const rep = (n, ini, passo, fn) => Array.from({ length: n }, (_, i) => fr(ini + i * passo, fn(i)));
// batida de coração: tum-tum (um pico forte, um fraco)
const TUMTUM = (t0, k = 1, extra = {}) => [fr(t0, extra), fr(t0 + 110, { ...extra, scaleX: 1 + .12 * k, scaleY: 1 + .12 * k }), fr(t0 + 210, { ...extra, scaleX: .98, scaleY: .98 }),
  fr(t0 + 310, { ...extra, scaleX: 1 + .08 * k, scaleY: 1 + .08 * k }), fr(t0 + 480, extra)];
const HUMOR = {
  feliz: [fr(0), fr(180, { y: .015, scaleX: 1.06, scaleY: .93, ...SORRI }), fr(380, { y: -.045, rotation: -.07, scaleX: .96, scaleY: 1.06, ...SORRI }), fr(580, { y: .01, rotation: .02, scaleX: 1.05, scaleY: .95, ...SORRI }),
    fr(780, { y: -.04, rotation: .07, scaleX: .96, scaleY: 1.06, ...SORRI }), fr(980, { y: .008, ...SORRI }), fr(1300)],
  triste: [fr(0), fr(400, { y: .03, scaleY: .94, scaleX: 1.04, rotation: .04, pitch: .12, ...TRISTE }), fr(1200, { y: .035, scaleY: .93, scaleX: 1.05, rotation: .06, pitch: .14, ...TRISTE, gazeX: -.01, gazeY: .045 }),
    fr(1600, { y: .025, scaleY: .96, ...TRISTE, gazeY: .035 }), fr(2100, { y: .03, scaleY: .94, ...TRISTE, gazeY: .04, gazeX: .015 }), fr(2600)],
  chorando: [fr(0), fr(250, { ...TRISTE, lid: -.9, y: .02, scaleY: .95, lagrima: .6 }),
    ...rep(6, 450, 260, (i) => ({ ...TRISTE, lid: -.9, leftEyeScaleY: .5, rightEyeScaleY: .5, lagrima: 1, y: i % 2 ? .005 : .03, scaleY: i % 2 ? 1.02 : .93, scaleX: i % 2 ? .98 : 1.06 })),
    fr(2200, { ...TRISTE, lagrima: .6 }), fr(2700)],
  apaixonado: [fr(0), ...[-.08, .08, -.06, .04].map((r, i) => fr(300 + i * 500, { ...SORRI, leftEyeSmile: 1, rightEyeSmile: 1, coracoes: 1, y: -.02 - (i % 2) * .01, rotation: r, scaleY: 1.04 })),
    fr(2200, { ...SORRI }), fr(2500)],
  bravo: [fr(0), fr(200, { ...BRAVO, scaleY: .96, raiva: 1 }), fr(350, { ...BRAVO, y: -.04, scaleY: 1.06, scaleX: .95, raiva: 1 }), fr(460, { ...BRAVO, y: .025, scaleX: 1.12, scaleY: .86, raiva: 1, marcas: 1 }),
    ...rep(5, 560, 70, (i) => ({ ...BRAVO, x: i % 2 ? .012 : -.012, raiva: 1, scaleX: 1.04, scaleY: .96 })), fr(1100, { ...BRAVO, raiva: 1, rotation: .04 }), fr(1500, { ...BRAVO, raiva: .5, lid: .5 }), fr(1800)],
  nervoso: [fr(0), fr(200, { suor: 1, lid: -.3, eyeScaleX: 1.1, leftEyeScaleY: .95, rightEyeScaleY: .95, gazeX: -.04 }),
    ...rep(8, 300, 150, (i) => ({ suor: 1, lid: -.3, gazeX: i % 2 ? .04 : -.04, gazeY: -.01, x: i % 2 ? .004 : -.004, scaleY: .97, scaleX: 1.02 })), fr(1600, { suor: 1, lid: -.35, y: .01 }), fr(2000)],
  aliviado: [fr(0), fr(200, { suor: 1, y: -.02, scaleY: 1.06, scaleX: .95, ...ARREGALA }), fr(700, { suor: .6, y: .035, scaleY: .88, scaleX: 1.1, ...FECHA }), fr(1200, { y: .02, scaleY: .94, scaleX: 1.05, ...SORRI }), fr(1600)],
  convencido: [fr(0), fr(300, { rotation: -.1, y: -.02, pitch: -.06, leftEyeScaleY: .5, rightEyeScaleY: .55, lid: .15, leftEyeSmile: .4, rightEyeSmile: .4, eyeScaleX: 1.2, gazeX: .03 }),
    fr(1000, { rotation: -.1, y: -.02, pitch: -.06, leftEyeScaleY: .5, rightEyeScaleY: .55, lid: .15, leftEyeSmile: .4, rightEyeSmile: .4, eyeScaleX: 1.2, gazeX: .03, brilho: .8 }),
    fr(1300, { rotation: -.09, rightWink: 1, leftEyeScaleY: .55, leftEyeSmile: .5, eyeScaleX: 1.2, brilho: .5 }), fr(1550, { rotation: -.08, leftEyeScaleY: .55, rightEyeScaleY: .55 }), fr(1900)],
  entediado: [fr(0), fr(300, { leftEyeScaleY: .5, rightEyeScaleY: .5, gazeX: .04, gazeY: .01, y: .01 }), fr(900, { leftEyeScaleY: .5, rightEyeScaleY: .5, gazeX: -.03, gazeY: -.05 }),
    fr(1300, { leftEyeScaleY: .45, rightEyeScaleY: .45, gazeX: .03, gazeY: -.05 }), fr(1700, { y: .03, scaleY: .92, scaleX: 1.06, leftEyeScaleY: .4, rightEyeScaleY: .4, gazeY: .02 }), fr(2300)],
  dormindo: [fr(0), fr(400, { ...FECHA, zzz: 1, rotation: .08, y: .02, scaleY: .95, scaleX: 1.04 }), fr(1200, { ...FECHA, zzz: 1, rotation: .07, y: .01 }),
    fr(2000, { ...FECHA, zzz: 1, rotation: .09, y: .025, scaleY: .94, scaleX: 1.05 }), fr(2800, { ...FECHA, zzz: 1, rotation: .08, y: .012, scaleY: .99 }), fr(3000, { ...FECHA, zzz: 1, rotation: .08, y: .02, scaleY: .95, scaleX: 1.04 })],
  acordando: [fr(0, { ...FECHA, rotation: .08, y: .02 }), fr(200, { y: -.06, scaleY: 1.08, scaleX: .93, ...ARREGALA, exclama: 1, marcas: 1 }), fr(500, { y: -.03, ...ARREGALA, exclama: 1, gazeX: .03 }),
    fr(800, { gazeX: -.03, exclama: .6, eyeScaleX: 1.2 }), fr(1000, FECHA), fr(1150, { eyeScaleX: 1.1 }), fr(1500)],
  bocejo: [fr(0), fr(300, { y: .01, scaleY: .96, leftEyeScaleY: .6, rightEyeScaleY: .6 }), fr(800, { y: -.04, scaleY: 1.12, scaleX: .92, pitch: -.12, ...FECHA, rotation: -.04 }),
    fr(1300, { y: -.045, scaleY: 1.13, scaleX: .91, pitch: -.14, ...FECHA, rotation: .04 }), fr(1600, { y: .02, scaleY: .93, scaleX: 1.06, leftEyeScaleY: .5, rightEyeScaleY: .5, lagrima: .4 }), fr(2000, { leftEyeScaleY: .7, rightEyeScaleY: .7 }), fr(2300)],
  investiga: [fr(0), ...[-.04, .04, -.02].map((g, i) => fr(300 + i * 420, { scaleX: 1.12, scaleY: 1.12, y: .03, pitch: .1, leftEyeScaleY: .55, rightEyeScaleY: .75, eyeScaleX: 1.2, lid: .2, gazeX: g, gazeY: .03 + (i === 2 ? .02 : 0) })),
    fr(1400, { y: -.02, scaleY: 1.04, ...ARREGALA, marcas: .6 }), fr(1800)],
  ideia: [fr(0), fr(250, { gazeY: -.05, gazeX: .02, pitch: -.1, eyeScaleX: 1.1 }), fr(600, { gazeY: -.055, pitch: -.12, leftEyeScaleY: .85, rightEyeScaleY: .85 }), fr(700, { y: .02, scaleY: .9, scaleX: 1.08 }),
    fr(850, { y: -.08, scaleY: 1.1, scaleX: .92, ...ARREGALA, exclama: 1, brilho: 1, marcas: 1 }), fr(1200, { y: -.06, exclama: 1, brilho: 1, ...SORRI }), fr(1450, { y: .015, scaleX: 1.06, scaleY: .94, brilho: .4, ...SORRI }), fr(1800)],
  determinado: [fr(0), fr(250, { lid: .45, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeScaleX: 1.15, y: .01 }), fr(450, { lid: .5, pitch: .14, y: .02, scaleY: .94, scaleX: 1.06 }), fr(650, { lid: .5, pitch: -.05, y: -.02, scaleY: 1.04 }),
    fr(850, { lid: .5, pitch: .14, y: .02, scaleY: .94, scaleX: 1.06 }), fr(1050, { lid: .5, pitch: -.04, y: -.03, scaleY: 1.06, marcas: 1, rotation: -.05 }), fr(1500, { lid: .35 }), fr(1800)],
  esperancoso: [fr(0), fr(300, { gazeY: -.05, pitch: -.1, y: -.02, scaleY: 1.05, scaleX: .97, eyeScaleX: 1.3, leftEyeScaleY: 1.12, rightEyeScaleY: 1.12, lid: -.25 }),
    fr(900, { gazeY: -.05, pitch: -.1, y: -.035, scaleY: 1.05, eyeScaleX: 1.3, leftEyeScaleY: 1.12, rightEyeScaleY: 1.12, lid: -.25, brilho: 1 }),
    fr(1300, { gazeY: -.05, pitch: -.1, y: -.03, eyeScaleX: 1.3, leftEyeScaleY: 1.12, rightEyeScaleY: 1.12, lid: -.25, brilho: 1, rotation: .04 }), fr(1700, { ...SORRI, y: .01 }), fr(2000)],
  decepcionado: [fr(0), fr(200, { ...ARREGALA, y: -.02 }), fr(500, { ...TRISTE, lid: -.6, leftEyeScaleY: .6, rightEyeScaleY: .6 }), fr(900, { ...TRISTE, y: .045, scaleY: .88, scaleX: 1.08, lid: -.6, leftEyeScaleY: .55, rightEyeScaleY: .55 }),
    fr(1500, { ...TRISTE, y: .04, scaleY: .9, scaleX: 1.07, gazeX: -.02 }), fr(1900, { y: .01 }), fr(2200)],
  panico: [fr(0), fr(150, { ...ARREGALA, suor: 1, marcas: 1, y: -.03, scaleY: 1.06 }),
    ...rep(6, 300, 170, (i) => ({ ...ARREGALA, suor: 1, marcas: 1, x: i % 2 ? .06 : -.06, rotation: i % 2 ? .1 : -.1, gazeX: i % 2 ? .04 : -.04, y: -.01 + (i % 2) * .02, scaleX: .95, scaleY: 1.05 })),
    fr(1400, { ...ARREGALA, suor: 1, y: .02, scaleX: 1.08, scaleY: .9 }), fr(1800)],
  cantarola: [fr(0), ...rep(6, 150, 300, (i) => ({ notas: 1, leftEyeSmile: .9, rightEyeSmile: .9, leftEyeScaleY: .55, rightEyeScaleY: .55, rotation: i % 2 ? .09 : -.09, x: i % 2 ? .01 : -.01, y: i % 2 ? -.015 : .005, skew: i % 2 ? -.04 : .04 })),
    fr(2000, { notas: .4 }), fr(2300)],
  campeao: [fr(0), fr(150, { y: .025, scaleX: 1.1, scaleY: .86, leftEyeScaleY: .6, rightEyeScaleY: .6 }),
    ...[0, 1, 2].flatMap((i) => [fr(330 + i * 380, { y: -.09 - i * .015, scaleX: .92, scaleY: 1.1, ...SORRI, brilho: 1, moedas: 1, marcas: 1, rotation: i % 2 ? .1 : -.1 }), fr(520 + i * 380, { y: .02, scaleX: 1.1, scaleY: .88, ...SORRI, moedas: 1, brilho: .7 })]),
    fr(1500, { y: -.03, rightWink: 1, leftEyeSmile: .8, brilho: .8, moedas: 1 }), fr(2000, { moedas: .3 }), fr(2300)],
  'chuva-de-dinheiro': [fr(0), fr(250, { moedas: 1, gazeY: -.05, pitch: -.1, ...ARREGALA }), fr(700, { moedas: 1, ...SORRI, gazeY: -.04, y: -.03, scaleY: 1.05, brilho: .6, rotation: -.05 }),
    fr(1200, { moedas: 1, ...SORRI, y: .01, rotation: .05, brilho: .8 }), fr(1700, { moedas: 1, ...SORRI, y: -.03, rotation: -.04, brilho: 1 }), fr(2200, { moedas: .4, ...SORRI }), fr(2600)],
  economiza: [fr(0), fr(250, { scaleX: .9, scaleY: .9, y: .02, leftWink: .8, rightWink: .8, lid: .2 }), ...rep(4, 400, 90, (i) => ({ scaleX: .88, scaleY: .88, y: .02, leftWink: .85, rightWink: .85, x: i % 2 ? .006 : -.006 })),
    fr(900, { scaleX: 1.06, scaleY: 1.06, y: -.03, ...SORRI, brilho: .6 }), fr(1300)],
  analisa: [fr(0), ...[0, 1, 2].flatMap((r) => [fr(150 + r * 420, { gazeX: -.045, gazeY: -.02 + r * .03, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeScaleX: 1.12, lid: .15 }),
    fr(450 + r * 420, { gazeX: .045, gazeY: -.02 + r * .03, leftEyeScaleY: .8, rightEyeScaleY: .8, eyeScaleX: 1.12, lid: .15 })]),
    fr(1500, { y: -.02, ...ARREGALA, marcas: .6 }), fr(1700, { pitch: .12, ...SORRI }), fr(1900, { pitch: -.03 }), fr(2200)],
  lendo: [fr(0), ...[0, 1, 2, 3].flatMap((r) => [fr(150 + r * 380, { gazeX: -.04, gazeY: r * .015, pitch: .08 + r * .02, yaw: -.08, leftEyeScaleY: .85, rightEyeScaleY: .85 }),
    fr(400 + r * 380, { gazeX: .04, gazeY: r * .015, pitch: .08 + r * .02, yaw: .08, leftEyeScaleY: .85, rightEyeScaleY: .85 })]), fr(1800, { gazeY: -.01, eyeScaleX: 1.15 }), fr(2100)],
  escuta: [fr(0), fr(300, { rotation: .14, x: .02, yaw: .2, eyeScaleX: 1.2, leftEyeScaleY: 1.05, rightEyeScaleY: 1.05, gazeX: .03 }), fr(700, { rotation: .15, x: .02, yaw: .2, pitch: .1, gazeX: .03 }),
    fr(950, { rotation: .14, x: .02, yaw: .2, pitch: -.02 }), fr(1250, { rotation: .15, x: .02, yaw: .2, pitch: .1, ...SORRI }), fr(1550, { rotation: .12, ...SORRI }), fr(1900)],
  aceno: [fr(0), fr(150, { y: .015, scaleX: 1.06, scaleY: .94 }), fr(300, { y: -.05, scaleY: 1.06, scaleX: .95, ...SORRI, rotation: .06 }),
    ...rep(6, 420, 150, (i) => ({ y: -.04, ...SORRI, skew: i % 2 ? -.2 : .2, rotation: i % 2 ? -.08 : .1 })), fr(1400, { y: .01, ...SORRI, rightWink: 1 }), fr(1700)],
  tchau: [fr(0), ...rep(4, 100, 170, (i) => ({ ...SORRI, skew: i % 2 ? -.18 : .18, rotation: i % 2 ? -.06 : .08 })), fr(900, { ...SORRI, x: .03, rotation: .15, scaleX: .9, scaleY: .9, gazeX: -.04 }),
    fr(1300, { x: .035, rotation: .17, scaleX: .88, scaleY: .88, rightWink: 1, leftEyeSmile: .7 }), fr(1700)],
  reverencia: [fr(0), fr(300, { pitch: .1, ...SORRI }), fr(700, { pitch: .55, y: .04, scaleY: .94, ...FECHA, rotation: -.03 }), fr(1200, { pitch: .55, y: .04, scaleY: .94, ...FECHA }), fr(1500, { pitch: -.05, y: -.02, ...SORRI }), fr(1800)],
  desculpa: [fr(0), fr(300, { ...TRISTE, y: .02, scaleY: .95 }), fr(700, { ...TRISTE, pitch: .4, y: .04, scaleY: .92, scaleX: 1.05, leftEyeScaleY: .6, rightEyeScaleY: .6 }),
    fr(1200, { ...TRISTE, pitch: .35, y: .04, gazeX: .03, gazeY: -.02 }), fr(1600, { pitch: .05, ...SORRI, lid: -.3 }), fr(2000)],
  'piscada-dupla': [fr(0), fr(200, { rotation: .08, rightWink: 1, leftEyeSmile: .6, x: .01 }), fr(420, { rotation: .06 }), fr(620, { rotation: -.08, leftWink: 1, rightEyeSmile: .6, x: -.01 }), fr(840, { rotation: -.04 }),
    fr(1000, { ...SORRI, y: -.02, brilho: .5 }), fr(1300)],
  ansioso: [fr(0), ...rep(8, 120, 180, (i) => ({ y: i % 2 ? -.02 : .006, scaleY: i % 2 ? 1.03 : .97, scaleX: i % 2 ? .98 : 1.02, gazeX: i < 4 ? .04 : -.04, gazeY: -.01, lid: -.15, eyeScaleX: 1.1 })), fr(1700), fr(1900)],
  uau: [fr(0), fr(150, { y: .02, scaleY: .92, scaleX: 1.05 }), fr(300, { y: -.05, pitch: -.1, scaleY: 1.08, scaleX: .94, eyeScaleX: 1.8, leftEyeScaleY: 1.25, rightEyeScaleY: 1.25, marcas: 1, brilho: 1, eyeSpacing: 1.04 }),
    fr(900, { y: -.04, pitch: -.1, scaleY: 1.06, eyeScaleX: 1.75, leftEyeScaleY: 1.22, rightEyeScaleY: 1.22, marcas: 1, brilho: 1, eyeSpacing: 1.04 }), fr(1200, { ...SORRI, brilho: .4 }), fr(1500)],
  enjoado: [fr(0), ...rep(7, 150, 220, (i) => ({ skew: Math.sin(i * 1.3) * .12, rotation: Math.sin(i * 1.3 + 1) * .08, x: Math.sin(i * 1.3) * .01, leftEyeScaleY: .5, rightEyeScaleY: .75, lid: -.3, suor: 1, gazeX: Math.cos(i) * .02, gazeY: .02 })),
    fr(1800, { y: .02, scaleY: .94, leftEyeScaleY: .6, rightEyeScaleY: .6 }), fr(2200)],
  calor: [fr(0), fr(300, { suor: 1, y: .03, scaleY: .92, scaleX: 1.07, leftEyeScaleY: .55, rightEyeScaleY: .55, lid: -.2 }),
    ...rep(6, 500, 120, (i) => ({ suor: 1, y: .03, scaleY: .92, scaleX: 1.07, leftEyeScaleY: .55, rightEyeScaleY: .55, lid: -.2, skew: i % 2 ? .1 : -.1 })), fr(1400, { suor: .6, y: .02 }), fr(1800)],
  mergulho: [fr(0), fr(200, { y: .03, scaleX: 1.1, scaleY: .86 }), fr(400, { y: -.12, scaleY: 1.1, scaleX: .92, ...ARREGALA }), fr(600, { y: -.14, rotation: .2, pitch: .3 }), fr(900, { y: .35, rotation: .1, pitch: .5, scaleY: 1.12, scaleX: .9 }),
    fr(1100, { y: .35 }), fr(1350, { y: -.05, scaleY: 1.1, scaleX: .92, marcas: 1, ...SORRI }), fr(1550, { y: .02, scaleX: 1.08, scaleY: .9 }), fr(1800)],
  pirueta: [fr(0), fr(200, { y: .03, scaleX: 1.1, scaleY: .86 }), fr(400, { y: -.14, yaw: Math.PI, scaleY: 1.06 }), fr(700, { y: -.16, yaw: Math.PI * 3 }), fr(950, { y: -.05, yaw: Math.PI * 4, scaleY: 1.04 }),
    fr(1100, { y: .025, yaw: Math.PI * 4, scaleX: 1.1, scaleY: .86 }), fr(1350, { yaw: Math.PI * 4, ...SORRI, brilho: .6 }), fr(1600, { yaw: Math.PI * 4 })],
  'nao-olha': [fr(0), fr(160, { rotate: -7, x: -.02, ...FECHA }), fr(1150, { rotate: -8, x: -.03, ...FECHA }), fr(1420, { rotate: 1 }), fr(1600)], // senha na tela: vira o rosto de olhos fechados, sem encolher
  esconde: [fr(0), fr(250, { scaleX: .7, scaleY: .6, y: .2, ...FECHA }), fr(800, { scaleX: .7, scaleY: .6, y: .22, ...FECHA }), fr(1000, { scaleX: .8, scaleY: .75, y: .15, gazeX: -.04, eyeScaleX: 1.2 }),
    fr(1300, { scaleX: .8, scaleY: .75, y: .15, gazeX: .04 }), fr(1550, { y: -.05, scaleY: 1.08, scaleX: .94, ...ARREGALA, marcas: 1 }), fr(1800, SORRI), fr(2100)],
  risada: [fr(0), ...rep(10, 120, 110, (i) => ({ ...RISO, y: i % 2 ? -.03 : .01, rotation: (i % 2 ? .1 : -.1) * (1 - i / 14), scaleX: i % 2 ? .95 : 1.07, scaleY: i % 2 ? 1.06 : .93 })),
    fr(1400, RISO), fr(1800)],
  suspiro: [fr(0), fr(600, { y: -.03, scaleY: 1.07, scaleX: .95, leftEyeScaleY: .8, rightEyeScaleY: .8, gazeY: -.02 }), fr(1300, { y: .035, scaleY: .9, scaleX: 1.08, ...FECHA, lid: -.3 }),
    fr(1800, { y: .02, scaleY: .95, leftEyeScaleY: .7, rightEyeScaleY: .7, lid: -.2 }), fr(2200)],
  'foco-total': [fr(0), fr(300, { lid: .35, leftEyeScaleY: .55, rightEyeScaleY: .55, eyeScaleX: 1.25, scaleX: 1.04, scaleY: 1.04, gazeY: .02 }), fr(1200, { lid: .4, leftEyeScaleY: .5, rightEyeScaleY: .5, eyeScaleX: 1.28, scaleX: 1.06, scaleY: 1.06, gazeY: .025 }),
    fr(1350, { ...ARREGALA, brilho: 1, marcas: .8, y: -.03 }), fr(1700, { brilho: .3, ...SORRI }), fr(2000)],
  carregando: [fr(0), ...rep(8, 100, 180, (i) => ({ gazeX: Math.cos(i * Math.PI / 2) * .04, gazeY: Math.sin(i * Math.PI / 2) * .04 - .01, pontos: 1, leftEyeScaleY: .85, rightEyeScaleY: .85, rotation: Math.sin(i * Math.PI / 2) * .03 })), fr(1600, { pontos: .5 }), fr(1800)],
  desconfiado: [fr(0), fr(300, { lid: .3, leftEyeScaleY: .45, rightEyeScaleY: .8, eyeTilt: .08, gazeX: .04, rotation: -.06, x: -.01 }), fr(900, { lid: .3, leftEyeScaleY: .45, rightEyeScaleY: .8, eyeTilt: .08, gazeX: -.04, rotation: -.07, x: -.012 }),
    fr(1400, { lid: .35, leftEyeScaleY: .4, rightEyeScaleY: .75, gazeX: .045, rotation: -.08 }), fr(1800)],
  emocionado: [fr(0), fr(300, { ...SORRI, lid: -.4, lagrima: .9, y: .01 }), fr(800, { ...SORRI, lid: -.4, lagrima: 1, coracoes: .8, y: -.02, rotation: -.05, scaleY: 1.04 }), fr(1400, { ...SORRI, lid: -.3, lagrima: 1, coracoes: .8, rotation: .05 }),
    fr(1900, { ...SORRI, lagrima: .3 }), fr(2200)],
};
const HUMORES = Object.keys(HUMOR);
Object.assign(K, HUMOR, {
  // ---- moeda ----
  'moeda-gira': [fr(0), ...[1, 2, 3, 4, 5, 6].map((k, i) => fr([300, 550, 750, 920, 1080, 1250][i], { yaw: Math.PI * k, rotation: i > 3 ? (i % 2 ? -.12 : .1) : 0, y: i > 4 ? .02 : 0 })),
    fr(1500, { yaw: Math.PI * 6, rotation: .06, y: .01, scaleY: .95 }), fr(1700, { yaw: Math.PI * 6, ...SORRI }), fr(1900, { yaw: Math.PI * 6 })],
  'moeda-rola': [fr(0), fr(200, { x: -.02, rotation: -.1, scaleX: 1.05, scaleY: .95 }), fr(800, { x: .12, rotation: Math.PI, ...ARREGALA }), fr(1000, { x: .13, rotation: Math.PI * 1.1 }),
    fr(1600, { x: -.02, rotation: -.12, gazeX: -.03 }), fr(1800, { rotation: .05, ...SORRI }), fr(2000)],
  'moeda-morde': [fr(0), fr(250, { rotation: .15, gazeX: .03 }), fr(450, { rotation: .18, scaleX: .86, scaleY: 1.08, leftWink: .9, rightWink: .9, marcas: 1 }), fr(600, { rotation: .12, scaleX: 1.04 }),
    fr(750, { rotation: .18, scaleX: .86, scaleY: 1.08, leftWink: .9, rightWink: .9, marcas: 1 }), fr(1000, { ...SORRI, brilho: 1 }), fr(1400)],
  'moeda-cofrinho': [fr(0), fr(250, { y: -.04, scaleY: 1.05 }), fr(500, { yaw: Math.PI * .5, y: -.06 }), fr(800, { yaw: Math.PI * .5, y: .4, scaleY: 1.05 }), fr(1100, { yaw: Math.PI * .5, y: .4 }),
    fr(1350, { yaw: Math.PI * .1, y: -.08, ...ARREGALA, marcas: 1, brilho: 1 }), fr(1600, { y: .02, scaleX: 1.08, scaleY: .9, ...SORRI }), fr(1900)],
  'moeda-pilha': [fr(0), ...[0, 1, 2].flatMap((i) => [fr(150 + i * 330, { y: .02, scaleX: 1.1, scaleY: .88 }), fr(300 + i * 330, { y: -.05 - i * .03, scaleX: .94, scaleY: 1.06, marcas: .5 + i * .25, ...SORRI })]),
    fr(1300, { y: .01, brilho: 1, ...SORRI }), fr(1700)],
  'moeda-reluz': [fr(0), fr(300, { rotation: -.08, y: -.02, leftEyeSmile: .8, rightEyeSmile: .8, leftEyeScaleY: .6, rightEyeScaleY: .6, brilho: 1 }), fr(900, { rotation: .06, y: -.03, ...SORRI, brilho: 1 }), fr(1300, { brilho: .4 }), fr(1600)],
  'moeda-cara-coroa': [fr(0), fr(200, { y: .02, scaleY: .9 }), fr(400, { y: -.12, pitch: Math.PI }), fr(650, { y: -.14, pitch: Math.PI * 2 }), fr(900, { pitch: Math.PI * 3 }), fr(1050, { y: .02, pitch: Math.PI * 4, scaleY: .9 }),
    fr(1300, { pitch: Math.PI * 4, duvida: 1, gazeY: -.03 }), fr(1700, { pitch: Math.PI * 4, ...SORRI, marcas: 1 }), fr(2000, { pitch: Math.PI * 4 })],
  // ---- cadeado (alca: .5 = alça erguida, 1 = aberta) ----
  'cad-tranca': [fr(0), fr(250, { alca: .5, y: -.02, ...ARREGALA }), fr(600, { alca: .5, y: -.03 }), fr(700, { alca: 0, y: .03, scaleX: 1.1, scaleY: .86, marcas: 1, ...FECHA }), fr(950, { y: -.01, lid: .3, ...SORRI }), fr(1300)],
  'cad-sacode': [fr(0), ...rep(8, 100, 90, (i) => ({ x: i % 2 ? .015 : -.015, rotation: i % 2 ? .05 : -.05, alca: i % 2 ? .12 : 0, leftEyeScaleY: .7, rightEyeScaleY: .7 })), fr(900, { ...SORRI, pitch: .1 }), fr(1100, { pitch: -.04 }), fr(1400)],
  'cad-espia': [fr(0), fr(300, { alca: .35, gazeY: -.05, pitch: -.08 }), fr(700, { alca: .4, gazeX: -.04, gazeY: -.05 }), fr(1100, { alca: .4, gazeX: .04, gazeY: -.05 }), fr(1400, { y: .015, scaleY: .94 }), fr(1700, SORRI), fr(1900)],
  'cad-escudo': [fr(0), fr(250, { y: .02, scaleX: 1.06, scaleY: .92 }), fr(550, { scaleX: 1.13, scaleY: 1.13, y: -.03, lid: .35, brilho: 1, marcas: 1, eyeScaleX: 1.15 }), fr(1200, { scaleX: 1.12, scaleY: 1.12, y: -.03, lid: .35, brilho: 1 }), fr(1500, { ...SORRI, brilho: .3 }), fr(1800)],
  'cad-segredo': [fr(0), fr(300, { lid: .25, leftEyeScaleY: .55, rightEyeScaleY: .55, gazeX: -.045, x: -.01 }), fr(800, { lid: .25, leftEyeScaleY: .55, rightEyeScaleY: .55, gazeX: .045, x: .01 }), fr(1200, { rotation: .08, rightWink: 1, leftEyeSmile: .7 }), fr(1600)],
  'cad-cochila': [fr(0), fr(400, { leftEyeScaleY: .4, rightEyeScaleY: .4, pitch: .08 }), fr(900, { ...FECHA, zzz: 1, pitch: .14, y: .02, rotation: .06 }), fr(1700, { ...FECHA, zzz: 1, pitch: .16, y: .025, rotation: .08 }),
    fr(1850, { ...ARREGALA, exclama: 1, y: -.05, scaleY: 1.07, marcas: 1 }), fr(2200, { lid: .3, eyeScaleX: 1.1 }), fr(2500)],
  'cad-chave': [fr(0), fr(250, { duvida: 1, gazeX: -.04, gazeY: .03, rotation: -.06 }), fr(650, { duvida: 1, gazeX: .04, gazeY: .03, rotation: .06 }), fr(1000, { ...ARREGALA, exclama: 1 }), fr(1300, { alca: 1, y: -.03, ...SORRI }),
    fr(1800, { alca: 1, ...SORRI, brilho: .8 }), fr(2100, { y: .02, scaleY: .92 }), fr(2400)],
  // ---- mais ----
  'mais-gira': [fr(0), fr(200, { scaleX: 1.06, scaleY: .94 }), fr(500, { rotation: Math.PI / 2, ...ARREGALA }), fr(700, { rotation: Math.PI / 2 * .92 }), fr(1000, { rotation: -.15, ...SORRI }), fr(1200, { rotation: .06 }), fr(1400)],
  'mais-estrela': [fr(0), ...[0, 1, 2].flatMap((i) => [fr(150 + i * 300, { scaleX: 1.12, scaleY: 1.12, brilho: 1, ...SORRI, rotation: i % 2 ? -.08 : .08 }), fr(300 + i * 300, { scaleX: .96, scaleY: .96, brilho: .6 })]), fr(1200, SORRI), fr(1500)],
  'mais-vezes': [fr(0), fr(300, { rotation: Math.PI / 4, duvida: 1, leftEyeScaleY: 1.1, rightEyeScaleY: .6, eyeTilt: .1 }), fr(800, { rotation: Math.PI / 4 + .08, duvida: 1 }), fr(1000, { rotation: Math.PI / 4 - .08, duvida: 1 }),
    fr(1300, { rotation: 0, ...ARREGALA, exclama: 1 }), fr(1600, SORRI), fr(1900)],
  'mais-abraco': [fr(0), fr(300, { scaleX: .86, scaleY: 1.06, ...FECHA, coracoes: 1 }), fr(700, { scaleX: 1.06, scaleY: .86, ...FECHA, coracoes: 1 }), fr(1100, { scaleX: .88, scaleY: 1.04, ...SORRI, coracoes: 1 }), fr(1500, { ...SORRI, coracoes: .3 }), fr(1800)],
  'mais-pulsa': [fr(0), ...TUMTUM(100, 1, { }), ...TUMTUM(800, 1.1, { ...SORRI, brilho: .6 }), fr(1500)],
  'mais-cata-vento': [fr(0), fr(200, { scaleX: 1.05, scaleY: .95, marcas: 1 }), fr(500, { rotation: Math.PI }), fr(750, { rotation: Math.PI * 2.2 }), fr(1000, { rotation: Math.PI * 3.6 }), fr(1250, { rotation: Math.PI * 4 }),
    ...rep(5, 1400, 170, (i) => ({ rotation: Math.PI * 4 + Math.sin(i * 1.5) * .12, gazeX: Math.cos(i * 1.4) * .045, gazeY: Math.sin(i * 1.4) * .04, leftEyeScaleY: .75, rightEyeScaleY: .9 })), fr(2400, { rotation: Math.PI * 4 })],
  'mais-acena': [fr(0), ...rep(6, 150, 160, (i) => ({ skew: i % 2 ? -.22 : .22, rotation: i % 2 ? .05 : -.05, ...SORRI, y: -.02 })), fr(1200, { ...SORRI, rightWink: 1 }), fr(1500)],
  // ---- seta ----
  'seta-foguete': [fr(0), fr(200, { y: .03, scaleX: 1.12, scaleY: .85, lid: .3 }), ...rep(4, 300, 70, (i) => ({ y: .03, scaleX: 1.12, scaleY: .85, x: i % 2 ? .006 : -.006, lid: .4, marcas: 1 })),
    fr(650, { y: -.7, scaleX: .85, scaleY: 1.13, marcas: 1, ...ARREGALA }), fr(900, { y: -.75 }), fr(1250, { y: .03, scaleX: 1.1, scaleY: .88 }), fr(1450, { y: -.02, ...SORRI, brilho: 1 }), fr(1800)],
  'seta-aponta': [fr(0), fr(300, { rotation: -.55, gazeX: -.045, x: -.02 }), fr(700, { rotation: -.55, gazeX: -.045, x: -.02, ...SORRI }), fr(1000, { rotation: .55, gazeX: .045, x: .02 }), fr(1400, { rotation: .55, gazeX: .045, x: .02 }),
    fr(1700, { y: -.04, scaleY: 1.06, ...SORRI, marcas: .6 }), fr(2000)],
  'seta-mira': [fr(0), fr(300, { rotation: -.25, lid: .35, leftEyeScaleY: .5, rightEyeScaleY: .5, eyeScaleX: 1.25 }), fr(800, { rotation: .2, lid: .4, leftEyeScaleY: .45, rightEyeScaleY: .45 }), fr(1100, { rotation: .05, lid: .4, leftEyeScaleY: .45, rightEyeScaleY: .45, y: .02, scaleY: .92 }),
    fr(1250, { y: -.12, scaleY: 1.12, scaleX: .9, marcas: 1, ...ARREGALA }), fr(1500, { y: .01, ...SORRI }), fr(1800)],
  'seta-zigue': [fr(0), ...rep(5, 150, 220, (i) => ({ x: i % 2 ? .05 : -.05, y: -.03 * i - .02, rotation: i % 2 ? .25 : -.25, ...SORRI })), fr(1350, { y: -.18, brilho: 1, marcas: 1, ...ARREGALA }), fr(1700, { y: .02, scaleY: .9, scaleX: 1.08 }), fr(2000)],
  'seta-mola': [fr(0), fr(150, { scaleY: .78, scaleX: 1.12, y: .04 }), fr(300, { scaleY: 1.13, scaleX: .88, y: -.08 }), fr(450, { scaleY: .85, scaleX: 1.1, y: .03 }), fr(600, { scaleY: 1.09, scaleX: .93, y: -.05 }), fr(750, { scaleY: .92, scaleX: 1.05, y: .015 }),
    fr(900, { scaleY: 1.04, y: -.02, ...SORRI }), fr(1100)],
  'seta-recorde': [fr(0), fr(250, { y: .02, scaleY: .9, scaleX: 1.06 }), fr(550, { y: -.1, scaleY: 1.13, scaleX: .88, brilho: 1, marcas: 1, exclama: 1, ...SORRI }), fr(1200, { y: -.1, scaleY: 1.13, scaleX: .88, brilho: 1, exclama: .8, ...SORRI }), fr(1500, { y: .01, brilho: .3 }), fr(1800)],
  'seta-cai': [fr(0), fr(300, { rotation: .5, ...TRISTE, y: .02 }), fr(700, { rotation: Math.PI * .85, y: .06, ...TRISTE, lid: -.8 }), fr(1200, { rotation: Math.PI * .85, y: .06, ...TRISTE, lid: -.8, suor: .6 }), fr(1400, { rotation: Math.PI * .6, lid: .4 }),
    fr(1650, { rotation: -.1, y: -.08, scaleY: 1.1, scaleX: .92, lid: .4, marcas: 1 }), fr(1900, { y: .01, ...SORRI }), fr(2200)],
  // ---- coração (saúde) ----
  bate: [fr(0), ...TUMTUM(150, 1, SORRI), ...TUMTUM(850, 1, SORRI), ...TUMTUM(1550, 1, SORRI), fr(2200)],
  'coracao-apaixonado': [fr(0), ...[-.06, .06, -.04].flatMap((r, i) => TUMTUM(100 + i * 600, 1.1, { ...SORRI, leftEyeSmile: 1, rightEyeSmile: 1, coracoes: 1, rotation: r })), fr(2000, { coracoes: .3, ...SORRI }), fr(2300)],
  'coracao-checkup': [fr(0), fr(300, { gazeY: -.05, pitch: -.08 }), fr(900, { gazeY: .05, pitch: .1, scaleX: 1.04, scaleY: 1.04 }), fr(1300, { gazeY: -.04, pitch: -.06 }), fr(1500, { scaleX: 1.06, scaleY: 1.06 }), fr(1650),
    fr(1850, { pitch: .14, ...SORRI }), fr(2050, { pitch: -.04, ...SORRI }), fr(2250, { pitch: .12, ...SORRI }), fr(2600)],
  'coracao-acelera': [fr(0), ...rep(8, 100, 130, (i) => ({ scaleX: i % 2 ? .97 : 1.1, scaleY: i % 2 ? .97 : 1.1, suor: 1, ...ARREGALA, x: i % 2 ? .004 : -.004 })), fr(1200, { suor: 1, ...ARREGALA }), fr(1500, { suor: .4, ...SORRI }), fr(1800)],
  'coracao-forte': [fr(0), fr(250, { y: .02, scaleX: 1.05, scaleY: .92 }), fr(550, { scaleX: 1.13, scaleY: 1.13, y: -.04, lid: .4, brilho: 1, marcas: 1 }), fr(900, { scaleX: 1.1, scaleY: 1.1, lid: .4, brilho: 1, rotation: -.05 }),
    fr(1200, { scaleX: 1.13, scaleY: 1.13, lid: .4, brilho: 1, rotation: .05 }), fr(1500, { ...SORRI, brilho: .4 }), fr(1800)],
  'coracao-partido': [fr(0), fr(300, { ...TRISTE, lid: -.85, y: .02 }), fr(700, { ...TRISTE, lid: -.9, lagrima: 1, skew: .1, scaleY: .93, y: .03 }), fr(1100, { ...TRISTE, lid: -.9, lagrima: 1, skew: -.1, scaleY: .93, y: .03 }),
    fr(1500, { ...TRISTE, lid: -.8, lagrima: .8, skew: .04, scaleX: 1.04, scaleY: 1.04 }), fr(1700, { lid: -.6, lagrima: .5 }), fr(2000, { ...SORRI, lid: -.3, scaleX: 1.07, scaleY: 1.07 }), fr(2400)],
  'coracao-respira': [fr(0), fr(900, { scaleX: 1.1, scaleY: 1.1, y: -.02, ...FECHA }), fr(1300, { scaleX: 1.1, scaleY: 1.1, ...FECHA }), fr(2200, { scaleX: .95, scaleY: .95, y: .015, leftEyeScaleY: .6, rightEyeScaleY: .6, leftEyeSmile: .6, rightEyeSmile: .6 }), fr(2600)],
  'coracao-abraco': [fr(0), fr(300, { scaleX: 1.1, scaleY: .88, y: .02, ...FECHA, leftEyeSmile: 1, rightEyeSmile: 1, coracoes: 1 }), fr(700, { scaleX: .92, scaleY: 1.08, ...SORRI, coracoes: 1 }), fr(1000, { scaleX: 1.08, scaleY: .9, ...FECHA, coracoes: 1 }),
    fr(1400, { ...SORRI, coracoes: .3 }), fr(1700)],
  // ---- balão (conversa) ----
  digitando: [fr(0), fr(200, { pontos: 1, gazeY: .03, leftEyeScaleY: .85, rightEyeScaleY: .85 }), ...rep(4, 500, 350, (i) => ({ pontos: 1, gazeY: .03, y: i % 2 ? -.01 : .005, scaleY: i % 2 ? 1.02 : .98, gazeX: i % 2 ? .01 : -.01 })), fr(2000, { pontos: 1 }), fr(2200)],
  'balao-fala': [fr(0), ...rep(7, 100, 140, (i) => ({ scaleY: [1.06, .95, 1.04, .96, 1.07, .97, 1.02][i], scaleX: [.96, 1.05, .97, 1.04, .95, 1.03, .99][i], y: i % 2 ? .005 : -.01, ...SORRI, rotation: Math.sin(i) * .04 })), fr(1200, SORRI), fr(1400)],
  'balao-grita': [fr(0), fr(300, { scaleX: .94, scaleY: 1.04, y: -.01, leftEyeScaleY: .8 }), fr(450, { scaleX: 1.13, scaleY: 1.13, ...ARREGALA, exclama: 1, marcas: 1 }),
    ...rep(4, 550, 70, (i) => ({ scaleX: 1.13, scaleY: 1.13, x: i % 2 ? .01 : -.01, exclama: 1, marcas: 1, ...ARREGALA })), fr(1100, { exclama: .5 }), fr(1400)],
  'balao-sussurra': [fr(0), fr(300, { scaleX: .85, scaleY: .85, rotation: .15, x: .03, y: .03, leftEyeSmile: .5, rightEyeSmile: .5, leftEyeScaleY: .6, rightEyeScaleY: .6, gazeX: .03 }),
    fr(1000, { scaleX: .85, scaleY: .85, rotation: .15, x: .03, y: .03, leftEyeSmile: .5, rightEyeSmile: .5, leftEyeScaleY: .6, rightEyeScaleY: .6, gazeX: .03, pontos: .7 }), fr(1400, { rightWink: 1, scaleX: .88, scaleY: .88 }), fr(1800)],
  'balao-pergunta': [fr(0), fr(300, { rotation: .15, duvida: 1, leftEyeScaleY: 1.1, rightEyeScaleY: .65, eyeTilt: .1, gazeY: -.03 }), fr(900, { rotation: .18, duvida: 1, x: .01, leftEyeScaleY: 1.1, rightEyeScaleY: .65, eyeTilt: .1 }), fr(1200, { rotation: -.05, duvida: .6, ...ARREGALA }), fr(1600)],
  'balao-ri': [fr(0), ...rep(8, 100, 120, (i) => ({ ...RISO, y: i % 2 ? -.025 : .008, scaleX: i % 2 ? .95 : 1.06, scaleY: i % 2 ? 1.05 : .94, rotation: i % 2 ? .06 : -.06 })), fr(1200, RISO), fr(1500)],
  'balao-pensa': [fr(0), fr(500, { y: -.04, gazeY: -.05, gazeX: .03, pitch: -.08, pontos: .8, leftEyeScaleY: .85, rightEyeScaleY: .85 }), fr(1200, { y: -.06, gazeY: -.05, gazeX: -.03, pontos: .8 }), fr(1700, { y: -.05, ...ARREGALA, brilho: 1 }), fr(2000, SORRI), fr(2300)],
  'balao-ouve': [fr(0), fr(300, { rotation: -.12, x: -.02, eyeScaleX: 1.25, leftEyeScaleY: 1.08, rightEyeScaleY: 1.08, gazeX: -.03 }),
    ...rep(3, 600, 300, (i) => ({ rotation: -.12, x: -.02, pitch: i % 2 ? -.03 : .12, gazeX: -.03, ...(i > 1 ? SORRI : {}) })), fr(1600, { rotation: -.05 }), fr(1900)],
});
// Roteiros das telas: saúde financeira (vira coração e faz o check-up), retrospectiva (o Cifrão que relembra o mês) e conversa (balão).
const ROTEIROS = {
  'saude-scan': ['forma:coracao', 'coracao-checkup'],
  'saude-otima': ['forma:coracao', 'coracao-checkup', 'coracao-forte', 'forma:cifrao', 'campeao'],
  'saude-boa': ['forma:coracao', 'coracao-checkup', 'bate', 'feliz'],
  'saude-atencao': ['forma:coracao', 'coracao-checkup', 'coracao-brinca', 'anima'],
  'saude-baixa': ['forma:coracao', 'coracao-checkup', 'coracao-respira', 'forma:cifrao', 'anima'],
  'retro-abre': ['forma:cifrao', 'aceno', 'feliz'],
  'retro-sobrou': ['forma:moeda', 'moeda-pilha', 'moeda-reluz'],
  'retro-gastos': ['forma:cifrao', 'analisa', 'calculando'],
  'retro-investiu': ['forma:seta', 'seta-zigue'],
  'retro-cresceu': ['forma:seta', 'seta-recorde', 'forma:cifrao', 'campeao'],
  'retro-caiu': ['olha-baixo', 'anima'],
  'retro-estavel': ['forma:cifrao', 'sim', 'feliz'],
  'retro-fim': ['forma:cifrao', 'tchau'],
  'chat-oi': ['aceno', 'feliz'],
  'chat-escuta': ['forma:balao', 'balao-ouve'],
  'chat-digitando': ['forma:balao', 'digitando'],
  'chat-pensando': ['forma:balao', 'balao-pensa', 'digitando'],
  'chat-responde': ['forma:balao', 'balao-fala', 'forma:cifrao', 'piscadela'],
  'chat-boa-noticia': ['forma:balao', 'balao-grita', 'forma:cifrao', 'campeao'],
  'chat-alerta': ['forma:balao', 'balao-grita', 'forma:cifrao', 'opa'],
  'chat-duvida': ['forma:balao', 'balao-pergunta', 'forma:cifrao', 'investiga'],
  'chat-dinheiro': ['forma:moeda', 'moeda-reluz', 'forma:cifrao', 'chuva-de-dinheiro'],
  'chat-obrigado': ['reverencia', 'apaixonado'],
  'chat-erro': ['desculpa', 'determinado'],
  // o que ele vê na tela, virando a forma certa: sonho, ideia, crescimento, dinheiro, carinho e conquista
  've-sonho': ['forma:estrela', 'estrela-brilha'], 've-conquista': ['forma:estrela', 'estrela-roda'], 've-ideia': ['forma:lampada', 'lampada-acende'], 've-cresce': ['forma:seta', 'sobe'],
  've-dinheiro': ['forma:moeda', 'moeda-quica'], 've-amor': ['forma:coracao', 'coracao-voa'],
  // valores escondidos/mostrados: vira cadeado e tranca, ou destranca
  'privado-on': ['forma:cadeado', 'cad-tranca', 'cad-segredo'],
  'privado-off': ['forma:cadeado', 'destranca'],
};
/* Lapidadas em 23/12/2026 (pedido do Nathan): antecipação, pose que segura, assentamento. Choro e raiva não entram em sorteio nenhum: só quando a tela pede. */
const DOCE = { lid: -.62, leftEyeScaleY: 1.1, rightEyeScaleY: 1.1, eyeScaleX: 1.12, gazeY: .008 }, ZANGA = { lid: .72, leftEyeScaleY: .86, rightEyeScaleY: .86, eyeScaleX: 1.05 }, ABRE = (v) => ({ leftEyeScaleY: v, rightEyeScaleY: v }), PISCA = (v) => ({ leftWink: v, rightWink: v }), RI = (v) => ({ leftEyeSmile: v, rightEyeSmile: v });
const volta = (s) => [fr(0), fr(210, { y: .03, scaleX: 1.1, scaleY: .86, rotation: -.14 * s, ...ABRE(.85) }), fr(430, { y: -.085, rotation: Math.PI * .62 * s, scaleX: .96, scaleY: 1.06, ...RI(1) }), fr(640, { y: -.11, rotation: Math.PI * 1.32 * s, ...RI(1) }),
  fr(850, { y: .022, rotation: (Math.PI * 2 + .09) * s, scaleX: 1.1, scaleY: .87, ...RI(1) }), fr(1020, { y: -.018, rotation: (Math.PI * 2 - .03) * s, scaleX: .98, scaleY: 1.03, brilho: 1, ...RI(1) }), fr(1350, { rotation: Math.PI * 2 * s, brilho: .7, ...RI(1) }), fr(1650, { rotation: Math.PI * 2 * s })];
const LAPIDADAS = {
  // piscadinha: inclina, fecha um olho sorrindo, segura com uma faísca e volta
  wink: [fr(0), fr(150, { rotation: -.045, y: .012, scaleX: 1.035, scaleY: .965, gazeX: -.01 }), fr(330, { rotation: .11, x: .012, y: -.026, scaleX: .985, scaleY: 1.03, rightWink: 1, leftEyeScaleY: 1.06, gazeX: .01 }),
    fr(720, { rotation: .125, x: .013, y: -.022, rightWink: 1, leftEyeScaleY: 1.04, gazeX: .01, brilho: .8 }), fr(900, { rotation: .02, y: .008, scaleX: 1.02, scaleY: .98 }), fr(1150)],
  'piscada-dupla': [fr(0), fr(190, { rotation: .085, x: .009, y: -.016, rightWink: 1 }), fr(380, { rotation: .09, x: .009, y: -.014, rightWink: 1 }), fr(520, { y: .01, scaleX: 1.03, scaleY: .97 }), fr(690, { rotation: -.085, x: -.009, y: -.016, leftWink: 1 }), fr(880, { rotation: -.09, x: -.009, y: -.014, leftWink: 1 }),
    fr(1030, { y: .01, scaleX: 1.03, scaleY: .97 }), fr(1230, { y: -.016, brilho: .8, ...RI(1) }), fr(1600, { y: -.01, brilho: .5, ...RI(1) }), fr(1850)],
  // percebeu algo: olha de lado, congela, e se vira para a pessoa num salto curto de olhos abertos
  notice: [fr(0), fr(200, { gazeX: -.036, rotation: -.035 }), fr(500, { gazeX: -.042, gazeY: -.006, rotation: -.05, ...ABRE(.94) }), fr(620, { y: .018, scaleX: 1.05, scaleY: .93, ...PISCA(.7) }), fr(780, { y: -.05, scaleX: .965, scaleY: 1.065, rotation: .03, marcas: 1, eyeScaleX: 1.12, ...ABRE(1.17) }),
    fr(980, { y: .004, scaleX: 1.025, scaleY: .98, marcas: 1, eyeScaleX: 1.1, ...ABRE(1.14) }), fr(1320, { y: -.006, marcas: .8, ...ABRE(1.08) }), fr(1700)],
  // "ei, aqui!": dois pulinhos tombando de lado e um sorriso
  ei: [fr(0), fr(150, { y: .02, scaleX: 1.07, scaleY: .91 }), fr(310, { y: -.05, scaleX: .96, scaleY: 1.06, rotation: .1, marcas: 1, ...ABRE(1.12) }), fr(460, { y: .018, scaleX: 1.07, scaleY: .92, rotation: .02, marcas: .8 }), fr(620, { y: -.045, scaleX: .96, scaleY: 1.06, rotation: -.09, marcas: 1, ...ABRE(1.12) }),
    fr(780, { y: .016, scaleX: 1.06, scaleY: .94, rotation: -.02, marcas: .4 }), fr(980, { y: -.008, rotation: .04, ...RI(1) }), fr(1400, { rotation: .045, ...RI(1) }), fr(1650)],
  susto: [fr(0), fr(80, { y: .022, scaleX: 1.07, scaleY: .9, ...ABRE(.8) }), fr(200, { y: -.058, scaleX: .94, scaleY: 1.08, marcas: 1, eyeScaleX: 1.12, ...ABRE(1.22) }), ...rep(5, 270, 55, (i) => ({ x: (i % 2 ? .008 : -.008) * (1 - i / 6), y: -.03 + i * .006, scaleX: .97, scaleY: 1.03, marcas: 1, eyeScaleX: 1.1, ...ABRE(1.2) })),
    fr(700, { y: .012, scaleX: 1.03, scaleY: .97, marcas: .5, ...ABRE(1.12) }), fr(840, { y: .008, ...PISCA(1) }), fr(980, { ...ABRE(1.04) }), fr(1350)],
  // dorme respirando fundo; o laço volta aos 400 ms, por isso o primeiro e o último quadro são iguais
  dormindo: [fr(0), fr(400, { ...FECHA, zzz: 1, rotation: .07, y: .024, scaleY: .955, scaleX: 1.035 }), fr(1700, { ...FECHA, zzz: 1, rotation: .085, y: .008, scaleY: 1.015, scaleX: .995 }), fr(3200, { ...FECHA, zzz: 1, rotation: .07, y: .024, scaleY: .955, scaleX: 1.035 })],
  // acorda com calma: espia com um olho, desiste, espreguiça de olhos fechados e abre os dois
  acordando: [fr(0, { ...FECHA, rotation: .07, y: .024, scaleY: .955, scaleX: 1.035 }), fr(420, { leftWink: .3, rightWink: 1, rotation: .055, y: .018, scaleY: .97, scaleX: 1.02 }), fr(760, { leftWink: .35, rightWink: 1, rotation: .055, y: .018, gazeX: .012, scaleY: .97, scaleX: 1.02 }), fr(960, { ...FECHA, rotation: .04, y: .026, scaleY: .94, scaleX: 1.05 }),
    fr(1350, { ...FECHA, y: -.045, rotation: -.035, scaleY: 1.12, scaleX: .93 }), fr(1750, { ...FECHA, y: -.05, rotation: .035, scaleY: 1.13, scaleX: .925 }), fr(1980, { y: .016, scaleY: .95, scaleX: 1.05, ...ABRE(1.06) }), fr(2120, { y: .004, ...PISCA(1) }), fr(2280, { y: -.006, ...ABRE(1.06) }), fr(2700)],
  // o mesmo, rápido (abertura do onboarding)
  desperta: [fr(0, { ...FECHA, rotation: .06, y: .02, scaleY: .96, scaleX: 1.03 }), fr(260, { leftWink: .25, rightWink: 1, rotation: .045, y: .014 }), fr(620, { leftWink: .3, rightWink: 1, rotation: .045, y: .014, gazeX: .012 }), fr(760, { ...FECHA, y: .028, scaleY: .92, scaleX: 1.06 }),
    fr(960, { y: -.045, scaleY: 1.07, scaleX: .96, marcas: 1, ...ABRE(1.14) }), fr(1160, { y: .008, scaleY: .975, scaleX: 1.025, marcas: .7, ...ABRE(1.08) }), fr(1300, { ...PISCA(1) }), fr(1440, { ...ABRE(1.03) }), fr(1800)],
  // cabeceia de sono e se segura
  sonolento: [fr(0), fr(600, { y: .008, gazeY: .016, ...PISCA(.4) }), fr(900, { ...PISCA(.3), y: .006 }), fr(1450, { ...FECHA, y: .036, rotation: .085, scaleY: .955, scaleX: 1.03 }), fr(1700, { ...FECHA, y: .042, rotation: .1, scaleY: .945, scaleX: 1.035 }), fr(1860, { y: -.018, rotation: -.02, scaleY: 1.045, scaleX: .975, ...ABRE(1.1) }), fr(2100, { ...ABRE(1.05) }), fr(2240, { ...PISCA(1) }), fr(2380), fr(2600)],
  bocejo: [fr(0), fr(350, { y: .014, scaleY: .96, scaleX: 1.02, ...PISCA(.45) }), fr(900, { y: -.04, scaleY: 1.11, scaleX: .93, rotation: -.035, ...FECHA }), fr(1450, { y: -.045, scaleY: 1.12, scaleX: .925, rotation: .03, ...FECHA }), fr(1720, { y: .02, scaleY: .95, scaleX: 1.045, ...FECHA }), fr(1950, { ...PISCA(.4) }), fr(2080, { ...PISCA(.9) }), fr(2250), fr(2500)],
  triste: [fr(0), fr(450, { ...DOCE, y: .022, rotation: .03, scaleY: .965, scaleX: 1.025 }), fr(1300, { ...DOCE, y: .03, rotation: .045, scaleY: .955, scaleX: 1.03, gazeX: -.012, gazeY: .02 }), fr(1600, { ...DOCE, y: .03, rotation: .04, scaleY: .955, scaleX: 1.03, ...PISCA(.9) }), fr(1780, { ...DOCE, y: .026, rotation: .035, scaleY: .96, scaleX: 1.025 }), fr(2500, { ...DOCE, y: .022, rotation: .03, scaleY: .965, scaleX: 1.02, gazeY: -.004 }), fr(3000)],
  // choro contido: os olhos enchem, dois soluços curtos e as lágrimas escorrem
  chorando: [fr(0), fr(450, { ...DOCE, y: .018, scaleY: .97, scaleX: 1.02 }), fr(900, { ...DOCE, y: .022, scaleY: .965, scaleX: 1.025, lagrima: .6 }), ...[0, 1, 2].flatMap((i) => [fr(1150 + i * 620, { ...DOCE, y: .004, scaleY: 1.02, scaleX: .985, lagrima: 1 }), fr(1300 + i * 620, { ...DOCE, y: .036, scaleY: .945, scaleX: 1.04, lagrima: 1, ...PISCA(.55) }), fr(1560 + i * 620, { ...DOCE, y: .024, scaleY: .965, scaleX: 1.025, lagrima: 1 })]),
    fr(3300, { ...DOCE, y: .02, scaleY: .97, lagrima: .4 }), fr(3800)],
  // bravo: infla, treme, bufa virando o rosto de olhos fechados e espia para ver se deu certo
  bravo: [fr(0), fr(180, { y: .016, scaleX: 1.04, scaleY: .95, lid: .3 }), fr(420, { ...ZANGA, y: -.012, scaleX: 1.075, scaleY: .985, raiva: 1 }), ...rep(7, 500, 55, (i) => ({ ...ZANGA, x: (i % 2 ? .008 : -.008) * (1 - i / 8), y: -.01, scaleX: 1.075, scaleY: .98, raiva: 1 })), fr(1100, { ...ZANGA, scaleX: 1.05, scaleY: .98, raiva: 1 }),
    fr(1360, { ...FECHA, rotation: -.085, x: -.014, y: -.01, scaleX: 1.02, raiva: .5 }), fr(1900, { ...FECHA, rotation: -.09, x: -.014, y: -.006 }), fr(2100, { leftWink: 1, rightWink: .15, rotation: -.075, x: -.012, gazeX: .02 }), fr(2500, { leftWink: 1, rightWink: .15, rotation: -.07, x: -.012, gazeX: .022 }), fr(2850)],
  irritado: [fr(0), fr(220, { lid: .4, ...ABRE(.78), y: .006 }), fr(700, { lid: .45, ...ABRE(.74), gazeX: .03, rotation: .02 }), fr(900, { ...FECHA, y: -.012, scaleY: 1.03, scaleX: .985 }), fr(1250, { ...FECHA, y: .02, scaleY: .95, scaleX: 1.04 }), fr(1450, { lid: .15, ...ABRE(.9) }), fr(1750)],
  // olhos: volta inteira, e espreitar de um lado e do outro
  revira: [fr(0), ...rep(9, 180, 95, (i) => ({ gazeX: .032 * Math.sin(i / 8 * Math.PI * 2), gazeY: -.028 * Math.cos(i / 8 * Math.PI * 2), rotation: .03 * Math.sin(i / 8 * Math.PI * 2), ...ABRE(1.04) })), fr(1090, { ...PISCA(1), y: .006 }), fr(1220, { ...ABRE(1.02) }), fr(1500)],
  espreita: [fr(0), fr(170, { gazeX: -.038, rotation: -.02, ...ABRE(.88) }), fr(600, { gazeX: -.04, rotation: -.024, ...ABRE(.86) }), fr(720, { gazeX: .038, rotation: .02, ...ABRE(.88) }), fr(1150, { gazeX: .04, rotation: .024, ...ABRE(.86) }), fr(1290, { ...PISCA(1), y: .006 }), fr(1430, { ...ABRE(1.06), y: -.008 }), fr(1900, { ...ABRE(1.03) }), fr(2100)],
  // cambalhota de lado, com o rosto sempre para a frente
  estrelinha: volta(1), 'estrelinha-esq': volta(-1),
};
Object.assign(K, LAPIDADAS); for (const k of Object.keys(LAPIDADAS)) delete DURACAO[k];
Object.defineProperties(K, Object.getOwnPropertyDescriptors(window.CIF_GESTOS || {})); Object.assign(DURACAO, window.CIF_DUR);
for (const k of Object.keys(K)) if (DURACAO[k] == null) DURACAO[k] = K[k][K[k].length - 1].at;
// Nomes da cartilha → sequências.
const EXPRESSOES = { neutro: null, plim: 'moeda', calculando: 'conta', susto: 'susto', festa: 'pulinhos', sim: 'sim', nao: 'nao', carinho: 'carinho', espiada: 'olhada', orgulho: 'estica', frio: 'tremor', curioso: 'glance-right', animado: 'hop', sonolento: 'sonolento', confuso: 'confuso', irritado: 'irritado', surpreso: 'notice', confiante: 'proud', comemorando: 'milestone', pensando: 'focus', espiando: 'glance-left', desorientado: 'erro', piscadela: 'wink', giro: 'spin', cambalhota: 'flip', gelatina: 'gelatina', cocegas: 'cocegas', timido: 'timido', espreguica: 'espreguica', danca: 'danca', espirro: 'espirro', soluco: 'soluco', derrete: 'derrete', segue: 'segue', brilha: 'brilha', tonto: 'tonto' };
const CHAVES = Object.keys(REPOUSO);
/* Personalidades (Ajustes > Seu Cifrão): o mesmo Cifrão, só o rosto muda. olhos: '' = os de sempre (com brilho),
   'liso' = sem a sombra e o brilho do olho, 'pilula' = olhos sérios em pílula, retos e inclinados; bochecha = rubor.
   Vale o data-perso do próprio Cifrão ou o da página (html[data-cif-perso]). */
const PERSO = { liso: { liso: 1 }, pilula: { liso: 1 }, fofo: { bochecha: 1 } }; // cilios e sobrancelha: em volta do olho, só na pele 3D (extras, em cifrao-3d.js)
// opções do Cifrão (Ajustes > Seu Cifrão): o data-* do próprio Cifrão manda; senão vale o html[data-cif-*] da página
const opcao = (a, k) => a.host.dataset[k] ?? document.documentElement.dataset['cif' + k[0].toUpperCase() + k.slice(1)] ?? '';
const persoDe = (a) => PERSO[a.olhos] || {};
const ANG = (k) => k === 'yaw' || k === 'pitch' || k === 'rotation';
function seq(nome, t) {
  const frames = K[nome], total = DURACAO[nome];
  const el = Math.max(0, Math.min(total, t));
  let a = frames[0], b = frames[frames.length - 1];
  for (let i = 1; i < frames.length; i++) if (frames[i].at >= el) { a = frames[i - 1]; b = frames[i]; break; }
  // curva que passa pelos quadros sem parar em cada um (Hermite monótona): só freia onde o movimento muda de sentido ou segura
  const span = b.at - a.at, raw = span <= 0 ? 1 : (el - a.at) / span, w = raw * raw * (3 - 2 * raw), ia = frames.indexOf(a), z0 = frames[ia - 1], z1 = frames[frames.indexOf(b) + 1], r1 = raw * (1 - raw) * (1 - raw), r2 = raw * raw * (raw - 1);
  const out = {}, V = (f, k) => f.pose[k] ?? REPOUSO[k], inc = (d, e) => (d * e <= 0 ? 0 : 2 * d * e / (d + e));
  for (const k of CHAVES) {
    const from = V(a, k), to = V(b, k); if (from === to || span <= 0) { out[k] = to; continue; }
    const d = (to - from) / span, m0 = z0 && a.at > z0.at ? inc((from - V(z0, k)) / (a.at - z0.at), d) : 0, m1 = z1 && z1.at > b.at ? inc(d, (V(z1, k) - to) / (z1.at - b.at)) : 0;
    out[k] = from + (to - from) * w + span * (m0 * r1 + m1 * r2);
  }
  return out;
}
function mistura(from, to, amount) {
  const w = Math.min(1, Math.max(0, amount)), e = w * w * (3 - 2 * w), r = { ...to };
  for (const k of CHAVES) {
    const raw = (to[k] ?? REPOUSO[k]) - (from[k] ?? REPOUSO[k]);
    const d = ANG(k) ? Math.atan2(Math.sin(raw), Math.cos(raw)) : raw;
    r[k] = (from[k] ?? REPOUSO[k]) + d * e;
  }
  return r;
}

/* Atenção: olha para alvos, corrige o olhar, troca expressão, respira e pisca.
   Avança só em fronteiras de atenção; a taxa de quadros nunca escolhe nada. */
const ALVOS = [{ id: 'f', x: 0, y: 0 }, { id: 'u', x: 0, y: -1 }, { id: 'd', x: 0, y: 1 }, { id: 'ul', x: -.8, y: -.85 }, { id: 'ur', x: .8, y: -.85 }, { id: 'dl', x: -.8, y: .85 }, { id: 'dr', x: .8, y: .85 }, { id: 'l', x: -1, y: 0 }, { id: 'r', x: 1, y: 0 }];
const EXPR = ['open', 'smile', 'surprised', 'soft']; // o olhar de desconfiança (um olho menor) saiu do sorteio: só em gestos que pedem
const olhos = (p) => ({ eyeScaleX: p.eyeScaleX, leftEyeScaleY: p.leftEyeScaleY, rightEyeScaleY: p.rightEyeScaleY, eyeSpacing: p.eyeSpacing, eyeTilt: p.eyeTilt, leftEyeSmile: p.leftEyeSmile, rightEyeSmile: p.rightEyeSmile });
const sorteio = (r) => { r.seed = (r.seed * 16807) % 2147483647; return (r.seed - 1) / 2147483646; };
const lim = (v, l = 1) => Math.min(l, Math.max(-l, v));
const ease = (v) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
function escolheExpressao(r) {
  const start = Math.floor(sorteio(r) * EXPR.length);
  let kind = EXPR[start];
  if (kind === r.exprKind) kind = EXPR[(start + 1) % EXPR.length];
  const side = sorteio(r) > .5 ? 1 : -1, a = sorteio(r), focused = r.mode === 'curious';
  r.exprKind = kind; r.exprFrom = olhos(r.pose); r.exprElapsed = 0;
  r.exprDuration = 190 + sorteio(r) * 190; r.exprNext = 720 + sorteio(r) * (focused ? 790 : 620);
  const e = { eyeScaleX: 1.04 + a * .12, leftEyeScaleY: 1.02 + side * .035, rightEyeScaleY: 1.02 - side * .035, eyeSpacing: .96 + a * .045, eyeTilt: side * .025, leftEyeSmile: 0, rightEyeSmile: 0 };
  if (kind === 'smile') Object.assign(e, { eyeScaleX: 1.19 + a * .18, leftEyeScaleY: .92 + a * .13, rightEyeScaleY: 1.02 - a * .12, leftEyeSmile: .81 + a * .19, rightEyeSmile: .96 - a * .12, eyeTilt: side * .065 });
  else if (kind === 'surprised') Object.assign(e, { eyeScaleX: focused ? 1.23 : 1.39 + a * .17, leftEyeScaleY: 1.19 + a * .12, rightEyeScaleY: 1.24 - a * .05, eyeSpacing: 1.04 });
  else if (kind === 'skeptical') Object.assign(e, { eyeScaleX: 1.18 + a * .11, leftEyeScaleY: side < 0 ? .47 : 1.08, rightEyeScaleY: side > 0 ? .47 : 1.08, eyeTilt: side * .13, leftEyeSmile: side < 0 ? .17 : 0, rightEyeSmile: side > 0 ? .17 : 0 });
  else if (kind === 'soft') Object.assign(e, { eyeScaleX: 1.12 + a * .09, leftEyeScaleY: .79 + a * .08, rightEyeScaleY: .84 - a * .06, leftEyeSmile: .3 + a * .13, rightEyeSmile: .43 - a * .13 });
  r.exprTarget = e;
}
function comecaAlvo(r, id, pt, kind) {
  const x = lim(pt.x), y = lim(pt.y), follow = Math.max(0, Math.min(1, pt.bodyFollow ?? .85));
  const eyesOnly = kind === 'eyes' || follow === 0;
  r.prevGoal = r.goalId; r.goalId = id; r.goalKind = kind; r.goalElapsed = 0;
  r.goalDuration = (1100 + sorteio(r) * 1250) + (kind === 'profile' ? 350 : 0);
  r.bodyDelay = 170 + sorteio(r) * 210; r.bodyDuration = 410 + sorteio(r) * 310;
  r.eyeDuration = 85 + sorteio(r) * 65; r.eyeElapsed = 0;
  r.eyeFromX = r.pose.gazeX; r.eyeFromY = r.pose.gazeY;
  r.eyeToX = x * (.052 + sorteio(r) * .01); r.eyeToY = y * (.062 + sorteio(r) * .011);
  r.correctionAt = 320 + sorteio(r) * 230; r.profileRedirected = false;
  r.semVertical = Math.abs(y) > .5 ? 0 : r.semVertical + 1;
  r.semOlhos = eyesOnly ? 0 : r.semOlhos + 1;
  r.semPerfil = kind === 'profile' ? 0 : r.semPerfil + 1;
  r.from = { ...r.pose };
  const yaw = kind === 'profile' ? x * (.79 + sorteio(r) * .1) : x * .65 * follow;
  const squint = kind === 'profile' ? .06 : y > .5 ? .07 : -.035;
  r.target = { ...REPOUSO, yaw: eyesOnly ? r.pose.yaw : yaw, pitch: eyesOnly ? r.pose.pitch : -y * .22 * follow,
    rotation: eyesOnly ? r.pose.rotation : x * .045 - y * .015, x: eyesOnly ? r.pose.x : x * .014 * follow,
    y: eyesOnly ? lim(r.pose.y, .012) : -.006 - Math.abs(y) * .006, gazeX: r.eyeToX, gazeY: r.eyeToY,
    eyeScaleX: 1.04 + sorteio(r) * .13, leftEyeScaleY: 1 - squint + x * .055, rightEyeScaleY: 1 - squint - x * .055,
    eyeSpacing: 1 - Math.abs(x) * .045, eyeTilt: x * .035 };
  if (r.exprElapsed >= r.exprDuration || r.elapsed === 0) escolheExpressao(r);
}
function escolheAlvo(r) {
  const start = Math.floor(sorteio(r) * ALVOS.length), focused = r.mode === 'curious';
  const needsV = r.semVertical >= 2, needsP = !focused && !needsV && r.semPerfil >= 5;
  let sel;
  for (let pass = 0; pass < 2 && !sel; pass++) for (let o = 0; o < ALVOS.length; o++) {
    const c = ALVOS[(start + o) % ALVOS.length];
    if (c.id === r.goalId || c.id === r.prevGoal) continue;
    if (focused && c.y < .5) continue;
    if (pass === 0 && needsV && Math.abs(c.y) < .5) continue;
    if (pass === 0 && needsP && Math.abs(c.x) < 1) continue;
    sel = c; break;
  }
  if (!sel) return;
  const side = Math.abs(sel.x) === 1, profile = !focused && side && (needsP || sorteio(r) > .35);
  const eyesOnly = focused || (!profile && (r.semOlhos >= 2 || sorteio(r) < .42));
  comecaAlvo(r, sel.id, sel, profile ? 'profile' : eyesOnly ? 'eyes' : 'look');
}
function novaAtencao(seed = 1) {
  const r = { seed: Math.abs(Math.floor(seed)) % 2147483646 + 1, mode: 'idle', elapsed: 0, goalId: 'f', prevGoal: 'f', goalKind: 'look',
    goalElapsed: 0, goalDuration: 0, semVertical: 0, semOlhos: 0, semPerfil: 0, from: { ...REPOUSO }, target: { ...REPOUSO }, pose: { ...REPOUSO },
    bodyDelay: 0, bodyDuration: 1, eyeElapsed: 0, eyeDuration: 1, eyeFromX: 0, eyeFromY: 0, eyeToX: 0, eyeToY: 0, correctionAt: 0, profileRedirected: false,
    exprKind: 'open', exprFrom: olhos(REPOUSO), exprTarget: olhos(REPOUSO), exprElapsed: 0, exprDuration: 1, exprNext: 0,
    blinkWait: 0, blinkElapsed: -1, blinkDuration: 200, doubleBlink: false, breathPeriod: 0, breathPhase: 0 };
  r.blinkWait = 950 + sorteio(r) * 2450; r.breathPeriod = 3100 + sorteio(r) * 1450; r.breathPhase = sorteio(r) * Math.PI * 2;
  escolheAlvo(r);
  return r;
}
function dirigeAtencao(cur, alvo) { const r = { ...cur }; comecaAlvo(r, 'ctx', alvo, 'context'); return r; }
function passoAtencao(cur, dt) {
  const r = { ...cur }, d = Math.max(0, Math.min(80, dt));
  r.elapsed += d; r.goalElapsed += d; r.eyeElapsed += d; r.exprElapsed += d;
  if (r.goalElapsed >= r.goalDuration) escolheAlvo(r);
  if (r.exprElapsed >= r.exprNext) escolheExpressao(r);
  if (r.goalElapsed >= r.correctionAt) {
    r.eyeFromX = r.pose.gazeX; r.eyeFromY = r.pose.gazeY; r.eyeElapsed = 0; r.eyeDuration = 65 + sorteio(r) * 65;
    if (r.goalKind === 'profile' && !r.profileRedirected && r.goalElapsed >= r.bodyDelay + r.bodyDuration) {
      const s = r.target.yaw < 0 ? -1 : 1;
      r.eyeToX = -s * (.02 + sorteio(r) * .025); r.eyeToY = (sorteio(r) > .5 ? 1 : -1) * (.037 + sorteio(r) * .026); r.profileRedirected = true;
    } else { r.eyeToX = lim(r.target.gazeX + (sorteio(r) - .5) * .027, .063); r.eyeToY = lim(r.target.gazeY + (sorteio(r) - .5) * .03, .072); }
    r.correctionAt += 310 + sorteio(r) * 310;
  }
  let blink = 0;
  if (r.blinkElapsed < 0) { r.blinkWait -= d; if (r.blinkWait <= 0) { r.blinkElapsed = 0; r.blinkDuration = 170 + sorteio(r) * 65; } }
  else {
    r.blinkElapsed += d;
    const p = r.blinkElapsed / r.blinkDuration;
    blink = p < .32 ? ease(p / .32) : 1 - ease((p - .32) / .68);
    if (p >= 1) {
      r.blinkElapsed = -1;
      if (r.doubleBlink) { r.doubleBlink = false; r.blinkWait = 2000 + sorteio(r) * 4200; }
      else if (sorteio(r) < .21) { r.doubleBlink = true; r.blinkWait = 85 + sorteio(r) * 100; }
      else r.blinkWait = 2000 + sorteio(r) * 4200;
    }
  }
  const body = ease((r.goalElapsed - r.bodyDelay) / r.bodyDuration), ex = ease(r.exprElapsed / r.exprDuration), ey = ease(r.eyeElapsed / r.eyeDuration);
  const f = r.from, t = r.target, ef = r.exprFrom, et = r.exprTarget;
  const breath = Math.sin(r.elapsed / r.breathPeriod * Math.PI * 2 + r.breathPhase);
  const dx = Math.sin(r.elapsed / 293 + r.breathPhase) * .002, dy = Math.sin(r.elapsed / 367 + r.breathPhase * .7) * .0027, ap = Math.sin(r.elapsed / 241 + r.breathPhase) * .025;
  const L = (a, b, w) => a + (b - a) * w;
  r.pose = { ...REPOUSO, yaw: L(f.yaw, t.yaw, body), pitch: L(f.pitch, t.pitch, body), rotation: L(f.rotation, t.rotation, body), x: L(f.x, t.x, body), y: L(f.y, t.y, body),
    scaleX: 1 - breath * .004, scaleY: 1 + breath * .007,
    gazeX: lim(L(r.eyeFromX, r.eyeToX, ey) + dx, .065), gazeY: lim(L(r.eyeFromY, r.eyeToY, ey) + dy, .075),
    eyeScaleX: L(ef.eyeScaleX, et.eyeScaleX, ex) + ap * .5, leftEyeScaleY: L(ef.leftEyeScaleY, et.leftEyeScaleY, ex) + ap, rightEyeScaleY: L(ef.rightEyeScaleY, et.rightEyeScaleY, ex) - ap * .7,
    eyeSpacing: L(ef.eyeSpacing, et.eyeSpacing, ex), eyeTilt: L(ef.eyeTilt, et.eyeTilt, ex), leftEyeSmile: L(ef.leftEyeSmile, et.leftEyeSmile, ex), rightEyeSmile: L(ef.rightEyeSmile, et.rightEyeSmile, ex),
    leftWink: blink, rightWink: blink };
  return r;
}

/* Desenho. Caixa 1000×1000, centro do corpo em (500, 520). */
const NS = 'http://www.w3.org/2000/svg';
const menos = window.matchMedia('(prefers-reduced-motion: reduce)');
const atores = new Set();
let serial = 0;
// clipPath não aceita <g>: o caminho entra direto.
// Silhueta do Cifrão fluido, vetorizada do desenho do Nathan (caixa 1000×1000, centro em 500,520). Os olhos são formas à parte, recortadas sobre o corpo.
const CORPO = `<path d="M532.0 108.0 C543.2 107.0 555.1 106.1 566.0 108.1 C576.9 110.1 589.8 113.3 597.4 120.3 C604.9 127.2 610.3 139.6 611.5 150.0 C612.6 160.5 606.2 172.1 604.1 183.0 C601.9 193.9 594.4 208.4 598.5 215.7 C602.7 222.9 618.1 224.9 628.8 226.6 C639.5 228.3 651.5 225.5 662.8 225.7 C674.2 225.9 685.6 226.2 696.8 227.9 C708.0 229.6 719.3 232.1 729.8 236.1 C740.3 240.1 750.9 245.3 759.8 252.0 C768.8 258.7 777.2 267.2 783.3 276.5 C789.5 285.7 794.4 296.8 796.7 307.6 C798.9 318.4 799.1 330.6 796.9 341.4 C794.6 352.2 789.3 363.1 783.0 372.2 C776.6 381.3 767.8 389.3 758.7 395.9 C749.7 402.5 739.0 407.2 728.7 411.9 C718.4 416.7 707.3 419.7 697.0 424.4 C686.7 429.1 673.4 432.5 666.9 440.0 C660.3 447.6 654.9 461.5 657.8 469.8 C660.8 478.1 675.0 484.1 684.6 489.9 C694.2 495.7 705.3 499.2 715.4 504.5 C725.4 509.7 735.6 514.9 744.9 521.3 C754.3 527.7 763.6 534.7 771.3 542.8 C779.0 551.0 786.0 560.4 791.3 570.3 C796.6 580.2 800.8 591.2 803.2 602.1 C805.7 613.1 806.6 624.7 806.0 636.0 C805.4 647.2 802.9 658.6 799.7 669.4 C796.4 680.2 791.9 690.9 786.4 700.7 C780.8 710.5 773.9 719.8 766.3 728.1 C758.7 736.4 749.9 744.0 740.7 750.5 C731.5 757.0 721.2 762.2 711.1 767.3 C700.9 772.3 690.2 776.3 679.8 780.7 C669.3 785.2 658.4 788.7 648.3 793.8 C638.2 798.9 627.0 803.6 619.3 811.3 C611.7 819.1 607.1 830.2 602.3 840.4 C597.6 850.6 596.1 862.5 590.8 872.4 C585.5 882.3 578.6 891.9 570.6 899.6 C562.5 907.2 552.5 913.6 542.4 918.4 C532.3 923.2 521.0 926.4 509.9 928.7 C498.9 930.9 487.4 932.2 476.1 932.0 C464.9 931.8 452.2 931.9 442.4 927.6 C432.7 923.3 421.0 915.3 417.5 906.3 C414.0 897.2 418.3 883.9 421.5 873.3 C424.7 862.8 438.0 851.1 436.7 843.0 C435.4 834.8 423.2 827.1 413.8 824.3 C404.3 821.6 391.1 826.0 379.8 826.6 C368.4 827.1 357.1 827.7 345.7 827.4 C334.4 827.1 322.9 826.7 311.8 824.7 C300.7 822.7 289.4 819.9 279.1 815.5 C268.8 811.1 258.4 805.4 250.0 798.1 C241.5 790.8 233.7 781.6 228.6 771.8 C223.5 762.0 220.0 750.2 219.5 739.3 C218.9 728.3 221.3 716.3 225.3 706.0 C229.2 695.6 235.9 685.6 243.3 677.3 C250.8 669.0 260.2 661.9 269.8 656.1 C279.4 650.3 290.2 645.7 301.0 642.5 C311.7 639.3 323.2 637.4 334.4 636.7 C345.7 636.1 357.2 637.1 368.4 638.5 C379.6 640.0 390.7 643.0 401.7 645.6 C412.7 648.3 423.5 652.2 434.6 654.6 C445.6 657.0 457.0 660.0 468.1 659.9 C479.3 659.8 492.5 659.3 501.3 654.0 C510.2 648.7 520.9 637.0 521.2 628.3 C521.4 619.5 511.2 608.0 502.8 601.6 C494.5 595.1 481.9 592.7 471.1 589.5 C460.2 586.4 448.9 584.5 437.7 582.6 C426.5 580.7 415.2 579.3 404.0 577.9 C392.7 576.4 381.4 575.4 370.1 573.9 C358.9 572.4 347.6 571.0 336.4 569.0 C325.3 567.0 314.0 565.0 303.1 561.8 C292.3 558.7 281.4 555.0 271.2 550.1 C261.0 545.3 250.8 539.7 242.0 532.7 C233.1 525.8 224.8 517.5 218.1 508.5 C211.4 499.6 205.7 489.3 201.6 478.8 C197.6 468.4 195.0 456.9 194.0 445.8 C193.0 434.6 193.6 422.9 195.6 411.9 C197.5 400.8 201.3 389.8 205.9 379.5 C210.6 369.2 216.7 359.4 223.5 350.3 C230.2 341.3 238.1 332.9 246.4 325.2 C254.6 317.5 263.8 310.5 273.0 304.0 C282.3 297.5 292.2 291.9 302.0 286.0 C311.7 280.2 322.1 275.3 331.5 269.0 C340.9 262.8 351.1 256.7 358.5 248.5 C365.9 240.2 370.8 229.6 375.7 219.5 C380.5 209.4 382.3 197.5 387.8 187.8 C393.3 178.0 400.7 168.9 408.7 161.0 C416.7 153.1 426.3 146.5 435.9 140.5 C445.5 134.5 455.8 129.5 466.2 125.1 C476.7 120.7 487.5 117.1 498.5 114.2 C509.5 111.4 520.7 109.0 532.0 108.0 Z"/>`;
// olho em pílula (personalidade séria): retângulo de pontas redondas; a piscada só achata
const pilula = (cx, cy, w, h) => { const r = Math.min(w, h) / 2, t = cy - h / 2, b = cy + h / 2; return `M${cx - w / 2} ${t + r}A${r} ${r} 0 0 1 ${cx + w / 2} ${t + r}V${b - r}A${r} ${r} 0 0 1 ${cx - w / 2} ${b - r}Z`; };
function olhoD(cx, cy, w, h, smile, lid = 0, inner = 1) {
  const a = Math.min(1, Math.max(0, smile)), hw = w / 2 * (1 + a * .5), hh = h / 2;
  const side = hh * a * .32, top = -hh * (1 - a * .42), bottom = hh * (1 - a * 1.12), up = -hh * (.552 - a * .26), lo = hh * (.552 - a * .06);
  const P = [[cx - hw, cy + side], [cx - hw, cy + up], [cx - hw * .552, cy + top], [cx, cy + top], [cx + hw * .552, cy + top], [cx + hw, cy + up], [cx + hw, cy + side],
    [cx + hw, cy + lo], [cx + hw * .552, cy + bottom], [cx, cy + bottom], [cx - hw * .552, cy + bottom], [cx - hw, cy + lo]];
  // pálpebra: corta o alto do olho em diagonal (lid > 0 baixa o lado de dentro = bravo; lid < 0 baixa o de fora = triste)
  if (Math.abs(lid) > .005) { const k = Math.min(1, Math.abs(lid)), dir = (lid > 0 ? 1 : -1) * inner;
    for (let i = 1; i <= 5; i++) { const q = Math.min(1, Math.max(0, ((P[i][0] - cx) / hw) * dir * .5 + .5)), lift = cy - P[i][1]; if (lift > 0) P[i][1] += lift * k * (.22 + .66 * q); } }
  const f = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${f(P[0])} C${f(P[1])} ${f(P[2])} ${f(P[3])} C${f(P[4])} ${f(P[5])} ${f(P[6])} C${f(P[7])} ${f(P[8])} ${f(P[9])} C${f(P[10])} ${f(P[11])} ${f(P[0])} Z`;
}
// olho fechado (olho oculto): um arco fino para baixo, como quem dorme; t > 1 aperta mais (o susto depois de espiar)
function fechadoD(cx, cy, w, t, k) {
  const hw = w / 2 * 1.1, dep = (12 + 26 * t) * k, th = Math.min(dep * .9, (9 + 9 * t) * k), f = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${f(cx - hw, cy)} Q${f(cx, cy + 2 * dep)} ${f(cx + hw, cy)} Q${f(cx, cy + 2 * (dep - th))} ${f(cx - hw, cy)} Z`;
}
const privado = () => document.documentElement.dataset.privado === '1';
/* Formas do Cifrão (manual de animação): moeda = valor guardado, cadeado = seus dados seguros,
   mais = novo objetivo, seta = patrimônio subindo. Corpo na cor padrão; luz e sombra vêm de um filtro que segue o contorno.
   A troca reamostra as duas silhuetas em N pontos e interpola, com squash & stretch no meio. */
const redondo = (p) => p.map(([x, y, r], i) => {
  const [px, py] = p[(i + p.length - 1) % p.length], [nx, ny] = p[(i + 1) % p.length], a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y);
  return `${i ? 'L' : 'M'}${x + (px - x) * r / a} ${y + (py - y) * r / a} Q${x} ${y} ${x + (nx - x) * r / b} ${y + (ny - y) * r / b}`;
}).join(' ') + 'Z';
// Luz e sombra: o mesmo volume de massinha inflada do Cifrão do app (data-volume), aplicado ao corpo e à alça.
// olho: [x esq, y esq, x dir, y dir, inclinação°, escala]; cad/moe: alça e aro.
// As formas são desenhadas à mão como o Cifrão (nada reto nem simétrico): a moeda escorre uma gota, o cadeado é uma bolsa que pinga,
// o mais tem braços em clava e um deles se curva, a seta é uma pincelada com a ponta inclinada; e três novas: coração (saúde),
// e balão (conversa).
const FORMAS = {
  cifrao: { d: CORPO.slice(9, -3), olho: [402.4, 433.4, 554.3, 392.6, -18.6, 1] },
  moeda: { d: 'M170 520A295 330 0 1 1 760 520A295 330 0 1 1 170 520Z', olho: [360, 505, 570, 505, 0, 1.3], moe: 1,
    gestos: ['lanca', 'moeda-gira', 'moeda-rola', 'moeda-morde', 'moeda-cofrinho', 'moeda-pilha', 'moeda-reluz', 'moeda-cara-coroa', 'moeda-piao', 'moeda-quica', 'moeda-equilibra'] },
  cadeado: { d: redondo([[171, 387, 115], [829, 387, 115], [829, 901, 125], [171, 901, 125]]), olho: [398, 582, 617, 582, 0, 1.14], esp: 1, cad: 1, gestos: ['destranca', 'cad-tranca', 'cad-sacode', 'cad-espia', 'cad-escudo', 'cad-segredo', 'cad-cochila', 'cad-chave', 'cad-danca', 'cad-cofre'] },
  mais: { d: 'M562 140C582 140 604 141 622 147C641 152 662 160 675 173C688 187 696 207 700 227C703 246 698 268 697 288C697 309 690 332 695 350C701 368 714 387 730 395C746 403 770 396 791 396C811 396 834 392 852 397C871 402 891 413 903 427C915 441 922 462 925 481C929 500 927 523 922 542C918 562 910 582 898 596C885 609 865 618 847 624C828 630 806 629 787 633C767 636 744 635 728 644C712 654 699 672 691 690C684 707 686 730 681 749C676 768 672 788 661 804C650 820 632 833 616 844C599 854 580 861 562 867C543 873 523 877 503 879C483 880 460 881 441 876C422 872 402 865 388 852C373 840 361 821 355 803C349 785 353 763 352 743C351 722 359 697 351 682C342 667 320 658 301 654C282 649 259 654 239 655C218 656 197 661 178 658C158 655 138 649 123 638C107 627 94 608 86 590C78 573 74 552 74 532C73 513 77 491 83 473C89 454 98 436 110 420C122 404 137 388 153 377C170 367 189 359 208 356C228 354 249 359 270 360C290 361 313 368 331 363C349 358 369 346 379 331C390 316 389 293 394 273C398 254 397 232 406 215C415 198 431 182 447 171C463 160 483 154 502 149C521 144 541 141 562 140Z', olho: [401, 521, 590, 502, -15.3, 1.26], esp: 1, gestos: ['mais-helice', 'mais-quica', 'soma', 'mais-gira', 'mais-estrela', 'mais-vezes', 'mais-abraco', 'mais-pulsa', 'mais-cata-vento', 'mais-acena'] },
  seta: { d: 'M504 128C522 128 541 134 557 142C574 150 588 163 603 175C618 187 632 202 645 216C659 230 672 244 686 258C700 272 714 285 728 299C742 312 757 325 771 339C785 352 800 365 814 378C828 392 842 406 855 421C867 436 880 450 887 467C895 483 904 503 902 520C900 537 889 557 876 568C863 578 842 581 823 584C805 587 784 585 765 586C745 587 723 583 707 590C691 597 676 612 670 628C663 644 667 666 667 685C667 705 670 725 670 744C669 763 669 783 663 801C657 818 647 836 634 848C621 860 602 866 585 872C567 878 549 881 530 884C512 888 493 892 474 892C456 892 435 890 419 883C402 875 385 862 375 848C365 833 359 814 356 796C353 778 356 757 357 738C359 719 363 701 365 682C366 663 373 640 366 625C360 610 342 596 326 591C310 587 288 595 269 597C250 599 231 604 212 604C194 604 173 605 156 598C140 591 123 578 113 564C104 549 98 528 98 510C98 492 104 473 112 457C121 440 135 426 149 412C162 399 178 388 193 376C208 363 223 352 237 339C252 326 266 313 280 300C294 287 307 273 321 259C335 245 348 231 362 217C376 203 390 189 405 176C420 164 434 152 451 144C467 135 486 128 504 128Z', olho: [395, 463, 589, 423, -14.2, 1.25], esp: 1,
    gestos: ['sobe', 'seta-foguete', 'seta-aponta', 'seta-mira', 'seta-zigue', 'seta-mola', 'seta-recorde', 'seta-danca', 'seta-surfa'] },
  coracao: { d: 'M697 157C715 155 736 157 753 161C771 165 788 171 803 180C819 189 834 202 846 215C859 228 870 244 878 259C886 275 892 292 897 309C901 327 904 345 905 364C906 382 905 401 903 419C901 438 896 455 891 472C886 489 880 506 873 522C866 539 858 555 849 570C841 586 831 601 821 616C811 631 800 646 788 660C776 675 765 689 752 703C739 717 725 730 711 743C698 756 684 769 669 781C655 793 640 803 625 813C610 823 595 833 579 841C563 849 546 857 529 860C512 863 490 865 475 857C461 850 453 830 443 816C433 801 428 782 416 769C404 755 388 744 373 734C358 724 341 717 325 710C309 703 292 697 276 691C259 684 243 677 227 669C211 662 195 654 180 643C165 633 150 620 138 606C126 593 116 577 109 561C101 545 97 527 95 509C93 491 95 471 98 454C102 436 108 419 116 403C124 387 134 372 146 358C158 344 173 330 187 319C202 308 217 299 234 292C250 285 267 280 285 278C303 275 324 274 341 278C359 281 375 290 390 298C406 306 420 324 436 327C452 330 472 326 486 317C500 308 509 288 520 273C532 259 542 243 555 230C568 217 583 204 598 194C613 184 628 176 645 170C662 163 679 158 697 157Z', olho: [391, 533, 616, 460, -15.6, 1.51], esp: 1, gestos: ['coracao-voa', 'coracao-danca', 'coracao-brinca', 'bate', 'coracao-apaixonado', 'coracao-checkup', 'coracao-forte', 'coracao-respira', 'coracao-abraco'] },
  balao: { d: 'M506 194C524 193 543 194 560 196C578 198 596 200 613 203C630 207 646 211 663 216C679 222 695 228 710 235C725 243 741 251 755 260C770 270 784 281 797 293C810 305 823 319 833 333C844 347 853 362 860 377C868 392 874 408 878 425C883 441 886 459 887 477C888 494 886 513 883 530C879 547 874 563 867 579C860 594 851 609 840 623C830 637 817 651 804 662C791 674 776 685 761 694C747 702 731 709 715 716C699 723 683 728 667 733C650 737 633 741 616 744C599 746 581 748 563 749C545 750 526 749 508 748C490 747 473 744 455 743C437 742 418 739 401 742C384 744 368 752 353 760C338 767 324 779 310 788C295 797 279 810 265 814C251 819 228 822 224 814C221 806 235 782 242 766C249 751 262 736 266 721C270 706 273 686 265 674C257 662 235 658 220 649C206 640 190 631 177 620C163 609 150 595 140 581C131 566 123 551 119 534C114 518 112 498 113 481C114 464 118 446 124 430C130 414 138 399 147 385C157 370 168 356 180 343C192 330 206 317 220 305C234 293 247 282 262 272C276 262 290 252 305 244C320 235 336 228 352 222C367 216 384 211 401 207C417 203 435 200 452 198C470 196 488 194 506 194Z', olho: [420,  502,  616,  478,  -20.1,  1.28], esp: 1, gestos: ['balao-flutua', 'balao-canta', 'digitando', 'balao-fala', 'balao-grita', 'balao-sussurra', 'balao-pergunta', 'balao-ri', 'balao-pensa', 'balao-ouve'] },
  // 24/12/2026: estrela (conquista e sonho) e lâmpada (ideia), traçadas dos desenhos do Nathan. Malhas por scripts/cifrao3d.py
  estrela: { d: 'M484 197C495 196 509 197 520 201C531 205 541 212 551 220C560 227 568 237 575 247C583 256 590 266 597 276C604 286 611 296 618 306C625 316 632 326 640 335C648 343 657 353 667 359C678 364 690 368 702 370C713 373 726 373 738 375C750 377 762 378 774 380C786 382 798 384 809 388C821 392 833 396 842 403C851 411 860 422 863 433C866 443 864 457 860 468C857 480 849 490 842 500C835 510 826 518 818 527C809 536 800 544 792 552C783 561 773 568 765 577C757 587 747 596 743 606C740 617 742 630 744 642C747 653 753 664 758 676C762 687 767 698 770 710C774 721 778 733 779 745C780 757 781 771 777 781C772 791 763 801 752 806C742 811 729 811 717 811C705 810 693 807 681 804C669 801 658 796 646 792C635 788 624 783 612 779C601 775 589 771 577 769C566 766 553 764 541 766C530 767 518 772 507 777C496 782 486 790 476 797C466 804 457 812 447 819C438 826 428 833 417 839C407 845 396 852 385 856C374 860 361 864 349 863C338 863 324 861 315 854C307 847 302 833 299 822C296 811 297 798 298 786C298 774 300 761 302 749C303 737 306 725 307 713C308 701 311 688 308 677C305 666 297 655 289 647C280 640 267 636 256 631C245 626 234 622 223 617C212 612 200 607 190 602C179 596 168 590 159 583C149 575 140 566 134 556C128 546 125 533 125 521C126 510 131 497 138 487C144 478 154 470 164 462C173 455 184 450 195 445C206 440 218 436 230 432C241 428 253 426 265 422C276 418 288 415 299 410C310 405 321 399 331 392C340 384 348 375 355 365C362 356 368 345 374 334C379 323 384 312 389 301C395 290 400 279 406 268C412 258 418 247 425 238C433 228 441 218 451 212C460 205 472 199 484 197Z', olho: [409, 547, 586, 507, -22.7, 1.18, 1.7, 1.21, 1.01], esp: 1, gestos: ['estrela-brilha', 'estrela-roda', 'estrela-cadente', 'estrela-danca'] },
  lampada: { d: 'M539 117.6C545.1 117.6 551.1 117.8 557.2 118.1C563.2 118.4 569.3 118.9 575.3 119.5C581.3 120 587.3 120.5 593.3 121.4C599.2 122.2 605.1 123.2 610.9 124.5C616.7 125.8 622.4 127.5 628 129.2C633.6 130.9 639.2 132.6 644.7 134.5C650.2 136.5 655.6 138.6 660.9 140.8C666.2 143 671.4 145.4 676.5 148C681.6 150.5 686.6 153.2 691.5 156.1C696.3 159 701 162.2 705.5 165.5C710.1 168.9 714.5 172.4 718.8 176C723.2 179.6 727.4 183.3 731.5 187.2C735.6 191.1 739.5 195.2 743.4 199.4C747.2 203.6 750.9 207.9 754.5 212.3C758.1 216.7 761.6 221.2 765 225.9C768.3 230.5 771.6 235.3 774.5 240.2C777.5 245.2 780.2 250.3 782.7 255.5C785.3 260.7 787.7 266.1 790.1 271.5C792.4 276.8 794.8 282.2 796.8 287.7C798.8 293.2 800.6 298.9 802.2 304.6C803.7 310.3 805.1 316.1 806.3 321.9C807.5 327.8 808.4 333.7 809.2 339.7C810 345.6 810.7 351.6 811.1 357.6C811.6 363.6 811.9 369.7 812 375.7C812.1 381.8 812.1 387.9 811.8 394C811.5 400.1 810.9 406.2 810.2 412.2C809.4 418.3 808.4 424.3 807.2 430.4C806.1 436.4 804.8 442.4 803.3 448.3C801.8 454.2 800 460.1 798.1 465.9C796.1 471.7 794 477.4 791.8 483.1C789.5 488.7 787 494.3 784.5 499.7C782 505.2 779.4 510.6 776.6 515.8C773.8 521.1 770.9 526.2 767.8 531.2C764.7 536.2 761.5 541.1 758.1 545.8C754.8 550.5 751.2 554.9 747.7 559.4C744.2 563.8 740.6 568.1 737 572.4C733.4 576.6 729.9 580.9 726.2 584.9C722.4 589 718.4 592.8 714.5 596.8C710.6 600.7 706.6 604.7 702.7 608.9C698.7 613 694.7 617.1 690.7 621.4C686.8 625.7 682.9 630.2 679 634.7C675.1 639.2 671 643.7 667.5 648.6C663.9 653.5 660.9 658.8 657.7 664C654.6 669.3 651.4 675.2 648.6 680C645.7 684.8 642.8 689.4 640.7 692.9C638.6 696.5 637.6 698.5 636.1 701.4C634.5 704.2 633.3 707 631.6 709.9C629.8 712.9 625.6 715.8 625.6 718.9C625.5 722 629.8 725.2 631.2 728.3C632.6 731.5 635 734.7 633.9 737.9C632.8 741.1 627.8 744.3 624.7 747.5C621.7 750.7 616.6 753.9 615.5 757C614.5 760.2 616.3 763.4 618.4 766.6C620.5 769.8 626.2 773 628.1 776.2C630 779.4 631.2 782.6 629.8 785.8C628.5 789 623 792.2 620 795.4C616.9 798.6 612.3 801.8 611.6 805C610.9 808.2 613.4 811.4 615.7 814.6C617.9 817.8 624.2 821 625 824.1C625.7 827.3 621.9 830.5 620.2 833.6C618.5 836.8 616.5 840 614.8 842.9C613.1 845.9 612.1 848.9 610.1 851.3C608.1 853.7 605.4 855.7 602.7 857.3C600 859 597 860.2 594 861.2C591 862.3 587.8 863 584.7 863.8C581.6 864.6 578.4 865.1 575.3 866C572.3 866.8 568.5 867 566.2 868.9C564 870.8 563.5 874.5 561.9 877.2C560.3 879.9 558.8 882.8 556.6 885.1C554.5 887.4 551.6 889.2 548.9 890.7C546.1 892.2 543 893.4 540 894.3C536.9 895.3 533.7 895.9 530.6 896.3C527.4 896.8 524.2 897 521 897C517.8 897 514.6 896.8 511.4 896.3C508.3 895.9 505.1 895.3 502 894.3C499 893.4 495.9 892.2 493.1 890.7C490.4 889.2 487.5 887.4 485.4 885.1C483.2 882.8 481.7 879.9 480.1 877.2C478.5 874.5 478 870.8 475.8 868.9C473.5 867 469.7 866.8 466.7 866C463.6 865.1 460.4 864.6 457.3 863.8C454.2 863 451 862.3 448 861.2C445 860.2 442 859 439.3 857.3C436.6 855.7 433.9 853.7 431.9 851.3C429.9 848.9 427.9 845.9 427.2 842.9C426.5 840 427.2 836.8 427.6 833.6C428 830.5 431 827.3 429.5 824.1C428 821 421.3 817.8 418.6 814.6C415.8 811.4 412.8 808.2 413 805C413.3 801.8 417.4 798.6 419.9 795.4C422.5 792.2 427.5 789 428.3 785.8C429.2 782.6 427.6 779.4 425.2 776.2C422.8 773 416.5 769.8 413.9 766.6C411.4 763.4 409.1 760.2 409.6 757C410.2 753.9 414.8 750.7 417.4 747.5C419.9 744.3 424.5 741.1 425 737.9C425.5 734.7 422.6 731.5 420.3 728.3C417.9 725.2 412.6 722 410.9 718.9C409.2 715.8 410.8 712.9 410 709.9C409.1 707 407.3 704.2 405.8 701.4C404.4 698.5 403.3 696.5 401.3 692.9C399.2 689.4 396.4 684.8 393.7 680C391 675.2 388.1 669.3 385 664C382 658.8 379.1 653.5 375.4 648.6C371.8 643.7 367.5 639.2 363.3 634.7C359 630.2 354.5 625.7 349.9 621.4C345.2 617.1 340.3 613 335.3 608.9C330.3 604.7 325 600.7 319.7 596.8C314.4 592.8 308.9 589 303.6 584.9C298.3 580.9 293 576.6 287.9 572.4C282.8 568.1 277.8 563.8 272.9 559.4C268.1 554.9 263.4 550.5 259 545.8C254.6 541.1 250.5 536.2 246.6 531.2C242.7 526.2 239.1 521.1 235.7 515.8C232.4 510.6 229.3 505.2 226.4 499.7C223.6 494.3 221 488.7 218.7 483.1C216.3 477.4 214.3 471.7 212.5 465.9C210.7 460.1 209.1 454.2 207.9 448.3C206.7 442.4 205.8 436.4 205.1 430.4C204.4 424.3 204 418.3 203.8 412.2C203.6 406.2 203.7 400.1 204.1 394C204.4 387.9 204.9 381.8 205.8 375.7C206.7 369.7 207.9 363.6 209.3 357.6C210.7 351.6 212.4 345.6 214.2 339.7C216 333.7 218 327.8 220.2 321.9C222.4 316.1 224.7 310.3 227.4 304.6C230 298.9 233 293.2 236.1 287.7C239.2 282.2 242.6 276.8 246 271.5C249.4 266.1 252.9 260.7 256.6 255.5C260.3 250.3 264.1 245.2 268.3 240.2C272.4 235.3 276.8 230.5 281.3 225.9C285.8 221.2 290.5 216.7 295.3 212.3C300.1 207.9 305 203.6 310 199.4C315 195.2 320.1 191.1 325.3 187.2C330.6 183.3 336 179.6 341.4 176C346.9 172.4 352.5 168.9 358.1 165.5C363.8 162.2 369.5 159 375.3 156.1C381.2 153.2 387.1 150.5 393.1 148C399 145.4 405 143 411 140.8C417.1 138.6 423.1 136.5 429.2 134.5C435.2 132.6 441.3 130.9 447.4 129.2C453.5 127.5 459.6 125.8 465.7 124.5C471.8 123.2 477.9 122.2 484 121.4C490.1 120.5 496.2 120 502.3 119.5C508.5 118.9 514.6 118.4 520.7 118.1C526.8 117.8 532.9 117.6 539 117.6Z', olho: [430, 446.4, 581.9, 405.6, -18.6, 1], esp: 1, gestos: ['lampada-acende', 'lampada-pisca', 'lampada-pensa', 'lampada-danca'] },
};
const NP = 160;
function amostra(medidor, d) {
  medidor.setAttribute('d', d);
  const L = medidor.getTotalLength(), p = Array.from({ length: NP }, (_, i) => { const q = medidor.getPointAtLength(L * i / NP); return [q.x, q.y]; });
  let area = 0; p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % NP]; area += x * v - u * y; });
  if (area < 0) p.reverse();
  // Todas começam no ponto acima do centro e seguem no mesmo sentido: a correspondência fica estável.
  let k = 0, best = 9; p.forEach(([x, y], i) => { const g = Math.abs(Math.atan2(y - 520, x - 500) + Math.PI / 2); if (g < best) { best = g; k = i; } });
  return p.slice(k).concat(p.slice(0, k));
}
// as marcas de "pisca" ficam sempre fora da forma: empurra para cima e para a direita até sobrar folga
const MARCAS_P = [[760, 215], [815, 150], [815, 275], [890, 245], [700, 165], [712, 95]];
function marcasFora(pts) {
  for (let t = 0; t <= 320; t += 10) { const dx = t * .6, dy = -t * .8; if (MARCAS_P.every(([x, y]) => pts.every(([u, v]) => Math.hypot(x + dx - u, y + dy - v) > 80))) return [dx, dy]; }
  return [192, -256];
}
function preparaFormas() {
  const s = document.createElementNS(NS, 'svg'), m = document.createElementNS(NS, 'path');
  s.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden'); s.append(m); document.body.append(s);
  for (const f of Object.values(FORMAS)) { f.pts = amostra(m, f.d); f.olho = [...f.olho, 0, 1, 1].slice(0, f.olho.length > 6 ? 9 : 99); f.cad ??= 0; f.moe ??= 0; f.esp ??= 0; f.mk = marcasFora(f.pts); }
  s.remove();
}
const snap = (n) => { const F = FORMAS[n]; return { pts: F.pts, olho: F.olho, cad: F.cad, moe: F.moe, esp: F.esp, mk: F.mk }; };
/* Troca de forma (0 a 1 em TROCA ms): uma silhueta escorre direto para a outra, com um impulso para cima e uma piscada rápida enquanto os olhos vão para o lugar novo; a mola fica no corpo, que estica e assenta.
   ida: quanto já é a forma nova. O SVG interpola o contorno; a pele 3D mistura os relevos (campo, em cifrao-3d.js). A silhueta escorre entre DE e ATE: antes a forma antiga se endireita e, depois, a nova, já pronta, volta a se virar. */
const TROCA = 520, TROCA_DE = .1, TROCA_ATE = .56;
function molda(t) {
  const on = (a, b) => Math.sin(Math.PI * Math.max(0, Math.min(1, (t - a) / (b - a)))), p = (a, b) => ease((t - a) / (b - a));
  return { ida: p(TROCA_DE, TROCA_ATE), y: .014 * on(0, .2) - .05 * on(.1, .62) + .01 * on(.62, 1), sx: 1 + .05 * on(0, .2) - .045 * on(.12, .5) + .055 * on(.46, .8) - .02 * on(.74, 1), sy: 1 - .06 * on(0, .2) + .075 * on(.12, .5) - .065 * on(.46, .8) + .022 * on(.74, 1), pisca: p(.02, .16) * (1 - p(.3, .54)), reto: p(0, TROCA_DE) * (1 - p(TROCA_ATE, 1)) };
}
function estadoForma(a) {
  const F = FORMAS[a.forma], t = Math.min(1, a.mt), D = a.de;
  if (t >= 1) return snap(a.forma);
  const b = a.ida, M = (x, y) => x + (y - x) * b, k = Math.max(0, Math.min(1, b));
  return { pts: a.pele ? F.pts : D.pts.map((p, i) => [M(p[0], F.pts[i][0]), M(p[1], F.pts[i][1])]), olho: D.olho.map((v, i) => M(v, F.olho[i])), cad: D.cad + (F.cad - D.cad) * k, moe: D.moe + (F.moe - D.moe) * k, esp: D.esp + (F.esp - D.esp) * k, mk: D.mk.map((v, i) => M(v, F.mk[i])) };
}
const pedir = (a, nome) => { if (nome === a.pedido) return; a.pedido = nome; virar(a, nome); };
function virar(a, nome, veio) {
  if (!FORMAS[nome]) return; a.pedido = nome; if (nome === a.forma) { a.fila = null; return; }
  if (a.mt < 1) { a.fila = nome; return; } // termina a troca que está correndo e segue para esta
  if (a.pele && !veio && !Cif3D.tem(nome)) { Cif3D.carrega(nome).then(() => { if (a.pedido === nome) virar(a, nome, true); }); return; } // só começa com a forma nova na mão
  a.tForma = 0; a.de = snap(a.forma); a.forma = nome; a.mt = menos.matches ? 1 : 0; a.dFeito = '';
  desenhar(a, a.atual);
}
function criar(host) {
  const id = `cifrao-${++serial}`;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1000 1000'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
  // volume de massinha inflada: o contorno vira relevo (alfa borrado), luz difusa do alto à esquerda faz a sombra lilás por dentro,
  // um brilho especular forte no alto e uma luz azul na borda direita, tudo recortado pelo próprio desenho
  const vol = !host.hasAttribute('data-plano') && (host.closest('[data-ui="basico"], [data-ui="completo"]') || host.hasAttribute('data-volume')); // data-plano: chapado, sem relevo
  const FILTRO = vol ? `<filter id="${id}-v" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="34" result="rel"/>
      <feDiffuseLighting in="rel" surfaceScale="9" diffuseConstant="1.05" lighting-color="#D6D1FF" result="dif0"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting><feGaussianBlur in="dif0" stdDeviation="3" result="dif"/>
      <feComposite in="SourceGraphic" in2="dif" operator="arithmetic" k1=".72" k2=".3" result="tom"/>
      <feSpecularLighting in="rel" surfaceScale="9" specularConstant="1.25" specularExponent="34" lighting-color="#FFFFFF" result="esp0"><fePointLight x="330" y="120" z="520"/></feSpecularLighting><feGaussianBlur in="esp0" stdDeviation="4" result="esp"/>
      <feSpecularLighting in="rel" surfaceScale="9" specularConstant=".9" specularExponent="10" lighting-color="#46B6FF" result="aro0"><feDistantLight azimuth="-10" elevation="18"/></feSpecularLighting><feGaussianBlur in="aro0" stdDeviation="3" result="aro"/>
      <feComposite in="tom" in2="esp" operator="arithmetic" k2="1" k3=".75" result="t2"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .3 .33 .3 0 .04" result="claro"/>
      <feComposite in="aro" in2="claro" operator="in" result="aroc"/>
      <feComposite in="t2" in2="aroc" operator="arithmetic" k2="1" k3=".4" result="t3"/>
      <feComposite in="SourceAlpha" in2="rel" operator="arithmetic" k2="1" k3="-1.1" result="borda"/><feFlood flood-color="#7A6BFF" flood-opacity=".2"/><feComposite in2="borda" operator="in"/><feComposite in2="claro" operator="in" result="lilas"/>
      <feOffset in="SourceAlpha" dx="-46" dy="14" result="off"/><feComposite in="SourceAlpha" in2="off" operator="out" result="lado"/><feGaussianBlur in="lado" stdDeviation="20" result="ladob"/>
      <feFlood flood-color="#5CC4FF" flood-opacity=".45"/><feComposite in2="ladob" operator="in"/><feComposite in2="claro" operator="in" result="azul"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.33 -.33 -.34 0 1" result="escuro"/>
      <feSpecularLighting in="rel" surfaceScale="9" specularConstant=".9" specularExponent="28" lighting-color="#EEF0F6" result="lus0"><fePointLight x="300" y="90" z="900"/></feSpecularLighting><feGaussianBlur in="lus0" stdDeviation="3" result="lus"/>
      <feComposite in="lus" in2="escuro" operator="in"/><feComponentTransfer result="fosco"><feFuncA type="linear" slope=".3"/></feComponentTransfer>
      <feMerge result="t4"><feMergeNode in="t3"/><feMergeNode in="fosco"/><feMergeNode in="lilas"/><feMergeNode in="azul"/></feMerge>
      <feComposite in="t4" in2="SourceAlpha" operator="in"/></filter>
    <linearGradient id="${id}-o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34385A"/><stop offset=".55" stop-color="#0B0C16"/><stop offset="1" stop-color="#020208"/></linearGradient>` : '';
  const F = vol ? ` filter="url(#${id}-v)"` : '';
  svg.innerHTML = `<defs><clipPath id="${id}-c">${CORPO}</clipPath><linearGradient id="${id}-gr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E3F8F"/><stop offset=".5" stop-color="#3B5BFF"/><stop offset="1" stop-color="#22307A"/></linearGradient><radialGradient id="${id}-lu" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#E3E7F2"/><stop offset="1" stop-color="#B7BFD3"/></radialGradient><radialGradient id="${id}-ou" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE58A"/><stop offset=".6" stop-color="#F2B705"/><stop offset="1" stop-color="#C98A00"/></radialGradient><radialGradient id="${id}-bo" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#D9475F"/><stop offset=".65" stop-color="#A42B44"/><stop offset="1" stop-color="#7C1C33"/></radialGradient><linearGradient id="${id}-gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3F55"/><stop offset=".55" stop-color="#23263A"/><stop offset="1" stop-color="#15172A"/></linearGradient>${FILTRO}</defs>
  <g data-ator>
    <g data-marcas fill="none" stroke="var(--cif-body)" stroke-width="34" stroke-linecap="round" opacity="0"><path d="M760 215 815 150M815 275 890 245M700 165 712 95"/></g>
    <text data-duvida x="850" y="230" font-size="300" font-weight="800" font-family="-apple-system, Inter, sans-serif" fill="var(--cif-body)" text-anchor="middle" opacity="0">?</text>
    <g data-brilhos fill="var(--cif-body)" opacity="0">${'<path d="M0 -60 L13 -13 L60 0 L13 13 L0 60 L-13 13 L-60 0 L-13 -13Z"/>'.repeat(3)}</g>
    <g data-lua-tras display="none"><g${F}><circle r="78" fill="url(#${id}-lu)"/><circle cx="-24" cy="-14" r="16" fill="#9AA3B8" opacity=".55"/><circle cx="22" cy="24" r="12" fill="#9AA3B8" opacity=".45"/><circle cx="28" cy="-26" r="8" fill="#9AA3B8" opacity=".45"/></g></g>
    <g data-volume>
      <g data-borda opacity="0"><g${F}><path d="M230 520A295 330 0 1 1 820 520A295 330 0 1 1 230 520Z" fill="var(--cif-body)"/></g>        <path d="M230 520A295 330 0 1 1 820 520A295 330 0 1 1 230 520Z" fill="#2B3FD0" opacity=".35" style="mix-blend-mode:multiply"/><path d="M632 234H664M681 275H713M723 326H755M753 386H785M773 451H805M779 520H811M773 589H805M753 654H785M723 714H755M681 765H713M632 806H664" stroke="#14206E" stroke-opacity=".35" stroke-width="13" stroke-linecap="round"/><path d="M632 234H664M681 275H713M723 326H755M753 386H785M773 451H805M779 520H811M773 589H805M753 654H785M723 714H755M681 765H713M632 806H664" transform="translate(0 -9)" stroke="#fff" stroke-opacity=".38" stroke-width="9" stroke-linecap="round"/></g>
      <g data-base opacity="0"><g${F}><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 11)" fill="var(--cif-body)"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 22)" fill="var(--cif-body)"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 33)" fill="var(--cif-body)"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 44)" fill="var(--cif-body)"/></g><g opacity=".3" style="mix-blend-mode:multiply"><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 11)" fill="#0A1450"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 22)" fill="#0A1450"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 33)" fill="#0A1450"/><path data-bp d="${FORMAS.cadeado.d}" transform="translate(0 44)" fill="#0A1450"/></g></g>
      <g${F}><path data-alca d="M330 425V362A170 170 0 0 1 670 362V580" fill="none" stroke="var(--cif-body)" stroke-width="104" style="filter:brightness(.86)" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" opacity="0"/>
      <g data-cifrao fill="var(--cif-body)">${CORPO}</g></g>
      <g data-cartola display="none" transform="translate(10 40) rotate(-8 520 200)"><g${F}><ellipse cx="525" cy="214" rx="190" ry="36" fill="#14151D"/><path d="M415 210V64Q415 46 433 46H617Q635 46 635 64V210Z" fill="#1C1E29"/><path d="M415 160H635V192H415Z" fill="#3B5BFF"/><path d="M440 66V180" stroke="#fff" stroke-opacity=".14" stroke-width="20" stroke-linecap="round"/></g></g>
      <g data-boina display="none" transform="translate(-6 40) rotate(12 560 150)"><g${F}><path d="M392 182C380 120 452 76 556 74C664 72 736 112 742 168C746 196 724 212 690 214L430 218C406 218 394 204 392 182Z" fill="url(#${id}-bo)"/><path d="M412 196Q560 224 724 192" fill="none" stroke="#5E1426" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/><path d="M440 128Q500 96 576 96" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="14" stroke-linecap="round"/><path d="M560 76q-4-24 14-36" fill="none" stroke="#7C1C33" stroke-width="16" stroke-linecap="round"/></g></g>
      <circle data-dot cx="500" cy="520" r="330" fill="var(--cif-body)" opacity="0"/>
      <circle data-aro cx="500" cy="520" r="250" fill="none" stroke="var(--cif-eyes)" stroke-width="26" opacity="0"/>
      <g clip-path="url(#${id}-c)"><g data-painel opacity="0" fill="none"><clipPath id="${id}-pc"><rect x="214" y="430" width="572" height="428" rx="52"/></clipPath><filter id="${id}-pb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter><linearGradient id="${id}-pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0A1450" stop-opacity=".2"/></linearGradient><ellipse cx="500" cy="392" rx="240" ry="40" fill="#0A1450" fill-opacity=".12" filter="url(#${id}-pb)" style="mix-blend-mode:multiply"/><rect x="214" y="430" width="572" height="428" rx="52" fill="url(#${id}-pg)"/><g clip-path="url(#${id}-pc)"><rect x="214" y="430" width="572" height="428" rx="52" transform="translate(8 16)" stroke="#0A1450" stroke-opacity=".18" stroke-width="44" filter="url(#${id}-pb)"/><rect x="214" y="430" width="572" height="428" rx="52" transform="translate(-6 -12)" stroke="#fff" stroke-opacity=".5" stroke-width="18" filter="url(#${id}-pb)"/></g><rect x="214" y="430" width="572" height="428" rx="52" transform="translate(0 7)" stroke="#fff" stroke-opacity=".75" stroke-width="8"/><rect x="214" y="430" width="572" height="428" rx="52" stroke="#0A1450" stroke-opacity=".12" stroke-width="5"/><path d="M190 420Q200 398 236 396" stroke="#fff" stroke-opacity=".7" stroke-width="12" stroke-linecap="round"/></g><g data-anel opacity="0" fill="none"><ellipse cx="472" cy="524" rx="238" ry="268" stroke="#000" stroke-opacity=".18" stroke-width="18"/><ellipse cx="465" cy="517" rx="238" ry="268" stroke="#fff" stroke-opacity=".7" stroke-width="12"/></g>
        <g data-face fill="var(--cif-eyes)"><ellipse data-bl rx="62" ry="36" fill="#FF8FB1" opacity="0"/><ellipse data-br rx="62" ry="36" fill="#FF8FB1" opacity="0"/><g data-left><path data-le${vol ? ` fill="url(#${id}-o)"` : ''}/>${vol ? '<ellipse data-lb rx="21" ry="27" fill="#fff"/><circle data-lc r="11" fill="#fff" opacity="0"/>' : ''}</g><g data-right><path data-re${vol ? ` fill="url(#${id}-o)"` : ''}/>${vol ? '<ellipse data-rb rx="21" ry="27" fill="#fff"/><circle data-rc r="11" fill="#fff" opacity="0"/>' : ''}</g>
          <g data-pontos display="none">${'<circle r="24"/>'.repeat(3)}</g></g>
        <g data-areia fill="var(--cif-eyes)" display="none">${'<circle r="11"/>'.repeat(7)}</g></g>
      <g data-gravata display="none"><g data-gv-in${F}>
        <g data-pc-borboleta><path d="M-14 -6C-40 -34 -82 -50 -100 -40C-114 -30 -114 30 -100 40C-82 50 -40 34 -14 6ZM14 -6C40 -34 82 -50 100 -40C114 -30 114 30 100 40C82 50 40 34 14 6Z" fill="url(#${id}-gv)"/><path d="M-30 -4Q-62 -8 -84 -22M-30 4Q-62 8 -84 22M30 -4Q62 -8 84 -22M30 4Q62 8 84 22" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/><path d="M-40 -24Q-70 -36 -94 -30M40 -24Q70 -36 94 -30" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="8" stroke-linecap="round"/><rect x="-20" y="-24" width="40" height="48" rx="14" fill="#1F2231"/></g>
        <g data-pc-gravata transform="translate(0 -14) scale(1.25)"><path d="M-30 40L-40 128Q-40 142 -28 152L0 176L28 152Q40 142 40 128L30 40Z" fill="url(#${id}-gr)"/><path d="M-36 86L36 62M-38 134L38 110" stroke="#fff" stroke-opacity=".18" stroke-width="11"/><path d="M-16 54L-22 140" stroke="#fff" stroke-opacity=".25" stroke-width="7" stroke-linecap="round"/><path d="M-34 -30H34Q42 -30 40 -22L26 34Q24 42 16 42H-16Q-24 42 -26 34L-40 -22Q-42 -30 -34 -30Z" fill="#1A2350"/><path d="M-24 -18H20" stroke="#fff" stroke-opacity=".22" stroke-width="7" stroke-linecap="round"/></g>
      </g></g>
      <g data-fxface><g data-lagrimas display="none">${'<g><path d="M0 -46C14 -22 34 2 34 24A34 34 0 0 1 -34 24C-34 2 -14 -22 0 -46Z" fill="#8FD8FF"/><ellipse cx="-11" cy="16" rx="8" ry="12" fill="#fff" opacity=".8"/></g>'.repeat(2)}</g></g>
    </g>
    <g data-suor display="none"><path d="M0 -46C14 -22 34 2 34 24A34 34 0 0 1 -34 24C-34 2 -14 -22 0 -46Z" fill="#8FD8FF"/><ellipse cx="-11" cy="16" rx="8" ry="12" fill="#fff" opacity=".8"/></g>
    <path data-raiva display="none" d="M-50 -14Q-16 -16 -14 -50M14 -50Q16 -16 50 -14M50 14Q16 16 14 50M-14 50Q-16 16 -50 14" fill="none" stroke="#FF5A6E" stroke-width="17" stroke-linecap="round"/>
    <g data-coracoes fill="#FF6FA5" display="none">${'<path d="M0 40C-50 6 -60 -22 -40 -40C-24 -54 -6 -46 0 -30C6 -46 24 -54 40 -40C60 -22 50 6 0 40Z"/>'.repeat(3)}</g>
    <g data-zzz fill="var(--cif-body)" font-weight="800" font-family="-apple-system, Inter, sans-serif" text-anchor="middle" display="none">${'<text font-size="130">z</text>'.repeat(3)}</g>
    <g data-notas fill="var(--cif-body)" font-size="190" font-family="-apple-system, 'Segoe UI Symbol', sans-serif" text-anchor="middle" display="none"><text>♪</text><text>♫</text></g>
    <text data-exclama display="none" font-size="300" font-weight="800" font-family="-apple-system, Inter, sans-serif" fill="var(--cif-body)" text-anchor="middle">!</text>
    <g data-moedas display="none">${'<g><ellipse rx="46" ry="46" fill="#FFC93C" stroke="#D98A0B" stroke-width="9"/><path d="M-6 -22V22" stroke="#D98A0B" stroke-width="9" stroke-linecap="round"/><ellipse cx="-16" cy="-18" rx="9" ry="13" fill="#FFF2C4"/></g>'.repeat(6)}</g>
    <g data-lua-frente display="none"><g${F}><circle r="78" fill="url(#${id}-lu)"/><circle cx="-24" cy="-14" r="16" fill="#9AA3B8" opacity=".55"/><circle cx="22" cy="24" r="12" fill="#9AA3B8" opacity=".45"/><circle cx="28" cy="-26" r="8" fill="#9AA3B8" opacity=".45"/></g></g>
  </g>`;
  host.appendChild(svg);
  const q = (s) => svg.querySelector(s);
  const ator = { host, svg, atencao: novaAtencao(1 + Math.floor(Math.random() * 2e9)), fase: Math.random() * 20, visivel: true, elapsed: 0, seq: null, seqT: 0, gestoEm: 6500 + serial * 1700, gestoI: 0,
    atual: { ...REPOUSO }, origem: { ...REPOUSO }, grupo: q('[data-ator]'), volume: q('[data-volume]'), cifrao: q('[data-cifrao]'), dot: q('[data-dot]'), face: q('[data-face]'),
    marcas: q('[data-marcas]'), aro: q('[data-aro]'), brilhos: q('[data-brilhos]'), duvida: q('[data-duvida]'), left: q('[data-left]'), right: q('[data-right]'), le: q('[data-le]'), re: q('[data-re]'), lb: q('[data-lb]'), rb: q('[data-rb]'), lc: q('[data-lc]'), rc: q('[data-rc]'),
    corpo: q('[data-cifrao] path'), clip: q('clipPath path'), alca: q('[data-alca]'), borda: q('[data-borda]'), anel: q('[data-anel]'), painel: q('[data-painel]'), base: q('[data-base]'), forma: 'cifrao', mt: 1, dFeito: '',
    id, pontos: q('[data-pontos]'), areia: q('[data-areia]'), fxface: q('[data-fxface]'), lagr: q('[data-lagrimas]'),
    suor: q('[data-suor]'), raiva: q('[data-raiva]'), coracoes: q('[data-coracoes]'), zzz: q('[data-zzz]'), notas: q('[data-notas]'), exclama: q('[data-exclama]'), moedas: q('[data-moedas]'), bl: q('[data-bl]'), br: q('[data-br]'), luaTras: q('[data-lua-tras]'), luaFrente: q('[data-lua-frente]'), boina: q('[data-boina]'), cartola: q('[data-cartola]'), gravata: q('[data-gravata]'), gvIn: q('[data-gv-in]'), pesc: { borboleta: q('[data-pc-borboleta]'), gravata: q('[data-pc-gravata]') }, svg, op: {}, rotT: [] };
  // corpo em imagem 3D (assets/img/formas/corpo-*.webp, scripts/formas3d.js), nas mesmas coordenadas: troca só o corpo; olhos, expressões e movimentos continuam vivos
  if (host.dataset.corpo) { const im = document.createElementNS(NS, 'image'); im.setAttribute('href', host.dataset.corpo); im.setAttribute('width', '1000'); im.setAttribute('height', '1000'); const c = ator.cifrao.parentNode; c.parentNode.insertBefore(im, c); [c, ator.borda, ator.base, ator.anel, ator.painel].forEach((n) => { if (n) n.style.display = 'none'; }); }
  if (FORMAS[host.dataset.forma]) { ator.forma = host.dataset.forma; ator.fixa = true; } // forma pedida no HTML (avatar da família) não volta ao cifrão
  ator.de = snap(ator.forma); ator.pedido = ator.forma; ator.tForma = 0;
  // tocar nele é carinho: só reações alegres (confusão, tremor, tédio e cálculo ficam para quando a tela pede)
  const TOQUE = ['feliz', 'apaixonado', 'risada', 'aceno', 'wink', 'estrelinha', 'uau', 'carinho', 'piscada-dupla', 'pulinhos', 'estica', 'gelatina', 'hop', 'timido', 'estrelinha-esq', 'milestone', 'proud', 'danca', 'brilha', 'cantarola', 'ei', 'convencido', 'espirro', 'pirueta', 'spin', 'flip', 'esconde', 'moeda', ...(window.CIF_TOQUE || [])];
  let ultimo = 0, serie = 0, saco = [], antes = '';
  // Cada toque tira uma reação de um saco embaralhado: todas aparecem antes de repetir. Séries rápidas e o toque depois de muito tempo parado têm reação própria.
  const sorteia = () => { if (!saco.length) { saco = TOQUE.filter((n) => !(semGiro(host) && GIROS.has(n))).sort(() => Math.random() - .5); if (saco[0] === antes) saco.push(saco.shift()); } return (antes = saco.shift()); };
  host.addEventListener('click', () => {
    const agora = performance.now(), parado = ultimo > 0 && agora - ultimo > 20000;
    serie = agora - ultimo < 450 ? serie + 1 : 1; ultimo = agora;
    let s;
    if (serie >= 6) { s = 'risadinha'; serie = 0; } /* cutucou muito: ri, nunca fica bravo */ else if (serie === 4) s = 'cocegas';
    else if (serie > 1 && ator.seq) return;
    else if (parado || ator.seq === 'sonolento') s = 'espreguica';
    else { const gs = FORMAS[ator.forma].gestos; s = gs && ator.forma !== 'cifrao' && Math.random() < .8 ? umGesto(gs) : sorteia(); if (!gs && Math.random() < .3 && muda(ator)) return; }
    ator.tocar(s);
  });
  host.addEventListener('pointerenter', () => { ator.atencao = dirigeAtencao(ator.atencao, { x: 0, y: -.25, bodyFollow: .5 }); });
  host.addEventListener('pointerdown', (e) => { ator.aperto = true; esperaMimo(ator, e); });
  host.addEventListener('contextmenu', (e) => e.preventDefault());
  host.addEventListener('touchmove', (e) => { if (ator.mao) { e.preventDefault(); e.stopPropagation(); } }, { passive: false }); // fazendo carinho a página não rola
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) host.addEventListener(ev, () => { ator.aperto = false; });
  ator.tocar = (nome, interno) => {
    if (ROTEIROS[nome]) { roteiro(ator, nome); return; }
    if (!interno && ator.rot) pararRoteiro(ator);
    let s = EXPRESSOES[nome] ?? nome; if (semGiro(host) && GIROS.has(s)) { s = host.hasAttribute('data-sem-giro') ? '' : NO_LUGAR[s]; } if (!K[s]) return; ator.dorme = false; ator.origem = { ...ator.atual }; ator.seq = s; ator.seqT = 0; anota(ator, s); };
  host.addEventListener('cifrao:expressao', (e) => ator.tocar(e.detail));
  host.addEventListener('cifrao:forma', (e) => pedir(ator, e.detail));
  // olhar um ponto da tela: detail = { x, y } em pixels da janela (o olhar e o corpo viram para lá)
  host.addEventListener('cifrao:olhar', (e) => { const r = host.getBoundingClientRect(); const d = e.detail || {}; ator.atencao = dirigeAtencao(ator.atencao, { x: lim(((d.x - r.left - r.width / 2) / (innerWidth / 2)) * 1.6), y: lim(((d.y - r.top - r.height / 2) / (innerHeight / 2)) * 1.6), bodyFollow: d.corpo ?? .75 }); });
  host.addEventListener('cifrao:read-pose', (e) => { e.detail.pose = { ...ator.atual }; });
  host.addEventListener('cifrao:scroll-pose', (e) => { ator.atual = { ...REPOUSO, ...e.detail }; ator.seq = null; ator.dorme = false; if (!privado()) ator.fechaL = ator.fechaR = 0; desenhar(ator, ator.atual); });
  if (!host.hasAttribute('data-sem-aviso') && !repete(ator, 'notice')) { ator.seq = 'notice'; anota(ator, 'notice'); }
  host.cifrao = ator; if (window.Cif3D && !host.hasAttribute('data-alma')) Cif3D.veste(ator);
  atores.add(ator); vis.observe(host);
  desenhar(ator, REPOUSO);
}
// Olho claro (Cifrão preto): o reflexo branco viraria uma segunda bolinha, então some. A cor pode mudar com o tema, por isso relê de tempos em tempos.
// na pele nova o Cifrão fica sempre de frente (de lado ele é fino): os giros viram gestos que mostram o rosto. As outras formas giram à vontade
const semGiro = (h) => h.hasAttribute('data-sem-giro') || h.hasAttribute('data-frente') || !!(h.cifrao && h.cifrao.pele && h.cifrao.forma === 'cifrao');
const NO_LUGAR = { spin: 'estrelinha', pirueta: 'estrelinha', flip: 'estrelinha-esq', tonto: 'revira', erro: 'confuso', derrete: 'sonolento', mergulho: 'hop' };
const claro = (c) => { const h = c.trim().match(/^#([0-9a-f]{6})$/i), v = h ? [0, 8, 16].map((k) => (parseInt(h[1], 16) >> (16 - k)) & 255) : (c.match(/\d+(\.\d+)?/g) || []).map(Number); return v.length >= 3 && v[0] * .3 + v[1] * .59 + v[2] * .11 > 140; };
/* Um efeito por vez: risquinhos, estrelas, lágrimas, corações... nunca aparecem juntos. Quem começou termina; o seguinte só entra, crescendo, quando o anterior sumiu */
const EFEITOS = ['raiva', 'lagrima', 'zzz', 'coracoes', 'moedas', 'notas', 'suor', 'duvida', 'marcas', 'brilho'];
function soUm(a, act) {
  if (a.fxN && !(act[a.fxN] > .04)) a.fxN = null;
  if (!a.fxN) { const n = EFEITOS.find((k) => act[k] > .04); if (!n) return act; a.fxN = n; a.fxT = RELOGIO; }
  const o = { ...act }; for (const k of EFEITOS) o[k] = k === a.fxN ? act[k] * (menos.matches ? 1 : ease((RELOGIO - a.fxT + 16) / 130)) : 0; return o;
}
function desenhar(a, act) {
  act = soUm(a, act);
  if ((a.nq = (a.nq || 0) + 1) % 20 === 1 || a.reler) { a.reler = false;
    a.op = { gravata: opcao(a, 'gravata'), chapeu: opcao(a, 'chapeu'), orbita: opcao(a, 'orbita'), pecas: opcao(a, 'pecas') /* das outras formas: 'lampada-cupula estrela-touca' */ }; a.olhos = opcao(a, 'olhos');
    // olho claro (Cifrão preto) e as personalidades de olho liso ou em pílula ficam sem o reflexo
    a.semReflexo = claro(getComputedStyle(a.host).getPropertyValue('--cif-eyes')) || !!persoDe(a).liso;
    // olho claro: o gradiente escuro do volume deixaria o olho preto no corpo preto, então usa a cor do olho
    if (a.lb) for (const o of [a.le, a.re]) o.setAttribute('fill', a.semReflexo || a.bravo ? 'var(--cif-eyes)' : `url(#${a.id}-o)`); }
  // de pé (data-sem-giro): sem inclinar nem virar de lado; só os olhos, pulos e expressões
  if (a.host.hasAttribute('data-sem-giro')) act = { ...act, rotation: lim(act.rotation, .05), yaw: lim(act.yaw, .18), pitch: lim(act.pitch, .12), skew: 0 };
  // a lâmpada vira só até onde os dois olhos continuam inteiros no vidro: um giro completo vira um vaivém, sem salto
  if (a.forma === 'lampada' && a.pele) act = { ...act, yaw: .33 * Math.tanh(2.2 * Math.sin(act.yaw)), pitch: .22 * Math.tanh(2.4 * Math.sin(act.pitch)), gazeX: act.gazeX * .75 };
  if (a.forma === 'cifrao' && (a.pele || a.host.hasAttribute('data-frente'))) act = { ...act, yaw: act.volta ? act.yaw /* a volta em que a roupa aparece (viagem.js) */ : lim(act.yaw, .34), pitch: lim(act.pitch, .16), skew: lim(act.skew || 0, .12) }; // rosto sempre para a frente, mas livre para inclinar e dar cambalhota
  const cy = Math.cos(act.yaw), cp = Math.cos(act.pitch), sy = Math.sin(act.yaw), sp = Math.sin(act.pitch), dot = act.dot || 0;
  if (a.mt < 1) { const m = molda(a.mt), r = a.solto = 1 - m.reto; a.ida = m.ida; a.etapa = a.mt < TROCA_DE ? 'antes' : a.mt < TROCA_ATE ? 'meio' : 'depois'; act = { ...act, y: act.y + m.y, scaleX: act.scaleX * m.sx, scaleY: act.scaleY * m.sy, yaw: act.yaw * r, pitch: act.pitch * r, leftWink: Math.max(act.leftWink, m.pisca), rightWink: Math.max(act.rightWink, m.pisca), leftEyeSmile: act.leftEyeSmile * r, rightEyeSmile: act.rightEyeSmile * r }; } else a.ida = 1;
  const f = estadoForma(a);
  a.vis = f;
  const T = RELOGIO / 1000;
  if (a.mt < 1 && !a.pele) { const d = suave(f.pts); a.corpo.setAttribute('d', d); a.clip.setAttribute('d', d); if (f.esp > .01) a.base.querySelectorAll('[data-bp]').forEach((x) => x.setAttribute('d', d)); a.dFeito = ''; }
  else if (a.dFeito !== a.forma) { a.corpo.setAttribute('d', FORMAS[a.forma].d); a.clip.setAttribute('d', FORMAS[a.forma].d); a.base.querySelectorAll('[data-bp]').forEach((x) => x.setAttribute('d', FORMAS[a.forma].d)); a.dFeito = a.forma; }
  efeitos(a, act, T + a.fase, f);
  // escondido = fora do desenho (display), não só transparente: no Safari o que tem opacidade 0 ainda entra no relevo do filtro e vira marca no corpo
  const mostra = mostraEl;
  mostra(a.alca, f.cad > .01); a.alca.setAttribute('opacity', '1'); a.alca.setAttribute('stroke-dashoffset', String(1 - f.cad));
  mostra(a.borda, f.moe > .01); mostra(a.anel, f.moe > .01); mostra(a.dot, (act.dot || 0) > .01); mostra(a.aro, (act.dot || 0) > .01);
  // aberta: a alça sobe e gira sobre a perna direita
  const sobe = Math.min(1, act.alca * 2), gira = Math.max(0, act.alca * 2 - 1); // primeiro sobe, depois gira em volta da perna presa
  // giro com volume: a perna solta anda em volta da presa (a alça não achata como papel; de lado vira um tubo grosso)
  const gc = 1 - 1.45 * gira, gx = 670 - 340 * gc, dA = `M${gx.toFixed(1)} 425V362A${Math.max(2, Math.abs(670 - gx) / 2).toFixed(1)} 170 0 0 ${gx <= 670 ? 1 : 0} 670 362V580`;
  if (a.alcaD !== dA) { a.alca.setAttribute('d', dA); a.alcaD = dA; }
  a.alca.setAttribute('transform', `translate(0 ${-95 * sobe})`);
  mostra(a.painel, f.cad > .01); a.painel.setAttribute('opacity', String(f.cad)); mostra(a.base, f.esp > .01); a.base.setAttribute('opacity', String(f.esp));
  a.borda.setAttribute('opacity', String(f.moe));
  a.anel.setAttribute('opacity', String(f.moe));
  a.grupo.setAttribute('transform', `translate(${act.x * 1000} ${act.y * 1000}) translate(500 520) rotate(${act.rotation * 180 / Math.PI}) skewX(${(act.skew || 0) * 57.3}) scale(${Math.min(1.16, act.scaleX)} ${Math.min(1.16, act.scaleY)}) translate(-500 -520)`);
  // Giro em torno do eixo vertical: a silhueta estreita até o perfil; de costas, os olhos somem.
  a.volume.setAttribute('transform', `translate(0 ${-90 * (1 - cp)}) translate(500 520) scale(${.3 + .7 * Math.abs(cy)} ${.94 + .06 * Math.abs(cp)}) translate(-500 -520)`);
  a.cifrao.setAttribute('opacity', String(1 - dot));
  a.cifrao.setAttribute('transform', dot ? `translate(500 520) scale(${1 - dot * .5}) translate(-500 -520)` : '');
  a.dot.setAttribute('opacity', String(dot));
  a.dot.setAttribute('r', String(330 * (.4 + .6 * dot)));
  a.aro.setAttribute('opacity', String(dot)); a.aro.setAttribute('r', String(250 * (.4 + .6 * dot)));
  const b = act.brilho || 0;
  a.brilhos.setAttribute('opacity', String(Math.min(1, b * 1.4)));
  if (b > .01) { const t = performance.now() / 1000; [[830, 250, 1], [170, 340, .7], [870, 720, .55]].forEach(([px, py, k], i) => a.brilhos.children[i].setAttribute('transform', `translate(${px} ${py}) rotate(${t * 60 + i * 30}) scale(${b * k * (.85 + .15 * Math.sin(t * 9 + i * 2))})`)); }
  const vis1 = Math.max(0, Math.min(1, cy * cp / .35));
  a.face.setAttribute('opacity', String(vis1 * vis1 * (3 - 2 * vis1) * (1 - dot)));
  a.face.setAttribute('transform', `translate(${sy * 200} ${-sp * 200}) translate(478 413) scale(${cy} ${cp}) translate(-478 -413)`);
  a.fxface.setAttribute('transform', a.face.getAttribute('transform')); a.fxface.setAttribute('opacity', a.face.getAttribute('opacity'));
  a.marcas.setAttribute('opacity', String(act.marcas * (1 - dot))); a.marcas.setAttribute('transform', `translate(${f.mk[0]} ${f.mk[1]})`);
  a.duvida.setAttribute('opacity', String(act.duvida * (1 - dot)));
  // Olhos ovais e inclinados, como no desenho.
  const [lx, ly, rx, ry, tilt0, k0, abre = 0, gordo = 1, dir = 1] = f.olho, k = k0, tilt = tilt0; // abre: quanto cada olho se inclina a mais para fora; gordo: largura; dir: tamanho do direito perto do esquerdo
  const cara = a.forma === 'cifrao' ? persoDe(a) : {}, bo = (cara.bochecha || 0) * (1 - (act.leftWink + act.rightWink) * .2); mostraEl(a.bl, bo > .01); mostraEl(a.br, bo > .01);
  const bx = a.forma === 'cifrao' ? 40 : 14, by = a.forma === 'cifrao' ? 120 : 84; // nas outras formas a bochecha fica mais perto do olho, para não sair do rosto
  if (bo > .01) { a.bl.setAttribute('transform', `translate(${lx - (a.forma === 'cifrao' ? -4 : bx) * k} ${ly + (a.forma === 'cifrao' ? 100 : by) * k}) rotate(${tilt})`); a.br.setAttribute('transform', `translate(${rx + bx * k} ${ry + by * k}) rotate(${tilt})`); a.bl.setAttribute('opacity', String(.5 * bo)); a.br.setAttribute('opacity', String(.5 * bo)); }
  itens(a, act, f, dot);
  for (let [side, cx, oy, wink, smile, ey] of [['left', lx, ly, act.leftWink, act.leftEyeSmile, act.leftEyeScaleY], ['right', rx, ry, act.rightWink, act.rightEyeSmile, act.rightEyeScaleY]]) {
    const tilt = tilt0 + (side === 'left' ? -abre : abre), k = side === 'left' ? k0 : k0 * dir;
    const fc = (side === 'left' ? a.fechaL : a.fechaR) || 0; wink = Math.max(wink, Math.min(1, fc / .55));
    const w = Math.max(.5, 90 * k * gordo * act.eyeScaleX), h = Math.max(.5, 154 * k * ey * Math.max(.06, 1 - wink * .94));
    const sp2 = (side === 'left' ? -70 : 70) * (act.eyeSpacing - 1);
    a[side].setAttribute('transform', `translate(${sp2 + act.gazeX * 1000} ${act.gazeY * 1000}) rotate(${tilt + act.eyeTilt * 180 / Math.PI} ${cx} ${oy})`);
    const pil = a.olhos === 'pilula' && a.forma === 'cifrao';
    if (pil) { a[side].setAttribute('transform', `translate(${sp2 + act.gazeX * 1000} ${act.gazeY * 1000}) rotate(${tilt + 24 + act.eyeTilt * 180 / Math.PI} ${cx} ${oy})`); }
    a[side === 'left' ? 'le' : 're'].setAttribute('d', fc > .55 ? fechadoD(cx, oy, w, (fc - .55) / .45, k) : pil ? pilula(cx, oy, w * .78, h * .92) : olhoD(cx, oy, w, h, smile, act.lid || 0, side === 'left' ? 1 : -1));
    // triste: olho de "quase chorando" (o brilho cresce e ganha uma segunda bolinha, como o emoji); bravo: olho liso, sem brilho
    if (a.pele) (a.olho3 ||= {})[side] = { cx, oy, k, smile, w: w * (.5 + .5 / act.eyeScaleX) * (a.semReflexo ? 1.05 : 1.15) * (pil ? .7 : 1), h: h * (pil ? .92 : 1), tipo: fc > .55 ? 'fecha' : pil ? 'pil' : '', lid: act.lid || 0, dentro: side === 'left' ? 1 : -1, so: Math.abs(act.rightWink - act.leftWink) > .5, fecha: Math.min(1, wink),
      rot: (tilt + (pil ? 24 : 0)) * Math.PI / 180 + act.eyeTilt, dx: sp2 + act.gazeX * 1000, dy: act.gazeY * 1000, tri: a.tristeza || 0, bri: a.semReflexo ? 0 : 1 };
    const tri = a.tristeza || 0; const bri = a[side === 'left' ? 'lb' : 'rb']; const bri2 = a[side === 'left' ? 'lc' : 'rc'];
    if (bri) { const ab = h / (154 * k), li = Math.abs(act.lid || 0), vis = a.semReflexo || a.bravo ? 0 : ease((ab - .5) / .3) * Math.max(0, 1 - smile * 2.2) * (1 - ease((li - .55) / .3) * (tri ? 0 : 1)), tm = Math.min(1, ab);
      bri.setAttribute('transform', `translate(${cx - 20 * k - 8 * tri * k} ${oy - 43 * k * tm + (6 * tri + 26 * li) * k}) scale(${k * tm * (1 + .75 * tri)})`); bri.setAttribute('opacity', String(vis));
      if (bri2) { bri2.setAttribute('transform', `translate(${cx + 24 * k} ${oy + 22 * k}) scale(${k * (.6 + tri)})`); bri2.setAttribute('opacity', String(vis * Math.min(1, tri * 1.4))); } }
  }
  if (a.pele) a.pele(act, f);
}
// acessórios: um na cabeça (no alto do corpo) e um no pescoço (logo abaixo do rosto), só na forma de cifrão
function itens(a, act, f, dot) {
  const op = a.op || {}, [lx, ly, rx, ry, , k] = f.olho;
  const noCifrao = a.forma === 'cifrao' && a.mt >= 1 && dot < .5;
  // cabeça (boina ou cartola) e pescoço (borboleta ou gravata): uma peça de cada lugar
  for (const c of ['boina', 'cartola']) mostraEl(a[c], noCifrao && op.chapeu === c);
  // lua em órbita inclinada (uma volta a cada 6 s): atrás do corpo na metade de cima da elipse, na frente na de baixo
  const lua = noCifrao && op.orbita === 'lua';
  if (lua) { const t = RELOGIO / 6000 * Math.PI * 2, cx = 500 + Math.cos(t) * 420, cy = 520 + Math.sin(t) * 110 - Math.cos(t) * 100, fr = Math.sin(t) > 0, e = .8 + .25 * Math.sin(t);
    (fr ? a.luaFrente : a.luaTras).setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${e.toFixed(3)})`); mostraEl(a.luaFrente, fr); mostraEl(a.luaTras, !fr); }
  else { mostraEl(a.luaFrente, false); mostraEl(a.luaTras, false); }
  const gv = noCifrao && !!a.pesc[op.gravata]; mostraEl(a.gravata, gv);
  if (gv) { // logo abaixo do rosto, reto na linha dos olhos
    for (const [n, el] of Object.entries(a.pesc)) mostraEl(el, n === op.gravata);
    a.gravata.setAttribute('transform', a.face.getAttribute('transform'));
    const ang = Math.atan2(ry - ly, rx - lx), dn = 285 * k, gx = (lx + rx) / 2 - Math.sin(ang) * dn, gy = (ly + ry) / 2 + Math.cos(ang) * dn, u = 1.15 * k;
    const longa = op.gravata === 'gravata'; // a comprida fica mais alta, puxada para o meio do corpo e quase em pé
    a.gvIn.setAttribute('transform', longa ? `translate(${gx + 70 * k} ${gy - 60 * k}) rotate(${ang * 60 / Math.PI}) scale(${u})` : `translate(${gx} ${gy}) rotate(${ang * 180 / Math.PI}) scale(${u})`);
  }
}
function mostraEl(el, on) { const v = on ? 'inline' : 'none'; if (el.getAttribute('display') !== v) el.setAttribute('display', v); }
// curva fechada e lisa (Catmull-Rom em Bézier) pelos pontos: borda em alta definição em qualquer tamanho
function suave(p) {
  const n = p.length, f = (v) => v.toFixed(1); let s = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) { const p0 = p[(i + n - 1) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    s += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; }
  return s + 'Z';
}
/* Dois Cifrões na tela nunca fazem a mesma coisa juntos: um gesto automático que outro esteja fazendo (ou acabou de fazer) dá a vez a outro.
   "percebeu algo" (ao aparecer) é de um só por vez: quando a tela é redesenhada, todos nasciam com ele ao mesmo tempo. */
const FEITOS = new Map(), repete = (a, n) => { const f = FEITOS.get(n); return !!f && f.a !== a && f.a.host.isConnected && performance.now() - f.t < (n === 'notice' ? 9000 : 5000); }, anota = (a, n) => FEITOS.set(n, { a, t: performance.now() });
// efeitos que nascem do personagem; cada canal da pose é a intensidade, o movimento corre no relógio
function efeitos(a, act, t, f) {
  const fx = (el, v) => { const on = v > .01; mostraEl(el, on); if (on) el.setAttribute('opacity', String(Math.min(1, v))); return on; };
  const ciclo = (x) => ((x % 1) + 1) % 1, onda = (c) => Math.sin(Math.PI * c);
  if (fx(a.lagr, act.lagrima)) { const [lx, ly, rx, ry, , k] = f.olho; [...a.lagr.children].forEach((g, i) => { const c = ciclo(t * .42 + i * .53), n = ease(c / .3), u = Math.max(0, (c - .26) / .74), some = 1 - ease((u - .72) / .28); // nasce na pálpebra, escorre devagar e só então cai
    g.setAttribute('transform', `translate(${(i ? rx + 8 : lx - 8) * 1} ${(i ? ry : ly) + (84 + 46 * u + 190 * u ** 3) * k}) scale(${(n * (.92 - .12 * u)).toFixed(3)} ${(n * (.86 + .3 * u)).toFixed(3)})`); g.setAttribute('opacity', String(n * some * (i && act.lagrima < .5 ? 0 : 1))); }); }
  if (fx(a.suor, act.suor)) { const c = ciclo(t * .7); a.suor.setAttribute('transform', `translate(760 ${215 + c * 110}) scale(${.75 + .15 * onda(c)})`); }
  if (fx(a.raiva, act.raiva)) a.raiva.setAttribute('transform', `translate(800 205) rotate(${Math.sin(t * 3) * 8}) scale(${1 + .16 * Math.abs(Math.sin(t * 9))})`);
  if (fx(a.coracoes, act.coracoes)) [...a.coracoes.children].forEach((h, i) => { const c = ciclo(t * .55 + i / 3);
    h.setAttribute('transform', `translate(${[300, 650, 820][i] + Math.sin(c * 6 + i) * 40} ${230 - c * 330}) scale(${.5 + .7 * c})`); h.setAttribute('opacity', String(onda(c))); });
  if (fx(a.zzz, act.zzz)) [...a.zzz.children].forEach((z, i) => { const c = ciclo(t * .42 + i / 3);
    z.setAttribute('transform', `translate(${690 + c * 210} ${250 - c * 250}) rotate(${-12 + c * 20}) scale(${.5 + c * .9})`); z.setAttribute('opacity', String(onda(c))); });
  if (fx(a.notas, act.notas)) [...a.notas.children].forEach((z, i) => { const c = ciclo(t * .6 + i / 2);
    z.setAttribute('transform', `translate(${(i ? 800 : 230) + Math.sin(c * 8) * 30} ${300 - c * 300}) rotate(${Math.sin(c * 6) * 18}) scale(${.6 + c * .5})`); z.setAttribute('opacity', String(onda(c))); });
  if (fx(a.exclama, 0)) a.exclama.setAttribute('transform', `translate(850 260) scale(${Math.sqrt(Math.min(1, act.exclama)) * (1 + .07 * Math.sin(t * 18))}) translate(0 -20)`);
  if (fx(a.moedas, act.moedas)) [...a.moedas.children].forEach((m, i) => { const c = ciclo(t * .7 + i / 6);
    m.setAttribute('transform', `translate(${90 + (i * 173) % 840} ${-260 + c * 1400}) rotate(${i * 40 + t * 90}) scale(${Math.cos(t * 6 + i) * .9} .9)`); m.setAttribute('opacity', String(c < .85 ? 1 : (1 - c) / .15)); });
  if (fx(a.pontos, act.pontos)) { const [lx, ly, rx, ry] = f.olho, mx = (lx + rx) / 2, my = Math.max(ly, ry) + 165 * f.olho[5];
    [...a.pontos.children].forEach((p, i) => { p.setAttribute('cx', String(mx + (i - 1) * 78)); p.setAttribute('cy', (my - Math.max(0, Math.sin(t * 8 - i * .9)) * 34).toFixed(1)); }); }
  if (fx(a.areia, act.areia)) [...a.areia.children].forEach((g, i) => { const c = ciclo(t * 1.1 + i / 7);
    g.setAttribute('cx', (500 + Math.sin(i * 3.1 + t) * 10).toFixed(1)); g.setAttribute('cy', (480 + c * 400).toFixed(1)); g.setAttribute('opacity', String(.55 * onda(c))); });
}
const vis = new IntersectionObserver((es) => { for (const e of es) for (const a of atores) if (a.host === e.target) a.visivel = e.isIntersecting; }, { rootMargin: '80px' });
function montar() {
  for (const a of atores) if (!a.host.isConnected) { vis.unobserve(a.host); atores.delete(a); if (a.pele && window.Cif3D) Cif3D.solta(a); }
  document.querySelectorAll('.cifrao:not([data-mounted])').forEach((h) => { h.dataset.mounted = '1'; criar(h); });
  // um Cifrão que saiu da página e voltou (a conversa redesenha e o recoloca) volta a ser animado; antes ficava congelado
  document.querySelectorAll('.cifrao[data-mounted]').forEach((h) => { if (h.cifrao && !atores.has(h.cifrao)) { atores.add(h.cifrao); vis.observe(h); } });
}
for (const n in FORMAS) if (n !== 'cifrao') { const gs = FORMAS[n].gestos ||= [], pre = (n === 'cadeado' ? 'cad' : n) + '-'; for (const g in window.CIF_GESTOS || {}) if ((g.startsWith(pre) || g.startsWith(n + ':')) && !gs.includes(g)) gs.push(g); } // os gestos próprios e a coreografia de cada forma (gestos.js)
// três em cada quatro vezes sai um gesto que só aquela forma tem; o resto vem da coreografia comum (os nomes com ':')
const umGesto = (gs) => { const L = gs.filter((g) => g.includes(':') === (Math.random() < .25)), l = L.length ? L : gs; return l[Math.floor(Math.random() * l.length)]; };
preparaFormas();
montar();
new MutationObserver((rs) => { if (rs.some((r) => [...r.addedNodes, ...r.removedNodes].some((n) => n.nodeType === 1 && (n.matches('.cifrao') || n.querySelector('.cifrao'))))) montar(); }).observe(document.body, { childList: true, subtree: true });
const GIROS = new Set(['moeda-piao', 'spin', 'flip', 'derrete', 'tonto', 'erro', 'pirueta', 'mergulho', 'moeda-gira', 'moeda-rola', 'moeda-cara-coroa', 'moeda-cofrinho', 'mais-cata-vento', 'mais-vezes', 'mais-gira', 'seta-cai', 'seta-aponta', 'moeda-sorte', 'moeda-bamba', 'mais-piao', 'mais-estrelinha', 'seta-bumerangue', 'seta-parafuso', 'coracao-pirueta', 'estrela-carrossel', 'estrela-orbita', 'lampada-rosqueia']);
// roteiros: sequências encadeadas (com troca de forma) para telas e situações. Cada passo espera o anterior terminar.
function pararRoteiro(a) { (a.rotT || []).forEach(clearTimeout); a.rotT = []; a.rot = null; }
function roteiro(a, nome) {
  pararRoteiro(a); a.rot = nome; let t = 0;
  for (const x of ROTEIROS[nome]) { a.rotT.push(setTimeout(() => { if (x.startsWith('forma:')) pedir(a, x.slice(6)); else a.tocar(x, true); }, t / LENTO));
    t += x.startsWith('forma:') ? TROCA - 120 : Math.max(300, (DURACAO[EXPRESSOES[x] ?? x] || 800) - 90); }
  a.rotT.push(setTimeout(() => { a.rot = null; a.tForma = 0; }, t / LENTO));
}
/* À toa: na maior parte das vezes só os olhos se mexem; de vez em quando o corpo; raramente uma cambalhota. Sono, só de noite ou com ninguém mexendo há um tempo.
   Choro, raiva, confusão, tédio, susto e cálculo nunca saem daqui: são da tela que os pede. Cada grupo é um saco embaralhado, para não repetir. */
const ATOA = { olhos: ['espreita', 'wink', 'revira', 'glance-left', 'piscada-dupla', 'glance-right'], corpo: ['hop', 'feliz', 'gelatina', 'cantarola', 'aceno', 'brilha', 'estica', 'proud', 'danca', 'carinho'], festa: ['estrelinha', 'estrelinha-esq'], sono: ['sonolento', 'bocejo', 'espreguica'] };
for (const g in window.CIF_ATOA || {}) ATOA[g].push(...CIF_ATOA[g]);
function atoa(a) {
  const h = new Date().getHours(), tarde = h >= 22 || h < 6, parado = performance.now() - ultimaAcao > 25000, x = Math.random();
  const g = (parado || tarde) && x < (parado ? .45 : .2) ? 'sono' : x > .9 && !a.host.hasAttribute('data-sem-giro') ? 'festa' : Math.random() < .6 ? 'olhos' : 'corpo', S = (a.sacos ||= {}); if (!(S[g] || []).length) S[g] = ATOA[g].slice().sort(() => Math.random() - .5); return S[g].pop();
}
// O olhar segue o ponteiro: cada ator olha na direção do cursor em relação ao próprio centro.
let ultimoPonteiro = 0;
for (const tipo of ['pointermove', 'pointerdown']) addEventListener(tipo, (e) => {
  const t = performance.now(); if (tipo === 'pointermove' && t - ultimoPonteiro < 140 || menos.matches) return; ultimoPonteiro = t;
  for (const a of atores) {
    if (!a.visivel || a.host.hasAttribute('data-scroll-suspended') || calmo(a)) continue;
    const r = a.host.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) / (innerWidth / 2), dy = (e.clientY - cy) / (innerHeight / 2);
    if (Math.abs(dx) < .02 && Math.abs(dy) < .02) continue;
    a.atencao = dirigeAtencao(a.atencao, { x: lim(dx * 1.6), y: lim(dy * 1.6), bodyFollow: .7 });
  }
}, { passive: true });
let prev = 0, ultimaAcao = performance.now();
// soltar o dedo em qualquer lugar solta o aperto (o dedo pode ter sido capturado pela bolinha da barra e o Cifrão ficava amassado e parado)
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { for (const a of atores) a.aperto = false; }, { passive: true, capture: true });
for (const ev of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart']) addEventListener(ev, () => {
  ultimaAcao = performance.now();
  let um = true; for (const a of atores) if (a.dorme) { a.dorme = false; a.seq = null; a.origem = { ...a.atual }; if (um && a.visivel) { um = false; a.tocar('acordando'); } else { a.gestoEm = a.elapsed + 3000 + Math.random() * 5000; } }
}, { passive: true, capture: true });
// data-calmo (a bolinha da barra): vivo o tempo todo, mas sem gestos grandes, sem cochilar e sem seguir o dedo. Com a bolinha vazia ele não aparece, e não gasta bateria
const calmo = (a) => a.host.hasAttribute('data-calmo'), CALMOS = ['wink', 'espreita', 'wink', 'glance-left', 'sim', 'glance-right', 'wink', 'curioso'];
function quadro(t) {
  if (t === prev) return; // o vigia pode ter religado o relógio: dois no mesmo quadro viram um só
  const dt = Math.max(0, Math.min(prev ? t - prev : 16.67, 40)) * LENTO;
  prev = t; RELOGIO += dt;
  requestAnimationFrame(quadro); // agendado antes: um erro num ator não congela todos os Cifrões
  const so = window.soCena; /* a abertura do app está rodando: só o Cifrão dela se mexe */ if (!document.hidden) for (const a of atores) { if (so && !so.contains(a.host)) continue; try { passoAtor(a, dt); } catch (er) { pararRoteiro(a); a.seq = null; a.aperto = false; a.atual = { ...REPOUSO }; a.origem = { ...REPOUSO }; } }
  if (window.Cif3D) try { Cif3D.pinta(t); } catch (er) { /* a pele 3D nunca para o motor */ }
}
/* Massinha tem inércia: cada arranque, freada e queda faz o corpo passar um pouco do ponto e balançar até parar. Vale para todo gesto, por cima da pose. */
function gelatina(a, de, p, dt) {
  if (dt < 4) return p; const h = dt / 1000, g = (a.gel ||= { vx: 0, vy: 0, s: 0, ds: 0, k: 0, dk: 0 }), vx = (p.x - de.x) / h + (p.rotation - de.rotation > 3 ? 0 : (p.rotation - de.rotation) / h * .12), vy = (p.y - de.y) / h;
  const ax = lim((vx - g.vx) / h, 14), ay = lim((vy - g.vy) / h, 14); g.vx = vx; g.vy = vy;
  for (let i = 0; i < 2; i++) { const d = h / 2; g.ds += (-430 * g.s - 13 * g.ds + 2.6 * ay) * d; g.s += g.ds * d; g.dk += (-330 * g.k - 11 * g.dk + 2.4 * ax) * d; g.k += g.dk * d; }
  g.s = lim(g.s, .075); g.k = lim(g.k, .1); if (Math.abs(g.s) + Math.abs(g.k) < .0015) return p;
  return { ...p, scaleY: p.scaleY + g.s, scaleX: p.scaleX - g.s * .7, skew: (p.skew || 0) + g.k };
}
/* Carinho: segurar nele começa o ronrom (olhinhos fechados, tremidinha), e ele encosta no dedo. Passar o dedo devagar solta corações; depressa, faz cócegas; bastante carinho, vira coração.
   A tela em volta treme um nada, em onda, a partir dele. */
const MIMOS = ['mimado', 'quero-mais', 'aconchega', 'beijinho']; let mimoN = 0, mimoFim = 0, mimoDe = null;
const toqueLeve = () => { try { if (typeof basHaptico === 'function') basHaptico(); } catch (e) { /* sem vibração */ } };
function esperaMimo(a, e) {
  if (menos.matches || a.host.hasAttribute('data-alma') || a.host.hasAttribute('data-sem-mimo')) return; clearTimeout(a.mimoT); const x0 = e.clientX, y0 = e.clientY, id = e.pointerId;
  const lugar = (x, y) => { const r = a.host.getBoundingClientRect(); return { x: lim((x - r.left - r.width / 2) / (r.width / 2), 1.3), y: lim((y - r.top - r.height / 2) / (r.height / 2), 1.3), l: r.width }; };
  let ux = x0, uy = y0, ut = 0;
  const anda = (v) => { if (v.pointerId !== id) return; if (!a.mao) { if (Math.hypot(v.clientX - x0, v.clientY - y0) > 12) fim(v, true); ux = v.clientX; uy = v.clientY; return; }
    const t = performance.now(), d = Math.max(8, t - ut), q = lugar(v.clientX, v.clientY); a.mvx = (a.mvx || 0) * .7 + .3 * (v.clientX - ux) / q.l / d * 1000; a.mv = (a.mv || 0) * .7 + .3 * Math.hypot(v.clientX - ux, v.clientY - uy) / q.l / d * 1000; ux = v.clientX; uy = v.clientY; ut = t; Object.assign(a.mao, q); };
  const fim = (v, cedo) => { if (v.pointerId !== id) return; clearTimeout(a.mimoT); clearInterval(a.mimoI); for (const [n, f] of L) removeEventListener(n, f, true); if (cedo || !a.mao) return; soltaMimo(a, true); };
  const L = [['pointermove', anda], ['pointerup', fim], ['pointercancel', fim]]; for (const [n, f] of L) addEventListener(n, f, true);
  a.mimoFimJa = () => { clearInterval(a.mimoI); for (const [n, f] of L) removeEventListener(n, f, true); };
  a.mimoT = setTimeout(() => { if (!a.host.isConnected || a.host.hasAttribute('data-scroll-suspended') || a.tristeza || a.bravo) return;
    pararRoteiro(a); a.mao = lugar(ux, uy); a.mimoS = 0; a.mv = a.mvx = 0; a.aperto = false; a.dorme = false; a.origem = { ...a.atual }; a.seq = null; ut = performance.now(); a.host.dispatchEvent(new CustomEvent('cifrao:mimo', { bubbles: true }));
    try { if (typeof basSom === 'function') basSom('cifrao'); } catch (er) { /* sem som */ } toqueLeve(); arrepio(a.host, 1);
    let n = 0; a.mimoI = setInterval(() => { if (!a.mao || !a.host.isConnected) { clearInterval(a.mimoI); return; } arrepio(a.host, Math.min(1.5, .55 + a.mimoS / 5000 + (a.mv > 1.5 ? .4 : 0))); if (++n % 2) toqueLeve(); }, 760); }, 300);
}
function soltaMimo(a, gesto) { if (!a.mao) return; a.mao = null; a.mimoFimJa && a.mimoFimJa(); mimoFim = performance.now(); mimoDe = a.host; a.gestoEm = a.elapsed + 5000; a.tForma = 0;
  if (!gesto) return; const gs = FORMAS[a.forma].gestos; a.tocar(gs && a.forma === 'coracao' ? 'coracao-danca' : MIMOS[mimoN++ % MIMOS.length]); }
addEventListener('click', (e) => { if (mimoDe && performance.now() - mimoFim < 350 && mimoDe.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } mimoDe = null; }, true); // soltar o carinho não conta como toque
function poseMimo(a, act, dt) {
  const m = (a.mimo = (a.mimo || 0) + ((a.mao ? 1 : 0) - (a.mimo || 0)) * (1 - Math.exp(-dt / 170))), s = 1 - Math.exp(-dt / 110); if (a.mao) { a.mimoS += dt; a.gestoEm = Math.max(a.gestoEm, a.elapsed + 2500); a.tForma = 0; a.px = (a.px || 0) + (a.mao.x - (a.px || 0)) * s; a.py = (a.py || 0) + (a.mao.y - (a.py || 0)) * s;
    if (a.mimoS > 3600 && a.forma === 'cifrao' && !a.fixa && !a.host.hasAttribute('data-frente')) pedir(a, 'coracao'); }
  a.mv = (a.mv || 0) * Math.exp(-dt / 220); a.mvx = (a.mvx || 0) * Math.exp(-dt / 160); if (!a.mao && m < .005) a.mimo = 0; if (!a.mao && a.seq) return act; // o gesto de depois já manda
  const T = a.elapsed / 1000, coceg = ease((a.mv - 1.7) / 1.6), ron = Math.sin(T * 78) * .0032 * (.55 + .45 * Math.sin(T * 5.2)), M = (x, y) => x + (y - x) * m;
  return { ...act, x: M(act.x, .034 * a.px + ron), y: M(act.y, .016 + .012 * Math.max(0, -a.py) - .03 * coceg * Math.abs(Math.sin(T * 21))), rotation: M(act.rotation, .14 * a.px + .03 * Math.sin(T * 2.3) + .05 * coceg * Math.sin(T * 17)), yaw: M(act.yaw, 0), pitch: M(act.pitch, .08 * a.py),
    skew: M(act.skew || 0, lim(a.mvx * .055, .15)), scaleX: M(act.scaleX, 1.035 + .012 * Math.sin(T * 4.6)), scaleY: M(act.scaleY, .955 - .02 * Math.max(0, -a.py) - .012 * Math.sin(T * 4.6)), gazeX: M(act.gazeX, .01 * a.px), gazeY: M(act.gazeY, 0), lid: M(act.lid, 0),
    leftEyeSmile: M(act.leftEyeSmile, 1), rightEyeSmile: M(act.rightEyeSmile, 1), leftWink: M(act.leftWink, 0), rightWink: M(act.rightWink, 0), marcas: 0, coracoes: a.mao && a.mimoS > 1100 ? m : (act.coracoes || 0) };
}
// a tremidinha: os blocos à vista se mexem um ou dois pontos, um depois do outro, conforme a distância até ele
function arrepio(host, f) {
  if (menos.matches) return; const r = host.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, ja = [];
  for (const el of document.querySelectorAll('.card, .bas-noite > *, .bas-iax > *, .bas-iax-c, .ia-m, .bas-pg2-card, #tabbar')) {
    if (ja.length > 26) break; if (el.contains(host) || host.contains(el) || ja.some((x) => x.contains(el))) continue; const q = el.getBoundingClientRect(); if (!q.width || q.bottom < 0 || q.top > innerHeight) continue; ja.push(el);
    const dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy, d = Math.hypot(dx, dy) || 1, k = 1.9 * f * Math.exp(-d / 620), u = dx / d * k, v = dy / d * k, P = (z) => `${(u * z - v * z * .4).toFixed(2)}px ${(v * z + u * z * .4).toFixed(2)}px`;
    try { el.animate([{ translate: '0px 0px' }, { translate: P(1) }, { translate: P(-.8) }, { translate: P(.5) }, { translate: P(-.25) }, { translate: '0px 0px' }], { duration: 340, delay: d * .32, easing: 'ease-out', composite: 'add' }); } catch (e) { return; }
  }
}
// às vezes ele vira outra coisa: a silhueta escorre para a forma nova, ela faz um gesto dela e volta a ser o Cifrão. Sorteio sem repetir
let formasSaco = [];
function muda(a) {
  if (a.fixa || a.rot || a.mt < 1 || menos.matches || privado() || ['data-frente', 'data-sem-giro', 'data-alma', 'data-sem-aviso'].some((x) => a.host.hasAttribute(x))) return false;
  if (!formasSaco.length) formasSaco = Object.keys(FORMAS).filter((n) => n !== 'cifrao' && n !== 'cadeado').sort(() => Math.random() - .5); const n = formasSaco.pop(), gs = FORMAS[n].gestos;
  pedir(a, n); let v = 0; const vai = () => { if (a.forma === n && a.mt >= 1) { if (!a.seq && !a.mao) a.tocar(umGesto(gs)); } else if (++v < 30 && a.pedido === n) setTimeout(vai, 100); }; setTimeout(vai, TROCA); return true;
}
function passoAtor(a, dt) {
  {
    if (!a.visivel) return;
    // A troca de forma corre no relógio, mesmo quando a rolagem dirige a pose.
    if (a.mt < 1) { a.mt = Math.min(1, a.mt + dt / TROCA); if (a.mt === 1 && a.fila) { const n = a.fila; a.fila = null; virar(a, n); } if (a.host.hasAttribute('data-scroll-suspended')) desenhar(a, a.atual); }
    else if (a.forma !== 'cifrao' && !a.seq && !a.fixa && !a.rot && (a.tForma += dt) > 1800) virar(a, 'cifrao');
    if (a.host.hasAttribute('data-scroll-suspended') || a.host.parentNode.classList.contains('vazia')) return;
    if (menos.matches) { const pv = privado() ? 2 : 1; a.fechaL = a.fechaR = pv - 1; if (a.reduzido !== pv) desenhar(a, REPOUSO); a.reduzido = pv; return; }
    a.reduzido = false; a.elapsed += dt;
    a.atencao = passoAtencao(a.atencao, dt);
    let act = a.atencao.pose;
    // muito tempo sem ninguém mexer: cochila (e acorda num susto quando alguém volta)
    if (!a.seq && !a.rot && !a.tristeza && !a.bravo && a.gestoEm < 1e14 && !calmo(a) && performance.now() - ultimaAcao > 45000 + a.fase * 700) { a.dorme = true; a.origem = { ...a.atual }; a.seq = 'dormindo'; a.seqT = 0; }
    const gs = FORMAS[a.forma].gestos;
    if (!a.seq && a.elapsed >= a.gestoEm && a.forma === 'cifrao' && !calmo(a) && a.gestoI > 1 && Math.random() < .12 && muda(a)) { a.gestoI++; a.gestoEm = a.elapsed + 6000; }
    if (!a.seq && a.elapsed >= a.gestoEm) { a.origem = { ...a.atual }; let g = calmo(a) ? CALMOS[a.gestoI % CALMOS.length] : gs && a.gestoI % 2 ? umGesto(gs) : atoa(a); a.gestoI++;
      // data-sem-giro: o Cifrão fica de pé (sem giros, cambalhota ou derreter), como no selo do assistente
      if (semGiro(a.host)) while (GIROS.has(g)) g = atoa(a);
      for (let i = 0; i < 6 && !calmo(a) && repete(a, g); i++) g = gs && !a.fixa ? umGesto(gs) : atoa(a);
      if (semGiro(a.host) && GIROS.has(g)) g = 'espreita'; if (repete(a, g)) a.gestoEm = a.elapsed + 1500 + Math.random() * 2500; else { a.seq = g; a.seqT = 0; anota(a, g); } }
    if (a.seq) {
      a.seqT += dt;
      const dur = DURACAO[a.seq] || 900, l = a.seqT, cena = seq(a.seq, l);
      const laco = a.dorme && a.seq === 'dormindo';
      act = l < 150 ? mistura(a.origem, cena, l / 150) : l > dur - 190 && !laco ? mistura(cena, act, (l - dur + 190) / 190) : cena;
      // nas telas de sucesso a animação manda sozinha: sem piscadas e olhares automáticos por cima
      const e = a.seq.startsWith('celebra') ? { gazeX: act.gazeX, gazeY: act.gazeY, leftWink: 0, rightWink: 0, leftEyeSmile: 0, rightEyeSmile: 0, eyeScaleX: 1 } : a.atencao.pose;
      const olho = Math.abs(act.gazeX) + Math.abs(act.gazeY) > .008 ? .12 : .45; // gesto que dirige o olhar manda nele
      act.gazeX = act.gazeX * (1 - olho) + e.gazeX * olho; act.gazeY = act.gazeY * (1 - olho) + e.gazeY * olho;
      // a piscada automática só entra com os dois olhos abertos; o sorriso sorteado nunca passa por cima de um gesto (virava piscadinha com os dois olhos e sorriso no meio do sono)
      if (Math.max(act.leftWink, act.rightWink, act.leftEyeSmile, act.rightEyeSmile) < .08) { act.leftWink = e.leftWink; act.rightWink = e.rightWink; }
      act.eyeScaleX *= .75 + e.eyeScaleX * .25;
      if (l >= dur) { if (laco) a.seqT = 400; else { a.seq = null; a.gestoEm = a.elapsed + 4300 + (a.gestoI % 4) * 1300; } }
    }
    // tristeza que fica (0 a 1, ex.: excluir a conta): olhos de cachorrinho, grandes e para cima, pálpebra caída, cabeça baixa e, no fim, lágrima
    if (a.tristeza > 0) { const t = a.tristeza; a.gestoEm = Math.max(a.gestoEm, a.elapsed + 3000);
      act = { ...act, leftEyeSmile: act.leftEyeSmile * (1 - Math.min(1, t * 3)), rightEyeSmile: act.rightEyeSmile * (1 - Math.min(1, t * 3)), lid: Math.min(act.lid, -.3 - .4 * t), eyeScaleX: 1 + (act.eyeScaleX - 1) * (1 - t) + .16 * t, leftEyeScaleY: (1 + (act.leftEyeScaleY - 1) * (1 - t)) * (1 + .14 * t), rightEyeScaleY: (1 + (act.rightEyeScaleY - 1) * (1 - t)) * (1 + .14 * t),
        gazeX: act.gazeX * (1 - .8 * t), gazeY: -.04 * t, pitch: .16 * t, y: act.y + .03 * t, scaleY: act.scaleY * (1 - .06 * t), scaleX: act.scaleX * (1 + .03 * t), rotation: act.rotation * (1 - t), lagrima: t > .75 ? Math.min(1, (t - .75) * 5) : 0 }; }
    // bravo que fica (ex.: concordou em excluir a conta): sobrancelha baixa, raiva e um tremor
    if (a.bravo) { a.gestoEm = Math.max(a.gestoEm, a.elapsed + 3000); const tr = Math.sin(a.elapsed / 26) * .006 * Math.max(0, Math.sin(a.elapsed / 650)); // treme em ondas, não sem parar
      act = { ...act, ...ZANGA, leftEyeSmile: 0, rightEyeSmile: 0, lid: .8, leftEyeScaleY: .84, rightEyeScaleY: .84, raiva: 1, x: act.x + tr, rotation: tr * 2, scaleX: act.scaleX * 1.04, scaleY: act.scaleY * .97, gazeY: .02, pitch: .08, lagrima: 0 }; }
    if (a.junta) act = a.junta(act); // quem dirige a cena soma o que quiser à pose (onboarding: olhar, sorriso que fica)
    if (a.mao || a.mimo > .004) act = poseMimo(a, act, dt);
    // apertar e segurar: ele afunda no dedo e fecha os olhos; ao soltar, o clique faz a reação
    if (a.aperto) act = { ...act, scaleX: act.scaleX * 1.1, scaleY: act.scaleY * .86, y: act.y + .025, leftEyeScaleY: act.leftEyeScaleY * .55, rightEyeScaleY: act.rightEyeScaleY * .55, leftEyeSmile: Math.max(act.leftEyeSmile, .5), rightEyeSmile: Math.max(act.rightEyeSmile, .5) };
    // olho oculto: olhos fechados e quieto; de vez em quando tenta espiar com um olho e fecha de novo, com medo
    const pv = privado(); a.priv = (a.priv || 0) + ((pv ? 1 : 0) - (a.priv || 0)) * Math.min(1, dt / 200);
    let fl = a.priv, fr = a.priv;
    if (a.priv > .005) { const q = a.priv, m = 1 - q, br = Math.sin(a.elapsed / 1500 * Math.PI) * .01 * q;
      a.gestoEm = Math.max(a.gestoEm, a.elapsed + 2500);
      act = { ...act, gazeX: act.gazeX * (1 - .9 * q), gazeY: act.gazeY * (1 - .9 * q), rotation: act.rotation * (1 - .8 * q), yaw: act.yaw * (1 - .85 * q), pitch: act.pitch * (1 - .85 * q),
        x: act.x * (1 - .75 * q), y: act.y * (1 - .75 * q) + .012 * q, skew: (act.skew || 0) * m, scaleX: 1 + (act.scaleX - 1) * (1 - .7 * q) + .02 * q, scaleY: 1 + (act.scaleY - 1) * (1 - .7 * q) - .03 * q + br,
        eyeScaleX: act.eyeScaleX * m + q, leftEyeScaleY: act.leftEyeScaleY * m + q, rightEyeScaleY: act.rightEyeScaleY * m + q, leftEyeSmile: act.leftEyeSmile * m, rightEyeSmile: act.rightEyeSmile * m,
        lid: (act.lid || 0) * m, marcas: act.marcas * m, duvida: act.duvida * m, brilho: (act.brilho || 0) * m };
      if (pv && q > .95 && a.espiaT == null) { a.espiaEm ??= a.elapsed + 3000 + Math.random() * 3000; if (a.elapsed >= a.espiaEm && !a.seq) a.espiaT = 0; }
      if (a.espiaT != null) { const t = (a.espiaT += dt);
        if (!pv || t > 1800) { a.espiaT = null; a.espiaEm = a.elapsed + 6500 + Math.random() * 6000; }
        else { // abre devagar uma fresta no olho direito, vê... e fecha os dois apertado, num susto
          const o = t < 700 ? ease(t / 700) : t < 860 ? 1 : 0, e = t < 860 ? 0 : Math.exp(-(t - 860) / 300);
          fr = t < 860 ? 1 - .62 * o : Math.min(1, .38 + (t - 860) / 60) + .3 * e; fl = 1 + .3 * e;
          act = { ...act, gazeX: act.gazeX + .02 * o, gazeY: act.gazeY - .012 * o, y: act.y - .012 * o + .018 * e, rotation: act.rotation + .05 * o - .04 * e,
            x: act.x + Math.sin(t / 22) * .008 * e, scaleX: act.scaleX * (1 + .07 * e), scaleY: act.scaleY * (1 - .09 * e), marcas: Math.max(act.marcas, .9 * e) }; } } }
    const sn = Math.max(a.sono || 0, a.pele && a.seq === 'dormindo' ? Math.min(1, a.seqT / 400) : 0); // quem dorme fecha os olhos em arco
    a.fechaL = Math.max(fl, sn); a.fechaR = Math.max(fr, sn);
    const next = { ...act };
    for (const k of CHAVES) {
      const follow = 1 - Math.exp(-52 * dt / 1000), raw = act[k] - a.atual[k];
      const d = ANG(k) ? Math.atan2(Math.sin(raw), Math.cos(raw)) : raw;
      next[k] = Math.abs(d) < .0001 ? act[k] : a.atual[k] + d * follow;
    }
    if (!Number.isFinite(next.x + next.y + next.yaw + next.pitch + next.rotation + next.scaleX + next.scaleY)) { Object.assign(next, REPOUSO); a.seq = null; } // trava: pose inválida nunca chega ao desenho
    const m = a.seq && a.seq.startsWith('celebra') ? next : gelatina(a, a.atual, next, dt);
    a.atual = next;
    desenhar(a, m); a.em = performance.now();
  }
}
requestAnimationFrame(quadro);
/* Vigia: uma vez por segundo, quem está à vista tem de estar se mexendo. O observador, o relógio ou o WebGL podem se perder (o iPhone, ao voltar do segundo plano), e uma cena que some
   no meio pode deixar pose ou bolinha para trás. Quem parou volta ao repouso e segue. Pose dirigida (data-scroll-suspended), reduzir movimento e bolinha vazia param de propósito. */
setInterval(() => { if (document.hidden || menos.matches) return; const t = performance.now();
  if (t - prev > 900) requestAnimationFrame(quadro);
  if (typeof basCifVazia === 'function') basCifVazia(); if (window.Cif3D) Cif3D.vigia();
  for (const a of atores) { const h = a.host; if (!h.isConnected || h.hasAttribute('data-scroll-suspended') || h.parentNode.classList.contains('vazia')) { a.em = t; continue; }
    const r = h.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > innerWidth) { a.em = t; continue; }
    a.visivel = true; if (t - (a.em ||= t) < 1500) continue;
    pararRoteiro(a); a.junta = a.mao = a.fila = a.seq = null; a.aperto = false; a.mimo = 0; a.mt = 1; a.atual = { ...REPOUSO }; a.origem = { ...REPOUSO }; a.atencao = novaAtencao(t); a.em = t; }
}, 1000);
window.Cifrao = Object.freeze({ montar, contorno: FORMAS.cifrao, REPOUSO, EXPRESSOES, HUMORES, TELAS: Object.keys(ROTEIROS), SEQUENCIAS: Object.keys(K),
  FORMAS: Object.fromEntries(Object.entries(FORMAS).map(([k, v]) => [k, { gestos: v.gestos || [] }])),
  expressao: (host, nome) => host?.cifrao?.tocar(nome),
  bravo: (host, on) => { const a = host?.cifrao; if (a) { a.bravo = !!on; a.reler = true; if (on) a.seq = null; } },
  tristeza: (host, v) => { const a = host?.cifrao; if (a) { a.tristeza = Math.max(0, Math.min(1, +v || 0)); if (a.tristeza) { a.seq = null; a.dorme = false; } } },
  soltaMimo: (host) => { const a = host?.cifrao; if (a && a.mao) soltaMimo(a, false); },
  forma: (host, nome, fixa) => { const a = host?.cifrao; if (!a) return; a.fixa = !!fixa; pedir(a, nome); },
  setLento: (v) => { LENTO = v || 1; }, reler: () => { for (const a of atores) a.reler = true; } });
})();
