#!/usr/bin/env node
/* [giro 1582 · PO-1809] GUARDIANO: nella premiazione di una coppa (forzata, corpi 3D accesi, camera del gioco) chi suona applauso577 batte le
   mani davvero: distanza minima fra le mani <= 0,35 larghezze di spalle e mani sotto la linea delle spalle (davanti al petto). Rosso
   FL=__CPM_NO_G1582: le mani non si uniscono mai (>= 0,6). FOTO=<prefisso> salva <prefisso>-eroe.png e <prefisso>-coro.png (412 x 3). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const FLAG=(process.env.FL||'').split(',').filter(Boolean);
const srv = await startServer(); const b = await launchBrowser();
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const O=T.WebGLRenderer;const N=function(o){const rr=new O(o);const r0=rr.render.bind(rr);rr.render=(sc,cam)=>{if(sc&&sc.isScene&&cam&&cam.isPerspectiveCamera){window.__CAM=cam;window.__CV=rr.domElement;}return r0(sc,cam);};return rr;};N.prototype=O.prototype;T.WebGLRenderer=N;},5); for (const k of f) window[k] = 1; }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Coppa1582' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 3 }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday','formations','walkout','playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate((k) => window.__CPM_FORCE_CEREMONY({ kind: k, name: k === 'int' ? 'KORWARD CHAMPIONS CUP' : k === 'league' ? "CAMPIONI D'ITALIA" : 'COPPA NAZIONALE' }), process.env.CPM_KIND || 'cup')/* CPM_KIND: cup | int | league */;
{const t0=Date.now();while(Date.now()-t0<90000){const ok=await page.evaluate(()=>{const A=window.__CPM_AV1029&&window.__CPM_AV1029();return !!A&&A.some(a=>a&&a.proc&&a.proc._isHero&&a._gName==='applauso577'&&a._gAct&&a._gAct.time>1.5);});if(ok)break;await sleep(500);}await page.screenshot({path:(process.env.FOTO||'/tmp/an/x')+'-eroe.png'});}
{const t0=Date.now();while(Date.now()-t0<120000){const ok=await page.evaluate(()=>{const A=window.__CPM_AV1029&&window.__CPM_AV1029();return !!A&&A.filter(a=>a&&a._gName==='cielo577').length>=3;});if(ok)break;await sleep(1000);}console.log('cielo dopo',(Date.now()-t0)/1000);await sleep(+(process.env.DOPO||6)*1000);}

const smp=[];for(let k=0;k<30;k++){smp.push(await page.evaluate(()=>{const T=THREE;const A=window.__CPM_AV1029();const o=[];for(const a of A){if(!a||!a.root||a._gName!=='applauso577')continue;const vis=x=>{for(let y=x;y;y=y.parent)if(!y.visible)return false;return true;};let sm=null;a.root.traverse(x=>{if(!sm&&x.isSkinnedMesh&&vis(x))sm=x;});if(!sm)continue;const B={};for(const x of sm.skeleton.bones)B[x.name]=x;const P=n=>B[n].getWorldPosition(new T.Vector3());const w=P('upperarm_l').distanceTo(P('upperarm_r'));const up=P('neck_01').sub(P('pelvis')).normalize();const mid=P('upperarm_l').add(P('upperarm_r')).multiplyScalar(0.5);
 o.push([a.proc._num,+(P('hand_l').distanceTo(P('hand_r'))/w).toFixed(2),+(P('hand_l').add(P('hand_r')).multiplyScalar(0.5).sub(mid).dot(up)/w).toFixed(2)]);}return o;}));await sleep(90);}
const per={};for(const f of smp)for(const [n,d,h] of f)(per[n]=per[n]||[]).push([d,h]);let ok=0,rot=0,tot=0;for(const n in per){const D=per[n].map(x=>x[0]),H=per[n].map(x=>x[1]);const mn=Math.min(...D),hm=H.reduce((a,b)=>a+b,0)/H.length;tot++;if(mn<=0.35&&hm<-0.15)ok++;if(mn>=0.6)rot++;console.log('APPL',n,'dist min',Math.min(...D),'max',Math.max(...D),'quota media',(H.reduce((a,b)=>a+b,0)/H.length).toFixed(2));}
console.log('N1582',await page.evaluate(()=>window.__CPM_N1582));
await b.close(); srv.close();
const rosso=FLAG.includes('__CPM_NO_G1582');console.log('compagni che applaudono',tot,'mani che si toccano davanti al petto',ok,'mani mai unite',rot);
if(tot<2){console.log('NON GIUDICATO');process.exit(2);}
if(rosso){if(rot===tot){console.log('ROSSO cade come deve');process.exit(0);}console.log('ROSSO NON CADE');process.exit(1);}
if(ok===tot){console.log('VERDE OK');process.exit(0);}console.log('VERDE ROTTO');process.exit(1);
