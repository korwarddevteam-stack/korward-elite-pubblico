#!/usr/bin/env node
/* [giro 1001 PO-1200 «nel tuffo sul tiro del compagno il portiere esce dalla linea di 2-3 u»] GUARDIANO: nel tuffo il corpo DISEGNATO del
   portiere resta sul piano da cui e' partito e segue il suo punto logico di lato. Gira misura-710 con le parate PROVOCATE (CPM_PARATA=1),
   CORPI ACCESI (a corpi spenti il difetto non esiste), schermo 412x915, semi 1234 e 99, col testimone __CPM_W1200 (fotogramma disegnato:
   punto logico, radice e bacino del portiere avversario durante il gesto). Per ogni tuffo:
     avanzata = quanto il bacino va verso il campo rispetto al primo fotogramma del gesto (u);
     deriva   = quanto il bacino si stacca di lato dal punto logico rispetto al primo fotogramma (u).
     verde: almeno 3 tuffi · avanzata <= 0,6 u e deriva <= 0,6 u in OGNI tuffo e in ogni fotogramma · nei fotogrammi con la parata stretta
            del giro 996 (peso >= 0,9) il bacino disegnato sta dentro il quadro (|ndc| <= 0,9);
     rosso (__CPM_NO_G1200, il gioco di prima): il bacino si stacca di lato di almeno 1,5 u in meta' dei tuffi (giro 3654).
   Misurato: vedi docs/sviluppo/RAPPORTO-giro1001.md.   Uso: node portiere-1200.mjs [CPM_ARMI=verde,rosso] */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(',');
const med = (v) => { v = v.slice().sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : null; };
const g = [];
for (const arm of ARMI) {
  const js = `/tmp/portiere-1200-${arm}-${process.pid}.json`;
  const env = { ...process.env, CPM_PARATA: '1', CPM_GLB: '1', CPM_W1200: '1', CPM_JSON: js, CPM_SEMI: process.env.CPM_SEMI || (arm === 'rosso' ? '1234,99' : '1234,99,2021'), CPM_FLAG: arm === 'rosso' ? '__CPM_NO_G1200,__CPM_NO_G1680'/* [giro 1680] col bacino fermato un braccio prima del pallone il difetto vecchio non si vede piu' da solo */ : '' };
  const r = spawnSync(process.execPath, [new URL('./misura-710.mjs', import.meta.url).pathname], { env, encoding: 'utf8', maxBuffer: 64 << 20 });
  let out = null; try { out = JSON.parse(fs.readFileSync(js, 'utf8')); fs.unlinkSync(js); } catch (e) {}
  if (!out) { g.push(arm + ': sonda senza dati (uscita ' + r.status + ') ' + String(r.stderr || '').slice(-300)); continue; }
  const AV = [], DR = [], FQ = []; let nq = 0;
  for (const o of out) for (const S of (o.G1200 || [])) {
    const f = S.f.filter(x => x[6] != null && x[7] != null && !(x[18] && !/^hl_/.test(x[18])));/* [giro 1683] fuori dalle scene il campo e' disegnato in 2D: il corpo 3D non si vede e non si giudica (il salto di 2 u del seme 1234 scena 5 cadeva in `playing`) */ if (f.length < 8) continue;
    const sg = f[0][2] >= 0 ? 1 : -1; /* la porta del portiere: +x per l'avversario */
    const h0 = f[0][6], d0 = f[0][7] - f[0][3];
    if (f.some(x => x[1] === 'gk_dive')) /* [giro 1680] solo i tuffi: il riflesso in piedi non avanza mai e abbassava la mediana del rosso */ AV.push(+Math.max(...f.map(x => sg * (h0 - x[6]))).toFixed(2));
    DR.push(+Math.max(...f.map(x => Math.abs((x[7] - x[3]) - d0))).toFixed(2));
    for (const x of f) if (x.length >= 18 && x[17] >= 0.9) { nq++; if (!(Math.abs(x[15]) <= 0.9 && Math.abs(x[16]) <= 0.9)) FQ.push(o.sd + '/' + S.k + ' t' + x[0] + ' ' + x[15] + ',' + x[16]); }
  }
  console.log(arm + ': tuffi ' + AV.length + ' · avanzata verso il campo ' + JSON.stringify(AV) + ' mediana ' + med(AV) + ' · deriva di lato ' + JSON.stringify(DR) + ' mediana ' + med(DR) + ' · fotogrammi con la parata stretta ' + nq + ', bacino fuori quadro ' + FQ.length);
  if (arm === 'verde') {
    if (AV.length < 3) g.push('verde: solo ' + AV.length + ' tuffi visti (pavimento 3): non giudicato');
    else {
      const a = AV.filter(x => x > 0.6), d = DR.filter(x => x > 0.6);
      if (a.length) g.push('verde: il bacino va verso il campo oltre 0,6 u in ' + a.length + ' tuffi: ' + a.join(' · '));
      if (!nq) g.push('verde: nessun fotogramma con la parata stretta (giro 996): quadro non giudicato');
      if (FQ.length) g.push('verde: con la parata stretta il bacino del portiere esce dal quadro in ' + FQ.length + ' fotogrammi: ' + FQ.slice(0, 4).join(' · '));
      if (d.length) g.push('verde: il bacino si stacca di lato dal punto logico oltre 0,6 u in ' + d.length + ' tuffi: ' + d.join(' · '));
    }
  } else {
    if (AV.length < 3) g.push('rosso: solo ' + AV.length + ' tuffi visti: non giudicato');
    /* [giro 3654 PO-3881] il segno solido del difetto e' il corpo che si stacca DI LATO dal punto logico: senza la correzione 13 tuffi su 18 oltre 1,5 u (tipico 3,9), verde mai
       oltre 0,03. L'avanzata (2,45 su una macchina, 1,39 su un'altra) e il quadro (21 fotogrammi contro i 20 chiesti) stavano sul filo: restano stampati, non giudicano piu'. */
    else { const n = DR.filter(x => x >= 1.5).length; if (n < DR.length / 2) g.push('rosso: il difetto non si vede (corpo staccato di lato oltre 1,5 u in ' + n + ' tuffi su ' + DR.length + ', attesi almeno la meta\'; avanzata massima ' + Math.max(...AV) + ', fuori quadro ' + FQ.length + ')'); }
  }
}
if (g.length) { console.log('❌ portiere-1200'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ portiere-1200 (' + ARMI.join(' + ') + ')');
