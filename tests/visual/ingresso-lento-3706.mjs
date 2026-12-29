#!/usr/bin/env node
/* [giro 3706 · PO-3933] GUARDIANO — LA RETE DELLA PARTITA ALL'INGRESSO IN CAMPO: ASPETTA CHI ARRIVA PIANO, PRENDE CHI SI E' FERMATO DAVVERO.
   (l'ingresso lento per colpa del processore lo guarda rete-lenta-3741)
   A · i modelli arrivano piano: per 20 s l'attesa dei corpi (__CPM_ATT196) resta accesa, niente si disegna e nessun pezzo finisce: la rete non tocca niente
   B · blocco vero: la grafica si perde, e si perde di nuovo dopo il rimontaggio: la rete rimonta il 3D e la seconda volta apre l'avviso, che non da' la colpa a internet
       e non lascia «Salta ingresso», da cui si finiva sul campo fermo a 0'
   Uso: npm run ingresso-lento-3706 · CPM_ROSSO=1 (__CPM_NO_G3706): A viene interrotto, in B il tasto c'e' ancora e porta al campo fermo */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, sleep } = await import('./lib/harness.mjs'); const { apriBancoV2 } = await import('./lib/banco-v2.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SOLO = process.env.CPM_SOLO || 'AB', srv = await startServer(), b = await launchBrowser(); let ec = 0;
const log = p => p.evaluate(() => ((window.__CPM_G3707 || {}).log || []).map(x => x.perche + '/' + x.fase + '/' + x.volta));
async function ingresso() { const errs = []; const { page } = await apriBancoV2(b, srv.address().port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate(r => { Object.assign(window, { __CPM_GLB: true, __CPM_COMEVERO703: 1, __CPM_WALKTEST74: 1, __CPM_RETE3707: 1 }); if (r) window.__CPM_NO_G3706 = 1; }, ROSSO);
  const clic = s => page.evaluate(s => { const re = new RegExp(s), x = [...document.querySelectorAll('button')].find(q => q.offsetParent !== null && re.test(q.textContent || '')); if (x) x.click(); return !!x; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); } await clic('Ingresso in campo');
  /* l'ingresso e' cominciato e il 3D disegna: da qui la preparazione e' finita, ogni silenzio lo fa la prova */
  await page.waitForFunction(() => window.__CPM_PHASE() === 'walkout' && window.__CPM_HYPER_COMPILED74 === true && !window.__CPM_WALKHOLD74 && window.__CPM_R3707 && performance.now() - (window.__CPM_R3707.__ult3707 || 0) < 1500, null, { timeout: 150000, polling: 100 });
  return page; }
const dico = (ok, t) => { if (!ok) ec = 1; console.log(`  ${ok ? '✓' : '✗'} ${t}`); };
if (SOLO.includes('A')) try { const p = await ingresso();
  await p.evaluate(() => { let v = window.__CPM_ATT196; window.__T06 = 1; Object.defineProperty(window, '__CPM_ATT196', { configurable: true, get: () => window.__T06 ? true : v, set: x => { v = x; } }); });
  const n0 = await p.evaluate(() => window.__CPM_R3707.__n3707 | 0); await sleep(20000);
  const s = await p.evaluate(() => ({ f: window.__CPM_PHASE(), n: window.__CPM_R3707.__n3707 | 0, vivo: window.__CPM_R3707 && performance.now() - window.__CPM_R3707.__ult3707 })), L = await log(p); await p.evaluate(() => { window.__T06 = 0; });
  const t = `A modelli che arrivano piano: 20 s di attesa, disegni ${s.n - n0}, ultimo ${Math.round(s.vivo / 1000)} s fa, fase ${s.f}, rete ${L.join(' ') || 'mai'}`;
  dico(s.f === 'walkout' && (ROSSO ? L.length > 0 : !L.length && s.vivo > 12000), t); await p.context().close(); } catch (e) { dico(false, 'A errore: ' + String(e.message).slice(0, 200)); }
if (SOLO.includes('B')) try { const p = await ingresso(); const t0 = Date.now(); await p.evaluate(() => { let u = null; setInterval(() => { const q = window.__CPM_R3707; if (!q || q === u || window.__CPM_PHASE() !== 'walkout') return; u = q; try { q.getContext().getExtension('WEBGL_lose_context').loseContext(); } catch (e) {} }, 300); });
  const ok1 = await p.waitForFunction(() => ((window.__CPM_G3707 || {}).log || []).length >= 1, null, { timeout: 60000, polling: 200 }).then(() => true, () => false), ms1 = Date.now() - t0;
  const av = await p.waitForSelector('[data-cpm="avviso3d209"]', { timeout: 120000 }).then(() => true, () => false), ms2 = Date.now() - t0;
  const s = await p.evaluate(() => { const x = document.querySelector('[data-cpm="salta-ingresso-v2"]'); if (x) x.click(); return { testo: (document.querySelector('[data-cpm="avviso3d209-testo"]') || {}).textContent || '', salta: !!x }; }); await sleep(5500);
  const f = await p.evaluate(() => window.__CPM_PHASE()), L = await log(p), inter = /Internet/i.test(s.testo);
  dico(ok1 && av && (ROSSO ? s.salta && f === 'playing' && inter : !s.salta && f === 'walkout' && !inter), `B blocco vero: rimontato dopo ${(ms1 / 1000).toFixed(1)} s, avviso dopo ${(ms2 / 1000).toFixed(1)} s «${s.testo}», Salta ingresso ${s.salta ? 'presente' : 'assente'}, dopo 5 s fase ${f}, rete ${L.join(' ')}`); await p.context().close(); } catch (e) { dico(false, 'B errore: ' + String(e.message).slice(0, 200)); }
console.log(ROSSO ? (ec ? 'FAIL [rosso]' : 'PASS [rosso] com\'era: chi arriva piano viene interrotto, e dall\'avviso si finisce sul campo fermo') : ec ? 'FAIL [verde]' : 'PASS [verde] chi arriva piano entra, chi e\' fermo viene preso');
await b.close(); srv.close(); process.exit(ec);
