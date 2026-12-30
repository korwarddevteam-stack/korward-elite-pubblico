/* [giro 3794 · PO-4021] GUARDIANO «SE L'APP SI CHIUDE ANCORA MENTRE RIENTRA, LA PARTITA A META' NON SI PERDE».
   Partita vera fino al 12', poi il processo della pagina viene ucciso (Page.crash, nessun evento d'uscita) e l'app riaperta piu' volte, uccisa
   ogni volta un secondo dopo il rientro. VERDE: per cinque rientri di fila si torna in campo al minuto lasciato; al sesto si rinuncia (niente
   crollo senza fine) e l'istantanea sparisce. ROSSO (--rosso, __CPM_NO_G3794): al secondo rientro la partita non c'e' piu'.
   Uso: node rientro-3794.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' });
await ctx.addInitScript(([o, f]) => { window.__CPM_GLB = false; window.__CPM_RESUME_TEST = 1; f.forEach(k => window[k] = 1); if (!localStorage.getItem('z')) { localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('z', '1'); } }, [SAVE, ROSSO ? ['__CPM_NO_G3794', '__CPM_NO_G3795'/* dal giro 3795 l'istantanea si scrive anche subito al rientro */] : []]);
let page; const guasti = [];
const apri = async () => { page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => { guasti.push('errore di pagina: ' + e.message.slice(0, 160)); });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' }); await page.waitForFunction(() => document.getElementById('root')?.children.length > 0); await sleep(1200);
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); };
const sn = () => page.evaluate(() => { const s = localStorage.getItem('cpm-match-resume'); return { clock: s ? JSON.parse(s).clock : null, ph: window.__CPM_PHASE && window.__CPM_PHASE(), ck: window.__CPM_CLOCK && window.__CPM_CLOCK() }; });
const uccidi = async () => { const c = await ctx.newCDPSession(page); c.send('Page.crash').catch(() => {}); await sleep(600); await page.close().catch(() => {}); };
await apri(); await sleep(600);
await page.evaluate(() => { window.__CPM_CAREER.dismiss(); return window.__CPM_CAREER.playMatch(); }); await sleep(2000);
await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5, policy: 'seeded', tickMs: 300 }));
for (let i = 0; i < 300; i++) { await sleep(500); const s = await sn(); if (s.ck >= 12) break; }
await page.evaluate(() => window.__CPM_AUTOPLAY(false));
let prima = null; for (let i = 0; i < 40; i++) { prima = await sn(); if (prima.clock >= 12) break; await sleep(500); }
console.log('minuto lasciato', prima.clock); if (!(prima.clock >= 12)) guasti.push('NON GIUDICATO: istantanea mai arrivata al 12\'');
const visti = [];
for (let g = 1; g <= (ROSSO ? 2 : 6); g++) {
  await uccidi(); await apri(); let s = null; for (let i = 0; i < 50; i++) { s = await sn(); if (s.ph) break; await sleep(100); } await sleep(1000);
  visti.push(s.ph ? s.ck : null); console.log(`rientro ${g}: ${s.ph ? 'in campo al ' + s.ck + "'" : 'partita persa'}`); }
for (let g = 0; g < visti.length; g++) { const c = visti[g];
  if (g < 5 && !(c >= prima.clock)) guasti.push(`rientro ${g + 1}: ${c == null ? 'partita persa' : 'minuto ' + c}`);
  if (g === 5 && (c != null || (await sn()).clock != null)) guasti.push('sesto rientro: si continua a riprovare senza fine'); }
await Promise.race([b.close(), sleep(5000)]); srv.close();
const cade = guasti.length > 0, vero = guasti.some(x => /^rientro 2: partita persa/.test(x)) && !guasti.some(x => /^NON|errore|rientro 1/.test(x));
console.log(guasti.join('\n')); const ok = ROSSO ? vero : !cade;
console.log(ok ? `✅ rientro-3794 ${ROSSO ? 'rosso: senza la correzione la partita va persa' : 'verde'}` : `❌ rientro-3794 ${ROSSO ? 'il rosso non si vede' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
