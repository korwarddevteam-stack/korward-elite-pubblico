#!/usr/bin/env node
/* [giro 1760 PO-1987 — rosso __CPM_NO_G1760] GUARDIANO «LA BARRIERA STA IN PIEDI E SALTA AL CALCIO» sulle punizioni dell'eroe.
   Corpi accesi, telefono 412x915, orologio della pagina a passi di 60 ms. Scene 13 (punizione a giro) e 78 (curva a rientrare).
   VERDE: quattro uomini di barriera; al calcio nessuno e' accovacciato (peso dell'attesa in difesa < 0,2); prima del contatto i piedi sono
   a terra; entro 0,45 s dal contatto tutti e quattro sono saliti di almeno 0,35 u e poi tornano a terra.
   [giro 2365] prima dello stacco ora piegano le gambe (0,13 s, ognuno coi suoi tempi): cima del salto entro 0,6 s dal contatto (prima 0,45) e
   ritorno a terra guardato a 1,1 s; soglie di quota invariate.
   ROSSO: gli stessi quattro sono accovacciati (peso > 0,8) e nessun salto dopo il contatto.
   Uso: node barriera-salta-1760.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';

const SOLO = process.env.CPM_SOLO || ''; const srv = await startServer(); const port = srv.address().port;
async function scena(gi, kind, rosso) {
  const b = await launchBrowser(); try {
    const { page } = await apriPartita780(b, port, { name: 'Muro1760' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1760 = 1; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(3500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] si sceglie solo a scena pronta */
    await page.evaluate(k => { window.__CPM_FROZEN = false; window.__CPM_GK229 = []; window.__CPM_REC229 = 1; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(0); }, kind);
    const S = []; let dopo = 0;
    for (let n = 0; n < 200 && dopo < 22; n++) {
      await page.clock.runFor(60);
      const x = await page.evaluate(() => { const R = window.__CPM_GK229 || [], L = R[R.length - 1] || {}; const m = []; for (const a of window.__CPM_AV1029()) if (a && a.proc && a.proc._muro1760) m.push([a.proc.position.y, a._dif32 || 0]); return { t: L.at ? L.aT : null, m }; });
      if (x.t == null && dopo) x.t = 9; /* [giro 2365] arco finito: si guarda ancora l'atterraggio */ if (x.t != null) { S.push(x); if (x.t >= 0) dopo++; }
    }
    return S;
  } finally { await b.close().catch(() => {}); }
}
const LAV = []; if (SOLO !== 'rosso') LAV.push([13, 'saved', false], [78, 'wide', false]); if (SOLO !== 'verde') LAV.push([13, 'saved', true]);
let ok = true; const coda = [...LAV];
await Promise.all([0, 1].map(async () => { while (coda.length) { const [gi, kind, rosso] = coda.shift(); const nome = `${rosso ? 'rosso' : 'verde'} · gi${gi} ${kind}`;
  let S = []; try { S = await scena(gi, kind, rosso); } catch (e) { console.log(`❌ ${nome}: ${String(e).slice(0, 160)}`); ok = false; continue; }
  const pre = S.filter(s => s.t < 0), post = S.filter(s => s.t >= 0);
  if (pre.length < 2 || post.length < 20 || S.some(s => s.m.length !== 4)) { console.log(`❌ ${nome}: NON GIUDICATO (prima ${pre.length}, dopo ${post.length}, uomini ${[...new Set(S.map(s => s.m.length))].join('/')})`); ok = false; continue; }
  const giu = Math.max(...post[0].m.map(q => q[1])), giuMin = Math.min(...post[0].m.map(q => q[1])), prima = Math.max(...pre.flatMap(s => s.m.map(q => q[0]))), sal = [0, 1, 2, 3].map(i => Math.max(...post.slice(0, 12).map(s => s.m[i][0]))), fine = Math.max(...post[post.length - 1].m.map(q => q[0]));
  const pass = rosso ? (giuMin > 0.8 && Math.min(...sal) < 0.1) : (giu < 0.2 && prima < 0.02 && Math.min(...sal) >= 0.35 && fine < 0.02); ok = ok && pass;
  console.log(`${pass ? '✅' : '❌'} ${nome}: accovacciati al calcio ${giuMin.toFixed(2)}-${giu.toFixed(2)} · quota prima ${prima.toFixed(2)} · salto ${sal.map(v => v.toFixed(2)).join('/')} · quota alla fine ${fine.toFixed(2)}`); } }));
srv.close(); console.log(ok ? '✅ barriera-salta-1760: VERDE' : '❌ barriera-salta-1760: ROSSO'); process.exit(ok ? 0 : 1);
