#!/usr/bin/env node
/* GUARDIANO ferma-salto — `npm run ferma-salto`. Antonio 15/12: «Non c'e' modo di bloccare il vai al prossimo momento.»
   Il «Ferma» della Home sta dentro la card: sotto una scena 3D non si raggiunge. Ora, mentre la corsa e' viva, c'e' un tasto FISSO
   (data-cpm=salta163-ferma-tasto, z 10060) sopra ogni scena. Due prove (professionista sintetico, corpi spenti):
     A · senza scena: corsa avviata, il tasto fisso NON c'e' (niente doppione) e il «Ferma» della card ferma, tocco vero (mouse) -> la corsa finisce con motivo «fermato da te» entro 6 s.
     B · con una tela fissa a schermo intero (z 10001, come le scene di src/16): il punto del tasto cade SUL tasto (elementFromPoint),
         il tocco vero lo ferma, e la tela e' ancora li' (la scena non e' stata toccata).
   Rosso: CPM_ROSSO=1 arma __CPM_NO_GFERMA -> il tasto fisso non esiste: B deve cadere. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const base = (extra) => ({ phase: 'career', player: Object.assign({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: +(process.env.CPM_W || 6)/* [giro 3031] alla settimana 12 oggi cade una partita chiave: il salto e' in pausa e la corsa non parte */, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } }, extra || {}) });
async function apri(b, port, save) {
  const w = { __CPM_GLB: false, __CPM_AUTOGRAFI883: 1, ...(ROSSO ? { __CPM_NO_GFERMA: 1 } : {}) };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  return { ctx, page, err };
}
/* settimana corrente + stato della corsa + ultima fermata */
const stato = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const s = document.querySelector('[data-cpm="salta163"]');
  return { w: p.week, s: p.season, corsa: s ? s.getAttribute('data-salta163') : null, stop: (window.__CPM_SALTA153 || []).slice(-1)[0] || null,
    scena: !!document.querySelector('[data-cpm=autografi883]'), pausa: window.__CPM_PAUSA3D ? { ...window.__CPM_PAUSA3D } : null }; });
/* avvio della corsa dal tasto vero (click da script: sotto una scena il tasto e' coperto) */
const avvia = async page => page.evaluate(async () => { const z = ms => new Promise(r => setTimeout(r, ms));
  const t = document.querySelector('[data-cpm="salta163-tasto"]'); if (!t || t.disabled) return 'tasto ' + (t ? 'spento' : 'assente');
  t.click(); for (let i = 0; i < 200; i++)/* [giro 3031] 20 s: a banco carico la conferma arriva dopo i 3 s di prima */ { await z(100); const v = document.querySelector('[data-cpm="salta163-vai"]'); if (v) { v.click(); return 'ok'; } } return 'conferma assente'; });
const nStop = page => page.evaluate(() => (window.__CPM_SALTA153 || []).length);
/* ripresa = la settimana avanza, oppure la corsa fa di nuovo un passo e si ferma per un motivo suo (partita chiave, mercato...):
   una fermata registrata DOPO la scena con passi > 0 e' la prova che i passi sono ripartiti. Non vale «nessun progresso». */
const ripresa = (a, b, n0, n1) => (b.w !== a.w || b.s !== a.s) || (n1 > n0 && b.stop && b.stop.passi > 0 && !/nessun progresso|errore/.test(b.stop.motivo) && b.pausa && b.pausa.riprese >= 1);
async function aspetta(page, cond, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { const s = await stato(page); if (cond(s)) return s; await sleep(150); } return stato(page); }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
const fermo = (page) => page.evaluate(() => { const l = (window.__CPM_SALTA153 || []).slice(-1)[0] || null; const s = document.querySelector('[data-cpm="salta163"]');
  return { stop: l, corsa: s ? s.getAttribute('data-salta163') : null, tasto: !!document.querySelector('[data-cpm="salta163-ferma-tasto"]'), tela: !!document.getElementById('tela-prova') }; });
async function prova(nome, conTela) {
  const { ctx, page, err } = await apri(b, port, base({})); const E = { prova: nome, guasti: [] };
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(600);
  if (conTela) await page.evaluate(() => { const c = document.createElement('canvas'); c.id = 'tela-prova'; c.width = 300; c.height = 300; c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:10001;background:#123'; document.body.appendChild(c); });
  E.avvio = await avvia(page); if (E.avvio !== 'ok') { E.guasti.push('avvio: ' + E.avvio); E.errori = err.slice(0, 3); esiti.push(E); await ctx.close(); return; }
  await sleep(700);
  const SEL = conTela ? '[data-cpm="salta163-ferma-tasto"]' : '[data-cpm="ferma2794"]:visible, [data-cpm="salta163-ferma"]:visible';/* [giro 3031] nella Home nuova (giro 2797) il Ferma sta nella barra: quello della card c'e' ancora ma e' nascosto */
  if (!conTela && await page.$('[data-cpm="salta163-ferma-tasto"]')) E.guasti.push('doppione: tasto fisso presente con la card in vista');
  const t = await page.waitForSelector(SEL, { state: 'visible', timeout: 10000 }).catch(() => null);/* [giro 3031] sul runner la card arriva dopo i 700 ms fissi: si aspetta il tasto, non un tempo */
  if (!t) E.guasti.push('tasto ' + (conTela ? 'fisso' : 'della card') + ' assente');
  else {
    const bb = await t.boundingBox(); const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
    E.sopra = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest('[data-cpm="salta163-ferma-tasto"]')); }, [cx, cy]);
    E.riquadro = { w: Math.round(bb.width), h: Math.round(bb.height), y: Math.round(bb.y) };
    if (conTela && !E.sopra) E.guasti.push('il tasto e coperto');
    await page.mouse.click(cx, cy);
    let f = null; const t0 = Date.now(); while (Date.now() - t0 < 6000) { f = await fermo(page); if (f.corsa !== 'corsa') break; await sleep(200); }
    E.esito = f;
    if (!f || f.corsa === 'corsa') E.guasti.push('la corsa non si ferma entro 6 s');
    else if (!f.stop || f.stop.motivo !== 'fermato da te') E.guasti.push('motivo inatteso: ' + JSON.stringify(f.stop));
    if (conTela && f && !f.tela) E.guasti.push('la tela e sparita');
  }
  E.errori = err.slice(0, 3); esiti.push(E); await ctx.close(); }
await prova('A', false); await prova('B', true);
await b.close(); srv.close();
for (const E of esiti) console.log(JSON.stringify(E));
const rossi = esiti.filter(E => E.guasti.length);
if (ROSSO) { const n = esiti.filter(E => E.prova === 'B' && E.guasti.some(g => /fisso assente/.test(g))).length; console.log(n === 1 ? '✅ ROSSO: senza il tasto fisso B cade' : '❌ il rosso non si distingue'); process.exit(n === 1 ? 0 : 1); }
console.log(rossi.length ? '❌ ROSSO: ' + rossi.map(E => E.prova + ' ' + E.guasti.join('; ')).join(' | ') : '✅ VERDE: il tasto fisso ferma il salto, anche sotto una scena');
process.exit(rossi.length ? 1 : 0);
