#!/usr/bin/env node
/* [giro 2243 · PO-2470] SONDA (non guardiano): cosa resta a schermo della settimana fra due partite.
   Gioca una stagione intera con gli handler veri (__CPM_CAREER.step) e conta, settimana per settimana: che cosa esce (scelta, racconto, colloquio,
   intervista), se dopo la scelta resta qualcosa in Home, se c'e' la riga del mister, quante volte un attributo cresce e se il gioco lo dice.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node misura-2243.mjs [u18|pro] ; CPM_FLAG=__CPM_NO_G2243 per il braccio di prima */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FASI = process.argv[2] ? [process.argv[2]] : ['u18', 'pro']; const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
for (const fase of FASI) {
  const v = fase === 'u18' ? 52 : 66; const s = fase === 'u18' ? 1 : 3;
  const club = { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: fase === 'u18' ? undefined : 'Lega B' };
  const save = { phase: 'career', player: { name: 'Prova Settimana', nation: 'Italia', avatarId: 0, proStatus: fase, season: s, week: 1, weekLived: false, age: fase === 'u18' ? 16 : 20, ovr: v, tutorialDone: true, position: 'ATT', club,
    stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 15, matchHistory: [], log: [],
    contract: { duration: 3, wage: 2000, expiresAtSeason: s + 3 }, estateSeason955: s, campDone: true, presidentModalSeason: s, jerseyNumSeason: s, drawSeen: s, mercatoSeen: s, presentSeason: s } };
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  await page.addInitScript(([d, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; for (const x of f) window[x] = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, FLAG]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(500);
  const T = {}; const inc = (k) => { T[k] = (T[k] || 0) + 1; }; const imp = {}; const righe = []; let ultimo = null, fermo = 0;
  const vedi = () => page.evaluate(() => { const q = (s) => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 150) : ''; };
    return { fin: q('[data-cpm="settimana23"]'), box: q('[data-cpm="settimana1265"]') }; });
  for (let i = 0; i < 260; i++) {
    const p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p0.season !== s || p0.week > 38) break;
    const chiave = p0.week + '|' + p0.weekLived; if (chiave === ultimo) { if (++fermo > 8) { righe.push('BLOCCO w' + p0.week); break; } } else fermo = 0; ultimo = chiave;
    const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'error ' + e.message; } }); await sleep(260);
    if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(200); continue; }
    if (r === 'lived') { inc('settimane vissute'); const m = await vedi(); const p1 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
      const idI = (p1.recentImpulses || []).length !== (p0.recentImpulses || []).length ? p1.recentImpulses.slice(-1)[0] : null; if (idI) imp[idI] = (imp[idI] || 0) + 1;
      const tipo = idI ? 'scelta' : p1.smLast !== p0.smLast ? 'spogliatoio' : m.fin ? 'altra finestra' : m.box ? 'racconto' : 'altro'; inc('· ' + tipo);
      const sc = await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(200); const d = await vedi();
      inc(d.box ? 'resta qualcosa in Home' : 'non resta niente in Home'); const ap = await page.$('[data-cpm="settimana1265-apri"]'); let c = '';
      if (ap) { try { await ap.click({ timeout: 1500 }); await sleep(120); c = (await vedi()).box; } catch (e) {} } if (/il mister|l.allenatore/i.test(c)) inc('riga del mister visibile');
      if (process.env.CPM_TUTTO) righe.push(`w${p0.week} ${tipo} ${idI || ''} ${sc} | ${c || d.box}`); }
    else { const p1 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p1.week !== p0.week) { inc('settimane passate'); const su = Object.keys(p1.stats).filter(k => p1.stats[k] > p0.stats[k]); if (su.length) { inc('crescita (settimane)'); const d = await vedi(); if (/allenament/i.test(d.box)) inc('crescita detta in Home'); if (process.env.CPM_TUTTO) righe.push(`   → w${p1.week} +${su.join(',')} | ${d.box}`); } } }
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(80);
  }
  const f = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  console.log(`== ${fase} ${FLAG.join(',')} · arrivo s${f.season} w${f.week} ovr ${f.ovr} morale ${f.morale} pop ${f.popularity} fiducia ${f.coachTrust} · errori ${err.length} ${err[0] || ''}`);
  for (const [k, n] of Object.entries(T)) console.log(String(n).padStart(4) + ' ' + k);
  console.log('impulsi diversi ' + Object.keys(imp).length + ' · ripetuti ' + Object.entries(imp).filter(x => x[1] > 1).map(x => x[0] + '×' + x[1]).join(', ')); if (righe.length) console.log(righe.join('\n'));
  await page.close();
}
await b.close(); srv.close();
