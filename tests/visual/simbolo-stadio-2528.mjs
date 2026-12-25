/* Giro 2528 / PO-2755 — il simbolo della citta' (a Salerno il castello sul colle) sta dove la telecamera guarda: all'ingresso in campo si vedono le righe
   260-400 della tela del fondale, colonne 1150-1470; nella ripresa larga verso la porta fino a 1250, col tabellone sopra 960-1120.
   (1) partita vera di giorno, di notte e in uno stadio piccolo: il simbolo e' nella fascia; (2) OGNI citta' descritta: si dipinge con e senza il simbolo e si
   contano i pixel che cambiano nella fascia (cosi' un simbolo coperto dalle case non passa); (3) braccio rosso __CPM_NO_G2528: torna la vista di prima. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(tod, cap, extra = {}, censo = false) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod, tpl: 'storico_it', vw: 384, vh: 758, init: { __CPM_CITTA2526: 'sal', __CPM_STADIUM_CAP_FORCE: cap, ...extra }, installCdnRoutes, sleep });
  const r = await page.evaluate(censo => {
    const F = window.__CPM_FONDALE70, W = 2048, H = 448, N = 'day';
    const dip = (v, C, ora) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); panorama2508(g, W, H, C, ora, { az0: v.az0, az1: v.az1, el0: -(H - v.y0) / v.k, seme: 7 }); const d = g.getImageData(0, 0, W, H).data; c.width = c.height = 1; return d; };
    /* via il solo simbolo: si dipinge su una tela a parte (stessi sorteggi), cosi' case e monti restano identici */
    const muta = document.createElement('canvas').getContext('2d');
    const conta = (v, simbolo, ora) => { const A = dip(v, v.C, ora), f = SEGNI2508[simbolo]; SEGNI2508[simbolo] = (o, ...q) => f({ ...o, g: muta }, ...q); let B; try { B = dip(v, v.C, ora); } finally { SEGNI2508[simbolo] = f; }
      let dentro = 0, y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = v.xa; x < v.xb; x++) { const i = (y * W + x) * 4; if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 24) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (y >= 260 && y < 400) dentro++; } } return { dentro, y0, y1 }; };
    const out = { citta: F.citta, ms: F.ms2526, simbolo: F.simbolo2528 || null, censo: [], n: 0, senza: [] };
    if (censo) { const fatti = new Set(); for (const q of [...CLUBS]) { const C = citta2508(q); if (!C || fatti.has(C.nome)) continue; fatti.add(C.nome); out.n++;
      for (const z0 of [1.6, 1.5]) { try { const v = cittaStadio2528(C, z0); if (!v) { if (z0 === 1.6) out.senza.push(C.nome); continue; } v.xa = 1130; v.xb = 1400; const m = conta(v, v.simbolo, N); out.censo.push([C.nome, v.simbolo, z0, m.dentro, m.y0, m.y1]); } catch (e) { out.censo.push([C.nome, 'ERRORE ' + e.message, z0, -1, 0, 0]); } } }
      const S = citta2508({ id: 'sal' }), n = cittaStadio2528(S, 1.6); n.xa = 1130; n.xb = 1400; out.salNotte = conta(n, n.simbolo, 'night'); out.salGiorno = conta(n, n.simbolo, 'day');
      /* la vista di prima (giro 2526, 36.000 posti): stessa misura, stessa fascia, larga anche fino al centro */
      const z = 1.6, k = 2048 * z / 180; const p = { C: S, az0: -90 / z, az1: 90 / z, k, y0: 440 - 101, xa: 1130, xb: 1400 }; out.salPrima = conta(p, n.simbolo, 'day'); }
    return out; }, censo);
  await ctx.close(); return { ...r, errori: errs.length }; }
const [giorno, notte] = await Promise.all([prova('day', 36000, {}, true), prova('night', 36000)]);
const [piccolo, rosso] = await Promise.all([prova('day', 8000), prova('day', 36000, { __CPM_NO_G2528: 1 })]); await b.close(); srv.close();
const cens = giorno.censo; if (process.argv.includes('-v')) for (const r of cens) console.log(r.join(' · '));
const brutti = cens.filter(r => !(r[3] >= 250)); console.log('citta\'', giorno.n, 'senza simbolo:', giorno.senza.join(', ') || 'nessuna'); console.log('sotto 250 px:', brutti.map(r => r.join('·')).join(' | ') || 'nessuna');
console.log('Salerno giorno', giorno.salGiorno, 'notte', giorno.salNotte, 'prima', giorno.salPrima); for (const [n, r] of Object.entries({ giorno, notte, piccolo, rosso })) console.log(n, r.citta, r.ms, 'ms', JSON.stringify(r.simbolo));
const S = r => r.citta === 'Salerno' && r.simbolo && r.simbolo.cima >= 260 && r.simbolo.base <= 408 && r.simbolo.x > 1150 && r.simbolo.x < 1250;
const C = [['Salerno in partita: castello nella fascia, giorno, notte e stadio piccolo', S(giorno) && S(notte) && S(piccolo)], ['castello di Salerno davvero visibile (non coperto) di giorno e di notte', giorno.salGiorno.dentro > 1500 && giorno.salNotte.dentro > 1000],
  ['ogni citta\' mostra il suo simbolo nella fascia', cens.length > 100 && !brutti.length], ['disegno entro 700 ms', Math.max(giorno.ms, notte.ms, piccolo.ms) < 700], ['nessun errore', ![giorno, notte, piccolo, rosso].some(r => r.errori)],
  ['braccio rosso visto rosso', !rosso.simbolo && rosso.citta === 'Salerno' && giorno.salPrima.dentro < giorno.salGiorno.dentro / 4]];
for (const [t, o] of C) console.log(o ? '✅' : '❌', t); const ok = C.every(q => q[1]); console.log(ok ? '✅ VERDE' : '❌ ROSSO'); process.exit(ok ? 0 : 1);
