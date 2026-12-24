#!/usr/bin/env node
/* [giro 1583 · PO-1810] GUARDIANO: nella premiazione di una coppa (forzata, corpi 3D accesi, camera del gioco) i compagni che alzano le braccia
   (cielo577) non sono copie: almeno 3 pose diverse (omero o avambraccio di un braccio lontani piu' di 0,25 nelle coordinate del corpo) e
   almeno un pugno chiuso (dita >= 100 gradi fra nocche e punta). Rosso FL=__CPM_NO_G1583: tutti uguali e nessun pugno. FOTO=<prefisso>
   salva <prefisso>-cielo.png (412 x 3). */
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
{const t0=Date.now();while(Date.now()-t0<90000){const ok=await page.evaluate(()=>{const A=window.__CPM_AV1029&&window.__CPM_AV1029();return !!A&&A.some(a=>a&&a.proc&&a.proc._isHero&&a._gName==='applauso577'&&a._gAct&&a._gAct.time>1.5);});if(ok)break;await sleep(500);}}
{const t0=Date.now();while(Date.now()-t0<120000){const ok=await page.evaluate(()=>{const A=window.__CPM_AV1029&&window.__CPM_AV1029();return !!A&&A.filter(a=>a&&a._gName==='cielo577').length>=3;});if(ok)break;await sleep(1000);}console.log('cielo dopo',(Date.now()-t0)/1000);await sleep(+(process.env.DOPO||6)*1000);await page.screenshot({path:(process.env.FOTO||'/tmp/an/x')+'-cielo.png'});}

const smp=[];for(let k=0;k<12;k++){smp.push(await page.evaluate(()=>{const T=THREE;const A=window.__CPM_AV1029();const o=[];for(const a of A){if(!a||!a.root||!/^cielo/.test(a._gName||''))continue;const vis=x=>{for(let y=x;y;y=y.parent)if(!y.visible)return false;return true;};let sm=null;a.root.traverse(x=>{if(!sm&&x.isSkinnedMesh&&vis(x))sm=x;});if(!sm)continue;const B={};for(const x of sm.skeleton.bones)B[x.name]=x;const P=n=>B[n].getWorldPosition(new T.Vector3());
 const w=P('upperarm_l').distanceTo(P('upperarm_r'));const up=P('neck_01').sub(P('pelvis')).normalize();const r=P('upperarm_r').sub(P('upperarm_l'));r.addScaledVector(up,-r.dot(up)).normalize();const f=new T.Vector3().crossVectors(up,r);
 const row={n:a.proc._num,g:a._gName};for(const l of ['l','r']){const S=P('upperarm_'+l),E=P('lowerarm_'+l),H=P('hand_'+l),M=B['middle_01_'+l]?P('middle_01_'+l):null,M3=B['middle_03_'+l]?P('middle_03_'+l):null;
  const fa=H.clone().sub(E).normalize(),ua=E.clone().sub(S).normalize();const ang=(x,y)=>Math.acos(Math.max(-1,Math.min(1,x.dot(y))))*57.3;
  row['polso_'+l]=M?+ang(fa,M.clone().sub(H).normalize()).toFixed(0):null;row['dita_'+l]=(M&&M3)?+ang(M.clone().sub(H).normalize(),M3.clone().sub(M).normalize()).toFixed(0):null;
  row['quota_'+l]=+(H.clone().sub(P('head')).dot(up)/w).toFixed(2);row['ua_'+l]=[ua.dot(r),ua.dot(up),ua.dot(f)].map(x=>+x.toFixed(2));row['fa_'+l]=[fa.dot(r),fa.dot(up),fa.dot(f)].map(x=>+x.toFixed(2));}
 o.push(row);}return o;}));await sleep(400);}
const per={};for(const fr of smp)for(const x of fr)(per[x.n]=per[x.n]||[]).push(x);
const X=Object.values(per).map(L=>L[L.length-1]);for(const x of X)console.log('CIELO',JSON.stringify(x));
const vec=x=>[...x.ua_l,...x.fa_l,...x.ua_r,...x.fa_r];const gruppi=[];for(const x of X){const v=vec(x);if(!gruppi.some(g=>Math.max(...g.map((c,i)=>Math.abs(c-v[i])))<=0.25))gruppi.push(v);}
const pugni=X.filter(x=>Math.max(x.dita_l||0,x.dita_r||0)>=100).length;
console.log('N1583',await page.evaluate(()=>window.__CPM_N1583));
await b.close(); srv.close();
const rosso=FLAG.includes('__CPM_NO_G1583');console.log('compagni a braccia al cielo',X.length,'pose diverse',gruppi.length,'con un pugno chiuso',pugni);
if(X.length<3){console.log('NON GIUDICATO');process.exit(2);}
if(rosso){if(gruppi.length===1&&pugni===0){console.log('ROSSO cade come deve');process.exit(0);}console.log('ROSSO NON CADE');process.exit(1);}
if(gruppi.length>=3&&pugni>=1){console.log('VERDE OK');process.exit(0);}console.log('VERDE ROTTO');process.exit(1);
