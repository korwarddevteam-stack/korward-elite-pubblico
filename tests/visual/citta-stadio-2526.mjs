/* Giro 2526 / PO-2753 — dietro gli spalti si vede la citta' vera del club di casa (disegni del giro 2508), la stessa di parata e pullman.
   (1) percorso vero: il club di casa della partita, senza forzature, arriva al fondale; (2) ogni club descritto si risolve, un club senza citta' tiene il
   fondale di prima; (3) la tela gira a specchio (nessun taglio a filo) e non ha buchi; (4) i segni spuntano sopra le tribune (dove, esattamente, lo misura simbolo-stadio-2528).
   Rosso: __CPM_NO_G2526. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(init, tod = 'day', tpl = 'storico_it') {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod, tpl, vw: 384, vh: 758, init, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { let m = null; window.__CPM3D.scene.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && g && g.radiusTop === 175 && o.material.map) m = o; });
    const c = m.material.map.image, x = c.getContext('2d'), F = window.__CPM_FONDALE70;
    /* prima riga non di cielo per colonna: la sagoma della citta' contro il cielo della stessa quota a lato non si puo' leggere, si conta il dettaglio (salti di colore) nella fascia sopra i tetti */
    const fascia = (y0, y1) => { const d = x.getImageData(0, y0, c.width, y1 - y0).data; let s = 0, n = 0; for (let i = 4; i < d.length; i += 4) { s += (Math.abs(d[i] - d[i - 4]) + Math.abs(d[i + 1] - d[i - 3]) + Math.abs(d[i + 2] - d[i - 2])) > 24 ? 1 : 0; n++; } return +(s / n).toFixed(3); };
    const cl = [...CLUBS], con = cl.filter(q => citta2508(q)).length, u = [...U18_CLUBS].filter(q => citta2508({ id: String(q.id).replace(/_?u18$/i, '') })).length;
    return { citta: F.citta, ms: F.ms2526, tipo: F.fondo1239, specchio: m.material.map.wrapS === THREE.MirroredRepeatWrapping, alto: fascia(270, 330), medio: fascia(340, 430), cima: fascia(120, 200), oltre: fascia(40, 100), con, tutti: cl.length, u18: u, u18t: U18_CLUBS.length }; });
  await ctx.close(); return { ...r, errori: errs.length }; }
const S = { __CPM_CITTA2526: 'sal' }, G = 50000, sal36 = await prova({ ...S, __CPM_STADIUM_CAP_FORCE: 36000 });
const vero = await prova({}), rosso = await prova({ __CPM_NO_G2526: 1 }), ignoto = await prova({ __CPM_CITTA2526: 'nessuna-citta' });
const sal = await prova({ ...S, __CPM_STADIUM_CAP_FORCE: 24000 }), notte = await prova({ ...S, __CPM_STADIUM_CAP_FORCE: 24000 }, 'night'), roma = await prova({ __CPM_CITTA2526: 'roma', __CPM_STADIUM_CAP_FORCE: G }), romaP = await prova({ __CPM_CITTA2526: 'roma', __CPM_STADIUM_CAP_FORCE: 3000 }, 'day', 'borgo');
await b.close(); srv.close();
const E = { sal36, vero, rosso, ignoto, sal, notte, roma, romaP }; for (const k in E) console.log(k.padEnd(7), JSON.stringify(E[k]));
const C = [['il club di casa vero ha la sua citta\'', !!vero.citta && vero.specchio], ['club senza citta\': fondale di prima', ignoto.citta === null && !ignoto.specchio],
  ['Salerno di giorno e di notte', sal.citta === 'Salerno' && notte.citta === 'Salerno' && sal.medio > .08 && notte.medio > .03], ['la citta\' sta sopra i tetti, stadio grande e piccolo', roma.alto > .08 && romaP.alto > .08],
  ['il castello di Salerno sta dentro il quadro (giro 2528: righe 270-330 della tela, niente piu\' su)', sal36.alto > .04 && sal36.cima < .005 && sal36.oltre < .005],
  ['disegno entro 700 ms sul banco', Math.max(sal.ms, notte.ms, roma.ms) < 700], ['nessun errore', Object.values(E).every(e => !e.errori)], ['braccio rosso visto rosso', rosso.citta === null && !rosso.specchio]];
for (const [t, o] of C) console.log(o ? '✅' : '❌', t); const ok = C.every(q => q[1]); console.log(ok ? '✅ VERDE' : '❌ ROSSO'); process.exit(ok ? 0 : 1);
