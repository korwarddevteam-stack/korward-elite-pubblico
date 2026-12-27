#!/usr/bin/env node
/* [giro 2048 · PO-2275, Antonio 24/12 «L'intervista settimanale è normale che non sia 3D?» → «Sì, zona mista semplice in 3D»] GUARDIANO.
   Salvataggio di settimana 35 (professionista) e lo stesso in Primavera; intervista aperta col gancio di collaudo forceInterview('weekly').
   Corpi accesi. Giudica: A la scena c'e', ha due corpi, eroe e giornalista (figurina, stemma, nessun errore) e il club giusto; B le tre
   risposte tutte raggiungibili (ultima risposta dentro il foglio, foglio nello schermo) con almeno 100 px di scena sopra, a 360x640 e 384x758
   col testo normale e +30%; C la mano del giornalista e' sul microfono (palmo a meno di 9 cm dal manico) e le braccia dell'eroe stanno giu';
   D dopo la risposta la scena si smonta e il suo contesto grafico e' chiuso; E durante la corsa di «Vai al prossimo momento» non si monta
   (regola del sorgente); G i corpi hanno le proporzioni degli highlights (Antonio 24/12 «il giornalista ha braccio corto, spalle strette»):
   spalle/anche 2,30-2,65, spalla non piu' giu' di 0,56 anche sotto il collo, omero 0,135-0,16 (dal giro 2977 e' lungo 1,3 volte: 0,113 -> 0,147; prima la fascia era 0,10-0,13) e avambraccio 0,12-0,155 della statura, e il
   braccio che tiene il microfono ha il gomito piegato (105-155 gradi: quasi teso verso chi guarda si legge corto), su cinque istanti; H la mano col microfono non e' al contrario (Antonio 24/12 «quasi spezzata»): palmo verso la
   sinistra di chi lo tiene, indice verso la testata, polso entro 35 gradi, dita e pollice attorno al manico, testata verso la bocca; F dopo la partita resta la sala stampa. Rosso __CPM_NO_G2048: il riquadro senza scena, deve cadere.
   Con CPM_FLAG=__CPM_NO_G2019 (spalle cadenti di prima) il punto G deve cadere.
   Con CPM_FLAG=__CPM_NO_G3161 (mano vicina di prima del 3161) deve cadere H, il polso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '';
const PRO = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), ko = [];
const nomeClub = d => d.player.club.n;
const no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
async function apri(w, h, tg, u18) {
  const save = u18 ? { ...PRO, player: { ...PRO.player, proStatus: 'u18', club: { ...PRO.player.club, isU18: true, n: nomeClub(PRO) + ' U18' } } } : PRO;
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page._err = []; page.on('pageerror', e => page._err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r, fl]) => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2048 = 1; if (fl) window[fl] = 1; if (!sessionStorage.getItem('g2048')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g2048', '1'); }
    const G = HTMLCanvasElement.prototype.getContext; window.__ctx2048 = []; HTMLCanvasElement.prototype.getContext = function (k, ...a) { const c = G.call(this, k, ...a); if (c && /webgl/.test(k) && !window.__ctx2048.includes(c)) window.__ctx2048.push(c); return c; }; }, [save, String(tg), ROSSO, process.env.CPM_FLAG || '']);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click());
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.forceInterview, null, { timeout: 60000 }); await sleep(1500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); } catch (_e) {} }); await sleep(300);
  await page.evaluate(() => window.__CPM_CAREER.forceInterview('weekly'));
  await page.waitForFunction(() => document.querySelectorAll('[data-cpm="risposte1431"] button').length > 1, null, { timeout: 20000 }).catch(() => {});
  return page;
}
const stato = p => p.evaluate(() => { const s = window.__CPM_ZM2048; if (!s) return null; const { INQ, _st, ...r } = s; return { ...r, atteso: null }; });
const foglio = p => p.evaluate(() => { const c = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'), bt = [...document.querySelectorAll('[data-cpm="risposte1431"] button')], z = document.querySelector('[data-cpm-scena="zonamista2048"]'); if (!c || bt.length < 2) return null;
  const u0 = bt[bt.length - 1].getBoundingClientRect().bottom; c.scrollTop = 1e5; const r = c.getBoundingClientRect(), u = bt[bt.length - 1].getBoundingClientRect(); c.scrollTop = 0; return { H: innerHeight, top: Math.round(r.top), bot: Math.round(r.bottom), u0: Math.round(u0), u: Math.round(u.bottom), n: bt.length, scena: z ? Math.round(z.getBoundingClientRect().height) : 0 }; });
const pronta = p => p.waitForFunction(() => window.__CPM_ZM2048 && window.__CPM_ZM2048.pronta && window.__CPM_ZM2048.stemma && window.__CPM_ZM2048.t > 0.4, null, { timeout: ROSSO ? 6000 : 90000 }).then(() => true, () => false);
const CASI = (process.env.CASI || (ROSSO ? '384x758x0' : '384x758x0,384x758x0xU,360x640x0,360x640x30,384x758x30')).split(',');
for (const c of CASI) {
  const [w, h, tg, u] = c.split('x'), p = await apri(+w, +h, tg, u === 'U'), eti = `${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}${u ? ' Primavera' : ''}`;
  console.log(eti); const okP = await pronta(p), s = await stato(p); await sleep(800); const f = await foglio(p);
  const club = nomeClub(PRO) + (u === 'U' ? ' U18' : '');
  if (FOTO) { await p.screenshot({ path: `out/zm2048-${ROSSO ? 'rosso' : 'verde'}-${c}-b.png` }); if (s) { await p.evaluate(() => { window.__CPM_ZM2048.ferma = ['A', 0.4]; }); await sleep(1500); await p.screenshot({ path: `out/zm2048-verde-${c}-a.png` }); await p.evaluate(() => { window.__CPM_ZM2048.ferma = ['C', 0.4]; }); await sleep(1500); await p.screenshot({ path: `out/zm2048-verde-${c}-c.png` }); await p.evaluate(() => { window.__CPM_ZM2048.ferma = null; }); } }
  no(okP && s && s.corpi === 2 && s.figurina && !s.errore, `A scena pronta: ${s ? `${s.corpi} corpi, figurina ${s.figurina}, stemma ${s.stemma}, errore ${s.errore}` : 'nessuna scena'}`);
  if (s) no(!!club && s.club === club, `A pannello del club «${s.club}» (giocatore: «${club}»)`);
  no(f && f.top >= 0 && f.bot <= f.H + 1 && f.u <= f.bot + 1 && f.scena >= 100, `B foglio ${f && f.top}-${f && f.bot}/${f && f.H}, ultima di ${f && f.n} risposte a ${f && f.u} (all'apertura ${f && f.u0}), scena ${f && f.scena} px`);
  if (f && tg === '0') no(f.u0 <= f.H, `B testo normale: tutte le risposte in vista senza scorrere (${f.u0}/${f.H})`);
  if (s) { const m = await p.evaluate(() => window.__CPM_ZM2048.prova()); no(m.presa < 0.09, `C mano del giornalista a ${(m.presa * 100).toFixed(1)} cm dal manico`); no(m.polsi.every(y => y < 1.05 && y > 0.6), `C polsi dell'eroe a ${m.polsi.map(y => y.toFixed(2)).join(' e ')} m da terra`); }
  if (s) { const L = [], MN = []; for (let i = 0; i < 5; i++) { { const o = await p.evaluate(() => window.__CPM_ZM2048.prova()); L.push(o.corpi); MN.push(o.mano); } await sleep(700); }
    for (const ru of ['eroe', 'giornalista']) { const C = L.map(x => x && x.find(q => q.ruolo === ru)).filter(Boolean), v = k => C.map(q => q[k]), da = k => Math.min(...v(k)), a = k => Math.max(...v(k)), n2 = x => x.toFixed(2);
      no(C.length === 5 && da('spalle') >= 2.30 && a('spalle') <= 2.65 && da('quota') >= -0.56 && da('omero') >= 0.135 && a('omero') <= 0.16 && da('avambraccio') >= 0.12 && a('avambraccio') <= 0.155, `G ${ru}: spalle ${n2(da('spalle'))}-${n2(a('spalle'))} anche, quota ${n2(da('quota'))}, omero ${da('omero').toFixed(3)}, avambraccio ${da('avambraccio').toFixed(3)} della statura`);
      if (ru === 'giornalista') { const q = (k, g) => Math[g](...MN.map(m => m ? [].concat(m[k]) : [NaN]).flat()); no(MN.length === 5 && q('palmo', 'min') > 0.9 && q('indiceSu', 'min') > 0.85 && q('polso', 'max') < 35 && q('dita', 'min') > 70 && q('pollice', 'min') > 90 && q('bocca', 'max') < 12, `H mano sul microfono: palmo ${n2(q('palmo', 'min'))}, indice in alto ${n2(q('indiceSu', 'min'))}, polso ${q('polso', 'max').toFixed(0)} gradi, dita attorno al manico ${q('dita', 'min').toFixed(0)} gradi, pollice ${q('pollice', 'min').toFixed(0)}, verso la bocca ${q('bocca', 'max').toFixed(0)}`); }
      if (ru === 'giornalista') no(da('gomito') >= 105 && a('gomito') <= 155, `G gomito del braccio col microfono ${da('gomito').toFixed(0)}-${a('gomito').toFixed(0)} gradi`); } }
  no(!p._err.length, `nessun errore di pagina ${p._err.join(' | ')}`);
  if (c === CASI[0] && s) {
    const prima = await p.evaluate(() => { window.__c2048 = window.__ctx2048[window.__ctx2048.length - 1]; return { vivi: window.__ctx2048.filter(x => !x.isContextLost()).length, tela: !!document.querySelector('[data-cpm-scena="zonamista2048"] canvas') }; });
    await p.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="risposte1431"] button')]; x[0].click(); }); await sleep(2500);
    for (let i = 0; i < 6 && await p.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); i++) { await p.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="intervista231"] button')].pop(); x && x.click(); }); await sleep(1500); }
    const dopo = await p.evaluate(() => ({ modale: !!document.querySelector('[data-cpm="intervista231"]'), scena: !!window.__CPM_ZM2048, vivi: window.__ctx2048.filter(x => !x.isContextLost()).length, perso: window.__c2048.isContextLost() }));
    no(prima.tela && !dopo.modale && !dopo.scena && dopo.perso && dopo.vivi < prima.vivi, `D dopo la risposta: finestra ${dopo.modale ? 'aperta' : 'chiusa'}, scena ${dopo.scena ? 'viva' : 'smontata'}, contesti grafici vivi ${prima.vivi} -> ${dopo.vivi}`);
    await p.evaluate(() => window.__CPM_CAREER.forceInterview('win')); await sleep(2500);
    no(await p.evaluate(() => !!document.querySelector('[data-cpm="intervista231"].cpm-scena150') && !document.querySelector('[data-cpm-scena="zonamista2048"]')), 'F dopo la partita resta la sala stampa');
  }
  await p.close();
}
await b.close(); srv.close();
if (!ROSSO) { const src = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8'); no(/interviewModal&&!\(salta163&&salta163\.fase==="corsa"&&interviewModal\.matchCtx==="weekly"/.test(src), 'E durante la corsa la finestra della settimanale (e quindi la scena) non si monta'); }
if (ROSSO) { const cade = ko.length > 0; console.log(cade ? '[rosso] zona-mista-2048: CADE (come deve)' : '[rosso] zona-mista-2048: PASSA, il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
console.log(`[verde] zona-mista-2048: ${ko.length ? 'ROSSO · ' + ko.join(' · ') : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
