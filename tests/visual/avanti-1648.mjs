#!/usr/bin/env node
/* [giro 1648 · PO-1875] GUARDIANO «Avanti › non va a capo nella rassegna di fine partita».
   Percorso del tester (giro 1646): a 360x640 col testo grande del gioco (+30%) il titolo della scheda 2 («2/4 · VOTO E GIOCATE»,
   su una riga e senza restringersi) schiacciava il tasto «Avanti ›», che andava su due righe («AVANTI» sopra, «›» sotto).
   Partita di soli highlight dal prompt vero (lib partita-166, seme 7304), rassegna aperta, testo grande acceso, schede 1-3 misurate a
   360x640 e 384x758: il testo di «Avanti» sta su UNA riga, il titolo della scheda non esce dal piede, niente scorrimento orizzontale.
   Rosso __CPM_NO_G1648 (dall'avvio): deve cadere a 360x640 sulla scheda 2. «Non giudicato» = rosso. Uso: node avanti-1648.mjs [--rosso] */
import { apriCarriera166, apriPrompt166, gioca166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const A = await apriCarriera166({ vp: { width: 360, height: 640 }, mobile: true, dsf: 1, init: ROSSO ? { __CPM_NO_G1648: 1 } : {}, nome: 'Collaudo Avanti' });
const righe = []; let tutte = true, giudicate = 0;
try {
  await apriPrompt166(A.page); const g = await gioca166(A.page, 'solo', { seme: 7304 }); await sleep(1500);
  if (!g.finita) throw new Error('partita non finita');
  await A.page.evaluate(() => { try { localStorage.setItem('cpm-testo-grande', '30'); } catch (e) {} if (typeof applicaTesto234 === 'function') applicaTesto234(30); });
  await sleep(800);
  for (const [w, h] of [[360, 640], [384, 758]]) {
    await A.page.setViewportSize({ width: w, height: h }); await sleep(700);
    for (const k of [0, 1, 2]) {
      await A.page.evaluate(k => { const d = document.querySelectorAll('[data-cpm="puntino200"]'); if (d[k]) d[k].click(); }, k); await sleep(700);
      const m = await A.page.evaluate(() => { const a = document.querySelector('[data-cpm="avanti200"]'), t = document.querySelector('[data-cpm="titolo200"]'), p = document.querySelector('[data-cpm="piede202"]'); if (!a || !t || !p) return null;
        const rg = document.createRange(); rg.selectNodeContents(a); const tops = new Set([...rg.getClientRects()].filter(r => r.width > 2).map(r => Math.round(r.top / 4)));
        const pr = p.getBoundingClientRect(), tr = t.getBoundingClientRect();
        return { righe: tops.size, titolo: t.innerText.replace(/\s+/g, ' '), dentro: tr.left >= pr.left - 1 && tr.right <= pr.right + 1, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
      const ok = !!m && m.righe === 1 && m.dentro && m.oriz <= 0; if (m) giudicate++; if (!ok) tutte = false;
      righe.push(`${w}x${h} scheda ${k + 1}: ${m ? `«Avanti» su ${m.righe} righe · titolo «${m.titolo}» ${m.dentro ? 'nel piede' : 'FUORI dal piede'} · oriz ${m.oriz}` : 'piede non trovato (non giudicato)'} ${ok ? '✓' : '✗'}`);
      if (process.env.CPM_FOTO && k === 1) await A.page.screenshot({ path: `out/avanti-1648-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
    }
  }
} catch (e) { righe.push('errore: ' + e.message); tutte = false; }
if (A.errs.length) { righe.push('errori: ' + A.errs.slice(0, 3).join(' | ')); tutte = false; }
await A.b.close(); A.srv.close();
righe.forEach(r => console.log(r));
if (giudicate < 6) tutte = false;
if (ROSSO) { const cade = giudicate >= 6 && !tutte; console.log(cade ? '[rosso] avanti-1648: CADE (come deve)' : '[rosso] avanti-1648: PASSA o non giudicato — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
console.log(`[verde] avanti-1648: ${tutte ? 'VERDE' : 'ROSSO'}`); process.exit(tutte ? 0 : 1);
