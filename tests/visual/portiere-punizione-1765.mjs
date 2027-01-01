#!/usr/bin/env node
/* [giro 1765 PO-1992 — rosso __CPM_NO_G1765] GUARDIANO «SULLA PUNIZIONE DELL'EROE IL PORTIERE STA VICINO ALLA LINEA».
   Corpi accesi, apertura vera della scena, orologio della pagina a passi di 60 ms. Scene 13, 78, 161.
   VERDE: al calcio il portiere e' a meno di 2 u dalla linea di porta (x 48,6) e davanti a essa. ROSSO: oltre 4 u.
   Il nome fissa il seme della partita: con «Tiri367» il portiere nasce a 5,6 u dalla linea (con altri nomi puo' nascere a 1,6 e il rosso non si vede).
   Uso: node portiere-punizione-1765.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';

const SOLO = process.env.CPM_SOLO || ''; const srv = await startServer(); const port = srv.address().port;
async function scena(gi, kind, rosso) {
  const b = await launchBrowser(); try {
    const { page } = await apriPartita780(b, port, { name: 'Tiri367' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; if (r) window.__CPM_NO_G1765 = 1; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(k => { window.__CPM_FROZEN = false; window.__CPM_GK229 = []; window.__CPM_REC229 = 1; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(0); }, kind);
    for (let n = 0; n < 200; n++) {
      await page.clock.runFor(60);
      const x = await page.evaluate(() => { const R = window.__CPM_GK229 || [], L = R[R.length - 1] || {}; return { t: L.at ? L.aT : null, gx: L.gx != null ? L.gx : null }; });
      if (x.t != null && x.t >= 0) return x.gx;
    }
    return null;
  } finally { await b.close().catch(() => {}); }
}
const LAV = []; if (SOLO !== 'rosso') LAV.push([13, 'saved', false], [78, 'wide', false], [161, 'saved', false]); if (SOLO !== 'verde') LAV.push([13, 'saved', true]);
let ok = true; const coda = [...LAV];
await Promise.all([0, 1].map(async () => { while (coda.length) { const [gi, kind, rosso] = coda.shift(); const nome = `${rosso ? 'rosso' : 'verde'} · gi${gi} ${kind}`;
  let gx = null; try { gx = await scena(gi, kind, rosso); } catch (e) { console.log(`❌ ${nome}: ${String(e).slice(0, 160)}`); ok = false; continue; }
  if (gx == null) { console.log(`❌ ${nome}: NON GIUDICATO (tiro mai partito o portiere non letto)`); ok = false; continue; }
  const d = 48.6 - gx, pass = rosso ? d > 4 : (d > 0 && d < 2); ok = ok && pass;
  console.log(`${pass ? '✅' : '❌'} ${nome}: portiere a ${d.toFixed(2)} u dalla linea al calcio`); } }));
srv.close(); console.log(ok ? '✅ portiere-punizione-1765: VERDE' : '❌ portiere-punizione-1765: ROSSO'); process.exit(ok ? 0 : 1);
