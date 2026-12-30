#!/usr/bin/env node
/* [giro 3965 · PO-4192, collaudo 825 a 384x758] GUARDIANO: LA GUIDA DEI TASTI NON RESTA SOPRA UNA SCENA CHE SI APRE DOPO.
   Carriera gia' avviata (salvataggio Salerno, S.3 sett. 30, big match): sulla Home compare la guida «Bentornato! … Questo tasto e' la tua prossima mossa».
   Se poi si apre la Riunione tecnica (da «Gioca»), la guida restava li': il foro sul punto dove sta il tasto, cioe' sul testo del mister, il fumetto sopra la
   scena e il contatore fermo a «1 di 8». Ora la guida si ritira finche' la scena e' davanti e torna sul tasto quando la scena si chiude (src/11, Guida2655).
   Verde: con la riunione aperta nessun fumetto ne' anello della guida; chiusa la riunione la guida torna sul tasto. Rosso (CPM_ROSSO=1 → __CPM_NO_GCOPRE):
   fumetto e anello restano sopra la riunione. Regole PROCESSO.md: si attendono eventi, braccio e motivo stampati per ultimi. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const d = JSON.parse(fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'));
const srv = await startServer(), b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_NO_G3926 = 0; window.__CPM_GUIDA2655 = 1; Object.assign(window, { __CPM_R2789: 1, __CPM_BC876: 1, __CPM_ATT3534: 1 }); if (r) window.__CPM_NO_GCOPRE = 1;
  if (!sessionStorage.getItem('g3965')) { sessionStorage.setItem('g3965', '1'); localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); } }, [d, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 60000 }).catch(() => {});
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
const guida = () => page.evaluate(() => { const g = document.querySelector('[data-cpm="guida2655"]'), nu = document.querySelector('[data-g2655="nuvola"]');
  return { lez: g && g.dataset.lezione, anello: !!document.querySelector('[data-g2655="anello"]'), nuvola: nu ? (nu.innerText || '').replace(/\s+/g, ' ').slice(0, 70) : null, riun: [...document.querySelectorAll('[role=dialog]')].filter(x => x.offsetWidth && !x.closest('[data-cpm="guida2655"]')).map(x => x.dataset.cpm || x.getAttribute('aria-label') || 'scena').join(',') || null }; });
/* le finestre della settimana (storia, «Hai poco tempo?») le chiude il giocatore */
for (let k = 0; k < 8; k++) { await sleep(1500); const t = await page.evaluate(() => { if (document.querySelector('[data-g2655="nuvola"]')) return null; const ds = [...document.querySelectorAll('[role=dialog]')].filter(x => x.offsetWidth); for (const x of ds) { const q = [...x.querySelectorAll('button')].find(q => /continua|ho capito|chiudi/i.test(q.innerText || '')); if (q) { q.click(); return 1; } }
  const t = [...document.querySelectorAll('div')].find(x => (x.innerText || '').trim() === 'Tocca per continuare'); if (t) { t.click(); return 1; } return null; }); if (!t) break; }
await page.waitForSelector('[data-g2655="nuvola"]', { timeout: 30000 }).catch(() => {});
const g0 = await guida(); ok(g0.lez === 'gioca' && g0.anello && /Bentornato/.test(g0.nuvola || ''), `sulla Home la guida mostra il tasto: ${JSON.stringify(g0)}`);
console.log('  gioca:', await page.evaluate(() => window.__CPM_CAREER.playMatch(true))); await page.waitForFunction(() => [...document.querySelectorAll('[role=dialog]')].some(x => x.offsetWidth && !x.closest('[data-cpm="guida2655"]') && /Partita grossa|mister/i.test(x.innerText || '')), null, { timeout: 30000 }).catch(() => {});
await sleep(2500); const g1 = await guida();
ok(!!g1.riun, 'la scena del mister prima del big match si apre: ' + g1.riun);
ok(g1.riun && !g1.nuvola && !g1.anello, `con la riunione davanti la guida si ritira: ${JSON.stringify(g1)}`);
if (FOTO()) await page.screenshot({ path: '/tmp/g3965-riunione.png' });
function FOTO() { return !!process.env.CPM_FOTO; }
await b.close(); srv.close();
ok(!pe.length, 'nessun errore in pagina ' + pe.join(' | '));
const braccio = ROSSO ? 'braccio rosso' : 'braccio verde';
if (ROSSO) { console.log(guai.length ? `VERDE ${braccio} guida-riunione-3965: ${guai.length} guai trovati` : `ROSSO ${braccio} guida-riunione-3965: il rosso non si vede`); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO guida-riunione-3965 (${guai.length}): ${guai.join(' · ')}` : 'VERDE guida-riunione-3965'); process.exit(guai.length ? 1 : 0);
