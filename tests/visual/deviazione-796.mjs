#!/usr/bin/env node
/* [giro 796 · PO-1039] GUARDIANO «la deviazione del tiro la decide il motore, il 3D la mostra» — `npm run deviazione-796`.
   MISURATO (giro 784, riproduci-175 braccio C): «Collaudo Salienti» coi corpi accesi diverge al 65' (voce 201: `angolo642` contro
   `rip202`), 2 su 2: la deviazione del giro 628 la decideva il corpo 3D del difensore (src/12 `_arma628`, dalle posizioni di scena) e il
   live ne faceva una ripresa del motore (src/15 onDev642 → chiedi.angolo / lato di riprendi). Coi corpi spenti non c'era. Ora la decide
   il motore (src/14 `tiroEroe` → `dev796`, dalle sue posizioni, senza dado), il live la passa al 3D (`hlDev796`) e ignora il tocco 3D.
   A. STATICO: il motore decide (dev796 in tiroEroe), il live ignora il tocco 3D e passa hlDev796, il 3D non chiama onDev642 col motore.
   B. PARTITE (carriera vera, ?cpmtest, pilota seedato 7300, 2×, fino al 70', 3D provocato a deviare: vedi `base`): «Collaudo Salienti»
      coi corpi SPENTI e coi corpi ACCESI. VERDE: libro mastro identico fino al 68', almeno una deviazione decisa dal motore (testimone
      __CPM_DEV796) e le deviazioni dichiarate dal gioco (__CPM_D642: cronaca, riquadro, angolo) uguali nelle due partite.
      ROSSO (`__CPM_NO_G796` = decide il 3D, come prima): libro mastro o deviazioni dichiarate diversi fra corpi spenti e accesi.
   «Non giudicato» (pagina che non monta, partita non arrivata al 70', meno di 3 scene, errori) = rosso.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node deviazione-796.mjs · CPM_G796_SOLO=verde|rosso (esce 1: non e' un esito)
        CPM_NO_G796=1 legge il testo senza la regola (A cade). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { apriCarriera166, apriPrompt166, gioca166, seq166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROOT = path.resolve(QUI, '../..');
const NOME = process.env.CPM_G796_NOME || 'Collaudo Salienti', FERMA = 70, CONFR = 68;

/* ---------------- A. statico ---------------- */
const leggi = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8');
let s12 = leggi('12-three-match-view.jsx'), s14 = leggi('14-motore-possesso.jsx'), s15 = leggi('15-live-match.jsx');
if (process.env.CPM_NO_G796 === '1') s14 = s14.replace('const _d796=dev796(es,to);', 'const _d796=null;');
const st = []; const ok = (n, c, i) => st.push({ n, ok: !!c, i: i || '' });
ok('A1 il motore decide la deviazione nel tiro dell\'eroe (posizioni del motore, nessun dado)',
  /const _d796=dev796\(es,to\);E\('tiro',Object\.assign\(\{chi:chi\(H\)[^;]*_d796\?\{dev:_d796\}:null/.test(s14) && /const dev796=\(es,to\)=>\{[\s\S]{200,2500}?\}catch\(_e796\)\{return null;\}\};/.test(s14) && !/const dev796=[\s\S]{0,2500}?rnd\(\)[\s\S]{0,400}?catch\(_e796\)/.test(s14) && /const O=\(d\.eroe796&&/.test(s14) && /,eroe796:\(pPos&&pPos\.x!=null/.test(s15));
ok('A2 il live prende la decisione dal motore, la passa al 3D e ignora il tocco del 3D',
  /_d=_e\.dev\|\|null;/.test(s15) && /mot796:1,ii:_m796\.dev\.chi\.i/.test(s15) && /if\(!o\.mot796&&mot796Ref\.current&&/.test(s15) && /hlDev796=\{dev796\}/.test(s15));
ok('A3 il 3D mostra il difensore del motore e non chiama onDev642 quando decide il motore',
  /if\(M796\)\{if\(M796\.ii==null\)\{rec\(\{no:'motore'\}\);return;\}/.test(s12) && /typeof P\.onDev642==='function'&&!\(P\.hlDev796&&/.test(s12));

/* ---------------- B. partite ---------------- */
async function partita(init, glb, k, nome = NOME) {
  const A = await apriCarriera166({ init, nome, vel: '2', glb, reseed: 1000 + 77 * k });
  let r = { ev: [] };
  try {
    if (!A.W) throw new Error('nessuna settimana con giornata di lega');
    await apriPrompt166(A.page);
    r = await gioca166(A.page, 'intera', { seme: 7300, tetto: glb ? 900000 : 480000, fermaAlMinuto: FERMA });
    r.w = await A.page.evaluate(() => window.__CPM_DEV796 || []).catch(() => []);
    r.v = await A.page.evaluate(() => (window.__CPM_DEV628 || []).map(x => x.no ? { k: x.k, no: x.no } : { k: x.k, kind: x.kind, fd: x.fd, mot: x.mot796, altro: !!x.altro796 })).catch(() => []);
    r.d642 = await A.page.evaluate(() => (window.__CPM_D642 || []).map(x => `${x.min}' ${x.es} ${x.nm}${x.ang ? ' angolo' : ''}`)).catch(() => []);
  } catch (e) { r.note = ['flusso: ' + String(e.message).slice(0, 140)]; }
  const errs = A.errs.slice(0, 3); await A.b.close(); A.srv.close();
  return { glb, v: r.v || [], d642: r.d642 || [], minMax: r.minMax || 0, scene: r.scene || 0, seq: seq166(r.ev || []), w: r.w || [], errs, note: r.note || [] };
}
const fino = x => { const j = x.findIndex(e => (e.min | 0) > CONFR); return j < 0 ? x : x.slice(0, j); };
const diff = (a, b) => { const A = fino(a), B = fino(b); for (let i = 0; i < Math.max(A.length, B.length); i++) if (JSON.stringify(A[i]) !== JSON.stringify(B[i])) return { i, a: A[i] || null, b: B[i] || null }; return null; };
const devM = p => p.w.filter(x => x.dev && (x.min | 0) <= CONFR).map(x => `${x.min}' ${x.es} ${x.dev.nome}`);
async function braccio(rosso, nome = NOME) {
  /* PROVOCATO, in entrambi i bracci: __CPM_DEV642_LARGO (solo collaudo, giro 642: chi sta sulla linea arriva comunque) e __CPM_NO_G757
     (niente tetto del piede): il 3D VORREBBE deviare ogni tiro che ha un avversario davanti. Misurato (sonda, rosso, corpi accesi): senza i due
     ganci il 3D non arriva mai entro il 70' («lontano»), con i due ganci devia al 54' (palo) e al 74' (gol). Nel verde non cambia la partita:
     decide il motore, il 3D sceglie solo quale corpo la mostra. __CPM_DEV628: testimone del 3D. */
  /* [giro 3366] e il motore guarda una fascia piu' larga (gancio solo collaudo del giro 804, uguale nei tre bracci): in 70 minuti di «Collaudo Salienti» non deviava piu' niente e il verde non era giudicato */
  const base = Object.assign({ __CPM_DEV804_LARGO: 6, __CPM_DEV642_LARGO: true, __CPM_NO_G757: true, __CPM_DEV628: [], __CPM_REALWAIT: true }, process.env.CPM_NO_DTALT1127 ? {} : { __CPM_DTALT503: true }, rosso ? { __CPM_NO_G796: true } : {});
  const P = await Promise.all([partita(base, false, 0, nome), partita(base, true, 1, nome)]);
  const giud = P.every(p => p.minMax >= FERMA && p.scene >= 3 && p.seq.length >= 100 && p.errs.length === 0);
  const dic = P.map(p => p.d642.filter(t => (parseInt(t) | 0) <= CONFR));/* le deviazioni che il GIOCO dichiara (cronaca, riquadro, ripresa) */
  return { nome, P, giud, d: diff(P[0].seq, P[1].seq), dev: P.map(devM), dic, dicUguali: JSON.stringify(dic[0]) === JSON.stringify(dic[1]), ign: P[1].w.filter(x => x.ignorata3d).length };
}
const SOLO = process.env.CPM_G796_SOLO || '';
/* [giro 1127] il rosso su «Collaudo Salienti» poggiava su UNA deviazione decisa dal 3D (54', palo): sul runner non e' arrivata e il guardiano
   e' uscito cieco. Il braccio rosso gioca anche «Collaudo Deviazioni» (sul banco: 2 deviazioni del 3D, libro mastro diverso al 40') e cade
   se cade in almeno una delle due. Il verde resta su «Collaudo Salienti» (la sola con una deviazione decisa dal motore entro il 68'; su
   «Collaudo Deviazioni» il verde e' identico, senza deviazioni). */
/* [giro 1127] e i bracci girano col dt di scena alterno __CPM_DTALT503 (1/60 · 0,1, come un runner conteso, uguale su ogni macchina):
   con 6 pagine in parallelo e il dt reale la deviazione del 3D su «Collaudo Deviazioni» non arrivava. Ritirata CPM_NO_DTALT1127=1. */
const NOME_R2 = process.env.CPM_G796_NOME_R2 || 'Collaudo Deviazioni';
const [V, R, R2] = await Promise.all([SOLO === 'rosso' ? null : braccio(false), SOLO === 'verde' ? null : braccio(true), SOLO === 'verde' ? null : braccio(true, NOME_R2)]);
const riga = b => b.P.map(p => `${p.glb ? 'corpi accesi' : 'corpi spenti'} ${p.seq.length}v ${p.minMax}' ${p.scene}sc${p.errs.length ? ' errori ' + p.errs.join(' ') : ''}${p.note.length ? ' ' + p.note.join(' ') : ''}`).join(' · ') +
  (b.d ? ` · prima differenza alla voce ${b.d.i}: ${JSON.stringify(b.d.a).slice(0, 110)} ≠ ${JSON.stringify(b.d.b).slice(0, 110)}` : ' · identiche');
console.log('A. STATICO'); for (const x of st) console.log(`  ${x.ok ? '✓' : '✗'} ${x.n}${x.i ? ' — ' + x.i : ''}`);
if (V) console.log(`B. VERDE — «${NOME}» 2×, corpi spenti e accesi (fino al ${CONFR}')\n  ${riga(V)}\n  deviazioni del motore: spenti ${JSON.stringify(V.dev[0])} · accesi ${JSON.stringify(V.dev[1])} · tocchi 3D ignorati ${V.ign} · mostrate dal 3D (corpi accesi) ${JSON.stringify(V.P[1].v)}`);
if (V) console.log(`  deviazioni dichiarate dal gioco: spenti ${JSON.stringify(V.dic[0])} · accesi ${JSON.stringify(V.dic[1])}`);
for (const X of [R, R2]) if (X) console.log(`B. ROSSO (__CPM_NO_G796) — «${X.nome}»\n  ${riga(X)}\n  deviazioni dichiarate dal gioco: spenti ${JSON.stringify(X.dic[0])} · accesi ${JSON.stringify(X.dic[1])}`);
const statico = st.every(x => x.ok);
const passaVerde = !!V && statico && V.giud && !V.d && V.dev[0].length >= 1 && JSON.stringify(V.dev[0]) === JSON.stringify(V.dev[1]) && V.dicUguali && V.dic[0].length >= 1;
const cade = X => !!X && X.giud && (!!X.d || !X.dicUguali); const cadeRosso = cade(R) || cade(R2);
const esito = b => b ? (b.giud ? (b.d ? 'libro mastro diverso alla voce ' + b.d.i : 'libro mastro identico') + (b.dicUguali ? ', deviazioni uguali' : ', deviazioni DIVERSE') : 'NON GIUDICATO') : '—';
console.log(`MISURA — verde: ${esito(V)} · rosso: ${esito(R)} · rosso «${NOME_R2}»: ${esito(R2)}`);
console.log(`VERDE: ${passaVerde ? 'PASSA' : 'NON PASSA'}`);
console.log(`ROSSO: ${cadeRosso ? 'CADE (come deve): se decide il 3D la partita coi corpi accesi e\' un\'altra' : 'NON CADE come deve — il guardiano e\' cieco'}`);
process.exit(passaVerde && cadeRosso ? 0 : 1);
