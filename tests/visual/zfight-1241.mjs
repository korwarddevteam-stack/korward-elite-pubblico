#!/usr/bin/env node
/* [giro 1241 · PO-1468, Antonio 22/12 «nell'infermeria ci sono degli oggetti che lampeggiano sul muro … Mi raccomando a tutte le scene 3D»]
   SONDA (e guardiano con CPM_GIUDICA=1): FACCE QUASI COMPLANARI CHE SI CONTENDONO LA PROFONDITA' (z-fighting = lampeggio quando la camera si muove).
   Monta ogni scena sul banco (412x915), aspetta CPM_WAIT ms, poi per ogni mesh fermo (non skinnato, visibile, materiale con depthTest e senza
   polygonOffset) raccoglie i piani delle sue facce nel mondo; due mesh diversi con facce rivolte dallo stesso lato, distanti meno di GAP_MAX lungo la
   normale (e meno di 3 passi di una profondita' a 16 bit a quella distanza) e sovrapposte per piu' di 4 cm² sono una coppia a rischio. Un mesh che si sposta in 0,7 s (oggetti in mano) non si giudica: il rimedio vale per le superfici ferme. Sul telefono la profondita' ha meno bit che sul banco: a 4-6 m una
   distanza di pochi millimetri non basta e la faccia dietro «buca» quella davanti a ogni passo della carrellata.
   Uso: node zfight-1241.mjs [scena1,scena2]  · CPM_FLAGS='{"__CPM_NO_G1241":1}' · CPM_GIUDICA=1 esce 1 se trova coppie. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import { censisci } from './lib/zfight-1341.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const GAP_MAX = +(process.env.CPM_GAP || 0.012), WAIT = +(process.env.CPM_WAIT || 9000);
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE);
const srv = await startServer(); const b = await launchBrowser(); const tutto = {}; let coppie = 0;
for (const nome of scelte) { const [comp, props, alto] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p, h]) => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { if (s && s.isScene) { window.__ZS = s; window.__ZC = cm; } return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;top:0;width:412px;height:${h}px;overflow:hidden;background:#000`; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, [comp, props, alto]);
  await page.waitForFunction(() => !!window.__ZS, null, { timeout: 90000 }).catch(() => {}); await sleep(WAIT); await page.evaluate(() => { const M = window.__ZM = new Map(); if (window.__ZS) { window.__ZS.updateMatrixWorld(true); window.__ZS.traverse(o => { if (o.isMesh) M.set(o.uuid, o.matrixWorld.elements.map(v => v.toFixed(4)).join()); }); } }); await sleep(700);/* chi si muove in 0,7 s (una penna in mano) non e' una superficie ferma: non si giudica */
  const r = await censisci(page, GAP_MAX);
  tutto[nome] = { ...r, errori: pe }; coppie += (r.coppie || []).length;
  console.log(`${nome}: ${r.errore || ''} facce ${r.facce} (in moto ${r.mossi}) coppie ${(r.coppie || []).length} · rimedio ${JSON.stringify(r.z1241 ? Object.values(r.z1241)[0] : null)}` + (r.coppie || []).slice(0, 12).map(x => `\n   ${x.gap} mm · ${x.ov} cm² · a ${x.dist} m · ${x.a}  ×  ${x.b}  @${x.dove}`).join(''));
  await ctx.close(); }
fs.mkdirSync(new URL('./out/zfight-1241/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL('./out/zfight-1241/esito.json', import.meta.url), JSON.stringify(tutto, null, 1));
await b.close(); srv.close();
if (process.env.CPM_GIUDICA) { console.log(coppie ? `ROSSO: ${coppie} coppie di facce che lampeggiano` : 'VERDE: nessuna coppia'); process.exit(coppie ? 1 : 0); }
