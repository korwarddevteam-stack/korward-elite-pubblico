#!/usr/bin/env node
/* [giri 2580-2582 · PO-2807-2809] GUARDIANO: due scelte con la gente si vedono in 3D, e anni dopo il ragazzo dell'accademia arriva in prima squadra.
   Da giocatore: l'invito al murale, «Vado di persona» → la scena col ritratto vero dell'eroe e i tifosi; «Ringrazio con un video» → niente.
   Scheda Ufficio, l'accademia fondata → si aprono i cancelli col nome vero sull'insegna; ogni livello comprato ha la sua scena; dopo la chiusura non torna.
   Le scene: tutti i corpi, nessun errore, al massimo 100 chiamate di disegno, titolo e testo che non finiscono sotto «Salta» col testo al 200%, memoria grafica liberata.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2580) = nessuna scena, scelte e soldi uguali. CPM_FOTO=1 salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const OUT = new URL('./out/gente-2580/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser();
const page = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true })).newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_SCENE2569 = 1; window.__CPM_G2466 = 1; window.__CPM_TIENI1095 = 1; if (r) window.__CPM_NO_G2580 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: { ...SAVE, perkTrainer: false, perkNutrition: false, perkMental: false, bankBalance: 30000000, popularity: 72, academy24: undefined } });
await page.addInitScript(() => { window.__CPM_GLB = true; });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const libera = async () => { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (_e) {} try { await page.getByText('Ho capito').first().click({ timeout: 1500 }); } catch (_e) {} await sleep(500); };
const ufficio = async () => { await libera(); await page.evaluate(() => window.__CPM_CAREER.goTab('ufficio')); await sleep(900); await page.evaluate(() => { const t = [...document.querySelectorAll('.cpm-tabs40 button')].find(x => /Propriet/.test(x.innerText || '')); if (t) t.click(); }); await sleep(700); };
const scena = async (ms) => { const c = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: ms }).catch(() => null); if (!c) return null;
  await page.waitForFunction(() => window.__CPM_S2576 && ((window.__CPM_S2576.pronta && window.__CPM_VELO1029 && window.__CPM_VELO1029.rivelate >= window.__CPM_VELO1029.velate) || window.__CPM_S2576.err), null, { timeout: 90000 }).catch(() => {}); await sleep(process.env.CPM_FOTO ? 5000 : 1500);
  return page.evaluate(() => { const s = window.__CPM_S2576 || {}; return { tipo: s.tipo, liv: s.liv, modo: s.modo, corpi: s.corpi, calls: s.calls, val: s.val, err: Object.keys(s).filter(k => /^err/.test(k)).map(k => k + ': ' + s[k]).join(' '), testo: document.querySelector('[data-cpm="scelta2569"]').innerText.replace(/\n/g, ' ') }; }); };
const foto = async n => { if (process.env.CPM_FOTO) await page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 88 }); };
const salta = async () => { await page.click('[data-cpm="salta2569"]', { timeout: 5000 }).catch(() => {}); await sleep(900); return page.evaluate(() => ({ velo: !!document.querySelector('[data-cpm="scelta2569"]'), mem: (window.__CPM_S2576 || {}).mem, perso: (window.__CPM_S2576 || {}).perso })); };
const sana = (s, corpi, nome) => { ok(!s.err, nome + ': nessun errore di scena ' + s.err); ok(s.corpi === corpi, `${nome}: corpi ${s.corpi} attesi ${corpi}`); ok(s.calls > 0 && s.calls <= 100, `${nome}: chiamate di disegno ${s.calls} (al massimo 100)`); };
const chiusa = async nome => { const c = await salta(); ok(!c.velo, nome + ': «Salta» la chiude'); ok(c.perso === true && c.mem[0] <= 2, nome + ': memoria grafica liberata (scheda grafica chiusa: ' + c.perso + ', geometrie e trame ancora contate prima della chiusura ' + JSON.stringify(c.mem) + ')'); };
const salvato = () => page.evaluate(() => { const v = JSON.parse(localStorage.getItem('cpm-v3') || '{}'); return v.player || v; });
const settimana = async () => { const s = await page.evaluate(() => window.__CPM_CAREER.get()); await page.evaluate(w => window.__CPM_CAREER.patch({ week: w }), s.week + 3); await sleep(1500); await libera(); };
const invito = async testo => { const r = await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_murale')); await sleep(900); if (r !== true) return false; try { await page.getByText(testo, { exact: false }).first().click({ timeout: 6000 }); return true; } catch (_e) { return false; } };
const tocca = async sel => { await ufficio(); return page.evaluate(q => { const t = document.querySelector(q); if (!t || t.disabled) return false; t.scrollIntoView({ block: 'center' }); t.click(); return true; }, sel); };
/* testo al 200%: titolo e riga dentro lo schermo e fuori da «Salta» */
const grande = async nome => { const r = await page.evaluate(() => { const el = document.querySelector('[data-cpm="scelta2569"]'), sa = el.querySelector('[data-cpm="salta2569"]'), T = [...el.querySelectorAll('div,span,h1,h2,p')].filter(x => !sa.contains(x) && [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())), v = T.map(x => [x, x.style.fontSize, parseFloat(getComputedStyle(x).fontSize)]); v.forEach(([x, , p]) => { x.style.fontSize = p * 2 + 'px'; });
  const s = sa.getBoundingClientRect(), g = T.map(x => { const R = document.createRange(); R.selectNodeContents(x); const b = R.getBoundingClientRect(); return b.left < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1 || b.top < -1 || (b.left < s.right && b.right > s.left && b.top < s.bottom && b.bottom > s.top) ? x.innerText.slice(0, 40) : ''; }).filter(Boolean); const n = T.length; v.forEach(([x, f]) => { x.style.fontSize = f; }); return { n, g }; }); ok(r.n >= 2 && !r.g.length, `${nome}: testo al 200% leggibile (${r.n} scritte${r.g.length ? ', fuori posto: ' + r.g.join(' | ') : ''})`); };
await libera(); ok(await invito('Ringrazio con un video'), 'invito al murale: «Ringrazio con un video» si tocca'); let s = await scena(5000); ok(!s, 'non ci vai: nessuna scena'); if (s) await salta();
await libera(); ok(await invito('Vado di persona'), 'invito al murale: «Vado di persona» si tocca');
s = await scena(ROSSO ? 6000 : 25000); ok(!!s && s.tipo === 'murale', 'ci vai: si scopre il murale ' + (s ? s.testo.slice(0, 110) : '(niente)'));
if (s) { sana(s, 6, 'murale'); const p = await salvato(); ok(s.val.num === (p.jerseyNum | 0), `murale: il numero dipinto e' il tuo (${s.val.num})`); ok(await page.evaluate(() => (window.__CPM_S2576 || {}).ritratto === 1), 'murale: il volto dipinto e\' il tuo ritratto'); await foto('1-murale'); await grande('murale'); await chiusa('murale'); }
await settimana(); ok(await tocca('[data-cpm="accademia24-fonda"]'), 'Ufficio: «Fonda» l\'accademia si tocca');
s = await scena(ROSSO ? 6000 : 25000); let ac = (await salvato()).academy24; ok(!!ac, 'accademia fondata nel salvataggio');
ok(!!s && s.modo === 'accademia1', 'accademia fondata: si aprono i cancelli ' + (s ? s.testo.slice(0, 110) : '(niente)')); if (s) { sana(s, 4, 'campetto'); ok(!!ac && s.val.insegna === ac.name, `campetto: sull'insegna il nome vero («${s.val.insegna}»)`); await foto('2-accademia1'); await grande('campetto'); await chiusa('campetto'); }
for (const [lv, nome] of [[2, 'centro tecnico'], [3, 'convitto']]) { await settimana(); ok(await tocca('[data-cpm="accademia816-potenzia"]'), nome + ': si compra'); s = await scena(ROSSO ? 6000 : 25000); ac = (await salvato()).academy24;
  ok(!!ac && ac.lv === lv, `${nome}: livello ${ac && ac.lv} nel salvataggio`); ok(!!s && s.modo === 'accademia' + lv, nome + ': la sua scena ' + (s ? s.testo.slice(0, 110) : '(niente)')); if (s) { sana(s, 5, nome); await foto('3-accademia' + lv); await grande(nome); await chiusa(nome); } }
await libera(); s = await scena(4000); ok(!s, 'dopo la chiusura non torna');
/* [giro 2582 · PO-2809] l'accademia negli anni: il ragazzo uscito da li' si allena con la prima squadra, solo se e' tutto vero */
{ const G = (r, s0) => ({ n: 'Luca Marchetti', pos: 'ATT', r, s: s0 }), p0 = await salvato(), S = 9, A = (founded, grads) => ({ name: ac.name, founded, lv: 2, tot: grads.length, grads }); let w = 4;
  const prova = async (nome, dati, ms) => { w += 3; await page.evaluate(d => window.__CPM_CAREER.patch(d), { season: S, week: w, injured: false, ...dati }); await sleep(900); await libera(); const c = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: ms }).catch(() => null); if (!c) return null; const r = await scena(5000); if (r && r.tipo !== 'vivaio') { console.log('  (altra scena in mezzo: ' + r.tipo + ')'); await salta(); return prova(nome, dati, ms); } return r; };
  ok(!(await prova('voto basso', { academy24: A(S - 5, [G(66, S - 2)]) }, 5000)), 'nessun ragazzo da 70: nessuna scena');
  ok(!(await prova('accademia giovane', { academy24: A(S - 2, [G(74, S - 1)]) }, 5000)), 'accademia di due stagioni: nessuna scena');
  const n0 = ((await salvato()).diary || []).length, v = await prova('vero', { academy24: A(S - 5, [G(66, S - 3), G(74, S - 2)]) }, ROSSO ? 6000 : 25000);
  ok(!!v && v.modo === 'vivaio2', 'accademia di cinque stagioni, ragazzo da 74: la scena ' + (v ? v.testo.slice(0, 130) : '(niente)'));
  if (v) { sana(v, 5, 'vivaio'); ok(/Luca Marchetti/.test(v.testo), 'vivaio: nel titolo il nome vero del registro'); await sleep(3000); await foto('4-vivaio'); await grande('vivaio'); await chiusa('vivaio'); await attendiSalvataggio543(page, { motivo: 'diario del vivaio' }); const q = await salvato(), d = (q.diary || []).filter(x => /Luca Marchetti si allena/.test(x.headline || '')); ok(d.length === 1, 'vivaio: una riga nel diario (' + d.length + ')'); }
  ok(!(await prova('ancora', { academy24: A(S - 5, [G(74, S - 2), G(77, S - 1)]) }, 6000)), 'una volta in carriera: non torna'); }
ok(!pe.length, 'nessun errore in pagina ' + (pe[0] || ''));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso gente-2580: ${guai.length} guai trovati` : 'ROSSO braccio rosso gente-2580: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO gente-2580 (${guai.length}): ${guai[0]}` : 'VERDE gente-2580'); process.exit(guai.length ? 1 : 0);
