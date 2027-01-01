#!/usr/bin/env node
/* [giro 1860 · PO-2087] GUARDIANO «l'inquadratura non scatta» — `npm run scatto-1860`.
   MISURATO (tiri fuori, telefono 384x758, camera del fotogramma DISEGNATO, testimone __CPM_G241W, 60 campioni al secondo di scena): in 7 scene
   su 31 l'ottica cambiava di 8-16 gradi in un fotogramma, quando il pallone veloce superava la soglia della correzione del giro 96a.
   Qui tre di quelle scene (cross, testa, tiro da vicino), con la bassa definizione: conta la camera, non il disegno. Fuori dagli stacchi neri.
   VERDE: in ogni scena il salto massimo dell'ottica fra due fotogrammi e' sotto 2,5 gradi e chi tira non e' mai fuori per piu' di 2 fotogrammi.
   ROSSO (__CPM_NO_G1860): in almeno due scene il salto supera 6 gradi.
   [giro 2819] con le distanze di tiro della 7.999.734 il pallone quasi non attraversa piu' quella soglia (cercato in altre 21 scene e azioni; la 42 a volte
   scatta e a volte no): nei due bracci la richiesta di 10 gradi in un fotogramma e' provocata a volo iniziato (__CPM_OST1860).
   «Non giudicato» (contatto non visto, passi mancanti, meno di 60 campioni, errore) = rosso.
   Uso: CPM_CHROME=… node scatto-1860.mjs · CPM_SOLO=verde|rosso · CPM_SCENE=gi:azione:wide|goal,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = (process.env.CPM_SCENE || '23:0:wide,22:0:wide,42:0:wide').split(',');
const srv = await startServer(), port = srv.address().port;
async function scena(c, rosso) {
  const [gi, az] = c.split(':').map(Number), gol = c.endsWith('goal'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.4 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_REC241 = 1; window.__CPM_OST1860 = 1; if (r) window.__CPM_NO_G1860 = window.__CPM_NO_G2370 = 1;/* dal giro 2370 il salto nato dal pallone preso dal pubblico e' tolto a monte: il rosso spegne entrambi */ window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([a, g]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = g ? 'success' : 'fail'; if (!g) window.__CPM_FORCE_KIND = 'wide'; window.__CPM_RESOLVE(a); }, [az, gol]);
    let dopo = 0;
    for (let i = 0; i < 60 && dopo < 17; i++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_CONT121.length)) dopo++; }
    if (dopo < 17) throw new Error('contatto non visto o passi ' + dopo);
    const W = await page.evaluate(() => { const T = window.__CPM_G241W || []; let i = T.length; while (i && T[i - 1].ph !== 'hl_result') i--; const f = i; while (i && T[i - 1].ph === 'hl_result') i--; return T.slice(i, f); }); // solo l'esito di questa scena: la partita si apre su una scena di riscaldamento che puo' lasciare un suo fotogramma di hl_result
    if (W.length < 60) throw new Error('campioni della camera ' + W.length);
    o.n = W.length; o.fuori = W.filter(w => !(w.fi && w.ti)).length; o.salto = 0; W.forEach((w, i) => { const p = W[i - 1]; if (p && !p.cut && !w.cut && Math.abs(w.fov - p.fov) > o.salto) { o.salto = Math.abs(w.fov - p.fov); o.ck = w.ck; } });
  } catch (e) { o.err = String(e.message).slice(0, 120); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const L = await Promise.all(SCENE.map(c => scena(c, br === 'rosso')));
  /* [25/12] una scena non giudicata (contatto non visto con tre pagine insieme) si rifa' UNA volta da sola, e lo si dice */
  for (let i = 0; i < L.length; i++) if (L[i].err) { console.log(`  ${br} scena ${L[i].c}: ${L[i].err} · rifatta da sola`); L[i] = await scena(L[i].c, br === 'rosso'); }
  for (const o of L) console.log(`  ${br} scena ${o.c}: ` + (o.err ? 'NON GIUDICATA ' + o.err : `salto massimo dell'ottica ${o.salto.toFixed(1)} gradi a ${o.ck} s · fuori dal quadro ${o.fuori} su ${o.n}`));
  const giud = L.every(o => !o.err), buoni = L.filter(o => !o.err && o.salto < 2.5 && o.fuori <= 2).length, scatti = L.filter(o => !o.err && o.salto > 6).length;
  const v = giud && (br === 'verde' ? buoni === L.length : scatti >= 2); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${br === 'verde' ? `${buoni} scene su ${L.length} senza scatti` : `scatto in ${scatti} scene su ${L.length} (attese almeno 2)`}`);
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '✅ scatto-1860 VERDE' : '❌ scatto-1860 ROSSO'); process.exit(ok ? 0 : 1);
