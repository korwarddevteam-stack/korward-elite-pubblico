#!/usr/bin/env node
/* [giro 1562 PO-1789] GUARDIANO: nella lotteria dei rigori calcia chi e' annunciato, e oltre l'undicesimo si ricomincia dal primo.
   Finale di coppa nazionale vera (salvataggio S12 col nome «... 714», corpi accesi, di notte), pareggio forzato al 90': la serie di questo
   seme va a oltranza (piu' di undici rigori per squadra). Testimoni: __CPM_SO1562 (tutta la serie coi nomi) e __CPM_G1562 (per ogni rigore
   mostrato: nome annunciato e nome del corpo che calcia). Verde: nessun «Compagno N»/«Avversario N», nessun rigorista oltre l'undicesimo
   diverso da quello di undici rigori prima, e corpo = nome annunciato sui primi 24 rigori (portieri compresi: sono l'undicesimo della serie; nel rosso bastano 4). CPM_ROSSO=1 arma __CPM_NO_G1562 e pretende
   almeno una delle due violazioni. Non giudicato (serie non lunga o meno di 4 rigori mostrati) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO;
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
{ const pl = save.player || save; pl.name = pl.name + ' 714'; }
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
await page.addInitScript(([s, r, n62]) => { window.__N62 = n62; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REC = 1; window.__CPM_TOD = 'night';
  window.__CPM_REALWAIT = 1; if (r) window.__CPM_NO_G1562 = 1; localStorage.setItem('cpm-match-speed', '1');
  if (!sessionStorage.getItem('__p1562')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1562', '1'); } }, [save, ROSSO, +(process.env.CPM_N1562 || (ROSSO ? 4 : 24))]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
const r0 = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const o = (p.calendar || []).find(m => !m.played && !m.type); if (!o) return 'nessuna giornata';
  const c = CLUBS.find(x => x.id === 'ars');
  const md = { ...o, matchday: 994, opponentId: c.id, opponentName: c.n, isHome: true, type: 'cup', competition: 'Coppa Nazionale', cupRound: 4, cupRoundName: 'Finale' };
  C.patch({ cup: { ...(p.cup || {}), active: true, eliminated: false, round: 4, currentRound: 4 }, calendar: [...(p.calendar || []).filter(m => m !== o && m.week !== o.week), md] }); return 'ok'; });
await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 714, policy: 'shot', tickMs: 150 }));
await sleep(8000);
await page.evaluate(() => window.__CPM_SO_FORCE(90));
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'shootout' && window.__CPM_SO1562, null, { timeout: 300000 }).catch(() => {});
await page.waitForFunction(() => (window.__CPM_G1562 || []).length >= (+window.__N62 || 4), null, { timeout: 400000 }).catch(() => {});
const SO = await page.evaluate(() => window.__CPM_SO1562 || null), G = await page.evaluate(() => window.__CPM_G1562 || []);
await b.close().catch(() => {}); srv.close();
const braccio = ROSSO ? 'rosso' : 'verde';
const H = (SO || []).filter(k => k.s === 'H'), A = (SO || []).filter(k => k.s === 'A');
if (!SO || Math.max(H.length, A.length) < 12 || G.length < (ROSSO ? 4 : 22)) { console.log(`rigoristi-1562 [${braccio}] NON GIUDICATO: serie ${H.length}+${A.length}, rigori mostrati ${G.length} ${errori.slice(0, 2).join(' | ')}`); process.exit(1); }
const generici = SO.filter(k => /^(Compagno|Avversario) \d+$/.test(k.n || '')).length;
const giro = [H, A].reduce((t, L) => t + L.filter((k, i) => i >= 11 && (k.h ? '*' : k.n) !== (L[i - 11].h ? '*' : L[i - 11].n)).length, 0);
const NG = Math.min(G.length, +(process.env.CPM_N1562 || (ROSSO ? 4 : 24))); const diversi = G.slice(0, NG).filter(g => !g.eroe && g.corpo !== g.testo).length;
const viol = generici + giro + diversi;
const ok = ROSSO ? viol > 0 : viol === 0;
console.log(`rigoristi-1562 [${braccio}] serie ${H.length}+${A.length} rigori · nomi generici ${generici} · fuori giro ${giro} · corpo diverso dal nome ${diversi}/${NG} (${G.slice(0, NG).map(g => g.testo + '→' + g.corpo).join(', ')}) → ${ok ? 'OK' : 'ROSSO'}`);
process.exit(ok ? 0 : 1);
