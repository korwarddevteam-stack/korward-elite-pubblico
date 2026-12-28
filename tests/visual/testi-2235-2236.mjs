#!/usr/bin/env node
/* [giri 2235 · PO-2462 e 2236 · PO-2463] GUARDIANO dei testi del test critico (A6, A7). Uso: node testi-2235-2236.mjs 2235|2236 [--rosso]
   2235 (A6): la riga breve dei consigli tattici dice la fine della finestra di giudizio con «prima del 74'» / «prima del fischio»,
          mai «gol subito fino al 74'» (col gol al 54' si leggeva come un errore). Si chiede al gioco (INT259.finaleEsito) la riga di
          una scelta con un gol subito, finestra chiusa al 74' e al fischio. Rosso __CPM_NO_G2235.
   2236 (A7): la notizia della mixed zone dice «La clip diventa una gif»; la targhetta della serata di presentazione mostra il nome
          senza «!» (si monta PresentazioneScena2D con l'annuncio dell'eroe «MARCO BELLINI!»). Rosso __CPM_NO_G2236 (solo targhetta:
          il testo della notizia e' una correzione d'italiano senza interruttore). «Non giudicato» = rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const G = process.argv[2], ROSSO = process.argv.includes('--rosso');
if (!['2235', '2236', '2238'].includes(G)) { console.log('uso: testi-2235-2236.mjs 2235|2236|2238 [--rosso]'); process.exit(2); }
const srv = await startServer(); const b = await launchBrowser(); const errs = [];
const ctx = await b.newContext({ viewport: { width: 360, height: 640 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
page.on('pageerror', e => errs.push(e.message.slice(0, 160)));
await page.addInitScript(([g, r]) => { window.__CPM_GLB = false; if (r) window['__CPM_NO_G' + g] = 1; }, [G, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1500);
let ok = false, motivo = 'non giudicato';
if (G === '2235') {
  const r = await page.evaluate(() => { try {
    const I = INT259; const o = I.opz && I.FATTI ? null : null; void o;
    const fatto = Object.keys(SCHEDE226 || {})[0];
    const base = { fatto: 'eroe_marcato', idx: 0, eroe: 'Tester', m0: 50, m1: 55, prima: { gNoi: 0, gLoro: 0 }, dopo: { gNoi: 0, gLoro: 1 } };
    return { a: I.finaleEsito({ ...base, fino: 74 }).breve, b: I.finaleEsito({ ...base, fino: null }).breve, c: I.finaleEsito({ ...base, fino: 81 }).breve, fatto };
  } catch (e) { return { err: String(e).slice(0, 160) }; } });
  console.log('righe: ' + JSON.stringify(r));
  if (r.err) motivo = 'non giudicato: ' + r.err;
  else { const bad = [r.a, r.b, r.c].filter(t => /fino al/.test(t));
    const good = /prima del 74'$/.test(r.a) && /prima del fischio$/.test(r.b) && /prima dell'81'$/.test(r.c);
    ok = !bad.length && good; motivo = ok ? 'la fine della finestra e\' «prima del …»' : (bad.length ? 'ancora «fino al»: ' + bad.join(' | ') : 'riga inattesa'); }
} else if (G === '2238') {
  /* [giro 2238 · PO-2465] ritocco A6: col minuto del gol noto la riga dice «gol subito al 54'»; il registro dei gol della partita
     (MATCH_GOL2238, riempito da cpmEv('goal')) tiene i minuti e si azzera con cpmEvReset. */
  const r = await page.evaluate(() => { try {
    const I = INT259; const base = { fatto: 'eroe_marcato', idx: 0, eroe: 'Tester', m0: 50, m1: 74, fino: 74, prima: { gNoi: 0, gLoro: 0 } };
    cpmEvReset(); cpmEv('goal', { min: 54, side: 'away', src: 'prova' }); cpmEv('goal', { min: 81, side: 'home', src: 'prova' });
    const reg = MATCH_GOL2238.map(q => q.min + q.side).join(','); cpmEvReset(); const vuoto = MATCH_GOL2238.length;
    return { reg, vuoto,
      a: I.finaleEsito({ ...base, dopo: { gNoi: 0, gLoro: 1 }, golLoroMin: [54] }).breve,
      b: I.finaleEsito({ ...base, dopo: { gNoi: 0, gLoro: 2 }, golLoroMin: [54, 70] }).breve,
      c: I.finaleEsito({ ...base, fino: null, dopo: { gNoi: 1, gLoro: 0 }, golNoiMin: [81] }).breve,
      d: I.finaleEsito({ ...base, dopo: { gNoi: 0, gLoro: 2 }, golLoroMin: [54] }).breve };
  } catch (e) { return { err: String(e).slice(0, 160) }; } });
  console.log('righe: ' + JSON.stringify(r));
  if (r.err) motivo = 'non giudicato: ' + r.err;
  else { const ko = [];
    if (r.reg !== '54away,81home' || r.vuoto !== 0) ko.push('registro gol ' + r.reg + ' / dopo azzeramento ' + r.vuoto);
    if (!/gol subito al 54'$/.test(r.a)) ko.push('a: ' + r.a);
    if (!/2 gol subiti al 54' e al 70'$/.test(r.b)) ko.push('b: ' + r.b);
    if (!/gol all'81'$/.test(r.c)) ko.push('c: ' + r.c);
    if (!/prima del 74'$/.test(r.d)) ko.push('d (conto che non torna): ' + r.d);
    ok = !ko.length; motivo = ok ? 'la riga dice il minuto vero del gol' : ko.join(' · '); }
} else {
  const r = await page.evaluate(async () => { try {
    const ev = (VITA_EVENTS || []).find(e => e && e.id === 'vita_mixed_zone');
    const host = document.createElement('div'); host.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(host);
    const ann = [{ t: 'Buonasera', n: 'STADIO' }, { t: 'Ecco a voi', n: 'LA SQUADRA!' }, { t: '…e il vostro numero 90', n: 'MARCO BELLINI!', eroe: true }];
    ReactDOM.createRoot(host).render(React.createElement(PresentazioneScena2D, { club: CLUBS[0], beat: 2, total: 3, annunci: ann, heroNum: 90 }));
    await new Promise(r => setTimeout(r, 800));
    const tv = document.querySelector('[data-cpm="pres200-tv"]');
    return { ev: ev ? ev.txt : null, tv: tv ? tv.innerText.replace(/\s+/g, ' ').trim() : null };
  } catch (e) { return { err: String(e).slice(0, 160) }; } });
  console.log('letti: ' + JSON.stringify(r));
  if (r.err || !r.ev || !r.tv) motivo = 'non giudicato: ' + (r.err || (!r.ev ? 'notizia mixed zone non trovata' : 'targhetta non trovata'));
  else { const ko = [];
    if (!/Il video gira dappertutto/.test(r.ev)/* il testo e' stato riscritto dopo il 2236 */ || /Il clip|un gif/.test(r.ev)) ko.push('notizia: ' + r.ev.slice(-40));
    if (/!/.test(r.tv) || !/MARCO BELLINI/.test(r.tv)) ko.push('targhetta «' + r.tv + '»');
    ok = !ko.length; motivo = ok ? 'notizia e targhetta in italiano corretto' : ko.join(' · '); }
}
if (errs.length) { ok = false; motivo += ' · errori di pagina: ' + errs.slice(0, 2).join(' | '); }
await ctx.close(); await b.close(); srv.close();
const giud = !/^non giudicato/.test(motivo);
if (ROSSO) { const cade = giud && !ok; console.log(`testi-${G} ROSSO ${cade ? 'CADE (atteso)' : 'NON CADE'}: ${motivo}`); process.exit(cade ? 0 : 1); }
console.log(`testi-${G} ${ok ? 'VERDE' : 'ROSSO'}: ${motivo}`); process.exit(ok ? 0 : 1);
