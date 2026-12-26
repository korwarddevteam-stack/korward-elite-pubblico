#!/usr/bin/env node
/* [giro 2774] SONDA (non guardiano): GLI OGGETTI A CONTATTO COL CORPO VISTI DA VICINO (Antonio 25/12 21:29: «tutti i dettagli delle scene 3D»).
   Al secondo chiesto ferma la scena e fotografa testa e mani di ogni persona nel quadro da due lati, un foglio per scena.
   Uso: node macro-2774.mjs <Componente|-> <nome> '<props>'   ('-' = scena di zfight-scene-1241) · CPM_T=3,6 secondi · CPM_FLAG · CPM_MAX persone (6) · CPM_COSA=testa,mani → out/macro-2774/<nome>.jpg */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const [comp, nome, pr = '{}'] = process.argv.slice(2), E = process.env, P = JSON.parse(pr), OUT = 'out/macro-2774/'; fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
if (P.club) P.club = { ...CLUB, ...(P.club === 1 ? {} : P.club) }; if (P.player) P.player = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: CLUB, beni24: [], jerseyNum: 9, life: { stage: 'genitore', name: 'Giulia', since: { s: 6, w: 1 } }, teammates: [{ name: 'Luca Bassani', position: 'Difensore' }, { name: 'Tiago Moreira', position: 'Centrocampista' }, { name: 'Jonas Keller', position: 'Attaccante' }], ...P.player };
if (comp !== '-') SCENE[nome] = [comp, P, 915]; const TT = (E.CPM_T || '4').split(',').map(Number), MAX = +(E.CPM_MAX || 6), COSA = (E.CPM_COSA || 'testa,mani').split(',');
const conta = `const P=window.__P1610;if(!P||!P.s||!P.r)return;const M=window.__MC=window.__MC||{t0:P.t,F:[],T:${JSON.stringify(TT)}};if(!M.T.length||(P.t-M.t0)/1000<M.T[0])return;const tt=M.T.shift();
 const T=THREE,S=P.s,c0=P.c,g=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);S.updateMatrixWorld(true);c0.updateMatrixWorld(true);const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(c0.projectionMatrix,c0.matrixWorldInverse));
 const seen=new Set(),L=[];S.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const r=o.skeleton.bones.find(q=>/^(pelvis|hips|mixamorigHips)$/i.test(q.name));if(!r||seen.has(r))return;seen.add(r);const B={};r.traverse(q=>{if(q.isBone&&!B[q.name])B[q.name]=q;});if(!B.head||!B.hand_l)return;let t=r;while(t.parent&&t.parent!==S&&!t.userData.chi240)t=t.parent;const c=t.userData.chi240||{};const h=g(B.head);if(!fr.containsPoint(h))return;L.push({B,n:(c.nome||c.ruolo||'?').slice(0,16),d:h.distanceTo(c0.position),h});});L.sort((a,b)=>a.d-b.d);
 const el=P.r.domElement,cam=new T.PerspectiveCamera(30,el.width/el.height,0.02,200),pc=P.c,ps=P.salta;P.salta=false;const S0=window.__B80,on=S0&&S0.on;if(S0)S0.on=false;
 const scatta=(chi,cosa,o,dir,al)=>{const d=al/2/Math.tan(15*Math.PI/180)*Math.max(1,0.75);cam.position.copy(o).addScaledVector(dir.normalize(),d);cam.up.set(0,1,0);cam.lookAt(o);cam.updateMatrixWorld(true);P.r.render(S,cam);M.F.push([tt,chi,cosa,el.toDataURL('image/jpeg',0.9)]);};
 for(const p of L.slice(0,${MAX})){const B=p.B,sc=Math.max(0.5,g(B.head).distanceTo(g(B.pelvis||B.head))/0.62);let av=new T.Vector3();if(B.ball_l&&B.foot_l)av.add(g(B.ball_l)).sub(g(B.foot_l));if(B.ball_r&&B.foot_r)av.add(g(B.ball_r)).sub(g(B.foot_r));av.y=0;if(av.lengthSq()<1e-6)av.set(0,0,1);av.normalize();const la=new T.Vector3(av.z,0,-av.x);
  if(${COSA.includes('testa')}){const o=p.h.clone();o.y+=0.06*sc+${+(E.CPM_SU||0)};scatta(p.n,'testa davanti',o,av.clone().addScaledVector(la,0.55),${+(E.CPM_LARGO||0.62)}*sc);scatta(p.n,'testa dietro',o,av.clone().multiplyScalar(-0.7).addScaledVector(la,-0.8),${+(E.CPM_LARGO||0.62)}*sc);}
  if(${COSA.includes('mani')})for(const l of ['l','r']){const o=g(B['middle_01_'+l]||B['hand_'+l]),s=l==='l'?1:-1;scatta(p.n,'mano '+l+' fuori',o,av.clone().multiplyScalar(0.8).addScaledVector(la,0.9*s).add(new T.Vector3(0,0.25,0)),0.5*sc);scatta(p.n,'mano '+l+' dentro',o,av.clone().multiplyScalar(0.9).addScaledVector(la,-0.7*s).add(new T.Vector3(0,0.35,0)),0.5*sc);}}
 P.salta=ps;P.c=pc;if(S0)S0.on=on;`;
const srv = await startServer(), b = await launchBrowser(); let F = [];
const r = await apri(b, srv.address().port, nome, { sec: Math.max(...TT) + 0.3, conta, flag: (E.CPM_FLAG || '').split(',').filter(Boolean), props: comp === '-' ? P : {}, eti: 'mc', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { F = await p.evaluate(() => (window.__MC || {}).F || []).catch(() => []);console.log(JSON.stringify(await p.evaluate(() => [window.__CPM_G2775, (window.__CPM_F1019 || {}).spalla2778, (window.__CPM_F1019 || {}).errore]).catch(() => 0))); return k(); }; } });
await b.close(); srv.close(); const D = OUT + nome + '/'; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); F.forEach(([t, chi, cosa, u], i) => { fs.writeFileSync(`${D}${String(i).padStart(3, '0')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }); fs.writeFileSync(D + 'indice.json', JSON.stringify(F.map(x => x.slice(0, 3))));
execFileSync('python3', ['-c', `
import json,sys
from PIL import Image,ImageDraw
D=sys.argv[1];I=json.load(open(D+'indice.json'));n=int(sys.argv[3]);w,h=330,300
if I:
  O=Image.new('RGB',(w*n,h*((len(I)+n-1)//n)));d=ImageDraw.Draw(O)
  for i,x in enumerate(I):
    m=Image.open(D+'%03d.jpg'%i);a=m.width/m.height;L=min(m.width,m.height*w/h);H=L*h/w;m=m.crop((int((m.width-L)/2),int((m.height-H)/2),int((m.width+L)/2),int((m.height+H)/2))).resize((w,h));X,Y=i%n*w,i//n*h;O.paste(m,(X,Y));d.rectangle((X,Y,X+w,Y+13),fill=(0,0,0));d.text((X+3,Y+1),'%ss %s %s'%tuple(x),fill=(255,255,0))
  O.save(sys.argv[2],quality=86)
`, D, OUT + nome + '.jpg', String(COSA.length === 2 ? 6 : COSA[0] === 'testa' ? 4 : 4)]);
console.log(nome, 'su', r.su, r.mont === true ? '' : r.mont, 'foto', F.length, r.pe.join('|'), r.err1610 || '');
