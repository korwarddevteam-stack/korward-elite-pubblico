/* [giro 1555 · testi contro fatti a fine partita e in conferenza] SONDA: carriera sintetica (eroe Attaccante), partite di campionato
   GIOCATE fino al fischio (playMatch + autoplay seminato), e ogni schermata dal prepartita al ritorno in Home: testo visibile, tasto
   premuto, contesto dell'intervista. Dopo ogni partita i fatti dal salvataggio (risultato registrato, gol, assist, voto, posizione,
   gol stagione). Il giocatore preme il primo tasto di ogni scelta. Scrive OUT (JSONL, una riga per partita).
   Env: CLUB (JSON), OVR, NOME, N (partite), SEED, OUT, W0 (settimana di partenza). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = process.env.CLUB || '{"id":"bol","n":"FC Felsineo","a":"FEL","p":74,"c":"#1e3a8a","c2":"#b91c1c","nat":"🇮🇹","lg":"Lega A"}';
const OVR = +(process.env.OVR || 74), NOME = process.env.NOME || 'Fine Partita', N = +(process.env.N || 8), SEED = +(process.env.SEED || 1555);
const OUT = process.env.OUT || '/tmp/f1555.jsonl';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(([CLUB, OVR, NOME]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; localStorage.setItem('cpm-match-speed', '2');
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = OVR);
  if (!sessionStorage.getItem('s1555')) { sessionStorage.setItem('s1555', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: NOME, nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: OVR, position: 'Attaccante', tutorialDone: true, popularity: 35,
    club: JSON.parse(CLUB), stats: st, form: 70, morale: 70, coachTrust: 62, fatigue: 10, contract: { duration: 4, wage: 9000, expiresAtSeason: 4 } } })); } }, [CLUB, OVR, NOME]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
if (process.env.FLAG) await page.addInitScript(F => { for (const k of F.split(',')) window[k] = 1; }, process.env.FLAG);/* [giro 1558] interruttori di prova */
const out = fs.createWriteStream(OUT);
const fatti = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const m = (p.matchHistory || []).slice(-1)[0] || null;
  const st = (typeof ordinaClassifica259 === 'function' ? ordinaClassifica259(p.standings || [], (a, b) => (b.pts || 0) - (a.pts || 0)) : (p.standings || []));
  const io = st.find(t => t && t.id === (p.club && p.club.id)) || {};
  return { s: p.season, w: p.week, nmh: (p.matchHistory || []).length, m, pos: st.findIndex(t => t && t.id === (p.club && p.club.id)) + 1, n: st.length, pts: io.pts, gd: (io.gf || 0) - (io.ga || 0), gap: st[0] && st[1] ? (st[0].pts - st[1].pts) : null,
    golS: p.goals, assS: p.assists, pres: p.matches, golTot: p.totalGoals, form: p.form, mor: p.morale, trust: p.coachTrust, role: p.squadRole, pop: p.popularity, scr: window.__CPM_CAREER.screen(),
    pMio: p.club && p.club.p, pOpp: (() => { try { const o = m && (CLUBS || []).find(c => c && (c.n === m.opponent || c.id === m.opponentId)); return o ? o.p : null; } catch (e) { return null; } })(),/* [giro 1558] forza delle due squadre */
    ultime: (p.matchHistory || []).slice(-5).map(x => x.won ? 'V' : x.drew ? 'N' : 'P').join('') }; });
const visibile = () => page.evaluate(() => { const t = (document.body.innerText || '').replace(/\n{2,}/g, '\n').slice(0, 2600);
  const iv = document.querySelector('[data-cpm="intervista231"]'); const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : null;
  return { t, iv: iv ? iv.getAttribute('data-ctx') : null, ph, scr: window.__CPM_CAREER ? window.__CPM_CAREER.screen() : null }; });
const RX_AV = /^(Continua|Chiudi|Prosegui|Avanti|OK|Ho capito|Fantastico|Salta|Diplomatico|Siamo pronti|Andiamo|Torna|Vai|Ritorna)/i;
async function rispondi() { const clic = [];
  for (let g = 0; g < 10; g++) { const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); if (!dl) return null;
      const bt = [...dl.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !/^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
      if (!bt.length) return null; const b = bt[0]; const tx = (b.innerText || '').trim().slice(0, 60); b.click(); return tx || '?'; }); if (!t) break; clic.push(t); await sleep(250); }
  for (let g = 0; g < 10; g++) { const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const sc = document.querySelector('section[data-cpm="scelte199"]'); if (!sc) return null;
      const chiusi = [...sc.querySelectorAll('button[aria-expanded="false"]')].filter(vis); if (chiusi.length) { chiusi.forEach(h => { try { h.click(); } catch (_e) {} }); return '(apro)'; }
      const bt = [...sc.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !b.hasAttribute('aria-expanded') && !/^(scegli|chiudi)/i.test((b.innerText || '').trim()) && !/^dec1253/.test(b.getAttribute('data-cpm') || ''));
      if (!bt.length) return null; const b = bt[0]; const tx = (b.innerText || '').trim().slice(0, 60); b.click(); return tx || '?'; }); if (!t) break; if (t !== '(apro)') clic.push('scelta: ' + t); await sleep(250); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); return clic; }
async function preClic() { return page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled);
  const x = bs.find(b => /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui|Avanti|Salta e gioca|Salta formazioni e ingresso/i.test(b.textContent || '') && !/Chiudi la stagione|Vivi la Settimana|Torna alla home/i.test(b.textContent || ''));
  if (x) { const t = x.textContent; x.click(); return t.slice(0, 80); } return null; }); }
async function clicca() { return page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled);
  const vieta = /Vivi la Settimana|Gioca|Simula|Nuova carriera|Esci|Elimina|Chiudi la stagione/i;
  const iv = document.querySelector('[data-cpm="intervista231"]'); if (iv) { const r = [...iv.querySelectorAll('button')].filter(b => b.offsetParent !== null); if (r[0]) { const t = r[0].textContent; r[0].click(); return 'risposta: ' + t.slice(0, 80); } }
  const x = bs.find(b => /^(Continua|Prosegui|Avanti|OK|Ho capito|Fantastico|Andiamo|Chiudi)/i.test((b.textContent || '').trim()) && !vieta.test(b.textContent || ''));
  if (x) { const t = x.textContent; x.click(); return t.slice(0, 80); }
  const dlg = document.querySelector('[role="dialog"]'); if (dlg) { const r = [...dlg.querySelectorAll('button')].filter(b => b.offsetParent !== null && !vieta.test(b.textContent || '')); if (r[0]) { const t = r[0].textContent; r[0].click(); return 'dialogo: ' + t.slice(0, 80); } }
  return null; }); }
let giocate = 0, nonReg = 0;
for (let it = 0; it < 400 && giocate < N; it++) {
  const md = await page.evaluate(() => { try { return !!window.__CPM_CAREER.thisWeekMd(); } catch (e) { return false; } });
  if (!md) { const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); if (r === 'opening-resolved' || r) {} continue; }
  const fermo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return !!(p.injured || p.injury || p.isSuspended); });/* [giro 1558] infortunato o squalificato: la settimana si simula */
  if (fermo) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); continue; }
  const risp = await rispondi(); const prima = await fatti(); const pm = await page.evaluate(() => window.__CPM_CAREER.playMatch());
  if (pm !== true) { await page.evaluate(() => { window.__CPM_CAREER.resolveOpening && window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); }); await sleep(300); if (pm === 'nomatch') await page.evaluate(() => window.__CPM_CAREER.step()); continue; }
  const sc = []; const pre = [];
  for (let k = 0; k < 30; k++) { const v = await visibile(); if (v.ph === 'playing') break; if (pre.length && pre[pre.length - 1].t === v.t) v.t = '(uguale)'; const c = await preClic(); pre.push({ ...v, c }); await sleep(900); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 40000 }).catch(() => {});
  await page.evaluate(s => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 150 }), SEED + giocate * 97);
  const t0 = Date.now(); let ph, ora = null; while (Date.now() - t0 < 480000) { ph = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null); if (ph === 'ended' || ph === 'ceremony') break; if (!ora) ora = await page.evaluate(() => { const m = (document.body.innerText || '').match(/🕐\s*(\d{1,2}):00/); return m ? +m[1] : null; }); await sleep(1000); }
  const tab = await page.evaluate(() => { try { const ev = ((typeof window.__CPM_EV === 'function' ? window.__CPM_EV() : window.__CPM_EV) || []);
    let top = null; try { const pg = window.__CPM_MOTORE_OBJ().pagelle(); for (const x of pg) if (x && typeof x.voto === 'number' && (!top || x.voto > top.voto || (x.voto === top.voto && x.eroe))) top = { nome: x.nome, voto: x.voto, eroe: !!x.eroe, team: x.team }; var med = {}; for (const t of ['home', 'away']) { const v = pg.filter(p => p && p.team === t && typeof p.voto === 'number').map(p => p.voto); med[t] = v.length ? +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2) : null; } var mio = (pg.find(p => p && p.eroe) || {}).team || null; } catch (e) {}
    return { ...window.__CPM_SCORE(), top, med: (typeof med !== 'undefined') ? med : null, mio: (typeof mio !== 'undefined') ? mio : null, gol: ev.filter(e => e && /"goal"/.test(JSON.stringify(e))) }; } catch (e) { return null; } });
  let ultimo = ''; let ferme = 0;
  for (let k = 0; k < 60; k++) { await sleep(1100); const v = await visibile();
    const home = v.scr === 'home' || v.scr === 'dashboard';
    if (v.t !== ultimo) { sc.push({ ...v, k }); ultimo = v.t; ferme = 0; } else ferme++;
    const c = await clicca(); if (sc.length) sc[sc.length - 1].c = (sc[sc.length - 1].c ? sc[sc.length - 1].c + ' | ' : '') + (c || '-');
    if (!c && home && ferme >= 1) break;
    if (!c && ferme > 6) await page.keyboard.press('Enter'); }
  const dopo = await fatti();
  /* [giro 1558] una gara non registrata (la partita non esce dalla fine, la settimana non avanza) NON si conta: prima la sonda
     riscriveva la stessa gara anche 14 volte di fila (misurato: p60_a 14 volte 1.1 0-4). Si prova a uscire e, dopo 3 di fila, ci si ferma. */
  if (!(dopo.nmh > prima.nmh)) { nonReg = (nonReg | 0) + 1; console.log('gara non registrata', nonReg, 'S' + dopo.s + ' W' + dopo.w);
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await page.keyboard.press('Escape').catch(() => {}); await sleep(800);
    await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); if (nonReg >= 4) break; continue; }
  nonReg = 0; giocate++;
  out.write(JSON.stringify({ g: giocate, risp, prima, dopo, tab, ora, fine: ph, pre, sc, errs: errs.splice(0) }) + '\n');
  console.log('partita', giocate, 'S' + dopo.s + ' W' + dopo.w, dopo.m ? `${dopo.m.homeScore}-${dopo.m.awayScore} gol ${dopo.m.goals} voto ${dopo.m.rating}` : '?', 'schermate', sc.length, 'pos', dopo.pos);
}
out.end(); await b.close(); srv.close();
