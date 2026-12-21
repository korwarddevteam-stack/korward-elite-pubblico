#!/usr/bin/env node
/* [PO-416 · idea approvata da Antonio 21/12 09:01 sul questionario: «Sì, falla»] GUARDIANO DELLA GERARCHIA DEI TIRATORI.
   Rosso del giro: window.__CPM_NO_G416. La logica pura (primo compagno invariato, scalata monotona, patto, Nazionale, motore sul dischetto)
   la giudica test/logic/rigoristi-416.test.mjs; qui il gioco vero:
   A · SCHEDA CLUB a 412x915 (fisarmoniche aperte): riquadro «Tiratori» con la gerarchia (1° e 2° rigorista, punizioni) uguale a
       gerarchia416 della pagina, nomi diversi fra 1° e 2°, la riga dell'eroe, nessuno scorrimento orizzontale; il campione (tiro 92, voti 7,7)
       legge «Tu» al primo posto. ROSSO: niente gerarchia nel riquadro.
   B · EQUILIBRIO su TUTTI i club pro del gioco (rose vere, generateTeamRoster): l'eroe appena arrivato e' primo rigorista in pochi club
       (<= 10%), il campione nella grande maggioranza (>= 70%), l'eroe medio in mezzo. Il gioco non regala i rigori e non li nega a chi li
       merita. ROSSO: nessuna gerarchia (non giudicato = rosso).
   C · PARTITA VERA (sonda-rigore-139, S12 col campione ovr 93, senza patto, rigore provocato al 30'): il rigore e' una scena dell'eroe.
       ROSSO: lo calcia il compagno designato.
   CPM_FOTO=<prefisso> salva le foto a 412 px. «Non giudicato» = rosso. Verde e rosso stampati per ultimi.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node rigoristi-416.mjs   (~5-6 minuti: le due partite vere girano in parallelo alle altre parti) */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { salva, apri } from './misura-199.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const esiti = []; let tutto = true; const giudica = (c, m) => { esiti.push(`${c ? '✅' : '❌'} ${m}`); tutto = tutto && !!c; };
/* C · PARTITA VERA (sonda-rigore-139, salvataggio S12 col campione ovr 93, senza premio del patto, rigore provocato al 30'): l'eroe e' primo
   nella gerarchia e il rigore e' SUO (scena dell'eroe, nessuna scena di un compagno). ROSSO (CPM_NO416): lo calcia il compagno designato. */
const OUT = process.env.CPM_TMP || '/tmp';
const gioca = (nome, env) => new Promise((fine) => { const f = `${OUT}/rigoristi-416-${nome}.json`; try { fs.unlinkSync(f); } catch (e) {}
  const p = spawn('node', ['sonda-rigore-139.mjs'], { env: { ...process.env, CPM_NOMI: 'r416-c', CPM_SEMI: '12', CPM_PROD: '1', CPM_SENZA_PREMIO: '1', CPM_PROVOCA: '30', CPM_OUT: f, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  p.stdout.on('data', () => {}); p.stderr.on('data', () => {});
  p.on('close', () => { let J = null; try { J = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {} fine({ nome, J }); }); });
const pC = Promise.all([gioca('verde', {}), gioca('rosso', { CPM_NO416: '1' })]);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const voti = (v) => Array.from({ length: 8 }, (_, k) => ({ season: 3, week: 20 + k, opponent: 'X', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: v }));
const CAMPIONE = { stats: { 'velocità': 85, tecnica: 90, fisico: 80, 'mentalità': 88, tiro: 92, passaggio: 82, dribbling: 86, posizionamento: 88 }, ovr: 88, form: 86, coachTrust: 90, matchHistory: voti(7.7) };
async function club(rosso, campione, nome) {
  const a = await apri(b, port, salva({ position: 'Centravanti', ...(campione ? CAMPIONE : {}) }), ['__CPM_FIS_APERTE', ...(rosso ? ['__CPM_NO_G416'] : [])], 412, 915);
  try {
    await a.page.evaluate(() => window.__CPM_CAREER.goTab('club')); await sleep(1300);
    const el = await a.page.$('[data-cpm="tiratori"]');
    if (el) { await el.scrollIntoViewIfNeeded(); await a.page.evaluate(() => window.scrollBy(0, -120)); await sleep(400); }
    if (process.env.CPM_FOTO) await a.page.screenshot({ path: `${process.env.CPM_FOTO}-${nome}.png` });
    return await a.page.evaluate(() => {
      const P = window.__CPM_CAREER.snapshot();
      const xi = generateTeamRoster(P.club, P.season || 1).slice(0, 11).map((r, i) => i === 10 ? { ...r, name: P.name, role: P.position || r.role } : r);
      const G = window.__CPM_G416 ? window.__CPM_G416.gerarchia(P, 'career', xi) : null;
      const t = (k) => { const e = document.querySelector(`[data-cpm="${k}"]`); return e ? e.textContent : null; };
      const box = document.querySelector('[data-cpm="tiratori"]');
      const nm = (v) => v ? (v.eroe ? 'Tu' : v.nome) : null;
      return { g416: !!(box && box.getAttribute('data-g416')), r1: t('tiratore-rigori'), r2: t('tiratore-rigori-2'), pu: t('tiratore-punizioni'), eroe: t('tiratori-eroe416'),
        atteso: G ? { r1: nm(G.rig[0]), r2: nm(G.rig[1]), pu: nm(G.pun[0]), eroeRig: G.eroeRig, eroePun: G.eroePun } : null,
        sw: document.scrollingElement.scrollWidth, iw: window.innerWidth, errori: 0 };
    }).then(r => ({ ...r, errori: a.errors.length }));
  } finally { await a.page.close(); }
}
try {
  const V = await club(false, false, 'dopo'), C = await club(false, true, 'campione'), R = await club(true, false, 'prima');
  console.log('A verde ' + JSON.stringify(V)); console.log('A campione ' + JSON.stringify(C)); console.log('A rosso ' + JSON.stringify(R));
  const ok = (q) => q.g416 && q.atteso && q.r1 === q.atteso.r1 && q.r2 === q.atteso.r2 && q.pu === q.atteso.pu && q.r1 !== q.r2 && !!q.eroe && q.sw <= q.iw && q.errori === 0;
  giudica(ok(V) && V.r1 !== 'Tu', `A Club a 412 px: rigori 1° «${V.r1}» 2° «${V.r2}» · punizioni «${V.pu}» · «${V.eroe}» · pagina ${V.sw}/${V.iw} px`);
  giudica(ok(C) && C.r1 === 'Tu', `A campione: rigori 1° «${C.r1}» 2° «${C.r2}» · punizioni «${C.pu}» · «${C.eroe}»`);
  giudica(!R.g416 && !R.r2, `A rosso __CPM_NO_G416: gerarchia nel riquadro ${R.g416} · secondo rigorista ${R.r2 == null ? 'assente' : R.r2}`);
} catch (e) { giudica(false, 'A errore: ' + e.message); }
async function equilibrio(rosso) {
  const a = await apri(b, port, salva({ position: 'Centravanti' }), rosso ? ['__CPM_NO_G416'] : [], 412, 915);
  try {
    return await a.page.evaluate((v8) => {
      const F = window.__CPM_G416; if (!F) return null;
      const prof = {
        nuovo: { tiro: 66, ment: 60, voto: null, fid: 60, forma: 70 },
        medio: { tiro: 84, ment: 76, voto: 7.1, fid: 75, forma: 78 },
        campione: { tiro: 90, ment: 84, voto: 7.5, fid: 85, forma: 84 } };
      const club = (CLUBS || []).filter(c => c && c.id && !c.isU18);
      const out = {};
      for (const [k, s] of Object.entries(prof)) {
        let primo = 0, primoPun = 0, n = 0; const pos = {};
        for (const c of club) {
          const P = { name: 'Eroe Guardiano', position: 'Centravanti', club: c, season: 3, stats: { tiro: s.tiro, 'mentalità': s.ment, tecnica: s.tiro }, coachTrust: s.fid, form: s.forma,
            matchHistory: s.voto == null ? [] : v8.map(() => ({ rating: s.voto })) };
          const xi = generateTeamRoster(c, 3).slice(0, 11);
          const G = F.gerarchia(P, 'career', xi); if (!G) continue;
          n++; if (G.eroeRig === 1) primo++; if (G.eroePun === 1) primoPun++; pos[G.eroeRig] = (pos[G.eroeRig] | 0) + 1;
        }
        out[k] = { club: n, primoRig: n ? +(100 * primo / n).toFixed(1) : null, primoPun: n ? +(100 * primoPun / n).toFixed(1) : null, posti: pos };
      }
      return out;
    }, Array.from({ length: 8 }));
  } finally { await a.page.close(); }
}
try {
  const V = await equilibrio(false), R = await equilibrio(true);
  console.log('B verde ' + JSON.stringify(V)); console.log('B rosso ' + JSON.stringify(R));
  giudica(V && V.nuovo.club >= 50 && V.nuovo.primoRig <= 10 && V.campione.primoRig >= 70 && V.medio.primoRig > V.nuovo.primoRig && V.medio.primoRig < V.campione.primoRig,
    `B equilibrio su ${V ? V.nuovo.club : 0} club: primo rigorista nuovo ${V && V.nuovo.primoRig}% · medio ${V && V.medio.primoRig}% · campione ${V && V.campione.primoRig}% (punizioni ${V && V.nuovo.primoPun}/${V && V.medio.primoPun}/${V && V.campione.primoPun}%)`);
  giudica(R && R.nuovo.club === 0 && R.campione.club === 0, `B rosso __CPM_NO_G416: club con la gerarchia ${R ? R.campione.club : 'pagina senza gancio'}`);
} catch (e) { giudica(false, 'B errore: ' + e.message); }
const leggi = (r) => { const x = r.J && r.J.res && r.J.res[0]; if (!x || !(x.fine === 'ended' || x.fine === 'ceremony')) return null; const P = x.pen || [];
  const prov = P.find(e => e.t === 'provocato');
  let occ = -99, scene = 0; for (const e of P) { if (e.t === 'occasione_eroe') occ = e.min; if (e.t === 'piazzato_giocato' && e.min - occ <= 6 && e.min >= 30 && e.min <= 40) scene++; }
  const comp = (x.rig249 || []).filter(c => c.min >= 30 && c.min <= 40);
  return { prov: prov ? prov.fermo : null, min: prov ? prov.min : null, rig257: x.rig257, comp: comp.map(c => c.min + "' " + c.nome + ' ' + c.esito), scene, errs: x.errs }; };
try {
  const [cv, cr] = await pC; const CV = leggi(cv), CR = leggi(cr);
  console.log('C verde ' + JSON.stringify(CV)); console.log('C rosso ' + JSON.stringify(CR));
  giudica(!!CV && CV.errs === 0 && CV.rig257 && CV.rig257.eroe && CV.rig257.g416 && CV.prov === 'pen:21' && CV.scene >= 1 && CV.comp.length === 0,
    `C partita vera, campione primo in gerarchia, senza patto: ${CV ? `al ${CV.min}' dischetto ${CV.prov} (rig ${JSON.stringify(CV.rig257)}) · scene dell'eroe ${CV.scene} · scene del compagno ${CV.comp.join(' | ') || '0'}` : 'NON GIUDICATO (partita non finita)'}`);
  giudica(!!CR && CR.prov !== 'pen:21' && CR.comp.length >= 1 && CR.scene === 0,
    `C rosso __CPM_NO_G416: ${CR ? `al ${CR.min}' dischetto ${CR.prov} · scene del compagno ${CR.comp.join(' | ') || '0'} · scene dell'eroe ${CR.scene}` : 'NON GIUDICATO'}`);
} catch (e) { giudica(false, 'C errore: ' + e.message); }
await b.close(); srv.close();
for (const e of esiti) console.log(e);
console.log(tutto ? '✅ rigoristi-416 verde (e il rosso si vede)' : '❌ rigoristi-416 rosso');
process.exit(tutto ? 0 : 1);
