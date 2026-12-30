#!/usr/bin/env node
/* [giro 3701 · PO-3928] CHI SI FERMA IN GUARDIA NON INFILA IL PIEDE NELL'ERBA. Quattro scene d'attacco (gi67, gi70, gi103, gi65) a passo fisso (film-1700, corpi accesi), azione fallita.
   Ogni 2 fotogrammi, per ogni avversario di movimento con la posa di guardia (mx-defend-ready) a peso >= 0,8, legge la SUOLA disegnata (testimone __CPM_VOLA366 {suola}).
   Verde: oltre 0,08 u sotto il prato al massimo il 5% delle letture. Rosso (__CPM_NO_G3701): almeno il 15%. Meno di 60 letture = non giudicato = rosso. Due bracci insieme, circa 1 minuto. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `window.__SU=[];(()=>{let n=0,T=-1;const g=()=>{requestAnimationFrame(g);try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result'||window.__CPM_SCENET===T)return;T=window.__CPM_SCENET;if(n++%2)return;
window.__CPM_AV1029().forEach((a,i)=>{if(!a||!a.proc||a._isGk||a._isRef||a.proc._isHero||a._team!=='away'||!a.root.visible||a.root.position.y>0.02)return;const w=((a.mx&&a.mx._actions)||[]).some(x=>x.isRunning()&&x.getClip().name==='mx-defend-ready'&&x.getEffectiveWeight()>=0.8);if(!w)return;
const s=window.__CPM_VOLA366({suola:i});if(s&&s.suola!=null)window.__SU.push([window.__CPM_CURSIT().gi,+T.toFixed(2),i,s.suola]);});}catch(e){window.__SUE=String(e);}};requestAnimationFrame(g);})();`;
const film = rosso => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'erba3701-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: SONDA, CPM_OUT: out, CPM_GI: '67,70,103,65', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_ARRAY: '__SU', CPM_FLAGS: rosso ? '__CPM_NO_G3701' : '' } });
  const t = setTimeout(() => p.kill('SIGKILL'), 400000);
  p.on('close', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')) || []; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); const q = A.filter(r => r[3] < -0.08).length;
    ok({ letture: A.length, corpi: new Set(A.map(r => r[0] + ':' + r[2])).size, sotto: A.length ? +(100 * q / A.length).toFixed(1) : null, minimo: A.length ? Math.min(...A.map(r => r[3])) : null }); }); });
const [V, R] = await Promise.all([film(false), film(true)]), g = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) { console.log(`${n}: ${x.letture} letture da ${x.corpi} corpi · suola oltre 0,08 u sotto il prato nel ${x.sotto}% · minimo ${x.minimo} u`); if (x.letture < 60) g.push(`${n}: NON GIUDICATO, ${x.letture} letture`); }
if (!g.length) { if (V.sotto > 5) g.push(`verde: piede nell'erba nel ${V.sotto}% delle letture (max 5)`); if (R.sotto < 15) g.push(`il rosso non mostra il difetto (${R.sotto}%, atteso almeno 15)`); }
console.log(g.length ? '❌ punta-erba-3701 ROSSO: ' + g.join(' · ') : '✅ punta-erba-3701: chi si ferma in guardia tiene i piedi sul prato'); process.exit(g.length ? 1 : 0);
