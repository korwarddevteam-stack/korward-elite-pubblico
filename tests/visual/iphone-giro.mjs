#!/usr/bin/env node
/* PROVA IPHONE (sonda, non guardiano): il gioco come lo apre un giocatore, in WebKit col formato scelto da CPM_IPHONE (lib/webkit-iphone.mjs).
   Parti (CPM_PARTI, separate da virgola): casa · salva · schede · fuori · partita · audio. Per ogni schermata una foto e il controllo dell'impaginazione:
   tasti fuori dallo schermo o sotto tacca e riga in basso, testi tagliati, pagina piu' larga dello schermo.
   Uso: CPM_IPHONE=piccolo CPM_FOTO=<cartella> node iphone-giro.mjs */
import fs from 'node:fs';
import { FORMATO, NOME, memoria } from './lib/webkit-iphone.mjs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || 'out/iphone-giro'; fs.mkdirSync(FOTO, { recursive: true });
const PARTI = (process.env.CPM_PARTI || 'casa,salva,schede,fuori,partita,audio').split(','), M = FORMATO.m || { top: 0, bottom: 0 };
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), port = srv.address().port, b = await chromium.launch(), R = {};
const dice = (k, v) => { R[k] = v; console.log((v && v.ko ? 'KO  ' : 'OK  ') + k + ' ' + JSON.stringify(v).slice(0, 900) + ` · ${memoria()} MB`); };
const pag = async (o = {}, init) => { const c = await b.newContext({ serviceWorkers: 'block', ...o }), p = await c.newPage(); await installCdnRoutes(p);
  await p.addInitScript(() => { window.__CPM_G2794 = 1;/* l'interfaccia che vede chi gioca (sotto ?cpmtest=1 resterebbe quella di prima) */ window.__acs = []; for (const k of ['AudioContext', 'webkitAudioContext']) { const A = window[k]; if (!A) continue; const W = function (...a) { const c = new A(...a); window.__acs.push(c); return c; }; W.prototype = A.prototype; try { window[k] = W; } catch (e) {} } });
  if (init) await p.addInitScript(init.f, init.a); return { c, p }; };
const vivo = p => p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
const guarda = async (p, n) => { await p.screenshot({ path: `${FOTO}/${NOME}-${n}.png`, scale: 'css' }).catch(e => console.log('foto', n, String(e.message).slice(0, 90)));
  return p.evaluate(({ su, giu }) => { const W = innerWidth, H = innerHeight, g = [], sotto = [], tagl = [];
    const visto = e => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && +s.opacity > .05 && e.getClientRects().length; };
    const scorre = e => { for (let n = e.parentElement; n; n = n.parentElement) { const s = getComputedStyle(n); if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight + 2) return true; if (/(auto|scroll)/.test(s.overflowX) && n.scrollWidth > n.clientWidth + 2) return true; } return false; };
    for (const e of document.querySelectorAll('button,[role=button],input,select')) { if (!visto(e)) continue; const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue; const t = (e.innerText || e.getAttribute('aria-label') || e.tagName).replace(/\s+/g, ' ').slice(0, 34);
      const x = Math.min(W - 1, Math.max(0, r.x + r.width / 2)), y = Math.min(H - 1, Math.max(0, r.y + r.height / 2)), q = document.elementFromPoint(x, y); const sopra = q && (e.contains(q) || q.contains(e));
      if (!scorre(e) && (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1)) g.push(`${t} [${Math.round(r.top)}-${Math.round(r.bottom)}/${H}]`);
      else if (!scorre(e) && sopra && (r.top < su - 1 || r.bottom > H - giu + 6)) sotto.push(`${t} [${Math.round(r.top)}-${Math.round(r.bottom)}/${H}]`); }
    for (const e of document.querySelectorAll('button,h1,h2,h3')) { if (visto(e) && e.children.length === 0 && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible') tagl.push(e.innerText.slice(0, 40)); }
    const o = { largo: document.documentElement.scrollWidth - W }; if (g.length) o.fuori = g.slice(0, 8); if (sotto.length) o.sottoTacca = sotto.slice(0, 8); if (tagl.length) o.tagliati = tagl.slice(0, 6); if (g.length || sotto.length || o.largo > 1) o.ko = 1; return o; }, { su: M.top, giu: M.bottom }).catch(e => ({ ko: 1, errore: String(e.message).slice(0, 160) })); };
const tele = p => p.evaluate(() => [...document.querySelectorAll('canvas')].map(c => { const r = c.getBoundingClientRect(); return { w: c.width, h: c.height, css: Math.round(r.width) + 'x' + Math.round(r.height) }; }).slice(0, 4)).catch(() => null);
/* quanto e' vario cio' che si vede: una foto tutta di un colore vuol dire scena vuota */
const vario = async p => { try { const s = (await p.screenshot({ scale: 'css', type: 'jpeg', quality: 60 })).length; return Math.round(s / 1024) + ' KB'; } catch (e) { return '?'; } };
const URL0 = `http://localhost:${port}/CARRIER-MANAGER-AV.html`, urlT = URL0 + '?cpmtest=1';
const carriera = async (p) => { await p.goto(urlT, { waitUntil: 'load', timeout: 90000 }); await vivo(p); await sleep(1500); await p.getByText('Continua', { exact: false }).first().tap({ timeout: 9000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500); };
const conSave = { f: s => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, a: SAVE };
const via = (p, si) => p.evaluate(si => { for (const [k, v] of [['visibilityState', si ? 'hidden' : 'visible'], ['hidden', si]]) Object.defineProperty(document, k, { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new PageTransitionEvent(si ? 'pagehide' : 'pageshow', { persisted: true })); }, si);
const parte = async (k, f) => { if (!PARTI.includes(k)) return; try { await f(); } catch (e) { dice(k + '-errore', { ko: 1, e: String(e.message).slice(0, 300) }); } };

await parte('casa', async () => { const { c, p } = await pag(); const t0 = Date.now(); await p.goto(URL0, { waitUntil: 'load', timeout: 90000 }); await vivo(p); const ms = Date.now() - t0; await sleep(2500);
  const v = await p.evaluate(() => ({ ua: navigator.userAgent.slice(0, 90), offscreen: typeof OffscreenCanvas, g3981: !!document.__g3981, gl2: !!document.createElement('CANVAS').getContext('webgl2'), dpr: devicePixelRatio, w: innerWidth, h: innerHeight, audioSession: typeof navigator.audioSession, versione: (document.body.innerText.match(/7\.\d+\.\d+/) || [])[0] }));
  dice('apertura', { ms, ...v, ...(await guarda(p, '01-apertura')) }); 
  await p.getByText('Nuova carriera', { exact: false }).first().tap({ timeout: 8000 }).catch(() => {}); await sleep(2000); dice('nuova-carriera', await guarda(p, '02-nuova-carriera')); await c.close(); });

await parte('salva', async () => { const { c, p } = await pag({}, conSave), S = q => q.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return [s.name, s.season, s.week, s.ovr, s.club && s.club.n].join('|'); }); await carriera(p); const a = await S(p); await carriera(p); const r = await S(p); const st = await c.storageState(); await c.close();
  const { c: c2, p: p2 } = await pag({ storageState: st }); await carriera(p2); const z = await S(p2); dice('salvataggio', { prima: a, ricarica: r === a, chiusura: z === a, ...(a === r && a === z ? {} : { ko: 1 }), ...(await guarda(p2, '03-ripresa')) }); await c2.close(); });

await parte('schede', async () => { const { c, p } = await pag({}, conSave); await carriera(p); for (let i = 0; i < 6; i++) { await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(400); }
  for (const t of ['dashboard', 'calendar', 'standings', 'training', 'club', 'ufficio', 'profile']) { await p.evaluate(t => window.__CPM_CAREER.goTab(t), t); await sleep(1600); dice('scheda-' + t, await guarda(p, '04-' + t)); } await c.close(); });

await parte('fuori', async () => { const { c, p } = await pag({}, conSave); await carriera(p); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriGala(); }); await p.waitForFunction(() => !!window.__CPM_GALAFOV137, null, { timeout: 150000 }); await sleep(5000);
  dice('scena3d-gala', { tele: await tele(p), foto: await vario(p), ...(await guarda(p, '05-gala')) });
  await via(p, true); await sleep(5000); await via(p, false); await sleep(3000); dice('scena3d-dopo-rientro', { tele: await tele(p), foto: await vario(p), viva: await p.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(); (function f() { n++; performance.now() - t < 2500 ? requestAnimationFrame(f) : r(+(n / 2.5).toFixed(1)); })(); })), ...(await guarda(p, '06-gala-rientro')) });
  /* la perdita vera della grafica: iOS butta il contesto delle pagine lasciate in secondo piano */
  const persa = await p.evaluate(async () => { const q = [...document.querySelectorAll('canvas')].map(c => c.getContext('webgl2') || c.getContext('webgl')).find(Boolean); if (!q) return 'nessun contesto'; const e = q.getExtension('WEBGL_lose_context'); if (!e) return 'estensione assente'; e.loseContext(); await new Promise(r => setTimeout(r, 2500)); try { e.restoreContext(); } catch (x) {} return 'persa'; }); await sleep(14000);
  dice('scena3d-grafica-persa', { persa, tele: await tele(p), foto: await vario(p), ...(await guarda(p, '07-gala-grafica-persa')) }); await c.close(); });

await parte('partita', async () => { const { c, p } = await pag({}, { f: () => { window.__CPM_AUDIO402 = 1; window.__CPM_IOS4044 = 1; window.__CPM_GLB = true; window.__CPM_G2794 = 0;/* l'apertura del banco conosce solo i menu di prima: si passa all'interfaccia di chi gioca a partita aperta */ }, a: null }); await openMatch(p, port, { skipLoadAll: true }); await p.evaluate(() => { window.__CPM_G2794 = 1; }); const visti = {}, fine = Date.now() + 330000; let n = 0, rientro = 0;
  while (Date.now() < fine) { const f = await matchPhase(p); if (f && !visti[f]) { visti[f] = 1; await sleep(/hl_|walkout|formations/.test(f) ? 2600 : 1500); dice('fase-' + f, { minuto: await p.evaluate(() => window.__CPM_CLOCK && window.__CPM_CLOCK()), tele: await tele(p), foto: await vario(p), ...(await guarda(p, '08-' + (++n) + '-' + f)) });
      if (f === 'playing') { const q = await p.evaluate(() => [...document.querySelectorAll('[data-cpm="vel3972"] button')].map(b => { const r = b.getBoundingClientRect(); return [b.dataset.vel, Math.round(r.top), Math.round(r.bottom)]; })); dice('tasti-velocita', { q, ...(q.length === 3 ? {} : { ko: 1 }) }); } }
    if (/^hl_/.test(f || '') && !rientro) { rientro = 1; await via(p, true); await sleep(4000); await via(p, false); await sleep(2500); dice('highlight-dopo-rientro', { fase: await matchPhase(p), tele: await tele(p), foto: await vario(p), ...(await guarda(p, '09-highlight-rientro')) });  const pz = p.getByText('Tocca per riprendere').first(); if (await pz.count()) { await pz.tap({ timeout: 4000 }).catch(() => {}); await sleep(800); dice('pausa-tolta', { ...(await p.getByText('Tocca per riprendere').count() ? { ko: 1 } : {}) }); } }
    if (f === 'hl_intro') await p.getByText('Tocca per iniziare').first().tap({ timeout: 1500 }).catch(() => {});
    if (f === 'hl_choose' && visti.scelte) await p.locator('[data-cpm="scelte"] button').first().tap({ timeout: 2500 }).catch(() => {});
    if (f === 'hl_choose') { const t = await p.evaluate(() => { const q = [...document.querySelectorAll('button')].filter(e => e.offsetParent && e.getBoundingClientRect().height >= 40 && !e.closest('[data-cpm="vel3972"]') && !/pausa|audio|salta|esci/i.test(e.innerText + (e.getAttribute('aria-label') || ''))); return q.map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 40)); }); if (!visti.scelte) { visti.scelte = 1; console.log('  scelte', JSON.stringify(t)); } }
    if (visti.hl_result && visti.playing) break; await sleep(500); }
  dice('partita', { fasi: Object.keys(visti), ...(visti.playing && (visti.hl_choose || visti.hl_result) ? {} : { ko: 1 }) }); await c.close(); });

await parte('audio', async () => { const { c, p } = await pag({}, { f: () => { window.__CPM_AUDIO402 = 1; }, a: null }); await p.goto(urlT, { waitUntil: 'load' }); await vivo(p); await sleep(4000); const st = () => p.evaluate(() => ({ stati: window.__acs.map(c => c.state), sess: navigator.audioSession && navigator.audioSession.type })); const prima = await st(); await p.touchscreen.tap(Math.round(FORMATO.vp[0] / 2), M.top + 12); await sleep(1500); const dopo = await st();
  dice('audio-primo-tocco', { prima, dopo, ...(dopo.stati.includes('running') ? {} : { ko: 1 }) }); await c.close(); });

fs.writeFileSync(`${FOTO}/${NOME}-risultati.json`, JSON.stringify(R, null, 1)); await b.close(); srv.close(); const k = Object.entries(R).filter(([, v]) => v && v.ko).map(([k]) => k); console.log(`FINE ${NOME}: ${Object.keys(R).length} controlli, da guardare ${k.length}: ${k.join(' · ')}`); process.exit(0);
