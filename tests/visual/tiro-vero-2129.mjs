#!/usr/bin/env node
/* [giri 2129-2132, 2187-2188 · PO-2356/2359, PO-2414/2415] GUARDIANO «il tiro e' un tiro» — `npm run tiro-vero-2129`.
   Richiesta di Antonio (24/12): «I tiri devono essere più credibili». Corpi accesi, un fotogramma ogni 33 ms, tiro non deviato (come decide quasi sempre il motore).
   PIEDE = distanza fra il pallone e il piu' vicino osso di piede dell'eroe nel fotogramma in cui il pallone parte.
   ALTO  = quota massima del pallone fra il calcio e la linea di porta (tiri normali; la rovesciata gi68 parte gia' in alto e non conta).
   SALITA = velocita' verticale massima nel primo decimo di secondo (pallonetto e cucchiaio).
   PORTA = nell'uno-due (gi27) il pallone calciato arriva alla porta (x > 45) entro 0,9 s di scena dal calcio (prima era un passaggio: rotolava dopo secondi).
   SPINTA = sulla parata comoda (gi58, gi153) velocita' massima del volo divisa per quella mediana, a tempo d'azione (senza rallentatore): sopra 1 il pallone accelera e sterza verso le mani.
   VERDE: SPINTA <= 1,4 · PIEDE <= 0,4 u ovunque · ALTO <= 1,9 u · SALITA <= 20 u/s · PORTA si'. ROSSO (__CPM_NO_G2129/2130/2131/2132): PIEDE > 0,5, ALTO > 1,9 e SALITA > 25 almeno una volta ciascuno, PORTA no, SPINTA > 1,6.
   Uso: CPM_CHROME=… node tiro-vero-2129.mjs · CPM_SOLO=verde|rosso · CPM_CASI=gi:az:goal|saved,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
const CASI = (process.env.CPM_CASI || '8:0:goal,43:0:goal,0:2:goal,58:1:goal,62:0:saved,27:0:saved,68:0:goal,58:2:saved,153:0:saved').split(',');
const TESTIMONE = rosso => {
  if (rosso) window.__CPM_NO_G2129 = window.__CPM_NO_G2130 = window.__CPM_NO_G2131 = window.__CPM_NO_G2132 = window.__CPM_NO_G2187 = window.__CPM_NO_G2188 = 1;
  window.__CPM_NO_G628 = 1;/* senza la deviazione, che in partita decide il motore e qui scatterebbe sempre */
  window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; window.__M29 = [];
  const giro = () => { requestAnimationFrame(giro); try {
    if (!window.__REC29) return; const h = window.__CPM_AV1029().find(q => q && q.proc && q.proc._isHero), B = window.__CPM_BALL(); if (!h || !B) return;
    if (!h._p29 || h._r29 !== (h.visualRoot || h.root)) { h._r29 = h.visualRoot || h.root; h._p29 = []; (h.visualRoot || h.root).traverse(o => { if (o.isBone && /^(foot|ball)_[lr]$/i.test(o.name)) h._p29.push(o); }); }
    const b = [B.x - 50, B.worldY, (B.y - 50) * 0.68]; let m = 9;
    for (const o of h._p29) { const e = o.matrixWorld.elements; m = Math.min(m, Math.hypot(e[12] - b[0], e[13] - b[1], e[14] - b[2])); }
    window.__M29.push([window.__CPM_SCENET || 0, b[0], b[1], b[2], m, window.__CPM_CONT121.length, window.__CPM_CLKA || 0]);
  } catch (e) {} }; requestAnimationFrame(giro);
};
async function scena(caso, rosso) {
  const [gi, az, kind] = caso.split(':'), b = await launchBrowser();
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.4 }, prepara: async p => { await p.clock.install(); await p.addInitScript(TESTIMONE, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), +gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 90000 }); await sleep(400);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch { /* l'orologio e' andato avanti: si riprova piu' in la' */ } }
    await page.clock.runFor(1000);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([k, a]) => { window.__REC29 = 1; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = k === 'goal' ? 'success' : 'fail'; if (k !== 'goal') window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(a); }, [kind, +az]);
    for (let i = 0, d = 0; i < 90 && d < 34; i++) { await page.clock.runFor(66); if (await page.evaluate(() => window.__CPM_CONT121.length)) d++; }
    const T = (await page.evaluate(() => window.__M29)).filter((r, i, a) => !i || r[0] > a[i - 1][0] + 1e-4), c = T.findIndex(r => r[5]);
    if (c < 1 || T.length < c + 20) return { caso, nonGiud: 1 };
    let alto = 0, sal = 0;
    for (let i = c; i < T.length && T[i][1] < 48.4; i++) { alto = Math.max(alto, T[i][2]); if (T[i][0] - T[c][0] < 0.1) sal = Math.max(sal, (T[i][2] - T[i - 1][2]) / (T[i][0] - T[i - 1][0])); }
    let spinta = null;
    if (/^(58:2|153:0):saved/.test(caso)) { const v = []; for (let i = c + 2; i < T.length; i++) { const dt = T[i][6] - T[i - 1][6]; if (dt < 1e-3) break; v.push(Math.hypot(T[i][1] - T[i - 1][1], T[i][3] - T[i - 1][3]) / dt); } const o = v.slice().sort((a, b) => a - b); spinta = +(o[o.length - 1] / (o[o.length >> 1] || 1)).toFixed(2); }
    const porta = caso.startsWith('27:') ? T.slice(c).some(r => r[1] > 45 && r[0] - T[c][0] < 0.9) : null;
    return { caso, porta, spinta, piede: +T[c][4].toFixed(2), alto: +alto.toFixed(2), salita: +sal.toFixed(1), alta: caso.startsWith('68:'), lob: caso === '0:2:goal' || caso === '58:1:goal' };
  } catch (e) { return { caso, nonGiud: 1, e: e.message.slice(0, 120) }; } finally { await b.close(); }
}
let male = 0;
for (const br of (process.env.CPM_SOLO || 'verde,rosso').split(',')) {
  const Q = CASI.slice(), R = [];
  await Promise.all([0, 1].map(async () => { while (Q.length) { const c = Q.shift(); let r = await scena(c, br === 'rosso'); if (r.nonGiud) r = await scena(c, br === 'rosso'); R.push(r); console.log(br.toUpperCase(), JSON.stringify(r)); } }));
  const G = R.filter(r => !r.nonGiud), g = R.filter(r => r.nonGiud).map(r => `${r.caso} non giudicata ${r.e || ''}`);
  if (br === 'verde') for (const r of G) { if (r.spinta > 1.4) g.push(`${r.caso} il pallone accelera ${r.spinta} volte verso le mani`); if (r.porta === false) g.push(`${r.caso} il pallone non arriva alla porta`); if (r.piede > 0.4) g.push(`${r.caso} piede a ${r.piede} u`); if (!r.lob && !r.alta && r.alto > 1.9) g.push(`${r.caso} sale a ${r.alto} u`); if (r.lob && r.salita > 20) g.push(`${r.caso} schizza in alto a ${r.salita} u/s`); }
  else { if (!G.some(r => r.spinta > 1.6)) g.push('il pallone che sterza verso le mani non si vede'); if (!G.some(r => r.porta === false)) g.push("l'uno-due senza tiro non si vede"); if (!G.some(r => r.piede > 0.5)) g.push('il piede lontano non si vede'); if (!G.some(r => !r.lob && !r.alta && r.alto > 1.9)) g.push('il tiro a campanile non si vede'); if (!G.some(r => r.lob && r.salita > 25)) g.push('il pallonetto a razzo non si vede'); }
  if (g.length) male++;
  console.log(`${g.length ? '❌' : '✅'} tiro-vero-2129 BRACCIO ${br}${g.length ? ' · MOTIVO ' + g.join(' · ') : ''}`);
}
srv.close(); process.exit(male ? 1 : 0);
