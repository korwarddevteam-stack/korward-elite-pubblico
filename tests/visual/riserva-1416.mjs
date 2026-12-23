/* [giro 1416 · PO-1643, Antonio 22/12 23:24 «Eroe passeggia sul posto ... scambio maglia e festeggiamenti»] GUARDIANO: il gioco CONTA i
   secondi di corpi di riserva a schermo e il perche' (src/12 _ris1416) e li scrive nel riepilogo «📊 Misura» (src/19), insieme ai modelli
   3D arrivati dal telefono o dalla rete. Partita vera (apriPartita780), corpi accesi, 412 x 915, misura accesa, fischio finale forzato
   (__CPM_FINE868) e 25 s di cerimonia e scambio di maglia.
   Braccio A: il banco RIFIUTA i corpi completi (come un telefono su cui non arrivano) → la partita gira coi corpi di riserva: il conto deve
   avere almeno una volta e 5 s, motivo «caricamento fallito», e la riga nel riepilogo. Braccio B: corpi completi → «corpi di riserva a
   schermo: mai» con la scena disegnata e almeno un modello contato. Rosso (CPM_ROSSO1416=1 → __CPM_NO_G1416 nel braccio A): niente conto,
   niente riga: il guardiano deve uscire rosso. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO1416;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(blocca, flags) {
  const prepara = p => (blocca ? p.route(/cgtrader-review/, r => r.abort()) : Promise.resolve()).then(() => p.addInitScript(f => { localStorage.setItem('cpm-misura1075', '1'); window.__CPM_GLB = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1; Object.assign(window, f); }, flags));
  const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Maglia868' }, { viewport: { width: 412, height: 915 }, prepara });
  try {
    await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
    await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 240000 });
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(1500);
    await page.evaluate(() => { window.__CPM_FINE868(2, 1); if (window.__CPM_AVVIA1075) window.__CPM_AVVIA1075(); });
    await sleep(25000);
    return await page.evaluate(() => ({ R: window.__CPM_RIS1416 || null, st: String(window.__CPM_HYPER_CASUAL_STATUS || ''), ph: window.__CPM_PHASE(), testo: window.__CPM_M1075 && window.__CPM_M1075.testo ? window.__CPM_M1075.testo() : '' }));
  } finally { await page.close().catch(() => {}); }
}
const A = await braccio(true, ROSSO ? { __CPM_NO_G1416: 1 } : {});
const B = ROSSO ? null : await braccio(false, {});
await b.close(); srv.close();
const riga = t => (t.split('\n').filter(x => /^(corpi di riserva|modelli 3D)/.test(x)).join(' | ')) || '(nessuna riga)';
console.log('A (corpi completi rifiutati):', A.st, A.ph, JSON.stringify(A.R), '·', riga(A.testo));
if (B) console.log('B (corpi completi):', B.st, B.ph, JSON.stringify(B.R), '·', riga(B.testo));
const g = [];
if (!(A.R && A.R.volte >= 1 && A.R.s >= 5)) g.push('A: corpi di riserva non contati');
if (!(A.R && Object.keys(A.R.mot).some(k => /caricamento fallito/.test(k)))) g.push('A: motivo «caricamento fallito» assente');
if (!/corpi di riserva a schermo: \d+ volte/.test(A.testo)) g.push('A: riga nel riepilogo assente');
if (B) {
  if (B.R && B.R.volte) g.push('B: corpi di riserva contati coi corpi completi (' + B.R.volte + ')');
  if (!/corpi di riserva a schermo: mai/.test(B.testo)) g.push('B: riga «mai» assente');
  if (!/modelli 3D: \d+ dal telefono, \d+ dalla rete/.test(B.testo) || /modelli 3D: 0 dal telefono, 0 dalla rete/.test(B.testo)) g.push('B: modelli non contati');
  if (!/^ready/.test(B.st)) g.push('B: corpi completi non montati (' + B.st + ')');
}
if (g.length) { console.log('❌ ROSSO riserva-1416' + (ROSSO ? ' [braccio rosso]' : '')); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ VERDE riserva-1416: corpi di riserva contati col motivo e scritti nel riepilogo; coi corpi completi «mai»');
