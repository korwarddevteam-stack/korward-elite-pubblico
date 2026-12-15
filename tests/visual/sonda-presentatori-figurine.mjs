/* [richiesta PO 10/12 23:40] SONDA: i presentatori del galà somigliano alla loro figurina? Due bracci (verde; rosso
   __CPM_NO_FIG948 = trame originali dell'attore). Per ognuno: volto dell'indice usato dalla figurina mostrata nella pagina
   (img del riquadro «gala-conduttori23»), classe dei capelli e pelle dell'indice, esito della tintura, primo piano 3D.
   Uscita in CPM_OUT (default out/presentatori-figurine). Verde: nome del volto dell'attore = volto della figurina mostrata,
   capelli tinti con la classe dell'indice, tre trame rifatte per attore; rosso: nessuna trama rifatta. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const OUT = process.env.CPM_OUT || 'out/presentatori-figurine'; fs.mkdirSync(OUT, { recursive: true });
const server = await startServer(); const port = server.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e).slice(0, 160)));
  await page.addInitScript(([r, ras]) => { if (r) window.__CPM_NO_FIG948 = true; window.__CPM_TOD = 'night';
    const save = { phase: 'career', player: { name: 'Marco Carrasco', nation: 'Italia', avatarId: 3, proStatus: 'pro', season: 11, week: 39, age: 20, ovr: 83,
      club: { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 88, c: '#8e1f33', c2: '#f0b33a', nat: '🏴', lg: 'Premier Division' },
      stats: { 'velocità': 92, tecnica: 93, fisico: 88, 'mentalità': 92, tiro: 94, passaggio: 90, dribbling: 92, posizionamento: 93 }, form: 95, morale: 100, fatigue: 37, popularity: 90, value: 120, bankBalance: 2000000,
      contract: { duration: 3, wage: 120000, expiresAtSeason: 14 } } }; try { localStorage.setItem('cpm-v3', JSON.stringify(save)); } catch (_e) {} }, [rosso, 0]);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }).catch(() => {});
  await sleep(1500); try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
  await page.waitForFunction(() => !!(window.__CPM_CAREER && window.__CPM_CAREER.apriGala), null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_CAREER && window.__CPM_CAREER.apriGala()); await sleep(2500);
  try { await page.getByText('Apri la busta', { exact: false }).first().click({ timeout: 5000 }); } catch (_e) {}
  await page.waitForFunction(() => { const t = window.__CPM_GALA52; return !!(t && t.presentatore && t.presentatrice && typeof window.__CPM_PRIMO948 === 'function'); }, null, { timeout: 60000 }).catch(() => {});
  if (!rosso) await page.waitForFunction(() => { const f = window.__CPM_FIG948 && window.__CPM_FIG948(); return !!(f && f.presentatore && f.presentatrice); }, null, { timeout: 30000 }).catch(() => {});
  else await sleep(3000);
  await sleep(1500);
  const fig = await page.evaluate(() => window.__CPM_FIG948 ? window.__CPM_FIG948() : null);
  const dom = await page.evaluate(() => { return [...document.querySelectorAll('img')].map(i => i.getAttribute('src')).filter(s => s && s.indexOf('portraits') >= 0); });
  const att = await page.evaluate(() => ({ m: window.__CPM_FIG240 && window.__CPM_FIG240('Tommaso Varesi', 'giornalista'), f: window.__CPM_FIG240 && window.__CPM_FIG240('Chiara Loreti', 'giornalista_f') }));
  const tag = rosso ? 'prima' : 'dopo';
  for (const chi of ['m', 'f']) { const r = await page.evaluate((c) => window.__CPM_PRIMO948 ? window.__CPM_PRIMO948(c, 1.6) : null, chi);
    if (r && r.u) fs.writeFileSync(`${OUT}/${tag}-${chi}.jpg`, Buffer.from(r.u.split(',')[1], 'base64')); }
  if (process.env.CPM_VIA) for (const via of process.env.CPM_VIA.split(',')) for (const chi of ['m', 'f']) { const r = await page.evaluate(([c, v]) => window.__CPM_PRIMO948(c, 1.6, v), [chi, via]);
    if (r && r.u) fs.writeFileSync(`${OUT}/${tag}-${chi}-senza-${via}.jpg`, Buffer.from(r.u.split(',')[1], 'base64')); }
  await page.screenshot({ path: `${OUT}/${tag}-schermo.png` });
  await ctx.close(); return { fig, dom, att, err };
}
const V = await braccio(false), R = process.env.CPM_SOLO_VERDE ? { fig: null, dom: [], att: {}, err: [] } : await braccio(true);
await browser.close(); server.close();
fs.writeFileSync(`${OUT}/misura.json`, JSON.stringify({ V, R }, null, 1));
const t = x => x && x.esito ? x.esito.trame : 0;
const okV = !!(V.fig && t(V.fig.presentatore) >= 3 && t(V.fig.presentatrice) >= 3 && V.fig.presentatrice.volto === (V.att.f && V.att.f.n) && V.fig.presentatore.volto === (V.att.m && V.att.m.n)
  && V.dom.some(s => V.att.f && s && s.endsWith(V.att.f.file.split('/').pop())) && V.err.length === 0);
const okR = !(R.fig && (t(R.fig.presentatore) || t(R.fig.presentatrice)));
console.log('figurine nella pagina:', V.dom.join(' · '));
for (const k of ['presentatore', 'presentatrice']) { const f = V.fig && V.fig[k]; console.log(`  [VERDE] ${k}: ${f ? `${f.chiave} volto ${f.volto} capelli ${f.classe} pelle #${f.p} trame rifatte ${t(f)}` : 'NON TINTO'}`); }
console.log(`  [ROSSO __CPM_NO_FIG948] trame rifatte: ${R.fig ? t(R.fig.presentatore) + '+' + t(R.fig.presentatrice) : 0} · errori pagina ${V.err.length}/${R.err.length}`);
console.log(okV && okR ? '\n✅ PASS' : '\n❌ FAIL'); process.exit(okV && okR ? 0 : 1);
