// [giro 1646 · PO-1873] Prima partita di un tester nuovo a 360x640 col testo grande del gioco (cpm-testo-grande=30): la prima
// giocata («... ti è addosso: spalle alla porta!») ha titolo e sottotitolo su due righe e due scelte su due righe; con la scheda
// tappata a 480 px la terza scelta finiva a 690 px su 640 mentre il tempo scorre. Ora tutte le scelte sono intere a vista.
// Percorso vero dal salvataggio del primo giorno (giro 1644): Avvia Stagione → Veloce → Vivi la settimana → Gioca → prima giocata.
// Corpi spenti. Verde + rosso (__CPM_NO_G1646).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const INIT = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await installCdnRoutes(page); const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1646 = 1; if (!sessionStorage.getItem('g1646')) { localStorage.clear(); for (const k in d) localStorage.setItem(k, d[k]); localStorage.setItem('cpm-testo-grande', '30'); localStorage.setItem('cpm-match-speed', '1'); sessionStorage.setItem('g1646', '1'); } }, [INIT, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
await page.waitForSelector('[data-cpm="prossima-v2"]', { timeout: 90000 }); await sleep(1500);
const tocca = src => page.evaluate(src => { const R = new RegExp(src, 'i'); const c = [...document.querySelectorAll('button,[role=button]')].filter(x => { const q = x.getBoundingClientRect(); return q.width > 0 && q.height > 0 && !x.disabled && R.test((x.innerText || '').replace(/\s+/g, ' ').trim()); }); const t = c.filter(x => !c.some(o => o !== x && x.contains(o))).pop(); if (!t) return false; t.click(); return true; }, src);
const dialogo = () => page.evaluate(() => { for (const d of [...document.querySelectorAll('[role=dialog],[aria-modal=true]')].reverse()) { if (!d.getBoundingClientRect().height) continue; const x = [...d.querySelectorAll('button')].find(q => q.getBoundingClientRect().height > 0 && !q.disabled && !/chiudi|✕|×/i.test((q.innerText || '') + (q.getAttribute('aria-label') || ''))); if (x) { x.click(); return true; } } return false; });
for (const p of ['avvia stagione', '^⚡ ?veloce', '^⚡ ?avvia la stagione', 'si parte', '^⚡ ?vivi la settimana']) { await tocca(p); await sleep(2000); }
for (let i = 0; i < 8; i++) { if (!(await tocca('^(Tocca per continuare|Ho capito|Continua$|OK$)')) && !(await dialogo())) break; await sleep(1800); }
await tocca('^⚽ ?gioca'); await sleep(2200); await tocca('gioca la partita'); await sleep(2500);
let r = null; const t0 = Date.now();
while (Date.now() - t0 < 300000) {
  r = await page.evaluate(() => { const l = document.querySelector('[data-cpm="scelte-righe"]'); if (!l) return null; const bs = [...l.children].filter(x => x.getBoundingClientRect().height > 0); if (bs.length < 2) return null; const lr = l.getBoundingClientRect();
    return { n: bs.length, intere: bs.filter(x => { const q = x.getBoundingClientRect(); return q.top >= lr.top - 1 && q.bottom <= lr.bottom + 1 && q.bottom <= innerHeight; }).length, sh: l.scrollHeight, ch: l.clientHeight, fondo: Math.max(...bs.map(x => Math.round(x.getBoundingClientRect().bottom))), titolo: (document.querySelector('[data-cpm="scelte"]').innerText || '').split('\n').slice(0, 2).join(' ').slice(0, 70) }; });
  if (r) { await sleep(1200); r = await page.evaluate(() => { const l = document.querySelector('[data-cpm="scelte-righe"]'); const bs = [...l.children].filter(x => x.getBoundingClientRect().height > 0); const lr = l.getBoundingClientRect(); return { n: bs.length, intere: bs.filter(x => { const q = x.getBoundingClientRect(); return q.top >= lr.top - 1 && q.bottom <= lr.bottom + 1 && q.bottom <= innerHeight; }).length, sh: l.scrollHeight, ch: l.clientHeight, fondo: Math.max(...bs.map(x => Math.round(x.getBoundingClientRect().bottom))), titolo: (document.querySelector('[data-cpm="scelte"]').innerText || '').split('\n').slice(0, 2).join(' ').slice(0, 70) }; }); break; }
  if (await tocca('^(Tocca per continuare|ingresso in campo|Salta l.ingresso)')) { await sleep(2000); continue; }
  await sleep(1500);
}
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/scelte-1646-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
const ok = !!r && r.intere === r.n && r.sh <= r.ch + 2 && !errori.length;
console.log(r ? `prima giocata «${r.titolo}»: scelte ${r.intere}/${r.n} intere · lista ${r.ch}/${r.sh} px · fondo ${r.fondo}/640` : 'prima giocata non raggiunta (non giudicato)');
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
console.log(`[${ROSSO ? 'rosso' : 'verde'}] scelte-1646: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok || !r ? 1 : 0) : (ok ? 0 : 1));
