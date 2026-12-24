#!/usr/bin/env node
/* [giro 1933 · PO-2160] GUARDIANO «nel rinnovo del contratto le tre richieste e Annulla stanno a vista».
   Giro schermate dopo i primi 10 minuti: a 360x640 e 384x758 col testo grande del gioco (+30%) la finestra «Negoziazione
   Contratto» voleva 662 px in un riquadro di 513-607: «Chiedi +30%» usciva a meta' e «Annulla» non si vedeva senza scorrere, dove
   si sceglie. Salvataggio di settimana 35 (save-1541-sett35) con un anno di contratto: il presidente richiama, «Parliamo del
   rinnovo». Giudica col riquadro in cima: le tre richieste e «Annulla» dentro il riquadro e dentro lo schermo; poi «Chiedi +30%»:
   i tasti della contro-offerta (o del rifiuto) su una riga ciascuno (affiancati, «✅ Accetta counter» andava su tre righe). Misurato a 360x640 e
   384x758 col testo +30% e a 412x915 normale (lì le frasi restano intere). Rosso __CPM_NO_G1933: deve cadere a 360x640.
   «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
SAVE.player.contract = { ...SAVE.player.contract, duration: 1, expiresAtSeason: SAVE.player.season }; SAVE.player.renewalSeason = null; SAVE.player.contractExpired = false;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [412, 915, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1933 = 1; if (!sessionStorage.getItem('g1933')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1933', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3000);
  let aperta = false;
  for (let k = 0; k < 25 && !aperta; k++) { aperta = await page.evaluate(() => { if ([...document.querySelectorAll('button')].some(x => /^Chiedi \+30%/.test(x.innerText || ''))) return true; const t = [...document.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height > 0 && /parliamo del rinnovo|negozia rinnovo/i.test(x.innerText || '')).pop(); if (t) t.click(); return false; }); if (!aperta) await sleep(800); }
  await sleep(1200);
  const m = await page.evaluate(() => { const bt = [...document.querySelectorAll('button')]; const op = bt.filter(x => /^(Accetta l'offerta del club|Chiedi \+15%|Chiedi \+30%)/.test(x.innerText || '')); const an = bt.find(x => /^Annulla$/.test((x.innerText || '').trim()) && x.getBoundingClientRect().height > 0);
    if (op.length < 3 || !an) return null; let p = an; while (p && !(p.classList && p.classList.contains('cpm-pan150'))) p = p.parentElement; if (!p) return null; p.scrollTop = 0;
    const P = p.getBoundingClientRect(), A = an.getBoundingClientRect(); const fondo = Math.max(...op.map(x => x.getBoundingClientRect().bottom), A.bottom);
    return { H: innerHeight, pTop: Math.round(P.top), pBot: Math.round(P.bottom), fondo: Math.round(fondo), breve: /^Rinnovo sicuro$/.test((op[0].innerText.split('\n')[1] || '').trim()) }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/rinnovo-1933-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  /* secondo passo: «Chiedi +30%» → contro-offerta o rifiuto (decisione deterministica del club): i due tasti su una riga ciascuno */
  await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(x => /^Chiedi \+30%/.test(x.innerText || '')); if (t) t.click(); }); await sleep(1500);
  const k = await page.evaluate(() => { const bt = [...document.querySelectorAll('.cpm-pan150 button')].filter(x => /accetta counter|accetta offerta base|^rifiuta$|^chiudi$/i.test((x.innerText || '').trim()));
    if (bt.length < 2) return null; return bt.map(x => { const rg = document.createRange(); rg.selectNodeContents(x); return { t: x.innerText.replace(/\s+/g, ' ').trim(), r: new Set([...rg.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size }; }); });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/rinnovo-1933-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}-passo2.png` });
  const okK = !!k && k.every(x => x.r === 1);
  const ok = !!m && m.fondo <= m.pBot + 1 && m.pBot <= m.H && (tg !== '0' || !m.breve) && okK && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${m ? `riquadro ${m.pTop}-${m.pBot}/${m.H} · richieste e Annulla fino a ${m.fondo}${m.fondo <= m.pBot + 1 ? ' (a vista)' : ' (SOTTO, bisogna scorrere)'} · frasi ${m.breve ? 'brevi' : 'intere'}` : 'finestra del rinnovo non aperta (non giudicato)'} · dopo +30%: ${k ? k.map(x => `«${x.t}» ${x.r} righe`).join(', ') : 'nessuna contro-offerta o rifiuto (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] rinnovo-1933: CADE (come deve)' : '[rosso] rinnovo-1933: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] rinnovo-1933: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
