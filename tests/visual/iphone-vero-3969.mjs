#!/usr/bin/env node
/* [giri 3969-3972 · PO-4196-4199 · prima prova su iPhone vero, 30/12] GUARDIANO DEI QUATTRO DIFETTI VISTI SUL VIDEO DI UN IPHONE (393x660, Safari con la sua barra).
   P. il pallone del campo 2D si riconosce: dentro il raggio dell'anello ci sono i pixel bianchi del pallone E un anello bianco staccato
      (almeno 10 direzioni su 16 con bianco fuori dal pallone), in ogni foto presa in `playing`.
   A. l'audio: con una audioSession finta la pagina dichiara «playback», e «ambient» col muto del gioco; con un contesto che, come Safari,
      rifiuta resume() dentro il pointerdown del dito, il primo tocco lo fa partire lo stesso.
   Z. il pizzico: un gesturestart sulla pagina viene annullato.
   V. la velocita': sotto il campo ci sono i tre tasti 1x · 1,5x · 2x, alti almeno 40, si parte da 1x, toccando 2x il tasto resta acceso e la scelta
      e' salvata; il battito prima del primo highlight e' di 1700 ms a 1x (lo misura ritmo-3281).
   Il comportamento di Safari qui e' SIMULATO in Chromium: la conferma vera e' il telefono.
   ROSSO --rosso (__CPM_NO_G3969, __CPM_NO_G3970, __CPM_NO_G3971, __CPM_NO_G3972): P, A, Z e V cadono tutti e quattro. Uso: npm run iphone-vero-3969   (CPM_FOTO=<cartella> salva le foto) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), cad = {}, cade = (k, t) => (cad[k] = cad[k] || []).push(t);
const pagina = async (extra) => { const ctx = await b.newContext({ viewport: { width: 393, height: 660 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(ctx); const p = await ctx.newPage(); p.on('pageerror', e => cade('errori', String(e.message).slice(0, 140)));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G3969 = window.__CPM_NO_G3970 = window.__CPM_NO_G3971 = window.__CPM_NO_G3972 = true; window.__CPM_PALL2D = {}; }, ROSSO); if (extra) await p.addInitScript(extra); return p; };
/* A e Z: pagina d'apertura */
{ const p = await pagina(() => { window.__CPM_AUDIO402 = true;
    const S = { type: 'auto' }; Object.defineProperty(navigator, 'audioSession', { value: S, configurable: true });
    let giu = false; addEventListener('pointerdown', e => { giu = e.pointerType !== 'mouse'; }, true); addEventListener('pointerup', () => { giu = false; }, true);
    const R = AudioContext.prototype.resume; window.__RIF = 0; window.__OK = 0; window.__CTX = [];
    /* come Safari: il contesto nasce fermo e fuori da un gesto valido non riparte */
    window.AudioContext = class extends AudioContext { constructor(...a) { super(...a); window.__CTX.push(this); this.suspend(); } resume() { if (giu) { window.__RIF++; return Promise.reject(new Error('gesto non valido')); } window.__OK++; return R.call(this); } }; });
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await sleep(6000);
  await p.touchscreen.tap(196, 8); await sleep(1200);
  const a = await p.evaluate(() => ({ t: navigator.audioSession.type, rif: window.__RIF, ok: window.__OK, st: window.__CTX.map(c => c.state) }));
  const m = await p.evaluate(() => { const M = window.__CPM_AUDIOMGR || (typeof AudioMgr !== 'undefined' ? AudioMgr : null); if (!M) return null; M.toggleMute(); const x = navigator.audioSession.type; M.toggleMute(); return [x, navigator.audioSession.type]; }).catch(() => null);
  const z = await p.evaluate(() => { const e = new Event('gesturestart', { bubbles: true, cancelable: true }); document.body.dispatchEvent(e); return e.defaultPrevented; });
  console.log('  audio', JSON.stringify(a), 'muto', JSON.stringify(m), 'pizzico fermato', z);
  if (!a.st.length || !a.rif) cade('non giudicato', 'il contesto audio non nasce o non prova a partire al tocco');
  if (a.t !== 'playback' || a.st[0] !== 'running' || (m && (m[0] !== 'ambient' || m[1] !== 'playback'))) cade('A', JSON.stringify({ a, m }));
  if (!z) cade('Z', 'pizzico non annullato'); await p.context().close(); }
/* P: partita vera */
{ const p = await pagina(); await openMatch(p, port, { skipLoadAll: true, name: 'Vairo' });
  await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => cade('non giudicato', 'partita non avviata')); await sleep(1500);
  const tre = () => p.evaluate(() => [...document.querySelectorAll('[data-cpm="vel3972"] button')].map(b => { const q = b.getBoundingClientRect(); return { v: b.dataset.vel, on: b.getAttribute('aria-pressed'), x: q.x + q.width / 2, y: q.y + q.height / 2, h: q.height, sopra: b.contains(document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2)) }; }));
  const v0 = await tre(); if (v0[2]) { await p.touchscreen.tap(v0[2].x, v0[2].y); await sleep(500); }
  const v1 = await tre(), sal = await p.evaluate(() => localStorage.getItem('cpm-match-speed')); console.log('  velocita', JSON.stringify(v0.map(q => [q.v, q.on, q.h, q.sopra])), 'dopo il tocco su 2x', v1.map(q => q.on).join(), 'salvata', sal);
  if (v0.length !== 3 || v0[0].on !== 'true' || v0.some(q => q.h < 40 || !q.sopra) || v1[2]?.on !== 'true' || sal !== '2') cade('V', v0.length + ' tasti, salvata ' + sal);
  await p.evaluate(() => { window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 4242, policy: 'seeded', tickMs: 300 }); });
  const M = []; for (let i = 0; i < 160 && M.length < 8; i++) { await sleep(600);
    const m = await p.evaluate(async () => { if (!window.__CPM_PHASE || window.__CPM_PHASE() !== 'playing') return null; await new Promise(r => requestAnimationFrame(r)); const w = window.__CPM_PALL2D, c = document.querySelector('canvas[data-cpm="campo2d"]'); if (!c || !w || w.rb == null) return null;
      const k = c.width / c.getBoundingClientRect().width, g = c.getContext('2d'), L = (x, y) => { const d = g.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data; return Math.min(d[0], d[1], d[2]); };
      let dir = 0; for (let a = 0; a < 16; a++) { const t = a * Math.PI / 8; let su = false; for (let q = w.rb * 1.5; q <= w.rb * 2.8; q += 0.2) if (L(w.x + Math.cos(t) * q, w.y + Math.sin(t) * q) > 200) su = true; if (su) dir++; }
      return { dir, rb: w.rb, r: w.r, volo: w.volo }; });
    if (!m) continue; M.push(m); if (FOTO) await p.locator('canvas[data-cpm="campo2d"]').screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${M.length}.png` }).catch(() => {}); }
  console.log('  pallone', JSON.stringify(M)); if (M.length < 4) cade('non giudicato', 'campo 2D visto ' + M.length + ' volte');
  const no = M.filter(m => m.dir < 10 || m.rb < 4).length; if (no) cade('P', no + ' foto su ' + M.length + ' senza anello'); await p.context().close(); }
await b.close(); srv.close(); for (const k in cad) console.log(`  ${k}: ${cad[k].join(' · ')}`);
const N = cad['non giudicato'] || cad.errori, ok = ROSSO ? !N && cad.P && cad.A && cad.Z && cad.V : !Object.keys(cad).length;
console.log(ok ? `✅ PASS iphone-vero ${ROSSO ? 'ROSSO: P, A, Z e V cadono come devono' : 'VERDE'}` : `❌ FAIL iphone-vero ${ROSSO ? 'ROSSO' : 'VERDE'}`); process.exit(ok ? 0 : 1);
