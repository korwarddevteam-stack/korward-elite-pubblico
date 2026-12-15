#!/usr/bin/env node
/* SONDA giro 960 (PO-884/PO-892) — il banco fedele: le scene forzate hanno il motore? Per ogni scena forzata legge lo stato LOGICO (__CPM_MP):
   y dei due portieri, x media degli avversari di movimento, spostamento dei ventidue dalla scena prima, e il testimone __CPM_P960 (ponti fatti).
   Braccio «vecchio» = banco di prima (banco683); braccio «fedele» = banco960. Uso: node misura-960.mjs · CPM_SCENE=86,62,13,31 · CPM_N=1 */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
export async function pagina960(b, port, { scene, fedele, flags = '', nome = 'Banco960', attesaGiri = 3500 }) {
  const ctx = await b.newContext({ viewport: { width: 1062, height: 549 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([fl]) => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; (fl || '').split(',').filter(Boolean).forEach(f => { window[f] = 1; }); }, [flags]);
  await openMatch(page, port, { name: nome, banco960: !!fedele });
  const leggi = () => page.evaluate(() => { const mp = (window.__CPM_MP && window.__CPM_MP()) || []; const mot = typeof window.__CPM_MOTORE === 'function' ? window.__CPM_MOTORE() : null;
    return { mp: mp.map(q => q ? [q.t, q.x, q.y, q.gk ? 1 : 0] : null), mot: !!mot, p960: window.__CPM_P960 ? { ponti: window.__CPM_P960.ponti | 0, passi: window.__CPM_P960.passi | 0, senza: window.__CPM_P960.senzaMotore | 0, err: window.__CPM_P960.errore || null } : null }; });
  const prima = await leggi(); const righe = []; let prec = prima.mp;
  for (const gi of scene) {
    await page.evaluate(() => { window.__CPM_FROZEN = false; });
    await forceSituation(page, gi, { settle: 900, choose: true }); await sleep(attesaGiri);
    const s = await leggi();
    const av = s.mp.filter(q => q && q[0] === 'away' && !q[3]); const ax = av.reduce((a, q) => a + q[1], 0) / Math.max(1, av.length);
    const gkO = s.mp.find(q => q && q[0] === 'away' && q[3]), gkC = s.mp.find(q => q && q[0] === 'home' && q[3]);
    let mv = 0, n = 0; s.mp.forEach((q, i) => { const p = prec && prec[i]; if (q && p && q[0] !== 'ref') { mv += Math.hypot(q[1] - p[1], q[2] - p[2]); n++; } }); prec = s.mp;
    righe.push({ gi, ax: +ax.toFixed(1), mv: +(mv / Math.max(1, n)).toFixed(1), gkO: gkO ? +gkO[2].toFixed(1) : null, gkC: gkC ? +gkC[2].toFixed(1) : null, p960: s.p960 });
  }
  await ctx.close();
  return { prima: { mot: prima.mot, p960: prima.p960 }, righe, errori };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  const scene = (process.env.CPM_SCENE || '86,62,13,31').split(',').map(Number); const N = +(process.env.CPM_N || 1);
  for (const fedele of [false, true]) for (let k = 0; k < N; k++) {
    const R = await pagina960(b, port, { scene, fedele });
    console.log(`[${fedele ? 'FEDELE ' : 'VECCHIO'}] motore alla prima forzatura ${R.prima.mot} · errori ${R.errori.length} ${R.errori[0] || ''}`);
    console.log('   ' + R.righe.map(r => `gi${r.gi}: ax${r.ax} mv${r.mv} gkO${r.gkO} gkC${r.gkC} ponti${r.p960 ? r.p960.ponti : '-'}${r.p960 && r.p960.err ? ' ERR:' + r.p960.err : ''}`).join('\n   '));
  }
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); srv.close(); setTimeout(() => process.exit(0), 200);
}
