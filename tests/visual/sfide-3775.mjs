#!/usr/bin/env node
/* [giro 3775 · PO-4002] GUARDIANO sfide-3775: le «sfide di inizio carriera» fanno quello che dice il testo (regole di CHALLENGES, src/17).
   Parte A (regole, giocatori sintetici): La Scalata = titolo da PRO entro la stagione 5 (Primavera e stagione 6 non valgono; a fine stagione 5
   senza titolo e' fallita); Scalata Rapida = trofeo da PRO nelle prime 3 stagioni (Primavera non vale; a fine 3ª senza trofeo e' fallita, mai
   sospesa); Fedele = 5 stagioni compresa quella che si chiude. Parte B (barre nel Profilo): Talento e Sempreverde non partono da meta' barra.
   «Non giudicato» = rosso. CPM_ROSSO3775=1 accende __CPM_NO_G3775 (regole di prima): OGNI caso deve vedere il difetto (uscita 1); se un caso
   non lo vede l'uscita e' 2. Uso: node sfide-3775.mjs ; CPM_ROSSO3775=1 node sfide-3775.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO3775 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G3775 = 1;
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
const T = (season, extra) => Object.assign({ season, club: 'x', league: 'Lega A' }, extra || {});
const casi = [
  ['scalata: titolo della Primavera non vale', 'scalata', { proStatus: 'pro', u18Seasons: 2, season: 4, trophies: [T(2)] }, { check: false, fail: false }],
  ['scalata: titolo alla stagione 6 non vale e la sfida e\' persa', 'scalata', { proStatus: 'pro', u18Seasons: 1, season: 6, trophies: [T(6)] }, { check: false, fail: true }],
  ['@scalata: titolo da pro alla stagione 5 vale', 'scalata', { proStatus: 'pro', u18Seasons: 1, season: 5, trophies: [T(5)] }, { check: true }],
  ['scalata: fine stagione 5 senza titolo = persa (una coppa non basta)', 'scalata', { proStatus: 'pro', u18Seasons: 1, season: 5, trophies: [T(4, { type: 'cup' })] }, { check: false, fail: true }],
  ['rapida: trofeo da Primavera non vale', 'scalata_rapida', { proStatus: 'pro', u18Seasons: 1, season: 2, trophies: [T(1)] }, { check: false, fail: false }],
  ['rapida: primo trofeo alla 4ª da pro = persa, non sospesa', 'scalata_rapida', { proStatus: 'pro', u18Seasons: 0, season: 4, trophies: [T(4, { type: 'cup' })] }, { check: false, fail: true }],
  ['rapida: fine 3ª da pro senza trofeo = persa', 'scalata_rapida', { proStatus: 'pro', u18Seasons: 1, season: 4, trophies: [] }, { check: false, fail: true }],
  ['@rapida: trofeo alla 3ª da pro vale', 'scalata_rapida', { proStatus: 'pro', u18Seasons: 0, season: 3, trophies: [T(3, { type: 'cup' })] }, { check: true }],
  ['fedele: 4 stagioni chiuse + quella che si chiude = completata', 'fedele', { proStatus: 'pro', season: 5, club: { id: 'bol', n: 'FC Felsineo' }, fanLegend: [{ clubId: 'bol', seasons: 4 }] }, { check: true }],
  ['@fedele: 4 stagioni in un altro club non bastano', 'fedele', { proStatus: 'pro', season: 5, club: { id: 'bol', n: 'FC Felsineo' }, fanLegend: [{ clubId: 'inter', seasons: 4 }] }, { check: false }],
  ['@fedele: 3 stagioni chiuse non bastano', 'fedele', { proStatus: 'pro', season: 4, club: { id: 'bol', n: 'FC Felsineo' }, fanLegend: [{ clubId: 'bol', seasons: 3 }] }, { check: false }],
];
for (let [nome, id, p, att] of casi) {
  const controllo = nome[0] === '@'; if (controllo) nome = nome.slice(1);
  const r = await page.evaluate(([id, p]) => { const c = CHALLENGES.find(x => x.id === id); if (!c) return null; return { check: !!c.check(p), fail: !!c.fail(p) }; }, [id, p]);
  if (!r) { caso(nome, false, false, 'sfida non trovata'); continue; }
  const ok = Object.entries(att).every(([k, v]) => r[k] === v);
  caso(nome, true, ok, `atteso ${JSON.stringify(att)} · trovato ${JSON.stringify(r)}`, controllo);
}
/* ---------- B ---------- */
async function barra(sfida, extra) {
  await page.evaluate(([s, e]) => { window.__CPM_CAREER.patch({ challenge: { id: s, completed: false, failed: false }, ...e }); }, [sfida, extra]);
  await sleep(900); try { await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('profile'); }); } catch (e) {} await sleep(1500);
  const apri = async re => { await page.evaluate(re => { const h = [...document.querySelectorAll('button,summary,[role=button]')].filter(e => new RegExp(re).test(e.innerText || '')).sort((a, b) => (a.innerText || '').length - (b.innerText || '').length)[0]; if (h) h.click(); }, re.source); await sleep(900); };
  if (!/Progresso/.test(await page.evaluate(() => document.body.innerText))) await apri(/^PREMI E TRAGUARDI/i);
  if (!/Progresso/.test(await page.evaluate(() => document.body.innerText))) await apri(/Modalità Sfida|La tua sfida/);
  return await page.evaluate(() => {
    const el = [...document.querySelectorAll('div')].filter(d => /Progresso/.test(d.innerText || '') && (d.innerText || '').length < 80).pop();
    if (!el) return null; const barra = el.parentElement && el.parentElement.querySelector('div[style*="width"]');
    return { testo: el.innerText.replace(/\s+/g, ' '), larghezza: barra ? barra.style.width : null };
  });
}
for (const [sfida, extra, voce] of [['talento', { ovr: 62, age: 19 }, /OVR 62 su 85/], ['sempreverde', { age: 18, ovr: 62 }, /18 anni su 34/]]) {
  const r = await barra(sfida, extra);
  if (!r) { caso('barra ' + sfida, false, false, 'barra non trovata nel Profilo'); continue; }
  const w = parseFloat(r.larghezza); const ok = voce.test(r.testo) && w < 40;
  caso('barra ' + sfida, true, ok, `${r.testo} · larghezza ${r.larghezza} (atteso testo nuovo e meno del 40%)`);
}
console.log('pageerror:', errors.length ? errors.join('|') : 0);
await b.close(); srv.close();
const ng = esiti.filter(e => !e.giudicato).length, rossi = esiti.filter(e => e.giudicato && !e.verde).length;
if (ROSSO) { /* col braccio rosso ogni caso-difetto DEVE essere rosso, e ogni caso di controllo (uguale nei due giochi) DEVE restare verde */
  const nonVisti = esiti.filter(e => e.giudicato && !e.controllo && e.verde).length, controlliRotti = esiti.filter(e => e.giudicato && e.controllo && !e.verde).length;
  console.log(ng ? '\n❓ ROSSO NON GIUDICATO' : nonVisti || controlliRotti ? `\n⚠️ ROSSO: ${nonVisti} difetti non visti, ${controlliRotti} controlli rotti` : '\n✅ ROSSO: ogni difetto visto, controlli verdi');
  process.exit(ng || nonVisti || controlliRotti ? 2 : 1); }
console.log(ng || rossi || errors.length ? '\n❌ SFIDE-3775 FAIL' : '\n✅ SFIDE-3775 OK'); process.exit(ng || rossi || errors.length ? 1 : 0);
