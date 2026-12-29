#!/usr/bin/env node
/* [giro 2715 · PO-2942 «migliora tutti i dettagli 3D»] AUTOGRAFI: OGNI TIFOSO CON LA SUA FACCIA FIN DALL'INIZIO.
   Le nove teste (eroe e otto tifosi) si cuocevano solo a scena montata: al tetto del velo i tifosi comparivano con la testa del pacchetto, tutti
   uguali, e cambiavano faccia in vista. Ora la carriera le prepara quando la popolarita' arriva a pochi punti dal gradino.
   COME MISURA: carriera vera, corpi accesi, disco delle teste acceso. A 56 punti (gradino a 60) si aspetta che la Home finisca le teste; poi la
   popolarita' passa a 60, si ricarica e la scena parte da sola: nel fotogramma in cui il velo si alza si contano i corpi senza la loro testa.
   VERDE  nove teste preparate sulla Home, nessun corpo con la testa del pacchetto a velo alzato, scena mai arrivata al tetto del velo.
   ROSSO (__CPM_NO_G2715) niente preparato e almeno MIN corpi con la testa del pacchetto.
   Uso: node volti-autografi-2715.mjs · CPM_FOTO=1 scrive out/g2715/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', MIN = 2, OUT = new URL('./out/g2715/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11, squadRole: 'titolare', coachTrust: 55, value: 30, popularity: 56, autografi883: 3,
  goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000, seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' }, form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 } } };
async function entra(page) {
  await page.waitForFunction(() => typeof AutografiStage883 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await page.evaluate(() => { const P = window.__P2715 = [], F = window.figurina240; window.figurina240 = function (av, ch, sc) { if (sc === 'autografi-883') P.push(av); return F.apply(this, arguments); };
    const senza = () => P.filter(av => { let si = false; av.traverse(o => { const U = o.userData && o.userData.testa470; if (U && U.pronta) si = true; }); return !si; }).length;
    const giro = () => { const v = window.__CPM_VELO1029, a = window.__CPM_AUT883; if (P.length >= 9 && a && a.pronta && v && v.velate > 0 && v.rivelate >= v.velate) { window.__R2715 = { corpi: P.length, senza: senza(), tetto: v.tetto, ms: v.msMax }; return; } requestAnimationFrame(giro); }; giro(); });
  await sleep(1000); await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
}
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(o => { if (!sessionStorage.getItem('g2715')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g2715', '1'); }
    if (sessionStorage.getItem('g2715') === '2') { const d = JSON.parse(localStorage.getItem('cpm-v3')); d.player.popularity = 60; d.player.autografi883 = 3; localStorage.setItem('cpm-v3', JSON.stringify(d)); sessionStorage.setItem('g2715', '3'); }/* al ricaricamento: la pagina che si chiude risalva i suoi dati */
    localStorage.setItem('cpm-intro-seen', '1');
    Object.assign(window, { __CPM_GLB: true, __CPM_AUTOGRAFI883: 1, __CPM_NO_G3396: 1/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */, __CPM_DISCO502: 1, __CPM_MS2356: 300, __CPM_NO_G3013: 1/* le persone della carriera hanno il loro guardiano */ }, o.r ? { __CPM_NO_G2715: 1 } : {}); }, { s: SAVE, r: rosso });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await entra(page);
  const pronte = () => page.evaluate(() => { const t = window.__CPM_T2356; return window.__CPM_AUT2715 && t ? t.lasciate + t.gia : 0; });
  let n = 0; const t0 = Date.now(); while (Date.now() - t0 < (rosso ? 6000 : 150000) && n < 9) { n = await pronte(); await sleep(400); }
  const presto = await page.evaluate(() => document.querySelector('[data-cpm=autografi883]') ? 1 : 0);
  await page.evaluate(() => sessionStorage.setItem('g2715', '2'));
  await page.reload({ waitUntil: 'load', timeout: 120000 }); await entra(page);
  await page.waitForFunction(() => window.__R2715, null, { timeout: 60000 }).catch(() => {}); const R = await page.evaluate(() => window.__R2715 || null);
  if (!R) console.log('  ', JSON.stringify(await page.evaluate(() => ({ corpi: window.__P2715 && window.__P2715.length, velo: window.__CPM_VELO1029, scena: !!document.querySelector('[data-cpm=autografi883]'), pop: JSON.parse(localStorage.getItem('cpm-v3')).player.popularity }))));
  if (FOTO) { await sleep(500); await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}.jpg`, type: 'jpeg', quality: 90 }); }
  await ctx.close(); console.log(`  ${rosso ? 'rosso' : 'verde'}: teste preparate sulla Home ${n} · scena prima del gradino ${presto} · ${R ? `corpi ${R.corpi}, senza la loro testa a velo alzato ${R.senza}, tetto del velo ${R.tetto}, sotto il velo ${(R.ms / 1000).toFixed(1)} s` : 'scena non vista'}`);
  return { n, presto, R };
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let v, r;
try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || !v.R || !r.R || v.presto || r.presto || v.R.corpi !== 9 || r.R.corpi !== 9) { console.log('❌ volti-autografi-2715: NON GIUDICATO (scena non misurata)'); process.exit(1); }
const si = v.n >= 9 && !v.R.senza && !v.R.tetto && !r.n && r.R.senza >= MIN;
console.log(`${si ? '✅' : '❌'} volti-autografi-2715: verde ${v.R.senza} corpi su 9 senza la loro testa (${(v.R.ms / 1000).toFixed(1)} s di velo) · rosso ${r.R.senza} (${(r.R.ms / 1000).toFixed(1)} s, almeno ${MIN})`); process.exit(si ? 0 : 1);
