#!/usr/bin/env node
/* [giri 2388-2390 · PO-2615..2617] GUARDIANO «fine stagione senza tocchi inutili». Salvataggio vero, fine st. 3 (nessun podio per l'eroe):
   A  galà (2388): il tasto principale è «Chi ha vinto, in breve»; un tocco mostra TUTTI i vincitori in un foglio, un altro porta ai premi;
      le buste una per una e «Salta» restano; tutto a schermo a 384x758 e a 360x640 col testo +30%
   B  apertura (2389): tornati dal ritiro, dalla scelta della maglia e dalla serata la finestra riprende da sola dal passo dopo
   C  titolo del bilancio (2390): mai «Stagione completata», e dice il vero (tabella di casi)
   Rosso (--rosso: __CPM_NO_G2388/2389/2390): A, B e C devono cadere tutti e tre. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'); const S = fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), err = [];
async function giro(w, h, t, lungo) {
  const page = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; if (r) for (const n of [2388, 2389, 2390]) window['__CPM_NO_G' + n] = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('__i', '1'); } }, [S, ROSSO, t]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tasto = async (src, ms = 25000) => { try { const hd = await page.waitForFunction(s => { const R = new RegExp(s, 'i'); return [...document.querySelectorAll('button')].reverse().find(x => R.test((x.innerText || '').replace(/\s+/g, ' ')) && x.offsetParent !== null && !x.disabled) || null; }, src, { timeout: ms }); await hd.evaluate(x => x.click()); await sleep(450); return true; } catch (e) { return false; } };
  const R = {};
  await tasto('continua', 90000); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await tasto('chiudi la stagione');
  await page.waitForSelector('[data-cpm="gala51"]', { timeout: 30000 }); await sleep(500);
  const mis = () => page.evaluate(() => { const F = document.querySelector('[data-cpm="gala51-fascia"]'); if (!F) return null; const r = F.getBoundingClientRect(); return { q: [...F.querySelectorAll('button')].map(x => x.innerText.trim()), righe: [...F.querySelectorAll('[data-riga2388]')].map(x => x.innerText.replace(/\s+/g, ' ')), dentro: r.top >= 0 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 }; });
  R.g0 = await mis(); R.breve = await tasto('chi ha vinto', 2500); R.g1 = await mis(); if (R.breve) await tasto('vai ai tuoi numeri', 4000); else await tasto('salta il gal');
  R.premi = await page.evaluate(() => !document.querySelector('[data-cpm="gala51"]') && /Premi della stagione/i.test(document.body.innerText));
  if (lungo) {
    await tasto('vai al bilancio'); await page.waitForFunction(() => /BILANCIO/i.test(document.body.innerText), null, { timeout: 20000 }); await sleep(400);
    R.titolo = await page.evaluate(() => (document.body.innerText.match(/^"[^"\n]+"$/m) || [''])[0]);
    R.casi = await page.evaluate(() => { const H = (g, a, pos, x) => getSeasonHeadline(g, a, pos, false, !!x.retro, { season: 3, n: 18, pos, matches: 30, storico: [{ season: 1, goals: 7 }, { season: 1, goals: 2 }, { season: 2, goals: 7 }, { season: 3, goals: 50 }], ...x });
      return { record: H(10, 1, 6, {}), pari: H(9, 0, 6, {}), doppia: H(12, 0, 6, { storico: [{ season: 1, goals: 14 }] }), insieme: H(6, 5, 6, {}), salvi: H(2, 1, 13, { salvi: true }), poco: H(0, 0, 9, { matches: 4 }), alta: H(2, 1, 6, {}), bassa: H(2, 1, 11, {}), quarto: H(2, 1, 3, {}) }; });
    await tasto('inizia (la )?stagione', 30000); await sleep(2500);
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await tasto('boutique', 2500);
    const passo = () => page.evaluate(() => { const m = document.body.innerText.match(/Passo (\d) di (\d)[^\n]*/); return m ? m[0] : /Tutto pronto!/.test(document.body.innerText) ? 'pronto' : null; });
    const aspetta = async (n) => { for (let i = 0; i < 14; i++) { const p = await passo(); if (p) return p; await sleep(250); } if (n) { await tasto('avvia stagione|vivi la settimana', 4000); } return null; };
    await tasto('avvia stagione'); await tasto('vacanza'); await tasto('parti per il ritiro'); for (let i = 0; i < 4; i++) await tasto('^avanti|vai al finale', 5000); await tasto('cura ogni dettaglio', 6000);
    R.dopoRitiro = await aspetta(true); /* [giro 3087] il Presidente fa tre domande: si risponde a tutte, l'ultimo tasto è «Grazie, Presidente» */
    R.colloquio = 0; for (; R.colloquio < 8; R.colloquio++) { const t = page.locator('[data-pres3087]').first(); try { await t.waitFor({ state: 'visible', timeout: R.colloquio ? 2500 : 15000 }); await t.click({ timeout: 4000 }); } catch (e) { break; } await sleep(350); }
    await tasto('benvenuti ai nuovi|avanti tutta'); await tasto('basso profilo'); await tasto('👕 scegli');
    R.maglia = await page.evaluate(() => { const q = [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled && /^#?\d{1,2}$/.test((x.innerText || '').trim())); const x = q[q.length - 1]; if (x) x.click(); return x ? x.innerText.trim() : null; }); await sleep(500); await tasto('conferma', 1500);
    R.dopoMaglia = await aspetta(true); await tasto('vai allo stadio'); await tasto('^salta$'); R.dopoSerata = await aspetta(false);
  }
  await page.close(); return R;
}
const [X, Y] = await Promise.all([giro(384, 758, '', true), giro(360, 640, '30', false)]); await b.close(); srv.close();
const gala = R => !!R.breve && /in breve/i.test(R.g0.q[0]) && R.g0.q.some(x => /una per una/i.test(x)) && R.g0.q.some(x => /salta/i.test(x)) && R.g0.dentro && R.g1.righe.length === 5 && R.g1.dentro && R.premi;
const A = gala(X) && gala(Y), B = /Passo 3/.test(X.dopoRitiro || '') && /Passo 7/.test(X.dopoMaglia || '') && /Passo 8/.test(X.dopoSerata || '') && !!X.maglia;
const c = X.casi, C = !!X.titolo && !/completata/.test(X.titolo) && /Mai così tanti gol: 10/.test(c.record) && !/Mai/.test(c.pari) && /doppia cifra: 12/.test(c.doppia) && /6 gol e 5 assist/.test(c.insieme) && /soffio/.test(c.salvi) && /Poco spazio/.test(c.poco) && /parte alta/.test(c.alta) && /fondo/.test(c.bassa) && /alto livello/.test(c.quarto);
for (const [n, R] of [['384', X], ['360/+30%', Y]]) console.log(`galà ${n}: ${JSON.stringify(R.g0)} → ${JSON.stringify(R.g1)} · premi ${R.premi}`);
console.log(`apertura: dopo ritiro «${X.dopoRitiro}» · maglia ${X.maglia} «${X.dopoMaglia}» · serata «${X.dopoSerata}»\ntitolo ${X.titolo} · ${JSON.stringify(c)}`); if (err.length) console.log('errori: ' + err.slice(0, 3).join(' | '));
console.log(`A galà breve ${A ? '✓' : '✗'} · B apertura riprende ${B ? '✓' : '✗'} · C titolo ${C ? '✓' : '✗'}`);
if (ROSSO) { const cade = !A && !B && !C && !err.length; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = A && B && C && !err.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
