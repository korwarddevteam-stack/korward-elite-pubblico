#!/usr/bin/env node
/* [giro 1272 PO-1499] GUARDIANO: la punizione dalla fascia (gi14 «Punizione dalla fascia sinistra», gi15 destra) si legge con l'area
   piena e visibile.
   Misurato prima (corpi accesi, 412x915, fase di scelta): 1 corpo nell'area disegnata (gi14) contro 15 sul corner; dischetto a ndc x 2,9
   (tre quadri fuori, la camera guardava lungo la linea laterale); 5 corpi disegnati su 23 (roster cinematografico: eroe, portiere e i
   tre piu' vicini al pallone, cioe' la barriera).
   Verde, su ENTRAMBE le scene: >= 8 corpi in area (posizioni dei corpi), dischetto e primo palo dentro il quadro disegnato, >= 12 corpi
   disegnati e barriera intera (4) disegnata.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1272 + B + C): tutte e tre le cose devono mancare su entrambe. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const out = [];
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; window.__CPM_CAMT767ON = 1; window.__CPM_PUN343 = [];
    if (ros) { window.__CPM_NO_G1272 = 1; window.__CPM_NO_G1272B = 1; window.__CPM_NO_G1272C = 1; } }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Pun1272' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  for (const gi of [14, 15]) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 });
    /* sul banco le scene forzate non hanno lo stacco: l'eroe attraversa il campo dalla punizione di prima e la camera lo segue.
       Si giudica quando la camera e' arrivata sul suo bersaglio (evento, non tempo); nel rosso il bersaglio e' un altro, stessa attesa */
    await page.waitForFunction(() => { const T = window.__CPM_CAMT767; return T && window.__CPM_PHASE() === 'hl_choose' && Math.hypot(T.cx - T.tPx, T.cz - T.tPz) < 0.6 && Math.hypot(T.lx - T.tLx, T.lz - T.tLz) < 0.6; }, null, { timeout: 30000, polling: 250 }).catch(() => {});
    await sleep(1500);
    out.push(await page.evaluate(gi => {
      let nA = 0; for (let k = 0; k < 22; k++) { const q = window.__CPM_PLPOS(k); if (q && q.mx >= 82.1 && Math.abs(q.my - 50) <= 29.65) nA++; }
      const pr = (x, z) => { try { return window.__CPM_PROJ767(x, 0.9, z); } catch (e) { return null; } };
      const W = window.__CPM_PUN343 || []; const w = W[W.length - 1] || {};
      const dis = pr(37.6, 0), ros = window.__CPM_CGTRADER_CINEMA_ROSTER || {};
      const av = window.__CPM_AV1029 ? window.__CPM_AV1029() : [];
      let muro = 0; (w.pm || []).forEach(([x, z]) => { if (av.some(a => a && a.root && a.root.visible && a.proc && Math.hypot(a.proc.position.x - x, a.proc.position.z - z) < 0.3)) muro++; });
      const pz = (w.z || 0) < 0 ? -3.66 : 3.66, pp = pr(48.6, pz);
      const dentro = v => !!(v && v.z < 1 && Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1);
      const T7 = window.__CPM_CAMT767 || {}; return { dbg: [T7.cx, T7.cy, T7.cz, T7.lx, T7.ly, T7.lz, T7.tPx, T7.tPz, T7.tLx, T7.tLz, (T7.tocc || []).join("+"), JSON.stringify(window.__CPM_STATE().hero.x), window.__CPM_STATE().hero.y, window.__CPM_PHASE(), JSON.stringify(window.__CPM_C1272 || null)], gi, nA, dis, pp, inq: dentro(dis) && dentro(pp), disegnati: ros.visible | 0, muro, muroN: w.n | 0 };
    }, gi));
  }
} finally { await b.close(); srv.close(); }
console.log(JSON.stringify(out));
if (out.length < 2 || out.some(o => !o.muroN)) { console.log('❌ NON GIUDICATO: scena o barriera non misurata'); process.exit(1); }
const v = o => ({ area: o.nA >= 8, quadro: o.inq, visti: o.disegnati >= 12 && o.muro >= 4 });
const ok = ROSSO ? out.every(o => { const x = v(o); return !x.area && !x.quadro && !x.visti; }) : out.every(o => { const x = v(o); return x.area && x.quadro && x.visti; });
console.log(`${ok ? '✅' : '❌'} punizione-1272 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: ` + out.map(o => `gi${o.gi} area ${o.nA} · dischetto/palo in quadro ${o.inq} · disegnati ${o.disegnati} · barriera ${o.muro}/${o.muroN}`).join(' | '));
process.exit(ok ? 0 : 1);
