#!/usr/bin/env node
/* [giro 1667] GUARDIANO testi-1667 — «La volata scudetto» a pari punti non dice «Primo posto, 0 punti su FC Rossoneri» (misurato in
   una carriera vera, S2 W34-35) ma «Primo posto a pari punti con …». Bracci sul capitolo vero (__CPM_CAREER.storyChapter) con la
   classifica in vetta: pari punti → «a pari punti con», nessun «0 punti»; 2 punti di vantaggio → «2 punti su» (non giudicato se
   la volata non esce). (B) un avviso gia' a schermo, rimesso in coda da una scena, non si rivede la settimana dopo (misurato:
   «Contusione in partita!» della 38 rivisto alla 39 dopo una gara dell'Europeo senza di te); uno mai visto si'.
   Rosso window.__CPM_NO_G1667: a pari punti torna «0 punti su» e l'avviso gia' visto si rivede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
await page.addInitScript((S) => { window.__CPM_GLB = false; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, save);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
const prova = (rosso, diff) => page.evaluate(([rosso, diff]) => {
  if (rosso) window.__CPM_NO_G1667 = 1; else delete window.__CPM_NO_G1667;
  const C = window.__CPM_CAREER; const p0 = C.snapshot(); const me = p0.club;
  const altri = ['FC Rossoneri', 'FC Zebre', 'FC Lupi', 'FC Gigliati', 'FC Aquile', 'FC Grifoni'].map((n, i) => ({ id: 'x' + i, n, pts: 60 - diff - i * 6, played: 7, gf: 50, ga: 30 }));
  const st = [{ id: me.id, n: me.n, pts: 60, played: 7, gf: 60, ga: 30 }, ...altri];
  const p = { ...p0, season: 5, week: 34, standings: st, arcSeen: {}, storySeen: {}, diary: [] };
  let ch = null; for (let k = 0; k < 25; k++) { ch = C.storyChapter(p); if (!ch || typeof ch !== 'object' || /volata/i.test(ch.title || '') || !ch.key) break; p.arcSeen = { ...p.arcSeen, [ch.key]: true }; } /* i capitoli che passano prima si segnano letti */
  return ch && typeof ch === 'object' ? { t: ch.title || '', b: ch.body || '' } : { t: String(ch || '') , b: '' };
}, [rosso, diff]);
const V0 = await prova(false, 0), V2 = await prova(false, 2), R0 = await prova(true, 0);
/* (B) avviso gia' a schermo e rimesso in coda da una scena: si rivede solo nella stessa settimana */
await page.evaluate(() => { delete window.__CPM_NO_G1667; window.__CPM_CAREER.dismiss(); }); await sleep(4000);
const p0 = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week }; });
const avvisi = async (rosso) => {
  await page.evaluate((r) => { if (r) window.__CPM_NO_G1667 = 1; else delete window.__CPM_NO_G1667; const d = document.createElement('div'); d.setAttribute('data-cpm', 'gala51'); d.id = 'velo1667'; document.body.appendChild(d); window.__CPM_TOAST223 = [];
    window.__CPM_CAREER.toast1666('VISTO1667 Contusione in partita! Stop: 1 settimana.', true); window.__CPM_CAREER.toast1666('INTERVISTA1667 premio dopo l\'intervista', false); }, rosso);
  await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w }), p0.w + (rosso ? 3 : 1)); await sleep(800);
  await page.evaluate(() => { document.getElementById('velo1667').remove(); window.__CPM_CAREER.toast1664('SVEGLIA1667', {}); }); await sleep(12000);
  const t = await page.evaluate(() => (window.__CPM_TOAST223 || []).slice()); return { visto: t.some(x => x.includes('VISTO1667')), iv: t.some(x => x.includes('INTERVISTA1667')) }; };
const BV = await avvisi(false); await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w }), p0.w + 2); await sleep(800);
const BR = await (async () => { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w }), p0.w + 2); await sleep(600); return avvisi(true); })();
await browser.close(); srv.close(); const dif = [];
console.log(`avvisi verde: gia' visto la settimana prima ${BV.visto ? 'RIVISTO' : 'scartato'} · mai visto (intervista) ${BV.iv ? 'mostrato' : 'NON MOSTRATO'}`);
console.log(`avvisi rosso: gia' visto la settimana prima ${BR.visto ? 'rivisto' : 'SCARTATO'} · mai visto ${BR.iv ? 'mostrato' : 'non mostrato'}`);
if (!BV.iv) dif.push('verde: l\'avviso mai visto della settimana prima non esce (non giudicato)');
if (BV.visto) dif.push('verde: un avviso gia\' visto si rivede la settimana dopo');
if (!BR.visto) dif.push('rosso: l\'avviso gia\' visto non si rivede, il guardiano non vede');
for (const [n, x] of [['verde pari', V0], ['verde +2', V2], ['rosso pari', R0]]) console.log(`${n}: ${x.t} · ${x.b.slice(0, 90)}`);
const vol = (x) => /volata/i.test(x.t);
if (!vol(V0) || !vol(V2) || !vol(R0)) dif.push('la volata non esce (non giudicato)');
if (/0 punti su/.test(V0.b) || !/a pari punti con FC Rossoneri/.test(V0.b)) dif.push('verde: a pari punti non dice «a pari punti con»');
if (!/2 punti su FC Rossoneri/.test(V2.b)) dif.push('verde: con 2 punti di vantaggio non dice «2 punti su»');
if (!/0 punti su/.test(R0.b)) dif.push('rosso: non torna «0 punti su», il guardiano non vede');
if (err.length) dif.push('errori ' + err[0]);
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1667'); process.exit(1); }
console.log('✅ testi-1667 VERDE (e il rosso rifà «0 punti su»)'); process.exit(0);
