#!/usr/bin/env node
/* [giro 1391 · PO-1618, coordinatore 22/12 «testi contro fatti: dialoghi con agente, mister e presidente»]
   GUARDIANO: IL PRESIDENTE GIUDICA LA CLASSIFICA CONTRO L'OBIETTIVO DICHIARATO. seasonObjectives e' un elenco ({type:"standing",
   target:N} = «Finisci nei primi N»); le voci di club (src/18 clubVoices) e il cambio di clima (src/17 deriveStances) leggevano un
   inesistente .position e confrontavano con la meta' classifica («5° con un obiettivo da 9°» in un club da primi 3).
   Carriera vera (gestori veri, club di prestigio 86 → «Finisci nei primi 3»), sei settimane, poi sullo stato vero:
   (A) objPos1391 = 3 (l'obiettivo della carriera);
   (B) eroe 5° alla settimana 8: il presidente non e' «contento» (d = 3-5 = -2 → neutro);
   (C) eroe 8° (obiettivo mancato di 5 posti): «freddo» (prima: 9-8 = +1, neutro);
   (D) rosso window.__CPM_NO_G1391: objPos torna 9 e al 5° il presidente e' «contento» (deve uscire rosso). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'inter', n: 'FC Nerazzurri', a: 'NER', p: 86, c: '#1e3a8a', c2: '#111827', nat: '🇮🇹', lg: 'Lega A' };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript((CLUB) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 78);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Voce Vera', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 78, position: 'ATT', tutorialDone: true, popularity: 40,
    club: CLUB, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); }, CLUB);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let i = 0; i < 6; i++) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
const misura = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot();
  const con = (posto) => { const st = (p.standings || []).map(t => ({ ...t })); const me = st.find(t => t.id === p.club.id); const altri = st.filter(t => t !== me);
    altri.forEach((t, i) => { t.pts = 100 - i * 3; }); me.pts = 100 - (posto - 1) * 3 + 1; if (posto > 1) altri[posto - 2].pts = me.pts + 1; return { ...p, week: 8, standings: st }; };
  const p5 = con(5), p1 = con(8); const pos = (q) => ordinaClassifica259(q.standings, (a, b) => (b.pts || 0) - (a.pts || 0)).findIndex(t => t.id === p.club.id) + 1;
  return { obj: (p.seasonObjectives || []).map(o => o.label), objPos: objPos1391(p, (p.standings || []).length), pos5: pos(p5), pres5: (deriveStances(p5) || {}).pres, pos1: pos(p1), pres1: (deriveStances(p1) || {}).pres }; });
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1391 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  if (!V.obj.includes('Finisci nei primi 3')) no(`obiettivi della carriera inattesi: ${V.obj.join(' · ')} (non giudicato)`);
  if (V.pos5 !== 5 || V.pos1 !== 8) no(`classifica di prova non costruita (5°→${V.pos5}, 8°→${V.pos1}): non giudicato`);
  if (V.objPos !== 3) no(`A: objPos ${V.objPos}, atteso 3`);
  if (V.pres5 === 'contento') no('B: al 5° con obiettivo primi 3 il presidente e\' «contento»');
  if (V.pres1 !== 'freddo') no(`C: all'8° il presidente e' «${V.pres1}», atteso freddo`);
  if (!(R.objPos === 9 && R.pres5 === 'contento')) no(`D rosso: atteso objPos 9 e «contento» al 5°, trovato ${R.objPos} / ${R.pres5}: il guardiano non separa`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1391: VERDE' : 'voci-1391: ROSSO'); process.exit(ok ? 0 : 1);
