#!/usr/bin/env node
/* [giro 2614 PO-2841] GUARDIANO: gambe della squadra sotto la curva (festa e scuse), orologio della pagina a passi di 1/25 s.
   Giudica (1) il salto di velocita' piu' grande fra due fotogrammi nel primo secondo (partenza da fermi: era 5,3 u/s in un fotogramma)
   e (2) i fotogrammi in cui un corpo si sposta con la posa delle gambe identica a quella di prima (posa saltata dal risparmio di animazione).
   Verde: salto <= 1,5 u/s e 0 pose ferme. Il braccio rosso (__CPM_NO_G2614) deve dare salto >= 4 e pose ferme >= 10. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const PROBE = `window.__G2614=()=>{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];A.forEach((a,i)=>{if(!a||!a.root||a._team!=='home')return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
 if(!a._b14){a._b14={};a.root.traverse(b=>{if(b.isBone&&/^(foot_l|foot_r)$/.test(b.name)&&!a._b14[b.name])a._b14[b.name]=b;});}const L=a._b14.foot_l,R=a._b14.foot_r;if(!L||!R)return;
 const e=L.matrixWorld.elements,f=R.matrixWorld.elements,x=a.root.position.x,z=a.root.position.z;o.push([i,x,z,e[12]-x,e[13],e[14]-z,f[12]-x,f[13],f[14]-z]);});return o;};`;
async function braccio(rosso) {
  const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; if (o.r) window.__CPM_NO_G2614 = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' }; }, { r: rosso });
  await p.addInitScript({ content: PROBE });
  await openMatch(p, srv.address().port, { name: 'Curva2614' }); await sleep(2500);
  const ris = {};
  for (const tipo of ['festa', 'scuse']) {
    await p.evaluate(t => window.__CPM_FORCE_CEREMONY({ name: 'VITTORIA', kind: 'curva', light: true, curva: { tipo: t } }), tipo);
    await p.waitForFunction(() => window.__CPM_G2583 && window.__CPM_G2583.t != null, null, { timeout: 90000 });
    await p.evaluate(() => { const Q = window.__Q14 = []; window.__raf14 = window.requestAnimationFrame; let id = 1e6; window.requestAnimationFrame = f => { Q.push([++id, f]); return id; };
      let v = performance.now(); performance.now = () => v; window.__passo14 = ms => { v += ms; const L = Q.splice(0); for (const q of L) q[1](v); return window.__G2614(); }; window.__CPM_CERT_SET = 0.0001; });
    let prev = null, salto = 0, ferme = 0, moto = 0; const vp = {};
    for (let i = 0; i < 100; i++) { const A = await p.evaluate(() => window.__passo14(40)); const M = {}; for (const r of A) M[r[0]] = r;
      if (prev) for (const k in M) { const r = M[k], q = prev[k]; if (!q) continue; const v = Math.hypot(r[1] - q[1], r[2] - q[2]) / 0.04;
        if (i < 25 && vp[k] != null) salto = Math.max(salto, Math.abs(v - vp[k])); vp[k] = v;
        if (v > 0.5) { moto++; let d = 0; for (let j = 3; j < 9; j++) d = Math.max(d, Math.abs(r[j] - q[j])); if (d < 0.002) ferme++; } }
      prev = M; }
    await p.evaluate(() => { const L = window.__Q14.splice(0); window.requestAnimationFrame = window.__raf14; for (const q of L) window.requestAnimationFrame(q[1]); window.__CPM_G2583 = null; });
    ris[tipo] = { salto: +salto.toFixed(2), ferme, moto }; await sleep(800);
  }
  await b.close(); srv.close(); return ris;
}
const V = await braccio(false), R = await braccio(true);
const ok = x => x.salto <= 1.5 && x.ferme === 0 && x.moto > 200, ko = x => x.salto >= 4 && x.ferme >= 10;
for (const t of ['festa', 'scuse']) console.log(`${t}: verde salto ${V[t].salto} u/s, pose ferme ${V[t].ferme}/${V[t].moto} · rosso salto ${R[t].salto}, pose ferme ${R[t].ferme}/${R[t].moto}`);
const verde = ok(V.festa) && ok(V.scuse), rosso = ko(R.festa) && (R.scuse.ferme >= 10);
console.log(verde ? 'VERDE' : 'VERDE FALLITO', '·', rosso ? 'ROSSO: difetto visto' : 'ROSSO NON SEPARA');
console.log(verde && rosso ? 'CURVA-GAMBE-2614 VERDE' : 'CURVA-GAMBE-2614 ROSSO'); process.exit(verde && rosso ? 0 : 1);
