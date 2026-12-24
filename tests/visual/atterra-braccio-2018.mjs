#!/usr/bin/env node
/* [giro 2018 · PO-2245] GUARDIANO: NEL TUFFO, ALL'ATTERRAGGIO, IL BRACCIO SINISTRO DEL PORTIERE NON GIRA DI COLPO. Con il corpo steso il «su» della regola delle spalle (_spalle146) si annullava e
   cambiava verso. Scena gi55 (tiro), esito forzato «parato», corpi accesi; per ogni fotogramma (passo di scena <= 0,06 s) di quanto ruotano omero e avambraccio sinistri rispetto alla radice.
   Verde: clip gk-dive giocata, almeno 50 fotogrammi, nessun salto >= 100 gradi da 1,25 s di clip in poi. Rosso (__CPM_NO_G2018): almeno uno (misurato 106-174, sei in 0,3 s).
   Il braccio destro alla presa e' del guardiano tuffo-braccio-2000, da cui viene la sonda. */
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const SAMPLER = "(function(){window.__SNAP=[];window.__SNAPN={fr:0,ossa:0};const st=new Map();let tPrev=null;\nconst RX=[/^(upperarm_r|(mixamorig:?)?RightArm)$/i,/^(upperarm_l|(mixamorig:?)?LeftArm)$/i,/^(lowerarm_r|(mixamorig:?)?RightForeArm)$/i,/^(lowerarm_l|(mixamorig:?)?LeftForeArm)$/i,/^(spine_03|(mixamorig:?)?Spine2)$/i,/^(thigh_r|(mixamorig:?)?RightUpLeg)$/i,/^(thigh_l|(mixamorig:?)?LeftUpLeg)$/i,/^(head|(mixamorig:?)?Head)$/i,/^clavicle_r$/i,/^clavicle_l$/i,/^pelvis$/i,/^spine_01$/i,/^hand_r$/i];\nconst f=()=>{try{const AV=window.__CPM_AV1029&&window.__CPM_AV1029();const t=window.__CPM_SCENET||0;const ph=window.__CPM_PHASE&&window.__CPM_PHASE();const dts=tPrev==null?0:t-tPrev;tPrev=t;\n if(AV&&window.THREE&&/^hl_/.test(ph||'')&&dts>0&&dts<=0.06){window.__SNAPN.fr++;AV.forEach((a,i)=>{const vis=(()=>{if(!a||!a.root)return false;for(let x=a.root;x;x=x.parent)if(x.visible===false)return false;return true;})();let S0=st.get(a);if(!vis){if(S0){S0.q=[];S0.d=[];}return;}if(S0&&S0.p!==a.proc){S0.q=[];S0.d=[];}const R=a.visualRoot||a.root;let S=st.get(a);\n  if(!S){S={b:[],q:[]};R.traverse(o=>{if(o.isBone)for(let k=0;k<RX.length;k++)if(!S.b[k]&&RX[k].test(o.name))S.b[k]=o;});st.set(a,S);}\n  const rq=new THREE.Quaternion();R.updateMatrixWorld(true);R.getWorldQuaternion(rq);const ri=rq.clone().invert();\n  S.b.forEach((b,k)=>{if(!b)return;window.__SNAPN.ossa++;const q=new THREE.Quaternion();b.getWorldQuaternion(q);q.premultiply(ri);const p=S.q[k];const ch=b.children.find(c=>c.isBone);let dv=null;if(ch){const p0=new THREE.Vector3(),p1=new THREE.Vector3();b.getWorldPosition(p0);ch.getWorldPosition(p1);dv=p1.sub(p0).normalize().applyQuaternion(ri);}const pd=S.d?S.d[k]:null;const dang=(pd&&dv)?+(pd.angleTo(dv)*57.3).toFixed(0):null;(S.d=S.d||[])[k]=dv;\n   if(p){const ang=2*Math.acos(Math.min(1,Math.abs(p.dot(q))))*180/Math.PI;if(ang>(window.__SNAPMIN||70)&&window.__SNAP.length<400)window.__SNAP.push({i,k,ang:+ang.toFixed(0),dang,t:+t.toFixed(2),dt:+dts.toFixed(3),ph,g:a._gName||null,g0:S.g||null,loco:a._a&&a._a.run?1:0,hero:a.proc&&a.proc._isHero?1:0,lod:a._cgLod,lod0:S.lod,gk:a._isGk?1:0,c:(a._gAct&&a._gAct.getClip)?a._gAct.getClip().name:null,ct:a._gAct?+a._gAct.time.toFixed(2):null,w:+(a._gw||0).toFixed(2)});}\n   S.q[k]=q;});S.g=a._gName||null;S.p=a.proc;S.lod=a._cgLod;});}}catch(e){} requestAnimationFrame(f);};requestAnimationFrame(f);})();\n";
async function corsa(b, port, rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__SNAPMIN = 40; if (r) window.__CPM_NO_G2018 = 1; }, rosso);
  await page.addInitScript({ content: SAMPLER });
  try {
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
    const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
    await page.evaluate(() => window.__CPM_FORCE_SIT(55, true)).catch(() => {});
    { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await sc()) - s0 < 0.8) await sleep(80); }
    await page.mouse.click(206, 560).catch(() => {});
    await page.evaluate(() => { window.__SNAP.length = 0; window.__SNAPN.fr = 0; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); }).catch(() => {});
    let clip = null; const c0 = await sc(), t0 = Date.now();
    while (Date.now() - t0 < 120000 && (await sc()) - c0 < 4) { const c = await page.evaluate(() => { const a = (window.__CPM_AV1029() || []).find(x => x && x._isGk && x._gAct && /gk-dive/.test(x._gAct.getClip().name)); return a ? a._gAct.getClip().name : null; }).catch(() => null); if (c) clip = c; await sleep(200); }
    const r = await page.evaluate(() => ({ s: window.__SNAP.filter(e => e.gk && [1, 3].includes(e.k) && e.ang >= 100 && e.c === 'gk-dive' && e.ct >= 1.25).map(e => [e.k, e.ang, e.ct]), fr: window.__SNAPN.fr }));
    return { clip, ...r };
  } finally { await page.close(); }
}
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const una = async rosso => { let r = null; for (let i = 0; i < 2 && !(r && r.clip === 'gk-dive' && r.fr >= 50); i++) r = await corsa(b, port, rosso); return r; };/* il tuffo non giocato (parata bassa) si rifa' una volta */
let ok = false;
try { const [v, r] = await Promise.all([una(false), una(true)]);
  const okV = v.clip === 'gk-dive' && v.fr >= 50 && !v.s.length, okR = r.clip === 'gk-dive' && r.fr >= 50 && r.s.length >= 1; ok = okV && okR;
  console.log(`verde ${okV ? 'OK' : 'ROSSO'} ${JSON.stringify(v)}\nrosso ${okR ? 'OK, il difetto torna' : 'NON SEPARA'} ${JSON.stringify(r)}`);
} finally { await b.close(); srv.close(); }
console.log(ok ? "✅ atterra-braccio-2018: il braccio sinistro del portiere non gira all'atterraggio (rosso confermato)" : '❌ atterra-braccio-2018'); process.exit(ok ? 0 : 1);
