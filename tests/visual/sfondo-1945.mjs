#!/usr/bin/env node
/* [giro 1945 · PO-2172] GUARDIANO: APP IN SECONDO PIANO = PARTITA IN PAUSA. Partita aperta col banco, gioco fluido col cronometro che
   corre; poi la pagina si nasconde (visibilityState «hidden» + evento visibilitychange, come quando sul telefono si cambia app) per
   30 s e torna visibile.
   VERDE: mentre e' nascosta il cronometro non avanza (al massimo 1 minuto: un passo gia' in volo), al ritorno c'e' il velo PAUSA, e un
   tocco sul velo fa ripartire il cronometro (>= 1 minuto entro 40 s). ROSSO (__CPM_NO_G1945): in 30 s nascosta il cronometro avanza di
   almeno 3 minuti. «Non giudicato» (gioco fluido mai raggiunto, cronometro fermo gia' prima) = rosso. CPM_ROSSO1945=1 solo il rosso. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const NASCOSTA = 30000;
const SOLO_ROSSO = process.env.CPM_ROSSO1945 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1945 = 1; let v = 'visible';
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => v === 'hidden' });
    window.__VIS1945 = x => { v = x; document.dispatchEvent(new Event('visibilitychange')); }; }, rosso);
  const o = { rosso };
  try {
    await openMatch(page, port, { skipLoadAll: true });
    const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    const ck = () => page.evaluate(() => window.__CPM_CLOCK ? window.__CPM_CLOCK() : null).catch(() => null);
    for (let i = 0; i < 120 && (await fase()) !== 'playing'; i++) await sleep(250);
    if ((await fase()) !== 'playing') { o.err = 'gioco fluido mai raggiunto (' + (await fase()) + ')'; return o; }
    { const z = await ck(); for (let i = 0; i < 120 && (await ck()) === z; i++) await sleep(500); }/* il fischio d'inizio aspetta i corpi */
    /* [giro 3067 PO-3294] un momento saliente al 6' fermava il cronometro da solo: il rosso avanzava di 2' e il verde «non ripartiva» (fase hl_intro).
       Le scelte le fa il pilota (che in pausa non agisce) e la finestra nascosta dura 30 s nei due bracci: il gioco ha il tempo di passare il momento. */
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1945, policy: 'seeded', tickMs: 300 }));
    const c0 = await ck(); await sleep(4000); const c1 = await ck(); o.primaMin = c1 - c0;
    if (!(o.primaMin >= 1)) { o.err = `cronometro fermo gia' prima (${c0}→${c1})`; return o; }
    await page.evaluate(() => window.__VIS1945('hidden')); const h0 = await ck(); const f0 = await fase(); await sleep(NASCOSTA); const h1 = await ck(); o.nascostaMin = h1 - h0; o.faseMossa = (await fase()) !== f0;
    await page.evaluate(() => window.__VIS1945('visible')); await sleep(800);
    o.velo = await page.evaluate(() => /per riprendere/i.test(document.body.innerText));
    if (o.velo) { await page.evaluate(() => { const v = [...document.querySelectorAll('[data-pausa417ok]')].find(e => /per riprendere/i.test(e.textContent || '')); if (v) v.click(); }); await sleep(300); }
    const r0 = await ck(); for (let i = 0; i < 80 && (await ck()) - r0 < 1; i++) await sleep(500); o.dopoMin = (await ck()) - r0; o.faseDopo = await fase();
    return o;
  } finally { await ctx.close(); }
}
const rosso = await braccio(true); console.log('[rosso]', JSON.stringify(rosso));
const verde = SOLO_ROSSO ? null : await braccio(false); if (verde) console.log('[verde]', JSON.stringify(verde));
await b.close(); srv.close();
let ok = true;
if (rosso.err) { console.log('❌ rosso non giudicato: ' + rosso.err); ok = false; }
else if (rosso.nascostaMin < 3) { console.log(`❌ il rosso non separa: nascosta il cronometro avanza solo di ${rosso.nascostaMin}'`); ok = false; }
else console.log(`✅ rosso 1945: con l'app nascosta la partita va avanti da sola (${rosso.nascostaMin}' in 30 s)`);
if (verde) {
  if (verde.err) { console.log('❌ FAIL sfondo-1945: non giudicato, ' + verde.err); ok = false; }
  else { const ko = [];
    if (verde.nascostaMin > 1) ko.push(`nascosta il cronometro avanza di ${verde.nascostaMin}'`);
    if (verde.faseMossa) ko.push('nascosta la partita cambia fase');
    if (!verde.velo) ko.push('al ritorno niente velo PAUSA');
    if (!(verde.dopoMin >= 1)) ko.push(`dopo il tocco il cronometro non riparte (${verde.dopoMin}')`);
    if (ko.length) { console.log('❌ FAIL sfondo-1945: ' + ko.join(' · ')); ok = false; }
    else console.log(`✅ PASS sfondo-1945: nascosta ${verde.nascostaMin}' in 30 s (rosso ${rosso.nascostaMin}'), al ritorno velo PAUSA, dopo il tocco +${verde.dopoMin}' entro 40 s`); }
}
process.exit(ok ? 0 : 1);
