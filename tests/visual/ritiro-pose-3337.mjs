#!/usr/bin/env node
/* [giro 3337 · PO-3564, Antonio 28/12 «T pose e volano»] NESSUNO A T NEL RITIRO. Tutte le pagine del racconto dal percorso vero, a ogni fotogramma, ogni corpo della scena:
   PESO = somma dei pesi delle clip attive: sotto 1 il corpo scivola verso la posa di costruzione, braccia a T e gambe ferme (e se cammina, scivola sul prato).
   SUOLE = quota della punta del piede piu' basso del portiere in guardia e del preparatore. Verde: nessun corpo sotto 0,85 di peso per piu' di 0,2 s, quota entro 6 cm (3 e' il piede a terra; misurato 2,8-3,2).
   Rosso (__CPM_NO_G3337): almeno un corpo a T per oltre un secondo e almeno uno staccato dal prato. Uso: node ritiro-pose-3337.mjs [stagioni] ; CPM_SOLO=verde|rosso ; CPM_FOTO=cartella */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca, SAVE489 } from './misura-489.mjs';
const ST = (process.argv[2] || '6,9').split(',').map(Number), SOLO = process.env.CPM_SOLO || '', FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const sonda = () => { const W = window.__P3337 = { c: {}, fot: 0 }; let t0 = 0; const T = window.THREE, V = () => new T.Vector3(), a = V(), b = V(), c = V(), d = V(), e = V();
  const passo = t => { requestAnimationFrame(passo); const D = window.__CPM_R481_DBG, sc = (window.__CPM_R518 || {}).scena; if (!D || !D.uomini || !sc) { t0 = 0; return; } const dt = t0 ? Math.min(0.25, (t - t0) / 1000) : 0; t0 = t; W.fot++;
    const L = D.uomini.map((u, i) => ({ av: u.av, mx: u.mx, n: (u.o && (u.o.ruolo || u.o.slot)) + '' })).concat((D.S && D.S.tif701 || []).map((f, i) => ({ av: f.av, mx: f.mx, n: 'tifoso' + i })));
    for (const u of L) { if (!u.av || !u.av.visible) continue; if (!u.av._o3337) { const O = {}; u.av.traverse(o => { if (o.isBone && !O[o.name]) O[o.name] = o; }); u.av._o3337 = O; } const O = u.av._o3337; if (!O.upperarm_l || !O.pelvis) continue;
      let p = 0; if (u.mx) for (let i = 0; i < u.mx._nActiveActions; i++) p += u.mx._actions[i].getEffectiveWeight(); const y = Math.min(...['ball_l', 'ball_r'].map(n => O[n].getWorldPosition(a).y)), k = sc + ' ' + u.n, r = W.c[k] || (W.c[k] = { s: 0, peso: 0, min: 9, su: [] });
      r.s += dt; if (u.mx && p < 0.85) r.peso += dt; r.min = Math.min(r.min, p); r.su.push(+y.toFixed(3)); } }; requestAnimationFrame(passo); };
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
const giro = async (st, rosso) => { const save = JSON.parse(JSON.stringify(SAVE489)); save.player.season = st;
  const { ctx, page, err } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_G2794: 1, ...(rosso ? { __CPM_NO_G3337: 1 } : {}) }, { viewport: { width: 384, height: 758 } }, save); await attendiPronta(page); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 40000 }).catch(() => {}); await page.evaluate(sonda); const S = [];
  for (let k = 0; k < 14; k++) { await sleep(k ? 7000 : 4000); S.push(await page.evaluate(() => (window.__CPM_R518 || {}).scena)); if (FOTO) await page.screenshot({ path: `${FOTO}/${rosso ? 'rosso' : 'verde'}-${st}-${k}-${S[k]}.png` }); if (!(await clicca(page, '^Avanti'))) break; }
  const W = await page.evaluate(() => window.__P3337); await ctx.close(); const R = Object.entries(W.c).map(([k, r]) => { r.su.sort((x, y) => x - y); return { k, s: +r.s.toFixed(1), peso: +r.peso.toFixed(2), min: +r.min.toFixed(2), suola: r.su[r.su.length >> 1] }; });
  return { S, R, fot: W.fot, err }; };
const lavori = []; for (const st of ST) for (const rosso of [false, true]) if (!SOLO || (SOLO === 'rosso') === rosso) lavori.push([st, rosso]);
const es = []; for (let i = 0; i < lavori.length; i += 2) es.push(...await Promise.all(lavori.slice(i, i + 2).map(async ([st, rosso]) => ({ st, rosso, ...(await giro(st, rosso)) }))));
for (const r of es) { const male = r.R.filter(x => x.peso > 0.2).sort((x, y) => y.peso - x.peso), aT = r.R.filter(x => x.peso > 1), alti = r.R.filter(x => /^(scatti|partitella|coni) gk$|^stretching staff$/.test(x.k) && x.suola > 0.06); const visto = r.S.length >= 7 && r.R.length > 40, ok = visto && !r.err.length && (r.rosso ? aT.length > 0 && alti.length > 0 : !male.length && !alti.length); if (!ok) ko++;
  console.log(`${ok ? '✓' : '✗'} ${r.rosso ? 'ROSSO' : 'verde'} stagione ${r.st}: ${r.S.length} pagine (${r.S.join(' ')}), ${r.R.length} corpi, ${r.fot} fotogrammi · verso la posa di costruzione ${male.length}, a T oltre 1 s ${aT.length}, staccati dal prato ${alti.length}${alti.length ? ' (' + alti.map(x => x.k + ' ' + x.suola).join(', ') + ')' : ''}` + (male.length ? ' · ' + male.slice(0, 12).map(x => `${x.k}: ${x.peso}s peso minimo ${x.min}`).join(' | ') : '') + (r.err.length ? ' ERRORI ' + r.err[0] : ''));
  if (process.env.CPM_SUOLE) { const q = {}; for (const x of r.R) (q[x.k.split(' ')[0]] = q[x.k.split(' ')[0]] || []).push(x.k.split(' ')[1] + ':' + x.suola); for (const s in q) console.log('  suole', s, q[s].join(' ')); } }
await b.close(); srv.close(); console.log(ko ? '✗ ritiro-pose-3337' : '✅ ritiro-pose-3337'); process.exit(ko ? 1 : 0);
