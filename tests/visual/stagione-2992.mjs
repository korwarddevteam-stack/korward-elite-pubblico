#!/usr/bin/env node
/* [giro 2992 · PO-3219] LA FINE STAGIONE IN UNA SCHERMATA. Carriera vera (fixture a fine stagione 3) col filo acceso: dal tasto «Chiudi la
   stagione» si deve arrivare alla sintesi con UN tocco quando l'eroe non e' su nessun podio (prima erano quattro), e in un tocco solo si va alla
   stagione dopo. La sintesi sta nello schermo (384x758, 360x640, anche col testo grande): niente fuori dai bordi, niente testo tagliato, tasto principale
   intero. Premi (buste comprese, PO-199) e dettagli restano a un tocco e si chiudono anche con Indietro. Con un podio la serata c'e' ancora, poi la sintesi.
   Rosso: --rosso accende __CPM_NO_G2992 e il primo tocco deve portare al gala'. OUT=cartella per le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), OUT = process.env.OUT || 'out/stagione-2992'; fs.mkdirSync(OUT, { recursive: true });
const st0 = JSON.parse(fs.readFileSync('./fixtures/save-1533-fine-st3.json', 'utf8')), err = []; const ok = (c, m) => { console.log((c ? '  ok  ' : '  NO  ') + m); if (!c) err.push(m); };
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function apri(W, H, testo) {
  const cx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: process.env.OUT ? 2 : 1 }), p = await cx.newPage();
  await installCdnRoutes(p); p.on('pageerror', e => ok(false, 'errore di pagina: ' + e.message.slice(0, 160)));
  await p.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; window.__CPM_G2794 = true; if (r) window.__CPM_NO_G2992 = 1;
    if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); if (t) localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st0), ROSSO, testo]);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /CONTINUA/i.test(x.innerText)), null, { timeout: 90000 }); await sleep(600);
  await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /CONTINUA/i.test(x.innerText)).click());
  await p.waitForFunction(() => !!(window.__CPM_CAREER && window.__CPM_CAREER.snapshot), null, { timeout: 60000 }); await sleep(2500); return { p, cx };
}
const tocca = (p, re) => p.evaluate(r => { const x = [...document.querySelectorAll('button')].filter(y => { const q = y.getBoundingClientRect(); return q.width > 20 && q.height > 15 && !y.disabled; }).reverse().find(y => new RegExp(r, 'i').test(y.innerText)); if (x) x.click(); return !!x; }, re);
const c = (p, s) => p.evaluate(q => !!document.querySelector(`[data-cpm="${q}"]`), s);
const foto = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });
/* misura della sintesi: bordi, tagli, tasto, sovrapposizioni in verticale */
const misura = (p) => p.evaluate(() => { const S = document.querySelector('[data-cpm="stagione2992"]'); if (!S) return null; const W = innerWidth, H = innerHeight, fuori = [], tagli = [];
  for (const e of S.querySelectorAll('[data-cpm]')) { const r = e.getBoundingClientRect(); if (!r.width) continue; if (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1) fuori.push(e.dataset.cpm); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') tagli.push(e.dataset.cpm); }
  const b = S.querySelector('[data-cpm="s2992-via"]').getBoundingClientRect(), t = S.querySelector('[data-cpm="s2992-tutto"]').getBoundingClientRect(), R = [...S.querySelectorAll('[data-cpm^="s2992-r-"]')], u = R[R.length - 1].getBoundingClientRect();
  const m = S.querySelector('[data-cpm="s2992-titolo"]').getBoundingClientRect(), g = S.querySelector('[data-cpm="s2992-gol"]').getBoundingClientRect();
  return { liv: S.dataset.liv, tono: S.dataset.tono, fuori, tagli, tasto: Math.round(H - b.bottom), hTasto: Math.round(b.height), sopra: u.bottom > t.top + 1, accavalla: (m.height > 0 && m.bottom > g.top + 1) || S.querySelector('[data-cpm="s2992-media"]').getBoundingClientRect().top - 14 < S.querySelector('[data-cpm="s2992-posto"] > span:last-child').getBoundingClientRect().bottom, vuoto: Math.round(t.top - u.bottom), testo: S.innerText.replace(/\s+/g, ' '), emoji: /[\u{1F300}-\u{1FAFF}\u26BD\u2705\u274C]/u.test(S.innerText) }; });
const giudica = (m, n) => { ok(m && !m.fuori.length && !m.tagli.length, `${n}: tutto dentro lo schermo ${m ? [...m.fuori, ...m.tagli].join(',') : ''}`); ok(m && m.tasto >= 0 && m.hTasto >= 50 && !m.sopra && !m.accavalla, `${n}: tasto intero, niente accavallato (livello ${m && m.liv}, aria ${m && m.vuoto} px)`); ok(m && !m.emoji, `${n}: niente emoji`); };
try {
  const { p, cx } = await apri(384, 758, false);
  ok(await tocca(p, 'chiudi la stagione'), 'tasto «Chiudi la stagione»'); await p.waitForFunction(() => document.querySelector('[data-cpm="stagione2992"],[data-cpm="gala51"]'), null, { timeout: 30000 }).catch(() => {}); await sleep(1800);
  ok(await c(p, 'stagione2992'), 'un tocco e c\'e\' la sintesi (nessun podio per l\'eroe)');
  if (!ROSSO) {
    const m = await misura(p); giudica(m, '384x758'); const s = await p.evaluate(() => window.__CPM_CAREER.snapshot());
    console.log('      ' + m.testo.slice(0, 420)); await foto(p, 'sintesi-384');
    ok(m.testo.includes(`${s.goals} Gol`) && m.testo.includes(`${s.assists} Assist`) && m.testo.includes(`${s.matches} Presenze`), 'gol, assist e presenze sono quelli della carriera');
    await tocca(p, 'la notte dei premi'); await sleep(1500); ok(await c(p, 'gala51'), 'premi: si apre la serata'); ok(await p.evaluate(() => [...document.querySelectorAll('button')].some(x => /apri le buste una per una/i.test(x.innerText))), 'le buste una per una ci sono (PO-199)');
    await tocca(p, 'in breve'); await sleep(700); await tocca(p, 'vai ai tuoi numeri'); await sleep(900); ok(await c(p, 's2992-premi') && !(await c(p, 'gala51')), 'dopo la serata restano i podi'); await foto(p, 'premi-384');
    const ind = await p.evaluate(() => window.__CPM_BACK_APP && window.__CPM_BACK_APP()); await sleep(500); ok(ind === 'handled' && !(await c(p, 's2992-premi')) && await c(p, 'stagione2992'), 'Indietro dai premi torna alla sintesi (' + ind + ')');
    await tocca(p, 'tutti i dettagli'); await sleep(900); ok(await c(p, 's2992-dettagli') && !(await c(p, 'finestagione-v2')) && !(await c(p, 'fine155-piede')), 'dettagli: il bilancio di prima, senza ripetere la testata'); await foto(p, 'dettagli-384');
    ok(await p.evaluate(() => { const d = document.querySelector('[data-cpm="s2992-dettagli"]'); return /presidente/i.test(d.innerText) && /classifica finale/i.test(d.innerText) && /obiettivi/i.test(d.innerText); }), 'dentro ci sono presidente, obiettivi e classifica');
    await tocca(p, 'torna alla stagione'); await sleep(900); await p.waitForFunction(() => { const x = document.querySelector('[data-cpm="s2992-via"]'); return x && !x.disabled; }, null, { timeout: 15000 }).catch(() => {});
    await tocca(p, 'inizia la stagione'); await sleep(2500); const s2 = await p.evaluate(() => window.__CPM_CAREER.snapshot()); ok(s2.season === s.season + 1 && !(await c(p, 'stagione2992')), `si riparte: stagione ${s2.season}`); await cx.close();
    for (const [W, H, t] of [[360, 640, false], [384, 758, true], [360, 640, true]]) { const { p, cx } = await apri(W, H, t); await tocca(p, 'chiudi la stagione'); await sleep(2600); const n = `${W}x${H}${t ? ' testo grande' : ''}`; giudica(await misura(p), n); await foto(p, 'sintesi-' + n.replace(/ /g, '-')); await cx.close(); }
    /* col podio: la serata resta, poi la sintesi con il premio in oro; e il caso «campioni» */
    { const { p, cx } = await apri(384, 758, false); await p.evaluate(() => { window.__CPM_CAREER.apriFine302(); }); await sleep(900); await p.evaluate(() => window.__CPM_CAREER.apriGala()); await sleep(1500); ok(await c(p, 'gala51'), 'col podio la serata si apre da sola');
      await tocca(p, 'salta il gal'); await sleep(1500); ok(await c(p, 'stagione2992'), 'finita la serata si va dritti alla sintesi'); await cx.close(); }
  }
} finally { await b.close(); srv.close(); }
if (ROSSO) { console.log(err.length ? 'ROSSO SEPARA: senza il giro si passa dal gala\'' : 'IL ROSSO NON SEPARA'); process.exit(err.length ? 0 : 1); }
console.log(err.length ? 'ROSSO: ' + err.join(' | ') : 'VERDE'); process.exit(err.length ? 1 : 0);
