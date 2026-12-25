#!/usr/bin/env node
/* [giro 1645 · PO-1872] GUARDIANO avviso-1645 — l'avviso in basso non copre il suggerimento «Hai poco tempo?».
   Percorso vero del tester nuovo (senza ?cpmtest=1, dove i suggerimenti del giro 929 sono accesi), 384x758, dalla carriera appena
   firmata (fixture primo-giorno-1644.json): Avvia Stagione → Veloce → Avvia la stagione → Si parte → Vivi la settimana → la prima
   scelta della settimana. Quando compare il suggerimento «Hai poco tempo?» si guarda se l'avviso «Apertura veloce: tutto a posto»
   (o un altro avviso) tocca la sua nuvoletta. Verde: nessun avviso sopra la nuvoletta, che c'e'. Rosso window.__CPM_NO_G1645 → DEVE essere
   bocciato. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node avviso-1645.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1645'); fs.mkdirSync(FOTO, { recursive: true });
const INIT = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const esito = {};
const tocca = (page, src) => page.evaluate((src) => { const R = new RegExp(src, 'i');
  const c = [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !b.disabled && R.test((b.innerText || '').replace(/\s+/g, ' ').trim()); });
  const t = c.filter(b => !c.some(o => o !== b && b.contains(o))).pop(); if (!t) return null; t.scrollIntoView({ block: 'center' }); t.click(); return t.innerText.replace(/\s+/g, ' ').slice(0, 40); }, src);
try {
  for (const braccio of ['verde', 'rosso']) {
    const mot = [];
    const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await installCdnRoutes(page);
    await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G2654 = 1; /* [giro 2654] nel gioco di oggi il suggerimento non esce piu' il primo giorno: qui si tiene il percorso di prima per provare la regola «mai sopra la nuvoletta» */ if (r) window.__CPM_NO_G1645 = 1;
      if (!sessionStorage.getItem('p1645')) { localStorage.clear(); for (const k in d) localStorage.setItem(k, d[k]); sessionStorage.setItem('p1645', '1'); } }, [INIT, braccio === 'rosso']);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
    await page.waitForSelector('[data-cpm="prossima-v2"]', { timeout: 90000 }); await sleep(2000);
    let mis = null;
    const passi = ['avvia stagione', '^⚡ ?veloce', '^⚡ ?avvia la stagione', 'si parte', 'vivi la settimana'];
    for (const p of passi) { const t = await tocca(page, p); console.log(`  ${braccio} tocco /${p}/ → ${t}`); await sleep(1600); }
    for (let i = 0; i < 12 && !mis; i++) {
      mis = await page.evaluate(() => { const n = document.querySelector('[data-cpm="sugg929"][data-sugg929="veloce"] [data-cpm="sugg929-nuvola"]'); if (!n) return null;
        const q = n.getBoundingClientRect();
        const av = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /Apertura veloce: tutto a posto/.test(e.textContent || '')).map(e => e.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0);
        const sopra = av.filter(r => !(r.right <= q.left || r.left >= q.right || r.bottom <= q.top || r.top >= q.bottom)).length;
        return { nuvola: [Math.round(q.top), Math.round(q.bottom)], avvisi: av.length, sopra }; });
      if (!mis) { const sc = await page.evaluate(() => { const d = document.querySelector('[role=dialog],[data-cpm*="scelta"],[data-cpm*="impulso"]'); const b = d && [...d.querySelectorAll('button')].filter(x => x.getBoundingClientRect().width > 0 && !x.disabled)[0]; if (b) { b.click(); return b.innerText.slice(0, 40); } return null; });
        if (sc) console.log(`  ${braccio} scelta → ${sc.replace(/\s+/g, ' ')}`); await sleep(1200); }
    }
    await page.screenshot({ path: path.join(FOTO, `${braccio}-384x758.png`) }); await page.close();
    if (!mis) mot.push('il suggerimento «Hai poco tempo?» non e\' comparso: non giudicato');
    else { console.log(`  ${braccio}: nuvoletta ${mis.nuvola.join('-')}, avvisi «Apertura veloce» in vista ${mis.avvisi}, sopra la nuvoletta ${mis.sopra}`);
      if (mis.sopra > 0) mot.push('l\'avviso «Apertura veloce: tutto a posto» copre la nuvoletta «Hai poco tempo?»'); }
    esito[braccio] = mot; console.log(`[${braccio}] ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
  }
} finally { await browser.close(); srv.close(); }
const ok = esito.verde.length === 0 && esito.rosso.length > 0 && !esito.rosso.some(m => /non giudicato/.test(m));
console.log(ok ? 'avviso-1645: VERDE (verde passa, rosso bocciato)' : 'avviso-1645: ROSSO');
process.exit(ok ? 0 : 1);
