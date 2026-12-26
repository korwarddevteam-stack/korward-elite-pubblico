#!/usr/bin/env node
/* [giri 1730-1731 · PO-1957/1958] GUARDIANO: BANDIERE DI STOFFA E SCIARPE TENUTE DAI TIFOSI. Due bracci in parallelo sulla stessa partita (ora,
   stadio e folla congelati). Il braccio rosso (__CPM_NO_G1730) e' il metro dei costi. Pretende nel verde: bandiere in entrambe le curve, tre
   taglie, almeno 10 disegni diversi, al massimo 5 mesh; sciarpe almeno 60, una per ogni tifoso con le braccia alte del SUO lato; nella scena
   nessuna striscia di sciarpe stampata; disegni non sopra il rosso nelle due viste e triangoli entro +8%; la fase del vento avanza; nessuna bandiera nella colonna del tunnel; nessun errore. CPM_ROSSO=1: il verde gira col rosso e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
const VISTE = { porta: { x: 12, y: 5, z: 6, lx: 60, ly: 5, lz: -4 }, gradinata: { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 } };
async function braccio(no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_FOLLA499 = '3d'; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; if (no) window.__CPM_NO_G1730 = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.88, awayFill: 0.8, intensity: 0.8, capacity: 50000, attendance: 44000, seed: 7 };
    const iv = setInterval(() => { const T = window.THREE; if (!T) return; clearInterval(iv); const add = T.Object3D.prototype.add; T.Object3D.prototype.add = function () { if (this.isScene) window.__SC1730 = this; return add.apply(this, arguments); }; }, 5); }, no);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Tifo1730' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const costi = {};
  for (const v in VISTE) { await page.evaluate(c => { window.__CPM_CAM904 = c; }, VISTE[v]); await sleep(1800); /* [giro 2947] si conta a scena ferma: all'apertura i calciatori attraversano il quadro (sulla stessa build da 217 a 345 mila triangoli). Tre campioni di fila entro l'1%, poi quelli */
    let u = [], q; for (let k = 0; k < 40; k++) { q = await page.evaluate(() => { const r = window.__CPM_RINFO769(); return { d: r.calls, t: r.tri }; }); u = [...u.slice(-2), q.t]; if (k > 9 && Math.max(...u) < Math.min(...u) * 1.01) break; await sleep(350); } costi[v] = q; }
  const fase = () => page.evaluate(() => { const B = window.__CPM_B1730; return B && B.U ? B.U.uF.value.x : 0; }); const f0 = await fase(); await sleep(700); const f1 = await fase();
  const r = await page.evaluate(() => {
    const B = window.__CPM_B1730 || null, S = window.__CPM_S1731 || null, F = window.__CPM_FOLLA129 || {}, res = (window.__CPM_FOLLA499_RES || {}).sciarpate || [], tun = (window.__CPM_STADI246 || {}).tunnel || { x: 0 };
    let strisce = 0, nelTunnel = 0, mesh = 0; window.__SC1730.traverse(o => { if (!o.isMesh) return; let t = null; for (let p = o; p; p = p.parent) if (p.userData && p.userData.tifo485) t = p.userData.tifo485; if (t === 'sciarpa' && o.geometry.type === 'PlaneGeometry') strisce++;
      if (/^bandiere1730/.test(o.name)) { mesh++; const q = o.geometry.boundingBox; if (q.min.z < -33 && q.max.z < 0 && q.max.x > tun.x - 3.35 && q.min.x < tun.x + 3.35) nelTunnel++; } });
    return { B: B && { n: B.n, mesh: B.mesh, taglie: B.taglie, disegni: B.disegni, err: B.err }, S, alzate: F.sciarpate1731 | 0, posti: res.length, strisce, nelTunnel, mesh, tifo: window.__CPM_TIFO() }; });
  await page.close(); return { ...r, vento: +(f1 - f0).toFixed(3), costi, errs };
}
const [R, V] = await Promise.all([braccio(true), braccio(process.env.CPM_ROSSO === '1')]); await b.close(); srv.close();
const riga = x => JSON.stringify({ ...x, tifo: { b: x.tifo.bandiere, s: x.tifo.sciarpe } }); console.log('rosso', riga(R)); console.log('verde', riga(V));
if (V.errs.length) guai.push('pageerror: ' + V.errs[0]);
if (!V.B || V.B.err) guai.push('niente bandiere di stoffa' + (V.B ? ': ' + V.B.err : '')); else { if (!(V.B.taglie.p && V.B.taglie.m && V.B.taglie.g)) guai.push('manca una taglia di bandiera'); if (V.B.disegni < 10) guai.push(`solo ${V.B.disegni} disegni di bandiera`); if (V.mesh > 5) guai.push(`${V.mesh} mesh di bandiere`); }
if (!(V.tifo.bandiere.home > 10 && V.tifo.bandiere.away > 10)) guai.push('una curva senza bandiere');
if (!V.S || V.S.err || V.S.n < 60) guai.push(`sciarpe: ${V.S ? V.S.err || V.S.n : 'nessuna'}`); else if (V.S.n !== V.alzate) guai.push(`${V.S.n} sciarpe per ${V.alzate} tifosi con le braccia alte`);
if (V.strisce) guai.push(`${V.strisce} strisce di sciarpe stampate`); if (V.nelTunnel) guai.push('bandiere nella colonna del tunnel');
for (const v in VISTE) { if (V.costi[v].d > R.costi[v].d + 6) guai.push(`${v}: ${V.costi[v].d} disegni contro ${R.costi[v].d}`); if (V.costi[v].t > R.costi[v].t * 1.08) guai.push(`${v}: ${V.costi[v].t} triangoli contro ${R.costi[v].t}`); }
if (!(V.vento > 0)) guai.push('la stoffa non si muove (la fase del vento e\' ferma)');
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
