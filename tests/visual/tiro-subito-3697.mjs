#!/usr/bin/env node
/* [giro 3697 · PO-3924] GUARDIANO: IL TIRO CHE CI SEGNANO VOLA COME UN TIRO (Antonio 25/12 «le conclusioni sono veramente poco naturali»).
   Otto scene difensive forzate con gol subito, corpi accesi, teatro acceso. Il pallone si legge a ogni fotogramma sull'orologio dello schermo (__CPM_SCENET, senza il rallentatore).
   Per ogni scena: velocita' media del volo (dal calcio alla linea, saltati i primi 0,15 s) e quanto il calcio parte piu' indietro (verso il centrocampo) di dove il pallone era arrivato negli 0,6 s prima.
   Verde: tutte giudicate, ogni volo fra 16 e 32 u/s, mai piu' di 0,8 u all'indietro. Rosso (__CPM_NO_G3697): almeno tre voli sotto 15 u/s e gi134 (il pallone tornava sulla testa dell'eroe) all'indietro di oltre 1,0 u (giro 4074: su GitHub 1,14, sul banco 1,97; il verde arriva a 0,72).
   Una scena non giudicata si rifa' fino a due volte su una pagina nuova, poi e' rossa. CPM_BRACCIO=verde|rosso · CPM_GI=33,45 · CPM_DUMP=1 · CPM_LENTO=4 (processore rallentato) */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const CASI = (process.env.CPM_GI || '33,45,138,132,134,44,133,36').split(',').map(Number), PAR = +(process.env.CPM_PAR || 2);
async function apri(rosso) { const page = await b.newPage({ viewport: { width: 256, height: 505 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_NO_ESITO2112 = 1; if (r) window.__CPM_NO_G3697 = 1; window.__S97 = [];
    const t = () => { requestAnimationFrame(t); try { if (window.__CPM_PHASE() !== 'hl_result') return; const B = window.__CPM_BALL(), T = window.__CPM_SCENET || 0; if (B && __S97.length < 6000) __S97.push([T, B.x - 50, B.worldY, (B.y - 50) * 0.6]); } catch (e) { /* fuori partita */ } }; requestAnimationFrame(t); }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 180000 }).catch(() => {}); await sleep(500); if (process.env.CPM_LENTO) await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPM_LENTO }); return page; }
async function scena(page, gi) { const st = () => page.evaluate(() => window.__CPM_SCENET || 0), dopo = async (n, ms) => { const s = await st(), t = Date.now(); while (Date.now() - t < ms && (await st()) - s < n) await sleep(80); };
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await dopo(1.2, 60000);
  /* [giro 3760] si sceglie a scena pronta: fase di scelta e pallone fermo per 0,25 s di scena. Sul runner lento capitava di scegliere col pallone ancora a centrocampo (gi33 «da 33 u, 34,6 u/s»), cosa che un giocatore non puo' fare */
  for (let i = 0; i < 40; i++) { const leggi = () => page.evaluate(() => { const B = window.__CPM_BALL(); return [window.__CPM_PHASE() === 'hl_choose', B.x, B.y]; }), a = await leggi(); await dopo(0.25, 8000); const c = await leggi(); if (a[0] && c[0] && Math.hypot(a[1] - c[1], a[2] - c[2]) < 0.4) break; }
  await page.evaluate(g => { const j = window.__CPM_SITS[g].actions.findIndex(a => a.fail === 'goal_against'); window.__CPM_FORCE_OUTCOME = 'fail'; window.__S97 = []; window.__CPM_RESOLVE(j); }, gi); await dopo(4.2, 150000);
  /* un campione per passo di almeno 0,03 s di scena */
  const R = []; for (const r of await page.evaluate(() => window.__S97)) if (!R.length || r[0] - R.at(-1)[0] >= 0.03) R.push(r);
  const fine = R.findIndex(r => r[1] < -48.4); if (fine < 4) return { gi, perche: 'il pallone non arriva in porta' };
  const v = R.map((r, i) => i ? Math.hypot(r[1] - R[i - 1][1], r[3] - R[i - 1][3]) / (r[0] - R[i - 1][0]) : 0);
  /* il calcio: si torna indietro dalla linea finche' il pallone va verso la porta */
  let k = fine; while (k > 1 && R[k - 1][1] - R[k][1] > 0.02 && v[k] > (R[k][1] > -48 ? 5 : 0)) k--; if (k > 1 && process.env.CPM_DUMP) console.log(`   gi${gi} calcio ${(R[k][0] - R[0][0]).toFixed(2)} · ` + R.slice(Math.max(1, k - 8), fine + 2).map((r, i) => r[1].toFixed(1) + '/' + r[3].toFixed(1) + 'v' + v[Math.max(1, k - 8) + i].toFixed(0)).join(' '));
  /* se prima del calcio l'avversario portava il pallone verso la porta, il calcio e' il primo passo oltre 8,5 u/s dopo l'ultimo passo lento */
  for (let i = fine; i > k; i--) if (v[i] < 8.5 && R[i][1] > -47 && v[fine - 1] > 20) { k = i; break; }
  const volo = R.slice(k + 1, fine).filter((_, i) => R[k + 1 + i][0] - R[k][0] >= 0.15 && R[k + 1 + i][1] > -48); if (volo.length < 3) return { gi, perche: 'volo troppo corto' };
  /* [giro 3699] all'indietro = quanto il calcio parte piu' dietro del punto piu' avanzato toccato negli 0,6 s prima. Prima contava ogni ritorno negli 0,35 s: sul runner lento prendeva anche
     l'avversario che si tira il pallone sul piede (1,07 u) prima di portarlo avanti e calciare, che non e' il difetto */
  const ind = Math.max(0, R[k][1] - Math.min(...R.slice(1, k + 1).filter(r => R[k][0] - r[0] <= 0.6).map(r => r[1])));
  /* [giro 3760] strada intera del volo diviso il suo tempo: la mediana dei singoli passi sul runner lento dava 34,6 u/s a un volo di 28 (l'orologio della scena e il pallone si leggono con mezzo fotogramma di scarto) */
  const vm = volo.slice(1).reduce((q, r, i) => q + Math.hypot(r[1] - volo[i][1], r[3] - volo[i][3]), 0) / (volo.at(-1)[0] - volo[0][0]);
  return { gi, v: +vm.toFixed(1), ind: +ind.toFixed(2), l: +Math.hypot(R[k][1] + 48.6, R[k][3]).toFixed(1) }; }
async function braccio(rosso) { const O = {}, coda = [...CASI], rifare = []; const giro = async (lista, n) => Promise.all(Array.from({ length: PAR }, async () => { while (lista.length) { const lotto = lista.splice(0, n); let p; try { p = await apri(rosso); for (const gi of lotto) { const r = await scena(p, gi).catch(e => ({ gi, perche: String(e).slice(0, 90) })); O[gi] = r; if (r.v == null) rifare.push(gi); } } catch (e) { for (const gi of lotto) if (!O[gi]) { O[gi] = { gi, perche: String(e).slice(0, 90) }; rifare.push(gi); } } finally { await p?.close().catch(() => {}); } } }));
  await giro(coda, 4); await giro(rifare.splice(0), 1); await giro(rifare.splice(0), 1); return CASI.map(g => O[g]); }
let ok = true; for (const n of (process.env.CPM_BRACCIO || 'verde,rosso').split(',')) { const L = await braccio(n === 'rosso'); let km = [];
  for (const z of L) console.log(`  ${n} gi${z.gi}: ${z.v == null ? z.perche + ', non giudicata' : `da ${z.l} u, volo a ${z.v} u/s, all'indietro prima del calcio ${z.ind} u`}`);
  if (n === 'verde') { for (const z of L) if (z.v == null) km.push(`gi${z.gi} non giudicata`); else { if (z.v < 16 || z.v > 32) km.push(`gi${z.gi} a ${z.v} u/s`); if (z.ind > 0.8) km.push(`gi${z.gi} all'indietro di ${z.ind} u`); } }
  else { const lenti = L.filter(z => z.v < 15).length, g = L.find(z => z.gi === 134); if (lenti < 3) km.push(`solo ${lenti} voli lenti`); if (g && !(g.ind > 1)) km.push(`gi134 all'indietro solo di ${g.ind} u`); }
  console.log(`${n.toUpperCase()} ${km.length ? 'KO: ' + km.join(' · ') : 'ok'}`); if (km.length) ok = false; }
await b.close(); srv.close(); console.log(ok ? '✅ tiro-subito-3697: il tiro che ci segnano vola come un tiro' : '❌ tiro-subito-3697 ROSSO'); process.exit(ok ? 0 : 1);
