#!/usr/bin/env node
/* [giro 2623 · PO-2850, Antonio 25/12 «Cura tutte le scene 3d»] GUARDIANO: IL PULLMAN DELL'ARRIVO E' UN PULLMAN VERO. 412x915, orologio a passi, pullman fermo. Raggi sulla fiancata verso
   la camera: A attorno a ogni ruota, fra gomma e labbro, si tocca la vasca scura e mai la carrozzeria · B dai finestrini si vedono i sedili e fra un sedile e l'altro si vede fuori, mai la carrozzeria
   · C le ruote poggiano a terra (0-4 cm) · D disegni della scena non piu' del rosso. Rosso __CPM_NO_G2623: A trova la carrozzeria, B non vede sedili. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const X = [3.95, -2.98, -4.42], XR = [4.1, -3.0, -4.3];
const conta = xs => `const K=window.__k=(window.__k||0)+1,P=window.__P1610;if(K===195&&P.s){const T=THREE,o={};try{let sc=null;P.s.updateMatrixWorld(true);P.s.traverse(x=>{if(!sc&&x.isMesh&&x.material&&x.material.userData&&x.material.userData.scocca2450)sc=x;});
 const bus=sc.parent,R=new T.Raycaster(),ms=[];bus.traverse(x=>{if(x.isMesh&&!x.isSkinnedMesh)ms.push(x);});R.camera=P.c;
 const da=(x,y)=>{const a=bus.localToWorld(new T.Vector3(x,y,-6)),b=bus.localToWorld(new T.Vector3(x,y,0));R.set(a,b.sub(a).normalize());return R.intersectObjects(ms,false).filter(h=>!h.object.material.transparent);};/* vetri e livrea (bucata sui passaruota) non contano */
 o.scocca=0;o.vasca=0;for(const x of ${JSON.stringify(xs)})for(let g=20;g<=160;g+=10){const a=g*Math.PI/180,h=da(x+0.56*Math.cos(a),0.54+0.56*Math.sin(a))[0];if(!h)continue;if(h.object===sc)o.scocca++;else if(h.object.name==='sotto')o.vasca++;}
 o.finestre=0;o.sedili=0;for(let x=-5.2;x<4.2;x+=0.19)for(const y of [2.0,2.3,2.6]){o.finestre++;const h=da(x,y)[0];const n=h?(h.object===sc?'scocca':h.object.name||h.object.geometry.type):'-';(o.h=o.h||{})[n]=(o.h[n]||0)+1;if(n==='salone')o.sedili++;}
 const G=window.__CPM_G1020||{};const rr=ms.filter(m=>m.geometry.type==='BufferGeometry'&&Math.abs(m.position.y-0.54)<1e-6&&Math.abs(Math.abs(m.position.z)-1.10)<1e-6);o.ruote=rr.length;o.terra=rr.map(m=>{return +((m.getWorldPosition(new T.Vector3()).y-0.52)*100).toFixed(1);});
 P.salta=false;P.r.info.autoReset=false;P.r.info.reset();P.r.render(P.s,P.c);o.disegni=P.r.info.render.calls;P.r.info.autoReset=true;P.salta=true;}catch(e){o.ecc=String(e&&e.message||e);}console.log('M2623'+JSON.stringify(o));}`;
const srv = await startServer(), b = await launchBrowser(); let rossi = 0;
const misura = async (flag, xs) => { let o = null; const r = await apri(b, srv.address().port, 'pullman', { sec: 6.7, flag, senzaCorpi: true, eti: '-a2623' + (flag.length ? 'r' : ''), props: { tod: 'night', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', c: '#6c1f2e', c2: '#f5f5f5' } }, conta: conta(xs), pagina: p => p.on('console', m => { const t = m.text(); if (t.startsWith('M2623')) o = JSON.parse(t.slice(5)); }) }); return { ...o, pe: r.pe || [] }; };
const V = await misura([], X), R = await misura(['__CPM_NO_G2623'], XR); console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const g = (n, ok, t) => { if (!ok) rossi++; console.log(`${ok ? '✅' : '❌'} ${n}: ${t}`); };
g('A passaruota', V.vasca >= 27 && V.scocca === 0, `vasca ${V.vasca}, carrozzeria ${V.scocca}`);
g('B finestrini', V.sedili >= 20 && !V.h.scocca, `sedili ${V.sedili} su ${V.finestre} raggi`);
g('C a terra', V.ruote === 6 && V.terra.every(y => y >= 0 && y <= 4), `${V.ruote} ruote, cm ${V.terra}`);
g('D costo', V.disegni <= R.disegni, `disegni ${V.disegni} contro ${R.disegni}`);
g('E errori', !V.ecc && !V.pe.length, V.ecc || V.pe.join(' ') || 'nessuno');
g('R rosso', R.scocca > 0 && R.sedili === 0, `carrozzeria ${R.scocca}, sedili ${R.sedili}`);
await b.close(); srv.close(); console.log(rossi ? `\n❌ pullman-arrivo-2623: ${rossi} controlli rossi` : '\n✅ pullman-arrivo-2623: VERDE'); process.exit(rossi ? 1 : 0);
