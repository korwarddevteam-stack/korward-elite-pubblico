#!/usr/bin/env node
/* [giri 1831-1833] GUARDIANO testi-1831 — (A, 1831) l'esonero vero dalla Home (tasto della card «Esonero»): col mister nuovo non arriva
   «Il mister: cambio di clima · Qualcosa si è raffreddato» (stanceShift del giorno dopo). (B, 1832) il secondo patto mantenuto con la
   stessa curva non dice di nuovo «Da oggi il tuo nome è nei cori» (pattoApplica872). (C, 1833) dopo lo scontro nello spogliatoio, il
   perdente col quale il legame e' alto non «ti saluta più come prima» (amico1833 + la frase in src/18).
   Rossi window.__CPM_NO_G1831 / __CPM_NO_G1832 / __CPM_NO_G1833. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const s18 = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const statico = (s18.match(/amico1833\(p,L\)\?/g) || []).length === 1;
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1831 = 1; window.__CPM_NO_G1832 = 1; window.__CPM_NO_G1833 = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1000);
  /* B e C: le funzioni vere */
  const BC = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), cn = p.club.n, cid = p.club.id || p.club.n, sn = p.season || 1;
    const prima = { season: sn, week: 3, type: 'story', headline: 'Patto mantenuto con la curva', body: `Il capo te l'aveva chiesto e tu l'hai fatto: sei rimasto fino all'ultima giornata. Da oggi il tuo nome è nei cori della curva di ${cn}.` };
    const q = { ...p, diary: [...(p.diary || []), prima], patto872: { k: 'curva', r: 'si', stato: 'attivo', cid, s: sn, cn, capo: 'il capo' } };
    const o = pattoApplica872(q); const ult = o && o.diary && o.diary[o.diary.length - 1];
    const nome = ((p.teammates || [])[0] || {}).name; const tm = (p.teammates || []).map((t, i) => i === 0 ? { ...t, bond: 72 } : t);
    return { B: ult && ult.body, C: amico1833({ ...p, teammates: tm }, nome), nome }; });
  /* A: esonero vero, dalla card della Home */
  await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), sn = p.season || 1, cid = p.club.id || p.club.n;
    const mh = (p.matchHistory || []).filter(m => m && m.season !== sn); for (let w = 8; w <= 14; w++) mh.push({ season: sn, week: w, won: false, drew: false, goals: 0, rating: 5.6, opp: 'X' });
    const st = (p.standings || []).map(t => ({ ...t, pts: (t.id === cid || t.n === p.club.n) ? 0 : 20 + (t.pts || 0) }));
    C.patch({ week: 15, matchHistory: mh, standings: st, coachTrust: 70, newCoachExam: null, coachSackSeason: 0 }); });
  await sleep(800); await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); C.patch({ stanceSeen: { ...window.__CPM_ONDA7.deriveStances(p), mister: 'neutro' } }); });
  await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} await sleep(600);
  let clic = false; for (const t of ['Conosci il nuovo mister', 'Il nuovo corso comincia']) { try { await page.getByText(t, { exact: false }).first().click({ timeout: 4000 }); clic = true; break; } catch (e) {} }
  await sleep(1200);
  const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const s = window.__CPM_ONDA7.stanceShift(p); return { coach: p.coach && p.coach.name, trust: p.coachTrust, sack: p.coachSackSeason, ss: s ? s.who + ':' + s.to : null }; });
  await page.close(); return { A: { ...A, clic }, ...BC, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: A esonero ${x.A.clic ? 'fatto' : 'non fatto'} (mister ${x.A.coach}, fiducia ${x.A.trust}) → cambio di clima ${x.A.ss || 'nessuno'} | B ${(x.B || '').slice(-78)} | C ${x.nome} con legame 72: ${x.C ? 'amico' : 'non ti saluta'} · errori ${x.err.length}`);
if (!V.A.clic || V.A.trust !== 48) dif.push('non giudicato A: l\'esonero non e\' avvenuto');
if (V.A.ss === 'mister:freddo') dif.push('verde A: col mister nuovo «Qualcosa si è raffreddato»');
if (R.A.ss !== 'mister:freddo') dif.push('rosso A (non giudicato): neanche col codice di prima arriva il cambio di clima');
if (!/c'era già/.test(V.B || '') || /Da oggi/.test(V.B || '')) dif.push('verde B: il secondo patto «Da oggi» un\'altra volta');
if (!/Da oggi il tuo nome/.test(R.B || '')) dif.push('rosso B: il guardiano non vede');
if (!V.C) dif.push('verde C: col legame alto «non ti saluta più come prima»'); if (R.C) dif.push('rosso C: il guardiano non vede');
if (!statico) dif.push('C nel file: la frase di «Dopo la tempesta» non passa da amico1833');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1831'); process.exit(1); }
console.log('✅ testi-1831 VERDE (e il rosso torna ai testi di prima)'); process.exit(0);
