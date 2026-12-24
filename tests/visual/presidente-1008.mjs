#!/usr/bin/env node
/* [giro 1008 · PO-1091, scelta PO 15/12 «Rinnovi + cessioni + promesse»] GUARDIANO presidente-1008. Il rapporto col presidente
   (player.pres870 = {cid, v}, giro 870) pesa su rinnovi, cessioni e promesse. Dal salvataggio fixtures/save-c177-s5w20 (professionista,
   settimana 20; il prestito viene tolto per poter trattare il rinnovo):
     A RINNOVO: la trattativa vera (openNegoModal) col rapporto +100 parte da un'offerta piu' alta che con 0 (+8% atteso, ±2% per
       l'arrotondamento del riquadro) e mostra la riga «🏛️ … +8%»; con −100 piu' bassa e la riga «… −8%»; con 0 nessuna riga.
       Firmando l'offerta il rapporto sale di 4.
     B RIFIUTO: con rapporto −80 e fiducia del mister 45 il club non tratta e lo dice («Il presidente non vuole trattare»);
       con rapporto 0 e la stessa fiducia si tratta.
     C CESSIONI: le probabilita' lette dal gioco con lo stato vero (richiesta di cessione +15 punti a +100, −15 a −100; notte del mercato
       30 su 100 a +100, 70 a −100) e i due percorsi della richiesta e la notte del mercato chiamano davvero le funzioni (lettura del codice).
     D PROMESSE: col rapporto −50 nessuna delle promesse del presidente fra gli eventi settimanali e' estraibile, con 0 si'; una promessa
       mantenuta a scadenza porta il rapporto +6, una mancata −5; con rapporto +50 la mancata toglie 2 di morale invece di 4 e il presidente
       si scusa; la scelta «conferenza» dopo la promessa mancata toglie 10.
     E SCHEDA CLUB: nel riquadro «La stagione» la riga «Rapporto col presidente» con fascia (+40 buono, −40 teso) dentro i 412 px.
   «Non giudicato» = rosso. Rosso: __CPM_NO_G1008 (CPM_ROSSO=1) deve riprodurre A, B, C, D ed E.
   Uso: node presidente-1008.mjs · CPM_ROSSO=1 node presidente-1008.mjs · CPM_FOTO=1 salva le foto a 412 in docs/sviluppo/giro1008/ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const ROSSO = process.env.CPM_ROSSO === '1';
const FOTO = process.env.CPM_FOTO === '1';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(QUI, '..', '..', 'docs', 'sviluppo', 'giro1008');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));

async function apri(browser, port, rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 160)));
  await page.addInitScript(([S, r, r1608]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1008 = 1; if (r1608) window.__CPM_NO_G1608 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} }
    try { localStorage.removeItem('cpm-match-resume'); } catch (e) {} }, [save, rosso, process.env.CPM_ROSSO1608 === '1']);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  return { ctx, page, err };
}
const snap = page => page.evaluate(() => window.__CPM_CAREER.snapshot());
const patch = (page, o) => page.evaluate(o => window.__CPM_CAREER.patch(o), o);
/* importo del riquadro «Proposta del club» in euro l'anno («1,2 mln» · «850k» · «850.000 €») */
const euro = t => { const m = String(t || '').replace(/\s+/g, ' ').match(/([\d.,]+)\s*(mln|mila|M|k|K)?/); if (!m) return NaN;
  let n = m[2] ? parseFloat(m[1].replace(/\./g, '').replace(',', '.')) : parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  if (/mln|M/.test(m[2] || '')) n *= 1e6; else if (/mila|k|K/.test(m[2] || '')) n *= 1e3; return n; };

const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
const difetti = []; const visti = { A: 0, B: 0, C: 0, D: 0, E: 0 }; const no = (k, m) => difetti.push(`[${k}] ${m}`);
const P = await apri(browser, port, ROSSO); const { page } = P;
const p0 = await snap(page); const cid = p0.club && (p0.club.id || p0.club.n);
console.log(`${ROSSO ? 'ROSSO' : 'verde'} · stagione ${p0.season} settimana ${p0.week} · ${p0.proStatus} · ${p0.club && p0.club.n} (${cid})`);
if (p0.proStatus !== 'pro' || !cid) no('X', 'salvataggio non adatto: misura cieca');
const base = { loan: null, contractExpired: false, contract: { ...(p0.contract || {}), duration: 1, wage: 5000 }, renewalSeason: 0, rinnRif165b: 0, hasAgent: false, agentRenewalBonus: 0 };

/* A — rinnovo */
async function trattativa(v, trust) {
  /* ruolo promesso «titolare» per la stagione: con la fiducia sotto 52 una riserva verrebbe rifiutata comunque (regola di prima) */
  await patch(page, { ...base, coachTrust: trust, ruoloPromesso94: { r: 'titolare', s: p0.season }, matchHistory: [], pres870: { cid, v, s: p0.season, w: p0.week } }); await sleep(400);
  await page.evaluate(() => window.__CPM_CAREER.nego1008()); await sleep(700);
  return page.evaluate(() => {
    const t = document.body.innerText || ''; const r = document.querySelector('[data-cpm="rinnovo1008"]');
    const box = [...document.querySelectorAll('div')].find(d => d.childElementCount === 0 && /\/ anno$/.test((d.innerText || '').trim()));
    return { neg: /Negoziazione Contratto/.test(t), rif: /non intende rinnovare/.test(t), pres: /Il presidente non vuole trattare/.test(t),
      riga: r ? r.innerText : null, offerta: box ? box.innerText : null, esatto: box && !window.__CPM_NO_G1608 ? Number(box.getAttribute('data-cpm-base1608')) : null };
  });
}
const chiudi = async () => { for (const tx of ['Annulla', 'Ho capito']) { try { await page.getByText(tx, { exact: true }).first().click({ timeout: 800 }); } catch (e) {} } await sleep(300); };
const a0 = await trattativa(0, 75); await chiudi();
const aP = await trattativa(100, 75);
/* [giro 1608] l'importo esatto (attributo del riquadro), non il testo arrotondato: dal pavimento del rinnovo (1518) l'offerta supera il milione e «1 mln» vale da 950 mila a 1,05 mln. Pretesa invariata (±8%). Rosso __CPM_NO_G1608 = lettura dal testo */
const val = a => (a.esatto > 0 ? a.esatto : euro(a.offerta));
const w0 = val(a0), wP = val(aP);
visti.A++;
console.log(`   A rapporto 0: offerta «${a0.offerta}» · riga ${a0.riga ? '«' + a0.riga + '»' : 'nessuna'}`);
console.log(`   A rapporto +100: offerta «${aP.offerta}» · riga ${aP.riga ? '«' + aP.riga + '»' : 'nessuna'}`);
if (!a0.neg || !aP.neg || !isFinite(w0) || !isFinite(wP)) no('X', `A: trattativa non aperta o offerta illeggibile (${a0.offerta} / ${aP.offerta})`);
else {
  const rP = wP / w0;
  /* [giro 1608] il pavimento del rinnovo (1518) deve essere attivo: ingaggio di partenza 5.000 a settimana, offerta molto sopra */
  if (w0 < 5000 * 1.5) no('A', `pavimento del rinnovo non attivo (offerta ${w0}): la prova non dice se il rapporto conta sopra il pavimento`);
  console.log(`   A importi esatti: 0 → ${w0} · +100 → ${wP} (${(rP * 100 - 100).toFixed(1)}%)`);
  if (rP < 1.05 || rP > 1.11) no('A', `+100: offerta ${(rP * 100 - 100).toFixed(1)}% rispetto a 0 (atteso +8%)`);
  if (!aP.riga || !/\+8%/.test(aP.riga)) no('A', `+100: riga del presidente ${aP.riga ? 'sbagliata' : 'assente'}`);
  if (a0.riga) no('A', 'rapporto 0: la riga del presidente non deve comparire');
}
/* firma dell'offerta del club → +4 */
try { await page.getByText("Accetta l'offerta del club", { exact: true }).first().click({ timeout: 2000 }); } catch (e) { no('X', 'A: tasto «Accetta l\'offerta del club» non trovato'); }
await sleep(700);
const aF = await snap(page); const vF = aF.pres870 && aF.pres870.cid === cid ? aF.pres870.v : null;
console.log(`   A firma: rapporto 100 → ${vF}`);
if (vF !== 100) no('A', `firma col rapporto +100: atteso 100 (tetto), letto ${vF}`);
const aM = await trattativa(-100, 75); const wM = val(aM);
console.log(`   A rapporto −100: offerta «${aM.offerta}» · riga ${aM.riga ? '«' + aM.riga + '»' : 'nessuna'}`);
if (isFinite(wM) && isFinite(w0)) { const rM = wM / w0; if (rM > 0.95 || rM < 0.89) no('A', `−100: offerta ${(rM * 100 - 100).toFixed(1)}% (atteso −8%)`); }
if (!aM.riga || !/-8%|−8%/.test(aM.riga)) no('A', `−100: riga del presidente ${aM.riga ? 'sbagliata' : 'assente'}`);
await chiudi();
await patch(page, { ...base, coachTrust: 75, pres870: { cid, v: 10, s: p0.season, w: p0.week } }); await sleep(300);
await page.evaluate(() => window.__CPM_CAREER.nego1008()); await sleep(600);
try { await page.getByText("Accetta l'offerta del club", { exact: true }).first().click({ timeout: 2000 }); } catch (e) {}
await sleep(700);
const aG = await snap(page); const vG = aG.pres870 && aG.pres870.v;
console.log(`   A firma: rapporto 10 → ${vG}`);
if (vG !== 14) no('A', `firma col rapporto +10: atteso 14, letto ${vG}`);

/* B — il club non tratta coi rapporti pessimi */
const b1 = await trattativa(-80, 45); await chiudi();
const b0 = await trattativa(0, 45); await chiudi();
visti.B++;
console.log(`   B rapporto −80, fiducia 45: ${b1.rif ? 'rifiuta' : 'tratta'}${b1.pres ? ' (motivo: presidente)' : ''} · rapporto 0: ${b0.rif ? 'rifiuta' : 'tratta'}`);
if (!b1.rif || !b1.pres) no('B', `−80 con fiducia 45: ${b1.rif ? 'rifiuta senza dire il presidente' : 'il club tratta'}`);
if (b0.rif) no('B', 'rapporto 0 con fiducia 45: il club non deve rifiutare');
/* con fiducia 55 (sopra entrambe le soglie) e −80 il club tratta: la soglia nuova e' 48, non un rifiuto per sempre */
const b2 = await trattativa(-80, 55); await chiudi();
console.log(`   B rapporto −80, fiducia 55: ${b2.rif ? 'rifiuta' : 'tratta'}`);
if (b2.rif) no('B', '−80 con fiducia 55: il club deve trattare');

/* C — cessioni: le probabilita' che il gioco calcola dallo stato vero, e il cablaggio dei percorsi */
await patch(page, { ...base, coachTrust: 70 }); await sleep(300);
const c = await page.evaluate(([cid, w]) => { const p = window.__CPM_CAREER.snapshot(); const f = v => ({ ...p, pres870: { cid, v, s: p.season, w } });
  if (typeof richiesta1008 !== 'function') return null;
  return { rP: richiesta1008(f(100), 0.45), r0: richiesta1008(f(0), 0.45), rM: richiesta1008(f(-100), 0.45), nP: notte1008(f(100)), n0: notte1008(f(0)), nM: notte1008(f(-100)),
    altro: richiesta1008({ ...p, pres870: { cid: 'xxx', v: 100 } }, 0.45) }; }, [cid, p0.week]);
const html = fs.readFileSync(path.join(QUI, '..', '..', 'CARRIER-MANAGER-AV.html'), 'utf8');
const cabl = { richiesta: (html.match(/_acceptProb=richiesta1008\(/g) || []).length, notte: (html.match(/r>=notte1008\(player\)/g) || []).length };
visti.C++;
console.log(`   C richiesta (base 45%): +100 ${c && Math.round(c.rP * 100)}% · 0 ${c && Math.round(c.r0 * 100)}% · −100 ${c && Math.round(c.rM * 100)}% · altro club ${c && Math.round(c.altro * 100)}% · notte +100 ${c && c.nP} · 0 ${c && c.n0} · −100 ${c && c.nM} · cablaggio richiesta ${cabl.richiesta}/2 notte ${cabl.notte}/1`);
if (!c) no('C', 'funzioni del rapporto assenti');
else {
  if (Math.abs(c.rP - 0.60) > 1e-6 || Math.abs(c.r0 - 0.45) > 1e-6 || Math.abs(c.rM - 0.30) > 1e-6) no('C', `richiesta: ${c.rP}/${c.r0}/${c.rM} (attesi 0,60/0,45/0,30)`);
  if (Math.abs(c.altro - 0.45) > 1e-6) no('C', `il rapporto di un altro club conta (${c.altro})`);
  if (c.nP !== 30 || c.n0 !== 50 || c.nM !== 70) no('C', `notte del mercato: ${c.nP}/${c.n0}/${c.nM} (attesi 30/50/70)`);
}
if (cabl.richiesta !== 2 || cabl.notte !== 1) no('C', `cablaggio: richiesta ${cabl.richiesta}/2, notte ${cabl.notte}/1`);

/* D — promesse */
const d = await page.evaluate(([cid, w]) => { const p0 = window.__CPM_CAREER.snapshot(); const f = v => ({ ...p0, squadRole: 'rotazione', isCaptain: false, week: 18, pres870: { cid, v, s: p0.season, w } });
  if (typeof WEEKLY_EVENTS === 'undefined') return null; const E = WEEKLY_EVENTS.filter(e => e.pres873);
  const est = q => E.filter(e => { try { return !e.cond || e.cond(q); } catch (_e) { return false; } }).map(e => e.pres873);
  let conf = null; try { const q = { ...f(20), promPres873: [{ t: 'mercato', s: p0.season, w: 10, scad: 18, esito: 'no' }] }; const r = scegli875(q, 'conferenza'); conf = r && r.campi.pres870 ? r.campi.pres870.v : 20; } catch (e) { conf = 'err'; }
  return { n: E.length, tesi: est(f(-50)), zero: est(f(0)), conf }; }, [cid, p0.week]);
visti.D++;
console.log(`   D promesse estraibili: rapporto −50 [${d && d.tesi.join(',')}] · 0 [${d && d.zero.join(',')}] (su ${d && d.n}) · conferenza 20 → ${d && d.conf}`);
if (!d || !d.n) no('X', 'D: eventi del presidente non trovati');
else {
  if (d.tesi.length) no('D', `rapporto −50: il presidente promette ancora (${d.tesi.join(',')})`);
  if (!d.zero.length) no('X', 'D: con rapporto 0 nessuna promessa estraibile (misura cieca)');
  if (d.conf !== 10) no('D', `scelta conferenza: rapporto 20 → ${d.conf} (atteso 10)`);
}
const st0 = (p0.standings || []).map(x => ({ ...x })); const mio = st0.find(x => x.id === p0.club.id || x.n === p0.club.n);
for (const [caso, primo, v0, dvAtt, dmAtt] of [['ok', true, 0, 6, 5], ['no', false, 0, -5, -4], ['no', false, 50, -5, -2]]) {
  if (!mio) { no('X', 'D: club non trovato in classifica'); break; }
  const st = st0.map(x => ({ ...x, pts: x === mio ? (primo ? 99 : 0) : 40, gd: x === mio ? (primo ? 40 : -40) : 0 }));
  await patch(page, { standings: st, morale: 60, coachTrust: 60, promPres873: [], pres870: { cid, v: v0, s: p0.season, w: p0.week } }); await sleep(500);
  await patch(page, { promPres873: [{ t: 'mercato', s: p0.season, w: p0.week - 6, scad: p0.week, esito: null, cid }] }); await sleep(1500);
  const q = await snap(page); const x = (q.promPres873 || [])[0] || {};
  const dv = ((q.pres870 && q.pres870.cid === cid) ? q.pres870.v : 0) - v0, dm = (q.morale || 0) - 60;
  const scuse = (q.log || []).slice(0, 4).some(l => /scusarsi/.test(l));
  console.log(`   D ${caso} col rapporto ${v0}: esito ${x.esito ?? 'nessuno'} · rapporto ${dv >= 0 ? '+' : ''}${dv} · morale ${dm >= 0 ? '+' : ''}${dm}${scuse ? ' · il presidente si scusa' : ''}`);
  if (x.esito !== caso) no('X', `D: esito ${x.esito ?? 'nessuno'} ≠ ${caso}`);
  else {
    if (dv !== dvAtt) no('D', `${caso} (rapporto ${v0}): rapporto ${dv} (atteso ${dvAtt})`);
    if (dm !== dmAtt) no('D', `${caso} (rapporto ${v0}): morale ${dm} (atteso ${dmAtt})`);
    if (v0 >= 30 && caso === 'no' && !scuse) no('D', 'rapporto buono e promessa mancata: nessuna riga di scuse');
  }
}
if (P.err.length) no('X', `${P.err.length} errori di pagina (${P.err[0]})`);
await P.ctx.close();

/* E — riquadro «La stagione» della scheda Club */
const P2 = await apri(browser, port, ROSSO); const page2 = P2.page;
for (const [v, fAtt] of [[40, 'buono'], [-40, 'teso']]) {
  await patch(page2, { pres870: { cid, v, s: p0.season, w: p0.week } }); await sleep(400);
  await page2.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.goTab('club'); }); await sleep(1100);
  await page2.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  const e = await page2.evaluate(() => { const b = document.querySelector('[data-cpm="presidente1008"]'); const box = document.querySelector('[data-cpm="stagione337"]');
    const r = b ? b.getBoundingClientRect() : null;
    return { box: !!box, dentro: !!(b && box && box.contains(b)), f: b ? b.getAttribute('data-fascia1008') : null, txt: b ? b.innerText.replace(/\s+/g, ' ') : '',
      left: r ? r.left : null, right: r ? r.right : null, w: window.innerWidth, sw: document.documentElement.scrollWidth }; });
  visti.E++;
  console.log(`   E rapporto ${v}: ${e.dentro ? `«${e.txt}»` : 'nessuna riga'}`);
  if (!e.box) no('X', 'E: riquadro «La stagione» assente (misura cieca)');
  else if (!e.dentro) no('E', `rapporto ${v}: nessuna riga del presidente nel riquadro`);
  else {
    if (e.f !== fAtt) no('E', `rapporto ${v}: fascia ${e.f} ≠ ${fAtt}`);
    if (!new RegExp(`${v > 0 ? '\\+' : '-'}${Math.abs(v)}`).test(e.txt)) no('E', `rapporto ${v}: numero non scritto («${e.txt}»)`);
    if (e.left < 0 || e.right > e.w || e.sw > e.w) no('E', `fuori schermo (${Math.round(e.left)}-${Math.round(e.right)} su ${e.w}, scroll ${e.sw})`);
  }
  if (FOTO) { fs.mkdirSync(DIR, { recursive: true });
    await page2.evaluate(() => { const b = document.querySelector('[data-cpm="presidente1008"]') || document.querySelector('[data-cpm="stagione337"]'); if (b) b.scrollIntoView({ block: 'center' }); }); await sleep(400);
    const el = await page2.$('[data-cpm="stagione337"]'); if (el) await el.screenshot({ path: path.join(DIR, `club-${fAtt}-${ROSSO ? 'prima' : 'dopo'}-412.png`) }); }
}
if (P2.err.length) no('X', `${P2.err.length} errori di pagina (${P2.err[0]})`);
await P2.ctx.close(); await browser.close(); srv.close();

const vere = difetti.filter(x => !x.startsWith('[X]')), cieche = difetti.filter(x => x.startsWith('[X]'));
for (const x of difetti) console.log('   ✗ ' + x);
if (cieche.length) { console.log(`\n❌ NON GIUDICATO (${ROSSO ? 'rosso' : 'verde'}): ${cieche.length} misure cieche`); process.exit(1); }
if (ROSSO) {
  const rip = ['A', 'B', 'C', 'D', 'E'].filter(k => vere.some(x => x.startsWith(`[${k}]`)));
  if (rip.length === 5) { console.log('\n✅ ROSSO COME ATTESO: __CPM_NO_G1008 riproduce A, B, C, D ed E'); process.exit(0); }
  console.log(`\n❌ ROSSO NON RIPRODOTTO: riprodotti ${rip.join(',') || 'nessuno'}`); process.exit(1);
}
if (vere.length) { console.log(`\n❌ presidente-1008: ${vere.length} difetti`); process.exit(1); }
console.log(`\n✅ presidente-1008 VERDE (A ${visti.A} · B ${visti.B} · C ${visti.C} · D ${visti.D} · E ${visti.E})`);
