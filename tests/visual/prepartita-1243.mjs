#!/usr/bin/env node
/* [giro 1243 · Antonio 22/12 «sto passando anche per fuori lo scroll, bisogna evitarlo assolutamente»]
   GUARDIANO prepartita-1243 — `npm run prepartita-1243`. La pre-partita VERA (carriera di prepartita-509) nel CASO PEGGIORE di ogni
   competizione — campionato, coppa nazionale, coppa europea (la foto: Korward Champions Cup, «Fase a gironi · Giornata 3 di 6»),
   Nazionale (col tasto Simula), amichevole — con tutte le righe facoltative accese (big match, ex squadra, padre in tribuna),
   nomi di squadra e di stadio lunghi e consigli del mister allungati (hook di banco window.__CPM_PP1243), a quattro misure:
     380x720 testo x1   = il telefono di Antonio nella foto (1220 px a ~3,2 px per punto, app da y 124 a 2430)
     360x780 testo x1,15 · 412x838 testo x1,15 · 360x640 testo x1 (telefono piccolo)
   Per ogni caso: NESSUNO scorrimento (verticale e orizzontale), tutti i tasti interi nello schermo (Torna alla home, Gioca la partita,
   Gioca solo i momenti salienti, Analisi, Salta, Simula), nessun testo sotto 12 px (x la scala), nessun errore di pagina.
   ROSSO window.__CPM_NO_G1243 = la 7.999.546: DEVE scorrere almeno nel caso della foto (coppa europea a 380x720). «Non giudicato» = rosso.
   Uso: node prepartita-1243.mjs (CPM_PARTE=verde|rosso · CPM_FOTO=<cartella>) */
import fs from 'node:fs'; import path from 'node:path';
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto'; const FOTO = process.env.CPM_FOTO || null;
const MISURE = [[380, 720, 1], [360, 780, 1.15], [412, 838, 1.15], [360, 640, 1]];
const LUNGO = 'e quando serve tieni la linea corta, aspetta il momento giusto';
const COMUNE = { big: 8, contesto: 'Sfida decisiva per il primo posto del girone', ex: 'Torni dove sei cresciuto: tre stagioni e venti gol', padre: 'Gioca semplice i primi dieci minuti, poi prenditi la partita', stadio: 'Stade Municipal de la Grande Corniche', casa: 'FC Borussia Mönchengladbach', ospite: 'AT Manzanares Club de Fútbol', lungo: LUNGO };
const CASI = [
  ['campionato', { lega: 'Premier Division', giornata: 'Giornata 34 di 38' }],
  ['coppa nazionale', { lega: 'Coppa Nazionale Lega B', giornata: 'Quarti di finale · Gara di ritorno' }],
  ['coppa europea', { lega: 'KCC', giornata: 'Fase a gironi · Giornata 3 di 6' }],
  ['nazionale', { lega: 'Qualif. Mondiale', giornata: 'Girone C · Giornata 10 di 10', simula: true }],
  ['amichevole', { lega: 'Amichevole di precampionato', giornata: 'Torneo estivo · Finale' }],
  ['foto di Antonio', { lega: 'KCC', giornata: 'Fase a gironi · Giornata 3 di 6', soli: true }],/* la partita della foto, senza righe in piu' */
];

async function apriPrepartita(page) {
  const c = await page.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /^Gioca la partita/.test((x.textContent || '').trim())); if (!b) return false; b.click(); return true; });
  if (!c) return false;
  for (let i = 0; i < 60; i++) {
    if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"] [data-cpm="solo-243"]')).catch(() => false)) return true;
    await page.evaluate(() => { const B = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /^(Continua|Avanti|Chiudi|OK|Ok)/i.test((x.textContent || '').trim())); if (B[0]) B[0].click(); }).catch(() => {});
    await sleep(400);
  }
  return false;
}

const misura = (z) => {
  const pp = document.querySelector('[data-cpm="prepartita23"]'); if (!pp) return null;
  const sc = pp.closest('.cpm-scroll') || document.scrollingElement; sc.scrollTop = 0;
  const vis = el => { const cs = getComputedStyle(el); const q = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && q.width > 0 && q.height > 0; };
  const H = innerHeight, Wv = innerWidth;/* i rettangoli sono in px della finestra anche con lo zoom sulla radice */
  const B = [...pp.querySelectorAll('button')].filter(vis);
  const fuori = B.filter(b => { const q = b.getBoundingClientRect(); return q.top < -0.5 || q.bottom > H + 0.5 || q.left < -0.5 || q.right > Wv + 0.5; }).map(b => (b.childNodes[0] ? b.childNodes[0].textContent : b.textContent).trim().slice(0, 24) + ' ' + Math.round(b.getBoundingClientRect().bottom) + '/' + Math.round(H));
  const piccoli = []; const w = document.createTreeWalker(pp, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const p = n.parentElement; if (!p || !(n.nodeValue || '').trim() || !vis(p)) continue; const fs = parseFloat(getComputedStyle(p).fontSize); if (fs < 11.95) piccoli.push((n.nodeValue || '').trim().slice(0, 20) + ' ' + fs); }
  return { ecc: Math.round(sc.scrollHeight - sc.clientHeight), hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, tasti: B.length, fuori, piccoli: piccoli.slice(0, 3), liv: window.__CPM_LIV1243, lega: (pp.querySelector('[data-cpm="pillola-comp108"]') || {}).textContent, simula: B.some(b => /^Simula la partita/.test(b.textContent.trim())) };
};

async function braccio(rosso) {
  const ris = [];
  for (const [W, H, z] of MISURE) {
    const init = rosso ? { __CPM_NO_G1243: true } : {};
    const X = await apriCarriera166({ vp: { width: W, height: H }, mobile: true, init, nome: 'Collaudo Prepartita 509' });
    try {
      if (!X.W) throw new Error('nessuna giornata di lega trovata');
      await apriPrompt166(X.page);
      if (!await apriPrepartita(X.page)) throw new Error('pre-partita non raggiunta');
      await sleep(600);
      if (z !== 1) await X.page.evaluate(z => document.documentElement.style.setProperty('zoom', String(z)), z);
      for (const [nome, caso] of CASI) {
        await X.page.evaluate(c => { window.__CPM_PP1243 = c; }, (caso.soli ? caso : { ...COMUNE, ...caso }));
        /* nuovo disegno col caso nuovo: l'adattamento riparte da zero */
        await X.page.evaluate(() => window.dispatchEvent(new Event('cpm-pp1243'))); await sleep(900);
        const m = await X.page.evaluate(misura, z);
        const errs = X.errs.slice(0, 2);
        const ok = !!m && m.ecc <= 0 && !m.hscroll && m.fuori.length === 0 && m.piccoli.length === 0 && !errs.length && (caso.simula ? m.simula : true) && m.tasti >= 5;
        console.log(`  [${rosso ? 'rosso' : 'verde'}] ${W}x${H} testo x${z} · ${nome}: ${ok ? '✓' : '✗'} · scorrimento ${m ? m.ecc : '—'} · livello ${m ? m.liv : '—'} · pillola «${m ? m.lega : '—'}» · tasti ${m ? m.tasti : '—'} fuori ${JSON.stringify(m ? m.fuori : null)} piccoli ${JSON.stringify(m ? m.piccoli : null)} errori ${JSON.stringify(errs)}`);
        if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await X.page.screenshot({ path: path.join(FOTO, `1243-${rosso ? 'prima' : 'dopo'}-${W}x${H}-z${z}-${nome.replace(/ /g, '-')}.png`) }); }
        ris.push({ W, H, z, nome, m, ok });
      }
    } catch (e) { console.log(`  [${rosso ? 'rosso' : 'verde'}] ${W}x${H}: non giudicato · ${String(e.message || e).slice(0, 160)}`); ris.push({ W, H, z, nome: '—', m: null, ok: false, err: true }); }
    await X.b.close().catch(() => {}); X.srv.close();
  }
  return ris;
}

let okV = true, okR = true;
if (PARTE !== 'rosso') { const V = await braccio(false); okV = V.length === MISURE.length * CASI.length && V.every(r => r.ok); }
if (PARTE !== 'verde') { const R = await braccio(true); okR = R.every(r => !r.err && r.m) && R.some(r => r.W === 380 && r.nome === 'coppa europea' && r.m.ecc > 0); }
console.log('');
if (PARTE !== 'rosso') console.log(`VERDE (gioco di oggi): ${okV ? '✅ nessuno scorrimento nel caso peggiore di ogni competizione, a ogni misura, tasti interi, testi >= 12 px' : '❌ rosso'}`);
if (PARTE !== 'verde') console.log(`ROSSO (__CPM_NO_G1243, la 7.999.546): ${okR ? '✅ la coppa europea della foto scorre come sul telefono' : '❌ il guardiano non vede il difetto (o non giudicato)'}`);
process.exit(okV && okR ? 0 : 1);
