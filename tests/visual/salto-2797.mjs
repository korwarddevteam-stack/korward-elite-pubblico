/* [giro 2797 · prova da giocatore del 26/12 sulla 7.999.734] IL SALTO DELLE SETTIMANE NEL FILO, a 384x758 e a 360x640 col testo grande.
   VERDE: (A) in Tu, Squadra e Affari la freccia ha la sua scritta, intera; (B) una settimana con partita simulata costa DUE tocchi, i tasti del
   numero di settimane tengono il testo; (C) il risultato si legge in cima, poi non resta la settimana dopo; (D) la verifica del mister ferma la
   corsa finche' non rispondi tu, nessuna risposta e' coperta, dopo la risposta la corsa riparte; (E) «indietro» torna da dove sei venuto. ROSSO CPM_ROSSO=1 (interruttore spento): A e B cadono. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.argv.includes('--rosso');
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s1w15.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), cad = {}, cade = (k, t) => (cad[k] = cad[k] || []).push(t); let misure = 0;
const prova = async ([W, H, T]) => { const id = `${W}x${H}${T ? ' testo ' + T : ''}`, page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_G2794 = r ? 0 : 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); } catch (e) {} }, [save, ROSSO, T]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 });
  await sleep(1500);
  const sett = () => page.evaluate(() => window.__CPM_CAREER.snapshot().week), pigia = s => page.evaluate(s => { const e = document.querySelector(s); if (e) e.click(); return !!e; }, s);
  const aspetta = (f, a, ms) => page.waitForFunction(f, a, { timeout: ms, polling: 150 }).then(() => true, () => false);
  const strip = () => page.evaluate(() => (document.querySelector('[data-cpm="risposta2797"]') || {}).innerText || '');
  /* tutte le scelte della settimana si lasciano per dopo: qui si giudica il salto */
  for (const k of [1, 2, 3]) { await page.evaluate(k => { const e = document.querySelectorAll('.cpm-nav-tabs button')[k]; if (e) e.click(); }, k); await sleep(400);
    const f = await page.evaluate(() => { const e = document.querySelector('[data-cpm="freccia2794"]'); return e && { t: e.innerText.trim(), fuori: e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1 }; });
    if (!f || !/\p{L}{3}/u.test(f.t) || f.fuori) cade('A', `${id}: scheda ${k + 1} freccia ${JSON.stringify(f)}`); }
  /* (E) il trainer aperto dagli Attributi torna agli Attributi; poi le Coppe aperte da Squadra tornano a Squadra */
  if (!ROSSO) { const nav = k => page.evaluate(k => document.querySelectorAll('.cpm-nav-tabs button')[k].click(), k), ind = () => page.evaluate(() => ((document.querySelector('[data-cpm="dietro2794"]') || {}).innerText || '').trim());
    await nav(1); await sleep(400); await pigia('[data-cpm="eroe-attributi"]'); await sleep(400); await page.evaluate(() => { const e = [...document.querySelectorAll('button')].find(q => q.offsetParent && /trainer/i.test(q.innerText)); if (e) e.click(); }); await sleep(500); const i1 = await ind();
    await nav(2); await sleep(400); await pigia('[data-porta="coppe"]'); await sleep(500); const i2 = await ind(); /* in Primavera lo staff non c'e': il riquadro e' spento e si resta negli Attributi (portava a due pagine vuote) */ const u18 = (save.player.proStatus || 'u18') === 'u18'; if (!(u18 ? /Tu/ : /Attributi/).test(i1) || !/Squadra/.test(i2)) cade('E', `${id}: indietro dal trainer «${i1}», dalle Coppe «${i2}»`); await nav(0); await sleep(400); }
  const salta = async () => { await pigia('[data-cpm="freccia2794"]'); if (!await aspetta(() => !!document.querySelector('[data-cpm="quante2797"] button'), null, 3000)) return false;
    const q = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="quante2797"] button')].filter(e => e.scrollWidth > e.clientWidth + 1).length); if (q) cade('B', `${id}: ${q} tasti col testo fuori`); await pigia('[data-cpm="quante2797"] button'); return true; };
  const w0 = await sett(); if (!await salta()) cade('B', id + ': nessuna scelta delle settimane');
  else { if (!await aspetta(w => window.__CPM_CAREER.snapshot().week === w && !document.querySelector('[data-cpm="ferma2794"]'), w0 + 1, 15000)) cade('B', `${id}: dopo due tocchi settimana ${await sett()}, attesa ${w0 + 1}`);
    await sleep(500); const s1 = await strip(); if (!/^(Vinta|Pari|Persa) \d+-\d+/.test(s1.trim())) cade('C', `${id}: in cima «${s1}»`); misure++;
    /* la verifica del mister durante il salto */
    if (!await salta()) cade('D', id + ': il secondo salto non parte'); else { await sleep(150); await page.evaluate(() => { window.__CPM_CAREER.apriVerifica421(); }); await sleep(3000);
      const d = await page.evaluate(() => { const L = [...document.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 150 && r.height > 20 && e.closest('[role="dialog"],[data-cpm]') && /Rimanda a dopo/.test((e.parentElement || {}).innerText || '') || /Rimanda a dopo/.test(e.innerText); }); const R = L.length ? [...L[0].parentElement.querySelectorAll('button')] : [];
        return { n: R.length, coperti: R.filter(e => { const r = e.getBoundingClientRect(); return [r.top + 4, r.bottom - 4].some(y => !e.contains(document.elementFromPoint(r.left + r.width / 2, y))); }).map(e => e.innerText.slice(0, 40)), w: window.__CPM_CAREER.snapshot().week }; });
      if (d.n < 3 || d.coperti.length || d.w !== w0 + 1) cade('D', `${id}: verifica ${JSON.stringify(d)}, settimana attesa ${w0 + 1}`); misure++;
      await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /Rimanda a dopo/.test(e.innerText)); if (x) x.parentElement.querySelector('button').click(); });
      if (!await aspetta(w => window.__CPM_CAREER.snapshot().week === w, w0 + 2, 15000)) cade('D', `${id}: dopo la risposta la corsa non riparte (settimana ${await sett()})`);
      await sleep(500); const s2 = await strip(); if (s1 && s2 === s1) cade('C', `${id}: resta «${s2}» la settimana dopo`); } }
  await page.close(); };
await Promise.all([prova([384, 758, '']), prova([360, 640, '30'])]); await b.close(); srv.close();
for (const k in cad) cad[k].forEach(t => console.log(`  ✗ ${k} ${t}`));
const ok = ROSSO ? cad.A && cad.B && !cad.errori : !Object.keys(cad).length && misure === 4;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] salto-2797: ${ok ? (ROSSO ? 'cade dove deve' : 'VERDE') : 'NO'}`); process.exit(ok ? 0 : 1);
