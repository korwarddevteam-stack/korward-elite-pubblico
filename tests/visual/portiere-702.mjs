#!/usr/bin/env node
/* GUARDIANO giro 702 (PO-906, «occhio alla sincronizzazione dei tuffi del portiere, in alcune scene ancora non lo e'») — SUL GOL IL PALLONE
   NON ATTRAVERSA IL PORTIERE. Difetto misurato su main 7.999.265: il portiere si tuffava SUL pallone e il pallone gli entrava nel corpo
   (0,08 · 0,09 · 0,26 u dal bacino visibile). Correzione in src/12: il corpo disteso resta a una mano dalla traiettoria, o e' spiazzato.
   [giro 3367] Prima giocava fino a dieci partite vere per braccio (70 minuti sul runner) e il rosso non capitava piu': lo copriva il giro 3137.
   Ora gli stessi gol si provocano a passo fisso (film-1700, corpi accesi): scene 2 e 98 riuscite, semi 3, 8 e 11; il rosso spegne anche il 3137.
   [giro 3564] dal giro 3512 le due scene partono da piu' lontano e il rosso non capitava piu': nei DUE bracci la zona di partenza di prima (__CPM_NO_G3512).
   Misura: distanza minima fra pallone (sotto quota 2) e bacino disegnato del portiere in tuffo, finche' il pallone non passa la linea.
   VERDE: almeno 0,9 u in tutti i gol. ROSSO: sotto 0,5 u in almeno due film su tre. Gol non giocato o senza tuffo = NON GIUDICATO = rosso.
   I gol del compagno da cross li giudica portiere-715 (punto C).     CPM_CHROME=… node portiere-702.mjs   (~2 minuti) */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const SEMI = ['3', '8', '11'], SCENE = [2, 98];
const INIT = `window.__R702=[];(function(){let c=null;function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result'){c=null;return;}
  if(!c){c={m:9,t:0,gol:0};window.__R702.push(c);}if(c.gol)return;const b=window.__CPM_G96().bw;if(b[0]>48.6)c.gol=1;
  const k=window.__CPM_AV1029().find(a=>a&&a._isGk&&a._team==='away');if(!k||!/dive|block/.test(k._gName||''))return;c.t++;
  if(!k.o702)k.o702=(k.visualRoot||k.root).getObjectByName('pelvis');const e=k.o702.matrixWorld.elements;
  if(b[1]<2)c.m=Math.min(c.m,+Math.hypot(e[12]-b[0],e[13]-b[1],e[14]-b[2]).toFixed(2));}catch(e){}}requestAnimationFrame(st);})();`;
const film = (seme, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'p702-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: 'success',
    CPM_OGNI: '0', CPM_SEC: '4', CPM_W: '256', CPM_H: '505', CPM_INIT: INIT, CPM_ARRAY: '__R702', CPM_FLAGS: '__CPM_NO_G3512' + (rosso ? ',__CPM_NO_G702,__CPM_NO_G3137' : '') } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A); }); });
const [V, R] = await Promise.all([0, 1].map(async r => { const T = []; for (const s of SEMI) T.push(await film(s, r)); return T; }));/* due pagine alla volta */
const buona = x => !!x && !!x.gol && x.t > 0, giudicati = T => T.every(A => SCENE.every((_, j) => buona(A[j])));
const riga = T => T.map((A, i) => `seme ${SEMI[i]}: ` + SCENE.map((g, j) => `gi${g} ${buona(A[j]) ? A[j].m : 'non giudicata'}`).join(' · ')).join(' | ');
console.log('verde  ' + riga(V)); console.log('rosso  ' + riga(R));
const okV = giudicati(V) && V.flat().every(x => x.m >= 0.9), okR = giudicati(R) && R.filter(A => A.some(x => x.m < 0.5)).length >= 2;
if (!okV) console.log('✗ verde: il pallone del gol passa a meno di 0,9 u dal bacino del portiere, o gol non giudicato'); if (!okR) console.log('✗ il rosso non mostra il difetto');
console.log(okV && okR ? '✅ portiere-702 VERDE: sul gol il pallone non attraversa il portiere' : '❌ portiere-702 ROSSO'); process.exit(okV && okR ? 0 : 1);
