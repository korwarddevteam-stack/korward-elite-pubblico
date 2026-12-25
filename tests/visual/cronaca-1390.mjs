#!/usr/bin/env node
/* [giro 1390 · PO-1617, coordinatore 22/12 «la cronaca racconta le ammonizioni che il tabellino conta (minuto e giocatore coerenti,
   senza riempire la cronaca di righe)»]
   GUARDIANO: OGNI GIALLO DEL MOTORE HA LA SUA RIGA, NEL SUO MINUTO, COL SUO NOME. Partite vere del provino (giocata automatica, partita
   ferma sulla scheda come nel gioco vero); il narratore registra i cartellini che vede (__CPM_C1390.visti, solo __CPM_REC) e la
   cronaca entrata nel banner (__CPM_CRO802). Si giudica:
   (A) copertura: gialli raccontati nel loro minuto (o al massimo un minuto dopo) col cognome giusto >= 80% di quelli visti, e almeno 4 visti
       (meno = non giudicato);
   (B) nessuna riga in piu': ogni riga col cartellino porta anche il fallo («🟡 ... 🟨») o e' l'unica riga del suo minuto col giallo;
   (C) nessun giallo raccontato che il motore non ha dato;
   (D) braccio rosso (window.__CPM_NO_G1390 = cronaca di prima): zero gialli raccontati (deve uscire rosso). */
import { startServer, launchBrowser, apriPartita780 } from './lib/harness.mjs';
const NOMI = ['Marco Ferri', 'Luca Benassi', 'Paolo Arcuri'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function partita(k, rosso, rosso2092) {
  const pe = [];
  const prepara = async p => { p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
    await p.addInitScript(([r, r2]) => { window.__CPM_GLB = false; window.__CPM_REC = 1; window.__CPM_CRO802 = []; window.__CPM_SV2092 = []; window.__CPM_SCFREEZE_TEST = 1; window.__CPM_NO_ORD18 = 1; window.__CPM_SCMS681 = 3000; if (r) window.__CPM_NO_G1390 = 1; if (r2) window.__CPM_NO_G2092 = 1; }, [rosso, !!rosso2092]); };
  const page = (await apriPartita780(b, port, { skipLoadAll: true, name: NOMI[k] }, { viewport: { width: 412, height: 915 }, prepara })).page;
  await page.evaluate(s => window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 250 }), 7100 + k * 31);
  try { await page.waitForFunction(() => { const p = window.__CPM_PHASE && window.__CPM_PHASE(); return p === 'ended' || p === 'ceremony'; }, null, { timeout: 420000, polling: 500 }); await page.waitForTimeout(2500); }
  catch (e) { pe.push('attesa ' + String(e.message).slice(0, 80)); }
  const d = await page.evaluate(() => ({ cro: window.__CPM_CRO802 || [], c: window.__CPM_C1390 || { visti: [] }, sv: window.__CPM_SV2092 || [] }));
  /* [giro 2092] il giallo del fallo lo dice la linguetta TV, non piu' la coda della riga: una linguetta conta come il suo racconto */
  d.doppi = d.cro.filter(r => /giallo per /i.test(r.txt)).length; d.lingue = d.sv.filter(t => t.k === 'ammonizione').length;
  for (const t of d.sv) if (t.k === 'ammonizione') d.cro.push({ t: t.min, txt: '🟡 🟨 giallo per ' + t.nome + ' (linguetta)' });
  await page.close(); return { ...d, pe };
}
const cogn = n => String(n || '').trim().split(/\s+/).pop().toLowerCase();
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await Promise.all([partita(0, false), partita(1, false)]);
  let visti = 0, detti = 0, righeCarta = 0, sole = 0, extra = 0;
  for (const [k, P] of V.entries()) {
    if (P.pe.length) no(`partita ${k}: errore di pagina ${P.pe[0]}`);
    const gialli = P.c.visti.filter(c => c.t === 'ammonizione');
    const righe = P.cro.filter(r => /🟨/.test(r.txt));
    righeCarta += righe.length;
    for (const g of gialli) { visti++; const nome = g.nome === '{P}' ? cogn(NOMI[k]) : cogn(g.nome);
      const r = righe.find(r => (r.t === g.m || r.t === g.m + 1) && r.txt.toLowerCase().includes('giallo per ' + nome) || ((r.t === g.m || r.t === g.m + 1) && new RegExp('ammonito ' + nome, 'i').test(r.txt)));
      if (r) detti++; else console.log(`  partita ${k}: giallo a ${g.nome} al ${g.m}' non raccontato`); }
    for (const r of righe) { if (!/🟡/.test(r.txt)) sole++; if (!gialli.some(g => Math.abs(r.t - g.m) <= 1)) { extra++; console.log(`  partita ${k}: giallo raccontato senza cartellino del motore: ${r.t}' ${r.txt.slice(0, 100)}`); } }
  }
  console.log(`A copertura: ${detti}/${visti} · B righe col giallo ${righeCarta} (da sole ${sole}) · C in piu' ${extra}`);
  if (visti < 4) no(`A: solo ${visti} gialli visti nel motore (non giudicato)`); else if (detti < 0.8 * visti) no(`A: raccontati ${detti} su ${visti} (< 80%)`);
  if (sole > Math.max(1, Math.floor(0.25 * righeCarta))) no(`B: ${sole} righe di solo cartellino su ${righeCarta}`);
  if (extra) no(`C: ${extra} gialli raccontati senza cartellino`);
  /* [giro 2092 · PO-2319] E: il giallo non e' detto due volte (riga + linguetta); rosso __CPM_NO_G2092 = la coda torna */
  const doppi = V.reduce((a, P) => a + P.doppi, 0), lingue = V.reduce((a, P) => a + P.lingue, 0);
  console.log(`E 2092: righe con «Giallo per» ${doppi} · linguette del giallo ${lingue}`);
  if (doppi) no(`E: ${doppi} righe ripetono il giallo della linguetta`); if (!lingue) no('E: nessuna linguetta di giallo (non giudicato)');
  const [R, R2] = await Promise.all([partita(0, true), partita(0, false, true)]);
  console.log(`E rosso 2092: righe con «Giallo per» ${R2.doppi}`); if (!R2.doppi) no('E rosso 2092: nessuna coda di giallo, il guardiano non separa'); const rr = R.cro.filter(r => /🟨/.test(r.txt)).length;
  console.log(`D rosso: gialli raccontati ${rr} (visti ${R.c.visti.filter(c => c.t === 'ammonizione').length})`);
  if (rr !== 0) no(`D rosso: ${rr} gialli raccontati, attesi 0: il guardiano non separa`);
  if (!R.c.visti.length) no('D rosso: nessun cartellino visto (non giudicato)');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'cronaca-1390: VERDE' : 'cronaca-1390: ROSSO'); process.exit(ok ? 0 : 1);
