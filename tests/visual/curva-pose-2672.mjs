#!/usr/bin/env node
/* [giro 2672 · PO-2899] GUARDIANO: DOPO UN GOL OGNUNO FA LA SUA. Folla accesa, telefono 384x758, corpi spenti, due pagine: com'e' e com'era
   (__CPM_NO_G2672), stessi istanti forzati. VERDE: 1) fra due istanti a 3,53 s uno dall'altro (nove salti esatti: resta solo il gesto), a parita' di tempo dal gol, la curva cambia almeno
   1,25 volte quanto cambiava prima, sia quando segna sia quando subisce; 2) in un decimo di secondo cambia al massimo 1,6 volte quanto prima
   (gesti morbidi, non scatti); 3) le sciarpe sanno del gol e chi ha segnato (chi subisce le abbassa tutte, di chi segna due su tre); 4) triangoli
   nel quadro uguali entro l'1% e nessun errore. CPM_ROSSO=1: anche la prima pagina gira com'era, deve uscire 1. */
import fs from 'node:fs';
import { createRequire } from 'node:module';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
/* [secondi dal gol, chi ha segnato, chi tira, orologio] */
const IST = { gol: [2.4, 1, 0, 7.1], golPoi: [2.4, 1, 0, 10.6343], golDecimo: [2.5, 1, 0, 7.2], subito: [3.4, -1, 0, 7.1], subitoPoi: [3.4, -1, 0, 10.6343], subitoDecimo: [3.5, -1, 0, 7.2] };
const { PNG } = createRequire(import.meta.url)('pngjs');
/* differenza media a blocchi di 4x4: conta il gesto, non il bordo del pixel */
const blocchi = z => { const g = PNG.sync.read(z), W = g.width >> 2, H = g.height >> 2, o = new Float32Array(W * H * 3); for (let y = 0; y < H * 4; y++) for (let x = 0; x < W * 4; x++) for (let c = 0; c < 3; c++) o[((y >> 2) * W + (x >> 2)) * 3 + c] += g.data[(y * g.width + x) * 4 + c] / 16; return o; };
const d = (a, z) => { const A = blocchi(a), Z = blocchi(z); let s = 0; for (let i = 0; i < A.length; i++) s += Math.abs(A[i] - Z[i]); return s / A.length; };
async function pagina(vecchia, nome) {
  const p = await (await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })).newPage(); await installCdnRoutes(p);
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
  /* a scena aperta si ferma l'orologio della pagina: bandiere, sciarpe e camera restano immobili e fra due foto cambia solo l'istante forzato */
  await p.addInitScript(v => { { const pn = performance.now.bind(performance), rq = window.requestAnimationFrame.bind(window); let fermo = null; window.__FERMA = () => { fermo = pn(); }; performance.now = () => fermo ?? pn(); window.requestAnimationFrame = f => rq(t => f(fermo ?? t)); } window.__CPM_GLB = false; window.__CPM_TOD = 'day'; if (v) window.__CPM_NO_G2672 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.95, awayFill: 0.9, intensity: 0.8, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, vecchia);
  await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Pose2672' }); await sleep(600);
  await p.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const out = {};
  await p.evaluate(() => window.__CPM_FORCE_SIT(8, true)); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 });
  await p.evaluate(() => { window.__CPM_CAM904 = { x: 50.5, y: 8.6, z: 5, lx: 66, ly: 9.6, lz: 3 }; window.__CPM_FOLLA129_EX = 0; window.__CPM_FOLLA129_GS = 0; window.__CPM_G2398F = [2.4, 1, 0, 7.1]; }); await sleep(1500); await p.evaluate(() => window.__FERMA()); await sleep(500);
  for (const k of [...Object.keys(IST), 'gol']) {/* il primo istante si rifa' alla fine: la prima foto puo' prendere la scena che si assesta */
    await p.evaluate(f => { window.__CPM_G2398F = f; }, IST[k]); await sleep(400);
    let q = null; delete out[k]; for (let g = 0; g < 8; g++) { out[k] = await p.screenshot({ clip: { x: 0, y: 150, width: 384, height: 400 } }); const z = q ? d(q, out[k]) : 99; if (process.env.CPM_DEB) console.log(nome, k, g, z.toFixed(2)); if (z < 1.5) break; q = out[k]; if (g === 7) guai.push(`${nome} ${k}: la foto non si ferma`); await sleep(350); }
    if (k === 'subito') out.sc = await p.evaluate(() => ({ ...(window.__CPM_S1731 || {}) }));
    if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); fs.writeFileSync(`${FOTO}/${nome}-${k}.png`, out[k]); }
  }
  out.tri = await p.evaluate(() => (window.__CPM_RINFO769() || {}).tri || 0);
  await p.close(); return out;
}
const [V, P] = await Promise.all([pagina(R, 'ora'), pagina(true, 'prima')]);
const sc = V.sc, quota = sc.f72 ? sc.f72[2] / sc.n : 0; console.log(`sciarpe: ${sc.n}, segnale del gol ${JSON.stringify(sc.f72 || null)}, quota che si abbassa quando si segna ${(quota * 100).toFixed(0)}%`);
if (!sc.f72 || sc.f72[0] !== 3.4 || sc.f72[1] !== -1 || quota < 0.5 || quota > 0.8) guai.push('le sciarpe non seguono il gol');
for (const k of ['gol', 'subito']) {
  const v = d(V[k], V[k + 'Poi']), p = d(P[k], P[k + 'Poi']), vd = d(V[k], V[k + 'Decimo']), pd = d(P[k], P[k + 'Decimo']), div = d(V[k], P[k]);
  console.log(`${k}: in 3,53 s cambia ${v.toFixed(2)} contro ${p.toFixed(2)} di prima (x${(v / p).toFixed(2)}) · in 0,1 s ${vd.toFixed(2)} contro ${pd.toFixed(2)} · prima/adesso ${div.toFixed(2)}`);
  if (v < 1.25 * p) guai.push(`${k}: la curva ripete la stessa posa (x${(v / p).toFixed(2)}, minimo 1,25)`);
  if (vd > Math.max(1.6 * pd, 0.5 * v)) guai.push(`${k}: i gesti scattano (${vd.toFixed(2)} in un decimo)`);
  if (div < 5) guai.push(`${k}: la curva e' quella di prima`);
}
console.log(`triangoli nel quadro: ${V.tri} contro ${P.tri}`); if (!(V.tri > 0) || Math.abs(V.tri - P.tri) > 0.01 * P.tri) guai.push('triangoli diversi');
for (const e of new Set(errs)) guai.push('errore: ' + e);
await b.close(); srv.close();
console.log(guai.length ? `ROSSO ${R ? '(braccio rosso) ' : ''}\n- ` + guai.join('\n- ') : `VERDE curva-pose-2672`); process.exit(guai.length ? 1 : 0);
