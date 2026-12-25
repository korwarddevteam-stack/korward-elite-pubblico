#!/usr/bin/env node
/* [giro 2570 · PO-2797] GUARDIANO delle scene della vita privata, dal tasto vero del gioco (384x758, corpi accesi):
   casa al mare comprata in Ufficio → scena con chi esiste davvero nella carriera; nessuno inventato; «Salta» libera tela e memoria.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2570 = la casa al mare non e' in vendita): il braccio e' buono solo se trova i guai.
   CPM_FOTO_DIR=<cartella> salva anche le foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1', FD = process.env.CPM_FOTO_DIR || ''; if (FD) fs.mkdirSync(FD, { recursive: true });
const guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const CLUB = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, proStatus: 'pro', season: 6, week: 4, age: 24, ovr: 74, tutorialDone: true, club: CLUB, hasAgent: true,
  stats: { 'velocità': 74, tecnica: 74, fisico: 74, 'mentalità': 74, tiro: 75, passaggio: 74, dribbling: 74, posizionamento: 74 },
  form: 70, morale: 72, fatigue: 10, popularity: 40, coachTrust: 60, contract: { duration: 3, wage: 30000, expiresAtSeason: 8 }, bankBalance: 20000000, beni24: [], academy24: null };
const CASI = [
  { n: 'mare-solo', k: 'casamare', p: {}, atteso: { compagna: false, figlio: null, padre: false }, corpi: 1 },
  { n: 'mare-figlio', k: 'casamare', p: { life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 } } }, atteso: { compagna: true, figlio: 5, padre: false }, corpi: 3 },
];
const srv = await startServer(), b = await launchBrowser();
async function caso(C) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, hasTouch: true, deviceScaleFactor: FD ? 2 : 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = true; window.__CPM_SCENE2569 = 1; if (r) window.__CPM_NO_G2570 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: { ...BASE, ...C.p }, r: ROSSO });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1000);
  await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(500); await page.evaluate(() => window.__CPM_CAREER.goTab('ufficio'));
  const tasto = `[data-cpm="bene24-compra-${C.k}"]`; const c = await page.waitForSelector(tasto, { timeout: 9000 }).catch(() => null); ok(!!c, C.n + ': tasto COMPRA in Ufficio'); if (!c) { await ctx.close(); return; }
  const tele0 = await page.evaluate(() => document.querySelectorAll('canvas').length); await page.click(tasto);
  const v = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: 15000 }).catch(() => null); ok(!!v, C.n + ': dopo l\'acquisto si apre la scena'); if (!v) { await ctx.close(); return; }
  await page.waitForFunction(() => window.__CPM_VITA2570 && window.__CPM_VITA2570.pronta && window.__CPM_VITA2570.fotogrammi > 12, null, { timeout: 45000 }).catch(() => {});
  const w = await page.evaluate(() => ({ ...window.__CPM_VITA2570 })); ok(!w.errore && w.corpi === C.corpi, `${C.n}: corpi ${w.corpi}/${C.corpi} ${w.errore || ''}`); ok(JSON.stringify(w.famiglia) === JSON.stringify(C.atteso), C.n + ': solo chi esiste nella carriera ' + JSON.stringify(w.famiglia));
  if (FD) { await sleep(4500); await page.screenshot({ path: `${FD}/${C.n}.jpg`, type: 'jpeg', quality: 88 }); }
  await page.click('[data-cpm="salta2569"]').catch(() => {}); await sleep(900);
  const d = await page.evaluate(() => ({ velo: !!document.querySelector('[data-cpm="scelta2569"]'), tele: document.querySelectorAll('canvas').length, ch: !!window.__CPM_VITA2570.chiusa, p: (s => ({ b: s.beni24, m: !!s.scene2569 }))(window.__CPM_CAREER.snapshot()) }));
  ok(!d.velo && d.ch && d.tele <= tele0, C.n + ': «Salta» chiude e libera la tela ' + JSON.stringify(d)); ok(d.p.m && d.p.b.includes(C.k), C.n + ': acquisto e memoria nel salvataggio');
  ok(!err.length, C.n + ': nessun errore in pagina ' + (err[0] || '')); await ctx.close();
}
const L = CASI.filter(c => !process.env.CPM_CASO || c.n.includes(process.env.CPM_CASO)); for (let i = 0; i < L.length; i += 2) await Promise.all(L.slice(i, i + 2).map(caso));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso vita-2570: ${guai.length} guai trovati` : 'ROSSO braccio rosso vita-2570: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO vita-2570 (${guai.length}): ${guai[0]}` : 'VERDE vita-2570'); process.exit(guai.length ? 1 : 0);
