#!/usr/bin/env node
/* [giro 2208 · PO-2435] GUARDIANO «le gambe non vanno all'impazzata negli highlights» (Antonio 24/12: «I piedi e le gambe non devono muoversi
   all'impazzata senza senso negli highlights»).
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi, teatro acceso), seme CPM_SEME (default 1), primo highlight. A ogni
   fotogramma, per ogni corpo disegnato, la cadenza della locomozione = 2 passi per giro di clip x timeScale, pesata fra jog e scatto, e la
   velocita' vera della radice. Giudica i giocatori di movimento che corrono a 6 u/s o piu' (ne' eroe ne' portieri).
   Due bracci sulla stessa partita: verde (gioco) e rosso (window.__CPM_NO_G2208 = solo l'eroe ha lo scatto, nessun tetto di cadenza).
   GIUDICA: rosso: mediana >= 6,5 passi/s (il guardiano vede il difetto) · verde: mediana <= 5,0 e massimo <= 5,7.
   «Non giudicato» = rosso: meno di 20 fotogrammi utili in un braccio esce 2.
   USO: node gambe-2208.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__GAMBE2208=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root||!a.run)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
const d=x=>(x&&x.getClip)?x.getClip().duration:0;o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),a._gName?1:0,
+a.run.getEffectiveWeight().toFixed(3),+a.run.timeScale.toFixed(3),+d(a.run).toFixed(3),a._spr252?+a._spr252.getEffectiveWeight().toFixed(3):0,a._spr252?+a._spr252.timeScale.toFixed(3):0,+d(a._spr252||null).toFixed(3)]);});
window.__GAMBE2208A.push(o);}catch(e){}return 0;};`;
function braccio(nome, flags) {
  const out = fs.mkdtempSync('/tmp/gambe-2208-');
  const r = spawnSync(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, encoding: 'utf8', maxBuffer: 1 << 26, timeout: 540000,
    env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__GAMBE2208', CPM_ARRAY: '__GAMBE2208A', CPM_OUT: out, CPM_SEME: process.env.CPM_SEME || '1', CPM_HL: '1', CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '330', CPM_FLAGS: flags } });
  const f = path.join(out, 'array.json');
  if (r.status !== 0 || !fs.existsSync(f)) { console.log(`  ${nome}: film uscito ${r.status} ${(r.stderr || '').split('\n').slice(-3).join(' | ')}`); return null; }
  const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true });
  const prev = new Map(), L = [];
  A.forEach((fr, k) => { for (const q of fr) { const p = prev.get(q[0]); prev.set(q[0], [k, q]); if (!p || p[0] !== k - 1) continue;
    const v = Math.hypot(q[3] - p[1][3], q[4] - p[1][4]) * 30; if (q[1] || q[2] || q[5] || v < 6) continue;
    const wr = q[6], ws = q[9]; if (wr + ws < 0.5) continue;
    const c = (wr * (q[8] ? 2 * q[7] / q[8] : 0) + ws * (q[11] ? 2 * q[10] / q[11] : 0)) / (wr + ws); L.push(c); } });
  L.sort((a, b) => a - b);
  const med = L.length ? L[L.length >> 1] : null, max = L.length ? L[L.length - 1] : null;
  console.log(`  ${nome.padEnd(5)} corsa a 6+ u/s: ${L.length} fotogrammi · passi/s mediana ${med == null ? '—' : med.toFixed(2)} · massimo ${max == null ? '—' : max.toFixed(2)}`);
  return { n: L.length, med, max };
}
console.log('[gambe-2208] cadenza dei giocatori di movimento in corsa veloce, partita vera');
const V = braccio('verde', ''), R = braccio('rosso', '__CPM_NO_G2208');
if (!V || !R || V.n < 20 || R.n < 20) { console.log('NON GIUDICATO: fotogrammi utili insufficienti'); process.exit(2); }
const okR = R.med >= 6.5, okV = V.med <= 5.0 && V.max <= 5.7;
console.log(`  rosso vede il difetto (mediana >= 6,5): ${okR ? 'si' : 'NO'} · verde naturale (mediana <= 5,0, massimo <= 5,7): ${okV ? 'si' : 'NO'}`);
console.log(okR && okV ? 'VERDE' : 'ROSSO'); process.exit(okR && okV ? 0 : 1);
