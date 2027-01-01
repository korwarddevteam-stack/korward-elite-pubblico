#!/usr/bin/env node
/* [giro 2128 · PO-2355] GUARDIANO «il cross respinto tocca il difensore che lo respinge» — `npm run cross-tocca-2128`.
   Stessa misura di muro-tocca-1863 (distanza pallone-ossa del corpo disegnato nel fotogramma della svolta) sui cross con esito «blocked».
   VERDE: alla svolta il pallone sta entro 0,65 u dalle ossa di un avversario in tutte le scene meno una al massimo, e mai oltre 1,5 u; dopo il
   contatto torna o scappa di lato, non prosegue sulla linea del cross (avanzamento sotto 1 u nel mezzo secondo dopo; piu' tardi un avversario puo' raccoglierlo e portarlo via).
   ROSSO (__CPM_NO_G2128): almeno 2 scene senza nessun avversario entro 1,2 u. «Non giudicata» = rosso.
   Uso: CPM_CHROME=… node cross-tocca-2128.mjs · CPM_SOLO=verde|rosso · CPM_CASI=gi:az,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
const CASI = (process.env.CPM_CASI || '16:0,91:0,102:0,87:0,100:0,102:2').split(',');
const TESTIMONE = rosso => {
  if (rosso) window.__CPM_NO_G2128 = 1;
  window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; window.__M63 = [];
  const giro = () => { requestAnimationFrame(giro); try {
    if (!window.__CPM_CONT121.length || window.__CPM_PHASE() !== 'hl_result') return;
    const B = window.__CPM_BALL(), bx = B.x - 50, bz = (B.y - 50) * 0.68, by = B.worldY; let m = 9;
    for (const q of window.__CPM_AV1029()) {
      if (!q || !q.root || !q.root.visible || !q.proc || q.proc._isGk || q.proc._isHero || q.proc._squadra1861 !== 'away' || Math.hypot(bx - q.root.position.x, bz - q.root.position.z) > 7) continue;
      if (!q._o63 || q._r63 !== (q.visualRoot || q.root)) { q._r63 = q.visualRoot || q.root; q._o63 = []; (q.visualRoot || q.root).traverse(o => { if (o.isBone && o.parent && o.parent.isBone && !/finger|thumb|index|middle|ring|pinky|hair|root|twist|^ik_/i.test(o.name)) q._o63.push(o); }); }
      for (const o of q._o63) { const e = o.matrixWorld.elements, p = o.parent.matrixWorld.elements, dx = p[12] - e[12], dy = p[13] - e[13], dz = p[14] - e[14], l = dx * dx + dy * dy + dz * dz; if (l > 1.2) continue;
        const t = l ? Math.max(0, Math.min(1, ((bx - e[12]) * dx + (by - e[13]) * dy + (bz - e[14]) * dz) / l)) : 0; m = Math.min(m, Math.hypot(bx - e[12] - dx * t, by - e[13] - dy * t, bz - e[14] - dz * t)); } }
    window.__M63.push([bx, bz, m, performance.now()]);
  } catch (e) {} }; requestAnimationFrame(giro);
};
/* svolta = primo fotogramma in cui il passo in avanti (lungo la direzione di partenza) crolla sotto un terzo del massimo */
function svolta(G) {
  const n = G.length, i0 = G.findIndex((g, i) => i && Math.hypot(g[0] - G[i - 1][0], g[1] - G[i - 1][1]) > 0.02); if (i0 < 1 || n < i0 + 12) return null;
  let dx = G[i0 + 4][0] - G[i0 - 1][0], dz = G[i0 + 4][1] - G[i0 - 1][1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; let mx = 0;
  for (let i = i0; i < Math.min(n - 1, i0 + 100); i++) { const st = (G[i][0] - G[i - 1][0]) * dx + (G[i][1] - G[i - 1][1]) * dz; mx = Math.max(mx, st);
    if (i > i0 + 4 && st < mx * 0.33) return { d: Math.min(...G.slice(Math.max(0, i - 3), i + 4).map(g => g[2])), volo: (G[i][0] - G[i0][0]) * dx + (G[i][1] - G[i0][1]) * dz, oltre: Math.max(...G.slice(i, i + 30).map(g => (g[0] - G[i][0]) * dx + (g[1] - G[i][1]) * dz)) }; }
  return null;
}
async function prova(c, rosso) {
  const [gi, az] = c.split(':'), b = await launchBrowser(); let o = null;
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.3 }, prepara: async p => { await p.clock.install(); await p.addInitScript(TESTIMONE, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), +gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(400);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1000);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(a => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; window.__CPM_RESOLVE(a); }, +az);
    for (let i = 0, d = 0; i < 40 && d < 14; i++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_CONT121.length)) d++; }
    o = svolta(await page.evaluate(() => window.__M63));
  } catch (e) { console.log('  ', c, String(e.message).slice(0, 120)); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of ['verde', 'rosso']) {
  if (process.env.CPM_SOLO && process.env.CPM_SOLO !== br) continue;
  const Q = [...CASI], E = {}; const lav = async () => { while (Q.length) { const c = Q.shift(); E[c] = await prova(c, br === 'rosso'); } }; await Promise.all([lav(), lav(), lav()]);
  const V = CASI.map(c => E[c]), giud = V.every(Boolean), t = CASI.map(c => `${c} ${E[c] ? (E[c].d >= 9 ? 'nessuno entro 7 u' : E[c].d.toFixed(2) + ' u, oltre ' + E[c].oltre.toFixed(1)) : 'non giudicata'}`).join(' · ');
  const bene = giud && (br === 'verde' ? V.filter(v => v.d <= 0.65).length >= CASI.length - 1 && V.every(v => v.d <= 1.5 && v.oltre < 1) : V.filter(v => v.d > 1.2).length >= 2);
  ok = ok && bene; fin.push(`${br.toUpperCase()} ${bene ? 'ok' : 'KO'}: distanza pallone-difensore al rimbalzo: ${t}`);
}
srv.close(); for (const f of fin) console.log(f);
console.log(ok ? '✅ cross-tocca-2128 VERDE' : '❌ cross-tocca-2128 ROSSO'); process.exit(ok ? 0 : 1);
