/* [giro 2167 · PO-2394] Guardiano: i gesti dei 22 non fermano il pre-partita.
   Misurato giocando come un giocatore (modelli accesi, CPU x2, 8 s di lettura del pre-partita): la scena nascosta del giro 1251
   costruiva i 23 corpi e nello STESSO compito i gesti dei 22 (_buildAvatars907 -> _mkGestures in un colpo): pre-partita fermo
   1,2-1,3 s mentre lo leggi. Ora i gesti dei 22 e dei portieri si preparano a passi dopo il compito (src/12, _job2167).
   Giudica, per ogni pagina: la parte in un colpo di _buildAvatars907 (testimone __CPM_T2167.sync) e l'impronta dei gesti dei 23
   corpi costruiti li' (nomi, durate e tracce delle clip), che deve essere UGUALE fra verde e rosso.
   Rosso (__CPM_NO_G2167: gesti in un colpo, come prima) = parte in un colpo sopra il tetto.
   Uso: node gesti-2167.mjs   (CPM_N pagine per braccio, default 3: il difetto della prima stesura usciva 1 pagina su 2-3; CPU default 4) */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const CPU = +(process.env.CPU || 4), N = +(process.env.CPM_N || 3);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
const tappa = async (page, re) => { const bb = await page.evaluate((s) => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && new RegExp(s, 'i').test(b.textContent)); if (!x) return null; const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, re.source); if (bb) await page.touchscreen.tap(bb[0], bb[1]); return !!bb; };
async function pagina(rosso) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((r) => { localStorage.setItem('cpm-testo-grande', '30'); window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; if (r) window.__CPM_NO_G2167 = 1; window.__CPM_T2167 = {}; window.__CPM_W720 = { n: 0, log: [] }; }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  const ok = await page.waitForFunction(() => window.__CPM_T2167 && window.__CPM_T2167.fine && window.__CPM_T2167.sync != null, null, { timeout: 120000, polling: 250 }).then(() => true).catch(() => false);
  const r = await page.evaluate(() => {
    const T = window.__CPM_T2167 || {}; const avs = T.list || [];
    const sig = (a) => { if (!a || !a.getClip) return '-'; const c = a.getClip(); let s = 0; for (const tr of c.tracks) { const v = tr.values; s += v.length; for (let i = 0; i < v.length; i += 97) s += Math.round(v[i] * 1000) / 1000; } return c.name + ':' + c.duration.toFixed(3) + ':' + c.tracks.length + ':' + s.toFixed(3); };
    const imp = avs.map(av => { if (!av) return '·'; const g = av.gestures || {}; const k = Object.keys(g).sort().map(n => n + '=' + sig(g[n])); for (const n of ['_gSterzL570', '_gDoppioL572', '_gRientroL575', '_gFintaL575', '_gVeloL578', '_idleDif']) k.push(n + '=' + sig(av[n])); if (av._gDifL582) for (const n of Object.keys(av._gDifL582).sort()) k.push('d582' + n + '=' + sig(av._gDifL582[n])); return k.join('|'); });
    let h = 0; const s = imp.join('\n'); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return { presto: T.presto, sync: T.sync, dopo: Math.round((T.fine || 0) - 0), corpi: avs.length, conGesti: avs.filter(a => a && a.gestures && Object.keys(a.gestures).length).length, imp: (h >>> 0).toString(16) };
  });
  await ctx.close(); return { ok, ...r };
}
const out = { verde: [], rosso: [] };
for (let i = 0; i < N; i++) for (const arm of ['verde', 'rosso']) { const r = await pagina(arm === 'rosso'); out[arm].push(r); console.log(`${arm} pagina ${i + 1}: ${r.ok ? '' : 'NON PREPARATA · '}corpi e gesti in un colpo ${r.sync} ms (presto ${r.presto}) · corpi ${r.corpi} (con gesti ${r.conGesti}) · impronta ${r.imp}`); }
await b.close(); srv.close();
const tutti = [...out.verde, ...out.rosso], imps = new Set(tutti.map(r => r.imp)), err = [];
if (tutti.some(r => !r.ok || r.corpi < 20 || r.conGesti < 20)) err.push('non giudicato: scena nascosta non preparata o gesti mancanti in qualche pagina');
const vMax = Math.max(...out.verde.map(r => r.sync)), rMin = Math.min(...out.rosso.map(r => r.sync));
/* il tetto e' relativo al rosso della stessa macchina: la parte in un colpo deve scendere almeno del 40% */
if (!(vMax <= 0.6 * rMin)) err.push(`verde ${vMax} ms non sta sotto il 60% del rosso (${rMin} ms): i gesti sono ancora nel compito`);
if (imps.size !== 1) err.push(`gesti diversi fra le pagine: impronte ${[...imps].join(', ')}`);
console.log(`\nverde max ${vMax} ms · rosso min ${rMin} ms · impronte ${imps.size}`);
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
console.log(err.length ? '❌ ROSSO gesti-2167: ' + err.join(' · ') : '✅ VERDE gesti-2167: i gesti dei 23 corpi a passi (verde sotto il 60% del rosso), gesti identici');
process.exit(err.length ? 1 : 0);
