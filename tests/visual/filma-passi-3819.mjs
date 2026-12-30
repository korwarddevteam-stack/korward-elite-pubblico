#!/usr/bin/env node
/* [giro passeggiate] FILMATO di una scena 3D fuori partita a orologio finto (apri di braccia-passi-1610): una foto ogni 1/15 s di scena,
   poi un mp4 a 15 fotogrammi al secondo = velocita' vera. Serve a GUARDARE camminate e passeggiate (ritiro, estate col figlio, addio).
   Uso: node filma-passi-3819.mjs <caso>[,<caso>]   casi: ritiro:<modo> (arrivo, corsa, mister, coni, scatti, partitella, tiri, stretching,
   riposo, tifosi) · estate:<ep>:<chi> (ep 1 monti, 2 lungomare; chi figlio5, figlio2, figlio11, padre, amici) · addio
   CPM_SEC (10) · CPM_DA (0.3) · CPM_FLAG=__X · CPM_ETI=etichetta · CPM_FPS (15). Scrive out/filma-3819/<caso><eti>.mp4 */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri, OUT as O1610 } from './braccia-passi-1610.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const E = process.env, OUT = 'out/filma-3819/'; fs.mkdirSync(OUT, { recursive: true });
const SEC = +(E.CPM_SEC || 10), DA = +(E.CPM_DA || 0.3), FPS = +(E.CPM_FPS || 15), ETI = E.CPM_ETI || '', FL = (E.CPM_FLAG || '').split(',').filter(Boolean);
const CLUB = { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f4', nat: '🇮🇹', lg: 'Lega A' };
const BASE = { name: 'Probe Uno', nation: 'Italia', avatarId: 3, season: 6, week: 1, age: 24, club: CLUB, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }] };
const V = (st, s) => ({ life: { stage: st, name: 'Giulia', since: { s, w: 1 } } });
const CHI = { amici: {}, padre: { famiglia: { padre: { nome: 'Carlo Uno' } } }, figlio2: V('genitore', 4), figlio5: V('genitore', 1), figlio11: { ...V('genitore', 1), season: 12 } };
const caso = c => { const [k, a, b] = c.split(':');
  if (k === 'ritiro') { if (E.CPM_ALTO) { SCENE.ritiro3819 = [SCENE.ritiro[0], SCENE.ritiro[1], +E.CPM_ALTO]; return ['ritiro3819', { modo: a }]; } return ['ritiro', { modo: a }]; }/* CPM_ALTO=480: la forma della scheda del gioco (412x480), non tutto schermo */
  if (k === 'estate') { SCENE['estate' + a + (b || '')] = ['EstateStage2950', { player: { ...BASE, ...(CHI[b || 'figlio5'] || {}) }, k: 'vacanza', ep: +a, v: 0 }, 915]; return ['estate' + a + (b || ''), {}]; }
  if (k === 'addio') { const an = +(a || 5); SCENE['addio' + an] = ['AddioStage2813', { ora: 'day', club: CLUB, player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 1 + an, week: 30, age: 33, jerseyNum: 9, club: CLUB, life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 }, kidS: 1 } } }, 915]; return ['addio' + an, {}]; }
  if (SCENE[k]) return [k, {}]; throw new Error('caso sconosciuto ' + c); };
/* CPM_VISTA=vicino: la camera del gioco ritagliata sul gruppo di corpi che si muovono · lato: camera di profilo a 7 u dal gruppo, altezza 1,3 */
const VISTA = E.CPM_VISTA || ''; if (E.CPM_ZK) FL.push('__ZK3819=' + E.CPM_ZK); if (E.CPM_LATO) FL.push('__LATO3819=' + E.CPM_LATO);
const CONTA = `const P=window.__P1610;if(!P)return;const D=window.__CPM_R481_DBG||window.__CPM_PALCO_DBG;if(!D)return;const F=window.__F3819=window.__F3819||[];P.k3819=(P.k3819||0)+1;if(P.t<__DA__*1000||P.k3819%__OGNI__)return;
const T=THREE,v=new T.Vector3(),c=D.cam,R=D.renderer,el=R.domElement,W=el.width,H=el.height,L=[],m=P.m3819=P.m3819||new Map();
for(const u of (D.uomini||D.S.gente||[])){const a=u&&u.av;if(!a||!a.visible||a.scale.x<0||(u.o&&/tifoso|staff/.test(u.o.ruolo||'')))continue;const w=a.getWorldPosition(new T.Vector3());const q=m.get(a);m.set(a,w.clone());L.push({w,mv:q?w.distanceTo(q):0,h:(u.h||1.8)});}
const mov=L.filter(x=>x.mv>0.02);const G=(window.__TUTTI3819?L:(mov.length?mov:L));if(!G.length)return;
const S0=P.salta,ren=cm=>{P.salta=false;const B=window.__B80,on=B&&B.on;if(B)B.on=false;R.render(D.scene,cm);F.push(el.toDataURL('image/jpeg',0.85));P.salta=S0;if(B)B.on=on;};
if('__VISTA__'==='lato'){const ce=new T.Vector3();G.forEach(x=>ce.add(x.w));ce.multiplyScalar(1/G.length);const cm=P.c3819=P.c3819||new T.PerspectiveCamera(32,W/H,0.1,300);const dir=new T.Vector3().subVectors(c.position,ce);dir.y=0;dir.normalize();const sg=+(window.__LATO3819||1),an=1.13*sg,lat=new T.Vector3(dir.x*Math.cos(an)-dir.z*Math.sin(an),0,dir.x*Math.sin(an)+dir.z*Math.cos(an));
 let sp=0;G.forEach(x=>sp=Math.max(sp,x.w.distanceTo(ce)));const d=Math.max(4,sp*1.6+2.5);if(!P.l3819)P.l3819=ce.clone().addScaledVector(lat,d);cm.position.lerp(P.l3819.copy(ce).addScaledVector(lat,d).setY(1.25),1);cm.lookAt(ce.x,0.95,ce.z);cm.aspect=W/H;cm.updateProjectionMatrix();ren(cm);return;}
c.updateMatrixWorld(true);let x0=9,x1=-9,y0=9,y1=-9;let nn=0;for(const x of G){v.copy(x.w);v.y+=0.9;v.project(c);if(!(v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1))continue;nn++;for(const dy of [0,1.9]){v.copy(x.w);v.y+=dy;v.project(c);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}}if(!nn){x0=-0.5;x1=0.5;y0=-0.5;y1=0.5;}
const l=W*+(window.__ZK3819||0.5),cx=(x0+x1)/2*W/2+W/2,cy=H/2-(y0+y1)/2*H/2,pr=P.z3819;const z=[cx,cy,l];if(pr)for(let i=0;i<3;i++)z[i]=pr[i]+(z[i]-pr[i])*0.06;P.z3819=z;
c.setViewOffset(W,H,z[0]-z[2]/2,z[1]-z[2]*H/W/2,z[2],z[2]*H/W);ren(c);c.clearViewOffset();`;
const srv = await startServer(), br = await launchBrowser();
try { for (const c of (process.argv[2] || 'ritiro:arrivo').split(',')) { const [nome, props] = caso(c), foto = []; for (let t = DA; t <= SEC; t += 1 / FPS) foto.push(+t.toFixed(4));
    const eti = '-' + c.replace(/:/g, '-') + ETI, d = OUT + c.replace(/:/g, '-') + ETI + '-fot/'; fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    let files = [], r;
    if (!VISTA) { r = await apri(br, srv.address().port, nome, { props, sec: SEC + 0.2, foto, eti, flag: FL }); files = r.files; }
    else { let got = []; r = await apri(br, srv.address().port, nome, { props, sec: SEC + 0.2, eti, flag: FL, conta: CONTA.replace('__VISTA__', VISTA).replace('__DA__', DA).replace('__OGNI__', String(Math.round(30 / FPS))),
        pagina: async p => { const cx = p.context(), k = cx.close.bind(cx); cx.close = async () => { got = await p.evaluate(() => window.__F3819 || []).catch(() => []); return k(); }; } });
      got.forEach((u, i) => { const f = d + 'x' + i + '.jpg'; fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); files.push(f); }); }
    if (!files.length) { console.log(c, 'NESSUNA FOTO', r.mont, r.pe[0] || ''); continue; }
    files.forEach((f, i) => fs.renameSync(f, d + String(i).padStart(4, '0') + '.jpg'));
    const mp4 = OUT + c.replace(/:/g, '-') + ETI + '.mp4';
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', d + '%04d.jpg', '-vf', 'scale=412:-2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', mp4]);
    console.log(c, '->', mp4, files.length, 'foto', r.pe.length ? 'errori ' + r.pe[0] : ''); }
} finally { await br.close().catch(() => {}); srv.close(); }
