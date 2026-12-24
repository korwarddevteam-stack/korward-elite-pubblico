/* [giro 1981] sonda (non guardiano): conta le frasi che tornano nei JSONL di misura-racconti-1480 (finestre, diario, avvisi), con la distanza minima in settimane. node misura-ripetizioni-1981.mjs a.jsonl b.jsonl … (N=righe) */
import fs from 'fs';
const files = process.argv.slice(2);
const norm = s => s.replace(/\d+([.,]\d+)?/g, '#').replace(/\s+/g, ' ').trim();
const tot = new Map();
for (const f of files) {
  const L = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(x => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean);
  let prevLog = new Set(), prevTb = new Set(); const seen = new Map(); 
  for (const r of L) {
    if (!r.a || !r.lg) continue; const t = (r.c && r.c.fatti) ? r : r; const s = (r.a.s || 0), w = (r.a.w || 0); const T = s * 40 + w;
    const nuovi = [];
    for (const x of r.lg.log || []) if (!prevLog.has(x)) nuovi.push(['log', x]);
    prevLog = new Set(r.lg.log || []);
    const tb = new Set((r.tb || []).filter(x => x.length >= 30));
    for (const x of tb) if (!prevTb.has(x)) nuovi.push(['fin', x]);
    prevTb = tb;
    for (const x of r.toast || []) nuovi.push(['avv', x.m || '']);
    for (const [k, x] of nuovi) { const n = norm(x); if (n.length < 30) continue;
      if (/^(Vittoria|Sconfitta|Pareggio|🌍 KCC|🏆|⚽ Gol)/.test(n)) continue;
      if (/G\. #\/#|Sett\. #|SETTIMANA # DI|Vai al prossimo|PROSSIMA ·|Avversario #\/#|ultime # partite|Convocazioni # ·|salta # partite|chiudi prima/i.test(n)) continue;
      const e = seen.get(n) || { k, T: [] }; e.T.push(T); seen.set(n, e); }
  }
  for (const [n, e] of seen) { const g = tot.get(n) || { k: e.k, n: 0, car: 0, gap: 999, es: n }; g.n += e.T.length; g.car++; for (let i = 1; i < e.T.length; i++) g.gap = Math.min(g.gap, e.T[i] - e.T[i - 1]); tot.set(n, g); }
}
const A = [...tot.values()].filter(g => g.n < 40).filter(g => g.n >= 3 || g.gap <= 6).sort((a, b) => a.gap - b.gap || b.n - a.n);
console.log('testi diversi', tot.size, 'ripetuti', A.length);
for (const g of A.slice(0, +(process.env.N || 80))) console.log(`${g.k} n${g.n} car${g.car} gap${g.gap} | ${g.es.slice(0, 150)}`);
