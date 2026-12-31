#!/usr/bin/env node
/* [giro 3984 · PO-4211] Sonda: il pugno attraversa la maglia in mano? Scena di scambio di oggi (giro 3940), passo fisso 1/60 s, testimone __CPM_PUGNO3984.
   Stampa, per ogni maglia (0 = quella dell'eroe, 1 = dell'avversario), i tratti in cui un braccio passa la tela con piu' di 3 cm di braccio oltre la tela,
   e il massimo. Uso: [CPM_FLAG=__X,__Y] node misura-3984.mjs */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
export async function misuraPugno(b, port, flag = []) {
  const R = await misuraScambio(b, port, { nuova: true, fine: 11, flag: ['__CPM_PUGNO3984', ...flag], extra: p => p.evaluate(() => window.__CPM_P3984 || []) });
  const L = (R.extra || R.x || []);
  return { R, L };
}
export function riassumi(L, soglia = 0.03) {
  const S = [0, 1].map(() => ({ max: 0, chi: '', t: null, n: 0, tratti: [] }));
  for (const r of L) for (const i of [0, 1]) { const v = r[1 + i]; if (!Array.isArray(v)) continue; const [p, chi] = v; const s = S[i];
    if (p > s.max) { s.max = p; s.chi = chi; s.t = r[0]; }
    if (p > soglia) { s.n++; const u = s.tratti[s.tratti.length - 1]; if (u && r[0] - u[1] < 0.05 && u[2] === chi) { u[1] = r[0]; u[3] = Math.max(u[3], p); } else s.tratti.push([r[0], r[0], chi, p]); } }
  return S.map(s => ({ ...s, max: +s.max.toFixed(3), tratti: s.tratti.map(([a, b2, c, p]) => `${a}-${b2} ${c} ${(p * 100).toFixed(1)}cm`) }));
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const b = await launchBrowser();
  try { const { R, L } = await misuraPugno(b, srv.address().port, FLAG);
    if (R.err) console.log('errore', R.err);
    console.log('righe', L.length, 'righe con maglia', L.filter(r => Array.isArray(r[1]) || Array.isArray(r[2])).length);
    riassumi(L).forEach((s, i) => console.log(`maglia ${i ? 'avversario' : 'eroe'}: max ${(s.max * 100).toFixed(1)} cm (${s.chi} a ${s.t}), fotogrammi oltre 3 cm ${s.n} · ${s.tratti.join(' · ')}`));
  } finally { await b.close().catch(() => {}); srv.close(); }
}
