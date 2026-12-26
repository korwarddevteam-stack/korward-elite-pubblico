#!/usr/bin/env node
/* [giro 2888 · PO-3115] GUARDIANO: il rilancio del giornalista non si ripete. Il collaudo di due stagioni sentiva «Risposta da manuale. Ma tu,
   personalmente…» 3 volte e «E la classifica?…» 2 volte: i rami settimana (sett1555) e «qualificato» di rilancio24 sceglievano senza la protezione del
   diario (giro 1982) e nessun ramo ricordava i rilanci gia' usciti. Ora ogni ramo passa da scegli2888 con la memoria player.rilMem2888 (ultimi 12).
   Prova: 90 rilanci di fila per ramo, con la memoria tenuta come fa il gioco; nessun testo uguale a uno dei 5 precedenti (qualificato: al precedente);
   nel ramo settimana una risposta gia' nel diario non esce. Rosso: CPM_ROSSO_2888=1 → __CPM_NO_G2888 → DEVE uscire 1. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO_2888 === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
let out = null;
try {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
  await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2888 = 1; }, ROSSO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof rilancio24 === 'function' && typeof scegli2888 === 'function', null, { timeout: 60000 });
  out = await page.evaluate(() => {
    const tones = ['diretto', 'diplomatico', 'umile'];
    const corsa = (nome, es, sett, finestra, recenti, unTono) => {
      let mem = [], ult = [], rip = 0, tot = 0, nuove = 0, usate = new Set(), diario = 0;
      for (let i = 0; i < 90; i++) {
        const tone = unTono || tones[(i * 7 + (i >> 2)) % 3];
        const x = rilancio24(tone, 'Q' + (i * 13 % 17) + '|' + (1 + (i >> 5)) + '|' + i, es, sett, recenti || [], mem);
        if (x.h2888 != null) mem = [...mem, x.h2888].slice(-12);
        tot++; if (ult.slice(-finestra).includes(x.q)) rip++; ult.push(x.q); usate.add(x.q);
        if (recenti && recenti.some(l => (x.a || []).some(a => a && a.txt && l.indexOf(String(a.txt).slice(0, 40)) >= 0))) diario++;
      }
      return { nome, tot, rip, diverse: usate.size, diario };
    };
    const OGGI = /\boggi\b|stasera|partita di oggi|novanta minuti|in campo oggi|questa partita/i;
    const vietata = RILANCIO24.diretto.find(r => !r.n2888 && !OGGI.test(r.q + ' ' + r.a.map(x => x.txt).join(' ')));
    const recenti = ['🎙️ [x] ' + vietata.a[0].txt];
    // il ramo settimana col diario: la domanda vietata non esce (provata col solo tono diretto)
    let vietataUscita = 0;
    for (let i = 0; i < 200; i++) { const x = rilancio24('diretto', 'S' + i, null, true, recenti, []); if (x.q === vietata.q) vietataUscita++; }
    return {
      generale: corsa('generale', { lega: true }, false, 5),
      settimana: corsa('settimana', null, true, 5),
      qualificato: corsa('qualificato', { turno: 'qualificato' }, false, 1, null, 'diretto'),
      vietataUscita, nuove: Object.values(RILANCIO24).flat().filter(r => r.n2888).length
    };
  });
  if (errs.length) out.errs = errs;
} finally { await browser.close(); srv.close(); }
console.log(JSON.stringify(out));
const f = [];
for (const k of ['generale', 'settimana', 'qualificato']) if (out[k].rip) f.push(k + ': ' + out[k].rip + ' ripetizioni su ' + out[k].tot + ' (diverse ' + out[k].diverse + ')');
if (out.vietataUscita) f.push('settimana: il rilancio con risposta gia\' nel diario esce ' + out.vietataUscita + ' volte su 200');
if (out.nuove < 6) f.push('voci nuove n2888 mancanti: ' + out.nuove);
if (out.errs) f.push('errori di pagina: ' + out.errs[0]);
console.log(f.length ? '✗ ' + f.join(' · ') : '✓ domande-2888 verde');
process.exit(f.length ? 1 : 0);
