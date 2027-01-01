#!/usr/bin/env node
/* [giro 4150 · PO-4377] GUARDIANO lingua-pronta-4150 — in inglese il dizionario si prepara in fretta e senza cambiare una parola.
   A ogni avvio in inglese il motore (tools/lingua/motore.js) preparava 22 mila voci con le espressioni regolari e ricavava da capo le parole
   solo italiane: ~240 ms sul banco, piu' di un secondo su un telefono lento, prima di qualunque schermata. Ora guarda segno per segno e le
   parole arrivano dalla build. Qui (node, nessun cronometro, circa 2 s):
     A le parole solo italiane scritte da tools/lingua-build.mjs sono le stesse che il motore ricaverebbe da solo (motore senza __CPM_ITA);
     B tabelle del motore uguali a quelle calcolate con le espressioni regolari di prima (bordi delle frasi e parola chiave dei modelli);
     C il motore non ricalcola le parole solo italiane: con __CPM_ITA vuoto la tabella resta vuota.
   ROSSO (CPM_ROSSO=1): una parola in meno nella build e un bordo sbagliato nel motore: A e B devono cadere.   Uso: npm run lingua-pronta-4150 */
import fs from 'node:fs';
import vm from 'node:vm';
const ROSSO = process.env.CPM_ROSSO === '1', F = fs.readFileSync(new URL('../../assets/lingua/en.js', import.meta.url), 'utf8');
let giu = 0; const ok = (c, m) => { if (!c) giu++; console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const taglio = F.indexOf('  /* canvas */'), nPar = F.indexOf('window.__CPM_ITA='), iMot = F.indexOf('/* LINGUA INGLESE');
if (taglio < 0 || nPar < 0 || iMot < 0) { console.log('✗ NON GIUDICATO: en.js non ha la forma attesa'); process.exit(1); }
let corpo = F.slice(iMot, taglio) + ';W.TAB={NO:NO,IDX:IDX,GEN:GEN,ITA:ITA,voci:voci,nucleo:nucleo};})();';
if (ROSSO) corpo = corpo.replace("s[i]!=='{'&&!segno(s,i)", '!segno(s,i)');
const carica = ita => { const w = {}; w.window = w; vm.createContext(w); vm.runInContext(F.slice(0, nPar), w); w.__CPM_ITA = ita; vm.runInContext(corpo, w); return w; };
let build = JSON.parse(/window\.__CPM_ITA=("[^"]*")/.exec(F)[1]); if (ROSSO) build = build.replace(/^\S+ /, '');
const w = carica(build), T = w.TAB, solo = Object.keys(carica(undefined).TAB.ITA), dalla = Object.keys(T.ITA);
ok(solo.length > 1000 && solo.length === dalla.length && solo.every(x => T.ITA[x]), `A parole solo italiane: ${dalla.length} dalla build, ${solo.length} ricavate dal motore`);
const CORE = /^([^\p{L}\p{N}{]*)([\s\S]*?)([^\p{L}\p{N}}]*)$/u, prima = s => s.length < 4000 ? [...CORE.exec(s)].slice(1) : ['', s, ''];
let bordi = 0, modelli = 0, n = 0, nm = 0; const S = new Set(['', '{', '}', '}a{', '} {', '😀', '😀a😀', '…\n{0}!']); for (const [k, v] of Object.entries(w.__CPM_EN)) { S.add(k); S.add(v); S.add(' ⚽ ' + k + ' !…'); }
for (const s of S) { n++; if (JSON.stringify(prima(s)) !== JSON.stringify(T.nucleo(s))) bordi++; }
const chiave = new Map(); for (const q of Object.keys(T.IDX)) for (const o of T.IDX[q]) chiave.set(o, q); for (const o of T.GEN) chiave.set(o, '');
for (const [o, q] of chiave) { nm++; let best = '', c = 0; const pz = o.k.replace(/\{(\w+)\}/g, '\0').split('\0');
  pz.forEach((p, i) => { c += (p.match(/\p{L}/gu) || []).length; const ws = p.match(/[\p{L}\p{N}]+/gu) || []; ws.forEach((x, j) => {
    if (j === 0 && i > 0 && /^[\p{L}\p{N}]/u.test(p)) return; if (j === ws.length - 1 && i < pz.length - 1 && /[\p{L}\p{N}]$/u.test(p)) return; if (x.length > best.length) best = x; }); });
  if (best.toLowerCase() !== q || c !== o.n) modelli++; }
ok(n > 20000 && nm > 3000 && !bordi && !modelli, `B bordi diversi ${bordi} su ${n} frasi · modelli diversi ${modelli} su ${nm}`);
ok(Object.keys(carica(' ').TAB.ITA).filter(Boolean).length === 0, 'C il motore usa le parole della build e non le ricalcola');
if (ROSSO) { const bene = giu >= 2; console.log(bene ? '✅ prova del rosso: il controllo cade' : '❌ il rosso non morde'); process.exit(bene ? 0 : 1); }
console.log(giu ? '❌ lingua-pronta-4150' : '✅ lingua-pronta-4150'); process.exit(giu ? 1 : 0);
