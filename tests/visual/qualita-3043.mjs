#!/usr/bin/env node
/* [giro 3043 · PO-3270] Guardiano: LA QUALITA' TORNA SU. La regola di src/11 (giri 1632, 1955, 3043) gira in node, senza browser, su telefoni
   simulati per 40 partite di fila (6 highlight da 8 s l'una); la memoria del telefono (localStorage) resta fra le partite. La caduta del
   pubblico 3D (giro 499, src/12: due finestre di 5 s sotto 22 fps) e' riprodotta qui con le stesse due righe di memoria.
   A: telefono da 34 fps con UNA partita storta (15 fps): scende, e dopo una partita buona torna pieno, pubblico compreso; poi non cambia piu'.
   B: telefono sempre lento (16 pieno, 21 ridotto): scende una volta e non riprova mai.
   C: telefono a cavallo (21 pieno, 36 ridotto): riprova, ma sempre piu' di rado: al massimo 5 volte in 40 partite.
   D: mai un cambio di qualita' o di pubblico a partita iniziata dovuto alla risalita. E: telefono buono (34): nessun cambio.
   ROSSO window.__CPM_NO_G3043: nel caso A il telefono resta ridotto per sempre. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const src = fs.readFileSync(fileURLToPath(new URL('../../src/11-ui-kit-highlight.jsx', import.meta.url)), 'utf8');
const src12 = fs.readFileSync(fileURLToPath(new URL('../../src/12-three-match-view.jsx', import.meta.url)), 'utf8');
const a = src.indexOf('const Q1632='), b = src.indexOf("(function(){try{if(typeof window==='undefined'||!window.location)return;const q=new URLSearchParams", a);
const fa = src.indexOf('const FPS_DECL499='), fb = src.indexOf('(function(){', fa);
if (a < 0 || b < 0 || fa < 0 || fb < 0) { console.log('❌ FAIL qualita-3043: regole non trovate in src/11'); process.exit(1); }
const codice = src.slice(fa, fb) + src.slice(a, b);
/* fps(partita) -> [piena, ridotta] */
function carriera(fps, n, rosso) {
  const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  globalThis.window = rosso ? { __CPM_NO_G3043: 1 } : {}; globalThis._CPM_TEST = false;
  let f = null, now = 0; const righe = [];
  for (let m = 0; m < n; m++) {
    if (m % 3 === 0) f = new Function(codice + ';return {Q1632,passo1632,inizio1632,formaFolla499,effetto1632,FPS_DECL499};')();/* ogni tre partite l'app si riapre */
    f.inizio1632(); let folla = f.formaFolla499().forma; const inizio = [f.Q1632.scena, folla]; let bassi = 0, fin = 0, fr = 0, t5 = 0, su = 0;
    for (let h = 0; h < 6; h++) { for (let t = 0; t < 8;) { const [p, r] = fps(m), lento = f.Q1632.scena === 'piena' || folla === '3d', dt = 1 / (lento ? p : r), era = f.Q1632.scena;
        now += dt * 1000; t += dt; fr++; t5 += dt; f.passo1632(now, 'hl_choose', m * 10 + h); if (era === 'ridotta' && f.Q1632.scena === 'piena') su++;
        if (t5 >= 5) { const v = fr / t5; fr = 0; t5 = 0; fin++; if (fin > 1 && folla === '3d') { bassi = v < f.FPS_DECL499 ? bassi + 1 : 0; if (bassi >= 2) { folla = 'sagome'; localStorage.setItem('cpm-folla-decl', '1'); } } } }
      now += 700; f.passo1632(now, 'playing', -1); }
    righe.push({ inizio: inizio.join('/'), fine: f.Q1632.scena + '/' + folla, su }); }
  return righe;
}
const PIENO = 'piena/3d', scese = R => R.filter(r => r.inizio === PIENO && r.fine !== PIENO).length;
const storta = m => m === 1 ? [15, 18] : [34, 40], V = [], ok = (c, t) => { console.log(`  ${c ? '✓' : '✗'} ${t}`); if (!c) V.push(t); };
const A = carriera(storta, 40), B = carriera(() => [16, 21], 40), C = carriera(() => [21, 36], 40), E = carriera(() => [34, 40], 40), R = carriera(storta, 40, true);
ok(A[1].fine !== PIENO && A[2].inizio !== PIENO && A[3].inizio === PIENO && A.slice(3).every(r => r.inizio === PIENO && r.fine === PIENO), `A una partita storta: ${A.slice(0, 5).map(r => r.inizio + '→' + r.fine).join(' · ')}`);
ok(scese(B) === 1 && B.slice(1).every(r => r.inizio === 'ridotta/sagome'), `B telefono lento: cadute ${scese(B)}, mai piu' pieno`);
ok(scese(C) >= 2 && scese(C) <= 6, `C telefono a cavallo: ${scese(C)} partite con una caduta su 40`);
ok([A, B, C, E].every(X => X.every(r => r.su === 0)), 'D nessuna risalita a partita iniziata');
ok(E.every(r => r.inizio === PIENO && r.fine === PIENO), 'E telefono buono: nessun cambio');
ok(/cpm-folla-decl','1'/.test(src12) && /inizio1632\(\)/.test(src12), 'src/12 scrive ancora la stessa memoria');
const rosso = R[39].inizio === 'ridotta/sagome'; console.log(`[rosso] dopo 38 partite buone: ${R[39].inizio} → ${rosso ? 'visto' : 'NON visto'}`);
console.log(!V.length && rosso ? '✅ PASS qualita-3043' : '❌ FAIL qualita-3043'); process.exit(!V.length && rosso ? 0 : 1);
