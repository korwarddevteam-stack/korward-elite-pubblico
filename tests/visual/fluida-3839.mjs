#!/usr/bin/env node
/* [giro 3838b · Antonio 30/12 13:34 «rendi lo scorrimento delle formazioni piu' fluido e meno scattoso!»] GUARDIANO — LA REGIA SCORRE LISCIA.
   Misurato prima della correzione (partite-vere-3838.mjs, HOLD/CPU/PROF/SCORRI): PC 1600x940 15 immagini/s; telefono a CPU x4 2,1 s di compiti
   lunghi durante la regia. Cause: la luce pulsante dei fari (alone di 80 px ridisegnato a ogni passo), lo zoom lento di 11 s su tutto il campo,
   la camera del telefono che animava `top` (ricalcolo della pagina a ogni passo), la preparazione 3D delle teste che girava sotto la regia.
   Il guardiano NON giudica gli fps (sul banco sono della grafica software): giudica le CAUSE, in pagina, durante la regia vera.
   verde, a 360x640 e 1600x940:
     - nessuna animazione infinita in corso dentro la regia su un elemento con ombra (box-shadow) o filtro;
     - nessuna animazione o transizione in corso su proprieta' che spostano la pagina (top/left/width/height/margin/padding/transform-origin);
     - nessun zoom lento cpmCam3838 sul campo vero;
     - window.__CPM_INONDA3839 acceso mentre la regia e' in onda (i lavori 3D a fette aspettano);
     - PC: a regia finita, in cima alla pagina, il campo finisce sopra i tasti (niente campo coperto) e la pagina non scorre;
       la fascia KORWARD del duello e' alta almeno 17 px.
   rosso (CPM_ROSSO=1 → __CPM_NO_G3839): deve trovare le cause. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = !!process.env.CPM_ROSSO;
const DIM = process.env.DIM ? JSON.parse(process.env.DIM) : [[360, 640], [1600, 940]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let difetti = 0, giudicati = 0;
for (const [W, H] of DIM) {
  const mob = W < 900; const err = [];
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  page.on('pageerror', e => err.push('errore: ' + String(e.message).slice(0, 120)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_REGIA3838 = 1; if (o.r) window.__CPM_NO_G3839 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => !!document.querySelector('[data-cpm="regia3838"]'), null, { timeout: 20000 });
  /* durante la regia: un campione ogni 250 ms */
  const visti = new Set(); let inonda = 0, campioni = 0;
  for (let k = 0; k < 40; k++) {
    const r = await page.evaluate(() => { const R = document.querySelector('[data-cpm="regia3838"]'); if (!R) return null; const out = [];
      const SPOSTA = /^(top|left|right|bottom|width|height|margin|padding|transform-origin|inset)/;
      for (const a of document.getAnimations()) { if (a.playState !== 'running') continue; const el = a.effect && a.effect.target; if (!el || !R.contains(el)) continue;
        const cs = getComputedStyle(el); const nome = a.animationName || a.transitionProperty || '';
        const tim = a.effect.getTiming ? a.effect.getTiming() : {};
        if (tim.iterations === Infinity && ((cs.boxShadow && cs.boxShadow !== 'none') || (cs.filter && cs.filter !== 'none'))) out.push('animazione infinita su un elemento con ombra/filtro: ' + nome);
        if (a.transitionProperty && SPOSTA.test(a.transitionProperty)) out.push('transizione che sposta la pagina: ' + a.transitionProperty);
        if (a.animationName === 'cpmCam3838' && R.querySelector('[data-vero3838]')) out.push('zoom lento di 11 s sul campo (cpmCam3838)');
        try { for (const kf of a.effect.getKeyframes()) for (const p of Object.keys(kf)) if (SPOSTA.test(p.replace(/[A-Z]/g, m => '-' + m.toLowerCase()))) out.push('animazione che sposta la pagina: ' + nome + ' (' + p + ')'); } catch (e) {} }
      return { out, inonda: !!window.__CPM_INONDA3839 }; });
    if (!r) break; campioni++; if (r.inonda) inonda++; r.out.forEach(x => visti.add(x)); await sleep(250);
  }
  if (!campioni) err.push('regia mai vista'); else if (inonda < campioni) err.push(`lavori 3D non in pausa durante la regia (${inonda}/${campioni} campioni)`);
  visti.forEach(x => err.push(x));
  if (!mob) { await page.waitForFunction(() => !document.querySelector('[data-cpm="regia3838"]'), null, { timeout: 30000 }).catch(() => err.push('regia mai finita')); await sleep(1500);
    const f = await page.evaluate(() => { const T = document.querySelector('[data-tasti3838]'), C = document.querySelector('[data-vero3838]'); if (!T || !C) return null;
      let sc = T.parentElement; while (sc && !(/auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; if (sc) sc.scrollTop = 0;
      const b = [...T.querySelectorAll('button')].map(x => x.getBoundingClientRect().top); const fasce = [...document.querySelectorAll('[data-cpm="duello3838"] [data-cpm-figurina]')].map(fg => { const d = [...fg.querySelectorAll('div')].find(x => /^KORWARD$/.test(x.innerText.trim())); return d ? d.getBoundingClientRect().height : 0; });
      return { campo: C.getBoundingClientRect().bottom, tasti: Math.min(...b), scorre: sc ? sc.scrollHeight - sc.clientHeight : 0, fasce }; });
    if (!f) err.push('schermata ferma non trovata'); else {
      if (f.campo > f.tasti + 1) err.push(`in cima il campo finisce sotto i tasti (${Math.round(f.campo)} > ${Math.round(f.tasti)})`);
      if (f.scorre > 2) err.push(`la pagina scorre di ${f.scorre} px`);
      if (!f.fasce.length || Math.min(...f.fasce) < 17) err.push('fascia KORWARD del duello bassa: ' + JSON.stringify(f.fasce.map(Math.round))); } }
  fs.mkdirSync('out', { recursive: true }); fs.writeFileSync(`out/fluida-3839-${ROSSO ? 'rosso' : 'verde'}-${W}.png`, await page.screenshot());
  giudicati++; if (err.length) difetti++;
  console.log(`${W}x${H}: ${err.length ? err.length + ' difetti · ' + err.join(' | ') : `a posto (${campioni} campioni in regia)`}`);
  await ctx.close();
}
await b.close(); srv.close();
let esito;
if (ROSSO) { esito = difetti > 0 ? 0 : 1; console.log(difetti > 0 ? `ROSSO VISTO: ${difetti} viste con difetti su ${giudicati}` : 'ROSSO NON VISTO'); }
else { esito = difetti === 0 && giudicati === DIM.length ? 0 : 1; console.log(esito ? `ROSSO: ${difetti} viste con difetti` : `VERDE: ${giudicati} viste, regia senza animazioni costose, lavori 3D in pausa, campo nella finestra`); }
process.exit(esito);
