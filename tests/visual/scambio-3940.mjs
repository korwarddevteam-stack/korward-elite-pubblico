#!/usr/bin/env node
/* [giro 3940 · PO-4167, Antonio 30/12 «Lo scambio di maglia deve essere un po' più naturale e fluido. Poi sembra che hanno le mani e il braccio spezzato»]
   GUARDIANO DELLO SCAMBIO DI MAGLIA (corpi accesi, 412x915, passo fisso 1/60 s, ossa dei due corpi a ogni fotogramma: misura-1025.mjs, testimone __CPM_J3940).
   A braccia: a ogni fotogramma e per le quattro braccia il polso piega al massimo POLSO gradi, la mano gira sull'avambraccio al massimo TORS gradi, il gomito
     resta una cerniera (scarto di lato entro LATO, piega fra 5 e 150); B fluidita': nessuna mano oltre SALTO u/s, nessun gomito oltre GOMITO u/s, corpo mai immobile;
   C i due sono sfasati (la maglia dell'eroe passa la testa 0,25-0,8 s prima); D piedi: il sinistro non si muove, il destro fa un solo passo nel saluto finale;
   E la maglia sale e scende a poco a poco (8 quote per verso e per corpo) e alla fine ognuno indossa quella dell'altro, e i due corpi si disegnano in ogni fotogramma; F nel passaggio le due maglie vere si
   vedono insieme, aperte; H la maglia in mano resta grande; G la stretta: destre a contatto, sinistra sul braccio dell'altro lontana dal viso, nessun braccio dentro il busto dell'altro.
   ROSSO (__CPM_NO_G3940: la scena di prima) deve cadere in A e C; ROSSO3984 (__CPM_NO_G3984) deve cadere in P. CPM_SOLO=verde|rosso|rosso3984.
   P (giro 3984) nessun braccio passa la maglia in mano. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
/* misurato: verde polso 29, torsione 47, lato 12, mano 2,2 u/s, gomito 1,9 u/s; prima polso 117, torsione 179, gomito 5,0 u/s */
const PUGNO_S = 0.2, PUGNO_Q = 0.06, POLSO = 40, TORS = 65, LATO = 18, SALTO = 3.2, GOMITO = 3, SOLO = process.env.CPM_SOLO || '';
const BF = [0, 0, -0.3029, 0.953], BH = [-0.713, 0.0712, 0.1073, 0.6892], G = 180 / Math.PI;
const inv = q => [-q[0], -q[1], -q[2], q[3]], mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const asseX = q => { const [x, y, z, w] = q; return [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)]; };
const giro = q => { const a = 2 * Math.atan2(q[0], q[3]) * G; return ((a + 540) % 360) - 180; }, sub = (a, b) => a.map((v, i) => v - b[i]), lung = v => Math.hypot(...v), d3 = (a, b) => lung(sub(a, b));
const angolo = (u, v) => Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (lung(u) * lung(v) || 1)))) * G;
function misura(R, nuova) {
  const L = (R.raw || []).filter(r => r[0] >= 0.1 && r[3] && r[4] && r[3].j && r[4].j), N = { fotogrammi: L.length, tMax: R.tMax }, mx = { polso: [0], tors: [0], lato: [0], mano: [0], gomito: [0] }, su = (k, v, d) => { if (v > mx[k][0]) mx[k] = [+v.toFixed(1), d]; };
  let pMin = 999, pMax = -999; const alto = [null, null]; let fermo = 0, fermoMax = 0;
  L.forEach((r, i) => { const p = L[i - 1], dt = p ? r[0] - p[0] : 0, ok = dt > 0.008 && dt < 0.03; let mosso = 0;
    [3, 4].forEach((b, bi) => { let testa = 0; for (const l of ['l', 'r']) { const j = r[b].j[l], d = `${r[0]} ${bi ? 'avversario' : 'eroe'} ${l}`; const a = asseX(j.qF);
      su('lato', Math.abs(Math.asin(Math.max(-1, Math.min(1, a[2]))) * G), d); const f = Math.atan2(-a[1], a[0]) * G; pMin = Math.min(pMin, f); pMax = Math.max(pMax, f);
      su('polso', angolo(sub(j.H, j.F), sub(j.M, j.H)), d); su('tors', Math.abs(giro(mul(inv(BH), j.qH))), d); su('tors', Math.abs(giro(mul(inv(BF), j.qF))) , d);
      if (j.H[1] > r[b].te[1] + 0.12) testa++;
      if (ok) { const q = p[b].j[l], v = d3(j.H, q.H) / dt; su('mano', v, d); su('gomito', d3(j.F, q.F) / dt, d); mosso = Math.max(mosso, v); } }
      if (testa === 2 && alto[bi] == null) alto[bi] = r[0]; });
    if (ok && r[0] < 10.4) { fermo = mosso < 0.004 ? fermo + dt : 0; fermoMax = Math.max(fermoMax, fermo); } });
  for (const k in mx) N[k] = mx[k].join(' a '); N.piega = `${pMin.toFixed(0)}..${pMax.toFixed(0)}`; N.sfasa = alto.every(x => x != null) ? +(alto[1] - alto[0]).toFixed(2) : null; N.fermo = +fermoMax.toFixed(2);
  const ko = []; const no = (c, m) => ko.push(`${c}: ${m}`);
  if (!(L.length > 400) || !(R.tMax >= (nuova ? 10.6 : 8.6))) { no('Z', `scena non giocata fino in fondo (${L.length} fotogrammi, t ${R.tMax}), non giudicato`); return { ko, N }; }
  if (!(mx.polso[0] <= POLSO)) no('A', `polso piegato di ${N.polso} (max ${POLSO})`); if (!(mx.tors[0] <= TORS)) no('A', `mano o avambraccio girati di ${N.tors} (max ${TORS})`);
  if (!(mx.lato[0] <= LATO) || !(pMin >= 5 && pMax <= 150)) no('A', `gomito fuori cerniera: lato ${N.lato}, piega ${N.piega}`);
  if (!(mx.mano[0] <= SALTO) || !(mx.gomito[0] <= GOMITO)) no('B', `scatto: mano ${N.mano} u/s, gomito ${N.gomito} u/s`); if (!(fermoMax <= 0.25)) no('B', `braccia immobili per ${N.fermo} s`);
  if (!(N.sfasa >= 0.25 && N.sfasa <= 0.8)) no('C', `i due si tolgono la maglia insieme (sfasamento ${N.sfasa} s)`);
  let sx = 0, dx = 0, passo = [0, 0]; [3, 4].forEach((b, i) => { const z = L[0][b]; for (const r of L) { sx = Math.max(sx, d3(r[b].foot_l, z.foot_l)); const v = d3(r[b].foot_r, z.foot_r); if (r[0] < 8.45) dx = Math.max(dx, v); passo[i] = Math.max(passo[i], v); } });
  N.piedi = `sinistro ${(sx * 1000).toFixed(1)} mm, destro prima del passo ${(dx * 1000).toFixed(1)} mm, passo ${passo.map(x => x.toFixed(2)).join('/')}`;
  if (!(sx <= 0.002 && dx <= 0.002) || !passo.every(x => x >= 0.05 && x <= 0.25)) no('D', `piedi: ${N.piedi}`);
  const V = L.filter(r => r[5] && r[5].v39); const quote = (i, a) => new Set(V.filter(r => r[5].v39.f[i] === a && r[5].v39.h[i] != null).map(r => r[5].v39.h[i])).size;
  const spariti = V.filter(r => !(r[5].v39.vis[0] && r[5].v39.vis[1])).map(r => r[0]); N.spariti = spariti.length; if (spariti.length) no('E', `un corpo sparisce a ${spariti.slice(0, 5).join(', ')} s`);
  N.quote = [0, 1].map(i => `${quote(i, 1)}/${quote(i, 3)}`).join(' '); const m0 = V.length && V[0][5].v39.m, m1 = V.length && V[V.length - 1][5].v39.m; N.maglie = m0 && m1 ? `${m0} > ${m1}` : null;
  if (!V.length || [0, 1].some(i => quote(i, 1) < 8 || quote(i, 3) < 8)) no('E', `la maglia non sale e scende a poco a poco (${N.quote})`); if (!m0 || !m0[0] || m0[0] === m0[1] || m1[0] !== m0[1] || m1[1] !== m0[0]) no('E', `maglie non scambiate (${N.maglie})`);
  const st = L.filter(r => r[5] && Array.isArray(r[5].st)), aperte = st.filter(r => r[5].st.every(c => typeof c[6] === 'number' && c[6] >= 0.98)); N.stoffe = `${st.length} insieme, ${aperte.length} aperte`;
  if (!(st.length >= 60) || !(aperte.length >= 25)) no('F', `le due maglie non si vedono insieme (${N.stoffe})`);
  /* H [Antonio 30/12 «le maglia diventano piccolissime nello scambio»] la maglia in mano non scende mai sotto meta' altezza (prima 0,16) */
  const gr = [0, 1].map(i => V.map(r => (r[5].v39.g || [])[i]).filter(x => typeof x === 'number')); N.grandezza = gr.map(g => g.length ? `${Math.min(...g).toFixed(2)}..${Math.max(...g).toFixed(2)} (${g.length})` : 'mai').join(' ');
  if (gr.some(g => g.length < 100 || Math.min(...g) < 0.45 || Math.max(...g) > 1.25)) no('H', `maglia rimpicciolita o tirata (${N.grandezza})`);
  const T = L.filter(r => r[0] >= 9.4 && r[0] <= 10), S1 = L.filter(r => r[0] >= 1 && r[0] <= 1.6), palmi = Q => Q.length ? Math.max(...Q.map(r => d3(r[3].hr, r[4].hr))) : 9; let viso = 9, busto = 0;
  for (const r of T) viso = Math.min(viso, d3(r[3].hl, r[4].te), d3(r[4].hl, r[3].te)); for (const [t, a, o] of ((R.extra && R.extra.a) || [])) if (t >= 0.1) for (const X of [a, o]) if (Array.isArray(X)) for (const [, d] of X) busto = Math.max(busto, d);
  N.stretta = `polsi ${palmi(S1).toFixed(2)} e ${palmi(T).toFixed(2)}, viso ${viso.toFixed(2)}, braccio dentro ${busto.toFixed(3)}`;
  if (!(palmi(S1) <= 0.24 && palmi(T) <= 0.24)) no('G', `le destre non si stringono (${N.stretta})`); if (!(viso >= 0.18) || !(busto <= 0.05) || !((R.extra && R.extra.a) || []).length) no('G', `braccio sul viso o dentro il busto (${N.stretta})`);
  /* P [giro 3984 · PO-4211, Antonio 30/12 «nello scambio delle maglie il pugno dell'eroe entra attraverso la maglia che ha scambiato»] nessun braccio passa la
     maglia in mano (oltre 4 cm di braccio al di la' della tela, fuori dalla stoffa stretta nel pugno e dalle maniche infilate) per piu' di PUGNO_S secondi di fila,
     ne' in piu' del PUGNO_Q dei fotogrammi; prima 0,6 s di fila a 24 cm. Testimone __CPM_PUGNO3984, sonda misura-3984.mjs */
  const P84 = (R.extra && R.extra.b) || [], pz = [0, 1].map(() => ({ n: 0, su: 0, fila: 0, mx: 0, max: 0, da: null }));
  for (const r of P84) for (const i of [0, 1]) { const v = r[1 + i]; if (!Array.isArray(v)) continue; const z = pz[i]; z.n++; z.max = Math.max(z.max, v[0]);
    if (v[0] > 0.04) { z.su++; if (z.da == null || r[0] - z.u > 0.05) z.da = r[0]; z.u = r[0]; z.mx = Math.max(z.mx, z.u - z.da + 1 / 60); } }
  N.pugno = pz.map((z, i) => `${i ? 'avversario' : 'eroe'} ${z.su}/${z.n} di fila ${z.mx.toFixed(2)} s max ${(z.max * 100).toFixed(1)} cm`).join(' · ');
  if (pz.some(z => z.n < 200) || pz.some(z => z.mx > PUGNO_S || z.su > PUGNO_Q * z.n)) no('P', `un braccio passa la maglia in mano (${N.pugno})`);
  return { ko, N };
}
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); let esito = 0;
try {
  for (const braccio of ['verde', 'rosso', 'rosso3984']) { if (SOLO && SOLO !== braccio) continue; const nuova = braccio !== 'rosso', r84 = braccio === 'rosso3984';
    const R = await misuraScambio(b, port, { nuova, flag: ['__CPM_J3940', '__CPM_PEN3325', '__CPM_PUGNO3984', ...(r84 ? ['__CPM_NO_G3984'] : [])], fine: nuova ? 10.8 : 9.2, raw: true, tag: braccio + '3940', extra: p => p.evaluate(() => ({ a: window.__CPM_P3325 || [], b: window.__CPM_P3984 || [] })) });
    if (R.err) { console.log(`NO ${braccio}: ${R.err}`); esito = 1; continue; }
    const { ko, N } = misura(R, nuova); console.log(braccio.toUpperCase(), JSON.stringify(N)); ko.forEach(k => console.log('  - ' + k));
    if (r84) { const visto = ko.some(k => k.startsWith('P:')) && !ko.some(k => k.startsWith('Z')); if (!visto) esito = 1; console.log(visto ? 'ROSSO 3984 (__CPM_NO_G3984): pugno nella maglia visto' : 'ROSSO 3984 NON VISTO'); }
    else if (nuova) { if (ko.length) esito = 1; console.log(ko.length ? 'VERDE: NON passa' : 'VERDE: passa'); }
    else { const visto = ['A', 'C'].every(c => ko.some(k => k.startsWith(c + ':'))) && !ko.some(k => k.startsWith('Z')); if (!visto) esito = 1; console.log(visto ? 'ROSSO: difetto visto' : 'ROSSO NON VISTO'); } }
} finally { await b.close().catch(() => {}); srv.close(); }
console.log(esito ? 'SCAMBIO-3940 ROSSO' : 'SCAMBIO-3940 VERDE'); process.exit(esito);
