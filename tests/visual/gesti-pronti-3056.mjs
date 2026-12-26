#!/usr/bin/env node
/* [giro 3056 · PO-3283] GUARDIANO: I GESTI DI CORSA NON SI COSTRUISCONO IN MEZZO A UN'AZIONE. Partita vera col robot (corpi accesi, seme fisso)
   finche' un giocatore usa pressing o chiamata sullo scatto (giro 2687). VERDE: la clip era gia' pronta (dalVivo 0), preparata a pezzi sul campo 2D.
   ROSSO (__CPM_NO_G3056): costruita al momento della scelta (dalVivo >= 1). Gesto mai usato entro 240 s, o corpi non caricati = non giudicato = rosso.
   Uno dopo l'altro: due partite 3D insieme rallentano il banco e il gesto puo' non arrivare. CPM_BRACCIO=verde|rosso per uno solo. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); const guai = [];
async function braccio(rosso) {
  const errs = []; const { page } = await apriPartita780(b, srv.address().port, { name: 'Festa' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(r => {
    if (r) window.__CPM_NO_G3056 = 1; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_NO_TESTE496 = 1; localStorage.setItem('cpm-match-speed', '2'); }, rosso) });
  page.on('pageerror', e => errs.push(e.message));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 77, policy: 'seeded', tickMs: 900 }));
  const t0 = Date.now(); let W = {}; while (Date.now() - t0 < 240000) { await sleep(1000); W = await page.evaluate(() => window.__CPM_W3056 || {}); if (W.usi > 0) break; if (await page.evaluate(() => window.__CPM_PHASE() === 'ended')) break; }
  await page.close(); return { W, errs, s: Math.round((Date.now() - t0) / 1000) };
}
for (const [nome, r] of [['verde', false], ['rosso', true]]) { if (process.env.CPM_BRACCIO && process.env.CPM_BRACCIO !== nome) continue;
  const { W, errs, s } = await braccio(r); const usi = W.usi | 0, viva = W.dalVivo | 0;
  const ok = usi > 0 && !errs.length && (r ? viva >= 1 && !W.pezzi : viva === 0 && (W.pezzi | 0) > 0);
  console.log(`${ok ? 'ok  ' : 'NO  '} ${nome}: usi ${usi} · costruite nell'azione ${viva} · pezzi preparati prima ${W.pezzi | 0} (${s} s)${usi ? '' : ' · NON GIUDICATO: gesto mai usato'}${errs.length ? ' · errori ' + errs[0] : ''}`);
  if (!ok) guai.push(nome); }
await b.close(); srv.close(); console.log(guai.length ? 'ROSSO: ' + guai.join(', ') : 'VERDE: pressing e chiamata in corsa sono pronti prima di servire'); process.exit(guai.length ? 1 : 0);
