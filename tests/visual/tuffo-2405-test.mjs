#!/usr/bin/env node
/* [giri 2405-2406 PO-2632-2633] GUARDIANO: IL PORTIERE SUL TIRO DEL COMPAGNO E SUL TIRO RASO. Film a passo fisso (film-1700), ossa del portiere disegnato.
   A) passaggio e tiro del compagno in gol: quando il pallone passa il suo piano il portiere e' gia' disteso in volo (testa meno di 0,45 u sopra il bacino)
      e il pallone passa ad almeno 0,9 u dal bacino. Rosso (__CPM_NO_G2405): in piedi al passaggio.
   B) tiro parato «si distende / la toglie dall'angolo»: nel punto di contatto il pallone sta sotto 0,75 u, il bacino sotto 0,85 u e una mano a meno di 0,45 u
      dal pallone. Rosso (__CPM_NO_G2406): pallone o bacino piu' alti.
   Scena che non arriva in fondo = non giudicata = rosso. Durata ~4 min. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const QUI = path.dirname(new URL(import.meta.url).pathname), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'tuf2405-'));
const SONDA = `window.__KP=[];{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{try{if(!r.getRenderTarget()&&S.isScene&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result'){S.updateMatrixWorld(true);
const av=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];let p=null,b=null,h=null,l=null,m=null;
(av.visualRoot||av.root).traverseVisible(o=>{if(!p&&o.isSkinnedMesh){const n=x=>o.skeleton.bones.find(q=>q.name===x);p=n('pelvis');h=n('head')||n('Head');l=n('hand_l');m=n('hand_r');}});
S.traverse(o=>{if(!b&&o.isMesh&&o.visible&&o.geometry&&o.geometry.type==='SphereGeometry'){const q=o.geometry.parameters.radius;if(q>0.1&&q<0.35)b=o.getWorldPosition(new T.Vector3());}});
if(p&&b&&h){const w=q=>q.getWorldPosition(new T.Vector3());p=w(p);window.__KP.push([performance.now(),b.x,b.z,p.x,p.z,b.y,p.y,w(h).y,Math.min(w(l).distanceTo(b),w(m).distanceTo(b)),av._gName||'']);}}}catch(e){}return orig(S,C);};return r;};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);}`;
const gira = (tipo, gi, az, rosso) => new Promise(ok => { const out = path.join(TMP, `${tipo}${gi}-${az}-${rosso ? 'r' : 'v'}`);
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_INIT: SONDA + (tipo === 'B' ? `{const f=()=>{window.__CPM_FORCE_KIND='saved';};f();}` : ''), CPM_ARRAY: '__KP', ...(gi ? { CPM_SEME: '12', CPM_GI: String(gi), CPM_AZ: String(az), CPM_ESITO: tipo === 'A' ? 'success' : 'miss' } : { CPM_SEME: '32', CPM_HL: '2' }), CPM_KIND: tipo === 'A' ? '' : 'saved', CPM_SEC: tipo === 'A' ? '7' : '4', CPM_OGNI: gi ? '0' : '1000', CPM_FLAGS: rosso ? (tipo === 'A' ? '__CPM_NO_G2405' : '__CPM_NO_G2406') : '' } });
  /* gi 0 = partita vera del collaudo (seme 32, secondo highlight: uno-due e tiro del compagno) */
  const t = setTimeout(() => p.kill(), 240000);
  p.on('exit', () => { clearTimeout(t); let K = []; try { K = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {}
    { let g = 0; for (let i = 1; i < K.length; i++) if (K[i][0] - K[i - 1][0] > 1000) g = i; K = K.slice(g); } /* solo l'ultimo highlight */
    const q = { tipo, gi, az, rosso, n: K.length };
    if (tipo === 'A') { const i = K.findIndex(k => k[1] >= k[3] && k[9] !== undefined); if (i < 1) return ok({ ...q, nullo: true });
      const k = K[i]; return ok({ ...q, inc: +(k[7] - k[6]).toFixed(2), lat: +Math.hypot(k[2] - k[4], k[5] - k[6]).toFixed(2), gesto: k[9] }); }
    const D = K.filter(k => k[9] === 'dive'); if (!D.length) return ok({ ...q, nullo: true });
    const k = D.reduce((a, b) => b[8] < a[8] ? b : a); ok({ ...q, mano: +k[8].toFixed(2), palla: +k[5].toFixed(2), bacino: +k[6].toFixed(2) }); }); });
const LISTA = (process.env.CPM_LISTA || 'A:0:0:0,A:0:0:1,A:187:0:0,B:12:1:0,B:2:0:0,B:3:1:0,B:12:1:1').split(',').map(x => x.split(':')).map(([t, g, a, r]) => [t, +g, +a, +r]), R = [];
await Promise.all([0, 1].map(async () => { while (LISTA.length) { const v = LISTA.shift(); let q = await gira(...v); if (q.nullo) q = await gira(...v); /* una sola ripetizione, solo se la scena non e' arrivata in fondo */ R.push(q); } }));
fs.rmSync(TMP, { recursive: true, force: true });
let male = 0; for (const q of R.sort((a, b) => a.tipo < b.tipo ? -1 : a.tipo > b.tipo ? 1 : a.rosso - b.rosso || a.gi - b.gi)) {
  const buono = q.tipo === 'A' ? q.inc < 0.45 && q.lat >= 0.9 : q.palla < 0.75 && q.bacino < 0.85 && q.mano < 0.45, ok = !q.nullo && (q.rosso ? !buono : buono); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${q.rosso ? 'ROSSO' : 'verde'} ${q.tipo} gi${q.gi} azione ${q.az}: ${q.nullo ? `NON GIUDICATA (${q.n} fotogrammi)` : q.tipo === 'A' ? `testa ${q.inc} u sopra il bacino al passaggio, pallone a ${q.lat} u dal bacino (gesto ${q.gesto || 'nessuno'})` : `contatto: pallone a quota ${q.palla}, bacino ${q.bacino}, mano a ${q.mano} u`}`); }
console.log(male ? `✗ tuffo-2405: ${male} misure sbagliate` : '✓ tuffo-2405'); process.exit(male ? 1 : 0);
