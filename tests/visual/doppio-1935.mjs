#!/usr/bin/env node
/* [giro 1935 · PO-2162] GUARDIANO «il secondo tocco non cade sul tasto che compare sotto il dito».
   Giro contrasto, tasti per il pollice e tocchi doppi, a 360x640 col testo grande del gioco (+30%): sulla notte dei premi «Salta il
   galà» sta nello stesso punto in cui, chiuso il galà, compare «Vai al bilancio della stagione». Un tocco doppio (200 ms) o due tocchi
   impazienti (600 ms) saltavano i premi della stagione senza leggerli. Salvataggio di fine stagione 4 (save-1535-carriera): Chiudi la
   stagione → doppio tocco su «Salta il galà». Giudica: a 200 e a 600 ms si resta sui premi; un tocco dopo 1 s su «Vai al bilancio»
   porta al bilancio (la guardia non blocca per sempre). Secondo caso a 360x640 (save-1537-offerta): doppio tocco su «Rifiuta»
   e poi su «Avanti →» se c'e': il secondo tocco cadeva su una risposta del «confronto» col procuratore, data senza vederla; ora la domanda resta. Misurato a 360x640 e 384x758 col testo +30% e a 384x758 normale.
   Terzo caso, il CONTROLLO UNICO a 360x640 (save-c177-s5w20): 25 passi di carriera, a ogni passo doppio tocco sul tasto principale della
   finestra in cima o della Home; nessun tasto nuovo comparso sotto il dito deve ricevere il clic (almeno 10 passi e 3 casi, o non giudicato).
   Rosso __CPM_NO_G1935: deve cadere a 360x640. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiEvento543 } from './lib/attese-543.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1535-carriera.json', import.meta.url), 'utf8'));
const RAW_C = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url), 'utf8'));
const CATENA = typeof RAW_C['cpm-v3'] === 'string' ? JSON.parse(RAW_C['cpm-v3']) : RAW_C['cpm-v3'];
const OFFERTA = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
const dove = page => page.evaluate(() => { const t = document.body.innerText || ''; return /Premi della stagione/i.test(t) && [...document.querySelectorAll('button')].some(x => /bilancio della stagione/i.test(x.innerText || '')) ? 'premi' : /riepilogo|inizia stagione/i.test(t) ? 'bilancio' : 'altro'; });
const punto = (page, re) => page.evaluate(src => { const R = new RegExp(src, 'i'); const c = [...document.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height > 0 && !x.disabled && R.test((x.innerText || '').replace(/\s+/g, ' ')));
  const t = c.filter(x => !c.some(o => o !== x && x.contains(o))).pop(); if (!t) return null; t.scrollIntoView({ block: 'center' }); const r = t.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const e = document.elementFromPoint(x, y); return e && (e === t || t.contains(e)) ? { x, y } : null; }, re);
const trova = async (page, re) => { for (let k = 0; k < 25; k++) { const p = await punto(page, re); if (p) return p; await sleep(600); } return null; };
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [384, 758, '0']]) {
  const prove = [];
  for (const gap of [200, 600]) for (let tent = 0; tent < 3; tent++) {/* il banco carico ritarda il secondo tocco: se fra i due tocchi sul dito passano 1 s o piu' la prova non vale e si rifa' (fino a 3 volte, dichiarato) */
    const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
    await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; window.__CPM_D1935 = []; if (r) window.__CPM_NO_G1935 = 1; if (!sessionStorage.getItem('g1935')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1935', '1'); } }, [SAVE, tg, ROSSO]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
    const pc = await trova(page, 'chiudi la stagione'); if (pc) { await page.touchscreen.tap(pc.x, pc.y); await sleep(2500); }
    const ps = await trova(page, 'salta il gal');
    let dopo = 'non giudicato', poi = 'non giudicato', dito = null;
    if (ps) {
      await page.touchscreen.tap(ps.x, ps.y); await sleep(gap); await page.touchscreen.tap(ps.x, ps.y); await sleep(2500); dopo = await dove(page);
      dito = await page.evaluate(() => { const a = window.__CPM_D1935 || []; const u = a[a.length - 1]; return u && u.dt != null ? u.dt : null; });
      if (process.env.CPM_FOTO && gap === 200) await page.screenshot({ path: `out/doppio-1935-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
      if (dopo === 'premi') { await sleep(1000); const pb = await trova(page, 'vai al bilancio della stagione'); if (pb) { await page.touchscreen.tap(pb.x, pb.y); await sleep(2500); poi = await dove(page); } }
    }
    const ok = dopo === 'premi' && poi === 'bilancio' && !err.length; const lento = !ROSSO && dito != null && dito >= 1000; if (lento && tent < 2) { await page.close(); continue; }
    prove.push({ gap, ok: ok && !lento, dopo: lento ? `non giudicato (tocchi a ${dito} ms sul dito)` : dopo, poi, err: err.length, dito, tent });
    await page.close(); break;
  }
  if (w === 360) { /* secondo caso, solo a 360x640: dopo il rifiuto di un'offerta «Avanti →» sta dove compare una risposta al procuratore */
    const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
    await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1935 = 1; if (!sessionStorage.getItem('g1935')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1935', '1'); } }, [OFFERTA, tg, ROSSO]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
    const pr = await trova(page, '^rifiuta$'); let esito = pr ? 'non giudicato («Avanti →» non trovato)' : 'non giudicato («Rifiuta» non trovato)';
    if (pr) { await page.touchscreen.tap(pr.x, pr.y); await sleep(200); await page.touchscreen.tap(pr.x, pr.y); await sleep(2000);
      const pa = await punto(page, '^avanti'); if (pa) { await page.touchscreen.tap(pa.x, pa.y); await sleep(200); await page.touchscreen.tap(pa.x, pa.y); await sleep(2000); }
      await attendiEvento543(page, () => [...document.querySelectorAll('[role=dialog]')].some(x => x.getBoundingClientRect().height > 0 && /il confronto/i.test(x.innerText || '')) || /confronto con/i.test(JSON.stringify(JSON.parse(localStorage.getItem('cpm-v3')).player.log.slice(0, 3))), { motivo: 'la domanda del confronto si vede, o la risposta e\' nel registro' });
      esito = await page.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].filter(x => x.getBoundingClientRect().height > 0 && /il confronto/i.test(x.innerText || '')).pop(); if (!d) return /confronto con/i.test(JSON.stringify(JSON.parse(localStorage.getItem('cpm-v3')).player.log.slice(0, 3))) ? 'risposta data' : 'altro'; return [...d.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height > 0 && !/chiudi|✕|×/i.test(x.innerText || '')).length >= 2 ? 'domanda' : 'risposta data'; }); }
    if (process.env.CPM_FOTO) await page.screenshot({ path: `out/doppio-1935-conf-${ROSSO ? 'rosso' : 'verde'}.png` });
    const okC = esito === 'domanda' && !err.length; prove.push({ conf: true, ok: okC, esito });
    await page.close();
  }
  if (w === 360) { /* terzo caso, solo a 360x640: il CONTROLLO UNICO. 25 passi di carriera (save-c177-s5w20: patto, progetto, procuratore,
      impulsi, spogliatoio, settimane); a ogni passo il tasto principale della finestra in cima (o della Home) con un doppio tocco a 200 ms.
      Conta i casi in cui al secondo tocco sotto il dito c'e' un tasto NUOVO e se il clic del secondo tocco lo ha raggiunto. */
    const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
    await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1935 = 1; if (!sessionStorage.getItem('g1935')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1935', '1'); }
      window.__clic1935 = []; document.addEventListener('click', e => { const q = e.target && e.target.closest && e.target.closest('button,[role=button]'); window.__clic1935.push(q ? (q.innerText || '').replace(/\s+/g, ' ').slice(0, 34) : ''); }, false);/* in risalita sulla finestra: un clic fermato dalla guardia non arriva qui */ }, [CATENA, tg, ROSSO]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
    let passi = 0, nuovi = 0, premuti = 0, vuoti = 0; const quali = [];
    for (let k = 0; k < 25; k++) {
      const p = await page.evaluate(() => { const vis = x => { const r = x.getBoundingClientRect(); return r.height > 0 && r.width > 0 && !x.disabled; };
        const sopra = x => { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; const e = document.elementFromPoint(cx, cy); return e && (e === x || x.contains(e)) ? { x: cx, y: cy } : null; };
        const d = [...document.querySelectorAll('[role=dialog],.cpm-velo150,[data-cpm=pop224]')].filter(q => q.getBoundingClientRect().height > 0).pop(); let c = [];
        if (d) c = [...d.querySelectorAll('button')].filter(x => vis(x) && !/^(✕|×)$|chiudi la finestra/i.test((x.innerText || '').trim() + (x.getAttribute('aria-label') || '')));
        else { const all = [...document.querySelectorAll('button')].filter(vis); for (const R of [/^simula/i, /^⏭️ ?avanza settimana/i, /vivi la settimana/i, /prossimo momento/i, /^tocca per continuare/i]) { const t = all.find(x => R.test((x.innerText || '').replace(/\s+/g, ' ').trim())); if (t) { c = [t]; break; } } }
        for (const t of c) { const q = sopra(t); if (q) return { ...q, t: (t.innerText || '').replace(/\s+/g, ' ').slice(0, 34) }; } return null; });
      if (!p) { if (++vuoti < 4) { await sleep(2000); k--; continue; } break; } vuoti = 0; passi++;
      await page.touchscreen.tap(p.x, p.y); await sleep(200);
      const sotto = await page.evaluate(([x, y, t]) => { const e = document.elementFromPoint(x, y); const q = e && e.closest && e.closest('button,[role=button]'); if (!q || q.disabled) return null; const s = (q.innerText || '').replace(/\s+/g, ' ').slice(0, 34); return s === t ? null : s; }, [p.x, p.y, p.t]);
      const n0 = await page.evaluate(() => window.__clic1935.length);
      await page.touchscreen.tap(p.x, p.y); await sleep(1700);
      if (sotto) { nuovi++; const c2 = await page.evaluate(n => window.__clic1935.slice(n), n0); const preso = c2.some(c => c && c === sotto); if (preso) { premuti++; quali.push(`«${p.t}» → «${sotto}»`); } }
    }
    const okK = passi >= 10 && nuovi >= 3 && premuti === 0 && !err.length; prove.push({ cat: true, ok: okK, passi, nuovi, premuti, quali, err: err.length });
    await page.close();
  }
  const ok = prove.every(p => p.ok); esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${prove.map(p => p.cat ? `finestre a catena: ${p.passi} passi, ${p.nuovi} volte un tasto nuovo sotto il dito, ${p.premuti ? p.premuti + ' PREMUTI (' + p.quali.slice(0, 3).join(' · ') + ')' : 'nessuno premuto'}${p.passi < 10 || p.nuovi < 3 ? ' (non giudicato: troppo pochi passi o casi)' : ''}` : p.conf ? `doppio tocco su «Rifiuta» l'offerta (e su «Avanti →») → ${p.esito === 'domanda' ? 'il procuratore aspetta la risposta' : p.esito === 'risposta data' ? 'RISPOSTA AL PROCURATORE DATA PER SBAGLIO' : p.esito}` : `doppio tocco a ${p.gap} ms su «Salta il galà» → ${p.dopo === 'premi' ? 'restano i premi' : p.dopo === 'bilancio' ? 'PREMI SALTATI' : p.dopo}${p.dopo === 'premi' ? `, poi «Vai al bilancio» → ${p.poi}` : ''}${p.err ? ` · ${p.err} errori` : ''}`).join(' · ')} ${ok ? '✓' : '✗'}`);
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] doppio-1935: CADE (come deve)' : '[rosso] doppio-1935: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] doppio-1935: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
