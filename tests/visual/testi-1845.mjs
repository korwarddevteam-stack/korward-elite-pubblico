#!/usr/bin/env node
/* [giri 1845-1848] GUARDIANO testi-1845 — carriere da veterano (30 anni → ritiro).
   (A, 1845) nella stagione d'addio la saga «Il contratto» (rinnovo) non parte: innesco vero su tutte le settimane 8-26.
   (B, 1846) se l'erede che il club presenta e' gia' il tuo allievo, il capitolo e' «Il nuovo te», non «L'esordio del tuo erede».
   (C, 1847) un ragazzo da crescere alla volta: con l'allievo in corso/appena chiuso non parte «Il ragazzo» (erede), e con «Il ragazzo»
   vivo la serie dell'allievo non parte.
   (D, 1848) premio alla carriera e festa del paese, annunciati a meta' stagione, nel diario restano annunci (non «Festa in piazza per il tuo addio»).
   Rossi window.__CPM_NO_G1845 / 1846 / 1847 / 1848. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { for (const n of [1845, 1846, 1847, 1848]) window['__CPM_NO_G' + n] = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, typeof S[k] === 'string' ? S[k] : JSON.stringify(S[k])); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(800);
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), sn = p.season || 1;
    /* A */
    const qa = { ...p, age: 35, retireAnnounced: sn, loan: null, renewalSeason: 0, contract: { ...(p.contract || {}), expiresAtSeason: sn } };
    let A = 0, Aerr = null; for (let w = 8; w <= 26; w++) { const t = C.sagaTrig1845('rinnovo', { ...qa, week: w }); if (typeof t === 'string') Aerr = t; else if (t) A++; }
    /* C: «Il ragazzo» con l'allievo appena chiuso / in corso; la serie con «Il ragazzo» vivo */
    let Cr = 0, Cerr = null, Cprova = 0; for (let s = 2; s <= 40; s++) for (let w = 4; w <= 20; w++) {
      const base = { ...p, age: 30, season: s, week: w };
      const t0 = C.sagaTrig1845('erede', base); if (typeof t0 === 'string') Cerr = t0; if (!t0) continue; Cprova++;
      const t1 = C.sagaTrig1845('erede', { ...base, serialDone: { ...(p.serialDone || {}), giovane: s } });
      const t2 = C.sagaTrig1845('erede', { ...base, serial: { k: 'giovane', s, ep: 1, club: (p.club && p.club.id) || '' } }); if (t1 || t2) Cr++; }
    const qc = { ...p, age: 30, season: Math.max(3, sn), week: 10, ovr: 80, totalMatches: 150, serialDone: {} };
    const Cs0 = C.serialCan1847('giovane', qc), Cs1 = C.serialCan1847('giovane', { ...qc, sagas: { ...(p.sagas || {}), erede: { s: qc.season, st: 1, w: 6, d: { yg: 'X' } } } });
    /* B: il capitolo dell'erede con l'allievo gia' cresciuto */
    let B = null, Bprova = 0; for (let s = sn; s <= sn + 30 && !B; s++) for (let w = 1; w <= 38; w++) {
      const q = { ...p, age: 34, season: s, week: w, onceSeen: {}, onceSeenSeason: 0, playerAwards: {}, popularity: 40, serialDone: { giovane: s - 1 } };
      const o = C.once1846(q); if (o && o.k === 'erede') { Bprova++; B = o; break; } }
    /* D */
    const qd = { ...p, retireAnnounced: sn, week: 12, worldSeen: null, diary: [] };
    let D = [], seen = []; for (let w = 12; w <= 36 && D.length < 2; w++) { const q = { ...qd, week: w, worldSeen: { s: sn, w: w - 3, k: seen } }; const x = C.worldTouch709(q); if (!x || typeof x === 'string') continue; seen.push(x.k); if (!/^addio(Premio|Paese)$/.test(x.k)) continue; const f = x.fx(q); const u = f.diary[f.diary.length - 1]; D.push({ k: x.k, b: u.body }); }
    return { A, Aerr, Cr, Cerr, Cprova, Cs0, Cs1, B, D }; });
  await page.close(); return { ...r, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: A rinnovo nell'addio ${x.A} sett. | B ${x.B ? x.B.t : 'nessun capitolo'} | C ragazzo con allievo ${x.Cr}/${x.Cprova}, serie con ragazzo vivo ${x.Cs1} (senza ${x.Cs0}) | D ${x.D.map(d => d.k + ': ' + d.b.slice(0, 60)).join(' / ')}`);
if (V.Aerr || V.Cerr) dif.push('errore innesco ' + (V.Aerr || V.Cerr));
if (V.A) dif.push('verde A: «Il contratto» parte nella stagione d\'addio'); if (!R.A) dif.push('rosso A (non giudicato): neanche prima partiva');
if (!V.B) dif.push('non giudicato B: nessun capitolo dell\'erede trovato'); else if (V.B.t !== 'Il nuovo te') dif.push('verde B: capitolo «' + V.B.t + '»');
if (R.B && R.B.t === 'Il nuovo te') dif.push('rosso B: il guardiano non vede');
if (!V.Cprova) dif.push('non giudicato C: «Il ragazzo» non parte mai'); if (V.Cr) dif.push('verde C: «Il ragazzo» insieme all\'allievo'); if (!R.Cr) dif.push('rosso C: il guardiano non vede');
if (V.Cs0 !== true) dif.push('non giudicato C: la serie dell\'allievo non parte neanche senza saga'); if (V.Cs1) dif.push('verde C: allievo con «Il ragazzo» vivo'); if (!R.Cs1) dif.push('rosso C2: il guardiano non vede');
if (V.D.length < 2) dif.push('non giudicato D: premio/festa non arrivano'); if (V.D.some(d => /primo nella storia|Festa in piazza per il tuo addio/.test(d.b))) dif.push('verde D: il diario dà per fatti premio e festa');
if (!R.D.some(d => /Festa in piazza per il tuo addio/.test(d.b))) dif.push('rosso D: il guardiano non vede');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1845'); process.exit(1); }
console.log('✅ testi-1845 VERDE (e il rosso torna ai testi di prima)'); process.exit(0);
