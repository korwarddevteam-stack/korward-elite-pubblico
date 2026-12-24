#!/usr/bin/env node
/* [giri 1825-1827] GUARDIANO testi-1825 — (A, 1825) il titolo vinto va nel diario anche senza toccare «Festeggia»: stagione chiusa al primo
   posto sul gestore vero (__CPM_CAREER.startNewSeason) → «Campioni di <lega>!». (B, 1826) cambiata maglia a stagione in corso, il duello
   col rivale del club lasciato non ha verdetto alla W30 (storyChapter, capitoli gia' visti scartati uno a uno). (C, 1827) l'esito del girone
   di qualificazione nasce anche quando il girone lo chiude la tua ultima gara o la finestra scaduta: la riga (diaQual1827) e le due
   chiamate nel file. Rossi window.__CPM_NO_G1825 / __CPM_NO_G1826 / __CPM_NO_G1827. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const chiamate = (html.match(/diaQual1827\(p,_c440[nf],p\.cammino440\)/g) || []).length;
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1825 = 1; window.__CPM_NO_G1826 = 1; window.__CPM_NO_G1827 = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1200);
  /* B: il duello dopo il cambio di maglia (in rosso si cerca la stagione in cui la rosa ha un attaccante nuovo) */
  const B = await page.evaluate((rosso) => { const C = window.__CPM_CAREER, p0 = C.snapshot(); const out = [];
    for (let sn = 2; sn <= 9; sn++) { const seen = { ['riv1_S' + sn]: true }; let trovato = null;
      for (let k = 0; k < 60; k++) { const q = { ...p0, season: sn, week: 30, goals: 20, arcSeen: { ...seen }, seasonCarry: { season: sn, g: 5, a: 1, m: 10, lg: 5, spells: [] } };
        const ch = C.storyChapter(q); if (!ch || typeof ch !== 'object') break; if (/^riv3/.test(ch.key || '')) { trovato = ch.title + ' · ' + ch.body; break; } seen[ch.key] = true; }
      out.push({ sn, trovato }); }
    return out; }, rosso);
  /* C: la riga del girone chiuso */
  const C1 = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const x = { fatto: true, sT: p.season, tipo: 'Mondiale', nation: 'Germania', esito: { q: false, pos: 3, pt: 10 } };
    return (typeof diaQual1827 === 'function' ? diaQual1827({ ...p, diary: [] }, x, { ...x, fatto: false }) : []).map(d => d.headline + ' · ' + d.body); });
  /* A: stagione chiusa al primo posto, senza festa */
  await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const me = p.club.id;
    const st = (p.standings || []).map((r, i) => ({ ...r, played: 34, pts: (r.id === me || r.n === p.club.n) ? 90 : 40 + i, gf: 40, ga: 40 }));
    C.patch({ week: 38, standings: st, diary: [], titleCelebSeason: 0 }); });
  await sleep(1000); await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(2500);
  const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (p.diary || []).filter(x => /^Campioni di /.test(x.headline || '')).map(x => x.headline + ' · ' + x.body); });
  await page.close(); return { A, B, C1, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
const rB = R.B.find(x => x.trovato), vB = rB && V.B.find(x => x.sn === rB.sn);
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: A ${x.A[0] || 'nessuna riga'} | B ${(rB && x.B.find(y => y.sn === rB.sn).trovato) || 'nessun verdetto'} | C ${x.C1[0] || 'nessuna riga'} · errori ${x.err.length}`);
console.log(`chiamate di diaQual1827 nel file: ${chiamate}`);
if (!rB) dif.push('non giudicato B: nessuna stagione con un rivale nuovo in rosa');
if (V.A.length !== 1 || !/^Campioni di .*primo posto, \d+ punti sulla seconda/.test(V.A[0])) dif.push('verde A: manca la riga del titolo (o e\' doppia)');
if (R.A.length) dif.push('rosso A: il guardiano non vede');
if (vB && vB.trovato) dif.push('verde B: verdetto del duello con un rivale della rosa nuova');
if (!(V.C1.length === 1 && /^Germania fuori dal Mondiale · 3ª nel girone con 10 punti/.test(V.C1[0]))) dif.push('verde C: manca la riga del girone');
if (R.C1.length) dif.push('rosso C: il guardiano non vede');
if (chiamate !== 2) dif.push('C: le due strade che chiudono il girone non scrivono la riga');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1825'); process.exit(1); }
console.log('✅ testi-1825 VERDE (e il rosso torna al diario di prima)'); process.exit(0);
