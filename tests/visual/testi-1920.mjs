#!/usr/bin/env node
/* [giri 1916b, 1920-1922] GUARDIANO testi-1920 — la riserva «ad esempio» e le parole del giorno dopo contro i fatti della gara.
   (1920) fiducia 99 e ruolo riserva (carriera vera, 3 stagioni a Torino Athletic): il cambio di clima e la voce in Home dicevano «Ti ha
          promosso a ESEMPIO in sala video». Fiducia e ruolo non cambiano: la frase per chi parte dalla panchina dice il vero.
   (1916b) il cambio di clima della curva conta i trofei del club come la scheda Club (scelta di Antonio 24/12).
   (1921) nota tattica dei giornali: niente «Blocco difensivo impeccabile» con un gol subito, niente «partita tatticamente chiusa» su un
          pari con gol; «categoria superiore» tolto (stessa lega).
   (1922) «Filtrante per COSTA» fra i momenti chiave: il nome del ricevente arriva in maiuscolo dal 3D (frase nel codice).
   Rossi window.__CPM_NO_G1916 / __CPM_NO_G1920..1922. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const AR = JSON.parse(fs.readFileSync(new URL('./fixtures/argentina-s5-1868.json', import.meta.url)));
const S15 = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
const S18 = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) { for (const n of [1916, 1920, 1921, 1922]) window['__CPM_NO_G' + n] = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [AR, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && !!window.__CPM_ONDA7, null, { timeout: 30000 }); await sleep(900);
  const x = await page.evaluate((P) => { const O = window.__CPM_ONDA7; const cid = P.club.id || P.club.n;
    const base = { ...P, coachTrust: 99 }; const cur = O.deriveStances(base);
    const seen = { cid, pres: cur.pres, mister: 'neutro', curva: cur.curva };
    const ris = O.stanceShift({ ...base, squadRole: 'riserva', stanceSeen: seen }); const tit = O.stanceShift({ ...base, squadRole: 'titolare', stanceSeen: seen });
    const curva = O.deriveStances(P).curva, cv = window.__CPM_CAREER.curva659(P);
    const pr = (hs, as, g) => JSON.stringify(generateLocalPressAnalysis({ won: hs > as, drew: hs === as, homeScore: hs, awayScore: as, opponent: 'FC Genova' }, { goals: g, assists: 0, rating: 6.8, name: 'Prova', club: 'FC Felsineo' }, { kickoffHour: 20 }));
    return { ris: ris && ris.t, tit: tit && tit.t, curva, scheda: cv && cv.st && cv.st.l, v21: pr(2, 1, 0), v10: pr(1, 0, 0), d11: pr(1, 1, 1), d00: pr(0, 0, 0) }; }, AR);
  await page.close(); return { ...x, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [k, o] of [['verde', V], ['rosso', R]]) console.log(k, JSON.stringify({ ris: o.ris, tit: o.tit, curva: o.curva, scheda: o.scheda }));
if (/ESEMPIO/.test(V.ris || '') || !/parte dalla panchina/.test(V.ris || '')) dif.push(`1920: riserva «${V.ris}»`);
if (!/ESEMPIO/.test(V.tit || '')) dif.push(`1920: titolare «${V.tit}»`);
if (!/ESEMPIO/.test(R.ris || '')) dif.push('rosso 1920: il guardiano non vede');
if (!/parte dalla panchina/.test(S18.slice(S18.indexOf('const clubVoices='), S18.indexOf('const clubVoices=') + 4000))) dif.push('1920: la voce del mister in Home torna a dire ESEMPIO a una riserva');
if (!(V.curva === 'idolo' && V.scheda === "L'idolo della Sud")) dif.push(`1916b: cambio di clima «${V.curva}» · scheda «${V.scheda}»`);
if (R.curva === 'idolo') dif.push('rosso 1916b: il guardiano non vede');
if (/Blocco difensivo impeccabile/.test(V.v21) || !/Blocco difensivo impeccabile/.test(V.v10)) dif.push('1921: nota tattica della vittoria col gol subito');
if (/tatticamente chiusa/.test(V.d11) || !/tatticamente chiusa/.test(V.d00)) dif.push('1921: nota tattica del pari con gol');
if (!/Blocco difensivo impeccabile/.test(R.v21)) dif.push('rosso 1921: il guardiano non vede');
if (!/piegata una squadra più forte sulla carta/.test(S15)) dif.push('1921: torna «categoria superiore» nella stessa lega');
if (!/__CPM_NO_G1922\)&&\/\^\[A-Z/.test(S15)) dif.push('1922: il filtrante torna col nome in maiuscolo');
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1920:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1920 (riserva in sala video, curva coi trofei nel cambio di clima, note tattiche dei giornali, nome del filtrante)'); process.exit(0);
