/* [giro 3005 · PO-3234, Antonio 26/12 «Il sostieni il progetto ed il problema/idee è molto nascosto. Migliora anche il menù opzioni»] Nel filo, a 384x758 e a
   360x640 col testo +30%: in Adesso «Sostieni il progetto» e «Problemi e idee» si vedono e si toccano SENZA scorrere, non stanno sotto niente e non coprono la
   barra; in Opzioni gli stessi due sono la prima riga, i gruppi arrivano nell'ordine giusto, le righe hanno tutte la stessa forma (disegno, nome, freccia, alte
   almeno 44 e larghe uguali) e fanno quello che dicono. ROSSO CPM_ROSSO=1 (__CPM_NO_G3005). CPM_FOTO=cartella salva le foto. */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const A_ok = v => /^v\d+\.\d+\.\d+/.test(v), ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', cad = [];
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), b = await launchBrowser();
/* un tasto e' «in vista» se sta tutto nello schermo e al suo centro risponde lui */
const vista = (page, sel) => page.evaluate(s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return { t: e.innerText.replace(/\s+/g, ' ').trim(), su: Math.round(r.top), giu: Math.round(r.bottom), h: Math.round(r.height), w: Math.round(r.width), ico: !!e.querySelector('svg[data-ico2797]'), suo: !!x && (x === e || e.contains(x)), taglio: e.scrollWidth > e.clientWidth + 1 }; }), sel);
for (const [nome, W, H, testo] of [['384x758', 384, 758, ''], ['360x640 testo grande', 360, 640, '30'], ['412x915', 412, 915, '']]) {
  const dice = m => cad.push(nome + ': ' + m), page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), errori = [];
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 0; if (r) window.__CPM_NO_G3005 = 1; window.__APERTI = []; window.open = u => { window.__APERTI.push(String(u)); return null; };
    try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', t); } catch (e) {} }, [save, ROSSO, testo]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 400 });
  await sleep(2600); await page.evaluate(() => window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss()); await sleep(500);
  const foto = async k => { if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await page.screenshot({ path: path.join(FOTO, `${W}-${ROSSO ? 'rosso-' : ''}${k}.png`) }); } };
  await foto('adesso');
  /* [giro 3302] la riga sta in FONDO ad Adesso: si scorre fin li' e si giudica li' (sopra la barra, tasti alti 44, versione scritta) */
  await page.evaluate(() => { const n = document.querySelector('[data-cpm="servizi3005"]'); if (n) n.scrollIntoView({ block: 'end' }); for (let e = n; e; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 2) e.scrollTop = e.scrollHeight; }); await sleep(400); await foto('adesso-fondo');
  const ver = await page.evaluate(() => (document.querySelector('[data-cpm="versione3302"]') || {}).innerText || ''); if (!A_ok(ver)) dice('manca la versione in fondo ad Adesso: «' + ver + '»');
  const A = await vista(page, '[data-cpm="servizi3005"] button'), barra = await page.evaluate(() => { const e = document.querySelector('[data-cpm="barra2794"]'); return e ? Math.round(e.getBoundingClientRect().top) : 0; });
  console.log(nome, 'Adesso', JSON.stringify(A), 'barra', barra);
  if (A.map(x => x.t).join('|') !== 'Sostieni il progetto|Problemi e idee') dice('in Adesso mancano i due servizi: ' + (A.map(x => x.t).join('|') || 'nessuno'));
  for (const x of A) if (!x.suo || x.giu > barra || x.su < 0 || x.h < 44 || x.taglio) dice(`Adesso «${x.t}» non si tocca bene ${JSON.stringify(x)}`);
  if (A.length) { await page.click('[data-servizio="segnala"]'); await sleep(500); if (!await page.$('[data-cpm="segnala1573-pannello"]')) dice('«Problemi e idee» da Adesso non apre il riquadro'); else { await page.click('[data-cpm="segnala1573"] [aria-label="Chiudi"]'); await sleep(900); }
    await page.click('[data-servizio="sostieni"]').catch(() => {}); await sleep(200); if (!(await page.evaluate(() => window.__APERTI.length))) dice('«Sostieni il progetto» non apre niente'); }
  await page.click('[aria-label="Opzioni"]'); await sleep(900); await foto('opzioni');
  const C = await vista(page, '[data-cpm="cima3005"] button'), G = await page.evaluate(() => [...document.querySelectorAll('[data-gruppo3005]')].map(e => [e.dataset.gruppo3005, e.getBoundingClientRect().top]).sort((a, c) => a[1] - c[1]).map(x => x[0])), R = await vista(page, '[data-riga3005]');
  console.log(nome, 'Opzioni', G.join(' > '), R.length, 'righe');
  if (C.length !== 2) dice('in cima a Opzioni i riquadri sono ' + C.length); for (const x of C) if (!x.suo || x.giu > H || x.taglio) dice(`Opzioni «${x.t}» non in vista`);
  if (!/^La tua carriera > Guida > Lettura > Suono/.test(G.join(' > '))) dice('gruppi fuori ordine: ' + G.join(' > '));
  if (R.length < 7 || new Set(R.map(x => x.w)).size > 1 || R.some(x => !x.ico || x.h < 44 || x.taglio)) dice('righe di forme diverse: ' + JSON.stringify(R.map(x => [x.t.slice(0, 18), x.w, x.h, x.ico])));
  if (!R[0] || !/^Salva la carriera/.test(R[0].t) || !R[0].suo || R[0].giu > H) dice('«Salva la carriera» non si vede subito');
  if (await page.$('[data-cpm="servizi2794"]')) dice('resta la lista di prima');
  const doppi = await page.evaluate(() => [...document.querySelectorAll('[role=dialog] button')].filter(x => /problemi e idee|segnala un problema/i.test(x.innerText)).length); if (doppi > 1) dice('«Problemi e idee» compare due volte in Opzioni');
  if (R.length) { const g = await page.$('[data-cpm="guida922-rivedi"]'); if (!g) dice('manca la guida del primo giorno'); else { await g.scrollIntoViewIfNeeded(); await g.click(); await sleep(900); if (await page.$('[data-cpm="cima3005"]')) dice('la guida del primo giorno non riparte'); } }
  if (errori.length) dice('errori di pagina ' + errori.slice(0, 3).join(' · ')); await page.close(); }
await b.close(); srv.close();
for (const c of cad) console.log('  ✗ ' + c);
if (ROSSO) { const ok = cad.some(x => /mancano i due servizi/.test(x)) && cad.some(x => /fuori ordine/.test(x)); console.log(ok ? 'ROSSO come deve: servizi nascosti e lista di prima' : '✗ il rosso non cade'); process.exit(ok ? 0 : 1); }
console.log(cad.length ? '✗ opzioni-3005' : '✓ opzioni-3005: i due servizi sempre in vista, Opzioni per gruppi con righe uguali'); process.exit(cad.length ? 1 : 0);
