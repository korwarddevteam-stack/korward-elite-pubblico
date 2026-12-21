#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzo 8] GUARDIANO «il fallo tattico riuscito si vede e si legge come fallo». Prima l'azione
   «Fallo intelligente in zona» (premio save) riuscita diceva «Ti getti sulla traiettoria — salvataggio!» sotto «Risposta da campione!»
   e in 3D l'eroe ripartiva palla al piede: nessun fallo. Ora (flag falloTattico congelato in S()) il 3D riceve un fallo (chi conduce
   cade, il pallone resta da lui) e riga e titolo parlano di fallo tattico.
   Corpi accesi, teatro e costruzione accesi, pagina nuova per scena, esito forzato «success».
   Verde: un avversario di campo vicino suona la caduta e a 4,5 s di scena il pallone e' entro 2 u da lui; la riga dell'esito nomina il
   fallo e non il salvataggio. Rosso (__CPM_NO_G2112H = comportamento di prima): nessuna caduta e la riga di prima. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const RIGA_FALLO = /fallo tattico|fallo intelligente|lo fermi/i, RIGA_PRIMA = /traiettoria|salvat|blocchi|muro/i;
async function braccio(flag) {
  const out = [];
  let page = null;
  const apri = async () => { if (page) await page.close().catch(() => {}); page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
    await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600); };
  await apri();
  const cat = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, k: (s.actions || []).findIndex(a => a.falloTattico) })).filter(c => c.k >= 0));
  if (!cat.length) console.log(`  ${flag || 'verde'}: nessuna azione falloTattico nel catalogo`);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  for (let i = 0; i < cat.length; i++) {
    const { gi, k } = cat[i]; if (i > 0) await apri();
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await scena()) - s0 < 0.8) await sleep(80); }
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; });
    await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
    const c0 = await scena(), tR = Date.now(); let cadde = false, vi = null, dFin = null, riga = '';
    while (Date.now() - tR < 60000) {
      const o = await page.evaluate(() => { const G = window.__CPM_GESTI1022 && window.__CPM_GESTI1022(30); return { G, t: window.__CPM_SCENET || 0, txt: document.body.innerText }; }).catch(() => null);
      if (o && o.G) { for (const p of o.G.p) if (p.d <= 8 && /^(trip|fallen|standUp)$/.test(p.g || '')) { cadde = true; if (vi == null) vi = p.i; } if (vi != null) { const v = o.G.p.find(p => p.i === vi); dFin = v ? v.d : 99; } }
      if (o && o.txt) { const m = o.txt.split('\n').find(l => RIGA_FALLO.test(l) || RIGA_PRIMA.test(l)); if (m && !/FALLO TATTICO — FERMA|Meglio un fallo/i.test(m)) riga = m.trim(); }
      if (o && o.t - c0 >= 4.5) break; await sleep(120);
    }
    out.push({ gi, cadde, dPalla: dFin, riga: riga.slice(0, 70), rigaFallo: RIGA_FALLO.test(riga) && !RIGA_PRIMA.test(riga) });
    console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(out[out.length - 1])}`);
  }
  await page.close().catch(() => {}); return out;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G2112H');
await b.close(); srv.close();
const okV = V.length > 0 && V.every(x => x.cadde && x.dPalla != null && x.dPalla <= 2 && x.rigaFallo), okR = R.length > 0 && R.every(x => !x.cadde && !x.rigaFallo);
console.log(okV && okR ? 'FALLO-TATTICO-2112 VERDE' : `FALLO-TATTICO-2112 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
