#!/usr/bin/env node
/* [stress da player] GUARDIANO «una finestra alla volta e il piede sempre raggiungibile» (412x915).
   Gioca una carriera lunga (avanzamento dagli handler veri, senza chiudere le schede come farebbe il giocatore) e a ogni passo conta i Modal
   (scrim .cpm-velo150): VISIBILI devono essere al massimo 1; i nascosti (data-nascosto1160) provano che l'arbitro lavora. Per ogni Modal visibile
   col piede (finestra-piede) il pulsante piu' basso dev'essere dentro lo schermo e non coperto (elementFromPoint).
   Verde: 0 sovrapposizioni, 0 piedi fuori/coperti, almeno 1 finestra nascosta vista. Rosso (__CPM_NO_G1160): le sovrapposizioni compaiono.
   Uso: node modali-1160.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
async function giro(rosso) {
  const srv = await startServer(); const port = srv.address().port;
  const o = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
  const b = await chromium.launch(conPrivacy542(o)); const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx);
  const page = await ctx.newPage();
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G1160 = true;
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Stress Player', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 19, ovr: 66, tutorialDone: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 66, tecnica: 65, fisico: 64, 'mentalità': 66, tiro: 68, passaggio: 65, dribbling: 67, posizionamento: 66 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } })); }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 60000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(800);
  const R = { passi: 0, maxVisibili: 0, nascostiVisti: 0, sovrapposizioni: 0, piediFuori: [], finestreViste: new Set() };
  const T = Date.now() + (+process.env.CPM_MIN || 3) * 60000;
  while (Date.now() < T) {
    const x = await page.evaluate(() => { const C = window.__CPM_CAREER; const r = C.step(); if (r === 'seasonEnd') C.startNewSeason(); if (r && String(r).startsWith('blocked:')) C.clearTournaments();
      if (Math.random() < 0.5) C.dismiss();
      const sc = [...document.querySelectorAll('.cpm-velo150')]; const vis = sc.filter(e => !e.hasAttribute('data-nascosto1160')), nas = sc.length - vis.length;
      const piedi = vis.map(e => { const p = e.querySelector('[data-cpm="finestra-piede"]'); if (!p) return null; const bt = [...p.querySelectorAll('button')].pop(); if (!bt) return null; const q = bt.getBoundingClientRect(); const el = document.elementFromPoint(q.left + q.width / 2, Math.min(innerHeight - 1, q.top + q.height / 2));
        return { cpm: e.getAttribute('data-cpm'), bot: Math.round(q.bottom), fuori: q.bottom > innerHeight + 1 || q.top < 0, coperto: !(el === bt || bt.contains(el)) }; }).filter(Boolean);
      return { vis: vis.length, nas, cpms: vis.map(e => e.getAttribute('data-cpm')), piedi }; });
    R.passi++; R.maxVisibili = Math.max(R.maxVisibili, x.vis); if (x.nas) R.nascostiVisti++; if (x.vis > 1) R.sovrapposizioni++; x.cpms.forEach(c => R.finestreViste.add(c));
    x.piedi.forEach(p => { if (p.fuori || p.coperto) R.piediFuori.push(p); });
    await sleep(60);
  }
  await b.close(); srv.close(); R.finestreViste = [...R.finestreViste]; return R;
}
const r = await giro(ROSSO);
console.log(JSON.stringify({ braccio: ROSSO ? 'rosso' : 'verde', ...r, piediFuori: r.piediFuori.slice(0, 5) }));
const ok = ROSSO ? r.sovrapposizioni > 0 : (r.sovrapposizioni === 0 && r.piediFuori.length === 0 && r.nascostiVisti > 0);
console.log(ok ? (ROSSO ? 'ROSSO PROVATO (la sovrapposizione senza arbitro esiste)' : 'VERDE') : 'FALLITO'); process.exit(ok ? 0 : 1);
