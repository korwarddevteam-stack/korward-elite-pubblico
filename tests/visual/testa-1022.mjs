#!/usr/bin/env node
/* [giro 1022 PO-1211] GUARDIANO «il colpo di testa si mura in piedi». Corpi accesi, 412x915, teatro acceso, una pagina nuova per scena.
   Per ogni scena con un colpo di testa dell'eroe (deriveHL, non difensiva) si forza l'esito «murato» (__CPM_FORCE_KIND blocked) e si
   leggono, fotogramma per fotogramma, le clip che suonano DAVVERO gli avversari di campo entro 4 u dal pallone (__CPM_GESTI1022: avatar
   disegnati, non il testimone del rimedio). Difetto = una scivolata (tackle/standTackle, peso >= 0,5) vicino al pallone; giusto = un
   colpo di testa del difensore e nessuna scivolata.
   Bracci: verde (default) e rosso (CPM_ROSSO=1 → __CPM_NO_G1022B): il verde passa se nessuna scena giudicata ha la scivolata e almeno
   una ha il colpo di testa del difensore; il rosso deve trovare la scivolata (altrimenti il guardiano e' cieco, uscita 2).
   Uso: node testa-1022.mjs  (CPM_SCENE=3 · CPM_FOTO=cartella · CPM_ROSSO=1). Uscita 0 verde · 1 rosso · 2 cieco. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1' || process.env.CPM_NO_G1022B === '1';
const N = +(process.env.CPM_SCENE || 3); const FOTO = process.env.CPM_FOTO || null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const SCENA_S = +(process.env.CPM_SCENA_S || 3.5);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function pagina() {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1022B = 1; }, ROSSO);
  await openMatch(page, port);
  await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
  await sleep(600); return page;
}
const scena = (page) => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
let page = await pagina();
const TOT = await page.evaluate(() => SITUATIONS.length);
const cat = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === 'header'; } catch (e) { return false; } }) })).filter(c => !c.def && c.k >= 0));
const scelte = []; for (let i = 0; i < Math.min(N, cat.length); i++) scelte.push(cat[Math.floor(i * cat.length / Math.min(N, cat.length))]);
console.log(`[testa-1022 ${ROSSO ? 'ROSSO' : 'verde'}] ${cat.length} scene di testa · misurate ${scelte.map(c => 'gi' + c.gi).join(', ')}`);
const R = [];
for (let i = 0; i < scelte.length; i++) {
  const { gi, k } = scelte[i];
  if (i > 0) { await page.close().catch(() => {}); page = await pagina(); }
  await page.evaluate(() => { delete window.__CPM_FORCE_KIND; delete window.__CPM_FORCE_OUTCOME; });
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), (gi + 61) % TOT).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.6) await sleep(80); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(page); const tR = Date.now(); let scivola = 0, testa = 0, n = 0, kind = null, foto = 0; const hB = [];
  while (Date.now() - tR < 90000) {
    const o = await page.evaluate(() => ({ t: window.__CPM_SCENET || 0, g: window.__CPM_GESTI1022 && window.__CPM_GESTI1022(4), k: (window.__CPM_STATE && window.__CPM_STATE().act || {}).kind })).catch(() => null);
    if (o) { if (o.t - c0 >= SCENA_S) break; kind = o.k || kind;
      if (o.g) { n++; const sv = o.g.p.some(p => p.w >= 0.5 && /^(tackle|standTackle)$/i.test(p.g || '')); const ts = o.g.p.some(p => p.w >= 0.5 && /header/i.test(p.g || ''));
        if (sv) scivola++; if (ts) { testa++; hB.push(o.g.by); }
        if (FOTO && (sv || ts) && foto < 1) { foto++; await page.screenshot({ path: `${FOTO}/testa-${ROSSO ? 'prima' : 'dopo'}-gi${gi}.jpg`, type: 'jpeg', quality: 80 }).catch(() => {}); } } }
    await sleep(100);
  }
  const row = { gi, kind, n, scivola, testa, hPallone: hB.length ? hB.slice().sort((x, y) => x - y)[hB.length >> 1] : null, giudicata: kind === 'blocked' && n >= 5 && (scivola + testa) > 0 };
  R.push(row); console.log('  ' + JSON.stringify(row));
}
await page.close().catch(() => {}); await b.close(); srv.close();
const giud = R.filter(r => r.giudicata);
console.log(`[testa-1022 ${ROSSO ? 'ROSSO' : 'verde'}] giudicate ${giud.length}/${R.length} · con scivolata ${giud.filter(r => r.scivola > 0).length} · col colpo di testa ${giud.filter(r => r.testa > 0).length}`);
if (giud.length < 2) { console.log('❌ CIECO: meno di 2 scene giudicate (muro senza gesto o esito non murato)'); process.exit(2); }
if (ROSSO) { const vede = giud.some(r => r.scivola > 0); console.log(vede ? '✅ ROSSO vede il difetto (scivolata sotto il colpo di testa)' : '❌ ROSSO non vede il difetto: guardiano cieco'); process.exit(vede ? 0 : 2); }
const ok = giud.every(r => r.scivola === 0) && giud.some(r => r.testa > 0); console.log(ok ? '✅ VERDE: il muro sulla testa e\' in piedi, di testa' : '❌ VERDE fallito: scivolata sotto il colpo di testa'); process.exit(ok ? 0 : 1);
