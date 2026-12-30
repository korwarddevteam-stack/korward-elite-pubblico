#!/usr/bin/env node
/* [giro 3802 · PO-4029] LA SCIVOLATA COMINCIA QUANDO SI VEDE. Partita vera a passo fisso, seme 628 hl 1 («Scivolata netta» riuscita), e banco gi31, gi168 az.0 riusciti; corpi accesi, 384x758.
   Legge il bacino del corpo DISEGNATO dell'eroe e il nero vero dello stacco (opacita' di [data-cut758]). Si giudica il primo fotogramma visibile (nero sotto 0,5) dopo lo stacco: quota del bacino divisa
   per la sua quota massima nella scena. Verde almeno 0,60 in tutte e tre (misurato 0,66-0,69: ancora in piedi, sta
   caricando), rosso (__CPM_NO_G3802) al piu' 0,45 (misurato 0,36-0,38: gia' a terra). ~1 min.
   Nessuno stacco visto o meno di 30 fotogrammi = non giudicato = rosso. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__SP3802=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const f=window.__CPM_PHASE(),ris=f==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;if(!ris||window.__SP3802.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw)return x;const v=g.hw,H=v.x!=null?[v.x,v.z]:v.length>2?[v[0],v[2]]:[v[0],v[1]];let m=2.5,u=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const h=o.userData.r3802||(o.userData.r3802=o.skeleton.bones.find(b=>/^(pelvis|(mixamorig:?)?hips)$/i.test(b.name)));if(!h)return;const V=new T.Vector3().setFromMatrixPosition(h.matrixWorld),d=Math.hypot(V.x-H[0],V.z-H[1]);if(d<m){m=d;u=V;}});
if(u){const e=document.querySelector('[data-cut758]');window.__SP3802.push([sc,+((performance.now()-t0)/1000).toFixed(3),+u.y.toFixed(3),e?+(+getComputedStyle(e).opacity).toFixed(2):0]);}return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const film = (rosso, env) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sp3802-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__SP3802', CPM_FLAGS: rosso ? '__CPM_NO_G3802' : '', ...env } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const per = {}; for (const a of A) (per[a[0]] ||= []).push(a);
    fine(Object.values(per).filter(L => L.length >= 30).map(L => { const mx = Math.max(...L.map(a => a[2])), n = L.findIndex(a => a[3] > 0.9), k = n < 0 ? -1 : L.findIndex((a, i) => i > n && a[3] < 0.5); return k < 0 ? null : { t: L[k][1], bacino: +(L[k][2] / mx).toFixed(2), minimo: +(Math.min(...L.map(a => a[2])) / mx).toFixed(2) }; })); }); });
const PARTITA = { CPM_SEME: '628', CPM_HL: '1', CPM_POLITICA: '7', CPM_TETTO: '200000' }, BANCO = { CPM_GI: '31,168', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '1.6' };
const [vp, rp] = await Promise.all([film(0, PARTITA), film(1, PARTITA)]), [vb, rb] = await Promise.all([film(0, BANCO), film(1, BANCO)]);
const V = [vp[0], ...vb], R = [rp[0], ...rb]; console.log('verde ' + JSON.stringify(V) + '\nrosso ' + JSON.stringify(R)); const g = [];
if (V.length !== 3 || R.length !== 3 || [...V, ...R].some(x => !x)) g.push('non giudicato');
else { V.forEach((x, i) => { if (x.bacino < 0.6) g.push(`scena ${i + 1}: alla prima immagine l'eroe e' gia' giu' (${x.bacino})`); }); if (R.some(x => x.bacino > 0.45)) g.push('il rosso non separa'); }
console.log(g.length ? '❌ scivolata-parte-3802 ROSSO: ' + g.join(' · ') : "✅ scivolata-parte-3802: si vede l'eroe che parte e si butta"); process.exit(g.length ? 1 : 0);
