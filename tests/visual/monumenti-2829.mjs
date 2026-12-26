#!/usr/bin/env node
/* [giro 2829 · PO-3056, Antonio 26/12 «2/3 cose fondamentali ci devono essere per città»] GUARDIANO: I MONUMENTI ITALIANI NEL PANORAMA DIPINTO (pullman, aereo, autografi, uffici...).
   (A) ogni citta' italiana ha almeno due segni riconoscibili nel panorama (alberi e case non contano); (B) i monumenti aggiunti si VEDONO di giorno, al tramonto e di notte:
   accesi e spenti, attorno al loro posto cambia almeno lo 0,12% della tela; (C) nessun colore bruciato: meno dell'8% dei punti cambiati e' bianco pieno;
   (D) il panorama resta sotto i 400 ms; (E) nella parata quei segni non ci sono, stanno gia' lungo la via in 3D.
   ROSSO: npm run monumenti-2829:rosso (window.__CPM_NO_G2829) → (B) deve fallire su tutte. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_NO_G2829 === '1' || process.argv.includes('--rosso'), srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } });
let male = 0; const no = m => { male++; console.log('✗ ' + m); }, pe = [];
await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
const r = await page.evaluate(rosso => {
  const S = eval('SEGNI2829'), MO = eval('MONU2758'), FO = eval('FORME2758'), citta = eval('citta2508'), pan = eval('panorama2508'), fondo = eval('fondo2828'), W = 900, H = 300;
  const ita = Object.keys(MO).filter(id => FO[MO[id].dx] && FO[MO[id].sx || MO[id].dx]);
  const segni = ita.map(id => { const C = citta({ id }); return { id, n: [...(C.segni || []), ...(C.davanti || [])].filter(q => q[0] !== 'alberi').reduce((t, q) => t + (q[0] === 'mura' && !(C.davanti || []).includes(q) || q[0] === 'firenze' ? 3 : q[0] === 'pendente' ? 2 : 1), 0), parata: (fondo(C).davanti || []).filter(q => q[0] === 'mon2829').length }; });
  const tela = (id, ora, no) => { window.__CPM_NO_G2829 = no; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#7f9cc0'; g.fillRect(0, 0, W, H); const t = performance.now(); pan(g, W, H, citta({ id }), ora, { az0: -27, az1: 27, el0: -3, seme: 7 }); return { d: g.getImageData(0, 0, W, H).data, ms: performance.now() - t }; };
  const visti = [];
  for (const id in S) for (const ora of ['day', 'dusk', 'night']) {
    const a = tela(id, ora, rosso), z = tela(id, ora, true);
    for (const [nome, az, , h] of S[id]) { const cx = (az + 27) / 54 * W, r = Math.max(30, h * W / 54); let n = 0, bianchi = 0; for (let y = 0; y < H; y++) for (let x = Math.max(0, cx - r | 0); x < Math.min(W, cx + r); x++) { const i = (y * W + x) * 4; if (Math.abs(a.d[i] - z.d[i]) + Math.abs(a.d[i + 1] - z.d[i + 1]) + Math.abs(a.d[i + 2] - z.d[i + 2]) > 24) { n++; if (Math.min(a.d[i], a.d[i + 1], a.d[i + 2]) > 248) bianchi++; } } visti.push({ id, nome, ora, q: n / (W * H) * 100, b: n ? bianchi / n * 100 : 0, ms: a.ms }); }
  }
  window.__CPM_NO_G2829 = rosso; return { segni, visti };
}, ROSSO);
if (r.segni.length < 27) no(`(A) citta' italiane ${r.segni.length}, attese 27`);
for (const c of r.segni) { if (c.n < 2) no(`(A) ${c.id}: ${c.n} segni nel panorama`); if (c.parata) no(`(E) ${c.id}: ${c.parata} segni doppi nella parata`); }
for (const v of r.visti) { if (v.q < 0.12) no(`(B) ${v.id} ${v.nome} ${v.ora}: si vede lo ${v.q.toFixed(3)}% della tela`); if (v.b > 8) no(`(C) ${v.id} ${v.nome} ${v.ora}: ${v.b.toFixed(1)}% bruciato`); if (v.ms > 400) no(`(D) ${v.id} ${v.ora}: disegno ${Math.round(v.ms)} ms`); }
if (pe.length) no('errori di pagina: ' + pe.join(' | '));
const m = [...r.visti].sort((a, b) => a.q - b.q)[0];
console.log(`citta' ${r.segni.length} · ${r.visti.length} prove, il meno visibile ${m.id} ${m.nome} ${m.ora} ${m.q.toFixed(3)}%, disegno piu' lento ${Math.round(Math.max(...r.visti.map(v => v.ms)))} ms`);
await b.close(); srv.close();
if (ROSSO) { const ok = r.visti.every(v => v.q < 0.12); console.log(ok ? `ROSSO come atteso: ${male} prove fallite` : 'il rosso NON e\' diventato rosso'); process.exit(ok ? 1 : 0); }
console.log(male ? `✗ monumenti-2829: ${male} problemi` : '✓ monumenti-2829 verde'); process.exit(male ? 1 : 0);
