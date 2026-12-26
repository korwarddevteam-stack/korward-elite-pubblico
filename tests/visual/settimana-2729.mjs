#!/usr/bin/env node
/* [giri 2729-2731 · PO-2956/2957/2958] GUARDIANO «settimana normale da professionista»: dal fischio finale al calcio d'inizio dopo.
   A  una notizia senza scelta («Il progetto del club») NON apre una finestra: e' una riga in cima alla Home, nello schermo, una volta sola nel
      registro e nel diario; il tocco apre il racconto (384x758 e 360x640 col testo +30%)
   B  dopo una partita GIOCATA la settimana nuova si vive da sola (anche passando dall'intervista)
   C  chi tocca lo schermo appena rientrato la ferma
   D  dopo la gara della Nazionale la settimana passa da sola e la nuova si vive
   E  dopo una partita SIMULATA niente parte da solo
   Rosso (--rosso: __CPM_NO_G2729/2730/2731): A, B e D cadono; C ed E valgono in entrambi. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.argv.includes('--rosso'), S = fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), err = [], FOTO = process.env.CPM_FOTO;
async function apri(patch, w = 384, h = 758, t = '') {
  const st = JSON.parse(S); Object.assign(st.player, typeof patch === 'function' ? patch(st.player) : patch);
  const page = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G2729 = 1; if (r) window.__CPM_NO_G2729 = window.__CPM_NO_G2730 = window.__CPM_NO_G2731 = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), ROSSO, t]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  if (!await tasto(page, 'continua', 90000)) throw new Error('Home iniziale mai pronta');
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2000); return page;
}
async function tasto(page, src, ms = 15000) { try { const x = await page.waitForFunction(s => { const R = new RegExp(s, 'i'); return [...document.querySelectorAll('button')].reverse().find(x => R.test((x.innerText || '').replace(/\s+/g, ' ').trim()) && x.offsetParent && !x.disabled); }, src, { timeout: ms, polling: 100 }); await x.evaluate(e => e.click()); return true; } catch (e) { return false; } }
const stato = page => page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3') || '{}').player || {}; return { w: p.week, viva: !!p.weekLived }; });
const attendi = async (page, f, ms) => { const t = Date.now(); let s; do { s = await stato(page); if (f(s)) return s; await sleep(200); } while (Date.now() - t < ms); return s; };
const pulisci = page => page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); });

async function notizia(w, h, t) { /* A */
  const page = await apri(p => ({ week: 26, weekLived: true, clubProjSeen: { k: 'x', cid: p.club.id || p.club.n, season: p.season - 1, w: 1 }, stanceSeen: null, worldSeen: { s: p.season, w: 26, k: [] }, arcSeen: p.arcSeen }), w, h, t); await sleep(1500); await attendiSalvataggio543(page, { motivo: 'notizia registrata' });
  const r = await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player, e = document.querySelector('[data-cpm="notizia2729"]'), q = e && e.getBoundingClientRect();
    const fin = [...document.querySelectorAll('[data-cpm="pop224"],[data-cpm="finestra230"]')].map(x => x.innerText.slice(0, 60)); const n = p.nov2729;
    return { riga: !!e, alta: q ? Math.round(q.y) : null, h: q ? Math.round(q.height) : null, dentro: !!q && q.top >= 0 && q.bottom <= innerHeight && q.right <= innerWidth + 1, fin: fin.filter(x => /progetto del club|cambio di clima|mondo fuori/i.test(x)), progetto: (p.clubProjSeen || {}).k !== 'x', reg: n ? (p.log || []).slice(0, 3).filter(x => String(x).includes(n.t)).length : 0, dia: n ? (p.diary || []).filter(x => x.headline === n.t && x.season === p.season).length : 0 }; });
  let ap = false; if (r.riga) { await pulisci(page); await sleep(500); await page.evaluate(() => document.querySelector('[data-cpm="notizia2729-apri"]').click()); await sleep(400); ap = await page.evaluate(() => { const c = document.querySelector('[data-cpm="notizia2729-corpo"]'); return !!c && c.innerText.length > 20 && c.scrollWidth <= c.clientWidth + 1; }); }
  if (FOTO) await page.screenshot({ path: `${FOTO}/notizia-${w}-${ROSSO ? 'rosso' : 'verde'}.png` }); await page.close(); return { ...r, ap };
}
/* risponde a ogni finestra del dopo partita (intervista, verifica) come un giocatore: scelta, poi chiudi */
async function intervista(page, fine) { let n = 0; const t = Date.now(); while (Date.now() - t < 28000) { const s = await stato(page); if (fine(s)) break; const c = await page.evaluate(() => { const V = x => x.offsetParent && !x.disabled && !x.closest('.cpm-nav-bar'), M = [...document.querySelectorAll('.cpm-velo150,[role="dialog"]')].reverse(); for (const m of M) { const q = [...m.querySelectorAll('button')].filter(V), x = q.find(x => /^chiudi/i.test(x.innerText.trim())) || q.find(x => x.innerText.trim().length > 8); if (x) { x.click(); return 1; } } return 0; }); n += c; await sleep(500); } return n; }
async function dopo(tipo, ferma) { /* B C D */
  const naz = tipo === 'naz';
  const page = naz ? await apri(() => { const q = JSON.parse(fs.readFileSync(new URL('./fixtures/save-2729-nazionale.json', import.meta.url), 'utf8')); const P = q.player || q; return { ...P, weekLived: true, hasAgent: false, agentCheckin: null, agentHint: { n: 9, s: 2, w: 9, due: null } }; }) : await apri({ week: 36, weekLived: true });
  await pulisci(page); await sleep(400); await attendiSalvataggio543(page, { motivo: 'settimana di partenza' }); const w0 = (await stato(page)).w;
  const in1 = await page.evaluate(n => n ? window.__CPM_CAREER.apriNaz55() : null, naz);
  if (!naz) { await tasto(page, '^(⚽|🏆|🌍)? ?gioca vs', 8000); await sleep(1500); }
  await page.waitForFunction(() => !document.querySelector('.cpm-nav-bar'), null, { timeout: 15000 }).catch(() => {}); await sleep(1200); const dentro = await page.evaluate(() => !document.querySelector('.cpm-nav-bar'));
  if (!dentro && FOTO) await page.screenshot({ path: `${FOTO}/non-entrata-${tipo}.png` });
  if (ferma) await page.evaluate(() => { const o = setInterval(() => { if (document.querySelector('.cpm-nav-bar')) { clearInterval(o); setTimeout(() => { document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); window.__fermo = 1; }, 600); } }, 20); });
  const f = await page.evaluate(n => window.__CPM_CAREER[n ? 'fine2464' : 'fine965'](n ? { context: 'euroMondiale_qualif', opponent: 'Svizzera', assente1482: 0 } : {}), naz);
  const fin = s => s.w === w0 + 1 && s.viva; const iv = ferma ? 0 : await intervista(page, fin); if (ferma) await sleep(5000); await attendiSalvataggio543(page, { motivo: 'settimana dopo la partita' });
  const s = await stato(page), fm = await page.evaluate(() => window.__fermo || 0); if (FOTO) await page.screenshot({ path: `${FOTO}/${tipo}-${ferma ? 'fermo' : 'solo'}-${ROSSO ? 'rosso' : 'verde'}.png` }); const tr = await page.evaluate(() => JSON.stringify([window.__CPM_G2730W, window.__CPM_G2391])); await page.close(); return { dentro, tr, in1, f, w0, ...s, iv, fm };
}
async function simulata() { /* E */
  const page = await apri({ week: 36, weekLived: true }); await pulisci(page); await sleep(300); await attendiSalvataggio543(page, { motivo: 'settimana da simulare' }); const w0 = (await stato(page)).w;
  await tasto(page, '^(⏩|🎲|⚡)? ?simula\\b'); await sleep(1200); await attendiSalvataggio543(page, { motivo: 'dopo Simula' }); let s = await stato(page); if (s.w === w0) { await tasto(page, 'simula', 3000); await attendi(page, x => x.w > w0, 8000); }
  await sleep(4000); await attendiSalvataggio543(page, { motivo: 'settimana simulata' }); s = await stato(page); await page.close(); return { w0, ...s };
}
const SOLO = process.env.CPM_SOLO; if (SOLO) { console.log(JSON.stringify(await dopo(SOLO))); process.exit(0); }
const [A1, A2] = await Promise.all([notizia(384, 758, ''), notizia(360, 640, '30')]), [B, C] = await Promise.all([dopo('club'), dopo('club', true)]), [D, E] = await Promise.all([dopo('naz'), simulata()]);
await b.close(); srv.close();
const na = R => R.riga && R.dentro && R.h >= 40 && !R.fin.length && R.progetto && R.reg === 1 && R.dia === 1 && R.ap, a = na(A1) && na(A2);
const bb = B.f === true && B.w === B.w0 + 1 && B.viva, c = C.f === true && C.w === C.w0 + 1 && !C.viva && C.fm === 1, d = D.f === true && D.w === D.w0 + 1 && D.viva, e = E.w === E.w0 + 1 && !E.viva;
for (const [n, R] of [['A 384', A1], ['A 360/+30%', A2], ['B club', B], ['C toccato', C], ['D nazionale', D], ['E simulata', E]]) console.log(n + ': ' + JSON.stringify(R)); if (err.length) console.log('errori: ' + err.slice(0, 3).join(' | '));
console.log(`A notizia in riga ${a ? '✓' : '✗'} · B riparte da sola ${bb ? '✓' : '✗'} · C si ferma al tocco ${c ? '✓' : '✗'} · D Nazionale ${d ? '✓' : '✗'} · E simulata ferma ${e ? '✓' : '✗'}`);
if (ROSSO) { const cade = !A1.riga && A1.fin.length > 0 && !A2.riga && !bb && B.f === true && B.w === B.w0 + 1 && !d && D.f === true && D.w === D.w0 && c && e && !err.length; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = a && bb && c && d && e && !err.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
