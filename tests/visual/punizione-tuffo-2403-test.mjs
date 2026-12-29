#!/usr/bin/env node
/* [giro 2403 PO-2630] GUARDIANO: SUL GOL DA PUNIZIONE DIRETTA IL PORTIERE PARTE COL PALLONE IN VOLO E NON CI ARRIVA.
   Collaudo 7.999.708: su gi81 restava in piedi finche' il pallone non l'aveva superato. Si filma a passo fisso (film-1700, orologio della pagina
   guidato, quindi il tempo e' di scena e non del banco) e si legge a ogni fotogramma il bacino del portiere disegnato e il pallone.
   Verde: su ogni scena il bacino si e' gia' spostato di lato (0,15 u) almeno 0,15 s prima che il pallone passi il suo piano, il pallone passa ad
   almeno 1 u dal bacino e il portiere va dalla parte del pallone. Rosso (__CPM_NO_G2403): su gi81 parte dopo il passaggio.
   Una scena che non arriva all'esito = non giudicata = rosso. Durata ~2 min. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const QUI = path.dirname(new URL(import.meta.url).pathname), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'pun2403-'));
const SONDA = `window.__KP=[];{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{try{if(!r.getRenderTarget()&&S.isScene&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result'){S.updateMatrixWorld(true);
const av=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];let p=null,b=null;
(av.visualRoot||av.root).traverseVisible(o=>{if(!p&&o.isSkinnedMesh)p=o.skeleton.bones.find(q=>q.name==='pelvis');});
S.traverse(o=>{if(!b&&o.isMesh&&o.visible&&o.geometry&&o.geometry.type==='SphereGeometry'){const q=o.geometry.parameters.radius;if(q>0.1&&q<0.35)b=o.getWorldPosition(new T.Vector3());}});
if(p&&b){p=p.getWorldPosition(new T.Vector3());window.__KP.push([performance.now(),b.x,b.z,p.x,p.z]);}}}catch(e){}return orig(S,C);};return r;};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);}`;
const gira = (gi, az, rosso) => new Promise(ok => { const out = path.join(TMP, `${gi}-${az}-${rosso ? 'r' : 'v'}`);
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_INIT: SONDA, CPM_ARRAY: '__KP', CPM_SEME: '12', CPM_GI: String(gi), CPM_AZ: String(az), CPM_ESITO: 'success', CPM_SEC: '4.2', CPM_OGNI: '0', CPM_FLAGS: rosso ? '__CPM_NO_G2403' : '' } });
  const t = setTimeout(() => p.kill(), 240000);
  p.on('exit', () => { clearTimeout(t); let K = []; try { K = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {}
    const passa = K.findIndex(k => k[1] >= k[3]); if (passa < 0) return ok({ gi, az, rosso, nullo: true });
    const z0 = K[0][4], parte = K.findIndex(k => Math.abs(k[4] - z0) > 0.15), lat = K[passa][2] - K[passa][4], fine = K[Math.min(K.length - 1, passa + 12)][4] - z0;
    ok({ gi, az, rosso, anticipo: parte < 0 ? -9 : +((K[passa][0] - K[parte][0]) / 1000).toFixed(2), lat: +Math.abs(lat).toFixed(2), verso: Math.sign(fine) === Math.sign(K[passa][2] - z0) }); }); });
const LISTA = [[81, 0, 0], [81, 0, 1], [81, 2, 0], [78, 0, 0], [13, 0, 0]], R = [];
await Promise.all([0, 1].map(async () => { while (LISTA.length) { const [g, a, r] = LISTA.shift(); let q = await gira(g, a, r); if (q.nullo) q = await gira(g, a, r); /* una sola ripetizione, solo se la scena non e' arrivata in fondo */ R.push(q); } }));
fs.rmSync(TMP, { recursive: true, force: true });
let male = 0; for (const q of R.sort((a, b) => a.rosso - b.rosso || a.gi - b.gi)) { const buono = !q.nullo && q.anticipo >= 0.15 && q.lat >= 1 && q.verso, ok = q.rosso ? (!q.nullo && q.anticipo < 0) : buono; if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${q.rosso ? 'ROSSO' : 'verde'} gi${q.gi} azione ${q.az}: ${q.nullo ? 'NON GIUDICATA' : `parte ${q.anticipo} s prima del passaggio, pallone a ${q.lat} u, ${q.verso ? 'dalla parte del pallone' : 'dalla parte opposta'}`}`); }
console.log(male ? `✗ punizione-tuffo-2403: ${male} misure sbagliate` : '✓ punizione-tuffo-2403'); process.exit(male ? 1 : 0);
