#!/usr/bin/env node
/* [giro 1082 · PO-1312] GUARDIANO «i tifosi tornano dopo che il telefono ha perso le tele». Sul telefono Chrome puo' svuotare le tele 2D
   (app in sottofondo): l'atlante delle sagome della folla (_F129_ATLAS, una tela per tutta la sessione) restava vuoto e gli spalti senza
   tifosi. Qui: partita con la folla 3D (stadio del Monaco), si svuotano le due tele dell'atlante come fa la perdita, poi la folla passa
   alle sagome (lo stesso declassamento del giro 499, aSagome) e si misura la tela che va sulla scheda grafica + una foto delle tribune.
   verde: pixel testimone pieno (alfa > 200), atlante ridisegnato 1 volta, maschera piena, nessun errore.
   rosso (__CPM_NO_G1312): pixel testimone vuoto (alfa 0) = spalti vuoti come nella foto di Antonio. Uso: CPM_PROVA_ROSSO=1 node folla-1312.mjs */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, __dirname } from './lib/harness.mjs';
const OUT = path.join(__dirname, '..', 'out', 'folla-1312'); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_TOD = 'day'; window.__CPM_FOLLA499 = '3d'; if (o.rosso) window.__CPM_NO_G1312 = 1;
    let cache = null; Object.defineProperty(window, '__CPM_CROWD_OVERRIDE', { configurable: true, get() { try { if (cache) return cache; if (typeof stadiumConfigFor !== 'function') return null;
      const c = CLUBS.find(x => x.id === 'mon'); const st = stadiumConfigFor(c); const cc = computeCrowdContext({ context: 'career', homeClub: c, matchWeight: 1, derby: false, isFinal: false, weather: 'sole', week: 5, season: 3, capacity: st ? st.capacity : null });
      cache = st ? { ...cc, stadiumTpl: st } : cc; return cache; } catch (e) { return null; } } }); }, { rosso });
  await openMatch(page, port, { skipLoadAll: true, name: 'Folla1312' }); await sleep(1500);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await sleep(5000);
  const r = await page.evaluate(() => { const A = _folla129Atlas(); const p = A.p1312;
    /* la perdita: le tele tornano vuote e trasparenti */
    A.cv.getContext('2d').clearRect(0, 0, A.cv.width, A.cv.height); A.mk.getContext('2d').clearRect(0, 0, A.mk.width, A.mk.height);
    const res = window.__CPM_FOLLA499_RES; const ok = res && res.aSagome();
    const A2 = _folla129Atlas(); const a = p ? A2.cv.getContext('2d').getImageData(p[0], p[1], 1, 1).data[3] : -1; const m = A2.mk.getContext('2d').getImageData(0, 0, 1, 1).data[3];
    return { p, aSagome: ok, forma: res && res.mesh && res.mesh.userData.forma499, alfa: a, maschera: m, ridisegni: window.__CPM_RIDISEGNI1312 | 0 }; });
  await sleep(2500);
  await page.screenshot({ path: path.join(OUT, (rosso ? 'rosso' : 'verde') + '.jpg'), type: 'jpeg', quality: 70, clip: { x: 0, y: 90, width: 412, height: 260 } });
  r.pe = pe; await ctx.close(); return r;
}
const V = await braccio(false); console.log('verde', JSON.stringify(V));
const e = [];
if (!V.p) e.push('verde: manca il pixel testimone dell\'atlante');
if (!(V.alfa > 200)) e.push(`verde: atlante vuoto dopo la perdita (alfa ${V.alfa})`);
if (!(V.maschera > 200)) e.push(`verde: maschera vuota (alfa ${V.maschera})`);
if (V.ridisegni !== 1) e.push(`verde: ridisegni ${V.ridisegni} (atteso 1)`);
if (V.forma !== 'sagome') e.push(`verde: forma ${V.forma}`);
if (V.pe.length) e.push('verde: errori di pagina ' + V.pe.join(' | '));
if (process.env.CPM_PROVA_ROSSO) { const R = await braccio(true); console.log('rosso', JSON.stringify(R));
  if (!(R.alfa === 0)) e.push(`rosso NON SEPARA: alfa ${R.alfa}`); }
await b.close(); srv.close();
if (e.length) { console.log('✗ ' + e.join('\n✗ ')); console.log('folla-1312: ROSSO'); process.exit(1); }
console.log('folla-1312: VERDE (foto in tests/visual/out/folla-1312)'); process.exit(0);
