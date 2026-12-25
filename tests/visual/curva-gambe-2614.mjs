#!/usr/bin/env node
/* [giro 2614 PO-2841] GUARDIANO: gambe della squadra sotto la curva (festa e scuse), orologio della pagina a passi di 1/25 s.
   Giudica (1) il salto di velocita' piu' grande fra due fotogrammi nel primo secondo (partenza da fermi: era 5,3 u/s in un fotogramma)
   e (2) i fotogrammi in cui un corpo si sposta con la posa delle gambe identica a quella di prima (posa saltata dal risparmio di animazione).
   [giro 2587 PO-2814] e (3) lo SCATTO: mano o piede che in un fotogramma fa molta piu' strada che nei due prima e nei due dopo, mentre la fila si ferma
   (corsa e riposo si davano il cambio in un fotogramma). Verde <= 0,09 u; rosso (__CPM_NO_G2587) >= 0,13.
   Verde: salto <= 1,5 u/s e 0 pose ferme. Il braccio rosso (__CPM_NO_G2614) deve dare salto >= 4 e pose ferme >= 10. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs'); const { fuoriScelta2587 } = await import('./curva-2583-partita.mjs');
const PROBE = `window.__G2614=()=>{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];A.forEach((a,i)=>{if(!a||!a.root||a._team!=='home')return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
 if(!a._b14){a._b14={};a.root.traverse(b=>{if(b.isBone&&/^(foot_l|foot_r|hand_l|hand_r)$/.test(b.name)&&!a._b14[b.name])a._b14[b.name]=b;});}const L=a._b14.foot_l,R=a._b14.foot_r;if(!L||!R)return;
 const h=['hand_l','hand_r'].flatMap(k=>{const m=a._b14[k]&&a._b14[k].matrixWorld.elements;return m?[m[12]-a.root.position.x,m[13],m[14]-a.root.position.z]:[0,0,0];}),e=L.matrixWorld.elements,f=R.matrixWorld.elements,x=a.root.position.x,z=a.root.position.z;o.push([i,x,z,e[12]-x,e[13],e[14]-z,f[12]-x,f[13],f[14]-z,...h]);});return o;};`;
async function braccio(rosso, scatto) {
  const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; if (o.r) window.__CPM_NO_G2614 = 1; if (o.s) window.__CPM_NO_G2587 = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' }; }, { r: rosso, s: scatto });
  await p.addInitScript({ content: PROBE });
  await openMatch(p, srv.address().port, { name: 'Curva2614' }); await sleep(2500); await fuoriScelta2587(p);
  const ris = {};
  for (const tipo of ['festa', 'scuse']) {
    /* la scena aspetta a tempo zero finche' l'orologio non e' nostro: su una macchina veloce la corsa delle scuse finiva prima della misura (35 passi in moto su 910) */
    await p.evaluate(t => { window.__CPM_T2583 = 0; window.__CPM_FORCE_CEREMONY({ name: 'VITTORIA', kind: 'curva', light: true, curva: { tipo: t } }); }, tipo);
    await p.waitForFunction(t => window.__CPM_G2583 && window.__CPM_G2583.tipo === t && window.__CPM_G2583.t === 0 && window.__CPM_G2583.n === 11, tipo, { timeout: 90000 });
    await p.evaluate(() => { const Q = window.__Q14 = []; window.__raf14 = window.requestAnimationFrame; let id = 1e6; window.requestAnimationFrame = f => { Q.push([++id, f]); return id; };
      window.__now14 = window.__now14 || performance.now.bind(performance); let v = performance.now(); performance.now = () => v; window.__passo14 = ms => { v += ms; const L = Q.splice(0); for (const q of L) q[1](v); return window.__G2614(); }; window.__CPM_CERT_SET = 0.0001; });
    /* il fotogramma gia' prenotato passa ancora dal browser: finche' non e' in coda da noi i passi girano a vuoto (0 corpi in moto su GitHub) */
    await p.waitForFunction(() => window.__Q14.length > 0, null, { timeout: 60000, polling: 50 }); await sleep(300); await p.evaluate(() => { window.__CPM_T2583 = null; });
    const T = []; let prev = null, salto = 0, ferme = 0, moto = 0; const vp = {};
    for (let i = 0; i < 115; i++) { const A = await p.evaluate(() => window.__passo14(40)); const M = {}; for (const r of A) M[r[0]] = r; T.push(M);
      if (prev) for (const k in M) { const r = M[k], q = prev[k]; if (!q) continue; const v = Math.hypot(r[1] - q[1], r[2] - q[2]) / 0.04;
        if (i < 25 && vp[k] != null) salto = Math.max(salto, Math.abs(v - vp[k])); vp[k] = v;
        if (v > 0.5) { moto++; let d = 0; for (let j = 3; j < 9; j++) d = Math.max(d, Math.abs(r[j] - q[j])); if (d < 0.002) ferme++; } }
      prev = M; }
    await p.evaluate(() => { const L = window.__Q14.splice(0); window.requestAnimationFrame = window.__raf14; const fine = performance.now(), da = window.__now14(); performance.now = () => fine + window.__now14() - da;/* l'orologio riparte da dove l'abbiamo lasciato */ for (const q of L) window.requestAnimationFrame(q[1]); window.__CPM_G2583 = null; });
    let scatto = 0; const st = (a, b, j) => a && b ? Math.hypot(a[j] - b[j], a[j + 1] - b[j + 1], a[j + 2] - b[j + 2]) : 0;
    for (let i = 57; i < T.length - 2; i++) for (const k in T[i]) for (const j of [3, 6, 9, 12]) { const q = u => st(T[u][k], T[u - 1][k], j), e = q(i) - Math.max(q(i - 1), q(i - 2), q(i + 1), q(i + 2)); if (e > scatto) scatto = e; }
    ris[tipo] = { scatto: +scatto.toFixed(3), salto: +salto.toFixed(2), ferme, moto }; await sleep(800);
  }
  await b.close(); srv.close(); return ris;
}
const V = await braccio(false), R = await braccio(true), S = await braccio(false, true);
const ok = x => x.salto <= 1.5 && x.ferme === 0 && x.moto > 200 && x.scatto <= 0.09, ko = x => x.salto >= 4 && x.ferme >= 10;
for (const t of ['festa', 'scuse']) console.log(`${t}: verde salto ${V[t].salto} u/s, pose ferme ${V[t].ferme}/${V[t].moto} · rosso salto ${R[t].salto}, pose ferme ${R[t].ferme}/${R[t].moto}`);
for (const t of ['festa', 'scuse']) console.log(`${t}: scatto di mani e piedi verde ${V[t].scatto} u · rosso 2587 ${S[t].scatto} u`);
const verde = ok(V.festa) && ok(V.scuse), rosso = ko(R.festa) && (R.scuse.ferme >= 10) && S.festa.scatto >= 0.13 && S.scuse.scatto >= 0.1;
console.log(verde ? 'VERDE' : 'VERDE FALLITO', '·', rosso ? 'ROSSO: difetto visto' : 'ROSSO NON SEPARA');
console.log(verde && rosso ? 'CURVA-GAMBE-2614 VERDE' : 'CURVA-GAMBE-2614 ROSSO'); process.exit(verde && rosso ? 0 : 1);
