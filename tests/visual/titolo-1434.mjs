#!/usr/bin/env node
/* [giro 1434 · PO-1661] Scena degli autografi al centro sportivo, a 360x640 col testo al 130%: il titolo bianco in alto sta sopra la
   facciata chiara e l'insegna del centro sportivo (foto del giro 1430: si leggeva male, sembrava sovrapposto all'insegna).
   Misura: la riga del titolo e quella del gradino si fotografano col testo spento; il contrasto del bianco col 90° percentile di
   luminanza dello sfondo dietro ogni riga deve essere >= 4,5. Due bracci su pagine nuove: verde e rosso (__CPM_NO_G1434). */
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1434 = 1; });
await page.addInitScript(() => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); }; f(); });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(({ club }) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco1434'; document.body.appendChild(el);
  ReactDOM.createRoot(el).render(React.createElement(AutografiScena883, { aut: { gradino: 2 }, player: { club, avatarId: 3, name: 'Marco Ferrante', jerseyNum: 9, season: 1 }, onFine: () => {} })); }, { club: CLUB });
await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_AUT883; return s && s.pronta && s.corpi > 0 && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 200000 }).catch(() => {});/* il velo nero si alza quando arrivano i volti (come autografi-1184) */
await sleep(2500);
const sotto = await page.evaluate(() => { const s = document.querySelector('[data-cpm="salta883"]'), t = document.querySelector('[data-cpm="titolo1434"]'); if (!s || !t) return null; const q = s.getBoundingClientRect(); let n = 0;
  for (const x of t.children) { const rg = document.createRange(); rg.selectNodeContents(x); for (const r of rg.getClientRects()) if (r.right > q.left + 1 && r.left < q.right && r.bottom > q.top && r.top < q.bottom) n++; } return n; });
const righe = await page.evaluate(() => { const t = document.querySelector('[data-cpm="titolo1434"]'); if (!t) return null; return [...t.children].map(x => { const q = x.getBoundingClientRect(); return { y0: Math.round(q.top), y1: Math.round(q.bottom), x0: Math.round(q.left), x1: Math.round(Math.min(q.right, q.left + x.scrollWidth)) }; }); });
if (!process.env.CPM_TESTO) await page.evaluate(() => { for (const x of document.querySelectorAll('[data-cpm="titolo1434"] *')) x.style.setProperty('color', 'transparent', 'important'); for (const x of document.querySelectorAll('[data-cpm="titolo1434"] *')) x.style.setProperty('text-shadow', 'none', 'important'); });
const _buf = await page.screenshot({ clip: { x: 0, y: 0, width: 360, height: 640 } }); if (process.env.CPM_FOTO) (await import('node:fs')).writeFileSync('/tmp/aud/t1434' + (ROSSO ? 'r' : 'v') + '.png', _buf); const png = PNG.sync.read(_buf);
const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
const out = []; let ok = !!righe && righe.length >= 2;
for (const r of righe || []) { const L = []; for (let y = Math.max(0, r.y0); y < Math.min(640, r.y1); y++) for (let x = Math.max(0, r.x0); x < Math.min(360, r.x1); x++) { const i = (y * 360 + x) * 4; L.push(.2126 * lin(png.data[i]) + .7152 * lin(png.data[i + 1]) + .0722 * lin(png.data[i + 2])); }
  L.sort((a, b) => a - b); const p90 = L[Math.floor(L.length * 0.9)] ?? 1; const c = +((1.05) / (p90 + .05)).toFixed(2); out.push(c); if (!(c >= 4.5)) ok = false; }
await b.close(); srv.close();
if (sotto !== 0) ok = false; console.log(`righe del titolo sotto «Salta»: ${sotto}`);
if (pe.length) { console.log('errori: ' + pe.slice(0, 3).join(' | ')); ok = false; }
console.log(`righe del titolo: ${righe ? righe.length : '?'} · contrasto del bianco col 90° percentile dello sfondo: ${out.join(' / ')} (soglia 4,5)`);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] titolo-1434: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
