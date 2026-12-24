#!/usr/bin/env node
/* [giro 1785] GUARDIANO testi-1785 — «200 volte questa maglia: il capitano ti consegna una maglia celebrativa» con l'eroe capitano
   (misurato, carriera vera S5 W34). Sul capitolo vero (__CPM_CAREER.storyChapter) a 200 presenze col club: eroe capitano → la maglia
   la consegna il presidente; eroe non capitano → il capitano. Rosso window.__CPM_NO_G1785: «il capitano» anche con la fascia. */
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
const prova = (rosso, cap) => page.evaluate(([rosso, cap]) => {
  if (rosso) window.__CPM_NO_G1785 = 1; else delete window.__CPM_NO_G1785;
  const C = window.__CPM_CAREER; const p0 = C.snapshot(); const cid = p0.club.id;
  const p = { ...p0, isCaptain: cap, matches: 20, history: [{ season: 1, clubId: cid, club: p0.club.n, matches: 90 }, { season: 2, clubId: cid, club: p0.club.n, matches: 91 }], arcSeen: {}, storySeen: {} };
  let ch = null; for (let k = 0; k < 40; k++) { ch = C.storyChapter(p); if (!ch || typeof ch !== 'object' || /volte questa maglia/.test(ch.title || '') || !ch.key) break; p.arcSeen = { ...p.arcSeen, [ch.key]: true }; }
  return ch && typeof ch === 'object' ? { t: ch.title || '', b: ch.body || '' } : { t: '', b: '' };
}, [rosso, cap]);
const A = await prova(false, true), B = await prova(false, false), RA = await prova(true, true);
await browser.close(); srv.close(); const dif = [];
for (const [n, x] of [['verde capitano', A], ['verde non capitano', B], ['rosso capitano', RA]]) console.log(`${n}: ${x.t} · ${x.b.slice(0, 120)}`);
if (![A, B, RA].every(x => /200 volte/.test(x.t))) dif.push('il tributo non esce (non giudicato)');
if (/il capitano ti consegna/.test(A.b) || !/presidente/.test(A.b)) dif.push('verde: con la fascia la maglia la consegna ancora il capitano');
if (!/il capitano ti consegna/.test(B.b)) dif.push('verde: senza fascia la consegna deve restare al capitano');
if (!/il capitano ti consegna/.test(RA.b)) dif.push('rosso: il guardiano non vede');
if (err.length) dif.push('errori ' + err[0]);
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1785'); process.exit(1); }
console.log('✅ testi-1785 VERDE (e il rosso fa consegnare la maglia dal capitano al capitano)'); process.exit(0);
