#!/usr/bin/env node
/* [giro 1035 · PO-1227] SONDA (non tocca il gioco): partita vera con l'autoplay, 412x915 DPR 2, corpi accesi. Conta le chiamate sincrone
   alla scheda grafica fatte dalla difesa delle teste (gl.isTexture, gl.readPixels) e i ridimensionamenti del renderer della partita
   (setSize: quante volte e con che misure), col tempo speso dentro ciascuna. Stampa tutto a console (gli artifact di Actions non si
   scaricano dalla sessione). Uso: CPM_SEC=60 node misura-1035.mjs · CPM_FLAG=__CPM_NO_G1035 per il percorso di prima. */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const SEC = +(process.env.CPM_SEC || 60), FLAG = (process.env.CPM_FLAG || '').split('+').filter(Boolean);
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(opts));
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(fl => {
  window.__CPM_GLB = true; window.__CPM_PRESENT = 1; fl.forEach(k => { const [a, v] = k.split('='); window[a] = v === undefined ? 1 : v; });
  const M = window.__M1035 = { on: false, c: {}, ms: {}, sz: [] };
  const avvolgi = (P, nome) => { const o = P[nome]; if (!o || o.__w1035) return; const w = function () { if (!M.on) return o.apply(this, arguments); const a = performance.now(); try { return o.apply(this, arguments); } finally { M.c[nome] = (M.c[nome] | 0) + 1; const d = performance.now() - a; M.ms[nome] = (M.ms[nome] || 0) + d; if (nome === 'readPixels' && (M.rp = M.rp || []).length < 30) { let pb = 0; try { pb = this.getParameter(0x88ED) ? 1 : 0; } catch (e) {} M.rp.push([+d.toFixed(1), pb, (new Error().stack || '').split('\n').slice(2, 5).map(x => x.trim().replace(/^at /, '').replace(/\(.*?:(\d+):\d+\)/, ':$1')).join(' < ')]); } } }; w.__w1035 = 1; P[nome] = w; };
  for (const C of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) if (C) { avvolgi(C.prototype, 'isTexture'); avvolgi(C.prototype, 'readPixels'); }
  const iv = setInterval(() => { try { if (window.THREE && THREE.WebGLRenderer && !THREE.WebGLRenderer.__w1035) { const R = THREE.WebGLRenderer; const N = function () { const r = new R(...arguments); const o = r.setSize; r.setSize = function (w, h) { if (M.on) { const a = performance.now(); o.apply(this, arguments); const d = performance.now() - a; M.c.setSize = (M.c.setSize | 0) + 1; M.ms.setSize = (M.ms.setSize || 0) + d; if (M.sz.length < 40) M.sz.push([Math.round(performance.now()), w, h, +d.toFixed(1), (window.__CPM_PHASE && window.__CPM_PHASE()) || null]); return; } return o.apply(this, arguments); }; return r; }; N.prototype = R.prototype; Object.assign(N, R); N.__w1035 = 1; THREE.WebGLRenderer = N; clearInterval(iv); } } catch (e) {} }, 5);
}, FLAG);
await openMatch(page, port, { skipLoadAll: true, name: 'Misura1035' });
await page.evaluate(() => { window.__M1035.on = true; window.__CPM_AUTOPLAY(true, { seed: 1035, policy: 'seeded', tickMs: 300 }); });
const t0 = Date.now(); const fasi = {};
const cotF = {}; let cot0 = 0;
while (Date.now() - t0 < SEC * 1000) { await sleep(1000); const [f, cm] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), (window.__CPM_COTTURA496 || {}).ms || 0]).catch(() => [null, 0]); fasi[f] = (fasi[f] | 0) + 1; if (cm >= cot0) { const k = /^hl_/.test(f || '') ? 'hl' : (f || '?'); cotF[k] = (cotF[k] | 0) + (cm - cot0); } cot0 = cm; }
fasi.cotturaPerFase = cotF;
const r = await page.evaluate(() => ({ let1041: window.__CPM_LET1041 || null, c: window.__M1035.c, ms: Object.fromEntries(Object.entries(window.__M1035.ms).map(([k, v]) => [k, +v.toFixed(1)])), sz: window.__M1035.sz, rp: window.__M1035.rp, dif: window.__CPM_DIF520 ? { giri: window.__CPM_DIF520.giri, controlli: window.__CPM_DIF520.controlli, vivi: window.__CPM_DIF520.vivi1035 | 0, asc: window.__CPM_DIF520.asc1035 | 0, letti: window.__CPM_DIF520.letti1035 | 0, webgl2: !!(window.__CPM3D && window.__CPM3D.renderer && window.__CPM3D.renderer.capabilities.isWebGL2), gpuC: window.__CPM_DIF520.gpuC, perse: window.__CPM_DIF520.perse, campioni: window.__CPM_DIF520.campioni | 0, letteTela: window.__CPM_DIF520.letteTela1039 | 0, saltati: window.__CPM_DIF520.saltati1039 | 0, tele: (() => { let n = 0; try { for (const k in TESTE470.rit) { const R = TESTE470.rit[k]; if (R && R.tex && R.tex.image && R.tex.image.getContext) n++; } if (TESTE470.cv478) n++; } catch (_e) {} return n; })() } : null, resize74: window.__CPM_RESIZE74 | 0, cottura: window.__CPM_COTTURA496 || null }));
console.log('MISURA1035', JSON.stringify({ sec: SEC, flag: FLAG, fasi, ...r, pageerror: errs.length }));
let esito = 0;
if (process.argv.includes('--guardiano')) {
  /* GUARDIANO difesa-1035: nella difesa delle teste nessuna lettura SINCRONA dalla scheda (readPixels senza buffer di destinazione) e
     isTexture solo a un giro su 20; serve almeno una lettura asincrona arrivata, altrimenti NON GIUDICATO. Il rosso (__CPM_NO_G1035)
     deve mostrare le letture sincrone e un isTexture per trama a ogni giro. */
  const rosso = FLAG.includes('__CPM_NO_G1035');
  const sinc = (r.rp || []).filter(x => !x[1] && /difesa520/.test(x[2])).length, giri = r.dif ? r.dif.giri : 0, isT = r.c.isTexture | 0;
  let v;
  if (!r.dif || giri < 4) v = ['NON GIUDICATO', 'la difesa ha fatto ' + giri + ' giri (servono 4)'];
  else if (!rosso) v = (sinc === 0 && r.dif.letti >= 1 && isT <= Math.ceil(giri / 20) * 40 + 40 && r.dif.vivi <= Math.ceil(giri / 20) + 1) ? ['VERDE', `0 letture sincrone, ${r.dif.letti} asincrone arrivate, isTexture a ${r.dif.vivi} giri su ${giri}`] : ['ROSSO', `letture sincrone ${sinc}, asincrone ${r.dif.letti}, giri con isTexture ${r.dif.vivi}/${giri}`];
  else v = (sinc >= 3 && isT >= giri) ? ['VERDE (rosso atteso)', `percorso di prima: ${sinc} letture sincrone, ${isT} isTexture in ${giri} giri`] : ['ROSSO', `il rosso non si vede: sincrone ${sinc}, isTexture ${isT}, giri ${giri}`];
  /* [giro 1039 · PO-1236] letture della TELA (campione di _campione520 + riga della tela nel confronto del 590): al massimo due per tela in
     tutta la partita (riferimento preso una volta), contro ~3 campioni a ogni giro di prima (rosso: almeno 2 a giro). Rosso __CPM_NO_G1039. */
  const R9 = FLAG.includes('__CPM_NO_G1039'), lt = r.dif ? (r.dif.campioni + r.dif.letteTela) : 0, tele = r.dif ? r.dif.tele : 0;
  if (/^VERDE/.test(v[0])) { if (!tele) v = ['NON GIUDICATO', 'nessuna tela di testa da guardare'];
    else if (!R9 && !(lt <= 2 * tele + 2 && r.dif.saltati >= 1)) v = ['ROSSO', `letture della tela ${lt} per ${tele} tele (tetto ${2 * tele + 2}), campioni saltati ${r.dif.saltati}`];
    else if (R9 && !(lt >= 2 * giri)) v = ['ROSSO', `il rosso del 1039 non si vede: letture della tela ${lt} in ${giri} giri`];
    else v[1] += ` · letture della tela ${lt} per ${tele} tele in ${giri} giri (saltati ${r.dif.saltati})`; }
  /* [giro 1041 · PO-1243] i ritratti si leggono un fotogramma DOPO il disegno (verde: g vero su ogni lettura); rosso __CPM_NO_G1041 = lettura subito */
  const R41 = FLAG.includes('__CPM_NO_G1041'), L41 = r.let1041;
  if (/^VERDE/.test(v[0])) { if (!L41 || !L41.n) v = ['NON GIUDICATO', 'nessun ritratto letto'];
    else if (!R41 && !L41.g) v = ['ROSSO', 'ritratti letti subito dopo il disegno'];
    else if (R41 && L41.g) v = ['ROSSO', 'il rosso del 1041 non si vede'];
    else v[1] += ` · ritratti ${L41.n} letti ${L41.g ? 'dopo un fotogramma' : 'subito'} (${L41.ms} ms, max ${L41.msMax})`; }
  if (errs.length) v = ['ROSSO', 'pageerror: ' + errs[0]];
  console.log(`difesa-1035 [${rosso ? 'rosso' : 'verde'}] ${v[0]} · ${v[1]}`); esito = /^VERDE/.test(v[0]) ? 0 : 1;
}
await b.close(); srv.close(); process.exit(esito);
