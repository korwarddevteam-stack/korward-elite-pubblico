/* [giri 2427, 2486-2490] guardiano: notizie, social e frasi dei compagni dicono il fatto vero.
   A  sostegno2427 (src/17): il compagno che ti sostiene nel digiuno dice da quante partite non segni, in tre forme;
      rosso window.__CPM_NO_G2427 = la frase di prima, uguale per tutti.
   B  [giro 2486] riquadro Seguaci del Profilo: «popolarità» con l'accento, non con l'apostrofo; rosso window.__CPM_NO_G2486.
   C  [giro 2487] commenti dei tifosi al post: dopo una sconfitta niente «SEI UN FENOMENO»; il primo commento dice un fatto vero
      (doppietta, digiuno finito); rosso window.__CPM_NO_G2487.
   D  [giro 2488] «a secco» conta solo le gare giocate: squalificato, in tribuna o svincolato non e' a secco; rosso window.__CPM_NO_G2488.
   E  [giro 2489] notizie della settimana: tre forme per attacco/difesa/ultimo posto, «1 gol subito», notizia sul digiuno dell'eroe;
      rosso window.__CPM_NO_G2489. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G2427 = 1; window.__CPM_NO_G2486 = 1; window.__CPM_NO_G2487 = 1; window.__CPM_NO_G2488 = 1; window.__CPM_NO_G2489 = 1; } }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof window.sostegno2427 === 'function' && typeof allinea853 === 'function' && typeof generateLeagueNews === 'function', null, { timeout: 60000 });
  const out = await page.evaluate(() => {
    const m = g => ({ goals: g }); const o = {};
    o.sost = [1, 2, 3, 4, 5, 6].map(w => window.sostegno2427([m(1), m(0), m(0), m(0), m(0)], 'Aldo Paoletti', 2, w));
    let p = { name: 'Marco Ferri', season: 2, week: 10, popularity: 60, social: null, matchHistory: [] }; p = allinea853(p);
    p = { ...p, week: 11, popularity: 70 }; p = allinea853(p); p = { ...p, week: 12, popularity: 55 }; p = allinea853(p);
    o.seg = ((p.social && p.social.ult) || []).map(u => u.t);
    const MH = [{ week: 5, opponent: 'FC A', goals: 1 }, { week: 6, opponent: 'FC B', goals: 0 }, { week: 7, opponent: 'FC C', goals: 0 }, { week: 8, opponent: 'FC D', goals: 0 }, { week: 9, opponent: 'FC Zebre', goals: 1 }];
    const P = { name: 'Marco Ferri', season: 2, week: 9, age: 24, matchHistory: MH, standings: [] };
    o.perso = []; for (let w = 1; w <= 12; w++) for (const t of ['carico', 'umile']) { const r = window.scriviPost853({ ...P, name: 'Gio ' + w }, { sn: 2, wk: 9, opp: 'FC Zebre', hs: 2, as: 4, g: 1, won: false, drew: false, r: 6.9 }, t); o.perso.push(...r.comm.map(c => c.t)); }
    const dg = window.scriviPost853(P, { sn: 2, wk: 9, opp: 'FC Zebre', hs: 2, as: 1, g: 1, won: true, drew: false, r: 7.6 }, 'umile'); o.digiuno = dg.comm.map(c => c.t);
    const dp = window.scriviPost853({ ...P, matchHistory: [{ week: 9, opponent: 'FC Zebre', goals: 2 }] }, { sn: 2, wk: 9, opp: 'FC Zebre', hs: 3, as: 1, g: 2, won: true, drew: false, r: 8 }, 'carico'); o.doppia = dp.comm.map(c => c.t);
    o.gioc = [{ rating: 6.5, goals: 0 }, { rating: null, squalificato: true }, { rating: null, matchStatus: 'tribuna' }, { rating: null, svincolato: true }].map(m => window.giocata2488(m));
    const ST = Array.from({ length: 18 }, (_, i) => ({ id: 't' + i, n: 'FC Squadra' + String.fromCharCode(65 + i), pts: 40 - i * 2, gf: 30 - i, ga: i === 5 ? 1 : 10 + i, played: 12, wins: 5, draws: 3, losses: 4 }));
    ST[0].id = 'me'; ST[0].n = 'FC Arancio';
    const P2 = { name: 'Marco Ferri', proStatus: 'pro', season: 2, club: { id: 'me', n: 'FC Arancio', lg: 'Lega A' }, standings: ST,
      matchHistory: [{ goals: 1, rating: 7 }, { goals: 0, rating: 6 }, { goals: 0, rating: 6 }, { goals: 0, rating: 6 }, { goals: 0, rating: 6 }] };
    o.news = []; for (let w = 3; w <= 20; w++) o.news.push(...generateLeagueNews({ ...P2, week: w }).map(n => n.txt));
    return o; });
  await page.close(); return out;
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if (!V.sost.every(t => /\b4 partite/.test(t) && /Aldo Paoletti/.test(t))) fail.push('A: il compagno non dice le 4 partite senza gol');
if (new Set(V.sost).size < 3) fail.push('A: meno di tre forme (' + new Set(V.sost).size + ')');
if (!(V.seg.includes('Se ne parla: la tua popolarità sale') && V.seg.includes('Periodo opaco: la popolarità cala'))) fail.push('B: ' + JSON.stringify(V.seg));
if (!R.seg.some(t => /popolarita'/.test(t))) fail.push('B rosso: deve tornare l\'apostrofo');
const FEST = /FENOMENO|saltare dal divano|si vince tutto/;
if (V.perso.some(t => FEST.test(t))) fail.push('C: festa dopo una sconfitta: ' + V.perso.filter(t => FEST.test(t))[0]);
if (!R.perso.some(t => FEST.test(t))) fail.push('C rosso: col codice di prima la festa dopo la sconfitta deve tornare');
if (!/Dopo 3 partite a secco/.test(V.digiuno[0] || '')) fail.push('C: digiuno finito non detto: ' + JSON.stringify(V.digiuno));
if (!/Doppietta/.test(V.doppia[0] || '')) fail.push('C: doppietta non detta: ' + JSON.stringify(V.doppia));
if (R.digiuno.some(t => /secco/.test(t))) fail.push('C rosso: il fatto non deve uscire');
if (JSON.stringify(V.gioc) !== '[true,false,false,false]') fail.push('D: gare giocate ' + JSON.stringify(V.gioc));
if (JSON.stringify(R.gioc) !== '[true,true,true,true]') fail.push('D rosso: ' + JSON.stringify(R.gioc));
const nAtk = new Set(V.news.filter(t => /attacco|segna come/.test(t)).map(t => t.replace(/FC \w+/g, ''))).size;
if (nAtk < 2) fail.push('E: notizia dell\'attacco in ' + nAtk + ' forme');
if (V.news.some(t => /\b1 gol subiti/.test(t)) || !V.news.some(t => /\b1 gol subito\b/.test(t))) fail.push('E: «1 gol subito» ' + JSON.stringify(V.news.filter(t => /subit/.test(t)).slice(0, 2)));
if (!V.news.some(t => /(Ferri non segna in campionato da 4 partite|Digiuno per Ferri: 4 partite|4 gare a secco in campionato per Ferri)/.test(t))) fail.push('E: notizia del digiuno assente');
if (R.news.some(t => /Ferri/.test(t)) || new Set(R.news.filter(t => /attacco/.test(t)).map(t => t.replace(/\d+/g, ''))).size > 1) fail.push('E rosso: devono tornare le notizie di prima');
if (new Set(R.sost).size !== 1 || /\b4 partite/.test(R.sost[0])) fail.push('A rosso: deve tornare la frase di prima, uguale');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE testi-2427');
