#!/usr/bin/env node
/* [giro 1649 · PO-1876] GUARDIANO «le voci della figurina grande stanno nella loro colonna col testo grande».
   Giro schermate dopo i primi 10 minuti: nel Profilo a 360x640 col testo grande del gioco (cpm-testo-grande=30) le sei voci della
   figurina («69 TIR», «69 PAS», ...) uscivano dalla colonna e si attaccavano alla vicina («69 TIR69 PAS68 DRI»). Salvataggio di
   fine stagione 4 (save-1535-carriera), scheda Carriera > Profilo, misurato a 360x640 e 384x758 col testo +30% e a 384x758 normale:
   ogni voce (numero + sigla) larga al massimo quanto la sua colonna, fra due voci vicine almeno 4 px. Rosso __CPM_NO_G1649: deve
   cadere col testo grande. «Non giudicato» (figurina non trovata) = rosso. Uso: node figurina-1649.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1535-carriera.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [384, 758, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1649 = 1; if (!sessionStorage.getItem('g1649')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1649', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
  await page.evaluate(() => { const c = [...document.querySelectorAll('button')].filter(x => /^carriera$/i.test((x.innerText || '').trim())).pop(); if (c) c.click(); }); await sleep(2000);
  await page.evaluate(() => { const f = document.querySelector('[data-cpm="figurina-v2-grande"]'); if (f) f.scrollIntoView({ block: 'center' }); }); await sleep(800);
  const m = await page.evaluate(() => { const f = document.querySelector('[data-cpm="figurina-v2-grande"]'); if (!f) return null;
    const celle = [...f.querySelectorAll('.cpm-num')].filter(c => c.children.length === 2 && /^[A-Z]{3}$/.test((c.children[1].textContent || '').trim()));
    if (celle.length !== 6) return { n: celle.length };
    const misure = celle.map(c => { const r = c.getBoundingClientRect(), a = c.children[0].getBoundingClientRect(), z = c.children[1].getBoundingClientRect(); return { l: Math.min(a.left, z.left), r: Math.max(a.right, z.right), cl: r.left, cr: r.right, top: Math.round(r.top) }; });
    let fuori = 0, gap = 999;
    for (const q of misure) if (q.l < q.cl - 0.5 || q.r > q.cr + 0.5) fuori++;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i !== j && misure[i].top === misure[j].top && misure[j].l >= misure[i].l) { const g = misure[j].l - misure[i].r; if (misure[j].l > misure[i].l) gap = Math.min(gap, g); }
    return { n: 6, fuori, gap: Math.round(gap * 10) / 10, testo: celle.map(c => c.innerText.replace(/\s+/g, ' ')).join(' · ') }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/figurina-1649-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  const ok = !!m && m.n === 6 && m.fuori === 0 && m.gap >= 4 && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${m ? (m.n === 6 ? `voci fuori colonna ${m.fuori}/6 · spazio minimo fra due voci ${m.gap} px · «${m.testo}»` : `voci trovate ${m.n} (non giudicato)`) : 'figurina non trovata (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close();
righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] figurina-1649: CADE (come deve)' : '[rosso] figurina-1649: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] figurina-1649: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
