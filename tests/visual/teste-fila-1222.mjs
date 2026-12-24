/* [giro 1222 · PO-1448] LA FILA DELLE TESTE NON TIENE IN VITA UNA SCENA CHIUSA.
   La scena degli autografi (una trentina di corpi con la testa 470) si monta e si smonta tre volte; dopo il GC si contano le tele grandi
   (>= 200.000 px: le trame dei vestiti a 512) ancora vive. Prima della correzione i lavori in fila di _TURNO496 chiudevano il corpo e con
   lui la scena: 60 -> 181 tele (+121 su due montaggi in piu'), e le teste di una scena chiusa venivano lette e cotte lo stesso.
   Verde: crescita <= 6. Braccio rosso (window.__CPM_NO_G1222, riferimento forte): crescita >= 60, altrimenti la misura non separa.
   Uso: node teste-fila-1222.mjs  ·  CPM_ROSSO1222=1 node teste-fila-1222.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO1222;
const SC = 'AutografiStage883', PROPS = { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 };
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message || e)));
await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_T1222 = { saltati: 0 }; window.__CPM_NO_G1521 = true;/* giro 1325: dal giro 1521 i corpi si costruiscono a pezzi e la fila non si accumula (max 3): il guardiano misura la fila piena, come quando fu scritto */ if (r) window.__CPM_NO_G1222 = true; }, ROSSO);
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
const cdp = await ctx.newCDPSession(page);
const gc = async () => { for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(300); } };
const tele = async () => { const { result } = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype', objectGroup: 'f' });
  const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId, objectGroup: 'f' });
  const { result: l } = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.filter(c=>c.width*c.height>=200000).length}', returnByValue: true });
  await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'f' }); return l.value; };
const monta = async () => { const ok = await page.evaluate(([nome, props]) => { let C; try { C = eval(nome); } catch (e) { return false; } if (typeof C !== 'function') return false;
    const el = document.createElement('div'); el.id = 'f1222'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    window.__F1222 = ReactDOM.createRoot(el); window.__F1222.render(React.createElement(C, props)); return true; }, [SC, { club: CLUB, ...PROPS }]).catch(() => false);
  await sleep(3500);
  const coda = await page.evaluate(() => { const n = (typeof _TURNO496 !== 'undefined') ? _TURNO496.q.length : -1; window.__F1222.unmount(); window.__F1222 = null; document.getElementById('f1222').remove();
    for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k) && !/^__CPM_(GLB|NO_|T1222)/.test(k)) { try { window[k] = null; delete window[k]; } catch (e) {} } return n; });
  await sleep(600); return { ok, coda }; };
const m1 = await monta(); if (!m1.ok) { console.log('❌ FAIL teste-fila-1222: non giudicato, scena non montabile'); process.exit(1); }
await gc(); const t1 = await tele(); const m2 = await monta(); const m3 = await monta(); await gc(); const t2 = await tele();
const salt = await page.evaluate(() => window.__CPM_T1222 && window.__CPM_T1222.saltati);
await ctx.close(); await b.close(); srv.close();
const d = t2 - t1, codaMax = Math.max(m1.coda, m2.coda, m3.coda);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] tele grandi dopo il 1° montaggio ${t1}, dopo il 3° ${t2} (crescita ${d}) · lavori in fila allo smontaggio fino a ${codaMax} · lavori saltati (corpo gia' liberato) ${salt}${pe.length ? ' · ERR ' + pe[0] : ''}`);
if (codaMax < 5) { console.log('❌ FAIL teste-fila-1222: non giudicato, nessuna testa in fila allo smontaggio'); process.exit(1); }
if (ROSSO) { const ok = d >= 60; console.log(ok ? '✅ PASS rosso 1222: col riferimento forte la fila tiene in vita le scene chiuse' : '❌ FAIL rosso 1222: la misura non separa'); process.exit(ok ? 0 : 1); }
const ok = d <= 6 && !pe.length; console.log(ok ? '✅ PASS teste-fila-1222: chiusa la scena, le teste in fila non la tengono in vita' : '❌ FAIL teste-fila-1222'); process.exit(ok ? 0 : 1);
