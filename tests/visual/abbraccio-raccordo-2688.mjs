#!/usr/bin/env node
/* [giri 2688-2689 · PO-2915-2916] GUARDIANO «dall'assolo all'abbraccio i compagni arrivano senza inchiodarsi ne' saltare».
   Misurato al banco sul giro 2676 (scene forzate gi78 seme 51 e gi6 seme 42, gol, corpi accesi, 384x758):
   2688 · a festa quasi finita la frenata del giro 2377 metteva il punto d'arresto dove il compagno gia' stava (a meno di 1,6 u
          dall'eroe): da 7 u/s a 0 in un fotogramma, fermo 0,3 s, poi l'abbraccio del 2676 lo faceva ripartire (gi78 c6).
          Ora vale solo per chi non entra nell'abbraccio dopo l'assolo (oltre 11 u, o 2676 spento). Rosso __CPM_NO_G2688.
   2689 · al passaggio dal coro al gruppo il peso dell'abbraccio ripartiva da 0 (la distanza minima fra i corpi tornava da 0,42 a
          0,62-1,0 in un fotogramma) e i posti nuovi si davano per distanza: due compagni si scambiavano di lato passandosi attraverso.
          Corpi disegnati 0,3-0,7 u in un fotogramma col punto del gioco quasi fermo (gi6 c6, c7). Ora il peso continua da quello del
          coro e i posti vanno a chi gli sta piu' vicino. Rosso __CPM_NO_G2689.
   Misura (solo nell'esito, compagni di movimento, non eroe): A = cadute da oltre 5 u/s a meno di 1,2 u/s del punto guidato (proc);
   B = fotogrammi in cui la radice disegnata si sposta di oltre 0,25 u piu' del punto guidato.
   GIUDICA: verde A=0 e B=0 · rosso 2688 A>=1 · rosso 2689 B>=1.
   USO: node abbraccio-raccordo-2688.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__AR2688A=[];window.__AR2688=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root||!a.proc||a._isGk||a._isRef||a.proc._isHero||a._team==='away')return;let vis=true;for(let q=a.root;q;q=q.parent)if(q.visible===false){vis=false;break;}if(!vis)return;
o.push([i,+a.proc.position.x.toFixed(3),+a.proc.position.z.toFixed(3),+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3)]);});
window.__AR2688A.push([window.__CPM_PHASE?window.__CPM_PHASE():'',window.__CPM_SCENET||0,o]);}catch(e){}return 0;};
(function L(){try{window.__AR2688()}catch(e){};requestAnimationFrame(L)})();`;
const SCENE = (process.env.CPM_SCENE || '78:51,6:42').split(',');
function film(sc, flags) {
  const [gi, seme] = sc.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/abbraccio-2688-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__AR2688A', CPM_OUT: out, CPM_SEME: seme, CPM_GI: gi, CPM_ESITO: 'success',
        CPM_SEC: '9', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  gi${gi} ${flags}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, a = 0, b = 0; const ex = []; const prev = new Map();
  for (const fr of A) { if (!Array.isArray(fr) || fr[0] !== 'hl_result') { prev.clear(); continue; }
    for (const r of fr[2]) { const q = prev.get(r[0]); if (!q) { prev.set(r[0], { t: fr[1], r, v: null }); continue; }
      const dt = fr[1] - q.t; if (!(dt > 0.005 && dt < 0.1)) { if (dt >= 0.1) prev.set(r[0], { t: fr[1], r, v: null }); continue; }
      const dp = Math.hypot(r[1] - q.r[1], r[2] - q.r[2]), dr = Math.hypot(r[3] - q.r[3], r[4] - q.r[4]), v = dp / dt; n++;
      if (q.v != null && q.v > 5 && q.v < 40 && v < 1.2) { a++; if (ex.length < 4) ex.push(`A t${fr[1].toFixed(2)} c${r[0]} ${q.v.toFixed(1)}->${v.toFixed(1)}`); }
      if (dr - dp > 0.25) { b++; if (ex.length < 4) ex.push(`B t${fr[1].toFixed(2)} c${r[0]} ${dr.toFixed(2)}/${dp.toFixed(2)} u`); }
      prev.set(r[0], { t: fr[1], r, v }); } }
  return { n, a, b, ex };
}
console.log("[abbraccio-raccordo-2688] dall'assolo all'abbraccio nessun compagno si inchioda ne' salta (banco)");
/* [giro 3682] il giro 3211 (punizione con la rincorsa) ha spostato i tempi della festa in queste due scene: col 2688 o il 2689 spento il difetto non si
   ripresentava e il controllo non provava piu' niente. Nei soli bracci rossi si spegne anche il 3211; col 3211 spento da solo il gioco resta A0 B0 (misurato). */
const BR = ['__CPM_J469', '__CPM_J469,__CPM_NO_G2688,__CPM_NO_G3211', '__CPM_J469,__CPM_NO_G2689,__CPM_NO_G3214,__CPM_NO_G3267,__CPM_NO_G3211']/* [giro 3302] i giri 3214 e 3267 fermano da soli lo scambio di posto e il salto: nel rosso si spengono anche loro */;
const LAVORI = SCENE.flatMap(s => BR.map(f => () => film(s, f)));
const out = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; out[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri()]); }/* due film alla volta: con tre la memoria finiva */
if (out.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const T = BR.map(() => ({ n: 0, a: 0, b: 0 }));
SCENE.forEach((s, j) => { const m = BR.map((_, k) => misura(out[j * BR.length + k]));
  m.forEach((x, k) => { T[k].n += x.n; T[k].a += x.a; T[k].b += x.b; });
  console.log(`  gi${s}: verde A${m[0].a} B${m[0].b} ${m[0].ex.join(' · ')} | rosso 2688 A${m[1].a} ${m[1].ex.slice(0, 2).join(' · ')} | rosso 2689 B${m[2].b} ${m[2].ex.slice(0, 2).join(' · ')}`); });
if (T.some(x => x.n < 200)) { console.log(`NON GIUDICATO: troppo pochi fotogrammi (${T.map(x => x.n).join('/')})`); process.exit(2); }
const okV = T[0].a === 0 && T[0].b === 0, ok88 = T[1].a >= 1, ok89 = T[2].b >= 1;
console.log(`  verde A${T[0].a} B${T[0].b} (0 e 0) · rosso 2688 A${T[1].a} (>= 1) · rosso 2689 B${T[2].b} (>= 1)`);
console.log(okV && ok88 && ok89 ? 'VERDE' : 'ROSSO'); process.exit(okV && ok88 && ok89 ? 0 : 1);
