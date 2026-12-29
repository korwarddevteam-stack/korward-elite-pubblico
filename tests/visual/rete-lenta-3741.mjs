#!/usr/bin/env node
/* [giro 3741 · PO-3968] GUARDIANO — LA RETE DI SICUREZZA NON TAGLIA UN INGRESSO IN CAMPO LENTO MA SANO.
   Percorso vero (banco v2, corpi accesi, «Ingresso in campo» toccato subito) con la rete del giro 3707 accesa e il processore CPM_CPU volte piu' lento.
   VERDE: l'attesa si toglie, la rete non rimonta niente, nessun avviso «La partita in 3D non si carica». Stampa il tratto piu' lungo senza un disegno e senza un pezzo di preparazione.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3741, la rete com'era): almeno un rimontaggio durante la preparazione. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, sleep } = await import('./lib/harness.mjs'); const { apriBancoV2 } = await import('./lib/banco-v2.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || (ROSSO ? 16 : 6)) /* dalla 812 l'ingresso e' piu' svelto: a x6 il silenzio piu' lungo e' 5,5 s, sotto i 12 della rete, e il rosso non aveva niente da tagliare; a x16 sono 29-32 s */, srv = await startServer(), b = await launchBrowser(), errs = []; let ec = 1;
try { const { ctx, page } = await apriBancoV2(b, srv.address().port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate(r => { Object.assign(window, { __CPM_GLB: true, __CPM_COMEVERO703: 1, __CPM_WALKTEST74: 1, __CPM_RETE3707: 1 }); if (r) window.__CPM_NO_G3741 = 1; try { localStorage.removeItem('cpm-rete3707'); } catch (e) {}
    const D = window.__D41 = { inizio: null, fine: null, passo: '', avviso: 0, sd: 0, sp: 0, blocco: 0 }; let u = performance.now(); setInterval(() => { const o = performance.now(); if (D.inizio != null && D.fine == null) D.blocco = Math.max(D.blocco, o - u); u = o; if (document.querySelector('[data-cpm="avviso3d209"]')) D.avviso++; const a = document.querySelector('[data-cpm="attesa703"]');
      if (!a) { if (D.inizio != null && D.fine == null && !D.avviso) D.fine = o; return; } if (D.inizio == null) D.inizio = o; const m = /Passo \d di 4 · \d+%/.exec(a.textContent || ''); if (m) D.passo = m[0]; const R = window.__CPM_R3707, q = _R3075.length ? _R3075[_R3075.length - 1][2] : D.inizio; if (R) D.sd = Math.max(D.sd, o - Math.max(R.__ult3707 || 0, D.inizio)); D.sp = Math.max(D.sp, o - Math.max(q, D.inizio)); }, 100); }, ROSSO);
  const clic = s => page.evaluate(s => { const re = new RegExp(s), x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); } await clic('Ingresso in campo');
  const t0 = Date.now(); let s = null; while (Date.now() - t0 < 170000) { await sleep(1000); s = await page.evaluate(() => ({ ...__D41, log: ((window.__CPM_G3707 || {}).log || []).map(x => x.perche + '/' + x.fase + '/' + x.volta), f: window.__CPM_PHASE() })); if (s.fine != null || s.avviso > 3) break; }
  const t = x => (x / 1000).toFixed(1); console.log(`  attesa ${s.inizio == null ? 'mai vista' : s.fine == null ? 'mai tolta' : t(s.fine - s.inizio) + ' s'} (${s.passo}), senza disegni ${t(s.sd)} s, senza pezzi ${t(s.sp)} s, pagina ferma ${t(s.blocco)} s, avviso ${s.avviso ? 'si' : 'no'}, rete ${s.log.join(' ') || 'mai'}, errori ${errs.length}`);
  if (s.inizio == null) throw new Error('attesa mai vista: non giudicato'); const sano = s.fine != null && !s.avviso && !s.log.length && !errs.length;
  ec = ROSSO ? (s.log.length ? 0 : 1) : sano ? 0 : 1; console.log(ROSSO ? (ec ? 'FAIL [rosso] la rete com\'era non ha tagliato niente' : 'PASS [rosso] la rete com\'era taglia un ingresso sano') : ec ? 'FAIL [verde]' : 'PASS [verde] l\'ingresso lento arriva in fondo');
} catch (e) { console.log(`FAIL errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
