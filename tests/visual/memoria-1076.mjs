#!/usr/bin/env node
/* [giro 1076 · PO-1306, provvisori] GUARDIANO: LA TABELLA DEI VOLTI IN ARRIVO NON TRATTIENE I CORPI (src/16, _arrivo1073 con WeakRef).
   Misurato su Actions (corsa 50707319768, 6 partite di carriera, agganci __CPM tolti): heap dopo GC 278 -> 2251 MB, Object3D 13.691 -> 163.332,
   una scena in piu' a ogni partita. testa470 riempie la tabella anche in partita e la pulizia gira solo nelle cerimonie: ogni corpo con un volto
   teneva viva la sua scena intera.
   Prova: si monta la scena degli autografi (volti cotti, 412x915, corpi accesi), si smonta, GC forzato dal protocollo, poi si contano le voci della
   tabella il cui corpo e' ancora vivo (senza chiamare la pulizia).
     verde: voci registrate >= 1 e corpi ancora vivi = 0.
     rosso (CPM_PROVA_ROSSO=1, __CPM_NO_G1076 = riferimenti forti del giro 1073): corpi vivi >= 1.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node memoria-1076.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1076 = true; }, ROSSO);
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(([club]) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'g1076'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
  window.__R1076 = ReactDOM.createRoot(el); window.__R1076.render(React.createElement(AutografiStage883, { club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 })); }, [CLUB]);
await sleep(20000);
/* [giro 1160 · PO-1386] si aspetta l'EVENTO, non un tempo: su una macchina lenta (runner, CPM_CPU_LENTO=12) a 20 s la scena non aveva ancora
   registrato volti («voci registrate 0», non giudicato). CPM_NO_ATTESA1160=1 = le attese fisse di prima. */
const ATTESA = !process.env.CPM_NO_ATTESA1160;
if (ATTESA) await page.waitForFunction(() => _AR1073.m.size >= 1, null, { timeout: 180000, polling: 500 }).catch(() => {});
const reg = await page.evaluate(() => _AR1073.m.size);
await page.evaluate(() => { window.__R1076.unmount(); window.__R1076 = null; document.getElementById('g1076').remove(); });
await sleep(4000);
/* [giro 1160] la cottura di un volto gia' partita finisce anche dopo lo smontaggio e fino ad allora tiene il suo corpo (misurato con CPU x6:
   9 vivi a 4 s, 0 a 40 s): e' un riferimento di passaggio, non la tabella. Si conta quando nessuna voce e' piu' in cottura (tetto 150 s). */
if (ATTESA) await page.waitForFunction(() => { for (const e of _AR1073.m.values()) { const U = e.u.deref(); if (U && !U.pronta) return false; } return true; }, null, { timeout: 150000, polling: 1000 }).catch(() => {});
await page.evaluate(() => { for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k)) { try { window[k] = null; delete window[k]; } catch (e) {} } }); /* gli agganci di collaudo trattengono le scene (giro 1038): si tolgono in entrambi i bracci */
const cdp = await ctx.newCDPSession(page);
for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(700); }
const vivi = await page.evaluate(() => { let n = 0; for (const e of _AR1073.m.values()) if (e.a.deref()) n++; return n; });
await ctx.close(); await b.close(); srv.close();
console.log(`[${ROSSO ? 'rosso' : 'verde'}] voci registrate ${reg} · corpi ancora vivi dopo lo smontaggio ${vivi}${pe.length ? ' · ERR ' + pe[0] : ''}`);
const verde = reg >= 1 && vivi === 0 && !pe.length;
if (ROSSO) { if (reg >= 1 && vivi >= 1) { console.log('✅ PASS rosso: con riferimenti forti i corpi restano vivi'); process.exit(0); } console.log('❌ FAIL rosso: il braccio rosso non trattiene'); process.exit(1); }
console.log(verde ? '✅ PASS memoria-1076: la tabella dei volti non trattiene le scene' : '❌ FAIL memoria-1076'); process.exit(verde ? 0 : 1);
