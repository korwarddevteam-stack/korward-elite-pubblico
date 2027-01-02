/* [giro 3757 · PO-3984, Antonio 29/12 «il menù opzioni miglioralo, rendilo più semplice ed intuitivo»] Nel filo, a 384x758 e 412x915 (testo normale) e a 360x640
   col testo al massimo: la prima pagina di Opzioni sta in uno schermo a 412x915 e a 384x758 si vedono subito tutte le cinque voci (col testo al massimo i tre comandi rapidi si vedono subito); suono, grandezza
   del testo e salvataggio si usano da li' e cambiano davvero le preferenze; ogni voce apre la sua pagina col suo titolo, ‹ e l'Indietro del telefono tornano alla
   prima, × chiude; volume a zero = spento e muoverlo lo riaccende; ritmo, copia, guida, privacy e misura ci sono tutti; niente scritte tagliate, tasti alti almeno 44.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3757 = la pagina unica di prima). CPM_FOTO=cartella salva le foto. */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', cad = [];
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), b = await launchBrowser();
const prova = async (nome, W, H, testo) => {
  const dice = m => cad.push(nome + ': ' + m), page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), errori = [];
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 0; if (r) window.__CPM_NO_G3757 = 1;
    try { if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', t); } } catch (e) {} }, [save, ROSSO, testo]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 90000, polling: 400 });
  await page.addStyleTag({ content: 'div:has(> [data-cpm="strumenti23"]){display:none!important}' }); /* gli strumenti di collaudo il giocatore non li ha */
  await sleep(2600); await page.evaluate(() => window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss()); await sleep(500);
  const foto = async k => { if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await page.screenshot({ path: path.join(FOTO, `${W}-${ROSSO ? 'rosso-' : ''}${k}.png`) }); } };
  const ls = k => page.evaluate(q => localStorage.getItem(q), k), audio = async () => JSON.parse(await ls('cpm-audio') || '{}');
  const stato = () => page.evaluate(() => { const D = document.querySelector('[role=dialog][aria-labelledby="opzioni234"]'); if (!D) return null; const P = D.querySelector('[data-cpm="pagina3757"]');
    const bt = [...D.querySelectorAll('button')].filter(x => x.offsetParent).map(e => { const r = e.getBoundingClientRect(); return { t: (e.getAttribute('aria-label') || e.innerText).replace(/\s+/g, ' ').trim(), h: Math.round(r.height), giu: Math.round(r.bottom), taglio: e.scrollWidth > e.clientWidth + 1 }; });
    return { titolo: D.querySelector('#opzioni234').innerText.trim(), alto: P.scrollHeight, vista: P.clientHeight, bt, righe: [...D.querySelectorAll('[data-riga3005]')].map(e => e.dataset.riga3005) }; });
  const sani = (s, dove) => { for (const x of s.bt) if (x.h < 44 || x.taglio) dice(`${dove}: «${x.t}» alto ${x.h}${x.taglio ? ', scritta tagliata' : ''}`); };
  await page.click('[aria-label="Opzioni"]'); await sleep(700); await foto('0-prima');
  let S = await stato(); console.log(nome, `prima pagina ${S.alto}/${S.vista}`, S.righe.join(' '));
  const uno = S.alto <= S.vista + 1; if (H > 900 && !uno) dice(`la prima pagina non sta in uno schermo (${S.alto} su ${S.vista})`);
  const ult = await page.evaluate(() => { const e = document.querySelector('[data-riga3005="info"]'); return e ? Math.round(e.getBoundingClientRect().bottom) : -1; }); console.log(nome, 'ultima voce a', ult, 'su', H); if (!testo && (ult < 0 || ult > H)) dice(`le cinque voci non si vedono tutte subito (${ult} su ${H})`);
  const rapidi = await page.$('[data-cpm="rapide3757"]'); if (!rapidi) { dice('mancano i comandi rapidi'); await page.close(); return; }
  sani(S, 'prima pagina'); const sv = S.bt.find(x => x.t === 'Salva la carriera'); if (!sv || sv.giu > H) dice('«Salva» non si vede subito');
  if (S.righe.join('|') !== 'audio|ritmo|guida|copia|info|menu') dice('voci ' + S.righe.join('|'));
  /* la lingua sta nella testata della prima pagina */
  if (await page.$$eval('[data-cpm="lingua-menu"] [role=radio]', x => x.map(e => e.getAttribute('aria-label') || e.textContent).join()) !== 'Italiano,English') dice('manca la scelta della lingua');
  if (await page.$eval('#opzioni234', e => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].map(r => Math.round(r.top))).size; }) > 1) dice('il titolo va a capo');
  /* suono */
  const m0 = !!(await audio()).mute; await page.click('[data-cpm="suono3757"]'); await sleep(200); if (!!(await audio()).mute === m0) dice('«Suono» non cambia niente');
  if (await page.getAttribute('[data-cpm="suono3757"]', 'aria-checked') !== String(m0)) dice('«Suono» non dice il suo stato'); await page.click('[data-cpm="suono3757"]');
  /* testo */
  const corpo = () => page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('[data-riga3005="audio"] span span')).fontSize)), p0 = await corpo();
  await page.click(`[data-cpm="gradini235"] [role=radio]:nth-child(${testo ? 1 : 3})`); await sleep(600); const p1 = await corpo(); if (await ls('cpm-testo-grande') !== (testo ? '0' : '30') || !(testo ? p1 < p0 : p1 > p0)) dice(`grandezza del testo: ${p0} → ${p1}`);
  if (!testo) await foto('0-prima-testo-massimo'); await page.click(`[data-cpm="gradini235"] [role=radio]:nth-child(${testo ? 3 : 1})`); await sleep(500);
  /* salva */
  await page.evaluate(() => localStorage.removeItem('cpm-v3')); await page.click('[data-cpm="salva3757"]'); await sleep(900); await foto('0-salvato'); if (!(await ls('cpm-v3'))) dice('«Salva» non salva');
  /* le pagine */
  for (const [k, t, guarda] of [['audio', 'Volumi e vibrazione', async () => {
      const v = async p => { await page.evaluate(q => { const e = document.querySelector('[data-cpm="vol3757-music"]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, q); e.dispatchEvent(new Event('input', { bubbles: true })); }, String(p)); await sleep(200); return { on: (await audio()).on.music, t: await page.evaluate(() => document.querySelector('[data-cpm="vol3757-music"]').closest('label').innerText.replace(/\s+/g, ' ')) }; };
      const z = await v(0), q = await v(60); if (z.on !== false || !/Spento/.test(z.t)) dice('musica a zero non e\' spenta ' + JSON.stringify(z)); if (q.on !== true || !/60%/.test(q.t)) dice('musica a 60 non si riaccende ' + JSON.stringify(q));
      if ((await page.$$('[data-cpm="volumi3757"] input')).length !== 5) dice('i volumi non sono 5'); }],
    ['ritmo', 'Ritmo e animazioni', async () => { for (const [c, key] of [['senza-fretta2248', 'cpm-senza-fretta'], ['scossa909', 'cpm-riduci-scossa'], ['riduci3757', 'cpm-riduci-anim']]) { const s = () => page.getAttribute(`[data-cpm="${c}"]`, 'aria-checked'), a = await s(); await page.click(`[data-cpm="${c}"]`); await sleep(150); const d = await s(); if (a === d || (await ls(key)) !== (d === 'true' ? '1' : '0')) dice(`${key}: ${a} → ${d}, salvato ${await ls(key)}`); await page.click(`[data-cpm="${c}"]`); await sleep(100); } }],
    ['guida', 'Rivedi le spiegazioni', async s => { if (s.righe.join('|') !== 'giorno|intro' && s.righe.join('|') !== 'giorno|partita|intro') dice('spiegazioni: ' + s.righe.join('|')); }],
    ['copia', 'Copia la carriera', async s => { if (s.righe.join('|') !== 'file|riepilogo') dice('copia: ' + s.righe.join('|')); }],
    ['info', 'Privacy e prestazioni', async s => { if (s.righe.join('|') !== 'privacy' || !await page.$('[data-cpm="misura1250-tasto"]')) dice('privacy o misura mancanti'); }]]) {
    await page.click(`[data-riga3005="${k}"]`); await sleep(400); S = await stato(); await foto(k); if (!S || S.titolo !== t) { dice(`«${k}» apre «${S && S.titolo}»`); continue; }
    sani(S, t); await guarda(S);
    if (k === 'audio' || k === 'info') await page.click('[aria-label="Indietro"]'); else await page.evaluate(() => history.back()); await sleep(700);
    S = await stato(); if (!S || S.titolo !== 'Opzioni') { dice(`da «${t}» Indietro porta a «${S && S.titolo}»`); if (!S) { await page.click('[aria-label="Opzioni"]'); await sleep(500); } } }
  await page.click('[data-riga3005="guida"]'); await sleep(300); await page.click('[data-cpm="guida922-rivedi"]'); await sleep(900); if (await stato()) dice('la guida del primo giorno non riparte');
  if (errori.length) dice('errori di pagina ' + errori.slice(0, 3).join(' · ')); await page.close(); };
/* la prima da sola (prepara la pagina tradotta), le altre due insieme */
await prova('384x758', 384, 758, ''); await Promise.all([prova('360x640 testo massimo', 360, 640, '30'), prova('412x915', 412, 915, '')]);
await b.close(); srv.close();
for (const c of cad) console.log('  ✗ ' + c);
if (ROSSO) { const ok = cad.some(x => /non sta in uno schermo/.test(x)) && cad.some(x => /mancano i comandi rapidi/.test(x)); console.log(ok ? 'ROSSO come deve: la pagina unica di prima' : '✗ il rosso non cade'); process.exit(ok ? 0 : 1); }
console.log(cad.length ? '✗ opzioni-3757' : '✓ opzioni-3757: Opzioni in uno schermo, cinque pagine, tutto funziona'); process.exit(cad.length ? 1 : 0);
