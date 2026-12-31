#!/usr/bin/env node
/* GUARDIANO giro 809 (PO-1053) — «ogni sonda che valuta codice estratto dal gioco (eval, new Function, vm) usa solo nomi che nel suo
   sandbox esistono». Seguito del giro 808 (estratti-808, che guarda i due blocchi del modello analitico): qui si guardano TUTTE le altre
   sonde di tests/visual che fanno la stessa cosa. Lo stesso difetto e' costato un rosso a valle tre volte (gestoDi 7.554, _CPM_TEST giro 799):
   il testo estratto legge un nome che nel gioco vive in cima al sorgente, e nel sandbox della sonda (una Function in node, una pagina vuota,
   un contesto vm) non c'e': «X is not defined» solo quando quel ramo gira.
   Come funziona (statico, ~6 s, senza browser):
     1. CENSIMENTO — ogni file di tests/visual (node_modules e out esclusi) che contiene eval( · new Function( · vm.runIn/Script deve avere
        la sua voce qui sotto; un file nuovo senza voce e' ROSSO (una sonda che estrae non entra senza dire come). Una voce senza piu' il
        suo eval e' ROSSA (voce vecchia).
     2. PER OGNI VOCE si ricostruisce il testo che la sonda valuta (stessa fetta del sorgente, stesse sostituzioni: le ANCORE della voce
        devono ancora stare nel testo della sonda, altrimenti la voce e' scaduta = ROSSO) e se ne leggono i nomi liberi col parser di Babel.
     3. I nomi liberi si confrontano con cio' che il sandbox della voce offre: parametri della Function, globali di node, globali del browser,
        i nomi dichiarati in cima al sorgente del gioco (src/*.jsx) se il testo gira nella pagina del gioco, soltanto i builtin di JS se gira
        in un contesto vm, i nomi che la voce dichiara «li mette la sonda» (extra, uno per uno e col perche').
   Non contano (come in 808): i nomi interrogati con `typeof` e quelli che il testo scrive con un assegnamento.
   Rosso (due bracci): CPM_NO_G809=1 toglie ai sandbox i nomi «extra» e i difetti NOTI (le voci che ne dipendono devono diventare rosse: 4) e prova
   l'analizzatore su un frammento con un nome inventato dentro una funzione mai chiamata. Il secondo braccio e' strutturale: togliere dalla sonda
   uno dei nomi aggiunti ai parametri (es. `ordinaClassifica259` in conferenza-192) fa uscire la voce rossa (verificato a mano nel giro 809). */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const QUI = path.dirname(fileURLToPath(import.meta.url)), R = path.resolve(QUI, '..', '..');
const ROSSO = process.env.CPM_NO_G809 === '1';
const B = require('@babel/standalone').packages;
const t0 = Date.now();

/* ───────── analizzatore ───────── */
export function nomiLiberi(codice, modulo = false) {
  const ast = B.parser.parse(codice, { sourceType: modulo ? 'module' : 'script', allowAwaitOutsideFunction: true, allowReturnOutsideFunction: true, plugins: ['jsx'], errorRecovery: false });
  const letti = new Set(), scritti = new Set(), guardati = new Set();
  B.traverse.default(ast, {
    AssignmentExpression(p) { const l = p.node.left; if (l.type === 'Identifier' && !p.scope.hasBinding(l.name, true)) scritti.add(l.name); },
    ReferencedIdentifier(p) {
      const n = p.node.name; if (p.scope.hasBinding(n, true)) return;
      const g = p.parent; if (g.type === 'UnaryExpression' && g.operator === 'typeof' && g.argument === p.node) { guardati.add(n); return; }
      letti.add(n);
    },
  });
  return [...letti].filter(n => n !== 'arguments' && !scritti.has(n) && !guardati.has(n)).sort();
}
/* un corpo di Function(params, corpo) come espressione: i parametri sono i nomi che il sandbox mette a disposizione */
const avvolgi = (par, corpo) => `(function(${par.join(',')}){\n${corpo}\n})`;
/* il testo e' una espressione (come `eval('(' + s + ')')` o `new Function('return ' + s)`) */
const espr = (s) => `(${s})`;

/* ───────── sorgenti ───────── */
const leggi = (...p) => fs.readFileSync(path.join(R, ...p), 'utf8');
const HTML = leggi('CARRIER-MANAGER-AV.html');
const SRC = f => leggi('src', f);
const SONDA = f => fs.readFileSync(path.join(QUI, f), 'utf8');
const fetta = (s, da, a, { dopo = 0 } = {}) => { const i = s.indexOf(da); if (i < 0) throw new Error(`ancora non trovata: «${da.slice(0, 50)}»`); const j = a == null ? s.length : s.indexOf(a, i); if (j < 0) throw new Error(`ancora finale non trovata: «${a.slice(0, 50)}»`); return s.slice(i, j + dopo); };

/* i const/le funzioni di primo livello di una sonda: il testo di ogni funzione (o template) che la sonda poi valuta */
function locali(file, nome, strLabel = null) {
  const ast = B.parser.parse(SONDA(file), { sourceType: 'module', allowAwaitOutsideFunction: true, plugins: [] });
  const s = SONDA(file), out = [];
  const funz = (n, etichetta) => {
    if (!n) return;
    if (/Function/.test(n.type)) out.push([etichetta, s.slice(n.start, n.end)]);
    else if (n.type === 'TemplateLiteral' && !n.expressions.length) out.push([etichetta, n.quasis[0].value.cooked]);
    else if (n.type === 'StringLiteral' && (etichetta === nome || (strLabel && strLabel.test(etichetta)))) out.push([etichetta, n.value]);   // solo se la stringa e' l'intera const: in un elenco le stringhe sono nomi di casi
    else if (n.type === 'ObjectExpression') n.properties.forEach(p => funz(p.value, `${etichetta}.${p.key && (p.key.name || p.key.value)}`));
    else if (n.type === 'ArrayExpression') n.elements.forEach((e, i) => funz(e, `${etichetta}[${i}]`));
  };
  for (const st of ast.program.body) if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.name === nome) funz(d.init, nome);
  if (!out.length) throw new Error(`nessuna funzione/testo trovato in «${nome}» di ${file}`);
  return out;
}
/* le stringhe passate come proprieta' `chiave:` ovunque nei file indicati (testi che i chiamanti passano a un'utilita' che li valuta) */
function proprieta(files, chiave) {
  const out = [];
  for (const f of files) {
    const s = SONDA(f); const ast = B.parser.parse(s, { sourceType: 'module', allowAwaitOutsideFunction: true });
    B.traverse.default(ast, { ObjectProperty(p) { const k = p.node.key; if ((k.name || k.value) !== chiave) return; const v = p.node.value;
      if (v.type === 'StringLiteral') out.push([`${f}:${chiave}`, v.value]); else if (v.type === 'TemplateLiteral' && !v.expressions.length) out.push([`${f}:${chiave}`, v.quasis[0].value.cooked]); } });
  }
  return out;
}

/* ───────── nomi del sandbox ───────── */
const GLOBALI_NODO = new Set(Object.getOwnPropertyNames(globalThis));
const SOLO_NODO = new Set(['process', 'Buffer', 'global', 'require', 'module', 'exports', '__dirname', '__filename', 'setImmediate', 'clearImmediate']);
const BROWSER = new Set(['window', 'document', 'self', 'top', 'parent', 'location', 'history', 'localStorage', 'sessionStorage', 'screen', 'innerWidth', 'innerHeight',
  'devicePixelRatio', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'matchMedia', 'getSelection', 'HTMLElement', 'Element', 'Node', 'Event', 'MouseEvent',
  'PointerEvent', 'TouchEvent', 'KeyboardEvent', 'CustomEvent', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Image', 'Audio', 'OffscreenCanvas', 'ImageData',
  'DOMParser', 'XMLHttpRequest', 'FileReader', 'createImageBitmap', 'AudioContext', 'webkitAudioContext', 'scrollX', 'scrollY', 'alert', 'confirm', 'prompt', 'Worker', 'WebGLRenderingContext', 'NodeFilter', 'Range', 'Selection', 'DOMRect', 'CSS', 'SVGElement', 'Text', 'CanvasRenderingContext2D']);
const ES_BUILTIN = new Set(vm.runInNewContext('Object.getOwnPropertyNames(globalThis)'));
let _gioco = null;
function nomiGioco() {
  if (_gioco) return _gioco; _gioco = new Set();
  for (const f of fs.readdirSync(path.join(R, 'src')).filter(f => /\.jsx?$/.test(f))) {
    const ast = B.parser.parse(SRC(f), { sourceType: 'script', plugins: ['jsx'], errorRecovery: true });
    /* [giro 3059] i nomi di primo livello si leggono dalle dichiarazioni: calcolare tutti gli ambiti di src/ costava 5 s e portava il guardiano oltre i 10 dichiarati */
    const nomiDi = q => { if (!q) return; if (q.type === 'Identifier') _gioco.add(q.name); else if (q.type === 'ObjectPattern') q.properties.forEach(x => nomiDi(x.value || x.argument)); else if (q.type === 'ArrayPattern') q.elements.forEach(nomiDi); else if (q.type === 'AssignmentPattern') nomiDi(q.left); else if (q.type === 'RestElement') nomiDi(q.argument); };
    for (const st of ast.program.body) { if (st.type === 'VariableDeclaration') st.declarations.forEach(d => nomiDi(d.id)); else if (/^(Function|Class)Declaration$/.test(st.type)) nomiDi(st.id); }
    if (process.env.CPM_VECCHIO3059 === '1') { const prima = new Set(_gioco); B.traverse.default(ast, { Program(p) { for (const k of Object.keys(p.scope.bindings)) if (!prima.has(k)) console.log(`   nome visto solo dagli ambiti: ${f} ${k}`); p.stop(); } }); }
  }
  /* librerie del gioco caricate come globali (CDN) */
  ['React', 'ReactDOM', 'THREE', 'Phaser', 'Babel'].forEach(n => _gioco.add(n));
  return _gioco;
}
const sandbox = {
  nodo: () => GLOBALI_NODO,
  pagina: () => new Set([...[...GLOBALI_NODO].filter(n => !SOLO_NODO.has(n)), ...BROWSER, ...nomiGioco()]),
  vuota: () => new Set([...[...GLOBALI_NODO].filter(n => !SOLO_NODO.has(n)), ...BROWSER]),   // about:blank: il browser, non il gioco
  vm: () => ES_BUILTIN,
};

/* ───────── il registro ───────── */
/* voce: { f: file, anc: [testo che deve stare nella sonda], amb: nodo|pagina|vuota|vm, testi: () => [[etichetta, codice, {par, extra, expr}]] }
   extra = nomi che la SONDA mette nello scope del testo (con la ragione). */
const V = [];
const NOTI = {};   // difetti VERI nel sorgente del gioco (fuori ambito di questo giro: si correggono in src/): f -> { nome: motivo }
const voce = (f, anc, amb, testi) => V.push({ f, anc, amb, testi });

/* — testi che girano nella pagina del gioco, scritti nella sonda stessa — */
const dallaSonda = (f, nome, anc, { par = [], extra = [], expr = true } = {}) =>
  voce(f, anc, 'pagina', () => locali(f, nome).map(([e, t]) => [e, expr ? espr(t) : t, { par, extra }]));
dallaSonda('bassi-155-test.mjs', 'LOGICA', ["eval('(' + src + ')')", 'LOGICA[k].toString()']);
dallaSonda('seguiti-159-test.mjs', 'LOGICA', ["eval('(' + src + ')')", 'LOGICA[k].toString()']);
dallaSonda('europa-661.mjs', 'CLASSIFICA', ["new Function('return ' + f)", 'CLASSIFICA.toString()']);
dallaSonda('europa-765.mjs', 'CLASSIFICA', ["new Function('return ' + f)", 'CLASSIFICA.toString()']);
dallaSonda('coppa-666.mjs', 'CLASSIFICA', ["new Function('return ' + f)", 'CLASSIFICA.toString()']);
dallaSonda('finestra-230.mjs', 'CASI', ['eval(src)', 'CASI[caso].toString()']);
dallaSonda('gioca-188.mjs', 'COSTRUISCI', ['eval(src)', 'COSTRUISCI']);
dallaSonda('momento-185.mjs', 'COSTRUISCI', ['eval(src)', 'COSTRUISCI']);
dallaSonda('nomi-salvati-190.mjs', 'SCAN', ["eval('(' + s + ')')", 'SCAN.toString()']);
dallaSonda('scelte-197.mjs', 'MISURA_TITOLO', ["new Function('return (' + MT + ')')", 'MISURA_TITOLO.toString()']);
dallaSonda('lib/macchina-690.mjs', 'LAVORO', ["new Function('return (' + src + ')')", 'LAVORO.toString()']);
dallaSonda('rincorsa-144.mjs', 'CASI', ['const f = eval(src)']);
/* testa-motore-143: `gen` e' una stringa che la pagina valuta dentro page.evaluate, dove C e P sono const locali e SEED e' la variabile del giro */
voce('testa-motore-143.mjs', ['const s = eval(gen)', 'gen: "scenaDalMotoreCross('], 'pagina',
  () => locali('testa-motore-143.mjs', 'CASI', /\.gen$/).filter(([e]) => /\.gen$/.test(e)).map(([e, t]) => [e, espr(t), { extra: ['C', 'P', 'SEED'] }]));
/* utilita' che valutano testi passati dai chiamanti */
voce('lib/tocco-213.mjs', ['new Function(trova)', "new Function('el', effetto"], 'pagina', () => [
  ...proprieta(['misura-213.mjs', 'profilo-219.mjs', 'recovery-competition-test.mjs', 'tocco3d-219.mjs'], 'trova').map(([e, t]) => [e, avvolgi([], t), {}]),
  ...proprieta(['misura-213.mjs', 'profilo-219.mjs', 'recovery-competition-test.mjs', 'tocco3d-219.mjs'], 'effetto').map(([e, t]) => [e, avvolgi(['el'], t), {}])]);
voce('lib/banco-v2.mjs', ["new Function('p', prep)"], 'pagina', () => proprieta(['albo-340.mjs', 'albo-122.mjs', 'foto-v2-tappa4.mjs', 'foto-v2-tappa3.mjs', 'impulsi-289.mjs', 'lineetta-181.mjs', 'prepartita-pc-300.mjs', 'simula-v2.mjs'], 'prep')
  .map(([e, t]) => [e, avvolgi(['p'], t), {}]));
/* provino-schermate: la misura e' presa alla lettera da griglia-mobile.mjs e valutata nella pagina del gioco */
voce('provino-schermate.mjs', ["indexOf('function MISURA(W) {')", "new Function('W', MISURA_SRC"], 'pagina',
  () => [['MISURA di griglia-mobile', avvolgi(['W'], fetta(SONDA('griglia-mobile.mjs'), 'function MISURA(W) {', '/* ── attese deterministiche') + '; return MISURA(W);'), {}]]);
/* parata-legibility: il blocco che disegna la scritta sulla fiancata, valutato su about:blank (NIENTE nomi del gioco) */
voce('parata-legibility-test.mjs', ["new Function('homeHex', 'awayHex', 'euroWin', prima + codice", 'const PRIMA3059 = s10.slice(t0, t1)'], 'vuota', () => {
  const blocco = fetta(HTML, "try{const cv=document.createElement('canvas');cv.width=1024;cv.height=192;", 'const tx=new THREE.CanvasTexture(cv);').slice(4);
  return [['scritta della fiancata', avvolgi(['homeHex', 'awayHex', 'euroWin'], fetta(SRC('10-folla-stadi-ritiro.jsx'), 'const _g2945=', '\nconst motto2945=') + "\nconst _g2625=()=>false,_N23=true,_g705=true,_pannello2625=()=>{},club={nat:'🇮🇹'};\n" + blocco + '\nreturn cv;'), {}]];
});

/* — testi presi dal sorgente del gioco e valutati in node — */
/* [7.999.279] tolto il difetto noto «e» di catene-possesso.mjs: corretto dal giro 818 (PO-1062, d.daFuorigioco in registra). */
voce('catene-possesso.mjs', ["new Function('window', '_CPM_TEST', 'al2797', SRC"], 'nodo', () => [['src/14-motore-possesso.jsx', avvolgi(['window', '_CPM_TEST', 'al2797'/* [giro 3059] */], SRC('14-motore-possesso.jsx') + '\n;return creaMotorePossesso;'), { extra: ['legaDopoTrasferimento212'] /* [giro rossi 30/12] chiamata solo dentro le funzioni del motore, non nel sandbox dei testi */ }]]);
/* [giro rossi 30/12] sonde nate dopo l'ultimo censimento: ognuna dichiara il testo che valuta e l'ambiente in cui lo valuta */
voce('possesso-inizio.mjs', ["new Function('window', '_CPM_TEST', 'al2797', SRC"], 'nodo', () => [['src/14-motore-possesso.jsx', avvolgi(['window', '_CPM_TEST', 'al2797'], SRC('14-motore-possesso.jsx') + '\n;return creaMotorePossesso;'), { extra: ['legaDopoTrasferimento212'] }]]);
voce('porta-palla-3556.mjs', ["new Function(riga + ';return _tiene3556;')"], 'nodo', () => {
  const m = SRC('05-cronaca-stadi-formazioni.jsx').match(/^function _tiene3556\(.*$/m); if (!m) throw new Error('_tiene3556 non trovata');
  return [['_tiene3556 (src/05)', avvolgi([], m[0] + ';return _tiene3556;'), {}]];
});
voce('parete-3925.mjs', ["const SCENE = eval('(' +"], 'nodo', () => {
  const s = SONDA('scene-sito-1202.mjs'), i = s.indexOf('const SCENE = {'); if (i < 0) throw new Error('SCENE non trovata');
  return [['SCENE (scene-sito-1202)', '(' + s.slice(i + 14, s.indexOf('};', i) + 1) + ')', { extra: ['CLUB', 'OPP'] }]];
});
voce('asta-bandierina-3286.mjs', ['React.createElement(eval(c), p)'], 'pagina', () => [['componente della scena (nome)', 'Pullman1020', {}]]);
voce('scena-campagna.mjs', ['const C = window[comp] || eval(comp)'], 'pagina', () => [['componente della scena (nome)', 'SalaStampa1187', {}]]);
voce('stadio-3588.mjs', ['const imp = eval(IMP)'], 'pagina', () => {
  const m = SONDA('lib/impronta-3588.mjs').match(/IMPRONTA_3588 = `([\s\S]*?)`;/); if (!m) throw new Error('IMPRONTA_3588 non trovata');
  return [['IMPRONTA_3588', m[1], {}]];
});
voce('sonda-214.mjs', ["eval('(' + f + ')')"], 'pagina', () => {
  const s = SONDA('sonda-214.mjs'), ast = B.parser.parse(s, { sourceType: 'module', allowAwaitOutsideFunction: true, plugins: [] }); let t = null;
  const giro = (n) => { if (!n || t || typeof n.type !== 'string') return; if (n.type === 'VariableDeclarator' && n.id.name === 'leggiFn') { t = s.slice(n.init.start, n.init.end); return; }
    for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(giro); else if (v && typeof v.type === 'string') giro(v); } };
  giro(ast.program); if (!t) throw new Error('leggiFn non trovata in sonda-214');
  return [['leggiFn', '(' + t + ')', {}]];
});
voce('gesture-window-test.mjs', ['const p = eval(src)'], 'pagina', () => {
  /* i testi sono le frecce passate come primo argomento di attendi(...): si prendono dall'albero del file, non a occhio */
  const s = SONDA('gesture-window-test.mjs'), ast = B.parser.parse(s, { sourceType: 'module', allowAwaitOutsideFunction: true, plugins: [] }), out = [];
  const giro = (n) => { if (!n || typeof n.type !== 'string') return;
    if (n.type === 'CallExpression' && n.callee.name === 'attendi' && n.arguments[0]) { const a = n.arguments[0]; for (const f of a.type === 'ConditionalExpression' ? [a.consequent, a.alternate] : [a]) if (/Function/.test(f.type)) out.push(['attendi#' + out.length, '(' + s.slice(f.start, f.end) + ')', {}]); }
    for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(giro); else if (v && typeof v.type === 'string') giro(v); } };
  giro(ast.program); if (!out.length) throw new Error('nessun attendi() trovato');
  return out;
});
/* [giro 1375] i test di logica dei giri 381 e 392 valutano in node un tratto di src/09: liberi solo i nomi che passano come parametri */
voce('test/logic/piano-mister-381.test.mjs', ["s.indexOf('const _noPiano381=')", "new Function('hashStr'"], 'nodo', () => {
  const s = SRC('09-audio-scout-anagrafiche.jsx'), i0 = s.indexOf('const _noPiano381='), i1 = s.indexOf('function testo381(');
  const i2 = s.indexOf('\n', s.indexOf('return {titolo:"Piano del mister seguito a metà"', i1));
  return [['src/09 piano381', avvolgi(['hashStr'], s.slice(i0, i2) + '\nreturn {PIANI381,PREMIO381,pianoMister381,inLinea381,prova381,giudica381,testo381};'), {}]]; });
voce('test/logic/studio-avversario-392.test.mjs', ["s.indexOf('const _noStudio392=')", "new Function('scoutActionMod', 'window'"], 'nodo', () => {
  const s = SRC('09-audio-scout-anagrafiche.jsx'), i0 = s.indexOf('const _noStudio392='), i1 = s.indexOf('const _noPiano381=');
  return [['src/09 studio392', avvolgi(['scoutActionMod', 'window'], s.slice(i0, i1).replace(/\/\* \[PO-381[\s\S]*$/, '') + '\nreturn {STUDIO392,FRASI392,studiato392,esploitDi392,suggerimento392,scoutMod392};'), {}]]; });
voce('conferenza-192.mjs', ["const a = S7.indexOf('const INTERVIEW_QS=['", "const _no192=([^;]+);", 'const STUB809 = {'], 'nodo', () => {
  const stub = [...SONDA('conferenza-192.mjs').match(/const STUB809 = \{([^\n]*)\};/)[1].matchAll(/([A-Za-z_$][\w$]*):/g)].map(x => x[1]);   // i nomi che la sonda aggiunge ai parametri
  const S7 = SRC('07-versione-save-interviste.jsx'), S18 = SRC('18-career-app.jsx');
  const a = S7.indexOf('const INTERVIEW_QS=['), b = S7.indexOf('\n];', a);
  const corpo = S7.slice(a + 'const INTERVIEW_QS='.length, b + 3).replace(/;$/, '');
  const nomi = [...new Set([...corpo.matchAll(/cond:([A-Za-z_$][\w$]*)/g)].map(x => x[1]))];
  const m = S18.match(/const _no192=([^;]+);\s*const _pool=INTERVIEW_QS\.filter\((q=>.+?)\);\n/); if (!m) throw new Error('filtro _no192 non trovato in src/18');
  return [['INTERVIEW_QS', avvolgi([...nomi, ...stub], 'return ' + corpo), {}], ['_no192', avvolgi(['window'], 'return ' + m[1]), {}], ['filtro pool', avvolgi(['_no192', 'player', 'derby', 'temaChiusoSett2850'/* [giro 3059] */], 'return ' + m[2]), {}]];
});
/* [giro 1133] passo-1071 valuta in node la sola espressione del ritardo della corsa, estratta da src/18 con la stessa regex della sonda */
voce('passo-1071.mjs', ['return eval(m[1])'], 'nodo', () => {
  const m = SRC('18-career-app.jsx').match(/let _ms=(\(typeof window!=="undefined"&&window\.__CPM_SALTA_MS\).+?);\n/); if (!m) throw new Error('ritardo della corsa non trovato');
  return [['ritardo corsa (src/18)', avvolgi(['window', '_CPM_TEST', '_g3456'], 'return ' + m[1]), {}]];
});
voce('npd-756.mjs', ["new Function('return ' + m[0]"], 'nodo', () => {
  const m = SONDA('lib/partita-166.mjs').match(/export function seq166\(ev\) \{[^\n]*/); if (!m) throw new Error('seq166 non trovata');
  return [['seq166', avvolgi([], 'return ' + m[0].replace(/^export /, '').replace(/^function seq166/, 'function')), {}]];
});
{ /* impulsi-contesto: eval nel modulo della sonda, su righe del sorgente */
  const riga = (nome) => { const i = HTML.indexOf(`const ${nome}=`); if (i < 0) throw new Error(`${nome} non trovata`); const fine = HTML.indexOf('\n', i); return HTML.slice(i, fine).replace(new RegExp(`^const ${nome}=`), '').replace(/;\s*$/, ''); };
  voce('impulsi-contesto-test.mjs', ["eval('(' + s + ')')", "eval('(' + s3 + ')')", "const i0 = src.indexOf('const _primaCasa77=')"], 'nodo', () => {
    const i0 = HTML.indexOf('const _primaCasa77='); if (i0 < 0) throw new Error('_primaCasa77 non trovata');
    return [...['_brandOk453', '_notoOk453', '_statusOk453'].map(n => [n, espr(riga(n)), {}]), ['_primaCasa77', espr(HTML.slice(i0, HTML.indexOf('};\n', i0) + 1).replace(/^const _primaCasa77=/, '')), { extra: ['window'] /* la sonda dichiara `const window = ...` giusto prima dell'eval */ }]];
  });
}
/* [giro 1033 · PO-1237] sonde dei giri 877-1029 entrate senza voce: ognuna riprende le STESSE fette di sorgente della sonda (stesse regex/ancore) */
const S18 = SRC('18-career-app.jsx'), S09 = SRC('09-audio-scout-anagrafiche.jsx'), S05 = SRC('05-cronaca-stadi-formazioni.jsx'), S08 = SRC('08-panchina-derby-meteo-cori.jsx'), S16 = SRC('16-scene-3d-cerimonie.jsx');
const preso = (src, re, nome) => { const m = src.match(re); if (!m) throw new Error(`${nome} non trovata`); return m[0]; };
voce('avviso-985.mjs', ["new Function('window','senatore878',src+';return avviso985;')"], 'nodo', () => {
  const i = S09.indexOf('function avviso985('), j = S09.indexOf('\nfunction effetto878(', i); if (i < 0 || j < 0) throw new Error('avviso985 non trovata');
  return [['avviso985', avvolgi(['window', 'senatore878'], S09.slice(i, j) + ';return avviso985;'), {}]]; });
voce('esonero-1014.mjs', ["vm.runInContext(codice + ';this.F={nuovoMister1014"], 'vm', () => [['blocco esonero 1014', [
  preso(S08, /const COACH_NAMES=\[[^\n]*\n/, 'COACH_NAMES'), preso(S08, /const COACH_STYLES=\[[\s\S]*?\n\];\n/, 'COACH_STYLES'),
  preso(S08, /function misterUsati215\(p\)[^\n]*\n/, 'misterUsati215'), preso(S08, /function misterLibero215\(nome,p,h\)[^\n]*\n[^\n]*\n[^\n]*\n/, 'misterLibero215'),
  preso(S08, /const _g1014=[\s\S]*?(?=function coachDiClub23)/, 'blocco 1014')].join('\n'), { extra: ['window', 'NAME_BY_NAT'] /* il contesto vm della sonda: {window, Math, String, Array, Object, Set, NAME_BY_NAT} */ }]]);
voce('ex-club-1017.mjs', ["const mk = new Function('window', `${hashSrc"], 'nodo', () => {
  const fn = preso(SRC('15-live-match.jsx'), /function exAvv1017\(player,opponent\)\{[\s\S]*?\n\}\n/, 'exAvv1017');
  let hs = (SRC('02-club-leghe-albo.jsx').match(/function hashStr\([\s\S]*?\n\}/) || SRC('01-bootstrap-tema-avatar.jsx').match(/function hashStr\([\s\S]*?\n\}/) || [])[0] || null;
  if (!hs) for (const f of fs.readdirSync(path.join(R, 'src')).filter(x => x.endsWith('.jsx'))) { const m = SRC(f).match(/(?:const hashStr=|function hashStr\()[^\n]*/); if (m) { hs = m[0]; break; } }
  if (!hs) throw new Error('hashStr non trovata');
  return [['exAvv1017', avvolgi(['window'], `${hs.startsWith('function') ? hs : hs.replace(/;?$/, ';')}\n${fn}\nreturn exAvv1017;`), {}]]; });
voce('giocatore-mese-1015.mjs', ["vm.runInContext(codice + ';this.F={premioMese1015"], 'vm', () => [['premioMese1015 + scriviPremioMese1015', [
  preso(S09, /function hashStr\(s\)\{[^\n]*\n/, 'hashStr'), preso(S05, /function _g993\(\)[\s\S]*?\nfunction popGain\(p,amt\)\{[\s\S]*?\n\}\n/, 'popGain'),
  preso(S05, /function _g1015\(\)[\s\S]*?\nfunction scriviPremioMese1015\(q,wk,r\)\{[\s\S]*?\n\}\n/, 'premioMese1015')].join('\n'),
  { extra: ['window', 'getLeagueClubs', 'NAME_BY_NAT', 'clamp', 'capDiary', 'TH'] /* il contesto vm della sonda */ }]]);
voce('popolarita-993.mjs', ["vm.runInContext(m[0] + ';this.popGain=popGain;'"], 'vm', () => [['popGain', preso(S05, /function _g993\(\)[\s\S]*?\nfunction popGain\(p,amt\)\{[\s\S]*?\n\}\n/, 'popGain'), { extra: ['window'] }]]);
voce('rumore-n470.mjs', ["vm.runInNewContext(h.replace('const _h470="], 'vm', () => {
  const h = preso(S16, /const _h470=\(x,y,z\)=>\{[^\n]*\};/, '_h470');
  const i0 = S16.indexOf('const _nc470='), i1 = S16.indexOf('return (a+(b-a)*fx)', i0), i2 = S16.indexOf('}', S16.indexOf('*fz;', i1)); if (i0 < 0 || i1 < 0) throw new Error('_n470 non trovata');
  return [['_h470 + cache _n470', h + '\n' + S16.slice(i0, i2 + 1), { extra: ['window', 'conta'] /* la sonda mette window e il contatore `conta` */ }]]; });
voce('saghe-986.mjs', ["const gate=new Function('window','sn','A','_sagaState','p'"], 'nodo', () => {
  const i = S18.indexOf('const _st986='), j = S18.indexOf('\n      }', i); if (i < 0 || j < 0) throw new Error('cancello 986 non trovato');
  return [['cancello _st986', avvolgi(['window', 'sn', 'A', '_sagaState', 'p'], `let r="passa";for(const _ of [1]){${S18.slice(i, j + 8).replace(/continue;/g, '{r="blocca";break;}')}} return r;`), {}]]; });
voce('saghe-seme-877.mjs', ["return new Function('window',hashSrc+mixSrc+semeSrc+"], 'nodo', () => {
  const S13 = SRC('13-prepartita-formazioni.jsx');
  const hashSrc = preso(S09, /function hashStr\(s\)\{[^\n]*\}/, 'hashStr'), mixSrc = preso(S13, /const _mix32=x=>\{[^\n]*\};/, '_mix32'), semeSrc = preso(S18, /const _seme877=\(id,tag,sn\)=>\{[^\n]*\};/, '_seme877');
  return ['capinj', 'erede'].map(tag => { const i = S18.indexOf('_seme877(((p.club&&p.club.id)||"x"),"' + tag + '"'); if (i < 0) throw new Error('trigger ' + tag);
    const j = S18.indexOf('wk!==', i), e = S18.indexOf('\n', j); const b = S18.slice(i, e).replace('(p.season||1)', 'sn').replace(/\(\(p\.club&&p\.club\.id\)\|\|"x"\)/, 'id');
    return ['trigger ' + tag, avvolgi(['window'], hashSrc + mixSrc + semeSrc + `return (id,sn,wk)=>{const h=${b} return true;}`), {}]; }); });
voce('volume-921.mjs', ["new Function('window', m[0] + '\\nreturn {volPos921,posVol921};')"], 'nodo', () => [['volPos921+posVol921',
  avvolgi(['window'], preso(S09, /const _g921On=[^\n]*\nconst volPos921=[^\n]*\nconst posVol921=[^\n]*/, 'volPos921') + '\nreturn {volPos921,posVol921};'), {}]]);
/* classifica-919: le stringhe GIUDICE e att927 sono funzioni che la sonda valuta nella pagina del gioco */
voce('classifica-919.mjs', ['const G = eval(giudice);', 'const ATT = eval(att927);'], 'pagina', () => [...locali('classifica-919.mjs', 'GIUDICE'), ...locali('classifica-919.mjs', 'att927')].map(([e, t]) => [e, espr(t), {}]));
/* — contesti vm — */
const CI_RUNNER = () => { const L = SONDA('ci-runner.mjs').split('\n'); const a = L.findIndex(l => l.startsWith('const CATENE = {')), m = L.findIndex(l => l.startsWith('const MAPPA = ['));
  const z = L.findIndex((l, i) => i > m && l.startsWith('];')); if (a < 0 || m < 0 || z < 0) throw new Error('CATENE/MAPPA non trovate in ci-runner.mjs');
  return L.slice(a, z + 1).join('\n').replace('const CATENE', 'var CATENE').replace('const MAPPA', 'var MAPPA'); };
voce('ci-treno-308.mjs', ["l.startsWith('const CATENE = {')", 'vm.runInContext'], 'vm', () => [['CATENE+MAPPA di ci-runner', CI_RUNNER(), {}]]);
voce('mappa-unica-308.mjs', ["l.startsWith('const CATENE = {')", 'vm.runInContext'], 'vm', () => [['CATENE+MAPPA di ci-runner', CI_RUNNER(), {}]]);
for (const f of ['controlli-lunghi-541.mjs', 'controlli-lunghi-557.mjs']) voce(f, ["src.indexOf('const MATCH_SPEEDS=')", 'vm.runInContext'], 'vm', () => {
  const s = SRC('15-live-match.jsx'), a = s.indexOf('const MATCH_SPEEDS='), z = s.indexOf('return 1;}catch(_e){return 1;}}', a); if (a < 0 || z < 0) throw new Error('MATCH_SPEEDS/readMatchSpeed non trovati');
  return [['MATCH_SPEEDS+readMatchSpeed', s.slice(a, z + 'return 1;}catch(_e){return 1;}}'.length).replace('const MATCH_SPEEDS', 'var MATCH_SPEEDS') + ';var _rd=readMatchSpeed;', { extra: ['localStorage'] /* il contesto vm lo riceve dalla sonda: {localStorage} */ }]];
});
/* — archivio (sonde ritirate: si guardano lo stesso, costano meno di una domanda) — */
voce('archivio/club-project-variety-test.mjs', ["new Function('hashStr', 'LEAGUE_PAIRS', 'confronto530', 'ordinaClassifica259', 'cap1426', 'posto1426', 'crescita2566', 'spostamento2564'"], 'nodo', () => {
  const i = HTML.indexOf('const clubProject=(p)=>{try{'); const j = HTML.indexOf('}catch(_e){return null;}};', i) + '}catch(_e){return null;}};'.length;
  return [['clubProject', avvolgi(['hashStr', 'LEAGUE_PAIRS', 'confronto530', 'ordinaClassifica259', 'cap1426', 'posto1426', 'crescita2566', 'spostamento2564'/* [giro 3059] */], 'return ' + HTML.slice(i + 'const clubProject='.length, j - 1)), {}]]; });
voce('archivio/ledger-club-test.mjs', ["new Function('return ' + pushSrc", "new Function('clamp', 'return ' + dueSrc"], 'nodo', () => {
  const grab = (start, end) => { const i = HTML.indexOf(start); const j = HTML.indexOf(end, i); return HTML.slice(i, j + end.length); };
  const p = grab('const ledgerPush=(p,e)=>(', '.slice(-60)});'), d = grab('const ledgerDue=(p)=>{try{', '}catch(_e){return null;}};');
  return [['ledgerPush', avvolgi([], 'return ' + p.slice('const ledgerPush='.length).replace(/;$/, '')), {}], ['ledgerDue', avvolgi(['clamp'], 'return ' + d.slice('const ledgerDue='.length).replace(/;$/, '')), {}]]; });
voce('archivio/rivale-patto-variety-test.mjs', ["const rivalAngles = new Function('p', '_rvC'", "new Function('hashStr', 'clamp', pactSrc"], 'nodo', () => {
  const ang = fetta(HTML, 'const _ang=[],_myS=p.goals||0,_rvS=p.rival.goals||0;', 'const _mid=_ang[_rvSeed(11)%_ang.length];');
  const pFrom = HTML.indexOf('  const PACT_K={'), pTo = HTML.indexOf('  }catch(_e){return null;}};', HTML.indexOf('const pactView=(p)=>{try{')) + '  }catch(_e){return null;}};'.length;
  return [['angoli del rivale', avvolgi(['p', '_rvC', 'lh', 'wk', '_myG', '_rvG', '_gp', 'hashStr', '_rvSeed'], ang + '\n return _ang;'), {}], ['pactView', avvolgi(['hashStr', 'clamp'], HTML.slice(pFrom, pTo) + '\n return pactView;'), {}]]; });
voce('archivio/serial-pacing-test.mjs', ["new Function('clamp', 'hashStr', 'staffNames', 'generateLeagueScorers', 'leagueGoalsOf', 'titoloAllievo359', 'rivale1483', '_rag1847', 'generateTeamRoster'"], 'nodo', () => {
  const i0 = HTML.indexOf('const SERIAL_MAXW='), iEnd = HTML.indexOf('}catch(_e){return null;}};', HTML.indexOf('const serialView=(p)=>{try{'));
  return [['motore delle serie', avvolgi(['clamp', 'hashStr', 'staffNames', 'generateLeagueScorers', 'leagueGoalsOf', 'titoloAllievo359', 'rivale1483'/* [giro 1483] */, '_rag1847', 'generateTeamRoster'/* [giro 3059] */], HTML.slice(i0, iEnd + '}catch(_e){return null;}};'.length) + '\nreturn {SERIALS,serialView,SERIAL_MAXW};'), {}]]; });
voce('archivio/sim-hero-stats-test.mjs', ["new Function('clamp', `${m[0]}; return _pSimStats;`)", "new Function('clamp', 'playerOvr', '_m'"], 'nodo', () => {
  const m = HTML.match(/function _pSimStats\(sim,ovr,archId,rng\)\{[\s\S]*?\n\}/), r = HTML.match(/const _ovrMod=[^;]+;/); if (!m || !r) throw new Error('_pSimStats/_ovrMod non trovati');
  return [['_pSimStats', avvolgi(['clamp'], `${m[0]}; return _pSimStats;`), {}], ['_ovrMod', avvolgi(['clamp', 'playerOvr', '_m'], `${r[0]} return _ovrMod;`), {}]]; });
voce('archivio/kit-diversity-test.mjs', ["const G=new Function(parts+"], 'nodo', () => {
  const s = SONDA('archivio/kit-diversity-test.mjs'); const help = fetta(s, 'function extract(name)', null);
  const fine = help.indexOf(".join('\\n');") + ".join('\\n');".length;
  const parts = new Function('SRC', help.slice(0, fine) + '\nreturn parts;')(HTML);
  return [['divise (clubKits/selectMatchKits...)', avvolgi([], parts + '\nreturn {clubKits,selectMatchKits,kitsClash,colorDist,resolveKitConflict,_hueOf,_satOf,KIT_PALETTE,kitPerceived,kitPatternFor};'), { extra: ['NAZ_DIVISE', '_naz3939'] }]]; });
voce('test/logic/indice-primavera-163.test.mjs', ["const i0 = s.indexOf('const IP153_TACCHE=')", "const j0 = s9.indexOf('function _no259(')", "new Function('_g1913', '_mix32', 'CLUBS'", "'_ovrToWageWeekly133', 'hashStr', 'seededRng', 'artNaz1426'"], 'nodo', () => {
  const s = SRC('08-panchina-derby-meteo-cori.jsx'), s9 = SRC('09-audio-scout-anagrafiche.jsx');
  const i0 = s.indexOf('const IP153_TACCHE='), i1 = s.indexOf('function partitaChiave163('), i2 = s.indexOf('}catch(_e){return null;}}', i1) + '}catch(_e){return null;}}'.length;
  const j0 = s9.indexOf('function _no259('), j1 = s9.indexOf('\n', s9.indexOf('return a.sort((x,y)=>((y.pts', j0));
  if (i0 < 0 || i1 < i0 || i2 < i1 || j0 < 0 || j1 < j0) throw new Error('fette non trovate');
  return [['indicePrimavera + partitaChiave163', avvolgi(['_g1913', '_mix32'/* [giro 3059] */, 'CLUBS', 'isDerby', '_ovrToWageWeekly133', 'hashStr', 'seededRng', 'artNaz1426'], s9.slice(j0, j1) + '\n' + s.slice(i0, i2) + '\nreturn {indicePrimavera,partitaChiave163};'), { extra: ['COACH_NAMES', 'COACH_STYLES', 'TH', 'clamp', 'generateSeasonCalendar', 'simulateMatch'] /* [giro 1033] la fetta (da IP153_TACCHE a partitaChiave163) ora contiene anche le funzioni del giro 912 (convocazione/esordio/primoContratto...) che leggono questi nomi; la sonda chiama SOLO indicePrimavera e partitaChiave163, che non li toccano */ }]]; });
/* — gia' rotte di loro, in archivio: l'ancora che cercano nel gioco non esiste piu' (la sonda stessa esce «blocco … non trovato»). Non si correggono: sono ritirate */
const SCADUTE = { 'archivio/rivale-patto-variety-test.mjs': 'cerca `const _ang=[],_myS=p.goals||0,_rvS=p.rival.goals||0;` ma il gioco ora scrive `const _ang=[],_myS=(typeof leagueGoalsOf==="function")?...` (src/18 r.4130): esce «blocco angoli del rivale non trovato» prima di valutare' };
/* — pulite per costruzione: il testo non nasce dal gioco — */
const COSTRUZIONE = {};
for (const f of ['archivio/_festa47-foto.mjs', 'archivio/_gala-foto.mjs', 'archivio/apertura-naturale-sonda.mjs', 'archivio/codici-naturali-sonda.mjs', 'archivio/conduzione-piede-sonda.mjs',
  'archivio/punizione-taccuino-sonda.mjs', 'archivio/ritardo-eroe-sonda.mjs', 'archivio/ritorno-sonda.mjs', 'archivio/stacco-eroe-sonda.mjs', 'archivio/stacco-naturale-sonda.mjs'])
  COSTRUZIONE[f] = 'il testo e\' CPM_INIT, scritto da chi lancia la sonda (new Function(process.env.CPM_INIT) per addInitScript): niente estratto dal gioco';
/* [giro 1033 · PO-1237] `eval(comp)`: `comp` e' il NOME di un componente del gioco (es. 'ModalePartita') risolto nella pagina del gioco: niente testo estratto */
for (const f of ['censimento-scene-1029.mjs', 'fluidita-1029.mjs', 'mani-1029.mjs', 'ombre-1029.mjs', 'passi-1029.mjs', 'volti-1029.mjs'])
  COSTRUZIONE[f] = "eval(<nome di componente>) nella pagina del gioco: il nome lo passa la sonda, non c'e' testo estratto";
/* [giro 1133] stessa famiglia del giro 1033: `eval(comp)` risolve il NOME di un componente nella pagina del gioco, nessun testo estratto */
for (const f of ['capelli-parata-1029.mjs', 'costo-scene-1073.mjs', 'mani-primo-piano-1105.mjs', 'misura-1043.mjs', 'polsini-1105.mjs', 'statura-1096.mjs', 'tuta-1106.mjs', 'volti-1073.mjs'])
  COSTRUZIONE[f] = "eval(<nome di componente>) nella pagina del gioco: il nome lo passa la sonda, non c'e' testo estratto";
/* [giro 1375 · PO-1602] treno grande 22/12: 15 sonde nuove valutavano codice senza voce. Undici risolvono il NOME di un componente nella
   pagina del gioco (famiglia 1033); due (giro 1108) valutano il salvataggio scritto in un'altra sonda (bimbi-1095-g), una (giro 1266) una
   chiamata scritta da lei stessa (APRI); i due test di logica (381, 392) hanno la loro voce piu' sotto. */
for (const f of ['antiz-1344.mjs', 'apertura-1343.mjs', 'braccia-sf3.mjs', 'compenetrazioni-1342.mjs', 'contesti-mf.mjs', 'lampeggi-1241.mjs', 'memoria-275.mjs', 'misura-scene-memoria.mjs', 'teste-fila-1222.mjs', 'zfight-1241.mjs'])
  COSTRUZIONE[f] = "eval(<nome di componente>) nella pagina del gioco: il nome lo passa la sonda, non c'e' testo estratto";
for (const f of ['bimbo-1108.mjs', 'foto-1108.mjs'])
  COSTRUZIONE[f] = "eval del letterale SAVE scritto nella sonda bimbi-1095-g.mjs (un oggetto di dati): niente estratto dal gioco";
COSTRUZIONE['testa-1266.mjs'] = 'eval(APRI[...]): una chiamata a __CPM_CAREER scritta nella sonda stessa, niente estratto dal gioco';
COSTRUZIONE['clip-180.mjs'] = 'valuta GLTFLoader.js da node_modules/three (libreria di terzi, non estratto dal gioco)';

/* [giro 3059 PO-3286] le sonde nate fra il 1580 e il 3043 senza voce. Prima quelle che estraggono DAL GIOCO: il testo si ricostruisce come fanno loro. */
voce('etichette-2419.mjs', ["a.indexOf('function intentLabel(lbl)')", "a.indexOf('const INTENT_TITLE=')"], 'nodo', () => [['intentLabel', avvolgi(['window'], fetta(SRC('11-ui-kit-highlight.jsx'), 'function intentLabel(lbl)', 'const INTENT_TITLE=') + '\nreturn intentLabel;'), {}]]);
voce('titolo-momento-2418.mjs', ["return {titoloMomento2418,contestoMomento2418};", "a.indexOf('function intentTitle')"], 'nodo', () => { const a = SRC('11-ui-kit-highlight.jsx');
  return [['titoloMomento2418', avvolgi(['window'], fetta(a, 'const INTENT_TITLE=', '\n') + '\n' + fetta(a, 'function intentTitle', '// intro: vuota') + '\nreturn {titoloMomento2418,contestoMomento2418};'), {}]]; });
voce('giro-vicino-2846.mjs', ["src.match(/const _pancia2846=(c=>.*);\\n/)"], 'nodo', () => [['_pancia2846', espr(SRC('12-three-match-view.jsx').match(/const _pancia2846=(c=>.*);\n/)[1]), {}]]);
const Q1632_3059 = () => fetta(SRC('11-ui-kit-highlight.jsx'), 'const Q1632=', "(function(){try{if(typeof window==='undefined'||!window.location)return;const q=new URLSearchParams");
const BANCO_1632 = { extra: ['window', 'localStorage', '_CPM_TEST'] };/* la sonda li mette in globalThis prima di ogni corsa */
voce('qualita-1955.mjs', ["src.indexOf('const Q1632=')", 'globalThis.localStorage =', 'globalThis._CPM_TEST = false'], 'nodo', () => [['Q1632', avvolgi([], Q1632_3059() + ';return {Q1632,passo1632,inizio1632};'), BANCO_1632]]);
voce('qualita-3043.mjs', ["src.indexOf('const Q1632=')", "src.indexOf('const FPS_DECL499=')", 'globalThis.localStorage =', 'globalThis._CPM_TEST = false'], 'nodo',
  () => [['Q1632 + forma della folla', avvolgi([], fetta(SRC('11-ui-kit-highlight.jsx'), 'const FPS_DECL499=', '(function(){') + Q1632_3059() + ';return {Q1632,passo1632,inizio1632,formaFolla499,effetto1632,FPS_DECL499};'), BANCO_1632]]);
voce('rasoterra-1627.mjs', ["s.indexOf('function altoFuori1165(')", "new Function('window', '_CPM_TEST', corpo"], 'nodo', () => { const s = SRC(fs.readdirSync(path.join(R, 'src')).find(f => f.startsWith('05-')));
  return [['altoFuori1165', avvolgi(['window', '_CPM_TEST'], fetta(s, 'function altoFuori1165(', '\n}\n', { dopo: 2 }) + ';return altoFuori1165;'), {}]]; });
voce('senza-fretta-2248.mjs', ["new Function('window','localStorage',f+d+"], 'nodo', () => [['senzaFretta2248 + durataEsitazione221', avvolgi(['window', 'localStorage'],
  SRC('01-bootstrap-tema-avatar.jsx').match(/function senzaFretta2248\(\)\{[^\n]*\n/)[0] + SRC('15-live-match.jsx').match(/function durataEsitazione221\(dd\)\{[^\n]*\n/)[0] + 'return durataEsitazione221;'), {}]]);
voce('testi-2065.mjs', ["new Function('p', 'window', 'const _ang=[];'", "s18.indexOf('const _mT=(p.trophies||[]).length')"], 'nodo', () => { const s = SRC('18-career-app.jsx'), a = s.indexOf('const _mT=(p.trophies||[]).length'), b = s.indexOf(');', s.indexOf('Stessa bacheca', a));
  if (a < 0 || b < 0) throw new Error('confronto bacheca non trovato'); return [['confronto bacheca', avvolgi(['p', 'window'], 'const _ang=[];' + s.slice(a, b + 2) + 'return _ang;'), {}]]; });
voce('dentino-2162.mjs', ["src.indexOf('function _dentino2162(')", "new Function('g', 'R', mis)", 'teste-470.html'], 'vuota', () => { const s = SRC('11-ui-kit-highlight.jsx'), a = s.indexOf('function _dentino2162('); if (a < 0) throw new Error('_dentino2162 non trovata');
  return [['_dentino2162', avvolgi([], s.slice(a, s.indexOf('\nfunction ', a + 10)) + ';return _dentino2162'), { extra: ['THREE'] /* teste-470.html carica THREE */ }], ...locali('dentino-2162.mjs', 'MIS').map(([e, t]) => [e, avvolgi(['g', 'R'], t), {}])]; });
/* poi quelle che valutano testo SCRITTO IN UNA SONDA (dati o misure), niente estratto dal gioco */
COSTRUZIONE['braccia-passi-1610.mjs'] = "eval(<nome di componente>) + `conta`: una misura scritta dalla sonda che la chiama, niente estratto dal gioco";
COSTRUZIONE['curva-gambe-2770.mjs'] = "`conta` di corpo-2629.mjs: una misura scritta nella sonda, niente estratto dal gioco";
COSTRUZIONE['stemma-1838.mjs'] = "`DIFF`: la funzione di confronto scritta nella sonda, niente estratto dal gioco";
COSTRUZIONE['bimbi-moto.mjs'] = "eval della variante del saluto passata dall'operatore (CPM_PRE) sul corpo di prova: nessun estratto dal gioco, banco solo a mano";
for (const f of ['inquadra-1914.mjs', 'vesti-1521.mjs', 'mira-rigori-1768.mjs']) COSTRUZIONE[f] = "eval di un oggetto di dati (SCENE o mkSave) scritto in un'altra sonda: niente estratto dal gioco";
COSTRUZIONE['testi-1669.mjs'] = "eval dell'espressione regolare EN scritta in testi-1665.mjs: niente estratto dal gioco";
COSTRUZIONE['musica-2562.mjs'] = "eval dell'elenco letterale BRANI2562 (solo dati; se manca o non si legge la sonda lo dice)";
for (const f of ['cerchi-2026.mjs', 'manica-1843.mjs', 'scarpino-2025.mjs']) COSTRUZIONE[f] = "una formula letta dallo SHADER compilato nella pagina (non da src/): coi suoi soli parametri; se non si trova la sonda e' non giudicata";
/* ───────── 1. censimento ───────── */
const RX = /(^|[^$.A-Za-z_0-9])eval\(|new Function\(|vm\.(runIn|Script)|new vm\./;
function elenco(d, out = []) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name === 'node_modules' || e.name === 'out' || e.name.startsWith('.')) continue;
  const p = path.join(d, e.name); if (e.isDirectory()) elenco(p, out); else if (/\.(m?js|cjs)$/.test(e.name)) out.push(p); } return out; }
const trovati = elenco(QUI).filter(p => RX.test(fs.readFileSync(p, 'utf8'))).map(p => path.relative(QUI, p).split(path.sep).join('/')).filter(f => f !== 'estratti-809.mjs' && f !== 'estratti-808.mjs').sort();
/* [giro 3059 PO-3286] `eval('NomeDelGioco')` e `eval(comp)` risolvono un NOME nella pagina del gioco, non valutano testo estratto: prima ogni
   sonda cosi' chiedeva la sua riga a mano (71 in ritardo sul treno del 25/12). Ora si riconoscono dall'albero, e per i nomi scritti in
   chiaro si controlla di piu' di prima: il nome deve esistere in cima a src/. Ogni altro eval, new Function o vm vuole ancora la voce. */
const NOMI_3059 = {};
function soloNomi3059(f) {
  let ast; try { ast = B.parser.parse(SONDA(f), { sourceType: 'module', allowAwaitOutsideFunction: true, allowReturnOutsideFunction: true, errorRecovery: true }); } catch (e) { return null; }
  const chiesti = new Set(); let altro = false;
  B.traverse.default(ast, {
    CallExpression({ node: n }) {
      if (n.callee.type === 'Identifier' && n.callee.name === 'eval') { const a = n.arguments[0];
        if (a && a.type === 'StringLiteral' && /^[A-Za-z_$][\w$]*$/.test(a.value)) chiesti.add(a.value);
        else if (!(a && a.type === 'Identifier' && /^comp$/i.test(a.name))) altro = true; }
      if (n.callee.type === 'MemberExpression' && n.callee.object.name === 'vm') altro = true; },
    NewExpression({ node: n }) { if (n.callee.name === 'Function' || (n.callee.type === 'MemberExpression' && n.callee.object.name === 'vm')) altro = true; } });
  return altro ? null : [...chiesti];
}
const noti = new Set([...V.map(v => v.f), ...Object.keys(COSTRUZIONE), ...Object.keys(SCADUTE)]);
const dif = [];
for (const f of trovati) if (!noti.has(f)) { const q = soloNomi3059(f); if (!q) continue; noti.add(f);
  const manca = q.filter(n => !nomiGioco().has(n));
  if (manca.length) dif.push(`${f}: chiede al gioco nomi che src/ non ha piu': ${manca.map(n => `«${n}»`).join(' ')}`); else NOMI_3059[f] = q; }
for (const f of trovati) if (!noti.has(f)) dif.push(`${f}: valuta codice (eval/new Function/vm) e non ha una voce in estratti-809: aggiungila`);
for (const f of noti) if (!trovati.includes(f)) dif.push(`${f}: la voce c'e' ma il file non valuta piu' codice (o non esiste): toglila`);

/* ───────── 2+3. voci ───────── */
let guardati = 0, testiN = 0;
const righe = [];
for (const v of V) {
  if (!trovati.includes(v.f)) continue;
  if (SCADUTE[v.f]) { const ancora = HTML.includes('const _ang=[],_myS=p.goals||0,_rvS=p.rival.goals||0;'); if (ancora) dif.push(`${v.f}: e' in SCADUTE ma l'ancora e' tornata: togli la voce da SCADUTE`); else righe.push(`  ⚠ ${v.f} — GIA' ROTTA di suo (archivio): ${SCADUTE[v.f]}`); continue; }
  const sorg = SONDA(v.f);
  const perse = v.anc.filter(a => !sorg.includes(a));
  if (perse.length) { dif.push(`${v.f}: la sonda non contiene piu' «${perse[0].slice(0, 60)}»: la voce e' scaduta (il testo valutato potrebbe essere cambiato)`); continue; }
  let testi; try { testi = v.testi(); } catch (e) { dif.push(`${v.f}: impossibile ricostruire il testo valutato (${e.message})`); continue; }
  const ok = sandbox[v.amb]();
  let sporchi = [];
  for (const [et, codice, o = {}] of testi) {
    let liberi; try { liberi = nomiLiberi(codice); } catch (e) { dif.push(`${v.f} · ${et}: il testo estratto non e' JS valido (${String(e.message).slice(0, 80)})`); continue; }
    testiN++;
    const offerti = new Set(ROSSO ? [] : (o.extra || []));
    const noti = (NOTI[v.f] && !ROSSO) ? NOTI[v.f] : {};
    for (const n of Object.keys(noti)) if (!liberi.includes(n)) dif.push(`${v.f}: il difetto noto «${n}» non e' piu' un nome libero: togli la voce da NOTI (e cita la correzione)`);
    const mancano = liberi.filter(n => !ok.has(n) && !offerti.has(n) && !(n in noti));
    for (const n of liberi) if (n in noti) righe.push(`  ⚠ ${v.f} · ${et}: «${n}» e' un difetto NOTO del sorgente — ${noti[n]}`);
    if (mancano.length) sporchi.push(`${et}: ${mancano.slice(0, 8).map(n => `«${n}»`).join(' ')}${mancano.length > 8 ? ` +${mancano.length - 8}` : ''}`);
  }
  guardati++;
  if (sporchi.length) { righe.push(`  ✗ ${v.f} [${v.amb}] — nomi che il sandbox non ha:\n      ${sporchi.join('\n      ')}`); dif.push(`${v.f}: ${sporchi.length} testi con nomi non definiti nel sandbox`); }
  else righe.push(`  ✓ ${v.f} [${v.amb}] — ${testi.length} test${testi.length === 1 ? 'o' : 'i'}, nessun nome libero`);
}
for (const [f, perche] of Object.entries(COSTRUZIONE)) if (trovati.includes(f)) righe.push(`  ✓ ${f} — pulito per costruzione: ${perche}`);

if (Object.keys(NOMI_3059).length) righe.push(`  ✓ ${Object.keys(NOMI_3059).length} sonde chiedono solo NOMI del gioco (eval di un nome), ${new Set(Object.values(NOMI_3059).flat()).size} scritti in chiaro e tutti presenti in src/`);
/* l'analizzatore guarda davvero */
const prova = nomiLiberi('(function(a){ var b=a+1; function f(){ return nomeInventato809 + b + Math.max(1,2); } })');
const vede = prova.filter(n => !GLOBALI_NODO.has(n)).join() === 'nomeInventato809';

console.log(`\n=== ESTRATTI OVUNQUE: NOMI LIBERI${ROSSO ? ' · BRACCIO ROSSO (CPM_NO_G809)' : ''} ===`);
console.log(`  file che valutano codice: ${trovati.length} · con voce: ${trovati.filter(f => noti.has(f)).length} · voci guardate (testo ricostruito): ${guardati} · testi analizzati: ${testiN}`);
console.log(righe.join('\n'));
console.log(`  analizzatore su frammento con nome inventato: ${vede ? 'lo vede' : 'NON lo vede'}`);
const dur = ((Date.now() - t0) / 1000).toFixed(1); console.log(`  durata ${dur} s`);
if (!vede) { console.log('❌ ROSSO: l\'analizzatore e\' cieco'); process.exit(1); }
if (ROSSO) {
  const cheDipendono = righe.filter(r => r.startsWith('  ✗')).length;
  console.log(cheDipendono ? `✅ rosso visto (atteso): ${cheDipendono} voci diventano rosse senza i nomi che la sonda mette nello scope` : '❌ ROSSO NON VISTO: nessuna voce dipende dai nomi della sonda');
  process.exit(cheDipendono ? 0 : 1);
}
if (dif.length) { console.log('\n' + dif.map(x => '  ' + x).join('\n')); console.log('❌ ROSSO'); process.exit(1); }
if (+dur > 10) { console.log('❌ ROSSO: oltre i 10 s dichiarati'); process.exit(1); }
console.log('✅ VERDE'); process.exit(0);
