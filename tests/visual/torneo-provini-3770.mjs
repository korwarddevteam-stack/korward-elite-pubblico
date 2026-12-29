/* [giro 3770 · PO-3997, Antonio 29/12 «i provini falli diventare un mini torneo, sempre stesse partite 3»] IL TORNEO DEI PROVINI, coi tocchi veri sul telefono.
   A conti del girone su 400 tornei (punti, reti, ordine, risultati uguali riaprendo) · B vigilia → «momenti salienti» → fischio → esito con classifica → si chiude e
   si riapre: stessa classifica alla seconda vigilia, stesso stadio · C uscita a partita in corso: si riapre la stessa giornata · D terza partita col girone vinto:
   coppa in campo, finale, riepilogo, offerte · E girone perso: niente coppa anche vincendo la partita, il finale dice chi ha vinto · F salvataggio di prima a meta'
   provini: finisce come era cominciato · G le offerte sono le stesse con e senza torneo. Schermate: niente da scorrere, tasti nello schermo.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3770): provini di prima. CPM_VP=360x640 · CPM_TESTO=30 · CPM_FOTO=cartella · CPM_GLB=1 (corpi veri nella cerimonia, per le foto). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', TG = process.env.CPM_TESTO || '', GLB = process.env.CPM_GLB === '1', [W, H] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`, b = await launchBrowser(), cad = [], errori = [];
const ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) cad.push(t); return c; };
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const EROE = { seme1968: 1, name: 'Leo Prova', nation: 'Italia', avatarId: 0, foot: 'R', position: 'ATT', age: 16, proStatus: 'u18', season: 1, week: 1, ovr: 60, totalGoals: 0, totalAssists: 0, totalMatches: 0,
  stats: { 'velocità': 60, tecnica: 60, fisico: 60, 'mentalità': 60, tiro: 60, passaggio: 60, dribbling: 60, posizionamento: 60 } }, OPPS = ['t_acc', 't_giov', 't_pol'];
const R = (goals, assists, rating, gf, gs) => ({ goals, assists, rating, ...(gf == null ? {} : { gf, gs }) });
const busta = (res, ph = 'trial') => JSON.stringify({ ph, p: EROE, tn: res.length, res, ...(ph === 'trial' ? { opps: OPPS } : {}), slot: 0 });
const c = n => `[data-cpm="${n}"]`, c_e = (p, s, t = 30000) => p.waitForSelector(s, { timeout: t }).then(() => true).catch(() => false);
const tocca = async (p, s) => { await sleep(900); await p.tap(s); };
const testo = (p, s) => p.$eval(s, e => e.innerText.replace(/\s+/g, ' ')).catch(() => '');
const foto = async (p, n) => { if (FOTO) await p.screenshot({ path: `${FOTO}/${n}.png` }); };
async function apri(res, ph) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await p.addInitScript(([e, rosso, glb, testo]) => { window.__CPM_GLB = glb; window.__CPM_REVIEW = 1;/* solo per avere i ganci di collaudo fuori dal banco: senza banco la ripresa dei provini e' quella vera */ if (rosso) window.__CPM_NO_G3770 = 1; if (!sessionStorage.getItem('p3770')) { sessionStorage.setItem('p3770', '1'); localStorage.setItem('cpm-intro-seen', '1'); if (testo) localStorage.setItem('cpm-testo-grande', testo); localStorage.setItem('cpm-guida2655', JSON.stringify({ attiva: false, saltata: true, visti: {} })); localStorage.setItem('cpm-trial-prog', e); } }, [busta(res, ph), ROSSO, GLB, TG]);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); return p; }
const misura = async (p, nome, cpm) => { await sleep(900); await foto(p, nome); const r = await p.evaluate(([q, tg]) => { const e = document.querySelector(q), f = e.firstElementChild, k = [...e.querySelectorAll('button')].filter(x => x.offsetWidth).map(x => x.getBoundingClientRect());
    return { scorre: f.scrollHeight - f.clientHeight, largo: document.documentElement.scrollWidth - innerWidth, fuori: k.filter(r => (!tg && r.bottom > innerHeight + 1) || r.right > innerWidth + 1 || r.left < -1).length, bassi: k.filter(r => r.height < 44).length }; }, [c(cpm), !!TG && H < 700]);
  /* testo grande su un telefono basso: puo' scorrere */ ok((r.scorre <= 1 || TG && H < 700) && r.largo <= 0 && !r.fuori && !r.bassi, `${nome}: tutto in una schermata ${JSON.stringify(r)}`); };
const tabella = p => p.$$eval(c('classifica3770') + ' [data-sq]', e => e.map(x => [x.dataset.sq, +x.dataset.pt, +x.dataset.dr])).catch(() => []);
const CASO = process.env.CPM_CASO || '';/* 1..4: un gruppo solo; senza, due file parallele */
/* porta la partita dalla vigilia al fischio col punteggio chiesto e torna all'esito */
async function gioca(p, casa, ospiti, solo) {
  await tocca(p, c(solo ? 'solo-243' : 'gioca-336')); await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() !== 'matchday', null, { timeout: 60000 });
  /* avanti fra formazioni e ingresso coi tasti che ci sono, finche' si gioca */
  for (let i = 0; i < 60; i++) { const f = await p.evaluate(() => window.__CPM_PHASE()); if (/^(playing|hl_)/.test(f)) break; await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && !e.disabled && /salta|in campo|entra|inizia|continua|avanti/i.test(e.innerText)).pop(); if (x) x.click(); }); await sleep(1500); }
  const f = await p.evaluate(() => window.__CPM_PHASE()); ok(/^(playing|hl_)/.test(f), 'si gioca (' + f + (solo ? ', solo i momenti salienti' : '') + ')'); await sleep(1500);
  await p.evaluate(([h, a]) => window.__CPM_FINE868(h, a), [casa, ospiti]); }
async function esito(p, nome) { let cer = false; for (let i = 0; i < 90; i++) { const f = await p.evaluate(() => window.__CPM_PHASE()); if (f === 'ceremony') { if (!cer) { cer = true; if (GLB && FOTO) for (const s of [4, 8, 12]) { await sleep(4000); await foto(p, nome + '-coppa-' + s); } } await p.evaluate(() => { const x = document.querySelector('[data-cpm="salta"]'); if (x) x.click(); }); } if (f === 'ended') break; await sleep(700); }
  await sleep(1500); await foto(p, nome + '-fischio'); const comp = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /esito del provino|risultati provino/i.test(e.innerText)).pop(); if (x) x.click(); return !!document.querySelector('[data-cpm="provino-post"],[data-cpm="finale3770"]'); }, null, { timeout: 60000, polling: 1000 });
  return { cer, comp }; }
async function caso1() { /* A + B + C */
  let p = await apri([]); ok(await c_e(p, c('vigilia3001'), 90000), 'B la vigilia si apre');
  ok(await p.$$eval(c('girone3770') + ' [data-sq]', e => e.length).catch(() => 0) === 4 && /Torneo delle Selezioni · 1ª giornata/i.test(await testo(p, c('vigilia3001'))), 'B quattro squadre e la giornata nella prima vigilia'); await misura(p, 'vigilia-1', 'vigilia3001');
  /* A */
  const conti = await p.evaluate(() => { if (!window.__CPM_TORNEO3770) return { manca: 1 }; const O = ['a', 'b', 'c'].map((x, i) => ({ id: 't_' + x, n: x, p: 50 + i * 2 })); let guai = 0, vinti = 0, gol = 0, diversi = new Set(), max = 0; for (let k = 0; k < 400; k++) { const r = [[k % 3, (k >> 2) % 3], [(k >> 1) % 4, k % 2], [(k >> 3) % 3, (k >> 4) % 3]].map(([gf, gs]) => ({ gf, gs })), T = () => window.__CPM_TORNEO3770({ name: 'N' + k, nation: 'Italia' }, O, r), t = T(); if (!t) return { manca: 1 }; const l = t.classifica(), s = f => l.reduce((a, x) => a + f(x), 0);
      if (JSON.stringify(l.map(x => [x.i, x.pt, x.gf])) !== JSON.stringify(T().classifica().map(x => [x.i, x.pt, x.gf])) || s(x => x.gf) !== s(x => x.gs) || l.some(x => x.g !== 3) || s(x => x.pt) < 12 || s(x => x.pt) > 18 || l.some((x, i) => i && (x.pt > l[i - 1].pt || (x.pt === l[i - 1].pt && x.gf - x.gs > l[i - 1].gf - l[i - 1].gs)))) guai++;
      const w = window.__CPM_TORNEO3770({ name: 'N' + k, nation: 'Italia' }, O, r.slice(0, 2)); if (w.vince(r[2].gf, r[2].gs) !== (t.pos() === 1)) guai++; if (t.pos() === 1) vinti++; for (let g = 0; g < 3; g++) { const q = t.altra(g); gol += q.x + q.y; max = Math.max(max, q.x, q.y); diversi.add(q.x + '-' + q.y); } } return { guai, vinti, media: +(gol / 1200).toFixed(2), max, diversi: diversi.size }; });
  ok(!conti.manca && !conti.guai && conti.media > 2 && conti.media < 3.4 && conti.max <= 6 && conti.diversi >= 10, 'A conti del girone ' + JSON.stringify(conti));
  if (!ROSSO) {
    const stadio = await testo(p, c('vigilia3001')).then(t => (t.match(/([^.!]*?) · [^·]+ · ore/) || [])[1]);
    await gioca(p, 2, 1, true); await p.reload({ waitUntil: 'load' }); ok(await c_e(p, c('vigilia3001'), 90000) && /1ª giornata/i.test(await testo(p, c('vigilia3001'))) && await p.evaluate(() => JSON.parse(localStorage.getItem('cpm-trial-prog')).res.length) === 0, 'C chiuso a partita in corso: si riapre la stessa giornata');
    await gioca(p, 2, 1, true); const e1 = await esito(p, 'partita-1'); ok(!e1.cer && /Torneo delle Selezioni · 1ª giornata/i.test(e1.comp), 'B al fischio la schermata dice torneo e giornata');
    const t1 = await tabella(p); ok(t1.length === 4 && t1.find(x => x[0] === 'trial-hero')[1] === 3 && t1.reduce((a, x) => a + x[2], 0) === 0, 'B classifica dopo la prima ' + JSON.stringify(t1)); await misura(p, 'esito-1', 'provino-post');
    ok(await p.evaluate(() => { const r = JSON.parse(localStorage.getItem('cpm-trial-prog')).res[0]; return r.gf === 2 && r.gs === 1; }), 'B il punteggio della gara e\' salvato');
    await p.reload({ waitUntil: 'load' }); ok(await c_e(p, c('girone3770'), 90000), 'B riaperto dopo la prima: seconda vigilia'); const v2 = await testo(p, c('vigilia3001')), g2 = await p.$$eval(c('girone3770') + ' [data-sq]', e => e.map(x => [x.dataset.sq, +x.dataset.pt])).catch(() => []);
    ok(/2ª giornata/i.test(v2) && JSON.stringify(g2) === JSON.stringify(t1.map(x => x.slice(0, 2))), 'B stessa classifica dopo la riapertura ' + JSON.stringify(g2)); ok(stadio && v2.includes(stadio.trim().split(' ').slice(-3).join(' ')), 'B stesso stadio: ' + stadio); await misura(p, 'vigilia-2', 'vigilia3001'); }
  await p.context().close(); }
async function caso2() { /* D */
    let p = await apri([R(2, 0, 7.5, 4, 0), R(1, 1, 7.2, 5, 0)]); await c_e(p, c('vigilia3001'), 90000); await misura(p, 'vigilia-3', 'vigilia3001'); await gioca(p, 3, 0); const e3 = await esito(p, 'vinto'); ok(e3.cer, 'D girone vinto: la coppa si alza in campo');
    ok(await c_e(p, c('finale3770') + '[data-pos="1"]') && /il torneo è vostro/i.test(await testo(p, c('finale3770'))), 'D il finale dice che il torneo e\' vinto'); await misura(p, 'finale-vinto', 'finale3770'); ok(H < 700 || await p.$(c('finale3770') + ' [data-cosa="coppetta"]'), 'D la coppa si vede sul finale'); await tocca(p, c('finale3770-avanti'));
    ok(await c_e(p, c('provini-riepilogo')), 'D poi il riepilogo di sempre'); await misura(p, 'riepilogo', 'provino-post'); await tocca(p, c('provini-offerte')); ok(await c_e(p, c('offerte3002')), 'D e le offerte'); await p.context().close();
}
async function caso3() { /* E */
    let p = await apri([R(0, 0, 6, 0, 4), R(0, 0, 6, 0, 4)]); await c_e(p, c('vigilia3001'), 90000); await gioca(p, 1, 0); const e4 = await esito(p, 'perso'); const pos = await p.$eval(c('finale3770'), e => +e.dataset.pos).catch(() => 0); ok(!e4.cer && pos > 1 && /Vince /.test(await testo(p, c('finale3770'))), 'E girone perso: niente coppa, il finale dice chi ha vinto (posto ' + pos + ')'); await misura(p, 'finale-perso', 'finale3770'); await p.context().close();
}
async function caso4() { /* F */
    let p = await apri([R(1, 0, 7), R(0, 1, 6.8)]); ok(await c_e(p, c('vigilia3001'), 90000) && /Ultimo provino/i.test(await testo(p, c('vigilia3001'))) && !await p.$(c('girone3770')), 'F salvataggio di prima: terzo provino come prima, niente torneo'); await gioca(p, 2, 0); const e5 = await esito(p, 'vecchio'); ok(!await p.$(c('finale3770')) && await c_e(p, c('provini-riepilogo')) && !/Selezioni/.test(e5.comp), 'F riepilogo e offerte come prima'); await p.context().close();
    /* G */
    const off = []; for (const res of [[R(2, 0, 8, 2, 0), R(1, 1, 7.4, 1, 3), R(3, 0, 8.8, 3, 3)], [R(2, 0, 8), R(1, 1, 7.4), R(3, 0, 8.8)]]) { p = await apri(res, 'offers'); await c_e(p, c('offerte3002'), 90000); await sleep(800); off.push(await p.$$eval(c('offerta915'), e => e.map(x => x.innerText.split('\n')[0] + x.innerText.split('\n')[1])).then(x => x.join(' | '))); await p.context().close(); } ok(off[0] && off[0] === off[1], 'G offerte uguali con e senza torneo: ' + off[0]); }
const casi = [caso1, caso2, caso3, caso4], prova = async f => { try { await f(); } catch (e) { cad.push(f.name + ' interrotto: ' + String(e.message).slice(0, 300)); } };
if (ROSSO) await prova(caso1); else if (CASO) await prova(casi[CASO - 1]); else await Promise.all([prova(caso1), (async () => { for (const f of casi.slice(1)) await prova(f); })()]);
await b.close(); srv.close(); if (errori.length) cad.push('errori di pagina: ' + errori.slice(0, 3).join(' · '));
for (const x of cad) console.log('  ✗ ' + x);
if (ROSSO) { console.log(cad.length ? 'ROSSO come deve: provini senza torneo' : '✗ il rosso non cade'); process.exit(cad.length ? 0 : 1); }
console.log(cad.length ? `✗ torneo-provini-3770 (${W}x${H})` : `✓ torneo-provini-3770 (${W}x${H})`); process.exit(cad.length ? 1 : 0);
