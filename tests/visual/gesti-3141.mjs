/* [giro 3141 · PO-3368] Guardiano: i gesti dei corpi non si portano dietro gli interpolatori finche' non partono.
   Misurato (sonda del giro, memoria-275 con un contatore sulle azioni): all'avvio della 1a partita 8.328 AnimationAction vive su 69 corpi,
   225 piste l'una = 1,57 milioni di interpolatori (~60-80 MB di heap nell'istantanea del giro 3140), e a fine partita ne erano partite 424.
   Ora (src/12, GESTI PIGRI) l'azione nuova lascia andare gli interpolatori e li rifa' dalle piste alla prima attivazione.
   Giudica, per pagina, a gesti dei 23 corpi pronti (stessa partita del giro 2167):
   A) interpolatori vivi sui mixer dei corpi: il verde deve stare sotto il 20% del rosso (heap dopo GC stampato, non giudicato: rumore ±25 MB);
   B) le POSE: per 4 corpi di movimento e i portieri, ogni gesto (e le sue varianti specchiate) suonato da solo a peso 1 in tre istanti;
      impronta di posizione e rotazione di ogni osso. Deve essere UGUALE fra tutte le pagine dei due bracci.
   Rosso (__CPM_NO_G3141: interpolatori subito, com'era) = interpolatori sopra il tetto. Una pagina in piu' col braccio ROTTO
   (__CPM_ROTTO3141: interpolatori rifatti senza il legame al mixer) deve dare pose DIVERSE: se no la prova delle pose non vede niente.
   Uso: node gesti-3141.mjs   (CPM_N pagine per braccio, default 2; CPU default 2) */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const CPU = +(process.env.CPU || 2), N = +(process.env.CPM_N || 2);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
const tappa = async (page, re) => { const bb = await page.evaluate((s) => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && new RegExp(s, 'i').test(b.textContent)); if (!x) return null; const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, re.source); if (bb) await page.touchscreen.tap(bb[0], bb[1]); return !!bb; };
async function pagina(rosso) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((r) => { localStorage.setItem('cpm-testo-grande', '30'); window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; if (r === true) window.__CPM_NO_G3141 = 1; if (r === 'rotto') window.__CPM_ROTTO3141 = 1; window.__CPM_T2167 = {}; window.__CPM_A3141 = { pigre: 0, fatte: 0 }; window.__CPM_W720 = { n: 0, log: [] }; }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  const ok = await page.waitForFunction(() => window.__CPM_T2167 && window.__CPM_T2167.fine && window.__CPM_T2167.sync != null, null, { timeout: 120000, polling: 250 }).then(() => true).catch(() => false);
  const r = await page.evaluate(async () => {
    const T = window.__CPM_T2167 || {}; const avs = (T.list || []).filter(Boolean); const mixers = new Set(avs.map(a => a.mx).filter(Boolean));
    let ip = 0, az = 0, pigre = 0; for (const mx of mixers) for (const a of (mx._actions || [])) { az++; const n = a._interpolants ? a._interpolants.length : 0; ip += n; if (!n && a._clip && a._clip.tracks.length) pigre++; }
    for (let i = 0; i < 3; i++) { if (window.gc) window.gc(); await new Promise(r => setTimeout(r, 200)); }
    const heap = Math.round(performance.memory.usedJSHeapSize / 1e6);
    const scelti = [...avs.filter(a => !a._isGk).slice(0, 4), ...avs.filter(a => a._isGk)]; const righe = []; let gesti = 0;
    for (const av of scelti) { const mx = av.mx; if (!mx) continue; const root = mx.getRoot(); const ossa = []; root.traverse(o => { if (o.isBone) ossa.push(o); });
      const g = Object.assign({}, av.gestures || {}); for (const k of ['_gSterzL570', '_gDoppioL572', '_gRientroL575', '_gFintaL575', '_gVeloL578', '_idleDif']) if (av[k] && av[k].getClip) g[k] = av[k]; if (av._gDifL582) for (const k in av._gDifL582) if (av._gDifL582[k]) g['dif.' + k] = av._gDifL582[k];
      for (const k of Object.keys(g).sort()) { const a = g[k]; if (!a || !a.getClip) continue; const c = a.getClip(); gesti++; mx.stopAllAction(); a.reset(); a.setEffectiveWeight(1); a.play(); let h = 0;
        for (const f of [0.1, 0.4, 0.75]) { a.time = (c.duration || 1) * f; mx.update(0); for (const o of ossa) { const v = [o.position.x, o.position.y, o.position.z, o.quaternion.x, o.quaternion.y, o.quaternion.z, o.quaternion.w]; for (const x of v) h = (h * 31 + Math.round(x * 1e5)) | 0; } }
        righe.push(k + '=' + c.name + ':' + (h >>> 0).toString(16)); } }
    let H = 0; const s = righe.join('\n'); for (let i = 0; i < s.length; i++) H = (H * 31 + s.charCodeAt(i)) | 0;
    return { corpi: avs.length, mixer: mixers.size, azioni: az, pigre, ip, heap, gesti, pose: (H >>> 0).toString(16), cont: window.__CPM_A3141 };
  });
  await ctx.close(); return { ok, ...r };
}
const out = { verde: [], rosso: [], rotto: [] };
for (let i = 0; i <= N; i++) for (const arm of (i < N ? ['verde', 'rosso'] : ['rotto'])) { const r = await pagina(arm === 'rosso' ? true : arm === 'rotto' ? 'rotto' : false); out[arm].push(r); console.log(`${arm} pagina ${i + 1}: ${r.ok ? '' : 'NON PREPARATA · '}corpi ${r.corpi} · mixer ${r.mixer} · azioni ${r.azioni} (senza interpolatori ${r.pigre}) · interpolatori ${r.ip} · heap dopo GC ${r.heap} MB · gesti provati ${r.gesti} · pose ${r.pose}`); }
await b.close(); srv.close();
const tutti = [...out.verde, ...out.rosso], rotte = out.rotto.map(r => r.pose), pose = new Set(tutti.map(r => r.pose)), err = [];
if (tutti.some(r => !r.ok || r.corpi < 20 || r.gesti < 100)) err.push('non giudicato: gesti dei corpi non pronti o troppo pochi gesti provati in qualche pagina');
const vMax = Math.max(...out.verde.map(r => r.ip)), rMin = Math.min(...out.rosso.map(r => r.ip));
if (!(vMax <= 0.2 * rMin)) err.push(`interpolatori del verde ${vMax} non stanno sotto il 20% del rosso (${rMin})`);
if (pose.size !== 1) err.push(`pose diverse fra le pagine: impronte ${[...pose].join(', ')}`);
if (out.rotto.some(r => !r.ok || r.gesti < 100)) err.push('non giudicato: braccio rotto senza gesti');
else if (rotte.some(p => pose.has(p))) err.push(`il braccio rotto (__CPM_ROTTO3141, interpolatori senza legame) ha le stesse pose del verde: la prova delle pose e' cieca`);
const hv = out.verde.map(r => r.heap), hr = out.rosso.map(r => r.heap);
console.log(`\ninterpolatori verde max ${vMax} · rosso min ${rMin} · heap verde ${hv.join('/')} MB · rosso ${hr.join('/')} MB · impronte delle pose ${pose.size} · braccio rotto ${rotte.join('/')}`);
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
console.log(err.length ? '❌ ROSSO gesti-3141: ' + err.join(' · ') : '✅ VERDE gesti-3141: interpolatori solo per i gesti partiti (verde sotto il 20% del rosso), pose identiche gesto per gesto');
process.exit(err.length ? 1 : 0);
