/* [giro 3450 · PO-3677, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] I FILE DELLE SCENE 3D ARRIVANO DALLA HOME.
   Gioco vero (senza ?cpmtest=1), carriera di prova, tasto Continua, poi si resta sulla Home.
   A la Home chiede da sola i sei file che le scene chiedevano aprendosi, una volta ciascuno, e il gala solo da fine stagione;
   B bambini e giornalista solo dopo i volti della carriera, e nessun modello viene aperto in memoria;
   C aperta la scena dell'ospedale, il bambino e' lo stesso indirizzo gia' chiesto dalla Home (se cambiasse, la copia non servirebbe);
   D col «risparmio dati» non si chiede niente;
   E nel codice delle scene nessun modello resta fuori dalla fila (chi ne aggiunge uno lo mette in FILE3450).
   Rosso --rosso: __CPM_NO_G3450, la Home non chiede niente e l'ospedale scarica il bambino a scena aperta. Durata circa un minuto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const SRC = fs.readFileSync(new URL('../../src/16-scene-3d-cerimonie.jsx', import.meta.url), 'utf8');
const lista = n => [...(SRC.match(new RegExp(n + '=\\[([^\\]]*)\\]')) || ['', ''])[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const FILE = lista('FILE3450'), GALA = lista('GALA3450');
/* i modelli che la Home carica gia' per conto suo (corpi e movimenti della partita) */
const HOME = /assets\/(cgtrader-review-lod\d-kit-adapter|cgtrader-clip-(mixamo|po2?)|footballer|korward-regular[\w\/-]*)\.glb$/;
const srv = await startServer(), b = await launchBrowser(), ROSSO = process.argv.includes('--rosso');
const nudo = u => decodeURIComponent(new URL(u).pathname).replace(/^\//, '').replace(/\.gz$/, '');
async function carriera({ rosso, risparmio }) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(), R = [], err = [];
  page.on('request', q => { const u = nudo(q.url()); if (/\.(glb|bin)$/.test(u)) R.push(u); }); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await installCdnRoutes(page);
  await page.addInitScript(([s, r, d]) => { localStorage.setItem('cpm-v3', s); window.__CPM_GLB = true; if (r) window.__CPM_NO_G3450 = 1;
    if (d) Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true, effectiveType: '4g', addEventListener() {}, removeEventListener() {} } }); }, [SAVE, rosso, risparmio]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText)), null, { timeout: 60000 });
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText)).click());
  return { page, R, err };
}
const conta = (R, f) => R.filter(x => x.endsWith(f)).length;
const ospedale = page => page.evaluate(() => { const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el); const c = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
  ReactDOM.createRoot(el).render(React.createElement(ImpegnoStage863, { tipo: 'ospedale', club: c, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, onDone() {} })); });
const esiti = []; const dice = (ok, t) => { esiti.push(ok); console.log(`${ok ? '✓' : '✗'} ${t}`); };
async function verde() {
  const { page, R, err } = await carriera({ rosso: ROSSO });
  await page.waitForFunction(n => window.__CPM_G3450 && Object.keys(window.__CPM_G3450.fatti).length >= n, FILE.length, { timeout: ROSSO ? 25000 : 80000, polling: 500 }).catch(() => {});
  const n = FILE.map(f => conta(R, f)), ultimo = R.map(x => /\/pronte\//.test(x)).lastIndexOf(true), dopo = FILE.slice(3).every(f => R.findIndex(x => x.endsWith(f)) > ultimo), volti = R.filter(x => /\/pronte\//.test(x)).length;
  dice(FILE.length === 6 && n.every(x => x === 1) && GALA.every(f => !conta(R, f)), `A sulla Home i file delle scene arrivano da soli: ${n.join(' ')} richieste (attese 1 ciascuno), gala ${GALA.map(f => conta(R, f)).join(' ')} (settimana normale: 0)`);
  const aperti = await page.evaluate(L => L.filter(f => _glbCache['./' + f]), FILE);
  if (!ROSSO) dice(volti > 0 && dopo && !aperti.length, `B prima i ${volti} volti, poi bambini e giornalista; modelli aperti in memoria ${aperti.length} (attesi 0)`);
  const prima = R.length; await ospedale(page); const bimbo = FILE.find(f => /\/bimbo\.glb$/.test(f));
  await page.waitForFunction(() => Object.keys(_glbCache).some(k => /\/bimbo\.glb$/.test(k)), null, { timeout: 30000 }).catch(() => {}); await sleep(500);
  const chiesto = R.slice(prima).filter(x => x.endsWith('.glb'));
  dice(chiesto.length > 0 && chiesto.includes(bimbo) && chiesto.every(x => R.slice(0, prima).includes(x)), `C ospedale: file chiesti aprendola ${[...new Set(chiesto)].join(', ') || 'nessuno'}, tutti gia' presi dalla Home`);
  if (!ROSSO) { await page.evaluate(() => { document.querySelectorAll('body>div').forEach(d => { if (d.style.zIndex === '99999') d.remove(); }); window.__CPM_FINE3450 = scorta3450({ week: 31 }); });
    await page.waitForFunction(n => Object.keys(window.__CPM_G3450.fatti).length >= n, FILE.length + GALA.length, { timeout: 25000, polling: 500 }).catch(() => {});
    dice(GALA.length === 2 && GALA.every(f => conta(R, f) === 1), `A2 a fine stagione anche i presentatori del gala: ${GALA.map(f => conta(R, f)).join(' ')}`);
    dice(!err.length, `errori nella pagina: ${err.length}${err.length ? ' ' + err[0] : ''}`); }
}
async function risparmio() { const { page, R } = await carriera({ risparmio: true }); await page.waitForFunction(() => window.__CPM_G3396 && window.__CPM_G3396.arrivate > 0, null, { timeout: 60000 }).catch(() => {}); await sleep(9000);
  const n = FILE.concat(GALA).filter(f => conta(R, f)); dice(!n.length, `D risparmio dati: file presi in anticipo ${n.length} (attesi 0)`); }
await Promise.all([verde(), ROSSO ? null : risparmio()]);
if (!ROSSO) { const usati = new Set([...SRC.matchAll(/(?:'|")\.\/(assets\/[\w\/-]+\.glb)(?:'|")/g)].map(m => m[1])), fuori = [...usati].filter(f => !HOME.test(f) && !FILE.includes(f) && !GALA.includes(f) && fs.existsSync(new URL('../../' + f, import.meta.url)));
  dice(usati.size >= 6 && !fuori.length, `E modelli nominati dalle scene ${usati.size}, fuori dalla fila: ${fuori.join(', ') || 'nessuno'}`); }
await b.close(); srv.close();
if (ROSSO) { const ok = esiti.every(x => !x); console.log(ok ? '✅ rosso: senza il giro 3450 i file arrivano solo a scena aperta' : '❌ braccio rosso cieco'); process.exit(ok ? 0 : 1); }
console.log(esiti.every(Boolean) ? '✅ scorta-3450 verde' : '❌ scorta-3450 ROSSO'); process.exit(esiti.every(Boolean) ? 0 : 1);
