#!/usr/bin/env node
/* [molte partite · numero dal treno] GUARDIANO: UNA SCENA FUORI PARTITA CHIUSA NON LASCIA ACCESO IL SUO CONTESTO 3D (src/16, chiudiContestoMF).
   Si montano e smontano di fila le dodici scene che prima lasciavano il contesto attivo (412x915, corpi accesi, 3 s l'una), GC forzato,
   e si contano i contesti WebGL ancora ATTIVI (isContextLost falso) contro quelli di partenza, piu' gli avvisi del browser «Too many active
   WebGL contexts». Misurato prima della correzione: 2 -> 16 attivi e 2 avvisi gia' alla dodicesima scena.
     verde: attivi in piu' <= 1 (la scena appena chiusa puo' aspettare il suo compito) e nessun avviso.
     e contesti spenti alla chiusura (evento webglcontextlost) >= 34 su 36 (giro 1228: tre giri, il ritiro come nel gioco).
     rosso (CPM_PROVA_ROSSO=1 -> __CPM_NO_GMF1): spenti alla chiusura <= 2 (col pezzo 2 il GC forzato li raccoglie comunque; sul telefono il GC
     arriva quando vuole e fino ad allora il contesto resta attivo).
   Pezzo 2: le dodici scene si girano DUE volte e le tele grandi come lo schermo ancora vive non devono crescere fra il 1° e il 2° giro
   (prima: +1 a ogni scena, il renderer restava appeso agli ascoltatori 'dispose' delle texture condivise). Rosso 2: CPM_PROVA_ROSSO=2 -> __CPM_NO_GMF2, +8 o piu'.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node contesti-mf.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
/* [giro 1228 · PO-1455] TRE giri e il confronto fra gli ultimi due: MISURATO a fila delle teste vuota, la cache delle teste cotte finisce di
   riempirsi DENTRO il 1° giro (30 -> 34 tele, poi 34 · 34 · 34 · 34 su quattro giri, due corse), quindi il confronto 1°-2° dava +1..+4 senza
   alcuna perdita; la perdita vera (rosso 2) cresce di +11..+13 a OGNI giro. */
const GIRI = 3;
const ROSSO = process.env.CPM_PROVA_ROSSO === '1', ROSSO2 = process.env.CPM_PROVA_ROSSO === '2';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = [['Spogliatoio854', { tipo: 'derby', heroName: 'Marco Ferrante', avatarId: 3, heroNum: 9 }], ['UfficioStage862', { coachName: 'Rossi', tema: 'fiducia' }],
  ['ImpegnoStage863', { tipo: 'spot', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }], ['InfermeriaStage1018', { tipo: 'visita', avatarId: 3, nome: 'Marco Ferrante' }],
  ['FirmaStage1019', { tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3 }], ['BordoCampoStage876', { coachName: 'Rossi' }],
  ['AutografiStage883', { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }], ['RitiroStage481', process.env.CPM_NO_M1228 ? { avatarId: 3, heroNum: 9 } : { avatarId: 3, heroNum: 9, idea: 'campo' }]/* [giro 1228] il ritiro del gioco e' il campo (src/18): l'idea «tiri» predefinita disegna solo con __CPM_RITIRO481 e sul banco non creava il contesto */,
  ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, act: 1 }], ['ParataCompleta198', { avatarId: 3, heroNum: 9 }],
  ['PresentationStage3D', { beat: 2, total: 6 }], ['InterviewStage3D', { avatarId: 3, ctx: 'win' }]];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
let avvisi = 0; page.on('console', m => { if (/Too many active WebGL contexts/i.test(m.text())) avvisi++; });
await page.addInitScript(() => { window.__MFLOST = 0; const g = HTMLCanvasElement.prototype.getContext; /* conta i contesti 3D spenti davvero (l'evento non parte quando a spegnerli e' il GC) */
  HTMLCanvasElement.prototype.getContext = function (t, o) { const c = g.call(this, t, o); try { if (c && /webgl/.test(t) && !this.__mfL) { this.__mfL = 1; const rec = { sc: window.__MFSC, ev: 0, w: new WeakRef(this) }; (window.__MFREC = window.__MFREC || []).push(rec); this.addEventListener('webglcontextlost', () => { window.__MFLOST++; rec.ev++; }); } } catch (e) {} return c; }; });
await page.addInitScript(r => { window.__CPM_GLB = true; if (r === '1') window.__CPM_NO_GMF1 = window.__CPM_NO_GMF2 = window.__CPM_NO_G3033 = true;/* [giro 3796] il GC raccoglie da solo i contesti non chiusi (era gia' cosi' prima del 3796): senza stacco e senza riuso si vede quanti restano accesi */ if (r === '2') { window.__CPM_NO_GMF2 = true; window.__CPM_NO_G3033 = true; }/* [giro 3033] senza il contesto riusato, che ha una tela sola */ }, process.env.CPM_PROVA_ROSSO || '');
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
const cdp = await ctx.newCDPSession(page);
const attivi = async () => { let n = 0; for (const pr of ['WebGL2RenderingContext', 'WebGLRenderingContext']) {
  const { result } = await cdp.send('Runtime.evaluate', { expression: pr + '.prototype', objectGroup: 'mf' });
  const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId, objectGroup: 'mf' });
  const { result: l } = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.filter(c=>{try{return !c.isContextLost()}catch(e){return false}}).length}', returnByValue: true });
  n += l.value; } await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'mf' }); return n; }; /* il gruppo si rilascia: senza, la sonda stessa trattiene i contesti */
const gc = async () => { for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(300); } };
const tele = async () => { const { result } = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype', objectGroup: 'mf' });
  const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId, objectGroup: 'mf' });
  const { result: l } = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.filter(c=>c.width===412&&c.height===915).length}', returnByValue: true });
  await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'mf' }); return l.value; }; /* tele grandi ESATTAMENTE come lo schermo. [giro 3033] prima erano «tele da 200.000 punti in su»: con le teste 3D a 512x512 (cache voluta, tetto 48) il conto cresceva da solo e il controllo era rosso anche senza perdite (misurato: 8 → 17 → 27 tele vere col percorso di prima, 0 con quello di oggi) */
await gc(); const a0 = await attivi(); let montate = 0; const teleGiro = [];
for (let giro = 0; giro < GIRI; giro++) {
for (const [nome, props] of SCENE) {
  const ok = await page.evaluate(([nome, props]) => { window.__MFSC = nome; const C = eval(nome); if (typeof C !== 'function') return false; const el = document.createElement('div'); el.id = 'mf'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    window.__MFR = ReactDOM.createRoot(el); window.__MFR.render(React.createElement(C, props)); return true; }, [nome, { club: CLUB, ...props }]).catch(() => false);
  if (!ok) { console.log('non montabile', nome); continue; } montate++;
  await sleep(3000);
  await page.evaluate(() => { window.__MFR.unmount(); window.__MFR = null; document.getElementById('mf').remove();
    for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k) && !/^__CPM_(GLB|NO_GMF|NO_G3033)/.test(k) && k !== '__MFREC') { try { window[k] = null; delete window[k]; } catch (e) {} } }); /* gli agganci di collaudo trattengono le scene (giro 1038): si tolgono in tutti i bracci */
  await sleep(600);
}
await sleep(1500); { const tq = Date.now(); while (Date.now() - tq < 40000 && await page.evaluate(() => { try { return _TURNO496.q.length > 0 || _TURNO496.vivo; } catch (e) { return false; } }).catch(() => false)) await sleep(300); }/* [giro 1228] MISURATO: la lettura del 1° giro cadeva a volte a fila delle teste ancora piena (12-28 o 71-87 tele, bimodale) e il confronto fra i giri dipendeva da quando: si legge a fila vuota */
await gc(); teleGiro.push(await tele());
}
await sleep(1500); await gc(); const a1 = await attivi(); const spenti = await page.evaluate(() => window.__MFLOST);
/* [giro 1228 · PO-1455] CREATI e SENZA EVENTO per scena. MISURATO: l'evento webglcontextlost parte in un compito successivo a forceContextLoss;
   se nel frattempo il GC raccoglie la tela (scena gia' smontata), l'evento non parte mai ma il contesto e' spento lo stesso (attivi +0): era la
   «oscillazione 20/22». Si contano a parte e si nominano. Il ritiro ora crea il suo contesto (24 su 24): la soglia 22 ha di nuovo il suo margine. */
const reg1228 = await page.evaluate(() => (window.__MFREC || []).map(r => ({ sc: r.sc, ev: r.ev, gc: !r.w.deref() })));
const creati = reg1228.length, senzaEv = reg1228.filter(r => !r.ev);
console.log(`[giro 1228] contesti creati ${creati}/${GIRI * SCENE.length} · senza evento ${senzaEv.length}${senzaEv.length ? ': ' + senzaEv.map(r => r.sc + (r.gc ? ' (tela raccolta dal GC)' : ' (tela viva)')).join(', ') : ''}`);
await ctx.close(); await b.close(); srv.close();
const piu = a1 - a0;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] scene montate ${montate}/${GIRI * SCENE.length} · tele schermo vive per giro ${JSON.stringify(teleGiro)} (si confrontano gli ultimi due) · contesti attivi ${a0} -> ${a1} (+${piu}) · contesti spenti alla chiusura ${spenti} · avvisi «troppi contesti» ${avvisi}${pe.length ? ' · ERR ' + pe[0] : ''}`);
if (montate < GIRI * SCENE.length) { console.log('❌ FAIL: non giudicato, scene non montate'); process.exit(1); }
const teleIn = teleGiro[GIRI - 1] - teleGiro[GIRI - 2];
if (ROSSO2) { const ok = teleIn >= 8; console.log(ok ? '✅ PASS rosso 2: senza lo stacco i renderer restano appesi alle texture condivise' : '❌ FAIL rosso 2'); process.exit(ok ? 0 : 1); }
if (ROSSO) { const ok = piu >= 10; /* [giro 3033] a 16 contesti e' il browser a spegnere i piu' vecchi: si giudica quanti restano accesi */ console.log(ok ? '✅ PASS rosso: senza la chiusura nessuna scena spegne il suo contesto (resta attivo finche\' non passa il GC)' : '❌ FAIL rosso: il braccio rosso non trattiene'); process.exit(ok ? 0 : 1); }
/* [giro 3033 · PO-3260] le scene chiuse PASSANO il contesto alla successiva: se ne creano pochissimi (prima 36 su 36) e ne resta al massimo uno */
const ok = creati >= 1 && creati <= 4 && piu <= 1 && avvisi === 0 && teleIn <= 1 && !pe.length; console.log(ok ? '✅ PASS contesti-mf: le scene chiuse liberano il loro contesto 3D e lo passano alla successiva' : '❌ FAIL contesti-mf'); process.exit(ok ? 0 : 1);
