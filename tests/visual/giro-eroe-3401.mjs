#!/usr/bin/env node
/* [giro 3401 · PO-3628] VINTO IL PALLONE E DATO A UN COMPAGNO ALLE SPALLE, MENTRE LA CAMERA GIRA L'EROE RESTA NELLO SCHERMO. Partita vera a passo fisso, corpi accesi: seme 483 hl 2 «Chiusura immediata» riuscita.
   Proietta il petto dell'eroe sulla camera DISEGNATA fra 1,2 e 1,8 s: distanza dal centro in mezzi schermi (1 = bordo). Verde: media sotto 0,62. Rosso (__CPM_NO_G3401): almeno 0,12 piu' vicino al bordo.
   Meno di 12 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__GE01=[];let sc=0,pf='',t0=0;const wrap=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);try{
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE)return x;const ph=window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero).root.position,v=new T.Vector3(h.x,1.3,h.z).project(c);window.__GE01.push([sc,(n-t0)/1000,v.z<1?v.x:9]);}}catch(e){}return x;};return r;};T.WebGLRenderer.prototype=O.prototype;};
const p=()=>{if(window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh)wrap(window.THREE);else setTimeout(p,5)};p();})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ge3401-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '483', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__GE01', CPM_FLAGS: rosso ? '__CPM_NO_G3401' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a[0] === 2 && a[1] >= 1.2 && a[1] <= 1.8).map(a => Math.abs(a[2])); if (F.length < 12) return fine(null);
    fine({ n: F.length, media: +(F.reduce((s, x) => s + x, 0) / F.length).toFixed(2), max: +Math.max(...F).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.media >= 0.62) g.push(`eroe a ${v.media} dal centro`); if (r.media - v.media < 0.12) g.push('il rosso non separa'); }
console.log(g.length ? '❌ giro-eroe-3401 ROSSO: ' + g.join(' · ') : '✅ giro-eroe-3401: la camera gira e l\'eroe resta nel quadro'); process.exit(g.length ? 1 : 0);
