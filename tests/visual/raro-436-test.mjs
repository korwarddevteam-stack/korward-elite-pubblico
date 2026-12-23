#!/usr/bin/env node
/* [giro PO-436] GUARDIANO — FATTI RARI E SETTIMANE DA TRENTENNE
   Col motore VERO: i tre fatti «una volta sola» sono r:'u' e escono quando il contesto li regge (compagno vero per le
   nozze); le voci «maturita» esistono SOLO dai 30 anni; dai 30 le feste (cena/karaoke) pesano meno (campione di 3000
   estrazioni, cooldown spenti): quota a 33 anni < 60% di quella a 24. PROVA DEL ROSSO: --rosso (__CPM_NO_G436).
     CPM_CHROME=/opt/pw-browsers/chromium node raro-436-test.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page);
await page.addInitScript(r => { if (r) window.__CPM_NO_G436 = 1; window.__CPM_VITA_NOCD = 1; }, ROSSO);
await openMatch(page, port); await sleep(900);
const R = await page.evaluate(() => {
  const EV = typeof VITA_EVENTS !== 'undefined' ? VITA_EVENTS : window.VITA_EVENTS;
  const pick = typeof pickVitaEvent !== 'undefined' ? pickVitaEvent : window.pickVitaEvent;
  let s = 99; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; const _m = Math.random; Math.random = rnd;
  const mk = age => ({ name: 'Eroe', season: 5, week: 10, age, proStatus: 'pro', ovr: 76, popularity: 60, form: 70, morale: 70, coachTrust: 60, club: { n: 'Testolonia' }, teammates: [{ name: 'Marco Verdi' }, { name: 'Luca Neri' }] });
  const ok = (p, id) => { const e = EV.find(x => x.id === id); try { return !!e && (!e.cond || !!e.cond(p)); } catch (_) { return false; } };
  const o = {};
  o.rari = ['vita_raro_centrocampo', 'vita_raro_matrimonio', 'vita_raro_estero'].map(id => ({ id, u: (EV.find(x => x.id === id) || {}).r === 'u', on: ok(id === 'vita_raro_estero' ? { ...mk(25), week: 19 } : mk(25), id) }));/* [giro 1602] la vacanza lontana esce solo nella sosta di Natale */
  const nozze = EV.find(x => x.id === 'vita_raro_matrimonio'); o.nozze = nozze ? nozze.txt(mk(25)) : '';
  o.nessunCompagno = ok({ ...mk(25), teammates: [] }, 'vita_raro_matrimonio');
  const mat = ['vita_30_recupero', 'vita_30_giovane', 'vita_30_serata_tranquilla'];
  o.mat24 = mat.filter(id => ok(mk(24), id)).length; o.mat33 = mat.filter(id => ok(mk(33), id)).length;
  const quota = age => { let f = 0; const N = 3000; for (let i = 0; i < N; i++) { const r = pick(mk(age)); if (r && r.ev && r.ev.fest) f++; } return f / N; };
  o.q24 = quota(24); o.q33 = quota(33);
  Math.random = _m; return o;
});
await b.close(); srv.close();
const g = [];
R.rari.forEach(r => { if (!r.u) g.push(r.id + ': non e\' un fatto «una volta sola» (r:u)'); if (!r.on) g.push(r.id + ': non esce con un contesto che lo regge'); });
if (!R.nozze.includes('Marco Verdi') && !R.nozze.includes('Luca Neri')) g.push('nozze: il compagno non e\' uno dello spogliatoio vero');
if (R.nessunCompagno) g.push('nozze: escono anche senza compagni');
if (R.mat24 !== 0) g.push('settimane da trentenne gia\' a 24 anni');
if (R.mat33 !== 3) g.push('a 33 anni mancano le settimane da trentenne (' + R.mat33 + '/3)');
if (!(R.q33 < 0.6 * R.q24)) g.push(`le feste non calano dai 30 anni: quota ${R.q24.toFixed(3)} a 24 anni, ${R.q33.toFixed(3)} a 33`);
console.log(`feste: ${R.q24.toFixed(3)} a 24 anni · ${R.q33.toFixed(3)} a 33 · maturita' ${R.mat24}/3 a 24, ${R.mat33}/3 a 33`);
if (g.length) { console.log(`\n❌ FAIL — ${g.length}`); g.forEach(x => console.log('  · ' + x)); process.exit(2); }
console.log('\n✅ PASS — i fatti rari ci sono e dai 30 anni le settimane cambiano tono');
