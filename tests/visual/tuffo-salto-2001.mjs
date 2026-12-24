#!/usr/bin/env node
/* [giro 2001 PO-2228] GUARDIANO: ALL'ARRIVO DEL TUFFO LA CLIP DEL PORTIERE NON SALTA.
   Partita vera (salvataggio S12, pilota automatico, seme 306, esiti forzati falliti, corpi accesi, 412x915, notte), fino al 4o highlight:
   il 4o e' un tiro parato col volo del giro 1680, che si chiude davanti alle mani prima che la distesa arrivi in fondo. Un testimone nella
   pagina (rAF) legge il tempo della clip del tuffo del portiere a ogni fotogramma (tempo di scena <= 0,06 s fra due fotogrammi).
   Prima del giro 2001 la clip saltava da 0,49 a 1,15 s in un fotogramma (tutto il corpo: cosce 102-133 gradi, bacino 75).
   Verde: almeno un tuffo osservato e passo massimo <= 0,25 s di clip per fotogramma. Rosso (__CPM_NO_G2001): passo >= 0,4.
   Le due braccia girano in fila (~5 min l'una); CPM_BRACCIO=verde|rosso ne gira una sola. Il percorso della partita e' quello di
   misura-credibili.mjs, fotografie comprese (i tempi della sonda decidono la messa in scena: senza, il 4o highlight cambia). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = [306];
const TOD = 'night', ESITO = 'fail';
const OUT = 'out/tuffo-salto-2001'; fs.mkdirSync(OUT, { recursive: true });
const TESTIMONE = `(function(){window.__T2001={n:0,max:0,dv:0};let tp=null,cp=null;const f=()=>{try{const AV=window.__CPM_AV1029&&window.__CPM_AV1029();const t=window.__CPM_SCENET||0;const dt=tp==null?0:t-tp;tp=t;
  const a=AV&&AV.find(x=>x&&x._isGk&&x._gName==='dive'&&x._gAct);const c=a?a._gAct.time:null;
  if(c!=null){if(cp==null)window.__T2001.dv++;if(cp!=null&&dt>0&&dt<=0.06){window.__T2001.n++;window.__T2001.max=Math.max(window.__T2001.max,c-cp);}}cp=c;}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);})();`;
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, tod, es, rs]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = tod; if (rs) window.__CPM_NO_G2001 = 1;
    if (es) window.__CPM_FORCE_OUTCOME = es; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__pcred')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__pcred', '1'); } }, [sv, TOD, ESITO, rosso]);
  await page.addInitScript({ content: TESTIMONE });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s, p]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: p, tickMs: 150 }), [sd, 'shot']);
  const t0 = Date.now(); let ph = '', hl = 0, prev = '', n = 0; const idx = [];
  const MAXHL = 4;
  while (Date.now() - t0 < 300000) {
    try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_')) {
      if (prev === '' || !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
      let a = null; try { a = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null;
        return { act: s.act, clock: s.clock, ball: { x: +s.ball.x.toFixed(1), y: +s.ball.y.toFixed(1), h: s.ball.worldY, on: s.ball.onScreen }, hero: { x: +s.hero.x.toFixed(1), y: +s.hero.y.toFixed(1), on: s.hero.onScreen },
          sc: window.__CPM_SCORE ? window.__CPM_SCORE() : null, txt: ((document.querySelector('[data-cpm="sit-text"]') || {}).textContent || '').slice(0, 120) }; }); } catch (e) {}
      const nm = `s${sd}-h${String(hl).padStart(2, '0')}-${String(++n).padStart(4, '0')}-${ph}.jpg`;
      try { await page.screenshot({ path: OUT + '/' + nm, type: 'jpeg', quality: 70, timeout: 15000 }); } catch (e) {}
      idx.push({ f: nm, sd, hl, ph, t: Date.now() - t0, a });
      prev = ph; await sleep(150); continue;
    }
    prev = ph || ''; await sleep(400);
  }
  let T = null; try { T = await page.evaluate(() => window.__T2001); } catch (e) {}
  await ctx.close().catch(() => {});
  return { sd, ph, hl, T, errori };
}
const BR = process.env.CPM_BRACCIO ? [process.env.CPM_BRACCIO] : ['verde', 'rosso'];
const esito = {};
try { for (const br of BR) { const r = await gioca(306, br === 'rosso'); esito[br] = r; console.log(br, JSON.stringify({ hl: r.hl, fine: r.ph, T: r.T, errori: r.errori.length })); } }
finally { await b.close(); srv.close(); }
let ok = true;
if (esito.verde) { const T = esito.verde.T; const v = !!T && T.dv >= 1 && T.n >= 20 && T.max <= 0.25; ok = ok && v;
  console.log(`braccio verde: ${v ? 'OK' : 'ROSSO'} (tuffi ${T ? T.dv : 0}, passo massimo ${T ? T.max.toFixed(3) : '-'} s di clip per fotogramma)`); }
if (esito.rosso) { const T = esito.rosso.T; const v = !!T && T.dv >= 1 && T.max >= 0.4; ok = ok && v;
  console.log(`braccio rosso: ${v ? 'OK, il salto torna' : 'NON SEPARA'} (tuffi ${T ? T.dv : 0}, passo massimo ${T ? T.max.toFixed(3) : '-'})`); }
console.log(ok ? '✅ tuffo-salto-2001 VERDE' : '❌ tuffo-salto-2001 ROSSO');
process.exit(ok ? 0 : 1);
