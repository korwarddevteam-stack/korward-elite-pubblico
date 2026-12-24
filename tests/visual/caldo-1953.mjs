#!/usr/bin/env node
/* [giro 1953 · PO-2180] GUARDIANO: CON LA SCENA 3D A SCHERMO NON SI COMPILA NIENTE DI CIO' CHE SI PUO' PREPARARE PRIMA. Percorso vero (come
   programmi-vera-1634: pre-partita, «Gioca la partita», formazioni, «Ingresso in campo»), corpi accesi, 412x915, poi 3 highlight risolti con
   esito riuscito (gol: i flash dei telefoni in tribuna si accendono). Per ogni linkProgram: fase e nome dello shader.
   A  dopo il fischio, nelle fasi hl_*, nessun programma di SpriteMaterial o ShaderMaterial (sprite dei nomi e dei fumogeni, flash 1702);
   B  i flash veri sono stati creati (la scena che li chiede e' stata giocata: altrimenti non giudicato = rosso);
   C  il testimone __CPM_C1953 c'e' (i tre oggetti di preparazione sono in scena).
   I corpi (teste cotte durante il gioco fluido, giro 1637) non si giudicano qui. Rosso: CPM_ROSSO1953=1 (gioco con __CPM_NO_G1953) deve fallire A. */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO1953 === '1', braccio = ROSSO ? 'rosso' : 'verde';
const CPU = +(process.env.CPU || 1), PRE = +(process.env.PRE ?? 6000), FORM = +(process.env.FORM ?? 3000), N = 1;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
const clic = (page, re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, re.source);
let esito = 1;
for (let n = 0; n < N; n++) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G1953 = 1; });
  await page.evaluate(() => { window.__F1953 = 0; const P = THREE.ShaderMaterial.prototype; Object.defineProperty(P, 'fragmentShader', { configurable: true, get() { return this.__fs1953; }, set(v) { this.__fs1953 = v; if (typeof v === 'string' && v.indexOf('gl_PointCoord*2.0-1.0') >= 0) window.__F1953++; } }); });
  await page.evaluate(() => { window.__LP = []; for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) { if (!C) continue; const o = C.prototype.linkProgram; C.prototype.linkProgram = function (p) { let f = '-'; try { f = window.__CPM_PHASE ? window.__CPM_PHASE() : '-'; } catch (e) {} const t0 = performance.now(); const r = o.call(this, p); let src = ''; try { const sh = this.getAttachedShaders(p); const fs = sh.map(x => this.getShaderSource(x)).find(x => /gl_FragColor|fragColor|pc_fragColor/.test(x)) || ''; const d = fs.match(/#define [A-Z_]+/g) || []; const m = fs.match(/#define SHADER_NAME [^\n]*/); src = (m ? m[0].slice(19) : '?') + ' ' + d.filter(x => /USE_|SKIN|SHADOW|FOG|POINT|INSTANC/.test(x)).map(x => x.slice(8)).join(' ').slice(0, 160) + ' || ' + (fs.match(/uniform float [a-z]+\d{3,4}/g) || []).join(',').slice(0, 120); } catch (e) {} (window.__LPS = window.__LPS || []).push([f, src]); window.__LP.push([f, performance.now()]); return r; }; } });
  await page.evaluate(() => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_W720 = { n: 0, log: [] };
    window.__T = {}; let l = performance.now(); window.__T.maxg = 0; const st = () => { const t = performance.now(); const T = window.__T; if (T.on) { if (t - l > T.maxg) T.maxg = t - l; if (!T.comp && window.__CPM_HYPER_COMPILED74 === true) T.comp = t; const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph === 'walkout' && !T.walk) T.walk = t; if (ph === 'playing' && !T.play) T.play = t; } l = t; requestAnimationFrame(st); }; requestAnimationFrame(st); });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  await sleep(PRE);
  for (let k = 0; k < 40; k++) { const f = await page.evaluate(() => window.__CPM_PHASE()).catch(() => null); if (f === 'formations') break; await clic(page, /Gioca la partita|Vedi le formazioni/); await sleep(300); }
  await sleep(FORM);
  const TC = await page.evaluate(() => { window.__T.on = 1; window.__T.tc = performance.now(); return window.__T.tc; }); await clic(page, /Ingresso in campo/);
  await page.waitForFunction(() => window.__T.play, null, { timeout: 150000, polling: 200 }).catch(() => {});
  const r = await page.evaluate((TC) => { const v = window.__CPM_ATT703V || {}; const T = window.__T; const s = x => x != null ? Math.round((x - TC) / 100) / 10 : null; const dp = {}; for (const [k, ms, t] of window.__CPM_W720.log) if (t >= TC) dp[k] = Math.round((dp[k] || 0) + ms); return { velo: s(v.disegnata), tolta: s(v.tolta), compilato: s(T.comp), walkout: s(T.walk), playing: s(T.play), maxg: Math.round(T.maxg), dopo: dp }; }, TC);
  const lp0 = await page.evaluate(() => window.__LP.length);
  const t0 = Date.now(); let hl = 0, prev = '';
  while (Date.now() - t0 < +(process.env.DUR || 240000) && hl < +(process.env.HL || 3)) { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (f === 'hl_choose') { await sleep(1500); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} }); } if (f === 'hl_result' && prev !== 'hl_result') hl++; if (f === 'ended') break; prev = f; await sleep(400); }
  const lp = await page.evaluate((n0) => { const a = {}; window.__LP.slice(n0).forEach(([f]) => a[f] = (a[f] || 0) + 1); return { tot: window.__LP.length, dopoFischio: a, chi: (window.__LPS || []).slice(n0) }; }, lp0); 
  const ex = await page.evaluate(() => ({ f: window.__F1953 | 0, c: window.__CPM_C1953 || null }));
  const tardivi = lp.chi.filter(([f, src]) => /^hl_/.test(f) && /^ ?(SpriteMaterial|ShaderMaterial)/.test(src));
  const flash = ex.f - (ex.c ? 1 : 0);
  console.log(`  programmi ${lp.tot} · dopo il fischio ${JSON.stringify(lp.dopoFischio)} · in 3D da preparare ${tardivi.length} ${tardivi.map(x => x.join(':')).join(' | ')} · flash veri creati ${flash} · testimone ${JSON.stringify(ex.c)} · highlight ${hl}`);
  const A = tardivi.length === 0, B = flash >= 1, C = ROSSO ? true : !!ex.c;
  const motivo = [A ? '' : `A ${tardivi.length} programmi compilati in 3D`, B ? '' : 'B flash mai creati: non giudicato', C ? '' : 'C testimone assente'].filter(Boolean).join(' · ');
  if (ROSSO) { esito = (!A && B) ? 0 : 1; console.log(esito === 0 ? `PASS [rosso] senza 1953 il guardiano boccia (${motivo})` : `FAIL [rosso] ${A ? 'il gioco senza 1953 passa: il guardiano non vede' : motivo}`); }
  else { esito = (A && B && C) ? 0 : 1; console.log(esito === 0 ? `PASS [verde] nessun programma da preparare compilato in 3D` : `FAIL [verde] ${motivo}`); }
  console.log(`giro ${n + 1} CPU x${CPU} pre ${PRE / 1000}s form ${FORM / 1000}s · dal tocco: velo ${r.velo} s · compilato ${r.compilato} s · velo tolto ${r.tolta} s · ingresso ${r.walkout} s · fischio ${r.playing} s · blocco max ${r.maxg} ms · pezzi dopo il tocco ${JSON.stringify(r.dopo)}`);
  await ctx.close();
}
await b.close(); srv.close(); if (errs.length) console.log('errori', errs.slice(0, 3));
process.exit(esito);
