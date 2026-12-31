#!/usr/bin/env node
/* [giro 2816 · PO-3043] GUARDIANO: torni al campetto dove hai cominciato e giochi coi ragazzini.
   Dalla settimana della sosta: «Gioco con loro» → la scena, con la citta' del PRIMO club; l'altra scelta → niente.
   La scena: eroe e tre ragazzini, nessun errore, al massimo 100 chiamate di disegno, nei tre tocchi la scarpa di chi calcia arriva sul pallone (entro 3 cm, mai dentro piu' di 3),
   nel batti cinque le due mani si toccano, passi con la velocita' giusta, testo al 200% fuori da «Salta», memoria grafica liberata alla chiusura.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2816) = nessuna scena, la scelta vale lo stesso. CPM_FOTO=1 salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const OUT = new URL('./out/campetto-2816/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser();
const page = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true })).newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_SCENE2569 = 1; window.__CPM_G2466 = 1; window.__CPM_TIENI1095 = 1; if (r) window.__CPM_NO_G2816 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: { ...SAVE, perkTrainer: false, perkNutrition: false, perkMental: false, bankBalance: 30000000, popularity: 72, academy24: undefined } });
await page.addInitScript(() => { window.__CPM_GLB = true; });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const libera = async () => { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (_e) {} try { await page.getByText('Ho capito').first().click({ timeout: 1500 }); } catch (_e) {} await sleep(500); };
const scena = async (ms) => { const c = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: ms }).catch(() => null); if (!c) return null;
  await page.waitForFunction(() => window.__CPM_S2576 && ((window.__CPM_S2576.pronta && window.__CPM_VELO1029 && window.__CPM_VELO1029.rivelate >= window.__CPM_VELO1029.velate) || window.__CPM_S2576.err), null, { timeout: 90000 }).catch(() => {}); await sleep(process.env.CPM_FOTO ? 5000 : 1500);
  return page.evaluate(() => { const s = window.__CPM_S2576 || {}; return { tipo: s.tipo, liv: s.liv, modo: s.modo, corpi: s.corpi, calls: s.calls, bimbi: s.bimbi, citta: s.citta, tocchi: s.tocchi, cinque: s.cinque, passi: [s.passoE, s.passoB], val: s.val, err: Object.keys(s).filter(k => /^err/.test(k)).map(k => k + ': ' + s[k]).join(' '), testo: document.querySelector('[data-cpm="scelta2569"]').innerText.replace(/\n/g, ' ') }; }); };
const foto = async n => { if (process.env.CPM_FOTO) await page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 88 }); };
const salta = async () => { await page.click('[data-cpm="salta2569"]', { timeout: 5000 }).catch(() => {}); await sleep(900); return page.evaluate(() => ({ velo: !!document.querySelector('[data-cpm="scelta2569"]'), mem: (window.__CPM_S2576 || {}).mem, perso: (window.__CPM_S2576 || {}).perso })); };
const sana = (s, corpi, nome) => { ok(!s.err, nome + ': nessun errore di scena ' + s.err); ok(s.corpi === corpi, `${nome}: corpi ${s.corpi} attesi ${corpi}`); ok(s.calls > 0 && s.calls <= 100, `${nome}: chiamate di disegno ${s.calls} (al massimo 100)`); };
const chiusa = async nome => { const c = await salta(); ok(!c.velo, nome + ': «Salta» la chiude'); ok(c.perso === true && c.mem[0] <= 2, nome + ': memoria grafica liberata (scheda grafica chiusa: ' + c.perso + ', geometrie e trame ancora contate prima della chiusura ' + JSON.stringify(c.mem) + ')'); };
const salvato = () => page.evaluate(() => { const v = JSON.parse(localStorage.getItem('cpm-v3') || '{}'); return v.player || v; });
const grande = async nome => { const r = await page.evaluate(() => { const el = document.querySelector('[data-cpm="scelta2569"]'), sa = el.querySelector('[data-cpm="salta2569"]'), T = [...el.querySelectorAll('div,span,h1,h2,p')].filter(x => !sa.contains(x) && [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())), v = T.map(x => [x, x.style.fontSize, parseFloat(getComputedStyle(x).fontSize)]); v.forEach(([x, , p]) => { x.style.fontSize = p * 2 + 'px'; });
  const s = sa.getBoundingClientRect(), g = T.map(x => { const R = document.createRange(); R.selectNodeContents(x); const b = R.getBoundingClientRect(); return b.left < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1 || b.top < -1 || (b.left < s.right && b.right > s.left && b.top < s.bottom && b.bottom > s.top) ? x.innerText.slice(0, 40) : ''; }).filter(Boolean); const n = T.length; v.forEach(([x, f]) => { x.style.fontSize = f; }); return { n, g }; }); ok(r.n >= 2 && !r.g.length, `${nome}: testo al 200% leggibile (${r.n} scritte${r.g.length ? ', fuori posto: ' + r.g.join(' | ') : ''})`); };
const momento = async testo => { await libera(); const r = await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_cal57_campetto')); await sleep(900); if (r !== true) { console.log('  apriImpulso: ' + r); return false; } try { await page.getByText(testo, { exact: false }).first().click({ timeout: 6000 }); return true; } catch (_e) { return false; } };
const a = async t => { await page.evaluate(x => { window.__CPM_S2576_T = x; }, t); await sleep(1500); return page.evaluate(() => window.__CPM_S2576.misura()); };
const giro = async (nome, foto1) => { const m0 = (await salvato()).morale; await libera(); ok(await momento('Gioco con loro'), nome + ': «Gioco con loro» si tocca');
  const s = await scena(ROSSO ? 6000 : 30000); ok(!!s && s.tipo === 'campetto', nome + ': la scena si vede ' + (s ? s.testo.slice(0, 120) : '(niente)')); const m1 = (await salvato()).morale; ok(m1 > m0, `${nome}: il morale sale come prima (${m0} -> ${m1})`); if (!s) return null;
  sana(s, 4, nome); ok(s.bimbi === 3, `${nome}: ragazzini ${s.bimbi} attesi 3`); ok(s.citta === 'Salerno', `${nome}: dietro la rete la citta' del primo club (${s.citta})`); /* il padre resta sotto 3,2; i ragazzini dal giro 3462 usano la corsa vera (0,51 s a ciclo): a 3,3 m/s fanno circa 3,4 passi al secondo, da bambino */ok(s.passi[0] > 1.2 && s.passi[0] < 3.2 && s.passi[1] > 1.2 && s.passi[1] < 4.2, `${nome}: metri per passo della corsa ${s.passi.join(' e ')}`);
  for (const [i, t] of (s.tocchi || []).entries()) { const q = await a(t + 0.001); ok(q.palla !== null && Math.abs(q.palla) <= 0.03, `${nome}: tocco ${i + 1}, scarpa a ${q.palla} m dal pallone (al massimo 0,03)`); if (foto1) await foto(foto1 + '-tocco' + (i + 1)); }
  const c = await a(s.cinque), d = await a(s.cinque + 1.4); ok(c.mani !== null && c.mani <= 0.10, `${nome}: batti cinque, mani a ${c.mani} m (al massimo 0,10)`); ok(d.mani > 0.25, `${nome}: poi le mani si staccano (${d.mani} m)`); if (foto1) await foto(foto1 + '-finale');
  await page.evaluate(() => { delete window.__CPM_S2576_T; }); await grande(nome); await chiusa(nome); return s; };
await page.evaluate(() => window.__CPM_CAREER.patch({ history: [{ clubId: 'sal', club: 'Salerno', season: 1 }, { clubId: 'rbl', club: 'FC Lipsia', season: 3 }] })); await sleep(800);
await libera(); ok(await momento('Due autografi'), '«Due autografi» si tocca'); let s = await scena(5000); ok(!s, 'due autografi e via: nessuna scena'); if (s) await salta();
const s1 = await giro('prima volta', '1'); await libera(); s = await scena(4000); ok(!s, 'dopo la chiusura non torna'); if (s) await salta();
if (s1) { const q = await salvato(); await page.evaluate(d => window.__CPM_CAREER.patch(d), { season: q.season + 2, week: q.week }); console.log(`  stagione ${q.season} -> ${q.season + 2}, settimana ${q.week}`); await sleep(900); await libera(); const s2 = await giro('due stagioni dopo', '2'); ok(!!s2 && s2.modo !== s1.modo, `la seconda volta la scena e' l'altra (${s1.modo}, ${s2 && s2.modo})`); }
ok(!pe.length, 'nessun errore in pagina ' + (pe[0] || ''));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso campetto-2816: ${guai.length} guai trovati` : 'ROSSO braccio rosso campetto-2816: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO campetto-2816 (${guai.length}): ${guai[0]}` : 'VERDE campetto-2816'); process.exit(guai.length ? 1 : 0);
