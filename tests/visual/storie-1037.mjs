#!/usr/bin/env node
/* [giro 1037 · PO-1233, Antonio 16/12 «Sta roba e' nascosta, me ne sono accorto per caso»] GUARDIANO storie-1037.
   Le storie della Home (la saga a puntate, il capitolo dell'eta') stavano in fondo, chiuse in fisarmonica. Ora, quando ci sono,
   salgono nel blocco «Da decidere» in cima: aperte, col segno «Nuova storia», con i tasti di scelta visibili e il titolo della saga NON
   ripetuto dentro la card. Gioco vero (?cpmtest=1, 412 px): salvataggio con saga «La corsa al capocannoniere» attiva (puntata 1).
   Verde: la storia sta in [data-cpm=scelte199], c'e' il segno, i due tasti si vedono, il titolo compare 1 volta nella card, e la
   card sta SOPRA il tasto principale della Home. Rosso (__CPM_NO_G1037 / CPM_PROVA_ROSSO=1): niente di tutto questo → DEVE essere bocciato.
   Foto prima/dopo del blocco: docs/collaudo-grafico/g1037/. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node storie-1037.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const FOTO = new URL('../../docs/collaudo-grafico/g1037/', import.meta.url).pathname; fs.mkdirSync(FOTO, { recursive: true });
const CLUB = { id: 'liv', n: 'FC Merseyside', a: 'MER', p: 80, c: '#dc2626', c2: '#f5f5f5', nat: '🏴', lg: 'Premier Division' };
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 };
function salva() { const s = 78;
  return { name: 'Guardiano Storie', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 21, weekLived: false, age: 19, ovr: s, tutorialDone: true, position: 'ATT',
    club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
    form: 70, morale: 70, fatigue: 10, coachTrust: 70, teamChemistry: 60, popularity: 40, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matchHistory: [], matches: 20, goals: 9, assists: 2, bankBalance: 80000,
    history: [], worldMemory: [], rival: null, totalMatches: 40, totalGoals: 15, log: [], diary: [], sagas: {}, serial: { k: 'bomber', ep: 0, s: 3, w: 3, ch: [], club: 'liv' }, ...AP }; }
async function misura(rosso, foto) {
  const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
  try {
    const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
    const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([pl, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1037 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [salva(), rosso]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 });
    await sleep(1200);
    try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(900);
    await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.goTab('dashboard'); } catch (e) {} });
    await sleep(1500);
    const r = await page.evaluate(() => {
      const top = document.querySelector('[data-cpm="scelte199"]');
      const inTop = !!(top && top.querySelector('[data-cpm="scelta199-serie"]'));
      const nuova = !!(top && top.querySelector('[data-cpm="nuova1037"]'));
      const sel = document.querySelector('[data-cpm="scelta199-serie"]');
      const testo = sel ? sel.innerText : document.body.innerText;
      const tasti = /Punto al titolo di capocannoniere/.test(testo) && /Penso solo alla squadra/.test(testo);
      const volte = (testo.match(/La corsa al capocannoniere/gi) || []).length;
      const tuttaPagina = (document.body.innerText.match(/La corsa al capocannoniere/gi) || []).length;
      const cta = [...document.querySelectorAll('button')].find(b => /Avvia|Vivi la Settimana|Gioca|Prossima/i.test(b.innerText || ''));
      const sopra = !!(top && cta && (top.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING));
      return { inTop, nuova, tasti, volte, tuttaPagina, sopra };
    });
    if (foto) { const el = await page.$('[data-cpm="scelte199"]') || await page.$('[data-cpm="scelta199-serie"]'); try { await page.evaluate(() => { const c = document.querySelector('.cpm-scroll'); if (c) c.scrollTop = 0; }); } catch (e) {}
      await page.screenshot({ path: FOTO + foto + '.png' }); }
    r.errori = errors.length; return r;
  } finally { await br.close(); srv.close(); }
}
const rosso = process.env.CPM_PROVA_ROSSO === '1' || process.env.__CPM_NO_G1037 === '1';
const r = await misura(rosso, process.env.CPM_FOTO || '');
const ok = r.inTop && r.nuova && r.tasti && r.volte <= 1 && r.sopra && r.errori === 0;
console.log(`storie-1037 ${rosso ? '[ROSSO]' : '[verde]'}: nel-blocco-Da-decidere=${r.inTop} segno-Nuova=${r.nuova} tasti-visibili=${r.tasti} titolo-ripetuto-nella-card=${r.volte} sopra-il-tasto-principale=${r.sopra} errori=${r.errori} => ${ok ? 'OK' : 'NO'}`);
process.exit(rosso ? (ok ? 1 : 0) : (ok ? 0 : 1));
