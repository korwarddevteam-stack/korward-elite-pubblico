#!/usr/bin/env node
/* [giri 3013-3014 · PO-3240/3241, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] I VOLTI DELLE PERSONE DELLA CARRIERA SONO PRONTI PRIMA.
   COME MISURA: carriera vera ferma sulla Home, corpi accesi, disco delle teste acceso.
     A  la Home prepara da sola le persone che tornano in ogni scena (eroe, mister, presidente, medico, fisioterapista, autista, staff, compagni);
     B  si apre l'infermeria (eroe e medico): a velo alzato nessun volto in quadro senza la sua testa, e nessuna testa cotta a scena aperta;
     C  la memoria: le teste preparate non restano in memoria (al massimo 2);
     D  il disco pieno butta prima le altre: con un tetto di 3 teste, quelle dei cinque piu' importanti ci sono ancora;
     F  [giro 3015] le teste gia' sul disco non aspettano la fila: con la fila occupata, 5 compagni preparati si leggono lo stesso (col rosso __CPM_NO_G3015: 0);
     E  la fila sotto il velo: chi e' piu' grande nel quadro passa davanti, chi e' fuori quadro va in fondo.
   ROSSO (__CPM_NO_G3013 e __CPM_NO_G3014): la Home non prepara nessuno, le due teste si cuociono a scena aperta o mancano ancora a velo alzato, la fila resta com'era.
   Uso: node volti-casa-3013.mjs. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(o => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', o.s); localStorage.setItem('cpm-intro-seen', '1');
    Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_MS2356: 500, __CPM_NO_G2716: 1, __CPM_NO_G2715: 1 }, o.r ? { __CPM_NO_G3013: 1, __CPM_NO_G3014: 1 } : {}); }, { s: SAVE, r: rosso });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof InfermeriaStage1018 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => { window.nomiPartita2356 = () => null; });/* le teste della prossima partita hanno il loro guardiano (casa-2356) */
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  const stato = () => page.evaluate(() => { const w = window.__CPM_G3013, t = window.__CPM_T2356 || {}; return { primi: w && w.primi ? w.primi.length : 0, poi: w && w.poi ? w.poi.length : 0, fatte: (t.lasciate | 0) + (t.gia | 0), chieste: t.chieste | 0, tenute: t.tenute | 0, rit: Object.keys(TESTE470.rit).filter(k => TESTE470.rit[k] && TESTE470.rit[k].tex).length, fila: _TURNO496.q.length, vivo: _TURNO496.vivo }; });
  let s = await stato(); for (let t0 = Date.now(); Date.now() - t0 < (rosso ? 8000 : 150000) && !(s.poi && s.fatte >= s.chieste && s.chieste > 5 && !s.vivo); await sleep(500)) s = await stato();
  const cdp=await ctx.newCDPSession(page);await cdp.send('HeapProfiler.enable');const heap=async()=>{for(let i=0;i<3;i++)await cdp.send('HeapProfiler.collectGarbage');return +((await cdp.send('Runtime.getHeapUsage')).usedSize/1048576).toFixed(1);};
  console.log(rosso?'rosso':'verde','heap Home',await heap(),JSON.stringify(s));
  await page.evaluate(save=>{const p=JSON.parse(save).player,e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000;z-index:99999';document.body.appendChild(e);const r=window.__R=ReactDOM.createRoot(e),v0={...(window.__CPM_VELO1029||{velate:0,rivelate:0})};window.__SU=0;r.render(React.createElement(InfermeriaStage1018,{tipo:'visita',club:p.club,avatarId:p.avatarId|0,nome:p.name,heroNum:9}));const g=()=>{const v=window.__CPM_VELO1029;if(v&&v.rivelate>v0.rivelate){window.__SU=1;return;}requestAnimationFrame(g);};g();},SAVE);
  await page.waitForFunction(()=>window.__SU,null,{timeout:70000});await sleep(400);await page.screenshot({path:`/tmp/v/inf-${rosso?'prima':'dopo'}.jpg`,type:'jpeg',quality:92});await ctx.close();return {};}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let v, r;
try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || !v.B || !r.B || !v.D) { console.log('❌ volti-casa-3013: NON GIUDICATO'); process.exit(1); }
const A = v.s.primi >= 6 && v.s.poi >= 10 && v.s.fatte >= 14 && !v.s.tenute, B = !v.B.senza && !v.B.cotte, C = v.s.rit <= 2, D = v.D.restano === v.D.su, E = v.E === '879', F = !!v.F && v.F.nomi === 10 && v.F.vd === 5 && !v.F.rs, R = !r.s.primi && !r.s.chieste && r.B.cotte + r.B.senza >= 2 && r.E === '978';
console.log(`${A && B && C && D && E && F && R ? '✅' : '❌'} volti-casa-3013: A ${A} · B ${B} · C ${C} · D ${D} · E ${E} · F ${F} · rosso ${R}`); process.exit(A && B && C && D && E && F && R ? 0 : 1);
