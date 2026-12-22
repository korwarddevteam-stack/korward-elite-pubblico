#!/usr/bin/env node
/* [giro 1250 · PO-1477] GUARDIANO: LA MISURA SI ACCENDE DALLE OPZIONI (Misura1250, src/19). Dall'app di Google Play non si scrive un
   indirizzo, quindi ?misura=1 non basta.
   verde: carriera di prova a 412x915, Opzioni › card «📊 Misura» col suo interruttore; un tocco accende la misura SUBITO (tasto «📊» in
          basso a sinistra entro 4 s, chiave cpm-misura1075 = '1'); un avvio di partita (testimone __CPM_ATT703V con tocco e fine, e i
          pezzi _w720 nel registro __CPM_W720) compare nel riepilogo come «avvio partita 1: attesa 3.0 s · dopo il tocco: formazione 0.8
          · prima del tocco: panchina 0.3»; un secondo tocco la spegne (tasto via, chiave tolta); nessun errore di pagina.
   rosso (CPM_PROVA_ROSSO=1 → window.__CPM_NO_G1250M): niente card e niente conteggio degli avvii, il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node misura-1250.mjs */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apri, opzioni } from './misura-234.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const { page, cdp, errs } = await apri(b, port, 412, { h: 915, flags: ROSSO ? ['__CPM_NO_G1250M'] : [] });
const op = await opzioni(page, cdp);
const tocca = () => page.evaluate(() => { const t = document.querySelector('[data-cpm="misura1250-tasto"]'); if (!t) return false; t.scrollIntoView({ block: 'center' }); t.click(); return true; });
const card = await tocca();
let acceso = false; for (let i = 0; i < 8 && card; i++) { await sleep(500); if (await page.$('#m1075b')) { acceso = true; break; } }
const chiave = await page.evaluate(() => localStorage.getItem('cpm-misura1075'));
await page.evaluate(() => { const n = performance.now(); const W = window.__CPM_W720; if (W && W.log) W.log.push(['panchina', 300, Math.round(n - 5000)], ['formazione', 800, Math.round(n - 2000)]);
  window.__CPM_ATT703V = { clic: n - 3000, disegnata: n - 2900, tolta: n }; });
await sleep(1500);
const testo = await page.evaluate(() => { const M = window.__CPM_M1075; return M && M.testo ? M.testo() : ''; });
const riga = (testo.split('\n').find(l => l.startsWith('avvio partita 1:')) || '');
const okRiga = /attesa 3\.0 s · dopo il tocco: formazione 0\.8 · prima del tocco: panchina 0\.3/.test(riga);
const spento = card && await tocca(); await sleep(800);
const via = !(await page.$('#m1075b')) && (await page.evaluate(() => localStorage.getItem('cpm-misura1075'))) === null;
await b.close(); srv.close();
console.log(`opzioni ${op.aperta} · card ${card} · acceso ${acceso} · chiave ${chiave} · riga «${riga}» · spento ${!!spento && via}${errs.length ? ' · ERR ' + errs.join(' | ') : ''}`);
const ok = op.aperta && card && acceso && chiave === '1' && okRiga && spento && via && !errs.length;
if (ROSSO) { if (!ok) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza la card la misura non si accende dalle Opzioni'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
