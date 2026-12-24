#!/usr/bin/env node
/* [giro 1751 · PO-1978, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»]
   GUARDIANO: LA SALA STAMPA SEMBRA UNA SALA VERA. Percorso vero (forceInterview), telefono 384 x 758, due bracci: verde e rosso (__CPM_NO_G1751).
   (A) testimone g1751: 14 giornalisti con teste e capelli, portatili e telefoni, listelli ai lati, piano con l'ambiente da riflettere (rosso: assente);
   (B) inquadratura larga (0,8-2,8 s): la fascia della platea e del tavolo (terzo basso del riquadro) piu' dettagliata, gradiente medio verde >= 1,25 x rosso;
   (C) COSTO: chiamate <= 70; fotogrammi (il migliore di quattro finestre da 2 s) verde >= 0,85 x rosso; errori di pagina = rosso.
   Foto in out/sala-1751/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/sala-1751/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const SAVE = { phase: 'career', player: { name: 'Carrascito', nation: 'Italia', avatarId: 3, proStatus: 'pro', season: 11, week: 20, age: 28, ovr: 93, club: { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 88, c: '#8e1f33', c2: '#f0b33a', nat: '🏴', lg: 'Premier Division' },
  stats: { 'velocità': 92, tecnica: 93, fisico: 88, 'mentalità': 92, tiro: 94, passaggio: 90, dribbling: 92, posizionamento: 93 }, form: 95, morale: 100, fatigue: 37, popularity: 90, value: 120, bankBalance: 2000000, contract: { duration: 3, wage: 120000, expiresAtSeason: 14 } } };
const grad = (p, y0, y1) => { const { width: w, height: h, data: d } = p, L = i => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = 0; x < w - 1; x++) { const i = (y * w + x) * 4, l = L(i); s += Math.abs(L(i + 4) - l) + Math.abs(L(i + w * 4) - l); n++; } return +(s / n).toFixed(2); };
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(); const pe = []; p.on('pageerror', e => pe.push(String(e).slice(0, 160)));
  await p.addInitScript(([r, s]) => { if (r) window.__CPM_NO_G1751 = 1; try { localStorage.setItem('cpm-v3', s); } catch (_e) {} }, [rosso, JSON.stringify(SAVE)]);
  await p.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await sleep(1500);
  await p.getByText('CONTINUA', { exact: false }).first().click({ timeout: 20000 }).catch(() => {});
  await p.waitForFunction(() => !!(window.__CPM_CAREER && window.__CPM_CAREER.forceInterview), null, { timeout: 30000 }); await p.evaluate(() => window.__CPM_CAREER.forceInterview('win'));
  await p.waitForFunction(() => { const s = window.__CPM_SALA1187; return s && s.pronta && s.t >= 0.8; }, null, { timeout: 90000 });
  const el = await p.$('[data-cpm-scena="intervista1187"]'); const buf = await el.screenshot(); fs.writeFileSync(new URL(rosso ? 'rosso.png' : 'verde.png', OUT), buf);
  const fin = []; for (let k = 0; k < 4; k++) { const a = await p.evaluate(() => window.__CPM_SALA1187.fot); const t = Date.now(); await sleep(2000); fin.push(+(((await p.evaluate(() => window.__R1187.info.render.frame && window.__CPM_SALA1187.fot)) - a) * 1000 / (Date.now() - t)).toFixed(1)); }
  const S = await p.evaluate(() => ({ g: window.__CPM_SALA1187.g1751, t: window.__CPM_SALA1187.t, errore: window.__CPM_SALA1187.errore, calls: window.__R1187.info.render.calls }));
  const R = { rosso, ...S, basso: grad(PNG.sync.read(buf), 0.62, 0.92), fps: Math.max(...fin), fin, pe }; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), R = await braccio(true); const g = V.g;
  if (V.pe.length || R.pe.length || V.errore) no('errori: ' + (V.pe[0] || R.pe[0] || V.errore));
  if (!(g && g.giornalisti === 14 && g.telefoni >= 1 && g.portatili >= 1 && g.listelli === 4 && g.riflesso)) no('A verde: ' + JSON.stringify(g)); if (R.g) no('A rosso: atteso assente');
  if (!(V.basso >= 1.25 * R.basso)) no(`B dettaglio in basso: verde ${V.basso} < 1,25 x rosso ${R.basso}`); else console.log(`B dettaglio in basso ${V.basso} vs ${R.basso}`);
  if (!(V.calls <= 70)) no(`C chiamate ${V.calls} > 70`); if (!(V.fps >= 0.85 * R.fps)) no(`C fotogrammi: verde ${V.fps} < 0,85 x rosso ${R.fps}`); console.log(`C costo: chiamate ${V.calls} vs ${R.calls} · fotogrammi/s ${V.fps} vs ${R.fps}`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'sala-1751: VERDE' : 'sala-1751: ROSSO'); process.exit(ok ? 0 : 1);
