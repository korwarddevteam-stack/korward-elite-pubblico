#!/usr/bin/env node
/* GUARDIANO riquadro-fallo-1997 — giro 1997, PO-2224 (coordinatore 24/12: «cerca le altre frasi d'esito che non corrispondono a quello che
   si vede o si registra»). Dopo il giro 1699 la riga dell'esito del fallo dell'eroe segue il cartellino vero; la pillola che sale sul
   campo (HL_OVERLAY_POOLS.foul) pescava ancora «Ammonito» una volta su cinque senza giallo (banco: gi127, gi131, gi146). Banco, corpi
   accesi, pagina nuova per scena, azione che fallita vale «foul», esito forzato «fail»; si legge la pillola ([data-cpm="fg-slot"]).
   A (nessun interruttore): nessuna pillola parla di cartellino. B (giallo forzato, __CPM_FORZA_CARTA9 col motore acceso): tutte ne
   parlano. ROSSO (__CPM_NO_G1997): almeno una pillola dice «Ammonito» senza giallo. Pillola mai letta = non giudicato = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node riquadro-fallo-1997.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIST = (process.env.LIST || '127,146,168').split(',').map(Number); const CARTA = /ammoni|cartellin|giallo|espell|🟨|🟥/i;
async function scena(gi, flags) { const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); let err = 0; page.on('pageerror', () => err++);
  await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_CARTA9_REC = 1; Object.assign(window, f); }, flags);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  if (flags.__CPM_FORZA_CARTA9) { /* il cartellino in scena lo racconta il motore: va acceso come in partita (cartellino-test) */
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 77, policy: 'seeded', tickMs: 300 }));
    for (let i = 0; i < 40; i++) { await sleep(500); if (await page.evaluate(() => !!(window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ()))) break; }
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800); }
  const k = await page.evaluate(g => (SITUATIONS[g].actions || []).findIndex(a => a.fail === 'foul'), gi);
  const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await sc()) - s0 < 0.8) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {});
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_CARTA9 = null; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  let txt = null, W = null; const c0 = await sc(), t0 = Date.now();
  while (Date.now() - t0 < 90000 && (await sc()) - c0 < 4.5) { const o = await page.evaluate(() => { const e = document.querySelector('[data-cpm="fg-slot"]'); return { t: e ? e.innerText : null, W: window.__CPM_CARTA9 || null }; }).catch(() => ({}));
    if (o.t && o.t.trim() && !txt) txt = o.t; if (o.W) W = o.W; await sleep(150); }
  await page.close().catch(() => {}); return { gi, k, txt: txt ? txt.replace(/\s+/g, ' ').slice(0, 140) : null, carta: !!(txt && CARTA.test(txt)), vista: W ? (W.cartaVista || 0) : 0, err }; }
const A = [], B = [], R = [];
for (const gi of LIST) A.push(await scena(gi, {}));
for (const gi of LIST) B.push(await scena(gi, { __CPM_FORZA_CARTA9: 'yellow' }));
for (const gi of LIST) R.push(await scena(gi, { __CPM_NO_G1997: 1 }));
await b.close().catch(() => {}); srv.close();
for (const [n, v] of [['A', A], ['B', B], ['ROSSO', R]]) for (const x of v) console.log(`${n} gi${x.gi}: cartellino nel testo ${x.carta} · cartellino visto ${x.vista} · errori ${x.err} · «${x.txt}»`);
const cieco = [...A, ...B, ...R].some(x => !x.txt);
const okA = !cieco && A.every(x => !x.carta && x.err === 0), okB = !cieco && B.every(x => x.carta), okR = !cieco && R.some(x => x.carta);
console.log(cieco ? 'NON GIUDICATO: pillola dell\'esito non letta' : `A senza cartellino ${okA} · B col giallo ${okB} · rosso separa ${okR}`);
const ok = okA && okB && okR; console.log(ok ? '✅ riquadro-fallo-1997 VERDE (verde col verde, rosso col rosso)' : '❌ riquadro-fallo-1997 ROSSO'); process.exit(ok ? 0 : 1);
