// [giro 1297 · PO-1524] Coppe con la Coppa Nazionale in corso e nessun turno giocato: la scheda dice CONTRO CHI e QUANDO si gioca
// il prossimo turno (stato «in attesa» con la settimana), invece del solo «Tabellone non ancora disputato». Il banco apre la stagione
// nuova (startNewSeason, gli stessi passaggi del gioco: la coppa nasce li') e va nella scheda Coppe. Verde + rosso (__CPM_NO_G1297).
// Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/coppa-1297/.
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/coppa-1297'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1297 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  const dentro = await entraInCarriera(page, errori);
  const ns = dentro && await page.evaluate(() => window.__CPM_CAREER.startNewSeason()) === true; await sleep(2500);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('coppe'); }); await attendiSalvataggio543(page, { motivo: 'coppa-1297 r.22' });
  // il prossimo turno vero, dal calendario del salvataggio in pagina
  const atteso = await page.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('cpm-v3') || 'null'); const p = (s && s.player) || s || {}; const m = (p.calendar || []).filter(x => x && !x.played && (x.type === 'cup' || x.cupRound)).sort((a, c) => (a.week || 0) - (c.week || 0))[0]; return m ? { opp: m.opponentName, w: m.week } : null; } catch (e) { return null; } });
  const r = await page.evaluate(() => { const st = document.querySelector('[data-stato1260="attesa"][data-cpm="coppa1297"]'); const t = st ? st.innerText.replace(/\s+/g, ' ') : ''; const vecchio = /Tabellone non ancora disputato/.test(document.body.innerText); return { t, vecchio }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const okOpp = atteso && atteso.opp ? r.t.includes(atteso.opp) : /Contro /.test(r.t), okW = atteso && atteso.w ? r.t.includes('sett. ' + atteso.w) : /sett\. \d+/.test(r.t);
  const ok = ns && !!r.t && okOpp && okW && !r.vecchio;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: stagione nuova ${ns ? 'si' : 'no'} · prossimo turno atteso ${atteso ? atteso.opp + ' sett. ' + atteso.w : '?'} · scheda «${r.t.slice(0, 90)}» · vecchia frase ${r.vecchio ? 'si' : 'no'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] coppa-1297: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
