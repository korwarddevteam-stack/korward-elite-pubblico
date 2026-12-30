#!/usr/bin/env node
/* [giro 3294 · PO-3521] DOPO UN DRIBBLING RIUSCITO L'EROE SE NE VA COL PALLONE.
   Misurato allora in partita vera (seme 452): il compagno a un passo si prendeva il pallone; l'eroe lo superava, tornava indietro e restava fermo, col pallone fino a 4 u da lui.
   [giro 3847] col motore di oggi quella partita gioca un'altra scena, senza compagni vicini: il braccio rosso non mostrava piu' il difetto. Ora la situazione si PROVOCA al banco:
   gi120 «Dribbling e conduci» riuscito con esito «occasione» (l'unica azione del catalogo che finisce in dribbling e occasione), e finche' il gioco non ha scelto chi riparte il compagno piu' vicino
   sta a 0,3 u dal pallone, piu' vicino dell'eroe. Passo fisso (film-1700, CPM_CASO 1). Fra 1,0 e 3,3 s dell'esito.
   Verde: pallone mai oltre 1,6 u dall'eroe, eroe che avanza di almeno 8 u, mai all'indietro (misurato 1,0 e 12,0). Rosso (__CPM_NO_G3294): pallone oltre 2,5 u e meno di 5 u di strada (3,4 e 3,8). ~20 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__CPM_FORCE_KIND='chance';window.__DS=[];(function(){let era=0,t0=0;const P=v=>v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]];function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result'){era=0;return;}const T=+window.__CPM_SCENET;if(!era){era=1;t0=T;}const G=window.__CPM_G96(),H=P(G.hw),B=P(G.bw);
if(!window.__CPM_RIC92&&T-t0<3){const h=window.__CPM_AV1029().find(a=>a&&a.proc&&a.proc._isHero).proc.position,m=window.__CPM_AV1029().filter(a=>a&&a.proc&&a._team==='home'&&!a._isGk&&!a.proc._isHero).sort((a,b)=>a.proc.position.distanceTo(h)-b.proc.position.distanceTo(h))[0].proc;m.position.x=B[0]+0.25;m.position.z=B[1]+0.2;}
window.__DS.push([T-t0,H[0],Math.hypot(H[0]-B[0],H[1]-B[1]),window.__CPM_RIC92|0]);}catch(e){}}requestAnimationFrame(st);})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds3294-'));
  execFile(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, timeout: 170000, env: { ...process.env, CPM_INIT: INIT, CPM_OUT: dir, CPM_SEME: '1', CPM_CASO: '1', CPM_GI: '120', CPM_AZ: '2', CPM_ESITO: 'success', CPM_SEC: '3.6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_ARRAY: '__DS', CPM_FLAGS: rosso ? '__CPM_NO_G3294' : '' } }, () => {
    let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(r => r[0] >= 1 && r[0] <= 3.3); if (F.length < 30 || !A.some(r => r[3])) return fine(null);
    let ind = 0, mx = -1e9; for (const r of F) { mx = Math.max(mx, r[1]); ind = Math.max(ind, mx - r[1]); }
    fine({ pallone: +Math.max(...F.map(r => r[2])).toFixed(2), strada: +(F[F.length - 1][1] - F[0][1]).toFixed(2), indietro: +ind.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log('verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r)); const g = [];
if (!v || !r) g.push('non giudicato'); else {
  if (v.pallone > 1.6) g.push('verde, pallone a ' + v.pallone + ' u'); if (v.strada < 8) g.push('verde, strada ' + v.strada + ' u'); if (v.indietro > 0.2) g.push('verde, torna indietro di ' + v.indietro + ' u');
  if (r.pallone < 2.5 || r.strada > 5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ dribbling-suo-3294 ROSSO: ' + g.join(' · ') : "✅ dribbling-suo-3294: l'eroe se ne va col pallone"); process.exit(g.length ? 1 : 0);
