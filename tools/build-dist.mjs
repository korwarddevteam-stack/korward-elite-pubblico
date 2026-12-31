#!/usr/bin/env node
/* ============================================================================
   CPM — BUILD DI PACKAGING (roadmap Play Store 1.1 + 1.2)
   ----------------------------------------------------------------------------
   Produce dist/index.html SELF-CONTAINED e OFFLINE per il packaging (Capacitor/AAB):
     • 1.1 PRECOMPILA il JSX offline (@babel/standalone, preset react) → niente Babel-in-browser
     • 1.2 INLINE React/ReactDOM/Three/GLTFLoader/SkeletonUtils dai node_modules locali → niente CDN
   Il SORGENTE (CARRIER-MANAGER-AV.html) resta INVARIATO: questa è una build separata.
   Le librerie locali sono le devDependencies del gate (tests/visual/node_modules), versioni esatte
   che il sorgente fissa (react/react-dom 18.2.0, three 0.128.0, @babel/standalone 7.23.6).
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NM = path.join(ROOT, 'tests', 'visual', 'node_modules');
const require = createRequire(import.meta.url);
const Babel = require(path.join(NM, '@babel', 'standalone'));
const SRC = path.join(ROOT, 'CARRIER-MANAGER-AV.html');
/* [7.999.11] --web: la STESSA build precompilata per il sito (GitHub Pages), senza il flag della build store — taccuino di collaudo,
   feature AI e strumenti restano come nella versione sorgente. Misurato: avvio fino alla home 6,9 s → 0,3 s, memoria JS 80 → 6 MB
   (collaudo PO: «si riavvia l'app quando la metto pochi secondi in background» — Android chiude le schede che pesano). */
const WEB = process.argv.includes('--web');
/* [giro 237 PO-502] --babel-browser: ritirata DICHIARATA (e braccio rosso del guardiano web-237). Produce la pagina web SENZA
   tradurre il JSX: tiene il blocco <script type="text/babel"> e inlina babel-standalone, cioe' come il sorgente. Scrive in
   dist-web-babel/ (mai in dist-web/, che e' quella che il deploy pubblica). Solo con --web. */
const BABEL_BROWSER = WEB && process.argv.includes('--babel-browser');
const DIST = path.join(ROOT, WEB ? (BABEL_BROWSER ? 'dist-web-babel' : 'dist-web') : 'dist');
/* [giro 3082 · PO-3309] IL TESTO DEL PROGRAMMA STA IN MEMORIA A UN BYTE PER CARATTERE. Il motore JavaScript tiene il sorgente a un byte per
   carattere solo se TUTTI i caratteri stanno sotto 256; ne basta uno fuori (un trattino lungo, un'emoji) e ogni carattere ne occupa due.
   Misurato sul sito costruito: 9,88 milioni di caratteri nel gioco, 11.140 fuori (emoji, trattini, frecce), piu' uno solo nelle librerie:
   20,5 MB invece di 10,3, tenuti per tutta la sessione. Qui, solo nella build, quei caratteri diventano \uXXXX: stesse stringhe, stessa
   logica, nessuna differenza a schermo. Un carattere dopo una barra rovesciata non si puo' riscrivere: la build si ferma e lo dice.
   Ritirata CPM_NO_G3082=1. Guardiano un-byte-3082. */
const G3082 = !process.env.CPM_NO_G3082;
const unByte3082 = (code, chi) => {
  if (!G3082 || code == null) return code;
  const male = code.match(/(?:^|[^\\])(?:\\\\)*\\[^\x00-\xff]/);
  if (male) { console.error(`FATAL [3082]: ${chi}: carattere fuori dai 256 dopo una barra rovesciata: ${JSON.stringify(male[0])}`); process.exit(3); }
  return code.replace(/[^\x00-\xff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
};
const lib = p => unByte3082(fs.readFileSync(path.join(NM, p), 'utf8'), p);

const t0 = Date.now();
let html = fs.readFileSync(SRC, 'utf8');
const srcKB = (Buffer.byteLength(html) / 1024) | 0;

// ---- 1.1 — estrai e PRECOMPILA il blocco JSX (<script type="text/babel">) ----
const BABEL_TAG = '<script type="text/babel" data-presets="react">';
const bStart = html.indexOf(BABEL_TAG);
if (bStart < 0) { console.error('FATAL: blocco <script type="text/babel"> non trovato'); process.exit(1); }
const contentStart = bStart + BABEL_TAG.length;
const bClose = html.lastIndexOf('</script>'); // il blocco babel è l'ultimo script (subito prima di </body>)
if (bClose <= contentStart) { console.error('FATAL: chiusura </script> del blocco babel non trovata'); process.exit(1); }
const jsx = html.slice(contentStart, bClose);
console.log(`JSX estratto: ${(Buffer.byteLength(jsx) / 1024) | 0} KB → transpilazione...`);
let compiled;
if (BABEL_BROWSER) { compiled = null; console.log('--babel-browser: JSX NON tradotto (ritirata dichiarata, giro 237)'); }
/* [giro 1130 PO-1360] codice COMPATTO (solo spazi e a capo tolti: nomi e logica identici). Misurato sulla 7.999.453: app 8,43 → 5,77 MB,
   sul filo 1,93 → 1,68 MB; la pagina del sito passa da ~9,5 a ~6,9 MB da leggere e analizzare al primo avvio. Guardiano avvio-233 parte (1),
   che misura il sito costruito. Ritirata: CPM_DIST_LARGO=1 (codice indentato come prima). */
else try { compiled = Babel.transform(jsx, { presets: ['react'], compact: !process.env.CPM_DIST_LARGO, comments: false, sourceMaps: false }).code; }
catch (e) { console.error('FATAL: transpilazione Babel fallita:', e.message); process.exit(1); }
compiled = unByte3082(compiled, 'gioco');
if (compiled != null) console.log(`JSX transpilato: ${(Buffer.byteLength(compiled) / 1024) | 0} KB`);

// ---- 1.2 — inline delle librerie locali al posto delle CDN ----
// blocco CDN: dal commento BL-01 (riga ~60) fino al fallback babel (riga ~70). Lo sostituiamo con i bundle locali inline.
const cdnStart = html.indexOf('<!-- 5.39.1 (BL-01)');
const cdnEndAnchor = "document.write('<script src=\"https://cdn.jsdelivr.net/npm/@babel/standalone";
const cdnEndLine = html.indexOf(cdnEndAnchor);
if (cdnStart < 0 || cdnEndLine < 0) { console.error('FATAL: blocco CDN non individuato (ancore cambiate?)'); process.exit(1); }
const cdnEnd = html.indexOf('</script>', cdnEndLine) + '</script>'.length;
const inlined = [
  '<!-- BUILD PACKAGING: librerie inline dai node_modules locali (offline, niente CDN). Babel-standalone RIMOSSO: JSX precompilato. -->',
  `<script>${lib('react/umd/react.production.min.js')}</script>`,
  `<script>${lib('react-dom/umd/react-dom.production.min.js')}</script>`,
  `<script>${lib('three/build/three.min.js')}</script>`,
  `<script>${lib('three/examples/js/loaders/GLTFLoader.js')}</script>`,
  `<script>${lib('three/examples/js/utils/SkeletonUtils.js')}</script>`,
  ...(BABEL_BROWSER ? [`<script>${lib('@babel/standalone/babel.min.js')}</script>`] : []),
].join('\n');

// ---- assembla la dist (sostituzioni dalla FINE verso l'INIZIO per non invalidare gli indici) ----
if (!BABEL_BROWSER) html = html.slice(0, bStart) + '<script>\n' + compiled + '\n</script>' + html.slice(bClose + '</script>'.length);
html = html.slice(0, cdnStart) + inlined + html.slice(cdnEnd);
// 1.6 — flag BUILD STORE: disattiva la feature AI (zero chiamate esterne, Data Safety "nessun dato").
// 6 — STORAGE NATIVO anti-eviction: SOLO in app Capacitor nativa fornisce window.storage backed by
//     @capacitor/preferences (il wrapper `storage` del gioco lo usa già al posto di localStorage, che
//     su WebView può essere soggetto a eviction). No-op nel browser/gate (window.Capacitor assente).
const _headInject = '<head>\n'
  + (WEB ? '' : '<script>window.__CPM_STORE_BUILD=true;/* build store offline: feature AI disattivata (roadmap 1.6) */</script>\n')
  + '<script>(function(){try{var C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()&&typeof C.registerPlugin==="function"){var P=C.registerPlugin("Preferences");window.storage={set:function(k,v){return P.set({key:k,value:v});},get:function(k){return P.get({key:k});},delete:function(k){return P.remove({key:k});}};}}catch(e){}})();/* storage nativo anti-eviction (roadmap 6) */</script>';
html = html.replace('<head>', _headInject);

// ---- scrivi dist + copia assets/ e sw.js ----
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
/* [giro 1070 PO-1300, provvisori] AVVIO RAPIDO DEL SITO: le librerie e il gioco escono dalla pagina in due file a nome legato al
   contenuto (lib-<impronta>.js, app-<impronta>.js). Misurato (sonda tests/visual/avvio-1070.mjs, CPU 4x, rete 10 Mbit/s, service
   worker gia' installato, processo nuovo): avvio fino alla home 3,1 s -> 0,45 s, byte scaricati a ogni apertura 19,8 MB -> 0,5 MB.
   Perche': uno script dentro la pagina si riscarica con la pagina (network-first, 9,9 MB) e si ricompila a ogni avvio; uno script
   esterno a nome fisso lo serve il service worker dalla cache (sw.js, ramo 1070) e il browser ne tiene il codice gia' compilato.
   Il nome cambia quando cambia il contenuto: una versione nuova non puo' mai prendere il file vecchio. Solo il sito (--web): la build
   store resta una pagina sola. Rosso/ritirata: CPM_DIST_INLINE=1 (pagina unica come prima). */
/* [giro 3448 · PO-3675] LA CARRIERA E' GIA' TRADOTTA QUANDO SI TOCCA «CONTINUA». Il browser traduce una funzione la prima volta che la chiama: CareerApp e' 1,4 MB di codice, e quella traduzione
   cadeva dentro il tocco. Misurato (sito costruito, CPU x4, carriera di 12 stagioni, 3 coppie alternate): prima schermata 1008-1112 ms -> 820-864, compito piu' lungo 724-832 -> 566-653, e nessun
   compito in piu' mentre si guarda il titolo. Una funzione fra parentesi si traduce subito, mentre il file si carica (di solito fuori dal filo principale). Solo il sito, solo CareerApp: tradurre tutto
   costerebbe memoria per codice che magari non serve. Stesso nome globale, stesso codice. Rosso/ritirata: CPM_NO_G3448=1. */
const _SUBITO3448 = process.env.CPM_NO_G3448 ? [] : ['CareerApp'];
function _subito3448(st, t) { return st.type === 'FunctionDeclaration' && _SUBITO3448.includes(st.id.name) ? `var ${st.id.name}=(${t});` : t; }
/* [giro 3039] divide il codice tradotto in app1 (Home) e app2 (src/12, 15, 16 meno cio' che app1 usa). null = un file solo. */
function _spezza3039(jsxSrc, code) {
  try {
    const P = Babel.packages.parser, opt = { sourceType: 'script', plugins: ['estree'], errorRecovery: false };
    const srcAst = P.parse(jsxSrc, { ...opt, plugins: ['jsx', 'estree'] }).program.body, ast = P.parse(code, opt).program.body;
    /* Babel mette in testa le sue funzioni d'appoggio (_extends): stanno in app1, le altre istruzioni si allineano una a una */
    const off = ast.length - srcAst.length;
    if (off < 0 || off > 4 || ast.slice(0, off).some(st => st.type !== 'FunctionDeclaration' || !/^_/.test(st.id.name)) || srcAst.some((st, i) => st.type !== ast[i + off].type)) { console.log(`[3039] istruzioni ${srcAst.length} nel sorgente e ${ast.length} nel tradotto, non allineate: un file solo`); return null; }
    const corpo = n => { const f = fs.readdirSync(path.join(ROOT, 'src')).find(x => x.startsWith(n + '-')); const t = fs.readFileSync(path.join(ROOT, 'src', f), 'utf8'); const i = t.indexOf('\n', t.indexOf('CMAV-SRC-HEADER-END')) + 1; return t.slice(i, i + 600); };
    const at = n => { const c = corpo(n), i = jsxSrc.indexOf(c); if (i < 0 || jsxSrc.indexOf(c, i + 1) >= 0) throw new Error('inizio di src/' + n + ' non univoco'); return i; };
    /* [giro 3171 PO-3398] anche src/18 (CareerApp, la carriera) va in app2: la Home non lo usa, chi tocca «Continua» prima che app2
       arrivi vede l'attesa di __pz2 e poi la carriera. Misurato (sonda prima apertura, 400 KB/s, 150 ms, CPU 4x): app1 1,32 -> 0,98 MB
       sul filo, Home a freddo 5,3 -> 4,2 s (due giri per braccio, identici). Rosso/ritirata: CPM_NO_G3171=1 (18 resta in app1). */
    /* [giro 3173 PO-3400] anche src/03 (eventi narrativi) e src/07 (interviste, social, rosa) vanno in app2 per cio' che la Home non usa
       (la chiusura dei nomi tiene in app1 tutto quello che app1 nomina). Le loro istruzioni sciolte (una spinta in WEEKLY_IMPULSES, una
       voce in IV_TONE_LBL, ganci window.__CPM_* per le sonde) le leggono solo la carriera e la partita, gia' in app2. Misurato (stessa
       sonda): primo file 0,98 -> 0,88 MB, Home a freddo 4,3-4,4 -> 4,0 s. Rosso/ritirata: CPM_NO_G3173=1. */
    const R = [[at('12'), at('13')], [at('15'), at('17')], ...(process.env.CPM_NO_G3171 ? [] : [[at('18'), at('19')]]), ...(process.env.CPM_NO_G3173 ? [] : [[at('03'), at('04')], [at('07'), at('08')]])];
    const inB = i => { if (i < off) return false; const p = srcAst[i - off].start; return R.some(([a, b]) => p >= a && p < b); };
    const nomi = n => { const o = []; const w = q => { if (!q) return; if (q.type === 'Identifier') o.push(q.name); else if (q.type === 'ObjectPattern') q.properties.forEach(r => w(r.value || r.argument)); else if (q.type === 'ArrayPattern') q.elements.forEach(w); else if (q.type === 'AssignmentPattern') w(q.left); else if (q.type === 'RestElement') w(q.argument); }; w(n); return o; };
    const visita = (n, cb, par) => { if (!n || typeof n.type !== 'string') return; cb(n, par); for (const k in n) { if (k === 'start' || k === 'end' || k === 'loc' || k === 'range' || k === 'extra') continue; if ((n.type === 'Property' || n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') && k === 'key' && !n.computed) continue; if (n.type === 'MemberExpression' && k === 'property' && !n.computed) continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && visita(x, cb, n)); else if (v && typeof v.type === 'string') visita(v, cb, n); } };
    const dich = new Map(); ast.forEach((st, i) => { if (!inB(i)) return; const ns = st.type === 'FunctionDeclaration' || st.type === 'ClassDeclaration' ? [st.id.name] : st.type === 'VariableDeclaration' ? st.declarations.flatMap(d => nomi(d.id)) : []; ns.forEach(n => dich.set(n, i)); });
    const taglio = n => /^[A-Z]/.test(n) && ast[dich.get(n)].type === 'FunctionDeclaration';
    const usa = st => { const o = new Set(); visita(st, q => { if (q.type === 'Identifier' && dich.has(q.name) && !taglio(q.name)) o.add(q.name); }); return o; };
    const serve = new Set(), coda = []; ast.forEach((st, i) => { if (!inB(i)) usa(st).forEach(n => { if (!serve.has(n)) { serve.add(n); coda.push(n); } }); });
    while (coda.length) usa(ast[dich.get(coda.pop())]).forEach(m => { if (!serve.has(m)) { serve.add(m); coda.push(m); } });
    const inA = new Set(); ast.forEach((st, i) => { if (!inB(i)) inA.add(i); }); serve.forEach(n => inA.add(dich.get(n)));
    /* [giro 4011 · PO-4238] LE FUNZIONI CHE IL PRIMO FILE NON CHIAMA MAI VANNO NEL SECONDO. Il primo file era risalito a 0,95 MB (tetto 0,93 di
       eventi-dopo-3173) perche' fuori da R tutto restava in app1, anche cio' che chiama solo la partita o la carriera (buildStadium, Scena3838,
       CareerEndScreen...). Si parte da cio' che app1 ESEGUE da solo (ogni istruzione che non e' una dichiarazione di funzione) e si segue la chiusura
       dei nomi, contando come uso anche `window.nome` e il nome scritto in una stringa. Si spostano solo dichiarazioni di funzione: caricarle dopo
       non cambia l'ordine di nessun calcolo. Rosso/ritirata: CPM_NO_G4011=1. */
    let _via4011 = 0; if (!process.env.CPM_NO_G4011) {
      const fun = new Map(); inA.forEach(i => { if (i >= off && ast[i].type === 'FunctionDeclaration') fun.set(ast[i].id.name, i); });
      const chi = st => { const o = new Set(); visita(st, q => { const n = q.type === 'Identifier' ? q.name : q.type === 'Literal' && typeof q.value === 'string' ? q.value : q.type === 'MemberExpression' && !q.computed && q.object.name === 'window' ? q.property.name : null;
        if (n && fun.has(n)) o.add(n); }); return o; };
      const viste = new Set(), giro = []; const vedi = i => chi(ast[i]).forEach(n => { const j = fun.get(n); if (!viste.has(j)) { viste.add(j); giro.push(j); } });
      inA.forEach(i => { if (i < off || ast[i].type !== 'FunctionDeclaration') vedi(i); }); while (giro.length) vedi(giro.pop());
      /* i pezzi di testo fra le istruzioni di app1 (testa, coda2) chiamano queste per nome */ for (const n of ['AttesaScena1175a', '_byte3869', '_g3869']) if (fun.has(n) && !viste.has(fun.get(n))) { viste.add(fun.get(n)); giro.push(fun.get(n)); while (giro.length) vedi(giro.pop()); }
      fun.forEach(j => { if (!viste.has(j)) { inA.delete(j); _via4011++; } });
    }
    const tagli = new Set();
    const riscrivi = st => { const rep = []; visita(st, (q, par) => { if (q.type !== 'Identifier' || !dich.has(q.name) || !taglio(q.name)) return;
      if (par && /Function/.test(par.type) && (par.id === q || (par.params || []).includes(q))) return; if (par && par.type === 'VariableDeclarator' && par.id === q) return; rep.push(q); });
      let t = code.slice(st.start, st.end); rep.sort((x, y) => y.start - x.start).forEach(q => { tagli.add(q.name); t = t.slice(0, q.start - st.start) + `__pz2("${q.name}")` + t.slice(q.end - st.start); }); return t; };
    const a = [], b = []; let fine = 0;
    ast.forEach((st, i) => { const tra = code.slice(fine, st.start); fine = st.end; if (inA.has(i)) a.push(tra + riscrivi(st)); else b.push(tra + _subito3448(st, code.slice(st.start, st.end))); });
    a.push(code.slice(fine));
    const testa = "var __pz2=(function(){var C={};var vero=function(n){return window.__CPM_PEZZO2&&typeof window[n]==='function'?window[n]:null;};"
      + "return function(n){var v=vero(n);if(v)return v;if(C[n])return C[n];var W=function(p){var s=React.useState(0);React.useEffect(function(){if(vero(n))return;var f=function(){s[1](1);};window.addEventListener('cpm-pezzo2',f);return function(){window.removeEventListener('cpm-pezzo2',f);};},[]);"
      + "var v2=vero(n);if(v2)return React.createElement(v2,p);var At=typeof AttesaScena1175a==='function'?AttesaScena1175a:null;"
      + "return React.createElement('div',{'data-attesa3039':n,style:{position:'fixed',left:0,top:0,right:0,bottom:0,zIndex:9000,background:'#0d1220'}},At?React.createElement(At,{nome:n,pct:0}):null);};C[n]=W;return W;};})();\n";
    /* [giro 3903 · PO-4130, Antonio 29/12 «deve essere veloce, stabile»] IL SECONDO FILE NON SI ASPETTA PER SEMPRE. Uno script senza risposta (ne' dati ne' errore) non chiama onerror: chi
       toccava «Continua» restava sull'attesa finche' non chiudeva il gioco. Ora, se il file non e' gia' nella cache del service worker, lo scarica _byte3869 (src/11: dopo 6 s di silenzio lo
       richiede) e lo script si esegue da cio' che e' arrivato, senza una seconda richiesta. Gia' in cache: come prima, dallo script (il browser ne tiene il codice tradotto).
       Rosso window.__CPM_NO_G3903, guardiano pezzo2-muto-3903. */
    const coda2 = "\n;(function(){var tent=0,U='./__APP2_3039__';function riprova(){tent++;var d=Math.min(8000,700*tent);if(navigator.onLine===false)window.addEventListener('online',function o(){window.removeEventListener('online',o);chiedi();});else setTimeout(chiedi,d);}"
      + "function metti(u,ob){var s=document.createElement('script');s.src=u;s.async=false;if(ob)s.onload=function(){URL.revokeObjectURL(u);};"
      + "s.onerror=function(){try{s.parentNode.removeChild(s);}catch(_e){}if(ob){URL.revokeObjectURL(u);metti(U);}else riprova();};document.head.appendChild(s);}"
      + "function scarica(){_byte3869(U).then(function(b){metti(URL.createObjectURL(new Blob([b],{type:'text/javascript'})),1);},riprova);}"
      + "function chiedi(){var ok=false;try{ok=!window.__CPM_NO_G3903&&_g3869();}catch(_e){}if(!ok){metti(U);return;}"
      + "if(navigator.serviceWorker&&navigator.serviceWorker.controller&&window.caches)caches.match(U).then(function(r){if(r)metti(U);else scarica();},scarica);else scarica();}"
      + "window.__CPM_APP2_3039=U;chiedi();})();\n";
    const bCode = b.join('') + "\n;window.__CPM_PEZZO2=1;try{window.dispatchEvent(new Event('cpm-pezzo2'));}catch(_e){}\n";
    const info = `spostate in app1 ${serve.size} dichiarazioni di 12/15/16 · funzioni passate al secondo file ${_via4011} · componenti attesi ${tagli.size} (${[...tagli].join(', ')})`;
    return { a: testa + a.join('') + coda2, b: bCode, info };
  } catch (e) { console.log('[3039] divisione non riuscita (' + e.message + '): un file solo'); return null; }
}
let htmlOut = html; const _esterni1070 = [];
if (WEB && !BABEL_BROWSER && !process.env.CPM_DIST_INLINE) {
  const _crypto = await import('node:crypto');
  const _nome = (pref, code) => `${pref}-${_crypto.createHash('sha256').update(code).digest('hex').slice(0, 12)}.js`;
  const libCode = [lib('react/umd/react.production.min.js'), lib('react-dom/umd/react-dom.production.min.js'), lib('three/build/three.min.js'),
    lib('three/examples/js/loaders/GLTFLoader.js'), lib('three/examples/js/utils/SkeletonUtils.js')].join('\n;\n');
  const nLib = _nome('lib', libCode), nApp = _nome('app', compiled);
  /* [giro 3039 · PO-3266, Antonio 26/12 «spingi sulle ottimizzazioni»] IL CODICE DELLE SCENE 3D ARRIVA DOPO LA HOME. Misurato (sonda
     prima-apertura, 400 KB/s, CPU 4x, telefono vergine): la Home aspettava 9,7 s, di cui ~9 per scaricare app.js (2,99 MB sul filo); i
     frammenti src/12, src/15 e src/16 (campo 3D, partita, scene) pesano 1,68 MB e alla Home non servono. Qui il gioco esce in due file:
     app1 (tutto il resto + le 400 dichiarazioni di 12/15/16 che il resto usa, trovate per chiusura dei nomi) e app2 (il resto di 12/15/16).
     I soli componenti di app2 nominati da app1 (LiveMatch, le scene) passano da __pz2(nome): se app2 c'e' gia' e' il componente vero,
     altrimenti un involucro che mostra l'attesa delle scene (AttesaScena1175a) e si ridisegna quando app2 arriva. app1 chiede app2 alla
     fine (script dinamico, non in gara con app1); se la rete cade riprova. Rosso/ritirata: CPM_NO_G3039=1 (un file solo, come prima). */
  const _sp3039 = process.env.CPM_NO_G3039 ? null : _spezza3039(jsx, compiled);
  const gTag = '<script>\n' + compiled + '\n</script>';
  if (htmlOut.split(inlined).length !== 2 || htmlOut.split(gTag).length !== 2) { console.error('FATAL [1070]: blocchi da esternare non trovati una volta sola'); process.exit(3); }
  /* [giro 1572 · PO-1799] lo script delle librerie (834 KB) stava nella testa della pagina, PRIMA della schermata di caricamento: il
     browser non disegna nulla finche' non l'ha scaricato ed eseguito. MISURATO (rete 1,6 Mbit/s + CPU 4x, telefono vergine): 9 s di
     pagina vuota prima del logo. Ora nella testa resta solo l'annuncio dello scaricamento (preload: parte subito, in parallelo) e lo
     script si esegue subito prima di quello del gioco, dopo la schermata di caricamento; l'ordine librerie -> gioco non cambia.
     Rosso CPM_NO_G1572=1 = posizione di prima. */
  if (process.env.CPM_NO_G1572) htmlOut = htmlOut.replace(gTag, () => `<script src="./${nApp}"></script>`).replace(inlined, () => `<!-- [giro 1070] librerie in ${nLib} (offline, niente CDN). JSX precompilato in ${nApp}. -->\n<script src="./${nLib}"></script>`);
  else htmlOut = htmlOut.replace(gTag, () => `<script src="./${nLib}"></script>\n<script src="./${nApp}"></script>`).replace(inlined, () => `<!-- [giro 1070] librerie in ${nLib} (offline, niente CDN). JSX precompilato in ${nApp}. [giro 1572] eseguite dopo la schermata di caricamento. -->\n<link rel="preload" as="script" href="./${nLib}">\n<link rel="preload" as="script" href="./${nApp}">`);
  if (_sp3039) {
    const nB = _nome('app2', _sp3039.b), aCode = _sp3039.a.replace('__APP2_3039__', nB), nA = _nome('app1', aCode);
    if (htmlOut.split(nApp).length !== 4) { console.error('FATAL [3039]: il nome del gioco non compare tre volte nella pagina'); process.exit(3); }
    htmlOut = htmlOut.split(nApp).join(nA);
    _esterni1070.push([nLib, libCode], [nA, aCode], [nB, _sp3039.b]);
    console.log(`[3039] gioco in due file: ${nA} (prima della Home) + ${nB} (dopo) · ${_sp3039.info}`);
  } else
  _esterni1070.push([nLib, libCode], [nApp, compiled]);
}
/* [giro 3040 · PO-3267, Antonio 26/12 «spingi sulle ottimizzazioni»] I CARATTERI IN FILE A PARTE, CHE RESTANO SUL TELEFONO. I sette caratteri
   (Barlow, Barlow Condensed, KWScript) stavano dentro la pagina in base64: 236 KB di testo (177 KB veri) riscaricati e riletti a OGNI
   apertura, perche' la pagina passa sempre dalla rete per essere l'ultima versione. Qui, solo nel sito, ogni carattere diventa
   font-<impronta>.woff2 (nome che cambia col contenuto, quindi il service worker lo tiene come app e lib) con un preload in testa: stessi
   caratteri, stessa resa. Misurato sulla sonda della prima apertura: pagina 276 -> 40 KB, riaperture 1,2/1,2/0,9/0,7 -> 0,9/0,9/0,7/0,7 s.
   Ritirata CPM_NO_G3040=1. Guardiano caratteri-3040. */
if (WEB && !process.env.CPM_NO_G3040) {
  const _cr3040 = await import('node:crypto'); const _pre3040 = []; let _b3040 = 0;
  htmlOut = htmlOut.replace(/@font-face\{font-family:'([^']+)';([^}]*?)src:url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g, (m, fam, mid, b64) => {
    const buf = Buffer.from(b64, 'base64'); const nm = `font-${_cr3040.createHash('sha256').update(buf).digest('hex').slice(0, 12)}.woff2`;
    _esterni1070.push([nm, buf]); _pre3040.push(nm); _b3040 += buf.length;
    return `@font-face{font-family:'${fam}';${mid}src:url(./${nm})${process.env.CPM_ROSSO_2996 ? " format('woff2')" : ''}`;/* [giro 2996] il sorgente ha gia' il suo format('woff2') dopo l'indirizzo: scriverne un secondo rendeva la regola non valida e il browser buttava via tutti e sette i caratteri (misurato sul sito 759-780: document.fonts vuoto, testi e «Elite» nel carattere di sistema). Rosso CPM_ROSSO_2996=1 */
  });
  if (_pre3040.length) {
    const _l3040 = _pre3040.map(x => `<link rel="preload" as="font" type="font/woff2" crossorigin href="./${x}">`).join('\n') + '\n';
    const _at = htmlOut.indexOf('<link rel="preload" as="script"'), _h = htmlOut.indexOf('</head>');
    const _dove = _at >= 0 ? _at : _h; if (_dove < 0) { console.error('FATAL [3040]: niente </head> per il preload dei caratteri'); process.exit(4); }
    htmlOut = htmlOut.slice(0, _dove) + _l3040 + htmlOut.slice(_dove);
    console.log(`[3040] caratteri in file a parte: ${_pre3040.length} file, ${(_b3040 / 1024) | 0} KB`);
  }
}
fs.writeFileSync(path.join(DIST, 'index.html'), htmlOut);
for (const [n, c] of _esterni1070) fs.writeFileSync(path.join(DIST, n), c);
if (_esterni1070.length) console.log(`[1070] file esterni: ${_esterni1070.map(([n, c]) => `${n} ${(Buffer.byteLength(c) / 1024) | 0}KB`).join(' · ')} · pagina ${(Buffer.byteLength(htmlOut) / 1024) | 0}KB`);
const assetsSrc = path.join(ROOT, 'assets');
/* [giro 39 — PO-171] il CH38 vero (footballer*.glb + anim-*.glb in radice di assets/, 11,3 MB) non lo carica piu' nessuna scena:
   resta nel repo per i varchi di prova (__CPM_NO_CH38_PREFETCH, __CPM_SETBODY907) ma non entra nel pacchetto store.
   CPM_DIST_CON_CH38=1 lo rimette. Il corpo «regular» (korward-regular-*) resta: la partita lo monta ancora. */
const CON_CH38 = !!process.env.CPM_DIST_CON_CH38;
const _ch38Dist = /[\\/]assets[\\/](footballer[a-z-]*\.glb|anim-[a-z-]+\.glb)$/;
let _ch38Esclusi = 0;
/* [giro 116 — PO-322] file che il gioco NON referenzia: fuori dal pacchetto store.
   (a) assets/source/ = sorgenti d'autore (originali CGTrader tutti tolti il 13/11: FBX/OBJ/TEXTURES.zip col giro 184, .blend e CHARACTER.glb su decisione PO) — nessuna riga di src/ li apre,
       solo gli script Python di tools/ (render offline); distribuirli in un AAB e' anche un rischio di licenza.
   (b) README.md dentro assets/ (documentazione).
   (c) elenco ESPLICITO di file di assets/ il cui nome non compare in nessun sorgente (src/, CARRIER-MANAGER-AV.html, sw.js): misurato con
       grep del nome; i file a nome COSTRUITO a runtime (portraits/, avatar-N, anim-*, hair-colors/, korward-regular-*) restano TUTTI.
   CPM_DIST_CON_SORGENTI=1 rimette tutto. Dopo la copia, controllo: ogni './assets/...' letterale della pagina deve esistere nella dist. */
const CON_SORGENTI = !!process.env.CPM_DIST_CON_SORGENTI;
const _srcDist = /[\\/]assets[\\/]source([\\/]|$)|[\\/]assets[\\/].*README\.md$|[\\/]assets[\\/](hyper-casual-korward-(animated|football|football-(black|brown|red))\.glb|cgtrader-review-lod[12]\.glb|cgtrader-unreal-axis-[a-z-]+\.glb|cgtrader-ajax-shirt-review\.png|hero-highlight-portrait-v1\.(png|webp))$/;   /* [giro 180c] clip Rohr: fuori finche' il gioco non le carica (decisione madre 180b §6.4) · [giro 240 PO-499, decisione PO «Posa ora, clip nella 197»] ORA IL GIOCO LE CARICA (saluto della serata di presentazione, src/16 _salutoClip240): assets/cgtrader-clip-rohr.glb ENTRA nel pacchetto. Licenza registrata in docs/governo/CREDITI-fonti.md; gli ORIGINALI Rohr restano fuori (riga _origDist qui sotto) */
let _srcEsclusi = 0;
/* [giro 184 — PO-374, decisione PO 12/11 «Toglierli dal repo»] gli ORIGINALI dei pacchetti di terzi (CGTrader, Mixamo, Anderson
   Rohr: FBX, OBJ/MTL, BVH, uasset, zip/7z/rar, cartella originals/, nomi *_ue5/*_iclone) non entrano MAI nel pacchetto, nemmeno con
   CPM_DIST_CON_SORGENTI=1: la licenza ne vieta la ridistribuzione. Gli originali CGTrader sono stati tolti dal repo il 13/11
   (restano nella storia git, nessun force push); questa riga e' la rete se un file del genere ricomparisse. Guardiano licenze-184. */
const _origDist = /[\\/]originals([\\/]|$)|\.(fbx|obj|mtl|bvh|uasset|zip|7z|rar)$/i;
const _origNome = /(_ue5|_iclone)\.[a-z0-9]+$/i;
let _origEsclusi = 0;
const _sz = s => { const st = fs.statSync(s); if (!st.isDirectory()) return st.size; let t = 0; for (const f of fs.readdirSync(s)) t += _sz(path.join(s, f)); return t; };
if (fs.existsSync(assetsSrc)) fs.cpSync(assetsSrc, path.join(DIST, 'assets'), { recursive: true,
  filter: s => {
    if (_origDist.test(s) || _origNome.test(s)) { _origEsclusi += _sz(s); return false; }   /* [giro 184] mai, nemmeno con CPM_DIST_CON_SORGENTI */
    if (!CON_CH38 && _ch38Dist.test(s)) { _ch38Esclusi += fs.statSync(s).size; return false; }
    if (!CON_SORGENTI && _srcDist.test(s)) { _srcEsclusi += _sz(s); return false; }
    return true; } });
console.log(`CH38 escluso dal pacchetto: ${(_ch38Esclusi / 1048576).toFixed(2)} MB${CON_CH38 ? ' (CPM_DIST_CON_CH38: incluso)' : ''}`);
if (_origEsclusi) console.log(`Originali di pacchetti di terzi esclusi: ${(_origEsclusi / 1048576).toFixed(2)} MB (sempre)`);
console.log(`Sorgenti/non referenziati esclusi: ${(_srcEsclusi / 1048576).toFixed(2)} MB${CON_SORGENTI ? ' (CPM_DIST_CON_SORGENTI: inclusi)' : ''}`);
{ const miss = new Set(); for (const m of html.matchAll(/['"`]\.\/(assets\/[A-Za-z0-9_./-]+\.(?:glb|png|webp|jpg|jpeg|json|wav|mp3|ogg|js))['"`]/g)) if (!fs.existsSync(path.join(DIST, m[1])) && (CON_CH38 || !_ch38Dist.test('/' + m[1]))) miss.add(m[1]); /* CH38 e' escluso di proposito (giro 39) */
  if (miss.size) { console.error('FATAL: file referenziati dalla pagina ma assenti dalla dist:\n  ' + [...miss].join('\n  ')); process.exit(3); } }
/* [7.310.1] la dist copiava SOLO sw.js: manifest e icone PWA restavano fuori, e la pagina — che le
   referenzia con <link rel="manifest"> e <link rel="icon"> — chiedeva `icon-192.png` a ogni avvio
   ottenendo un 404 (misurato con validate-dist: unico errore di console della build offline).
   Nella WebView Capacitor e' una richiesta fallita a ogni lancio; se la dist viene servita come PWA
   e' proprio l'installabilita' a saltare, perche' il manifest non c'e'. */
for (const f of ['sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) { const s = path.join(ROOT, f); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(DIST, f)); }

/* [giro 1552 PO-1779] I MODELLI 3D DEL SITO VIAGGIANO COMPRESSI. MISURATO (sonda di prima apertura: dist-web servita in HTTP/2 come il
   sito, banda condivisa 400 KB/s, latenza 150 ms, processore x4, cache vuota): un tester nuovo arriva al calcio d'inizio del provino a
   ~77 s dall'apertura dopo 22,9 MB, e il sito vero (korward-elite.pages.dev, letto il 23/12) serve i .glb come model/gltf-binary SENZA
   compressione. Gli stessi file in gzip pesano il 28-71% (corpo regular 2,2 -> 0,63 MB, lod1 3,7 -> 2,1). Qui, solo per il sito, accanto
   a ogni .glb che scende almeno del 10% si scrive <file>.glb.gz e la pagina riceve l'elenco (window.__CPM_GZ1552): loadGLB (src/11)
   scarica il .gz e lo apre con DecompressionStream nel browser. Byte del modello identici (controllo qui sotto), quindi grafica identica.
   Il .glb resta: ripiego se il .gz manca o il browser non decomprime, e copia gia' in cache di chi ha il gioco. Ritirata CPM_NO_GZ1552=1
   (build) o window.__CPM_NO_G1552 (pagina). Guardiano npm run gz-1552. */
if (WEB && !BABEL_BROWSER && !process.env.CPM_NO_GZ1552) {
  const _zlib = await import('node:zlib'); const _gz = []; let _a = 0, _b = 0;
  const _giro = d => { for (const f of fs.readdirSync(d)) { const q = path.join(d, f); if (fs.statSync(q).isDirectory()) _giro(q); else if (/\.glb$/i.test(f)) {
    const raw = fs.readFileSync(q), z = _zlib.gzipSync(raw, { level: 9 });
    if (z.length > raw.length * 0.9) continue;
    if (!_zlib.gunzipSync(z).equals(raw)) { console.error('FATAL [1552]: gzip non reversibile su ' + q); process.exit(3); }
    fs.writeFileSync(q + '.gz', z); _a += raw.length; _b += z.length; _gz.push('./' + path.relative(DIST, q).split(path.sep).join('/')); } } };
  _giro(path.join(DIST, 'assets')); _gz.sort();
  const _ip = path.join(DIST, 'index.html'); let _h = fs.readFileSync(_ip, 'utf8');
  const _tag = `<script>window.__CPM_GZ1552=${JSON.stringify(_gz)};</script>\n`;
  const _at = _h.indexOf('<script src="./lib-') >= 0 ? _h.indexOf('<script src="./lib-') : _h.indexOf('</head>');
  if (_at < 0) { console.error('FATAL [1552]: punto della pagina per l\'elenco non trovato'); process.exit(3); }
  _h = _h.slice(0, _at) + _tag + _h.slice(_at); fs.writeFileSync(_ip, _h);
  console.log(`[1552] modelli compressi: ${_gz.length} file · ${(_a / 1048576).toFixed(1)} -> ${(_b / 1048576).toFixed(1)} MB`);
}

/* [giro 3638 PO-3865] L'ELENCO DELLE IMPRONTE: impronte.json = file di assets/ -> prime 8 cifre dello sha256 del contenuto. Il service worker
   (sw.js, porta3638) lo confronta con quello della versione di prima: dopo un aggiornamento tornano in rete solo i file cambiati. */
if (WEB && !BABEL_BROWSER) {
  const { createHash } = await import('node:crypto'), _im = {}, _ass = path.join(DIST, 'assets');
  const _passa = d => { for (const f of fs.readdirSync(d).sort()) { const q = path.join(d, f); if (fs.statSync(q).isDirectory()) _passa(q); else _im[path.relative(DIST, q).split(path.sep).join('/')] = createHash('sha256').update(fs.readFileSync(q)).digest('hex').slice(0, 8); } };
  if (fs.existsSync(_ass)) _passa(_ass);
  fs.writeFileSync(path.join(DIST, 'impronte.json'), JSON.stringify(_im));
  console.log(`[3638] impronte.json: ${Object.keys(_im).length} file`);
}

/* [giro 923 PO-636] AVVISO DI AGGIORNAMENTO: il sito pubblica accanto alla pagina un file minuscolo con la versione di questa build.
   La pagina gia' aperta lo rilegge (senza cache) e, se e' piu' nuova della sua, offre «Aggiorna». Solo la build WEB (lo store
   si aggiorna da Play, e li' non c'e' un sito da rileggere). La versione e' quella scritta nel sorgente: nessun secondo posto da tenere allineato. */
if (WEB && !BABEL_BROWSER) {
  const _v923 = (fs.readFileSync(path.join(ROOT, 'CARRIER-MANAGER-AV.html'), 'utf8').match(/const GAME_VERSION="([0-9.]+)"/) || [])[1];
  if (!_v923) { console.error('FATAL: GAME_VERSION non trovata, impossibile scrivere version.json'); process.exit(3); }
  fs.writeFileSync(path.join(DIST, 'version.json'), JSON.stringify({ versione: _v923 }) + '\n');
}

const outKB = (Buffer.byteLength(html) / 1024) | 0;
const hasCDN = /https?:\/\/(cdnjs|cdn\.jsdelivr)/.test(html);
const hasBabelTag = html.includes('type="text/babel"');
console.log(`\n=== BUILD DIST ===`);
console.log(`sorgente ${srcKB}KB → dist/index.html ${outKB}KB · assets copiati: ${fs.existsSync(path.join(DIST, 'assets'))} · manifest+icone: ${['manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'].every(f => fs.existsSync(path.join(DIST, f)))}`);
console.log(`CDN residue: ${hasCDN ? '❌ ANCORA PRESENTI' : '✅ nessuna'} · Babel-in-browser: ${hasBabelTag ? '❌ ancora presente' : '✅ rimosso (JSX precompilato)'}`);
console.log(`tempo ${((Date.now() - t0) / 1000).toFixed(1)}s`);
if (hasCDN || (hasBabelTag && !BABEL_BROWSER)) process.exit(2);
if (BABEL_BROWSER) { console.log('⚠️ dist-web-babel: Babel nel browser (solo ritirata/prova del rosso, NON da pubblicare)'); process.exit(0); }
console.log('✅ dist offline pronta per il packaging (1.3 Capacitor)');
