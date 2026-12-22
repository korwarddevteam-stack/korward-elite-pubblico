#!/usr/bin/env node
/* [giro 1307 · PO-1534] GUARDIANO «nessun avviso sopra una scena a tutto schermo».
   Segnalazione del 22/12 (360 px, testo al 130%): al primo avvio, «Vivi la Settimana» con l'apertura veloce, l'avviso «⚡ Apertura veloce:
   tutto a posto.» restava sopra la scena 3D degli autografi e copriva il titolo («Autografi e foto coi tifosi / Ora sei …»).
   Apre la carriera con la scena degli autografi in arrivo (popolarita' 45, autografi883 = 2, come autografi-883), accoda l'avviso
   vero (__CPM_CAREER.notify) prima che la scena si apra e un secondo a scena aperta, e pretende che a scena aperta nessun toast sia a schermo
   (data-cpm=toast-posto), a 360x740 col testo +30% e a 412x915. Poi chiude la scena (Salta) e pretende che lo stesso avviso
   si veda a scena chiusa (non si perde). Rosso (--rosso, __CPM_NO_G1307 + __CPM_NO_G1308 del giro 1308, che copre anche questa scena dal DOM): il toast deve stare sopra la scena.
   Uso: node toast-scena-1307.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const base = (extra) => ({ phase: 'career', player: Object.assign({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } }, extra || {}) });
const CONF = [['360g', 360, 740, '30'], ['412n', 412, 915, '0']];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = await Promise.all(CONF.map(async ([nome, w, h, t]) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { if (!sessionStorage.getItem('g1307')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g1307', '1'); } localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-testo-grande', o.t); Object.assign(window, o.w); },
    { s: base({ autografi883: 2 }), t, w: { __CPM_GLB: false, __CPM_AUTOGRAFI883: 1, ...(ROSSO ? { __CPM_NO_G1307: 1, __CPM_NO_G1308: 1 } : {}) } });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  /* come nel caso segnalato: l'avviso parte PRIMA che la scena si apra (Vivi la settimana -> apertura veloce -> scena), e un secondo arriva a scena aperta */
  await page.evaluate(() => window.__CPM_CAREER.notify('⚡ Apertura veloce: tutto a posto.'));
  const scena = await page.waitForFunction(() => !!document.querySelector('[data-cpm=autografi883]'), null, { timeout: 20000, polling: 100 }).then(() => true).catch(() => false);
  let sopra = null, dopo = null;
  if (scena) {
    await sleep(400); await page.evaluate(() => window.__CPM_CAREER.notify('📣 Secondo avviso a scena aperta.')); await sleep(500);
    sopra = await page.evaluate(() => { const ts = document.querySelector('[data-cpm="toast-posto"]'); const v = document.querySelector('[data-cpm=autografi883]'); if (!ts || !v) return { toast: !!ts, tocca: false };
      const r = ts.firstElementChild.getBoundingClientRect(); const tit = [...v.querySelectorAll('div')].find(d => /Autografi e foto|fila degli autografi/.test(d.textContent) && d.children.length === 0); const q = tit && tit.parentElement.getBoundingClientRect();
      return { toast: true, tocca: !!q && r.top < q.bottom && r.bottom > q.top, y: [Math.round(r.top), Math.round(r.bottom)], titolo: q && [Math.round(q.top), Math.round(q.bottom)] }; });
    if (process.env.CPM_FOTO) await page.screenshot({ path: `/tmp/p1302/s1307-${ROSSO ? 'rosso' : 'verde'}-${nome}.png` });
    const salta = await page.$('[data-cpm=salta883]'); if (salta) await salta.click().catch(() => {});
    await page.waitForFunction(() => !document.querySelector('[data-cpm=autografi883]'), null, { timeout: 15000 }).catch(() => {}); await sleep(1500);
    await page.evaluate(() => window.__CPM_CAREER.notify('✅ Avviso di prova dopo la scena.')); await sleep(500);
    /* l'avviso nascosto durante la scena non si perde: lo rivedi a scena chiusa */
    dopo = await page.waitForFunction(() => { const t = document.querySelector('[data-cpm="toast-posto"]'); return !!t && /Apertura veloce/.test(t.textContent); }, null, { timeout: 8000, polling: 100 }).then(() => true).catch(() => false);
  }
  await ctx.close();
  console.log(`${nome}: scena ${scena ? 'aperta' : 'NON aperta (non giudicato)'} · avviso sopra la scena ${sopra ? (sopra.toast ? 'SI' + (sopra.tocca ? ' e copre il titolo' : '') + ' ' + JSON.stringify(sopra.y) + ' titolo ' + JSON.stringify(sopra.titolo) : 'no') : '-'} · stesso avviso a scena chiusa ${dopo ? 'si vede' : 'NON si vede'}${err.length ? ' · errori ' + err[0] : ''}`);
  return { ok: scena && sopra && !sopra.toast && dopo && !err.length, cade: scena && sopra && sopra.toast };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
