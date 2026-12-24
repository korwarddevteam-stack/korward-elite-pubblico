#!/usr/bin/env node
/* [giro 1781] GUARDIANO testi-1781 — «La volata scudetto» non esce ogni settimana uguale (misurato: cinque capitoli quasi identici
   nel diario, S2 W34-38). Sul capitolo vero (__CPM_CAREER.storyChapter) a W34 in vetta di 2 punti: (A) volata gia' nel diario a W33
   con la stessa seconda → non esce; (B) l'ultima a W31 → esce e dice «Mancano 5 giornate»; (C) a W33 ma con un'altra seconda → esce.
   Rosso window.__CPM_NO_G1781: (A) esce lo stesso. */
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
const prova = (rosso, dia) => page.evaluate(([rosso, dia]) => {
  if (rosso) window.__CPM_NO_G1781 = 1; else delete window.__CPM_NO_G1781;
  const C = window.__CPM_CAREER; const p0 = C.snapshot(); const me = p0.club;
  const altri = ['FC Rossoneri', 'FC Zebre', 'FC Lupi', 'FC Gigliati', 'FC Aquile', 'FC Grifoni'].map((n, i) => ({ id: 'x' + i, n, pts: 58 - i * 6, played: 7, gf: 50, ga: 30 }));
  const st = [{ id: me.id, n: me.n, pts: 60, played: 7, gf: 60, ga: 30 }, ...altri];
  const p = { ...p0, season: 5, week: 34, standings: st, arcSeen: {}, storySeen: {}, diary: dia.map(([w, sec]) => ({ season: 5, week: w, type: 'story', e: '🔥', headline: 'La volata scudetto', body: `Primo posto, 2 punti su ${sec}: in città non si parla d'altro.` })) };
  let ch = null; for (let k = 0; k < 25; k++) { ch = C.storyChapter(p); if (!ch || typeof ch !== 'object' || /volata/i.test(ch.title || '') || !ch.key) break; p.arcSeen = { ...p.arcSeen, [ch.key]: true }; }
  return ch && typeof ch === 'object' ? { t: ch.title || '', b: ch.body || '' } : { t: '', b: '' };
}, [rosso, dia]);
const A = await prova(false, [[33, 'FC Rossoneri']]), B = await prova(false, [[31, 'FC Rossoneri']]), Cc = await prova(false, [[33, 'FC Zebre']]), RA = await prova(true, [[33, 'FC Rossoneri']]);
await browser.close(); srv.close(); const dif = [];
const vol = (x) => /volata/i.test(x.t);
for (const [n, x] of [['A verde (W33, stessa seconda)', A], ['B verde (W31)', B], ['C verde (W33, altra seconda)', Cc], ['A rosso', RA]]) console.log(`${n}: ${vol(x) ? x.b.slice(0, 110) : 'nessuna volata'}`);
if (!vol(B) || !vol(RA)) dif.push('la volata non esce dove deve (non giudicato)');
if (vol(A)) dif.push('verde: la volata esce di nuovo la settimana dopo, uguale');
if (!/Mancano 5 giornate/.test(B.b)) dif.push('verde: la volata non dice quante giornate mancano');
if (!vol(Cc)) dif.push('verde: con un\'altra seconda la volata non esce');
if (!vol(RA)) dif.push('rosso: il guardiano non vede');
if (err.length) dif.push('errori ' + err[0]);
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1781'); process.exit(1); }
console.log('✅ testi-1781 VERDE (e il rosso rifà la volata ogni settimana)'); process.exit(0);
