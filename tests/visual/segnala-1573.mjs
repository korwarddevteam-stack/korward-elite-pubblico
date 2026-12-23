// [giro 1573 · PO-1800] «Segnala un problema» per i tester nuovi. Prima: «Idee e feedback» apriva SUBITO una mail con solo «scrivi qui»,
// senza versione, telefono ne' punto del gioco. Ora la striscia «Problemi e idee» (e «Segnala un problema» in Opzioni) apre una finestra
// che mostra il testo PRIMA di mandarlo, con versione, app/sito, sistema, schermo, stagione/settimana/scheda; «Copia il testo» e «Scrivi
// una mail» sono a vista senza scorrere; niente parte da solo; nel testo non c'e' il nome del giocatore. Due telefoni col testo grande
// (sistema 130% + testo grande del gioco): 360x640 e 412x915. Rosso CPM_ROSSO=1 (__CPM_NO_G1573): la striscia apre la mail vuota di prima.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url)));
const NOME = String(SAVE.name || '').trim();
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(w, h) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1573 = 1;
    window.__APERTE = []; window.open = (u) => { window.__APERTE.push(String(u)); return null; };
    document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  const r = { w };
  try {
    await page.waitForSelector('.cpm-nav-tabs button', { timeout: 30000 }); await sleep(2500);
    await page.evaluate(() => { document.querySelectorAll('[role="dialog"]').forEach(d => { const c = d.querySelector('[aria-label="Chiudi"]'); if (c) c.click(); }); });
    await sleep(500);
    r.striscia = await page.evaluate(() => { const x = [...document.querySelectorAll('.cpm-nav-strisce button')].find(e => /Problemi e idee|Idee e feedback/.test(e.innerText || '')); if (!x) return null; const q = x.getBoundingClientRect(); x.click(); return { t: (x.innerText || '').replace(/\s+/g, ' ').trim(), dentro: q.top >= 0 && q.bottom <= innerHeight }; });
    await sleep(900);
    r.subito = await page.evaluate(() => window.__APERTE.slice());
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/segnala-1573-${w}-${ROSSO ? 'rosso' : 'verde'}.png` });
    r.fin = await page.evaluate(() => { const p = document.querySelector('[data-cpm="segnala1573-pannello"]'); if (!p) return null; const q = p.getBoundingClientRect();
      const t = (document.querySelector('[data-cpm="segnala1573-testo"]') || {}).innerText || '';
      const bt = ['copia', 'mail'].map(k => { const e = document.querySelector(`[data-cpm="segnala1573-${k}"]`); if (!e) return null; const z = e.getBoundingClientRect(); return z.top >= 0 && z.bottom <= innerHeight + 1 && z.height >= 40; });
      return { t, largo: q.left >= -1 && q.right <= innerWidth + 1, bt, dialog: p.getAttribute('role') }; });
    if (r.fin) {
      await page.evaluate(() => document.querySelector('[data-cpm="segnala1573-mail"]').click()); await sleep(300);
      r.mail = await page.evaluate(() => window.__APERTE.slice());
      await page.evaluate(() => document.querySelector('[data-cpm="segnala1573-pannello"]').closest('[data-cpm="segnala1573"]').querySelector('[aria-label="Chiudi"]').click()); await sleep(400);
      // anche da Opzioni
      await page.evaluate(() => { const o = [...document.querySelectorAll('button')].find(e => (e.getAttribute('aria-label') || e.title || e.innerText || '').trim() === 'Opzioni'); if (o) o.click(); }); await sleep(1500);
      r.opz = await page.evaluate(async () => { const x = document.querySelector('[data-cpm="segnala1573-opzioni"]'); if (!x) return false; x.scrollIntoView({ block: 'center' }); x.click(); await new Promise(f => setTimeout(f, 700)); return !!document.querySelector('[data-cpm="segnala1573-pannello"]'); });
      if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/segnala-1573-${w}-opzioni.png` });
    }
  } catch (e) { r.err = String(e.message).slice(0, 120); }
  await ctx.close(); return r;
}
const A = await caso(360, 640), B = await caso(412, 915);
await b.close(); srv.close();
const giud = x => !!(x.striscia);
const ok = x => { const f = x.fin; if (!f) return false; const t = f.t;
  return x.subito.length === 0 && /Versione: \d/.test(t) && /Dove: /.test(t) && new RegExp('Schermo: ' + x.w + '×').test(t) && /Nel gioco: stagione \d+, settimana \d+/.test(t)
    && !(NOME && t.includes(NOME)) && !/@/.test(t) && f.largo && f.bt.every(Boolean) && f.dialog === 'dialog'
    && x.mail.length === 1 && /^mailto:/.test(x.mail[0]) && /Versione/.test(decodeURIComponent(x.mail[0])) && x.opz === true; };
for (const x of [A, B]) console.log(`${x.w}px striscia ${JSON.stringify(x.striscia)} · subito ${x.subito ? x.subito.length : '-'} · finestra ${x.fin ? JSON.stringify({ bt: x.fin.bt, largo: x.fin.largo }) : 'no'} · mail ${x.mail ? x.mail.length : '-'} · opzioni ${x.opz} ${x.err || ''}\n  testo: ${x.fin ? x.fin.t.replace(/\n/g, ' | ') : ''}`);
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const g = giud(A) && giud(B);
const vA = ok(A), vB = ok(B);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] segnala-1573: ${g ? `360 ${vA ? 'ok' : 'NO'} · 412 ${vB ? 'ok' : 'NO'}` : 'non giudicato (striscia non trovata)'}`);
const vecchia = x => x.subito && x.subito.length === 1 && /^mailto:/.test(x.subito[0]) && !x.fin;
process.exit(ROSSO ? ((g && vecchia(A) && vecchia(B)) ? 0 : 1) : ((g && vA && vB && !errori.length) ? 0 : 1));
