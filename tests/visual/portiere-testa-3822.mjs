#!/usr/bin/env node
/* [giro 3822 PO-4049] GUARDIANO: dopo il colpo di testa dell'eroe il portiere non viene piu' avanti e i due non si attraversano.
   Tre colpi di testa (gi90, gi53, gi48) finiti fuori, a passo fisso con film-1700, corpi accesi. Per ogni fotogramma dell'esito si leggono
   portiere ed eroe: `esce` = quanto il portiere viene avanti rispetto a dove stava alla scelta; `dietro` = finisce alle spalle dell'eroe.
   Verde: esce <= 0,6 u e mai dietro in tutte e tre. Rosso __CPM_NO_G3822: almeno due su tre escono di oltre 2 u (misurato 4,2-6,2). */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const INIT = `window.__R3822=[];window.__G3822I=-1;(function R(){try{const f=window.__CPM_FORCE_SIT;if(f&&!f.__w){const g=function(i,...a){window.__G3822I=i;return f(i,...a)};g.__w=1;window.__CPM_FORCE_SIT=g;}
if(window.__CPM_PHASE&&window.__CPM_PHASE()==='hl_result'){const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[],g=A.find(a=>a&&a.proc&&a.proc._isGk&&a.proc.position.x>0),h=A.find(a=>a&&a.proc&&a.proc._isHero);if(g&&h)window.__R3822.push([window.__G3822I,g.proc.position.x,g.proc.position.z,h.proc.position.x,h.proc.position.z]);}}catch(e){}requestAnimationFrame(R)})();`;
function braccio(flag) {
  const r = {};
  for (const [az, gi] of [[0, '90'], [1, '53,48']]) {
    const out = fs.mkdtempSync(path.join(os.tmpdir(), 'pt3822-'));
    const p = spawnSync(process.execPath, ['film-1700.mjs'], { cwd: QUI, encoding: 'utf8', timeout: 420000, env: { ...process.env, CPM_CASO: az ? '1' : '', CPM_ARRAY: '__R3822', CPM_INIT: INIT, CPM_GI: gi, CPM_AZ: String(az), CPM_ESITO: 'fail', CPM_FLAGS: '__CPM_FORCE_KIND=wide' + flag, CPM_SEC: '2.8', CPM_OGNI: '0', CPM_W: '200', CPM_H: '360', CPM_OUT: out } });
    if (/ERRORE PAGINA/.test(p.stdout || '')) console.log(p.stdout.slice(0, 600));
    let F = []; try { F = JSON.parse(fs.readFileSync(path.join(out, 'array.json'))); } catch (e) { console.log('nessuna misura', String(p.stderr).slice(-300)); }
    for (const g of gi.split(',').map(Number)) {
      const f = F.filter(q => q[0] === g); if (f.length < 60) continue;
      r['gi' + g] = { esce: +(f[0][1] - Math.min(...f.map(q => q[1]))).toFixed(2), dietro: f.filter(q => q[1] < q[3] - 0.2).length, vicino: +Math.min(...f.map(q => Math.hypot(q[1] - q[3], q[2] - q[4]))).toFixed(2) };
    }
  }
  return r;
}
const V = braccio(''), R = braccio(',__CPM_NO_G3822=1'), v = Object.values(V), r = Object.values(R);
const okV = v.length === 3 && v.every(q => q.esce <= 0.6 && !q.dietro), okR = r.length === 3 && r.filter(q => q.esce > 2 && q.dietro).length >= 2;
console.log('verde', okV ? 'ok' : 'NO', JSON.stringify(V)); console.log('rosso', okR ? 'ok' : 'NO', JSON.stringify(R));
console.log(okV && okR ? '✅ PORTIERE-TESTA-3822 VERDE' : '❌ PORTIERE-TESTA-3822 ROSSO' + (v.length < 3 || r.length < 3 ? ' (non giudicato)' : ''));
process.exit(okV && okR ? 0 : 1);
