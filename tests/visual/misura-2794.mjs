#!/usr/bin/env node
/* [giro 2794] SONDA misura-2794 — quanti tocchi e quanto scorrimento servono per le cose di tutti i giorni: interfaccia di oggi contro «Il filo».
   Stesso salvataggio, stesso telefono (384x758). Per ogni compito: la strada piu' corta, tocchi veri col dito, e quanti pixel bisogna scorrere
   perche' il punto d'arrivo sia a schermo (sopra la barra in basso). Non e' un guardiano: stampa la tabella.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node misura-2794.mjs <salvataggio.json> */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = fs.readFileSync(process.argv[2], 'utf8'); const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const nav = t => ({ nav: t }), css = s => ({ css: s }), tx = s => ({ tx: s });
/* compito: [nome, strada di oggi, arrivo di oggi, strada nel filo, arrivo nel filo]; arrivo = selettore o testo da vedere */
const C = [
  ['Giocare la partita', [], css('[data-cpm="avanza23"],[data-cpm="barra1939"] button'), [], css('[data-cpm="gioca2794"]')],
  ['Rispondere alla prima scelta', [], css('[data-cpm="scelte199"] button'), [], css('.f2794-corpo button')],
  ['Andare avanti nel tempo', [], css('[data-cpm="salta163-tasto"]'), [], css('[data-cpm="freccia2794"]')],
  ['Classifica: a che posto siamo', [nav('stagione'), tx('classifica$')], css('[data-cpm="classifica1390"],[data-cpm*="classifica"]'), [nav('squadra')], css('[data-cpm="classifica2794"]')],
  ['Prossime cinque partite', [nav('stagione'), tx('^(📅 ?)?calendario$')], tx('^vs FC Kraichgau'), [], css('[data-cpm="filo2794"]')],
  ['Scadenza del contratto', [nav('agente'), tx('contratto$')], tx('^Fine stagione \\d'), [nav('affari')], css('[data-porta="contratto"]')],
  ['Offerte e mercato', [nav('agente'), tx('mercato$')], tx('Valore di mercato'), [nav('affari')], css('[data-porta="offerte"]')],
  ['Quanti soldi ho', [nav('ufficio')], tx('^€\\d'), [nav('affari')], css('[data-porta="ufficio"]')],
  ['Forma, morale e fatica', [], tx('^fatica$'), [nav('tu')], tx('^fatica$')],
  ['Fiducia del mister', [], css('[data-cpm="gradini235-home"]'), [nav('tu')], css('[data-cpm="gradini235-home"]')],
  ['I miei attributi', [nav('carriera'), css('[data-gruppo235="Contratto e attributi"] > button')], css('[data-fis="profilo-attributi"]'), [nav('tu'), css('[data-porta="attributi"]')], css('[data-fis="profilo-attributi"]')],
  ['La rosa del club', [nav('club')], css('[data-fis="club-rosa"]'), [nav('squadra'), css('[data-porta="rosa"]')], css('[data-fis="club-rosa"]')],
];
async function apri(filo) { const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); const p = await c.newPage(); await installCdnRoutes(p);
  await p.addInitScript(([s, f]) => { window.__CPM_GLB = false; if (!sessionStorage.m) { sessionStorage.m = 1; localStorage.setItem('cpm-v3', s); if (f) localStorage.setItem('cpm-filo', '1'); } }, [SAVE, filo]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load' }); await p.waitForFunction(() => /continua/i.test(document.body.innerText), null, { timeout: 60000 }); await sleep(600);
  await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /^continua/i.test(x.innerText.trim())).click()); await sleep(2500); return p; }
/* trova l'elemento, dice quanto va scorsa la pagina perche' si veda tutto (o i primi 60 px) e lo porta a schermo */
const cerca = (p, q) => p.evaluate(q => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; }; let e;
  if (q.nav) e = [...document.querySelectorAll('.cpm-nav-tabs button')].find(x => x.innerText.trim().toLowerCase() === q.nav);
  else if (q.css) e = [...document.querySelectorAll(q.css)].find(vis);
  else { const R = new RegExp(q.tx, 'i'); const l = [...document.querySelectorAll('button,div,span,b')].filter(x => vis(x) && !x.closest('.cpm-nav-tabs') && R.test(x.innerText.trim().replace(/\s+/g, ' '))); e = l.sort((a, b) => a.innerText.length - b.innerText.length)[0]; }
  if (!e) return null; const sc = document.querySelector('.cpm-scroll'), s0 = sc.scrollTop, giu = sc.getBoundingClientRect().bottom; let r = e.getBoundingClientRect(); const alto = Math.min(r.height, 60); let px = 0;
  if (sc.contains(e)) { if (r.top + alto > giu) px = r.top + alto - giu; else if (r.top < 0) px = -r.top; } if (px) { e.scrollIntoView({ block: 'center' }); r = e.getBoundingClientRect(); }
  return { px: Math.round(px), x: r.x + r.width / 2, y: r.y + Math.min(r.height, 60) / 2 }; }, q);
const out = {};
await Promise.all([0, 1].map(async filo => { const p = await apri(filo); out[filo] = [];
  for (const c of C) { const vie = filo ? c[3] : c[1], fine = filo ? c[4] : c[2]; let t = 0, px = 0, ok = 1;
    await p.evaluate(() => { document.querySelectorAll('.cpm-nav-tabs button')[0].click(); }); await sleep(500); await p.evaluate(() => { document.querySelector('.cpm-scroll').scrollTop = 0; });
    for (const v of [...vie, fine]) { const h = await cerca(p, v); if (!h) { ok = 0; if (process.env.V) console.log(filo ? 'filo' : 'oggi', c[0], 'non trovo', JSON.stringify(v)); break; } px += h.px; if (v !== fine) { t++; await p.touchscreen.tap(h.x, h.y); await sleep(700); } }
    out[filo].push({ t, px, ok }); }
}));
const f = x => x.ok ? `${x.t} tocchi, ${(x.px / 600).toFixed(1)} schermi` : 'non trovato'; let a = [0, 0], q = [0, 0];
C.forEach((c, i) => { [0, 1].forEach(k => { a[k] += out[k][i].t; q[k] += out[k][i].px / 600; }); console.log(c[0].padEnd(32), '| oggi', f(out[0][i]).padEnd(26), '| filo', f(out[1][i])); });
console.log(`TOTALE: oggi ${a[0]} tocchi e ${q[0].toFixed(1)} schermi scorsi · filo ${a[1]} tocchi e ${q[1].toFixed(1)}`); await b.close(); srv.close();
