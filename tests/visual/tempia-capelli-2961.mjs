#!/usr/bin/env node
/* GUARDIANO [giro 2961 · PO-3188 «migliora tutti i dettagli 3D»] I CAPELLI SCENDONO DAVANTI ALL'ORECCHIO. Banco teste-470, quattro stempiati: quota di capelli (copertura cotta) nella striscia davanti all'orecchio
   (77-86 gradi dal davanti, da 2 a 35 mm sopra gli occhi), il lato peggiore. Verde: almeno 80 % su ogni testa. Rosso __CPM_NO_G2961: al massimo 45 % su almeno tre teste su quattro.
   Controllo: un rasato e un afro non stempiato restano identici nei due bracci, punto per punto.   Uso: npm run tempia-capelli-2961. Uscita 0 = verde. */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const MAN = JSON.parse(fs.readFileSync(new URL('../../assets/portraits/ai/manifest.json', import.meta.url))), PELLE = JSON.parse(fs.readFileSync(new URL('../../tools/ritratti/pelle-225.json', import.meta.url)));
const ST = [336, 37, 822, 329], FERME = [809, 663], R = { verde: {}, rosso: {} }, err = [], srv = await startServer(), b = await launchBrowser();
const giro = async (k, L) => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(); p.on('pageerror', e => err.push(k + ': ' + String(e).slice(0, 160))); if (k === 'rosso') await p.addInitScript(() => { window.__CPM_NO_G2961 = 1; });
  await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`); await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 });
  for (const n of L) R[k][n] = await p.evaluate(async ([n, file, pelle]) => { const c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now(), U = () => c.av.userData.testa470; while (!(U() && U().pronta && U().geo) && performance.now() - t0 < 30000) await new Promise(r => setTimeout(r, 30));
    const Q = U() && U().rit && U().rit.cotta; if (!Q || !Q.cov8) return null; const S = TESTE470, A = S.atl, C = Q.cov8, N = [0, 0], T = [0, 0]; let h = 7; for (let i = 0; i < C.length; i += 1) h = (h * 31 + C[i]) >>> 0;
    for (let a = 0; a < A.lista.length; a += 3) { const i = A.lista[a], x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.EY, z = A.pos[i * 3 + 2] - S.CZ, az = Math.atan2(Math.abs(x), z) * 180 / Math.PI; if (az < 77 || az > 86 || y < .002 || y > .035 || A.or[i] > .1) continue; const s = x > 0 ? 1 : 0; N[s]++; T[s] += C[i] / 255; }
    return { h, punti: Math.min(...N), quota: +(100 * Math.min(T[0] / (N[0] || 1), T[1] / (N[1] || 1))).toFixed(1), dT: (U().mod && U().mod.dTemp || []).map(v => +(v * 1000).toFixed(1)) }; }, [n, '../../' + MAN.find(x => +x.id.replace(/\D/g, '') === n).file, PELLE[n] || null]); await ctx.close(); };
await Promise.all([giro('verde', [...ST, ...FERME]), giro('rosso', [...ST, ...FERME])].map(q => q.catch(e => err.push(String(e).slice(0, 200))))); await b.close(); srv.close();
let ok = !err.length, basse = 0; for (const e of err) console.log('errore', e); const no = t => { ok = false; return '  <- NO: ' + t; };
for (const n of ST) { const v = R.verde[n], r = R.rosso[n]; if (!v || !r || v.punti < 40) { console.log(`  ${n}: NON GIUDICATO`, JSON.stringify([v, r])); ok = false; continue; } if (r.quota <= 45) basse++; console.log(`  ${n}: capelli davanti all'orecchio ${v.quota} % | rosso ${r.quota} % · punti ${v.punti} · tempia ${v.dT}${v.quota >= 80 ? '' : no('tempia vuota')}`); }
for (const n of FERME) { const v = R.verde[n], r = R.rosso[n]; console.log(`  ${n} (controllo): ${v && r && v.h === r.h ? 'identico' : no('e\' cambiato')} ${v && v.dT}`); }
if (basse < 3) console.log(no('il rosso non separa'));
console.log(ok ? '✅ VERDE tempia-capelli-2961' : '❌ ROSSO tempia-capelli-2961'); process.exit(ok ? 0 : 1);
