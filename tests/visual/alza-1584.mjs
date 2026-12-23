#!/usr/bin/env node
/* [giro 1584 · PO-1811] GUARDIANO: nella premiazione di una coppa (forzata, corpi 3D accesi, camera del gioco) l'eroe che alza il trofeo
   lo tiene davvero: polsi entro 3 cm dal punto di presa ai lati della base, gomiti piegati (<= 155 gradi), spalle non tirate su (spalla
   <= 0,12 larghezze sopra la base del collo). Rosso FL=__CPM_NO_G1584: braccia tese (gomiti >= 165). FOTO=<prefisso> salva -lift.png. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const FLAG=(process.env.FL||'').split(',').filter(Boolean);
const srv = await startServer(); const b = await launchBrowser();
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const O=T.WebGLRenderer;const N=function(o){const rr=new O(o);const r0=rr.render.bind(rr);rr.render=(sc,cam)=>{if(sc&&sc.isScene&&cam&&cam.isPerspectiveCamera){window.__CAM=cam;window.__SC=sc;window.__CV=rr.domElement;}return r0(sc,cam);};return rr;};N.prototype=O.prototype;T.WebGLRenderer=N;},5); for (const k of f) window[k] = 1; }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Coppa1582' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 3 }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday','formations','walkout','playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate((k) => window.__CPM_FORCE_CEREMONY({ kind: k, name: k === 'int' ? 'KORWARD CHAMPIONS CUP' : k === 'league' ? "CAMPIONI D'ITALIA" : 'COPPA NAZIONALE' }), process.env.CPM_KIND || 'cup')/* CPM_KIND: cup | int | league */;
{const t0=Date.now();while(Date.now()-t0<150000){const ok=await page.evaluate(()=>{const A=window.__CPM_AV1029&&window.__CPM_AV1029();return !!A&&A.some(a=>a&&a.proc&&a.proc._isHero&&a._gName==='lift'&&a._gAct&&a._gAct.time>(+window.__LT||1.2));});if(ok)break;await sleep(300);}console.log('lift dopo',(Date.now()-t0)/1000);}
await page.evaluate(t=>window.__LT=t,process.env.LT||'1.2');
const R=[];for(let k=0;k<+(process.env.NS||10);k++){R.push(await page.evaluate(()=>{const T=THREE;const A=window.__CPM_AV1029();const a=A.find(a=>a&&a.proc&&a.proc._isHero);if(!a)return null;let tg=null;window.__SC.traverse(o=>{if(!tg&&o._kind24!==undefined)tg=o;});
 const vis=x=>{for(let y=x;y;y=y.parent)if(!y.visible)return false;return true;};let sm=null;a.root.traverse(x=>{if(!sm&&x.isSkinnedMesh&&vis(x))sm=x;});const B={};for(const x of sm.skeleton.bones)B[x.name]=x;const P=n=>B[n].getWorldPosition(new T.Vector3());
 const w=P('upperarm_l').distanceTo(P('upperarm_r'));const ang=(a,b,c)=>{const u=a.clone().sub(b).normalize(),v=c.clone().sub(b).normalize();return +(Math.acos(Math.max(-1,Math.min(1,u.dot(v))))*57.3).toFixed(0);};
 const o={g:a._gName,clip:a._gAct&&a._gAct.getClip().name,t:a._gAct&&+a._gAct.time.toFixed(2),kind:tg&&tg._kind24};
 if(tg){tg.updateMatrixWorld(true);const PZ=tg._kind24==='league'?[0.55,0.14]:[+(window.__GX||0.37),+(window.__GY||0.40)];const g=[-PZ[0],PZ[0]].map(x=>new T.Vector3(x,PZ[1]-0.04/tg.scale.y,0).applyMatrix4(tg.matrixWorld));const hl=P('hand_l'),hr=P('hand_r');
  const dl=Math.min(hl.distanceTo(g[0]),hl.distanceTo(g[1])),dr=Math.min(hr.distanceTo(g[0]),hr.distanceTo(g[1]));o.presa=[+dl.toFixed(3),+dr.toFixed(3)];o.manici=+g[0].distanceTo(g[1]).toFixed(3);o.mani=+hl.distanceTo(hr).toFixed(3);
  const pm=P('middle_01_l');o.palmo_l=+pm.distanceTo(g[0]<g[1]?g[0]:g[0]).toFixed(2);}
 {const L=P('upperarm_l').distanceTo(P('lowerarm_l'))+P('lowerarm_l').distanceTo(P('hand_l'));o.geo={L:+L.toFixed(3),spY:+P('upperarm_l').y.toFixed(3),polsoY:+P('hand_l').y.toFixed(3),testaY:+P('head').y.toFixed(3),coppaY:tg?+tg.position.y.toFixed(3):null,scala:tg?+tg.scale.y.toFixed(3):null,dita:+P('middle_03_l').y.toFixed(3),dxz:tg?+Math.hypot(tg.position.x-P('head').x,tg.position.z-P('head').z).toFixed(3):null};}o.gomito=[ang(P('upperarm_l'),P('lowerarm_l'),P('hand_l')),ang(P('upperarm_r'),P('lowerarm_r'),P('hand_r'))];o.sw=+w.toFixed(3);
 const up=P('neck_01').sub(P('pelvis')).normalize();o.spalle=+((P('upperarm_l').add(P('upperarm_r')).multiplyScalar(0.5).sub(P('neck_01'))).dot(up)/w).toFixed(2);
 o.clav=[P('clavicle_l'),P('clavicle_r')].map((c,i)=>+(P(i?'upperarm_r':'upperarm_l').sub(c).normalize().dot(up)).toFixed(2));
 const ua=[P('lowerarm_l').sub(P('upperarm_l')).normalize(),P('lowerarm_r').sub(P('upperarm_r')).normalize()];o.par=+(Math.acos(Math.min(1,ua[0].dot(ua[1])))*57.3).toFixed(0);
 return o;}));await sleep(500);}
for(const x of R)console.log('LIFT',JSON.stringify(x));
const V=R.filter(x=>x&&x.presa);const presa=Math.max(...V.map(x=>Math.max(...x.presa))),gom=Math.max(...V.map(x=>Math.max(...x.gomito))),sp=Math.max(...V.map(x=>x.spalle));
console.log('campioni',V.length,'presa max',presa.toFixed(3),'gomito max',gom,'spalle max',sp);
await page.screenshot({path:(process.env.FOTO||'/tmp/an/x')+'-lift.png'});
await b.close(); srv.close();
const rosso=FLAG.includes('__CPM_NO_G1584');
if(V.length<3){console.log('NON GIUDICATO');process.exit(2);}
if(rosso){if(gom>=165){console.log('ROSSO cade come deve');process.exit(0);}console.log('ROSSO NON CADE');process.exit(1);}
if(presa<=0.03&&gom<=155&&sp<=0.12){console.log('VERDE OK');process.exit(0);}console.log('VERDE ROTTO');process.exit(1);
