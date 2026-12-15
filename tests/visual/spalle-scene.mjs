#!/usr/bin/env node
/* [giro spalle-scene · PO 14/12 «In tutte tutte le scene 3d sistema la proporzione delle spalle» · «Negli highlights eroe sono già ok»]
   GUARDIANO NON-gate, GLB ACCESO. Le scene in cui la regola unica delle spalle (src/12 _spalle146) non passava:
   parata sul pullman (tifosi lungo la via 2,07-2,16) e partita (guardalinee 1,96), contro 2,34-2,44 dei giocatori negli highlight.
   Misura OGNI corpo che il renderer disegna (spalle-scene-misura.mjs → __misura146) e pretende spalle/anche (Sj/Aj) dentro [2,30 · 2,65]
   (la fascia di spalle-146) su ogni corpo di ogni scena, con una copertura minima per scena (altrimenti «non giudicato» = rosso).
   Seconda parte (stesso giro): presentatori del gala' (scheletro Biped) e bambini dell'ingresso, con la fascia
   del loro corpo. Rosso: __CPM_NO_GSPALLE + __CPM_NO_GSPALLE2 (la regola torna a saltare tutte queste scene) → deve CADERE. Verde e rosso stampati per ultimi.
   Uso: node spalle-scene.mjs  (CPM_SOLO=verde|rosso) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { SCENE, misuraScena } = await import('./spalle-scene-misura.mjs');
const { startServer, launchBrowser } = await import('./lib/harness.mjs');
const FASCIA = [2.30, 2.65], COPERTURA = { parata: 60, partita: 12, gala: 4, ingresso: 30 };
/* presentatrice e bambini hanno la loro fascia (src/12 _SPALLE_DONNA/_SPALLE_BIMBO, minimo 2,07): qui [2,05 · 2,65]; nel gala' l'uomo resta
   nella fascia dei calciatori (almeno un corpo >= 2,30) */
const FASCIA_SC = { gala: [2.05, 2.65], ingresso: [2.05, 2.65] };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ko = [], per = {};
  for (const S of SCENE.filter(s => s[0] in COPERTURA)) {
    const R = await misuraScena(b, port, S, { w: rosso ? Object.fromEntries(rosso.map(k => [k, 1])) : {} }); const L = R.corpi;
    if (R.errore) ko.push(`non giudicato: ${R.scena} — ${R.errore}`);
    if (L.length < COPERTURA[R.scena]) ko.push(`non giudicato: ${R.scena} — ${L.length} campioni di corpo su ${COPERTURA[R.scena]}`);
    const F = FASCIA_SC[R.scena] || FASCIA, fuori = L.filter(x => !(x.SjAj >= F[0] && x.SjAj <= F[1]));
    if (R.scena === 'gala' && !L.some(x => x.SjAj >= FASCIA[0])) ko.push('gala: il presentatore non e\' nella fascia dei calciatori');
    if (fuori.length) ko.push(`${R.scena}: spalle/anche fuori da [${F}] su ${fuori.length}/${L.length} campioni: ` + [...new Set(fuori.map(x => `${x.ruolo || x.nome || '?'} ${x.SjAj}`))].slice(0, 5).join(' · '));
    const v = L.map(x => x.SjAj); per[R.scena] = v.length ? [+Math.min(...v).toFixed(3), +Math.max(...v).toFixed(3), L.length] : null;
  }
  return { ok: !ko.length, ko, per };
}
const SOLO = process.env.CPM_SOLO; const out = {};
if (SOLO !== 'rosso') out.verde = await braccio(null);
if (SOLO !== 'verde') out.rosso = await braccio(['__CPM_NO_GSPALLE', '__CPM_NO_GSPALLE2']);
await b.close(); srv.close();
let esce = 0;
if (out.verde) { console.log('VERDE', out.verde.ok ? 'OK' : 'ROSSO', JSON.stringify(out.verde.per)); out.verde.ko.forEach(k => console.log('  ' + k)); if (!out.verde.ok) esce = 1; }
if (out.rosso) { console.log('ROSSO __CPM_NO_GSPALLE + __CPM_NO_GSPALLE2', out.rosso.ok ? 'NON CADE (il guardiano non vede il difetto)' : 'CADE come deve', JSON.stringify(out.rosso.per)); out.rosso.ko.slice(0, 4).forEach(k => console.log('  ' + k)); if (out.rosso.ok) esce = 1; }
process.exit(esce);
