#!/usr/bin/env node
/* [giro 2245 · PO-2472] GUARDIANO «prima l'estate, poi il ritiro».
   Apre la stagione dai tasti veri, in «Veloce» e in «Completa» («Salta il racconto»), con estate e ritiro in sospeso, e controlla che
   A  la domanda «Come passi l'estate?» esca quando il ritiro NON è ancora stato fatto
   B  nel diario l'estate stia prima del ritiro
   C  alla fine non resti nessun passo in sospeso
   D  «Veloce» e «Completa» lascino lo stesso giocatore dopo estate e ritiro (morale, forma, fatica, fiducia, intesa, attributi)
   Verde: tutto a posto. Rosso (--rosso, __CPM_NO_G2245 e __CPM_NO_G3086: dal giro 3086 si parte dai passi, il difetto vive solo nella schermata unica): «Veloce» deve cadere. --misura: le quattro estati, effetti stampati. CPM_FOTO=1 = foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const ROSSO = process.argv.includes('--rosso'), MIS = process.argv.includes('--misura'), OUT = 'out/estate-ritiro-2245'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const v = 66, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Estate', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 1, weekLived: false, age: 20, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, estate955: sn, estateSeason955: sn - 1, campDone: false,
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega B' }, stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v },
  form: 60, morale: 50, fatigue: 30, coachTrust: 55, teamChemistry: 50, popularity: 20, matchHistory: [], log: [], diary: [], contract: { duration: 3, wage: 2000, expiresAtSeason: sn + 3 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const err = [];
async function apri(modo, estate) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_V425 = 1; if (r) { window.__CPM_NO_G2245 = 1; window.__CPM_NO_G3086 = 1; } localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  const snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot()); const foto = async n => { if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${modo}-${n}.png` }); };
  await page.locator('button').filter({ hasText: /avvia\s*(la\s*)?stagione/i }).first().click({ timeout: 8000 });
  await page.waitForSelector('[data-cpm="apertura-425-avvia"],[data-cpm="estate851"],[data-cpm="apertura3086-veloce"]', { timeout: 15000 }); /* [giro 2654] niente finestra della scelta: prima l'estate, poi la schermata unica con «Un passo alla volta» */
  const passi = []; let campo = null, stato = null;
  for (let i = 0; i < 20; i++) {
    await sleep(500); const pend = await page.evaluate(() => window.__CPM_CAREER.openingPending()); if (!pend.length) break;
    const unica = await page.$('[data-cpm="apertura-425-avvia"]'); const est = await page.$('[data-cpm="estate851"]');
    if (est) { campo = (await snap()).campDone; await foto('estate'); passi.push('estate'); await page.locator(`[data-estate851="${estate}"]`).click(); }
    else if (modo === 'veloce' && !unica && await page.$('[data-cpm="apertura3086-veloce"]')) { passi.push('tasto Veloce'); await page.click('[data-cpm="apertura3086-veloce"]'); }/* [giro 3086] predefinita la completa */
    else if (unica && modo === 'completa') { passi.push('un passo alla volta'); await page.click('[data-cpm="apertura-425-completa"]'); }
    else if (unica) { await foto('unica'); passi.push('schermata unica'); await unica.click(); }
    else if (pend[0] === 'ritiro') { passi.push('ritiro'); await page.getByText('Salta il racconto').click(); await sleep(500); }
    else { passi.push('altri: ' + pend.join(',')); await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); }
    await sleep(300); const s = await snap(); if (!stato && s.campDone && s.estateSeason955 === s.season) stato = s;
  }
  const f = await snap(); const pend = await page.evaluate(() => window.__CPM_CAREER.openingPending());
  const iE = f.diary.findIndex(d => d.estate851), iR = f.diary.findIndex(d => /^Il ritiro di/.test(d.headline || '')); await page.close();
  const s = stato || f; return { passi, campo, iE, iR, pend, num: { morale: s.morale, forma: s.form, fatica: s.fatigue, fiducia: s.coachTrust, intesa: s.teamChemistry, attributi: Object.values(s.stats).reduce((a, x) => a + x, 0) } };
}
let ok = true, veloceOk = true;
for (const e of (MIS ? ['vacanza', 'preparazione', 'scuola', 'tournee'] : ['vacanza'])) {
  const [V, C] = await Promise.all([apri('veloce', e), apri('completa', e)]);
  for (const [n, r] of [['veloce', V], ['completa', C]]) { const x = r.campo === false && r.iE >= 0 && r.iR > r.iE && !r.pend.length; console.log(`${e} · ${n}: ${r.passi.join(' → ')} · ritiro già fatto alla domanda: ${r.campo} · diario estate ${r.iE}, ritiro ${r.iR} · ${JSON.stringify(r.num)} ${x ? '✓' : '✗'}`); if (!x) { ok = false; if (n === 'veloce') veloceOk = false; } }
  /* «Veloce» chiude in un colpo anche la conferenza (morale +2, tono equilibrato): si confronta al netto */
  const D = Object.keys(V.num).filter(k => V.num[k] - (k === 'morale' ? 2 : 0) !== C.num[k]); console.log(`${e} · differenze veloce/completa al netto della conferenza: ${D.length ? D.join(', ') : 'nessuna'}`); if (D.length) ok = false;
}
await b.close(); srv.close(); if (err.length) { ok = false; console.log('errori di pagina: ' + err.join(' | ')); }
if (ROSSO) { console.log(!veloceOk ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(!veloceOk ? 0 : 1); }
console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
