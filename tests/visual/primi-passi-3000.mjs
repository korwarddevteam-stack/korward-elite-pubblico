/* [giri 3000-3004, Antonio 26/12 «Tutti wizard iniziali-guida devono essere rivisti»] I PRIMI PASSI NELLA GRAFICA DEL FILO. Sul telefono, coi tocchi veri:
   creazione in due schermate (senza nome non si passa, Indietro del telefono torna al passo prima, il facoltativo si apre e si richiude) → subito la vigilia
   del primo provino · riepilogo del terzo provino → offerte → firma → arrivo → Home in tre tocchi · la riga di spiegazione di Tu, Squadra e Affari esce una
   volta sola, mai a chi ha gia' una carriera. In ogni schermata nuova: niente da scorrere, tasti alti almeno 44 px e dentro lo schermo.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3000…3004): tornano le schermate di prima. CPM_VP=360x640 · CPM_TESTO=30 · CPM_FOTO=cartella. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', TG = process.env.CPM_TESTO || '', FOTO = process.env.CPM_FOTO || '', [W, H] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`, b = await launchBrowser(), cad = [], errori = [];
const ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) cad.push(t); return c; };
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
async function apri(ls, riepilogo) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await p.addInitScript(([ls, r, rosso, tg]) => { window.__CPM_GLB = false; if (rosso) for (const n of [3000, 3001, 3002, 3003, 3004, 3018, 3019]) window['__CPM_NO_G' + n] = 1; if (r) window.__CPM_RIEPILOGO915 = 1;
    if (!sessionStorage.getItem('p3000')) { sessionStorage.setItem('p3000', '1'); localStorage.setItem('cpm-intro-seen', '1'); if (tg) localStorage.setItem('cpm-testo-grande', tg); for (const k in ls) localStorage.setItem(k, ls[k]); } }, [ls, !!riepilogo, ROSSO, TG]);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); return p; }
const c = n => `[data-cpm="${n}"]`, c_e = (p, s, t = 15000) => p.waitForSelector(s, { timeout: ROSSO ? 5000 : t }).then(() => true).catch(() => false);
const tocca = async (p, s) => { await sleep(900); await p.tap(s); };/* un tasto comparso sotto il dito non prende il tocco per ~0,8 s (giro 1935, voluto) */
async function misura(p, nome, cpm) { await sleep(700); if (FOTO) await p.screenshot({ path: `${FOTO}/${nome}.png` });
  const r = await p.evaluate(([q, scorre]) => { const e = document.querySelector(q), f = e.firstElementChild, k = [...e.querySelectorAll('button')].filter(x => x.offsetWidth && !x.closest('[data-cpm="aspetti3000"]') && !(scorre && x.dataset.cpm === 'offerta915')/* le schede dei club scorrono, il tasto no */).map(x => { const r = x.getBoundingClientRect(); return [x.innerText.slice(0, 20) || x.getAttribute('aria-label'), Math.round(r.height), r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1]; });
    return { sc: f.scrollHeight - f.clientHeight, lar: document.documentElement.scrollWidth - innerWidth, bassi: k.filter(x => x[1] < 44), fuori: k.filter(x => x[2]) }; }, [c(cpm), !!TG && H < 700]);
  /* col testo piu' grande su un telefono basso il testo puo' scorrere, il tasto resta comunque in vista */ ok((r.sc <= 1 || TG && H < 700) && r.lar <= 0 && !r.bassi.length && !r.fuori.length, `${nome}: tutto in una schermata, tasti raggiungibili ${JSON.stringify(r)}`); }
/* E · [giro 3018] i due cronisti: benvenuto in due schermate, «Salta», la stessa voce in ogni passaggio, il saluto alla prima Home e poi basta */
const voce = async (p, chi, nome) => ok(await p.$eval(c('voce3018') + ' ' + c('volto3018'), e => e.dataset.chi).catch(() => null) === String(chi), `E ${nome}: parla ${chi ? 'Nadia Fracassi' : 'Corrado Bertelli'}`);
/* A · creazione */
let p = await apri({}), prova = null;
/* T · [giro 3019] il titolo di chi non ha una carriera: scena del gioco a tutto schermo, un tasto principale, niente da scorrere, niente sotto la barra */
if (ok(await c_e(p, c('titolo3019') + '[data-foto="1"]', 90000), 'T il titolo e\' una scena del gioco a tutto schermo')) { await misura(p, 'titolo', 'titolo3019');
  const t = await p.evaluate(() => { const T = document.querySelector('[data-cpm="titolo3019"]'), nav = document.querySelector('.cpm-nav-tabs').getBoundingClientRect(), alto = document.querySelector('[data-cpm="home401-titolo"]').getBoundingClientRect().top;
    const cop = [...T.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.bottom - 3); return !e.contains(x) || r.bottom > nav.top + 1; }).map(e => e.innerText);
    return { cop, alto: Math.round(alto), passi: T.querySelectorAll('[data-cpm="home401-come"] li').length, voci: [...document.querySelectorAll('.cpm-nav-tabs button')].map(e => e.innerText.trim().toLowerCase()).join(), sc: document.querySelector('.cpm-scroll').scrollHeight - document.querySelector('.cpm-scroll').clientHeight }; });
  ok(!t.cop.length && t.alto >= 60 && t.passi === 3 && t.voci === 'home,rivedi intro,importa,opzioni' && t.sc <= 1, 'T marchio, tre passi e tasti in vista, stesse voci nella barra ' + JSON.stringify(t));
  await tocca(p, c('crediti254-pulsante')); ok(await p.waitForFunction(() => /Le risorse di terze parti/.test(document.body.innerText), null, { timeout: 8000 }).then(() => 1).catch(() => 0), 'T Crediti si apre'); await p.evaluate(() => window.__CPM_BACK_APP()); await sleep(600); }
await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /nuova carriera/i.test(e.innerText)).pop(); if (x) x.click(); return !!document.querySelector('#cpm-nome401,[data-cpm="benvenuto3018"]'); }, null, { timeout: 90000, polling: 1200 });
if (!ROSSO && ok(await c_e(p, c('benvenuto3018')), 'E i cronisti danno il benvenuto')) { const t = await p.$eval(c('benvenuto3018'), e => e.innerText); ok(/Corrado Bertelli/.test(t) && /Nadia Fracassi/.test(t), 'E si presentano coi loro nomi'); await misura(p, 'benvenuto-1', 'benvenuto3018');
  await tocca(p, c('benvenuto3018-avanti')); await sleep(500); await misura(p, 'benvenuto-2', 'benvenuto3018'); ok(/decidi tu: tiri, passi o dribbli/.test(await p.$eval(c('benvenuto3018'), e => e.innerText)), 'E dicono cosa si fa');
  await p.evaluate(() => window.__CPM_BACK_APP()); await sleep(500); ok(await p.$eval(c('benvenuto3018'), e => e.dataset.passo) === '0', 'E Indietro torna alla prima'); await tocca(p, c('salta3018')); }
if (ok(await c_e(p, c('crea3000')), 'A la creazione nuova si apre')) { await voce(p, 0, 'creazione');
  await misura(p, 'creazione-1', 'crea3000'); ok(await p.$eval(c('crea-avanti-v2'), e => e.disabled), 'A senza nome non si passa');
  const v0 = await p.evaluate(() => document.querySelector('[data-cpm="crea3000"] [data-cpm="volto2797"] img,[data-cpm="crea3000"] img')?.src); await tocca(p, c('volto3000-dopo')); await sleep(1200);
  ok(v0 !== await p.evaluate(() => document.querySelector('[data-cpm="crea3000"] [data-cpm="volto2797"] img,[data-cpm="crea3000"] img')?.src), 'A la freccia cambia il volto');
  await p.fill('#cpm-nome401', 'Leo Prova'); const tast = await p.evaluate(async h => { const m = (v) => { v ? Object.defineProperty(visualViewport, 'height', { value: v, configurable: true }) : delete visualViewport.height; visualViewport.dispatchEvent(new Event('resize')); }; m(h); await new Promise(q => setTimeout(q, 500)); const r = document.querySelector('[data-cpm="crea-avanti-v2"]').getBoundingClientRect().bottom; m(0); await new Promise(q => setTimeout(q, 500)); return r; }, H - 300);
  ok(tast <= H - 299, `A con la tastiera aperta «Avanti» resta sopra (${Math.round(tast)} su ${H - 300})`); await tocca(p, c('crea-avanti-v2')); await c_e(p, c('crea-inizia3000')); await misura(p, 'creazione-2', 'crea3000');
  await p.evaluate(() => window.__CPM_BACK_APP()); await sleep(500); ok(await p.$eval(c('crea3000'), e => e.dataset.passo) === '1' && await p.inputValue('#cpm-nome401') === 'Leo Prova', 'A Indietro torna al volto e tiene il nome');
  await tocca(p, c('crea-avanti-v2')); await c_e(p, c('extra3000-sfida')); await tocca(p, c('extra3000-sfida')); await sleep(900); ok(!!await p.$('.cpm-velo150'), 'A la sfida facoltativa si apre'); await p.evaluate(() => window.__CPM_BACK_APP()); await sleep(700);
  ok(!await p.$('.cpm-velo150') && await p.$eval(c('crea3000'), e => e.dataset.passo) === '2', 'A Indietro chiude solo la finestra');
  await tocca(p, c('crea-inizia3000')); ok(await c_e(p, c('vigilia3001'), 40000), 'A dalla creazione subito alla vigilia del provino'); await misura(p, 'vigilia', 'vigilia3001'); await voce(p, 0, 'primo provino');
  prova = await p.evaluate(() => localStorage.getItem('cpm-trial-prog')); }
await p.context().close();
/* B · riepilogo, offerte, firma, arrivo, Home */
if (!prova) prova = JSON.stringify({ ph: 'trial', p: { seme1968: 1, name: 'Leo Prova', nation: 'Italia', avatarId: 0, foot: 'R', position: 'Attaccante', age: 17 }, tn: 0, opps: ['t_acc', 't_giov', 't_pol'], slot: 0 });
const t = JSON.parse(prova); t.ph = 'trial'; t.res = [{ goals: 3, assists: 1, rating: 9.2 }, { goals: 2, assists: 1, rating: 8.6 }, { goals: 3, assists: 0, rating: 9.1 }]/* tre offerte: il caso che riempie di piu' */;
if (!ROSSO) { p = await apri({ 'cpm-trial-prog': JSON.stringify(t), 'cpm-guida2655': JSON.stringify({ attiva: true, visti: Object.fromEntries('inizio mossa scegli numero tempo scelta esito energia'.split(' ').map(k => [k, true])) }) }, true); let tocchi = 0;
  ok(await c_e(p, c('provino-post'), 60000), 'B il riepilogo dei provini'); await misura(p, 'riepilogo', 'provino-post'); await voce(p, 1, 'esito dei provini'); await tocca(p, c('provini-offerte')); tocchi++;
  ok(await c_e(p, c('offerte3002')), 'B le offerte'); await misura(p, 'offerte', 'offerte3002'); await voce(p, 1, 'offerte');
  const nomi = await p.$$eval(c('offerta915'), e => e.map(x => x.innerText.split('\n').find(r => r.length > 5))); if (nomi.length > 1) { await tocca(p, c('offerta915') + ' >> nth=1'); await sleep(400); }
  const firma = await p.$eval(c('firma3002'), e => e.innerText); ok(nomi.length < 2 || firma.includes(nomi[1]), `B il tasto firma col club toccato: «${firma}»`); await tocca(p, c('firma3002')); tocchi++;
  ok(await c_e(p, c('arrivo3003')), 'B l\'arrivo nel club'); await misura(p, 'arrivo', 'arrivo3003'); await voce(p, 0, 'arrivo nel club'); await tocca(p, c('arrivo3003-via')); tocchi++;
  ok(await p.waitForFunction(() => !document.querySelector('[data-cpm="arrivo3003"]') && !!document.querySelector('[data-cpm="barra2794"]') && !document.querySelector('.cpm-velo150'), null, { timeout: 15000 }).then(() => 1).catch(() => 0), `B dal riepilogo alla Home in ${tocchi} tocchi`);
  ok(await c_e(p, '[data-lezione="saluto"] [data-g2655="capito"]'), 'E alla prima Home salutano'); if (FOTO) await p.screenshot({ path: `${FOTO}/saluto.png` }); await tocca(p, '[data-g2655="capito"]').catch(() => {}); await sleep(2500); ok(!await p.$(c('guida2655')) && await p.evaluate(() => JSON.parse(localStorage.getItem('cpm-guida2655')).attiva === false), 'E dopo il saluto la guida e\' finita');
  for (const [i, k] of [[2, 'Tu'], [3, 'Squadra'], [4, 'Affari']]) { await tocca(p, `.cpm-nav-tabs button:nth-of-type(${i})`); await sleep(700); const una = !!await p.$(c('prima3004')); if (FOTO) await p.screenshot({ path: `${FOTO}/prima-${k}.png` });
    await tocca(p, '.cpm-nav-tabs button:nth-of-type(1)'); await tocca(p, `.cpm-nav-tabs button:nth-of-type(${i})`); await sleep(700); ok(una && !await p.$(c('prima3004')), `B ${k}: la riga alla prima visita, poi mai piu'`); }
  await p.context().close();
  /* C · chi ha gia' una carriera non rivede niente */
  const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; save.player.tutorialDone = true;
  p = await apri({ 'cpm-v3': JSON.stringify(save) }); await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x && !document.querySelector('.cpm-nav-tabs')) x.click(); return !!document.querySelector('.cpm-nav-tabs button'); }, null, { timeout: 60000, polling: 1000 });
  await sleep(2500); let visto = await p.$(c('arrivo3003')); for (const i of [2, 3, 4]) { await p.evaluate(i => document.querySelectorAll('.cpm-nav-tabs button')[i - 1].click(), i); await sleep(700); visto = visto || await p.$(c('prima3004')); } ok(!visto, 'C chi ha gia\' una carriera non rivede benvenuto ne\' righe'); }
/* D · rete lenta: ogni volto ci mette 1,5 s. Al suo posto c'e' una sagoma, i suoni aspettano i volti, niente striscia sulla creazione. Il braccio di prima (solo __CPM_NO_G3003) scarica i suoni in mezzo ai volti. */
if (!ROSSO) for (const prima of [false, true]) { const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }), q = await ctx.newPage(); await installCdnRoutes(q); let ultimo = 0, suono = 0, volti = 0;
  await q.route('**/portraits/ai/**', async r => { if (/webp/.test(r.request().url())) volti++; await sleep(1500); ultimo = Date.now(); r.continue().catch(() => {}); }); q.on('request', r => { if (/assets\/audio\//.test(r.url()) && !suono) suono = Date.now(); });
  await q.addInitScript(no => { window.__CPM_GLB = false; if (no) window.__CPM_NO_G3003 = 1; window.__CPM_NO_G3018 = 1;/* qui si misura la creazione */ localStorage.setItem('cpm-intro-seen', '1'); }, prima); await q.goto(url, { waitUntil: 'load', timeout: 120000 });
  await q.waitForFunction(() => [...document.querySelectorAll('button')].some(e => e.offsetWidth && /nuova carriera/i.test(e.innerText)), null, { timeout: 90000 }); await q.evaluate(() => [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /nuova carriera/i.test(e.innerText)).pop().setAttribute('data-nc', '1')); await q.tap('[data-nc]');
  await c_e(q, c(prima ? 'crea3000' : 'sagoma3003')); const sag = !!await q.$(c('sagoma3003')), st = await q.evaluate(() => { const e = document.querySelector('#cpm-avanz233'); return !!(e && e.offsetHeight && document.querySelector('[data-scena3000]')); }); if (FOTO && !prima) await q.screenshot({ path: FOTO + '/rete-lenta.png' });
  const fuori = await q.waitForFunction(() => [...document.querySelectorAll('[data-cpm="crea3000"] img[data-ok="1"]')].length >= 9, null, { timeout: 25000 }).then(() => 1).catch(() => 0); const fineV = ultimo; await sleep(2500);
  if (prima) ok(!sag && suono && suono < fineV, `D braccio di prima: suoni in mezzo ai volti (${fineV - suono} ms prima della fine)`); else ok(sag && fuori && !st && volti >= 10 && (!suono || suono >= fineV - 1600), `D rete lenta: sagoma ${sag}, volti arrivati ${!!fuori} (${volti}), striscia ${st}, primo suono ${suono ? suono - fineV + ' ms dopo i volti' : 'dopo'}`); await ctx.close(); }
await b.close(); srv.close(); if (errori.length) cad.push('errori di pagina: ' + errori.slice(0, 3).join(' · '));
for (const x of cad) console.log('  ✗ ' + x);
if (ROSSO) { console.log(cad.length ? 'ROSSO come deve: tornano le schermate di prima' : '✗ il rosso non cade'); process.exit(cad.length ? 0 : 1); }
console.log(cad.length ? `✗ primi-passi-3000 (${W}x${H})` : `✓ primi-passi-3000 (${W}x${H}${TG ? ', testo grande' : ''})`); process.exit(cad.length ? 1 : 0);
