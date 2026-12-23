/* [giro 1550 · PO-1777] Guardiano: «Ingresso in campo» risponde anche se lo tocchi appena si aprono le Formazioni.
   Misurato giocando come un giocatore (CPU x4, testo grande, percorso vero __CPM_COMEVERO703): la preparazione del
   primo corpo della formazione era UN pezzo da 2,0-2,6 s (i gesti del corpo, _mkGestures) e il tocco su «Ingresso in
   campo» aspettava fino a 3 s. Ora quei gesti si preparano a passi (_mkGesturesG1550 in src/12) dentro il generatore
   delle formazioni. Giudica, per ogni pagina: il pezzo «formazione» piu' lungo dopo l'apertura delle Formazioni
   (__CPM_W720.log) e l'impronta dei gesti dei 22 corpi + arbitro (nomi, durate e tracce delle clip), che deve essere
   UGUALE fra verde e rosso. Rosso (__CPM_NO_G1550: gesti in un colpo, come prima) = pezzo lungo sopra il tetto.
   Uso: node ingresso-1550.mjs   (CPM_N pagine per braccio, default 3; CPU default 4) */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const CPU = +(process.env.CPU || 4), N = +(process.env.CPM_N || 3), TETTO = 1000;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
const tappa = async (page, re) => { const bb = await page.evaluate((s) => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && new RegExp(s, 'i').test(b.textContent)); if (!x) return null; const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, re.source); if (bb) await page.touchscreen.tap(bb[0], bb[1]); return !!bb; };
async function pagina(rosso) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((r) => { localStorage.setItem('cpm-testo-grande', '30'); window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; if (r) window.__CPM_NO_G1550 = 1; window.__CPM_W720 = { n: 0, log: [] }; }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  await sleep(1500);
  await tappa(page, /^\s*GIOCA LA PARTITA/);
  const ok = await page.waitForFunction(() => window.__CPM_PHASE() === 'formations', null, { timeout: 30000, polling: 100 }).then(() => true).catch(() => false);
  const F0 = await page.evaluate(() => performance.now());
  /* la preparazione e' finita quando per 6 s non arrivano pezzi «formazione» nuovi (tetto 90 s) */
  let last = -1, ferma = 0;
  for (let t = 0; t < 90 && ferma < 6; t++) { await sleep(1000); const n = await page.evaluate(() => (window.__CPM_W720.log || []).filter(x => x[0] === 'formazione').length); if (n === last && n > 0) ferma++; else ferma = 0; last = n; }
  const r = await page.evaluate((F0) => {
    const w = (window.__CPM_W720.log || []).filter(x => x[2] > F0 && x[0] === 'formazione').map(x => x[1]);
    const avs = (window.__CPM_AV1029 && window.__CPM_AV1029()) || [];
    const sig = (a) => { if (!a || !a.getClip) return '-'; const c = a.getClip(); let s = 0; for (const tr of c.tracks) { const v = tr.values; s += v.length; for (let i = 0; i < v.length; i += 97) s += Math.round(v[i] * 1000) / 1000; } return c.name + ':' + c.duration.toFixed(3) + ':' + c.tracks.length + ':' + s.toFixed(3); };
    const imp = avs.map(av => { if (!av) return '·'; const g = av.gestures || {}; const k = Object.keys(g).sort().map(n => n + '=' + sig(g[n])); for (const n of ['_gSterzL570', '_gDoppioL572', '_gRientroL575', '_gFintaL575', '_gVeloL578', '_idleDif']) k.push(n + '=' + sig(av[n])); if (av._gDifL582) for (const n of Object.keys(av._gDifL582).sort()) k.push('d582' + n + '=' + sig(av._gDifL582[n])); return k.join('|'); });
    let h = 0; const s = imp.join('\n'); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return { max: Math.round(Math.max(0, ...w)), n: w.length, corpi: avs.length, imp: (h >>> 0).toString(16), lun: s.length };
  }, F0);
  await ctx.close(); return { ok, ...r };
}
const out = { verde: [], rosso: [] };
for (let i = 0; i < N; i++) for (const arm of ['verde', 'rosso']) { const r = await pagina(arm === 'rosso'); out[arm].push(r); console.log(`${arm} pagina ${i + 1}: formazioni ${r.ok ? 'aperte' : 'NON aperte'} · pezzo «formazione» piu' lungo ${r.max} ms su ${r.n} · corpi ${r.corpi} · impronta gesti ${r.imp} (${r.lun} car.)`); }
await b.close(); srv.close();
const imps = new Set([...out.verde, ...out.rosso].map(r => r.imp)), err = [];
const cieco = [...out.verde, ...out.rosso].some(r => !r.ok || r.n < 3 || r.corpi < 20);
const vMax = Math.max(...out.verde.map(r => r.max)), rMax = Math.max(...out.rosso.map(r => r.max));
if (cieco) err.push('non giudicato: formazioni non aperte o corpi non preparati in qualche pagina');
if (vMax > TETTO) err.push(`verde: pezzo «formazione» ${vMax} ms > tetto ${TETTO}`);
if (rMax <= TETTO) err.push(`rosso: il pezzo lungo non si riproduce (${rMax} ms <= ${TETTO}): il guardiano non separa`);
if (imps.size !== 1) err.push(`gesti diversi fra le pagine: impronte ${[...imps].join(', ')}`);
console.log(`\nverde max ${vMax} ms · rosso max ${rMax} ms · tetto ${TETTO} ms · impronte ${imps.size}`);
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
console.log(err.length ? '❌ ROSSO ingresso-1550: ' + err.join(' · ') : '✅ VERDE ingresso-1550: corpi della formazione a passi (verde < tetto, rosso sopra), gesti identici');
process.exit(err.length ? 1 : 0);
