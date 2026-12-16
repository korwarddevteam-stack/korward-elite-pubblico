#!/usr/bin/env node
/* [giro 977 · PO-1126, decisione PO 09/12 «la tab Classifica mostra la classifica riallineata»] GUARDIANO classifica-977.
   Con un'OFFERTA APERTA di un club di un'altra lega, la tab Classifica di QUELLA lega mostra la stessa tabella dell'anteprima dell'offerta
   (e quindi della firma, giro 447/927). Prima: la tab mostrava la classifica del mondo (calcWorldStandings) e la posizione del club
   differiva nel 55% dei salti (misurato dal giro 927).
   VERDE: per ogni caso (club diversi, settimane 20 e 38) tabella della tab (testimone __CPM_G977: id:punti:giocate nell'ordine)
   = tabella dell'anteprima (__CPM_ANTE212) = classifica salvata dopo «Accetta»; almeno un caso dove la tabella del mondo differisce
   (altrimenti il guardiano passerebbe a vuoto). Senza offerta aperta la tab mostra il mondo (nessun testimone).
   ROSSO __CPM_NO_G977 (CPM_ROSSO977=1): la tab torna al mondo → almeno un caso deve differire dall'anteprima.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node classifica-977.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
const ROSSO = process.env.CPM_ROSSO977 === '1';
const leggi = f => { const j = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url))); let v = j['cpm-v3'] || j; if (typeof v === 'string') v = JSON.parse(v); return v.player ? v : { phase: 'career', player: v }; };
const S20 = leggi('save-c177-s5w20.json'), S38 = leggi('save-190-s12-ovr93.json');
const CASI = [{ id: 'w20-a', save: S20, k: 0 }, { id: 'w20-b', save: S20, k: 3 }, { id: 'w38-a', save: S38, k: 0 }];
const srv = await startServer(); const b = await launchBrowser(); const fails = [], out = [];
for (const k of CASI) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_REC = true; if (r) window.__CPM_NO_G977 = 1; if (!sessionStorage.getItem('g977')) { sessionStorage.setItem('g977', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); } }, [k.save, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  const club = await page.evaluate(({ k }) => {
    const g = JSON.parse(localStorage.getItem('cpm-v3')).player; const ov = g.leagueOverrides || {}; const L = c => ov[c.id] || c.lg;
    const mio = (g.standings || []).map(r => r.id); const lgMio = L(g.club);
    const lista = CLUBS.filter(x => !x.isU18 && x.lg && L(x) !== lgMio && !mio.includes(x.id) && CLUBS.filter(y => L(y) === L(x) && !y.isU18).length >= 10);
    const c = lista[(k * 7) % lista.length]; window.__CPM_ANTE212 = null; window.__CPM_G977 = null;
    window.__CPM_CAREER.setOffer({ club: c, type: 'trasferimento', wage: 900, duration: 2, fee: 1 });
    return { id: c.id, n: c.n, lg: L(c) };
  }, { k: k.k });
  await sleep(1200);
  const ante = await page.evaluate(() => window.__CPM_ANTE212 || null);
  await page.evaluate(() => window.__CPM_CAREER.goTab('standings')); await sleep(800);
  await page.evaluate(lg => { const s = document.querySelector('select[data-cpm="lega23"]'); if (s) { const set = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set; set.call(s, lg); s.dispatchEvent(new Event('change', { bubbles: true })); } }, club.lg);
  await attendiSalvataggio543(page, { motivo: 'classifica-977: salvataggio dopo il cambio di lega' });
  const tab = await page.evaluate(() => window.__CPM_G977 || null);
  const mondoTab = await page.evaluate(({ lg }) => { const g = JSON.parse(localStorage.getItem('cpm-v3')).player; return calcWorldStandings(lg, g.season || 1, g.week || 1, g.leagueOverrides || {}).map(t => (t.id || t.n) + ':' + (t.pts | 0) + ':' + (t.played | 0)).join(','); }, { lg: club.lg });
  out.push({ caso: k.id, mondoDiverso: !!(ante && ante.tab !== mondoTab), club: club.id, lg: club.lg, ante: ante && ante.pos, tab: tab && tab.pos, uguale: !!(ante && tab && ante.tab === tab.tab), mondo: ante && ante.fonte, errs });
  await ctx.close();
}
await b.close(); srv.close();
out.forEach(o => console.log(JSON.stringify(o)));
if (!ROSSO) {
  for (const o of out) { if (!o.ante || !o.tab) fails.push(`${o.caso}: non giudicato (ante=${o.ante}, tab=${o.tab})`); else if (!o.uguale) fails.push(`${o.caso}: tabella della tab ≠ anteprima`); if (o.errs.length) fails.push(`${o.caso}: errori pagina ${o.errs[0]}`); }
  if (!out.some(o => o.mondoDiverso)) fails.push('nessun caso dove la classifica del mondo differisce dall\'anteprima: il guardiano passerebbe a vuoto');
  if (fails.length) { console.log('❌ classifica-977'); fails.forEach(x => console.log('  · ' + x)); process.exit(1); }
  console.log(`✅ classifica-977 verde ${out.length}/${out.length}: tab Classifica = anteprima`); 
} else {
  /* braccio rosso: con __CPM_NO_G977 il testimone non esiste (la tab torna al mondo) → il guardiano deve uscire 1 */
  const ko = out.filter(o => !o.tab || !o.uguale);
  console.log(ko.length ? `❌ classifica-977 ROSSO ATTESO: ${ko.length}/${out.length} casi senza la tabella riallineata` : '✅ rosso NON si vede');
  process.exit(ko.length ? 1 : 0);
}
