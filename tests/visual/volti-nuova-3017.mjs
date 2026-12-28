/* [giro 3017 · PO-3244, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] I VOLTI DELLA CARRIERA NUOVA. Pagina come sul sito (niente cpmtest),
   corpi accesi, tocchi veri:
    A  mentre si crea il calciatore si preparano compagni, avversari e panchine del primo provino: sono proprio quelli che il provino chiede (manca solo l'eroe);
    B  aperto il provino almeno 4 volti arrivano gia' pronti dal disco e l'eroe e' il primo della fila;
    C  sul riepilogo si preparano quelli del provino dopo, e sono proprio quelli;
    D  sulle offerte si preparano mister, presidente e staff dei club che ti cercano;
    E  in carriera la Home prepara anche la prima partita della stagione e la prossima di chi ha appena simulato (se resta fermo sulla Home).
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3017): le teste partono solo all'apertura della partita, tutti e cinque devono bocciare. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`;
const b = await launchBrowser(), es = {}, errori = [], c = n => `[data-cpm="${n}"]`;
async function apri(ls, riep) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await x.newPage();
  await installCdnRoutes(p); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await p.addInitScript(([ls, r, rosso]) => { window.__CPM_NO_G3396 = 1;/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */
    if (rosso) window.__CPM_NO_G3017 = 1; if (r) window.__CPM_RIEPILOGO915 = 1; window.__CPM_NO_G3018 = 1;
    if (sessionStorage.getItem('p3017')) return;
    sessionStorage.setItem('p3017', '1'); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-guida2655', JSON.stringify({ attiva: false, visti: {} }));
    for (const k in ls) localStorage.setItem(k, ls[k]);
  }, [ls, !!riep, ROSSO]);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof window.preparaTeste502 === 'function', null, { timeout: 90000 });
  /* cosa chiede la partita (senza {casa}) e, subito dopo, in che ordine sta la fila */
  await p.evaluate(() => {
    const f = window.preparaTeste502;
    window.__num = L => [...new Set((L || []).map(x => { const g = x && typeof x === 'object' ? x : aspettoFigurina225(String(x || '').trim()); return g && g.n + ''; }).filter(Boolean))];
    window.__P = [];
    window.preparaTeste502 = function (n, o) {
      const r = f.apply(this, arguments);
      if (!(o && o.casa) && (n || []).length > 5) { const L = window.__num(n), q = _TURNO496.q.map(j => j._n3014).filter(k => k && L.includes(k)); window.__P.push({ L, eroe: L[0], primo: q[0], fila: q.length }); }
      return r;
    };
  });
  return p;
}
const attesa = (p, f, ms, a) => p.waitForFunction(f, a, { timeout: ms, polling: 400 }).then(() => true).catch(() => false);
const fuori = (chiesti, pronti) => chiesti.filter(n => !(pronti || []).map(String).includes(n));
const prep = p => p.evaluate(() => window.__CPM_N3017 ? window.__num(window.__CPM_N3017.map(x => typeof x === 'number' ? { n: x } : x)) : []);
{
  const p = await apri({});
  await attesa(p, () => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /nuova carriera/i.test(e.innerText)).pop(); if (x && !document.querySelector('#cpm-nome401')) x.click(); return !!document.querySelector('#cpm-nome401'); }, 90000);
  await p.fill('#cpm-nome401', 'Leo Prova');
  await attesa(p, () => window.__CPM_T2356 && window.__CPM_T2356.lasciate >= 5, ROSSO ? 12000 : 120000);/* si aspetta il fatto, non un tempo */
  await p.tap(c('crea-avanti-v2')); await p.waitForSelector(c('crea-inizia3000')); await sleep(1000);
  const N = await prep(p); await p.tap(c('crea-inizia3000'));
  await attesa(p, () => window.__P.length > 0, 60000);
  const q = await p.evaluate(() => window.__P[0]) || { L: [] }, m = fuori(q.L, N); await sleep(4000);
  const d = await p.evaluate(() => (window.__CPM_PRE502 || {}).disco | 0);
  es.A = N.length > 20 && m.length <= 1 && (!m.length || m[0] === q.eroe); es.B = d >= 4 && (q.primo === q.eroe || q.fila === 0);
  console.log(`A chiesti dal provino ${q.L.length}, preparati ${N.length}, fuori ${m.length} (eroe ${q.eroe}) · B dal disco ${d}, primo della fila ${q.primo}`);
  /* C: fine della partita coi suoi dati, dal riepilogo al provino dopo */
  const fine = await p.evaluate(() => {
    const e = document.querySelector('.cpm-match-wrap'), k = Object.keys(e).find(x => x.startsWith('__reactFiber')); window.__CPM_N3017 = null;
    for (let f = e[k], i = 0; f && i < 40; f = f.child, i++) if (f.memoizedProps && f.memoizedProps.onMatchEnd) { f.memoizedProps.onMatchEnd({ goals: 1, assists: 0, rating: 7 }); return true; }
    return false;
  });
  await p.waitForSelector(c('provino-post'), { timeout: 30000 }); await attesa(p, () => !!window.__CPM_N3017, ROSSO ? 5000 : 20000);
  const N2 = await prep(p), k0 = await p.evaluate(() => window.__P.length); await sleep(1000);
  await p.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="provino-post"] button')].filter(e => e.offsetWidth && !e.disabled).pop(); x.click(); });
  await attesa(p, n => window.__P.length > n, 60000, k0);
  const q2 = await p.evaluate(() => window.__P[window.__P.length - 1]) || { L: [] }, m2 = fuori(q2.L, N2), nuovi = fuori(q2.L, q.L).length;
  es.C = fine && N2.length > 20 && q2.L.length > 20 && m2.length === 0 && nuovi > 5;/* avversari diversi dal primo */
  console.log(`C riepilogo ${fine}: chiesti ${q2.L.length}, preparati ${N2.length}, fuori ${m2.length}, nuovi rispetto al primo ${nuovi}`);
  await p.context().close();
}
{
  const t = { ph: 'trial', p: { seme1968: 1, name: 'Leo Prova', nation: 'Italia', avatarId: 0, foot: 'R', position: 'Attaccante', age: 17 }, tn: 0, opps: ['t_acc', 't_giov', 't_pol'], slot: 0, res: [{ goals: 1, assists: 1, rating: 7.2 }, { goals: 0, assists: 1, rating: 6.4 }, { goals: 2, assists: 0, rating: 7.9 }] };
  const p = await apri({ 'cpm-trial-prog': JSON.stringify(t) }, true);
  await p.waitForSelector(c('provini-offerte'), { timeout: 60000 }); await sleep(900); await p.tap(c('provini-offerte')); await p.waitForSelector(c('offerte3002'), { timeout: 20000 });
  await attesa(p, () => window.__CPM_F3017 > 0, ROSSO ? 4000 : 20000);
  const club = (await p.$$(c('offerta915'))).length, n = await p.evaluate(() => window.__CPM_F3017 | 0);
  es.D = club >= 2 && n >= club * 5; console.log(`D offerte ${club}, volti chiesti ${n}`); await p.context().close();
}
{
  const S = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')), P = S.player, W = P.week, ris = [];
  for (const caso of ['prima', 'simulata']) {
    const cal = caso === 'prima' ? P.calendar.filter(m => (m.week || 0) >= W && !m.played) : P.calendar.map(m => m.played ? { ...m, simulated: true } : m), save = JSON.stringify({ ...S, player: { ...P, calendar: cal } });
    const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(p); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
    await p.addInitScript(([s, r]) => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, { __CPM_GLB: true, __CPM_NO_G3396: 1/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */, __CPM_DISCO502: 1, __CPM_MS2356: 700, __CPM_NO_G2716: 1, __CPM_NO_G2715: 1, __CPM_NO_G3013: 1 }, r ? { __CPM_NO_G3017: 1 } : {}); }, [save, ROSSO]);
    await p.goto(url.replace('filo=1', 'cpmtest=1'), { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof window.motivo2789 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await p.evaluate(() => { window.motivo2789 = () => null; });/* una partita qualunque, non una di quelle importanti (giro 3016) */ await sleep(800);
    await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
    await attesa(p, () => (window.__CPM_N2356 || []).length > 20, ROSSO ? 6000 : 20000); ris.push(caso + ' ' + await p.evaluate(() => (window.__CPM_N2356 || []).length)); await x.close();
  }
  es.E = ROSSO ? ris.some(r => !/ 0$/.test(r)) : ris.every(r => +r.split(' ')[1] > 20); console.log('E Home: ' + ris.join(' · '));
}
await b.close(); srv.close(); const v = Object.values(es);
if (errori.length) console.log('errori di pagina: ' + errori.slice(0, 3).join(' · '));
console.log(Object.entries(es).map(([k, x]) => `${k} ${x ? 'ok' : 'NO'}`).join(' · '));
const bene = !errori.length && (ROSSO ? v.every(x => !x) : v.every(Boolean));
console.log(ROSSO ? (bene ? '✅ volti-nuova-3017 rosso come atteso' : '❌ volti-nuova-3017 ROSSO NON SEPARA') : (bene ? '✅ volti-nuova-3017 VERDE' : '❌ volti-nuova-3017 ROSSO')); process.exit(bene ? 0 : 1);
