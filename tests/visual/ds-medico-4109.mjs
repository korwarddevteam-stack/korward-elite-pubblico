#!/usr/bin/env node
/* [giro 4109 · PO-4336, Antonio 1/1 «il direttore sportivo e il medico sociale sono contorno: diamogli un senso»] GUARDIANO ds-medico-4109.
   Dal salvataggio fixtures/save-c177-s5w20 (professionista, settimana 20):
     A PERSONE: per ogni club dsDelClub/medicoDelClub danno nome, cognome e carattere; il cognome del ds e' quello mostrato in sede dal 7.30
       (stesso seme: le carriere in corso ritrovano la stessa persona); medico e ds non hanno lo stesso cognome; i tre caratteri esistono.
     B RINNOVO: nella trattativa vera siede il ds col suo nome; se il ds ti aveva anticipato il rinnovo in questa stagione, al tavolo lo ricorda.
     C OFFERTA: su un'offerta di un altro club parla il tuo ds; messo in lista, dice che non ti trattiene.
     D MEDICO: infortunio grave con 6 settimane su 6: il medico del club, col nome, dice che la ricaduta e' piu' probabile di no (rischio del
       gioco 73%); a 1 settimana su 6 dice che ci siete quasi.
     E EVENTI: «vuole rinnovarti» esce solo all'ultimo anno di contratto; «cambia il direttore sportivo» non esce piu'; l'evento lascia il
       ricordo nel salvataggio (dsMem) una volta sola per stagione.
   «Non giudicato» = rosso. Rosso: __CPM_NO_G4109 (CPM_ROSSO=1) deve riprodurre B, C, D ed E (A e' pura e vale in tutti e due).
   Uso: node ds-medico-4109.mjs · CPM_ROSSO=1 node ds-medico-4109.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const ROSSO = process.env.CPM_ROSSO === '1';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 160)));
await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G4109 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} }
  try { localStorage.removeItem('cpm-match-resume'); } catch (e) {} }, [save, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
const difetti = []; const visti = {}; const no = (k, m) => difetti.push(`[${k}] ${m}`); const vis = k => { visti[k] = (visti[k] || 0) + 1; };
const snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot());
const patch = o => page.evaluate(o => window.__CPM_CAREER.patch(o), o);
const testo = sel => page.evaluate(s => { const L = [...document.querySelectorAll(s)]; if (!L.length) return null; const v = L.find(e => (e.innerText || '').trim()); return (v || L[0]).textContent; }, sel);
const chiudi = async () => { for (const tx of ['Annulla', 'Ho capito', 'Rifiuta']) { try { await page.getByText(tx, { exact: true }).first().click({ timeout: 600 }); } catch (e) {} } await sleep(300); };
const p0 = await snap(); const cid = p0.club && p0.club.id;
console.log(`${ROSSO ? 'ROSSO' : 'verde'} · stagione ${p0.season} settimana ${p0.week} · ${p0.proStatus} · ${p0.club && p0.club.n}`);
if (p0.proStatus !== 'pro' || !cid) no('X', 'salvataggio non adatto: misura cieca');

/* A — persone */
const A = await page.evaluate(() => { const D = window.__CPM_DSM; if (!D) return null; let n = 0, male = [], tr = {}, ug = 0;
  for (const c of CLUBS) { const d = D.dsDelClub(c), m = D.medicoDelClub(c); n++; const L = (NAME_BY_NAT[c.nat] || NAME_BY_NAT["🇮🇹"]).last, vec = L[hashStr(c.id + "_staff") % L.length];
    if (!d || !m || !d.nome || !d.cognome || !m.cognome || !/^dottor /.test(m.completo)) male.push(c.id); else { tr[d.tratto] = (tr[d.tratto] || 0) + 1; if (d.cognome !== vec) male.push(c.id + ':cognome'); if (d.cognome === m.cognome) ug++; } }
  return { n, male: male.slice(0, 5), nm: male.length, tr, ug }; });
vis('A'); console.log('   A', JSON.stringify(A));
if (!A) no('A', 'funzioni assenti'); else { if (A.nm) no('A', `${A.nm} club senza persona coerente (${A.male})`); if (Object.keys(A.tr).length !== 3) no('A', 'caratteri del ds: ' + JSON.stringify(A.tr)); if (A.ug) no('A', `${A.ug} club con medico e ds dallo stesso cognome`); }

/* B — rinnovo */
const base = { loan: null, contractExpired: false, contract: { ...(p0.contract || {}), duration: 1, wage: 5000 }, renewalSeason: 0, rinnRif165b: 0, coachTrust: 75, injured: false, transferListed: false, dsMem: [] };
await patch(base); await sleep(300);
await page.evaluate(() => window.__CPM_CAREER.nego1008()); await sleep(700);
const b1 = await testo('[data-cpm="ds4109-rinnovo"]'); await chiudi();
await patch({ ...base, dsMem: [{ k: 'rinnovo', s: p0.season, w: 8, cid }] }); await sleep(300);
await page.evaluate(() => window.__CPM_CAREER.nego1008()); await sleep(700);
const b2 = await testo('[data-cpm="ds4109-rinnovo"]'); await chiudi();
const dsNome = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const d = window.__CPM_DSM && window.__CPM_DSM.dsDelClub(p.club); return d && d.completo; });
vis('B'); console.log(`   B tavolo: ${JSON.stringify(b1)} · col ricordo: ${JSON.stringify(b2)}`);
if (!b1 || !dsNome || b1.indexOf(dsNome) < 0) no('B', 'al tavolo del rinnovo non siede il ds col suo nome');
if (!b2 || !/Te l'avevo anticipato/.test(b2)) no('B', 'il ds non ricorda di averti anticipato il rinnovo');

/* C — offerta */
await patch({ ...base, contract: { ...(p0.contract || {}), duration: 3, wage: 5000 } }); await sleep(300);
/* l'offerta la sorteggia il gioco: si prende la prima che non e' un prestito (sul prestito il ds parla del prestito, giustamente) */
const offerta = async () => { let t = null; for (let i = 0; i < 10; i++) { await page.evaluate(() => window.__CPM_CAREER.forceOffer()); await sleep(800); t = await testo('[data-cpm="ds4109-offerta"]'); if (t && !/Un prestito/.test(t)) break; await page.evaluate(() => window.__CPM_CAREER.declineOffer && window.__CPM_CAREER.declineOffer()); await sleep(400); await chiudi(); } return t; };
const c1 = await offerta();
await page.evaluate(() => window.__CPM_CAREER.declineOffer && window.__CPM_CAREER.declineOffer()); await sleep(400); await chiudi();
await patch({ ...base, contract: { ...(p0.contract || {}), duration: 3, wage: 5000 }, transferListed: true }); await sleep(300);
const c2 = await offerta();
await page.evaluate(() => window.__CPM_CAREER.declineOffer && window.__CPM_CAREER.declineOffer()); await sleep(400); await chiudi();
vis('C'); console.log(`   C offerta: ${JSON.stringify(c1)} · in lista: ${JSON.stringify(c2)}`);
if (!c1 || c1.indexOf(dsNome || '§') < 0) no('C', 'sull\'offerta non parla il tuo ds');
if (!c2 || !/Sei in lista/.test(c2)) no('C', 'messo in lista, il ds non lo dice');

/* D — medico */
await patch({ ...base, transferListed: false, injured: true, injuryWeeks: 6, originalInjuryWeeks: 6, injurySeverity: 'grave', injuryType: 'stiramento', fitnessCoachRel: 50 }); await sleep(300);
await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(700);
const d1 = await testo('[data-cpm="medico4109"]');
await patch({ injuryWeeks: 1 }); await sleep(500);
const d2 = await testo('[data-cpm="medico4109"]');
const medNome = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const m = window.__CPM_DSM && window.__CPM_DSM.medicoDelClub(p.club); return m && m.completo; });
await patch({ injured: false, injuryWeeks: 0 }); await sleep(300);
vis('D'); console.log(`   D 6/6: ${JSON.stringify(d1)} · 1/6: ${JSON.stringify(d2)}`);
if (!d1 || d1.indexOf(medNome || '§') < 0 || !/più probabile di no/.test(d1)) no('D', 'il medico non dice chi e\' ne\' il rischio vero');
if (!d2 || !/Ci siamo quasi/.test(d2)) no('D', 'a fine recupero il medico non lo dice');

/* E — eventi */
const E = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const W = WEEKLY_EVENTS;
  const rin = W.find(e => e.ds4109 === 'rinnovo'), cam = W.find(e => /Cambia il direttore sportivo/.test(e.txt || ''));
  const q = (o) => ({ ...p, proStatus: 'pro', coachTrust: 70, loan: null, contractExpired: false, renewalSeason: 0, ...o });
  const m1 = window.__CPM_DSM.ricordaDS(q({ week: 9 }), 'rinnovo'); const m2 = m1 && window.__CPM_DSM.ricordaDS(q({ week: 10, dsMem: m1 }), 'rinnovo');
  return { rin: !!rin, tre: rin ? !!rin.cond(q({ week: 10, contract: { ...(p.contract || {}), duration: 3 } })) : null, uno: rin ? !!rin.cond(q({ week: 10, contract: { ...(p.contract || {}), duration: 1 } })) : null,
    cam: cam ? (cam.cond ? !!cam.cond(q({})) : true) : null, m1: m1 ? m1.length : 0, m2: m2 === null }; });
vis('E'); console.log('   E', JSON.stringify(E));
if (!E.rin || E.tre || !E.uno) no('E', '«vuole rinnovarti» non legato all\'ultimo anno di contratto');
if (E.cam !== false) no('E', '«cambia il direttore sportivo» esce ancora');
if (E.m1 !== 1 || !E.m2) no('E', 'il ricordo del ds non si scrive una volta sola');
if (err.length) no('X', 'errori di pagina: ' + err.slice(0, 2).join(' | '));
await browser.close(); srv.close();
const braccia = ['B', 'C', 'D', 'E'];
const cieco = ['A', ...braccia].filter(k => !visti[k]);
if (cieco.length) no('X', 'non giudicato: ' + cieco);
const lettere = new Set(difetti.map(d => d.slice(1, 2)));
if (ROSSO) {
  const manca = braccia.filter(k => !lettere.has(k));
  const ok = !manca.length && !lettere.has('X') && !lettere.has('A');
  console.log(difetti.map(d => '   · ' + d).join('\n'));
  console.log(ok ? 'ROSSO ok · il rosso riproduce B C D E' : 'ROSSO NON RIPRODOTTO · ' + (manca.join(' ') || [...lettere].join(' ')));
  process.exit(ok ? 0 : 1);
}
console.log(difetti.length ? difetti.map(d => '   ✗ ' + d).join('\n') + '\nROSSO ' + difetti.length : 'VERDE · ds e medico con un ruolo vero');
process.exit(difetti.length ? 1 : 0);
