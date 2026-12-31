#!/usr/bin/env node
/* [giri 2391-2392 · PO-2618/2619] GUARDIANO «tra una partita e l'altra senza tocchi a vuoto». Salvataggio vero (S5, professionista):
   A  settimana senza partita: UN tocco su «Avanza Settimana» porta alla settimana nuova gia' vissuta (finestra o fascia della settimana)
   B  chi tocca lo schermo appena cambia la settimana la ferma: resta «Vivi la Settimana», niente parte da solo.
      [giro 4032 · PO-4259] Dal 4032 la settimana parte nello stesso giro (Antonio 31/12: niente Home toccabile prima di una scena che arriva
      da sola), quindi non c'e' piu' un attimo per toccare: B vale solo col rosso del 4032 (__CPM_NO_G4032), che rimette l'attesa di 0,7 s.
      Che parta subito lo giudica scena-sola-4032.
   C  dopo una partita simulata NON parte da sola (li' c'e' il risultato da leggere)
   D  settimana 23: un riquadro solo, la notte del mercato col tasto «Vai dal procuratore»; vissuta la notte, nessun riquadro; tutto a
      schermo a 384x758 e a 360x640 col testo +30%
   Rosso (--rosso: __CPM_NO_G2391/2392): A e D devono cadere; B e C valgono in entrambi. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.argv.includes('--rosso'), S = fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), err = [];
async function apri(patch, w = 384, h = 758, t = '', no4032 = false) {
  const st = JSON.parse(S); Object.assign(st.player, patch);
  const page = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([s, r, t, n4]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2391 = window.__CPM_NO_G2392 = 1; if (n4) window.__CPM_NO_G4032 = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), ROSSO, t, no4032]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  if (!await tasto(page, 'continua', 90000)) throw new Error('Home iniziale mai pronta');
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2000);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(500); return page;
}
async function tasto(page, src, ms = 15000) { try { const x = await page.waitForFunction(s => { const R = new RegExp(s, 'i'); return [...document.querySelectorAll('button')].reverse().find(x => R.test((x.innerText || '').replace(/\s+/g, ' ').trim()) && x.offsetParent && !x.disabled); }, src, { timeout: ms, polling: 100 }); await x.evaluate(e => e.click()); return true; } catch (e) { return false; } }
const stato = page => page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3') || '{}').player || {}; return { w: p.week, viva: !!p.weekLived }; });
const lista = page => page.evaluate(() => (window.__CPM_G2391 || []).length);
const attendi = async (page, f, ms) => { const t = Date.now(); let s; do { s = await stato(page); if (f(s)) return s; await sleep(200); } while (Date.now() - t < ms); return s; };

async function avanza(ferma) { /* A e B */
  const page = await apri({ week: 26, weekLived: true }, 384, 758, '', ferma);
  if (ferma) await page.evaluate(() => { /* [giro 2729] la testata non dice piu' «settimana 27 di» e il salvataggio arriva in ritardo: la settimana nuova si riconosce dal tasto «Vivi la settimana» */ const W = () => [...document.querySelectorAll('button')].some(x => x.offsetParent && /vivi la settimana/i.test(x.innerText || '')); const o = setInterval(() => { if (W()) { clearInterval(o); document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); window.__fermo = 1; } }, 20); });
  const c = await tasto(page, 'avanza settimana'); await attendi(page, s => s.w === 27 && s.viva, ferma ? 5000 : 12000); await sleep(ferma ? 1500 : 300);
  const s = await stato(page), n = await lista(page), f = await page.evaluate(() => window.__fermo || 0); await page.close(); return { c, ...s, n, f };
}
async function dopoPartita() { /* C */
  const page = await apri({ week: 36, weekLived: true }); const w0 = (await stato(page)).w;
  const c = await tasto(page, '^(⏩|🎲|⚡)? ?simula\\b'); await sleep(1200); await attendiSalvataggio543(page, { motivo: 'dopo Simula' }); let s = await stato(page); if (s.w === w0) { await tasto(page, 'simula', 3000); s = await attendi(page, x => x.w > w0, 8000); }
  await sleep(3000); await attendiSalvataggio543(page, { motivo: 'settimana salvata' }); s = await stato(page); const n = await lista(page); await page.close(); return { c, w0, ...s, n };
}
async function notte(w, h, t, vissuta) { /* D */
  const page = await apri({ week: 23, weekLived: false, ...(vissuta ? { notte867: '5-23' } : {}) }, w, h, t);
  const r = await page.evaluate(() => { const V = q => [...document.querySelectorAll(q)].filter(x => x.offsetParent), N = V('[data-cpm="notte867"]')[0], q = N && [...N.querySelectorAll('button')].map(x => { const r = x.getBoundingClientRect(); return { t: x.innerText.trim(), ok: r.left >= 0 && r.right <= innerWidth + 1 && r.height >= 40 && x.scrollWidth <= x.clientWidth + 1 }; }); return { notte: !!N, merc: V('[data-cpm="mercato621"]').length, q: q || [] }; });
  await page.close(); return r;
}
const [A, B] = await Promise.all([avanza(false), avanza(true)]), [C, D1] = await Promise.all([dopoPartita(), notte(384, 758, '', false)]), [D2, D3] = await Promise.all([notte(360, 640, '30', false), notte(384, 758, '', true)]);
await b.close(); srv.close();
const a = A.c && A.w === 27 && A.viva, bb = B.c && B.w === 27 && !B.viva && !B.n && B.f === 1, c = C.c && C.w === C.w0 + 1 && !C.viva && !C.n;
const una = R => R.notte && R.merc === 0 && R.q.some(x => /procuratore/i.test(x.t)) && R.q.every(x => x.ok), d = una(D1) && una(D2) && !D3.notte && D3.merc === 0;
for (const [n, R] of [['A avanza', A], ['B toccato', B], ['C partita', C], ['D 384', D1], ['D 360/+30%', D2], ['D notte vissuta', D3]]) console.log(n + ': ' + JSON.stringify(R)); if (err.length) console.log('errori: ' + err.slice(0, 3).join(' | '));
console.log(`A un tocco solo ${a ? '✓' : '✗'} · B si ferma al tocco ${bb ? '✓' : '✗'} · C dopo la partita sta ferma ${c ? '✓' : '✗'} · D un riquadro solo ${d ? '✓' : '✗'}`);
if (ROSSO) { const cade = !a && A.c && A.w === 27 && !d && D1.notte && bb && c && !err.length; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = a && bb && c && d && !err.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
