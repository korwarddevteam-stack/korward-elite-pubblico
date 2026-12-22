#!/usr/bin/env node
/* [giro 1240 · Antonio 22/12 «la schermata con il pulsante e' davvero brutta… mantenere sempre il massimo livello di qualita'»]
   GUARDIANO prepartita-1240 — `npm run prepartita-1240`. Gioca la pre-partita VERA di una giornata di lega (stessa carriera di
   prepartita-509) a 360x780 · 412x838 · 412x838 col testo grande (zoom 1,15: il telefono di Antonio col testo ingrandito) e misura:
     A «Torna alla home» in alto a sinistra, INTERO nello schermo (bordo di sopra non tagliato), FUORI dalla scheda della testata
       (non la tocca: >= 4 px sopra), alto >= 44 px, testo pieno (contrasto >= 7:1 sul fondo, non il grigio spento del fantasma);
     B i due tasti secondari (Analisi · Salta formazioni e ingresso) pieni (fondo non trasparente), della stessa altezza (±1 px),
       testo >= 4,5:1, al massimo due righe;
     C lo stile dell'avversario e' UNA riga centrata sotto le due squadre (fuori dalle colonne), al massimo due righe;
     D nessuno scorrimento (360x780 e le due 412x838), nessuno scorrimento orizzontale, nessun errore di pagina.
   ROSSO window.__CPM_NO_G1240 = la 7.999.536: DEVE cadere su A e su B. «Non giudicato» = rosso.
   Uso: node prepartita-1240.mjs (CPM_PARTE=verde|rosso · CPM_FOTO=<cartella>) */
import fs from 'node:fs'; import path from 'node:path';
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto'; const FOTO = process.env.CPM_FOTO || null;
const MISURE = [[360, 780, 1], [412, 838, 1], [412, 838, 1.15]].filter(m => !process.env.CPM_MISURE || process.env.CPM_MISURE.split(',').includes(m.join('x')));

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

const misura = () => {
  const pp = document.querySelector('[data-cpm="prepartita23"]'); if (!pp) return null;
  const sc = pp.closest('.cpm-scroll') || document.scrollingElement; sc.scrollTop = 0;
  const rgb = s => (String(s).match(/[\d.]+/g) || []).slice(0, 4).map(Number);
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const rap = (a, b) => { const x = lum(a), y = lum(b); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
  const fondoDi = el => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length >= 3 && (c.length < 4 || c[3] > 0.5)) return c.slice(0, 3); } return [13, 15, 20]; };
  const righe = el => { const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.3; const cs = getComputedStyle(el); const h = el.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth); return Math.round(h / lh); };
  const testata = pp.querySelector('[data-cpm="testata287"]') || pp.querySelector(':scope > div');
  const home = [...pp.querySelectorAll('button')].find(b => /^Torna alla home$/.test((b.textContent || '').trim()));
  const A = home ? (() => { const q = home.getBoundingClientRect(), t = testata.getBoundingClientRect(); const cs = getComputedStyle(home);
    return { top: Math.round(q.top), left: Math.round(q.left), h: Math.round(q.height), sopra: Math.round(t.top - q.bottom), dentro: testata.contains(home), contrasto: rap(rgb(cs.color), fondoDi(home)) }; })() : null;
  const sec = [...pp.querySelectorAll('[data-cpm="secondarie-336"] > button')];
  const B = sec.map(b => { const cs = getComputedStyle(b); const bg = rgb(cs.backgroundColor); const t = b.firstChild && b.firstChild.nodeType === 3 ? b : b; return { t: (b.childNodes[0].textContent || '').trim().slice(0, 30), h: Math.round(b.getBoundingClientRect().height), pieno: bg.length >= 3 && (bg.length < 4 || bg[3] > 0.5), contrasto: rap(rgb(cs.color), fondoDi(b)), righe: Math.round((b.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / (parseFloat(cs.lineHeight) || 18)) }; });
  const st = pp.querySelector('[data-cpm="stile-1240"]');
  const C = st ? { righe: righe(st), inColonna: !!st.closest('[style*="grid-template-columns"]') } : null;
  /* riserva NATURALE: senza la crescita della schermata piena (giro 114), quanti px restano sotto l'ultimo tasto (dichiarata, non giudicata) */
  let riserva = null; { const az = pp.querySelector('.cpm-piena-az'); const sv = [pp.style.flex, testata.style.flex, az ? az.style.marginTop : null];
    pp.style.flex = '0 0 auto'; testata.style.flex = '0 0 auto'; if (az) az.style.marginTop = '0px';
    const ult = [...pp.querySelectorAll('button')].pop(); riserva = Math.round(Math.min(innerHeight, sc.getBoundingClientRect().bottom) - parseFloat(getComputedStyle(sc).paddingBottom) - ult.getBoundingClientRect().bottom);
    pp.style.flex = sv[0]; testata.style.flex = sv[1]; if (az) az.style.marginTop = sv[2]; }
  return { riserva, A, B, C, ecc: Math.round(sc.scrollHeight - sc.clientHeight), hscroll: document.documentElement.scrollWidth > innerWidth + 1 };
};

async function braccio(rosso) {
  const ris = [];
  for (const [W, H, z] of MISURE) {
    const init = rosso ? { __CPM_NO_G1240: true } : {};
    const X = await apriCarriera166({ vp: { width: W, height: H }, mobile: true, init, nome: 'Collaudo Prepartita 509' });
    let m = null, err = null;
    try {
      if (!X.W) throw new Error('nessuna giornata di lega trovata');
      await apriPrompt166(X.page);
      if (!await apriPrepartita(X.page)) throw new Error('pre-partita non raggiunta');
      await sleep(800);
      if (z !== 1) { await X.page.evaluate(z => document.documentElement.style.setProperty('zoom', String(z)), z); await sleep(400); }
      m = await X.page.evaluate(misura);
      if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await X.page.screenshot({ path: path.join(FOTO, `1240-${rosso ? 'prima' : 'dopo'}-${W}x${H}-z${z}.png`) }); }
    } catch (e) { err = String(e.message || e).slice(0, 160); }
    const errs = X.errs.slice(0, 2); await X.b.close().catch(() => {}); X.srv.close();
    const r = { W, H, z, m, err, errs };
    r.A = !!m && !!m.A && m.A.top >= 0 && m.A.left <= 24 && m.A.top <= 24 && !m.A.dentro && m.A.sopra >= 4 && m.A.h >= 44 && m.A.contrasto >= 7;
    r.B = !!m && m.B.length === 2 && m.B.every(b => b.pieno && b.contrasto >= 4.5 && b.righe <= 2) && Math.abs(m.B[0].h - m.B[1].h) <= 1;
    r.C = !!m && !!m.C && m.C.righe <= 2 && !m.C.inColonna;
    r.D = !!m && m.ecc <= 0 && !m.hscroll && !errs.length && !err;
    console.log(`  [${rosso ? 'rosso' : 'verde'}] ${W}x${H} testo x${z}: A ${r.A ? '✓' : '✗'} B ${r.B ? '✓' : '✗'} C ${r.C ? '✓' : '✗'} D ${r.D ? '✓' : '✗'}${err ? ' · ' + err : ''}`);
    if (m) console.log(`      A ${JSON.stringify(m.A)} · B ${JSON.stringify(m.B)} · C ${JSON.stringify(m.C)} · scorrimento ${m.ecc} · riserva naturale ${m.riserva} px · errori ${JSON.stringify(errs)}`);
    ris.push(r);
  }
  return ris;
}

let okV = true, okR = true;
if (PARTE !== 'rosso') { const V = await braccio(false); okV = V.every(r => r.A && r.B && r.C && r.D); }
if (PARTE !== 'verde') { const R = await braccio(true); okR = R.every(r => !r.err && r.m) && R.every(r => !r.A) && R.some(r => !r.B); }
console.log('');
if (PARTE !== 'rosso') console.log(`VERDE (gioco di oggi): ${okV ? '✅ ritorno in alto a sinistra intero e fuori dalla scheda, tasti secondari pieni e pari, stile su una riga, niente scorrimento' : '❌ rosso'}`);
if (PARTE !== 'verde') console.log(`ROSSO (__CPM_NO_G1240, la 7.999.536): ${okR ? '✅ cade su A e su B come deve' : '❌ il guardiano non vede il difetto (o non giudicato)'}`);
process.exit(okV && okR ? 0 : 1);
