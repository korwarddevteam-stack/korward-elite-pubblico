#!/usr/bin/env node
/* [giro 1516] GUARDIANO salvataggi-1516 — chi aggiorna l'app non perde niente.
   Riapre col gioco di oggi i salvataggi VERI scritti da versioni vecchie (fixtures/vecchi-1516, fatti da fabbrica-vecchi-1516.mjs
   con l'HTML di quella versione ricostruito dalla storia del repo: 7.999.278, .287, .441, .478) in sei momenti di carriera:
   inizio, stagione avanzata, Nazionale, svincolato, ritiro, figlio. Per ognuno:
   - la pagina monta senza errori e senza «undefined»/«NaN» nel testo;
   - carriera in corso: i numeri dell'eroe ci sono e stanno nei limiti (eta', stagione, settimana, OVR, morale, forma, fatica,
     fiducia, popolarita', valore, conto, statistiche, stipendio) e sei passi della settimana coi gestori veri vanno avanti;
   - ritiro: la Home dice «Carriera conclusa» e l'albo delle leggende c'e'; figlio: la creazione riparte e il padre resta nell'albo.
   Poi i SALVATAGGI ROVINATI (troncato, giocatore vuoto, numeri non numeri, club mancante, slot attivo che punta al vuoto):
   l'app deve aprirsi sulla Home, mai restare sulla rotella o bianca.
   Rosso __CPM_NO_G1516: la migrazione dei salvataggi (migratePlayer) non gira; il guardiano deve accorgersene.
   «Non giudicato» (fixture mancanti, pagina che non risponde) = rosso. Uso: cd tests/visual && node salvataggi-1516.mjs */
import fs from 'node:fs'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } = await import('./lib/harness.mjs');
const DIR = path.join(ROOT, 'tests/visual/fixtures/vecchi-1516');
const FIX = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort() : [];
const PARTE = process.env.CPM_PARTE || 'tutto';
const srv = await startServer(process.env.CPM_RADICE || ROOT);/* CPM_RADICE: un'altra cartella del gioco (es. l'ultima main) */ const port = srv.address().port; const browser = await launchBrowser();

const LIMITI = { age: [14, 45], season: [1, 40], week: [1, 39], ovr: [30, 99], morale: [0, 100], form: [0, 100], fatigue: [0, 100], coachTrust: [0, 100],
  popularity: [0, 100], value: [0, 400], bankBalance: [-5e6, 5e9] };
function controllaEroe(p) {
  const mali = [];
  if (!p || typeof p !== 'object') return ['giocatore assente'];
  for (const [k, [a, b]] of Object.entries(LIMITI)) { const v = p[k]; if (v == null) { if (k !== 'bankBalance') mali.push(k + ' mancante'); continue; }
    if (typeof v !== 'number' || !Number.isFinite(v)) mali.push(`${k}=${JSON.stringify(v)}`); else if (v < a || v > b) mali.push(`${k}=${v} fuori [${a},${b}]`); }
  const st = p.stats || {}; const ks = Object.keys(st); if (ks.length < 8) mali.push('statistiche ' + ks.length + '/8');
  for (const k of ks) if (typeof st[k] !== 'number' || !Number.isFinite(st[k]) || st[k] < 1 || st[k] > 99) mali.push(`stat ${k}=${st[k]}`);
  if (!p.name) mali.push('nome mancante'); if (!p.club || !p.club.n) mali.push('club mancante');
  if (p.proStatus === 'pro' && p.contract && p.contract.wage != null && !(Number.isFinite(+p.contract.wage) && +p.contract.wage >= 0)) mali.push('stipendio ' + p.contract.wage);
  for (const k of ['calendar', 'standings']) if (!Array.isArray(p[k])) mali.push(k + ' non lista');
  return mali;
}
async function pagina(ls, rosso, url = '?cpmtest=1') {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ ls, rosso }) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (rosso) { window.__CPM_NO_G1516 = 1; window.__CPM_NO_G1516B = 1; }
    if (!sessionStorage.getItem('s1516')) { sessionStorage.setItem('s1516', '1'); localStorage.clear(); for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v); } }, { ls, rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${url}`, { waitUntil: 'load', timeout: 120000 });
  let monta = true; try { await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0 && (r.innerText || '').trim().length > 20; }, null, { timeout: 60000 }); } catch (e) { monta = false; }
  await sleep(2500);
  return { ctx, page, err, monta };
}
const testo = (page) => page.evaluate(() => (document.getElementById('root') || document.body).innerText || '');
const brutto = (t) => { const m = t.match(/\bundefined\b|\bNaN\b|\[object Object\]/g); return m ? [...new Set(m)] : []; };

async function giudicaFixture(f, rosso) {
  const j = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); const mali = [];
  const { ctx, page, err, monta } = await pagina(j.localStorage, rosso);
  if (!monta) mali.push('la pagina non monta');
  const ritirato = /ritiro|figlio/.test(j.momento);
  let passi = 0, sett0 = null, sett1 = null, eroe = null;
  if (monta && !ritirato) {
    try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) { mali.push('niente «Continua» sulla Home'); }
    try { await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); } catch (e) { mali.push('la carriera non si apre'); }
    await sleep(1200);
    const snap = () => page.evaluate(() => { try { return window.__CPM_CAREER.snapshot(); } catch (e) { return null; } });
    eroe = await snap(); mali.push(...controllaEroe(eroe).map(x => 'apertura: ' + x)); sett0 = eroe && `${eroe.season}.${eroe.week}`;
    const t0 = await testo(page); mali.push(...brutto(t0).map(x => 'testo in carriera: ' + x));
    for (let i = 0; i < 6; i++) { const r = await page.evaluate(() => { try { return window.__CPM_CAREER.step(); } catch (e) { return 'error:' + e.message; } });
      if (String(r).startsWith('error')) { mali.push('passo ' + i + ': ' + String(r).slice(0, 80)); break; } passi++;
      await sleep(300); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(150);
      if (r === 'seasonEnd') { await page.evaluate(() => { try { window.__CPM_CAREER.startNewSeason(); } catch (e) {} }); await sleep(1200); } }
    const e1 = await snap(); mali.push(...controllaEroe(e1).map(x => 'dopo 6 passi: ' + x)); sett1 = e1 && `${e1.season}.${e1.week}`;
    if (sett0 && sett1 && sett0 === sett1) mali.push('la settimana non avanza (' + sett0 + ')');
    const t1 = await testo(page); mali.push(...brutto(t1).map(x => 'testo dopo i passi: ' + x));
  } else if (monta) {
    const t = await testo(page); mali.push(...brutto(t).map(x => 'testo: ' + x));
    if (j.momento === 'ritiro' && !/Carriera conclusa|Rivivi la carriera|tuo figlio/i.test(t)) mali.push('la Home non dice che la carriera e\' finita');
    const leg = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-leggende') || '[]'); } catch (e) { return null; } });
    if (!Array.isArray(leg) || !leg.length) mali.push('albo delle leggende perso');
    if (j.momento === 'figlio' && !/provino|Provino|offert|Crea|figlio|Continua|Carriera conclusa/i.test(t)) mali.push('la carriera del figlio non riparte');
  }
  mali.push(...err.map(e => 'errore pagina: ' + e));
  await ctx.close();
  return { f, momento: j.momento, versione: j.versione, mali, passi, sett0, sett1 };
}

/* salvataggi rovinati: costruiti da un salvataggio vero */
function rovinati() {
  const src = FIX.find(f => /avanzata/.test(f)); if (!src) return [];
  const ls = JSON.parse(fs.readFileSync(path.join(DIR, src), 'utf8')).localStorage; const raw = ls['cpm-v3']; const s = JSON.parse(raw);
  const conP = (fx) => JSON.stringify({ ...s, player: fx(JSON.parse(JSON.stringify(s.player))) });
  return [
    ['troncato', { 'cpm-v3': raw.slice(0, Math.floor(raw.length / 2)), 'cpm-intro-seen': '1' }],
    ['giocatore nullo', { 'cpm-v3': JSON.stringify({ ...s, player: null }), 'cpm-intro-seen': '1' }],
    ['numeri come testo', { 'cpm-v3': conP(p => ({ ...p, morale: 'NaN', ovr: null, stats: { ...p.stats, tiro: 'abc' }, week: '12' })), 'cpm-intro-seen': '1' }],
    ['club mancante', { 'cpm-v3': conP(p => ({ ...p, club: null, calendar: null, standings: 'x' })), 'cpm-intro-seen': '1' }],
    ['slot attivo vuoto', { 'cpm-active': '2', 'cpm-v3': raw, 'cpm-intro-seen': '1' }],
    ['non JSON', { 'cpm-v3': '<<<rotto>>>', 'cpm-v3-s2': '{"player":', 'cpm-intro-seen': '1' }],
  ];
}
async function giudicaRovinato([nome, ls], rosso) {
  const mali = []; const { ctx, page, err, monta } = await pagina(ls, rosso, '');
  if (!monta) mali.push('l\'app resta bianca o sulla rotella');
  const t = monta ? await testo(page) : ''; const rot = await page.evaluate(() => { const l = document.getElementById('ld'); return !!(l && l.offsetParent !== null && getComputedStyle(l).display !== 'none'); }).catch(() => false);
  if (rot) mali.push('rotella ancora visibile');
  if (monta && !/Nuova carriera|Continua|CONTINUA|Inizia|carriera/i.test(t)) mali.push('nessuna Home: ' + t.slice(0, 60).replace(/\s+/g, ' '));
  /* se la carriera si apre, i numeri devono essere sani */
  try { const c = page.getByText('CONTINUA', { exact: false }).first(); if (await c.count()) { await c.click({ timeout: 4000 }); await sleep(2500);
      const p = await page.evaluate(() => window.__CPM_CAREER ? window.__CPM_CAREER.snapshot() : null).catch(() => null);
      const t2 = await testo(page); mali.push(...brutto(t2).map(x => 'testo: ' + x));
      if (p && typeof p === 'object') mali.push(...controllaEroe(p).map(x => 'eroe: ' + x)); } } catch (e) {}
  mali.push(...err.map(e => 'errore pagina: ' + e));
  await ctx.close(); return { f: 'rovinato · ' + nome, mali };
}

async function braccio(rosso) {
  const esiti = [];
  for (const f of FIX) esiti.push(await giudicaFixture(f, rosso));
  if (!rosso) for (const r of rovinati()) esiti.push(await giudicaRovinato(r, rosso));
  return esiti;
}
const out = {};
if (FIX.length < 20) { console.log(`NON GIUDICATO: ${FIX.length} salvataggi vecchi trovati (servono almeno 20)`); process.exit(1); }
if (PARTE !== 'rosso') out.verde = await braccio(false);
if (PARTE !== 'verde') out.rosso = await braccio(true);
await browser.close(); srv.close();
let ok = true;
if (out.verde) { const brutti = out.verde.filter(e => e.mali.length);
  for (const e of out.verde) console.log(`${e.mali.length ? '✗' : '✓'} ${e.f}${e.passi != null ? ` · ${e.sett0}→${e.sett1}` : ''}${e.mali.length ? ' · ' + e.mali.slice(0, 4).join(' | ') : ''}`);
  console.log(`braccio verde: ${out.verde.length - brutti.length}/${out.verde.length} senza difetti`); if (brutti.length) ok = false; }
if (out.rosso) { const brutti = out.rosso.filter(e => e.mali.length);
  console.log(`braccio rosso (__CPM_NO_G1516, niente migrazione): ${brutti.length}/${out.rosso.length} salvataggi con difetti`);
  for (const e of brutti.slice(0, 6)) console.log('  ✗', e.f, '·', e.mali.slice(0, 3).join(' | '));
  if (!brutti.length) { ok = false; console.log('  il rosso non trova niente: guardiano cieco'); } }
console.log(ok ? 'salvataggi-1516 VERDE' : 'salvataggi-1516 ROSSO');
process.exit(ok ? 0 : 1);
