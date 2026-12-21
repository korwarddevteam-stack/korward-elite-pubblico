#!/usr/bin/env node
/* [molte partite · numero dal treno] GUARDIANO: UNA SCENA FUORI PARTITA CHIUSA NON LASCIA ACCESO IL SUO CONTESTO 3D (src/16, chiudiContestoMF).
   Si montano e smontano di fila le dodici scene che prima lasciavano il contesto attivo (412x915, corpi accesi, 3 s l'una), GC forzato,
   e si contano i contesti WebGL ancora ATTIVI (isContextLost falso) contro quelli di partenza, piu' gli avvisi del browser «Too many active
   WebGL contexts». Misurato prima della correzione: 2 -> 16 attivi e 2 avvisi gia' alla dodicesima scena.
     verde: attivi in piu' <= 1 (la scena appena chiusa puo' aspettare il suo compito) e nessun avviso.
     rosso (CPM_PROVA_ROSSO=1 -> __CPM_NO_GMF1): attivi in piu' >= 8.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node contesti-mf.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = [['Spogliatoio854', { tipo: 'derby', heroName: 'Marco Ferrante', avatarId: 3, heroNum: 9 }], ['UfficioStage862', { coachName: 'Rossi', tema: 'fiducia' }],
  ['ImpegnoStage863', { tipo: 'spot', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }], ['InfermeriaStage1018', { tipo: 'visita', avatarId: 3, nome: 'Marco Ferrante' }],
  ['FirmaStage1019', { tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3 }], ['BordoCampoStage876', { coachName: 'Rossi' }],
  ['AutografiStage883', { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }], ['RitiroStage481', { avatarId: 3, heroNum: 9 }],
  ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, act: 1 }], ['ParataCompleta198', { avatarId: 3, heroNum: 9 }],
  ['PresentationStage3D', { beat: 2, total: 6 }], ['InterviewStage3D', { avatarId: 3, ctx: 'win' }]];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
let avvisi = 0; page.on('console', m => { if (/Too many active WebGL contexts/i.test(m.text())) avvisi++; });
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_GMF1 = true; }, ROSSO);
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
await gc(); const a0 = await attivi(); let montate = 0;
for (const [nome, props] of SCENE) {
  const ok = await page.evaluate(([nome, props]) => { const C = eval(nome); if (typeof C !== 'function') return false; const el = document.createElement('div'); el.id = 'mf'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    window.__MFR = ReactDOM.createRoot(el); window.__MFR.render(React.createElement(C, props)); return true; }, [nome, { club: CLUB, ...props }]).catch(() => false);
  if (!ok) { console.log('non montabile', nome); continue; } montate++;
  await sleep(3000);
  await page.evaluate(() => { window.__MFR.unmount(); window.__MFR = null; document.getElementById('mf').remove(); });
  await sleep(600);
}
await sleep(1500); await gc(); const a1 = await attivi();
await ctx.close(); await b.close(); srv.close();
const piu = a1 - a0;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] scene montate ${montate}/${SCENE.length} · contesti attivi ${a0} -> ${a1} (+${piu}) · avvisi «troppi contesti» ${avvisi}${pe.length ? ' · ERR ' + pe[0] : ''}`);
if (montate < SCENE.length) { console.log('❌ FAIL: non giudicato, scene non montate'); process.exit(1); }
if (ROSSO) { const ok = piu >= 8; console.log(ok ? '✅ PASS rosso: senza la chiusura i contesti restano attivi' : '❌ FAIL rosso: il braccio rosso non trattiene'); process.exit(ok ? 0 : 1); }
const ok = piu <= 1 && avvisi === 0 && !pe.length; console.log(ok ? '✅ PASS contesti-mf: le scene chiuse spengono il loro contesto 3D' : '❌ FAIL contesti-mf'); process.exit(ok ? 0 : 1);
