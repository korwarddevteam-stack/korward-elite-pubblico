#!/usr/bin/env node
/* [giro 1855 · PO-2082, richiesta PO 23/12 «i tiri sbagliati li vedo sempre un po' irreali e sbilenchi»] GUARDIANO verde/rosso del TIRO MURATO.
   Misurato sul corpo vero (corpi accesi, un fotogramma ogni 33 ms di scena): il tiro murato partiva di traverso (scarto di 3,2 u dentro il volo),
   attraversava il corpo di chi aveva calciato e, dopo il muro, gli tornava addosso. Ora va verso la porta, si ferma sul piede del difensore e
   rimbalza dal lato opposto. Rosso __CPM_NO_G1855.
   Per scena: ANG = angolo fra il volo e la porta · CORPO = distanza minima pallone-ossa di chi ha tirato, da 0,13 s dopo il calcio a 1,2 s ·
   PIEDE = distanza del pallone dal corpo del difensore alla fine del volo (dal giro 1863 tutto il corpo, prima solo il piede).
   VERDE: ANG <= 35 gradi, CORPO >= 0,27 u, PIEDE <= 0,6 u in ogni scena. ROSSO: almeno una scena fuori da questi limiti (corpo < 0,2 u, ANG o PIEDE).
   Uso: node murato-corpo-1855.mjs · CPM_CASI=9:0,147:2 · CPM_BRACCI=verde,rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const CASI = (process.env.CPM_CASI || '9:0,147:2,0:0').split(',').map(x => x.split(':').map(Number));
const BRACCI = (process.env.CPM_BRACCI || 'verde,rosso').split(',');
const srv = await startServer(), port = srv.address().port;
const FOTO = () => {
  const A = window.__CPM_AV1029(), h = A.find(q => q && q.proc && q.proc._isHero), B = window.__CPM_BALL(); if (!h || !B) return null;
  const b = [B.x - 50, B.worldY, (B.y - 50) * 0.68]; let m = 9;
  (h.visualRoot || h.root).traverse(o => {
    if (!o.isBone || !o.parent || !o.parent.isBone || /^ik_|finger|thumb|index|middle|ring|pinky|hair/i.test(o.name)) return;
    const e = o.matrixWorld.elements, f = o.parent.matrixWorld.elements, d = [f[12] - e[12], f[13] - e[13], f[14] - e[14]], l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; if (l > 1.2) return;
    const w = [b[0] - e[12], b[1] - e[13], b[2] - e[14]], t = l ? Math.max(0, Math.min(1, (w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / l)) : 0;
    m = Math.min(m, Math.hypot(w[0] - d[0] * t, w[1] - d[1] * t, w[2] - d[2] * t));
  });
  /* [giro 1863] il difensore ferma il pallone con piede, gamba o busto: distanza dal corpo intero di un avversario, non dal solo piede */
  let dif = 9; for (const q of A) { if (!q || !q.root || !q.proc || q.proc._isGk || q.proc._isHero || q.proc._squadra1861 !== 'away' || Math.hypot(b[0] - q.root.position.x, b[2] - q.root.position.z) > 7) continue;
    (q.visualRoot || q.root).traverse(o => { if (!o.isBone || !o.parent || !o.parent.isBone || /^ik_|finger|thumb|index|middle|ring|pinky|hair|root|twist/i.test(o.name)) return;
      const e = o.matrixWorld.elements, f = o.parent.matrixWorld.elements, d = [f[12] - e[12], f[13] - e[13], f[14] - e[14]], l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; if (l > 1.2) return;
      const w = [b[0] - e[12], b[1] - e[13], b[2] - e[14]], t = l ? Math.max(0, Math.min(1, (w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / l)) : 0; dif = Math.min(dif, Math.hypot(w[0] - d[0] * t, w[1] - d[1] * t, w[2] - d[2] * t)); }); }
  const P = window.__CPM_P598 || [], voli = P.filter(p => p.act);
  return { b, m, c: window.__CPM_G1855[0] || null, piede: +dif.toFixed(2), fine: P.some(p => !p.act) || P.some(p => p.tocco) };
};
async function scena(gi, az, rosso) {
  const b = await launchBrowser();
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => {
      await p.clock.install();
      await p.addInitScript(r => { if (r) window.__CPM_NO_G1855 = 1; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_P598 = []; window.__CPM_G1855 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 90000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch { /* l'orologio e' andato avanti: si riprova piu' in la' */ } }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(a => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; window.__CPM_P598.length = 0; window.__CPM_G1855.length = 0; window.__CPM_RESOLVE(a); }, az);
    let via = -1, corpo = 9, imp = null, c = null, piede = null, prima = 9;
    for (let i = 0; i < 260 && (via < 0 || i - via < 37); i++) {
      await page.clock.runFor(33); const f = await page.evaluate(FOTO); if (!f) continue;
      if (via < 0) { if (f.c) { via = i; c = f.c; } continue; }
      if (i - via >= 4) corpo = Math.min(corpo, f.m);
      if (!imp && f.fine) { imp = f.b; piede = Math.min(prima, f.piede); }/* il fotogramma dopo il tocco il pallone e' gia' 0,2-0,3 u via: vale il piu' vicino dei due */
      prima = f.piede;
    }
    if (via < 0 || !imp) return { gi, nonGiud: via < 0 ? 'calcio non visto' : 'fine del volo non vista' };
    const vx = imp[0] - c.sx, vz = imp[2] - c.sz, px = 48.6 - c.sx, pz = Math.max(-3.6, Math.min(3.6, c.sz)) - c.sz;
    const ang = Math.abs(Math.atan2(vx * pz - vz * px, vx * px + vz * pz)) * 180 / Math.PI;
    return { gi, az, ang: Math.round(ang), corpo: +corpo.toFixed(2), piede };
  } catch (e) { return { gi, nonGiud: String(e.message).slice(0, 120) }; } finally { await b.close(); }
}
const g = [];
for (const br of BRACCI) {
  const R = [];
  for (const [gi, az] of CASI) { let r = await scena(gi, az, br === 'rosso'); if (r.nonGiud) r = await scena(gi, az, br === 'rosso'); R.push(r); console.log(br.toUpperCase(), JSON.stringify(r)); }
  const no = R.filter(r => r.nonGiud); if (no.length) g.push(`${br}: non giudicate ${no.map(r => `gi${r.gi} (${r.nonGiud})`).join(', ')}`);
  if (br === 'verde') { for (const r of R) if (!r.nonGiud && (r.ang > 35 || r.corpo < 0.27 || !(r.piede <= 0.6))) g.push(`verde: gi${r.gi} angolo ${r.ang}, corpo ${r.corpo}, piede ${r.piede}`); }
  /* [giro 3701] il pallone dentro il corpo di chi ha tirato capitava solo con certe posizioni di partenza; il tiro di traverso o fermato lontano dal difensore (gi9 43 gradi e 0,9 u, gi147 0,9 u) e' lo stesso difetto: vale uno qualunque dei limiti del verde */
  else if (!R.some(r => !r.nonGiud && (r.corpo < 0.2 || r.ang > 35 || r.piede > 0.6))) g.push('rosso: il difetto non si vede (ne\' dentro il corpo, ne\' di traverso, ne\' lontano dal difensore)');
}
srv.close();
console.log(g.length ? '❌ murato-corpo-1855' : '✅ murato-corpo-1855: il tiro murato va verso la porta e rimbalza lontano da chi ha tirato; col rosso torna il difetto');
console.log(`BRACCIO ${g.length ? [...new Set(g.map(x => x.split(':')[0]))].join('+') : BRACCI.join('+')} · MOTIVO ${g.join(' · ') || 'nessuno'}`);
process.exit(g.length ? 1 : 0);
