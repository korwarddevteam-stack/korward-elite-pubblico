#!/usr/bin/env node
/* [giro 1467 · PO-1694] GUARDIANO: LA PROVA DEL PRIMO FOTOGRAMMA A PEZZI ANCHE QUANDO SI TOCCA SUBITO (src/12, _drena720a/_g1467).
   Stesso percorso del guardiano 1464 (percorso vero, modelli veri, S12, «Gioca» e pilota automatico subito), testimone __CPM_W720.
   verde: il pezzo piu' lungo della prova resta sotto la meta' di quello del rosso; i corpi della scena hanno la STESSA impronta del
          rosso; l'attesa fino a scena compilata non supera 1,25 volte quella del rosso; il compito piu' lungo dopo il tocco e' piu' corto.
   rosso (__CPM_NO_G1467): a tocco arrivato la prova fa il resto in un colpo (com'era): il guardiano deve vederlo.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node avvio-1467.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function prova(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; if (o.r) window.__CPM_NO_G1467 = 1; window.__CPM_W720 = { n: 0, log: [], pz: [] }; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s));
    window.__LT = []; try { new PerformanceObserver(l => { for (const x of l.getEntries()) window.__LT.push([Math.round(x.startTime), Math.round(x.duration)]); }).observe({ type: 'longtask', buffered: false }); } catch (e) {} }, { s: SAVE, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  const cdp = await ctx.newCDPSession(page); if (process.env.PROF) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); }
  await page.evaluate(() => { const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render; r.render = function (sc, c) { if (sc && sc.isScene && (!window.__SC || sc.children.length >= window.__SC.children.length)) window.__SC = sc; return R.apply(this, arguments); }; return r; }; N.prototype = O.prototype; Object.keys(O).forEach(k => { try { N[k] = O[k]; } catch (e) {} }); THREE.WebGLRenderer = N; window.__CPM_SCENE1467 = () => window.__SC; });
  const t0 = await page.evaluate(() => { window.__LT = []; window.__CPM_W720.log = []; window.__CPM_W720.pz = []; window.__CPM_CAREER.playMatch(); return performance.now(); });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), 101);
  await page.waitForFunction(() => window.__CPM_HYPER_COMPILED74 === true, null, { timeout: 300000 }).catch(() => {});
  const tComp = await page.evaluate(() => performance.now()); await sleep(+process.env.CPM_DOPO1467 || 8000);/* l'impronta dei corpi a scena ferma: subito dopo la compilazione un corpo puo' essere ancora in arrivo */
  const r = await page.evaluate(([t0, tComp]) => { const L = window.__CPM_W720.log; const by = {}; for (const [k, ms, t] of L) { const e = by[k] || (by[k] = { n: 0, ms: 0, max: 0, fine: 0 }); e.n++; e.ms += ms; if (ms > e.max) e.max = ms; e.fine = Math.max(e.fine, Math.round(t - t0)); }
    let firma = null; try { const sc = window.__CPM_SCENE1467 && window.__CPM_SCENE1467(); if (sc) { const a = []; sc.traverse(o => { if (o.isSkinnedMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; a.push(o.name + ':' + (m && m.color ? m.color.getHexString() : '-') + ':' + (m && m.map ? 'trama' : '-'));/* senza vertici e lato della trama: il livello di dettaglio di un corpo dipende da dove sta quando si prepara, e cambia fra due pagine anche col codice di prima (misurato col Chrome 161: due pagine del rosso, part_00000001005 a 1024 o 512) */ } }); a.sort(); let h = 0; const t = a.join('|'); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; firma = a.length + '/' + h; } } catch (e) { firma = 'err ' + e.message; }
    return { pz: (window.__CPM_W720.pz || []).slice(0, 40), prove: window.__CPM_W720.prove, firma, comp: Math.round(tComp - t0), by, lt: window.__LT.filter(x => x[0] > t0 && x[0] < tComp).map(x => x[1]).sort((a, b) => b - a).slice(0, 6) }; }, [t0, tComp]);
  if (process.env.PROF) { const { profile } = await cdp.send('Profiler.stop'); fs.writeFileSync(process.env.PROF + (rosso ? '-r' : '-v') + '.cpuprofile', JSON.stringify(profile)); }
  await ctx.close(); return r;
}
await prova(true);/* pagina di riscaldamento, non giudicata: la prima pagina del browser e' piu' lenta (col 161: 16,6 contro 12,3-13,0 s) e falserebbe l'attesa del primo braccio */
const V = await prova(false), R = await prova(true); await b.close(); srv.close();
const riga = (n, x) => console.log(n + ' ' + JSON.stringify({ firma: x.firma, attesa: x.comp, compiti: x.lt, prova: x.by.prova, pz: (x.pz || []).length, prove: x.prove, compila: x.by.compila, texture: x.by.texture }));
riga('VERDE', V); riga('ROSSO', R);
const m = [], pv = V.by.prova, pr = R.by.prova;
if (!(pv && pv.n >= 3)) m.push('prova non a pezzi (' + (pv ? pv.n : 0) + ')');
if (!(pv && pr && pv.max * 2 <= pr.max)) m.push('pezzo piu\' lungo della prova ' + (pv ? pv.max : '?') + ' ms, non sotto la meta\' del rosso (' + (pr ? pr.max : '?') + ')');
if (!V.firma || V.firma !== R.firma) m.push('corpi diversi dal rosso (' + V.firma + ' / ' + R.firma + ')');
if (!(V.comp <= 1.25 * R.comp)) m.push('attesa ' + V.comp + ' ms oltre 1,25 x rosso (' + R.comp + ')');
if (!((V.lt[0] || 0) < (R.lt[0] || 0))) m.push('compito piu\' lungo dopo il tocco ' + V.lt[0] + ' ms, non piu\' corto del rosso (' + R.lt[0] + ')');
const rossoVisto = !!(pr && pv && pr.max >= 2 * pv.max);
console.log('braccio verde: ' + (m.length ? 'ROSSO · ' + m.join(' · ') : 'VERDE'));
console.log('braccio rosso (__CPM_NO_G1467): ' + (rossoVisto ? 'prova in un colpo dopo il tocco, come atteso' : 'NON riconosciuto'));
const ok = !m.length && rossoVisto; console.log('AVVIO-1467 ' + (ok ? 'VERDE' : 'ROSSO')); process.exit(ok ? 0 : 1);
