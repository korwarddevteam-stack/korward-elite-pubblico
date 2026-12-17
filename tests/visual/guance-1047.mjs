#!/usr/bin/env node
/* [giro 1047 · PO-1249] GUARDIANO guance-1047 (npm run guance-1047): al tramonto il davanti delle teste cotte non ha chiazze grigie a poligoni,
   a NESSUNA posa della testa. Seguito di guance-627, che fotografava ogni volto UNA volta: la testa si muove, il sole basso la prende a angoli
   diversi e il verde oscillava 0-26 % fra due corse (sonda-1047.mjs: 2,4 → 7,9 % sullo stesso volto, stessa pagina).
   Qui ogni braccio apre il ritiro al tramonto e fa PASSATE passate da 6 primi piani (testimone 532: resa con le luci e ritratto cotto sugli
   STESSI pixel), cioe' ogni volto a piu' pose; la misura e' quella di guance-627 (sonda-627.guance: pixel oltre 12 L* sotto il ritratto,
   tolta la mediana del viso, nelle colonne <30 % e >70 %, righe 25-95 %).
   VERDE: almeno MIN_F primi piani misurati, ognuno al massimo SOGLIA_V % · ROSSO (window.__CPM_NO_G1047, normali del solo giro 627):
   almeno 2 primi piani sopra SOGLIA_R %. «Non giudicato» = rosso.
   Uso: node guance-1047.mjs · CPM_SOLO=verde|rosso · CPM_PASSATE=3 · CPM_FOTO=cartella (salva resa e ritratto). */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, vaiAllaFoto } from './misura-489.mjs';
import { passata, attendiTeste } from './misura-532.mjs';
import { guance } from './sonda-627.mjs';
import fs from 'node:fs';
const SOGLIA_V = 2, SOGLIA_R = 5, MIN_F = 12, PASSATE = +(process.env.CPM_PASSATE || 3), SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(','), FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {}, ko = [];
async function braccio(k, flags) { const w = { __CPM_GLB: true, __CPM_TOD: 'dusk' }; for (const f of flags) w[f] = 1;
  const { ctx, page, err } = await apriRitiro(b, port, w); const v = [];
  try { await attendiPronta(page);
    await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.uomini.length && D.uomini.every(u => { const h = u.av.userData.cpmNativeHair; return h && h.applied; }); }, null, { timeout: 60000 }).catch(() => {});
    await vaiAllaFoto(page); await sleep(3000); const attesa = await attendiTeste(page);
    for (let g = 0; g < PASSATE; g++) { const r = await passata(page, 'ritiro', 6); if (r.errore) { await sleep(700); continue; }
      (r.foto || []).forEach((f, i) => { if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${FOTO}/${k}-p${g}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); }
        const m = guance(f.resa, f.ritratto, 12); if (m && m.guance != null) v.push(m.guance); });
      await sleep(1500); }
    return { v, attesa, err: err.slice(0, 3) };
  } catch (e) { return { v, errore: String(e && e.message || e).slice(0, 200) }; } finally { await ctx.close(); } }
if (SOLO.includes('verde')) out.verde = await braccio('verde', []);
if (SOLO.includes('rosso')) out.rosso = await braccio('rosso', ['__CPM_NO_G1047']);
await b.close(); srv.close();
fs.mkdirSync('out/g1047', { recursive: true }); fs.writeFileSync('out/g1047/guance-1047.json', JSON.stringify(out, null, 1));
for (const k in out) console.log(`${k}: ${out[k].errore ? 'errore ' + out[k].errore + ' · ' : ''}pixel scuri nelle guance % per primo piano ${JSON.stringify(out[k].v)}`);
if (out.verde) { const o = out.verde;
  if (o.v.length < MIN_F) ko.push(`verde · non giudicato: primi piani misurati ${o.v.length} < ${MIN_F}${o.errore ? ' (' + o.errore + ')' : ''}`);
  else { const mx = Math.max(...o.v); if (mx > SOGLIA_V) ko.push(`verde · un primo piano ha ${mx} % di pixel scuri nelle guance (> ${SOGLIA_V})`); }
  (o.err || []).forEach(e => ko.push(`verde · errore di pagina: ${e}`)); }
if (out.rosso) { const o = out.rosso;
  if (o.v.length < MIN_F) ko.push(`rosso · non giudicato: primi piani misurati ${o.v.length} < ${MIN_F}`);
  else if (o.v.filter(x => x > SOGLIA_R).length < 2) ko.push(`rosso · le chiazze non si vedono: ${JSON.stringify(o.v)} (servono 2 primi piani sopra ${SOGLIA_R} %)`); }
if (ko.length) { console.log('❌ guance-1047'); ko.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ guance-1047 verde (e il rosso si vede)');
