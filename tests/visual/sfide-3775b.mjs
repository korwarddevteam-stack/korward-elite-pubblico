#!/usr/bin/env node
/* [giro 3775, seconda parte · scelte di Antonio 29/12 «Riduci pure le sfide ma devono essere molto sensate, coerenti ed interessanti» + «Fai tu»]
   GUARDIANO sfide-3775b. La SCELTA offre 5 sfide (Campione in 5 anni · Bomber Puro 35 gol · Talento Puro OVR 85 · Centurione · Assist Machine 60);
   Fedele, Sempreverde e Scalata Rapida non si scelgono piu' ma restano nel gioco (un salvataggio che le ha le continua). Le soglie scendono
   soltanto: nessuna sfida aperta peggiora. «Non giudicato» = rosso. CPM_ROSSO3775BB=1 accende __CPM_NO_G3775BB (elenco e soglie di prima):
   ogni caso-difetto deve vederlo e i controlli restare verdi (uscita 1); altrimenti 2. Uso: node sfide-3775b.mjs ; CPM_ROSSO3775BB=1 node sfide-3775b.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO3775B === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G3775B = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 62);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Sfide', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 19, ovr: 62, position: 'ATT', tutorialDone: true,
    club: { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 72, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } }));
}, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1200);
const esiti = [];
const caso = (nome, giudicato, verde, msg, controllo) => { esiti.push({ nome, giudicato, verde, controllo }); console.log(`${nome}: ${!giudicato ? 'NON GIUDICATO' : verde ? 'verde' : 'ROSSO'} — ${msg}`); };
/* ---------- A ---------- */
const EL = ['Campione in 5 anni', 'Bomber Puro', 'Talento Puro', 'Centurione', 'Assist Machine'];
const scelta = await page.evaluate(() => sfideScelta3775().map(c => c.name));
caso('elenco della scelta', true, JSON.stringify(scelta) === JSON.stringify(EL), `trovato ${JSON.stringify(scelta)}`);
const ritirate = await page.evaluate(() => ['fedele', 'sempreverde', 'scalata_rapida'].map(id => { const c = CHALLENGES.find(x => x.id === id); return !!c && typeof c.check === 'function' && typeof c.fail === 'function'; }));
caso('le tre ritirate restano nel gioco (controllo)', true, ritirate.every(Boolean), JSON.stringify(ritirate), true);
const casi = [
  ['bomber: 35 gol = completata', 'bomber', { goals: 35 }, { check: true }],
  ['bomber: 34 gol non basta', 'bomber', { goals: 34 }, { check: false }, true],
  ['bomber: 50 gol vale ancora (controllo)', 'bomber', { goals: 50 }, { check: true }, true],
  ['talento: OVR 85 a 25 anni = completata', 'talento', { ovr: 85, age: 25 }, { check: true, fail: false }],
  ['talento: OVR 84 a 26 anni = persa', 'talento', { ovr: 84, age: 26 }, { check: false, fail: true }, true],
  ['talento: OVR 90 a 25 anni vale ancora (controllo)', 'talento', { ovr: 90, age: 25 }, { check: true }, true],
  ['talento: OVR 85 a 26 anni non vale (controllo)', 'talento', { ovr: 85, age: 26 }, { check: false }, true],
  ['assist: 60 in carriera = completata', 'assist_machine', { totalAssists: 60 }, { check: true }],
  ['assist: 59 non basta', 'assist_machine', { totalAssists: 59 }, { check: false }, true],
  ['assist: 75 vale ancora (controllo)', 'assist_machine', { totalAssists: 75 }, { check: true }, true],
];
for (const [nome, id, p, att, controllo] of casi) {
  const r = await page.evaluate(([id, p]) => { const c = CHALLENGES.find(x => x.id === id); return c ? { check: !!c.check(p), fail: !!c.fail(p) } : null; }, [id, p]);
  if (!r) { caso(nome, false, false, 'sfida non trovata'); continue; }
  caso(nome, true, Object.entries(att).every(([k, v]) => r[k] === v), `atteso ${JSON.stringify(att)} · trovato ${JSON.stringify(r)}`, controllo);
}
console.log('pageerror:', errors.length ? errors.join('|') : 0);
await b.close(); srv.close();
const ng = esiti.filter(e => !e.giudicato).length, rossi = esiti.filter(e => e.giudicato && !e.verde).length;
if (ROSSO) { /* col braccio rosso ogni caso-difetto DEVE essere rosso, e ogni caso di controllo (uguale nei due giochi) DEVE restare verde */
  const nonVisti = esiti.filter(e => e.giudicato && !e.controllo && e.verde).length, controlliRotti = esiti.filter(e => e.giudicato && e.controllo && !e.verde).length;
  console.log(ng ? '\n❓ ROSSO NON GIUDICATO' : nonVisti || controlliRotti ? `\n⚠️ ROSSO: ${nonVisti} difetti non visti, ${controlliRotti} controlli rotti` : '\n✅ ROSSO: ogni difetto visto, controlli verdi');
  process.exit(ng || nonVisti || controlliRotti ? 2 : 1); }
console.log(ng || rossi || errors.length ? '\n❌ SFIDE-3775B FAIL' : '\n✅ SFIDE-3775B OK'); process.exit(ng || rossi || errors.length ? 1 : 0);
