#!/usr/bin/env node
/* [giro 1596 PO-1823 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «il muro si fa dove sta il difensore».
   Sul tiro o cross dell'eroe murato il difensore del muro (_src598 «muro») scivolava a terra per 8-10 u: partiva lontano dal punto del muro,
   arretrava disteso quando il piede della clip passava il pallone, e dopo il contatto la guida 7.999.10 lo portava ancora sul punto del muro
   (banco gi50 cross murato: 9,8 u di strada nella clip; partita vera seme 142 giorno Difensore h06: parte a 8,3 u e non arriva). Corpi, teatro e
   costruzione accesi, pagina nuova per braccio, esito forzato «blocked». Testimone __CPM_SCIV381 (corpi in clip di contrasto: clip, peso, radice,
   sorgente). Misura in tempo di scena sul corpo del muro: strada della radice nella clip e strada all'indietro (contro la direzione della scivolata).
   Verde: gi50 strada <= 8 u, coda <= 3 u, indietro <= 0,4 u, testimone __CPM_G1596B scattato; gi0 strada <= 4 u. Rosso (__CPM_NO_G1596 + __CPM_NO_G1596B + __CPM_NO_G2128):
   gi50 strada >= 8 u e coda >= 4,5 u.
   [giro 3031] la «strada» comprende la rincorsa in piedi all'inizio della clip (5,3 u in 0,55 s: nel filmato corre, poi si butta), che dipende da quanto parte lontano il difensore:
   la soglia 5,5 bocciava una chiusura giusta (7,4 u). Il difetto del 1596 e' il corpo trascinato A TERRA dopo il contatto: lo misura la «coda», la strada da 0,55 s in poi.
   [giro 3136] ora si gioca con l'orologio finto di film-1700 (prima il campione era a tempo vero: stessa scena, coda 1,8 o 4,4 secondo il carico) e si conta SOLO la clip della
   scivolata: finita la chiusura il difensore e' in piedi e va in pressing (clip pressing582, stessa sorgente «muro») e quella corsa finiva nella coda. Per gi0 la strada <= 4 u
   dipendeva dalla rincorsa, come gia' detto per gi50: ora stessi limiti di gi50, piu' coda <= 1,5 u. Misurato: gi50 verde strada 4,9 coda 0,9 · rosso 9-13 e 4,2-8,2: il limite
   del verde scende da 3 a 2 u di coda, il rosso deve superare i 3. Uso: node muro-1596.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SONDA = `(function(){window.__M1596=[];function st(){requestAnimationFrame(st);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const V=window.__CPM_SCIV381&&window.__CPM_SCIV381();
  const c=V&&V.corpi&&V.corpi.find(x=>!x.eroe&&/tackle/.test(x.clip||'')&&(x.src==='muro'||(Array.isArray(x.src)&&x.src[0]==='muro')));if(c)window.__M1596.push([window.__CPM_SCENET||0,c.rx,c.rz]);}catch(e){}}requestAnimationFrame(st);})();`;
const braccio = (gi, flags) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mu1596-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '1', CPM_GI: String(gi), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.5',
    CPM_INIT: SONDA, CPM_ARRAY: '__M1596,__CPM_G1596B', CPM_FLAGS: ['__CPM_FORCE_KIND=blocked', ...flags].join(',') } });
  const t = setTimeout(() => p.kill('SIGKILL'), 240000);
  p.on('exit', () => { clearTimeout(t); let A = {}; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || {}; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const P = A.__M1596 || [], d = (a, b) => Math.hypot(b[1] - a[1], b[2] - a[2]); let strada = 0, indietro = 0, coda = 0;
    if (P.length > 1) { const far = P.reduce((m, q) => d(P[0], q) > d(P[0], m) ? q : m, P[0]), dl = d(P[0], far) || 1, ex = (far[1] - P[0][1]) / dl, ez = (far[2] - P[0][2]) / dl;
      for (let j = 1; j < P.length; j++) { const s = d(P[j - 1], P[j]); strada += s; if (P[j][0] - P[0][0] > 0.55) coda += s; const a = (P[j][1] - P[j - 1][1]) * ex + (P[j][2] - P[j - 1][2]) * ez; if (a < 0) indietro -= a; } }
    const r = { gi, strada: +strada.toFixed(2), coda: +coda.toFixed(2), indietro: +indietro.toFixed(2), campioniMuro: P.length, g96b: (A.__CPM_G1596B || []).length };
    console.log(`  ${flags.length ? 'rosso' : 'verde'} gi${gi}: ${JSON.stringify(r)}`); fine(r); }); });
const [V50, V0, R50] = await Promise.all([braccio(50, []), braccio(0, []), braccio(50, ['__CPM_NO_G3366', '__CPM_NO_G1596', '__CPM_NO_G1596B', '__CPM_NO_G2128'])]);
const buono = (r, coda) => r.campioniMuro >= 15 && r.strada <= 8 && r.coda <= coda && r.indietro <= 0.4;
const okV = buono(V50, 0.8) && V50.g96b >= 1 && buono(V0, 1.5);
const okR = R50.campioniMuro >= 15 && R50.coda >= 0.9 && R50.coda >= 2 * V50.coda;/* [giro 3366] il rosso va da 0,95 a 6,7 di coda secondo dove parte il difensore (dieci corse), il verde sta a 0,43-0,48: il limite del verde scende da 2 a 0,8 e il rosso deve valere almeno il doppio. Spenta anche la regola del 3366, che ammorbidisce lo stesso scatto */
console.log(okV && okR ? 'MURO-1596 VERDE' : `MURO-1596 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
