#!/usr/bin/env node
/* GUARDIANO giro 1626 (PO-1853) — IL RI-TAGLIO DI SCENA NON SPOSTA CHI STA GIA' CALCIANDO.
   Il ri-taglio di staging (giro 758) aspetta il nero pieno: se si sceglie in fretta scattava a gesto partito e a schermo pieno, e il corpo dell'eroe
   saltava di 13-27 cm in un fotogramma. Qui si gioca gi48 (colpo di testa) scegliendo subito, piu' volte; una trappola sulla x dell'eroe conta gli
   spostamenti di oltre 12 cm in un fotogramma, partendo da fermo, mentre l'esito e' in corso (gli stacchi della lettura non contano).
   VERDE: nessuno, e l'attesa e' stata annullata almeno una volta (il caso si e' presentato). ROSSO (__CPM_NO_G1626): almeno uno. ~5 min.
   CPM_CHROME=… node ritaglio-1626.mjs   (CPM_SOLO=verde|rosso, CPM_N corse per braccio: 12) */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { scena } from './testa-342.mjs';
const SOLO = process.env.CPM_SOLO || '', N = +(process.env.CPM_N || 12), motivi = [];
const srv = await startServer(), port = srv.address().port;
const trappola = () => { window.__T1626 = []; setInterval(() => { try {
  const A = window.__CPM_AV1029 && window.__CPM_AV1029(), h = A && A.map(a => a && a.proc).find(p => p && p._isHero); if (!h || h.__t1626) return; h.__t1626 = 1;/* a ogni partita l'eroe e' un corpo nuovo */
  let x = h.position.x, prima = 0;/* passo precedente: chi corre fa passi lunghi uno dopo l'altro, il ri-taglio parte da fermo */ Object.defineProperty(h.position, 'x', { configurable: true, enumerable: true, get() { return x; }, set(v) { const d = Math.abs(v - x);
    if (d > 0.12 && prima < 0.05 && d < 2.5 && window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_result') window.__T1626.push(+(v - x).toFixed(3)); if (d > 1e-6) prima = d; x = v; } });
} catch (e) { /* corpi non ancora pronti */ } }, 50); };
async function braccio(br) {
  const b = await launchBrowser(), R = { corse: 0, salti: [], annullati: 0 }, lette = new Set(); let n = N;
  const nuova = b.newContext.bind(b); b.newContext = async (...a) => { const c = await nuova(...a); await c.addInitScript(trappola); return avvolgi(c, () => c.pages()[0]); };
  const pagina = b.newPage.bind(b); b.newPage = async (...a) => { const p = await pagina(...a); await p.addInitScript(trappola); return avvolgi(p, () => p); };
  function avvolgi(o, pg) { const chiudi = o.close.bind(o); o.close = async (...z) => { const p = pg(), d = !p || lette.has(p) ? null : await p.evaluate(() => [window.__T1626 || [], window.__CPM_G1626 | 0]).catch(() => null); if (d) { lette.add(p); R.salti.push(...d[0]); R.annullati += d[1]; } return chiudi(...z); }; return o; }
  await Promise.all([0, 1, 2].map(async () => { while (n-- > 0) {
    const r = await scena(b, port, 48, 1, 'success', { w422: {}, cattura: {}, extra: ['__CPM_TESTA422_PROVA', ...(process.env.CPM_PROV ? ['__CPM_PROV811A'] : []), ...(br === 'rosso' ? ['__CPM_NO_G1626'] : [])] }).catch(e => ({ err: String(e) }));
    if (!r.err) R.corse++; } }));
  await b.close(); console.log(`  [${br}] corse ${R.corse}/${N} · attese annullate ${R.annullati} · spostamenti in un fotogramma a gesto partito: ${R.salti.length}${R.salti.length ? ' (' + R.salti.join(' · ') + ' u)' : ''}`); return R;
}
if (SOLO !== 'rosso') { const v = await braccio('verde'); if (v.corse < N * 0.7) motivi.push(`verde: non giudicato (${v.corse} corse)`); if (v.salti.length) motivi.push(`verde: ${v.salti.length} spostamenti`); if (!v.annullati) motivi.push('verde: il caso non si e\' presentato'); }
if (SOLO !== 'verde') { const r = await braccio('rosso'); if (!r.salti.length) motivi.push('il rosso non riproduce'); }
srv.close(); motivi.forEach(m => console.log('  · ' + m)); console.log(motivi.length ? '❌ ritaglio-1626 ROSSO' : '✅ ritaglio-1626 VERDE (verde + rosso)'); process.exit(motivi.length ? 1 : 0);
