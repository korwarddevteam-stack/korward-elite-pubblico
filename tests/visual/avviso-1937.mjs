#!/usr/bin/env node
/* [giro 1937 · PO-2164] GUARDIANO «l'avviso non si posa sopra un tasto».
   Seconda stagione da tester a 360x640 col testo grande (+30%): l'avviso in basso copriva un tasto della Home 36 volte in due
   stagioni (risultato sopra «Vai alla partita», «Offerta ufficiale» sopra «Simula fino alla sett. 24 / Annulla»). Salvataggio
   primo-giorno-1644, Home; la pagina scorre finche' un tasto sta proprio dove si posa l'avviso, poi parte un avviso lungo (due righe)
   da __CPM_CAREER.notify. Giudica a 360x640 testo +30%, 360x640 testo normale e 384x758 testo +30%: nessun tasto largo almeno 60 px
   sotto l'avviso (o, se lo schermo non ha un posto libero, meno tasti di quelli che coprirebbe in basso: testimone __CPM_T1937), e l'avviso resta dentro lo schermo. Rosso __CPM_NO_G1937: deve cadere (avviso sopra il tasto). «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const LS = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [360, 640, '0'], [384, 758, '30']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([ls, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1937 = 1; if (!sessionStorage.getItem('g1937')) { localStorage.clear(); for (const k in ls) if (k !== 'cpm-match-resume') localStorage.setItem(k, typeof ls[k] === 'string' ? ls[k] : JSON.stringify(ls[k])); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1937', '1'); } }, [LS, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  let pronto = false; for (let k = 0; k < 60 && !pronto; k++) { await sleep(1000); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^continua/i.test((b.innerText || '').trim())); if (x) x.click(); }); pronto = await page.evaluate(() => !!(window.__CPM_CAREER && window.__CPM_CAREER.notify && document.querySelector('[data-cpm="avanza23"]') && document.querySelector('.cpm-nav-bar'))); }
  let m = null, bersaglio = null;
  if (pronto) {
    await sleep(4500);/* gli avvisi dell'avvio finiscono */
    /* il tasto «Avvia Stagione» proprio dove si posa l'avviso: 60 px sopra la barra in basso */
    /* un tasto che NON e' Gioca/Simula/Vivi (per quelli c'e' gia' la regola del giro 1200: l'avviso sale se sono in basso quando parte)
       e che sta abbastanza sotto «Simula» da lasciarlo fuori dalla fascia bassa: lo si porta dove si posa l'avviso */
    bersaglio = await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'), nb = document.querySelector('.cpm-nav-bar'), s = document.querySelector('[data-cpm="simula-v2"]'); const t = nb.getBoundingClientRect().top;
      const sb = s.getBoundingClientRect().bottom; const c = [...sc.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); return r.width >= 60 && r.height > 0 && r.top > sb + 280 && !/\b(Gioca|Simula|Vivi la settimana)/i.test(b.textContent || ''); })[0];
      if (!c) return null; const r = c.getBoundingClientRect(); sc.scrollTop += (r.top + r.height / 2) - (t - 40); return (c.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 26); });
    await sleep(800);
    if (bersaglio) await page.evaluate(() => window.__CPM_CAREER.notify('📩 Offerta ufficiale: FC Sicania ti vuole! Guarda la proposta nella scheda Agente'));
    await sleep(1500);
    m = await page.evaluate(() => { const t = document.querySelector('[data-cpm="toast23"]'); if (!t) return null; const q = t.getBoundingClientRect(); if (!(q.height > 0)) return null;
      const hit = [...document.querySelectorAll('button,[role=button]')].filter(b => { const r = b.getBoundingClientRect(); return r.width >= 60 && r.height > 0 && !t.contains(b) && !(b.closest && b.closest('.cpm-nav-bar')) && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top; }).map(b => (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 26));
      const T = window.__CPM_T1937 || null; return { top: Math.round(q.top), bot: Math.round(q.bottom), hit, dentro: q.top >= 0 && q.bottom <= innerHeight, nB: T ? T.nB : null }; });
  }
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/avviso-1937-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  let ok = false, txt = 'non giudicato';
  if (m) { const meno = m.hit.length === 0 || (m.nB != null && m.hit.length < m.nB); ok = meno && m.dentro && !err.length; txt = `avviso a ${m.top}-${m.bot} (tasto in basso «${bersaglio}»)${m.hit.length ? (meno ? ` · copre ${m.hit.join(' · ')}, meno dei ${m.nB} tasti che coprirebbe in basso` : ' → SOPRA ' + m.hit.join(' · ')) : ' · nessun tasto sotto'}${m.dentro ? '' : ' → FUORI SCHERMO'}${err.length ? ' · errori ' + err.length : ''}`; }
  esiti.push(ok); console.log(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${txt} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close();
const tutti = esiti.every(Boolean);
if (ROSSO) { const cade = !esiti[0]; console.log(`[rosso] avviso-1937: ${cade ? 'CADE (come deve)' : 'NON CADE'}`); process.exit(cade ? 0 : 1); }
console.log(`[verde] avviso-1937: ${tutti ? 'VERDE' : 'ROSSO'}`); process.exit(tutti ? 0 : 1);
