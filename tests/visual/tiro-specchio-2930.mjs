/* [giro 2930 · PO-3157] GUARDIANO: IL TIRO DA POSIZIONE DEFILATA VA DAVVERO VERSO LA PORTA, E SUL GOL IL PALLONE ENTRA DRITTO.
   Misurato prima della correzione (269 tiri a segno o parati): su 103 la retta del tiro tagliava la linea di porta fuori dai pali, fino a 7 m; sul gol,
   finito l'arco, il pallone piegava di colpo verso la rete (mediana 28 gradi).
   Due bracci sulle stesse scene, in due pagine: verde e rosso (__CPM_NO_G2930). Passo fisso, nessun corpo 3D: conta solo la strada del pallone.
   · LINEA   (parate): prolungata fino alla linea, la strada del pallone resta fra i pali. Si giudicano solo i tiri che partono a piu' di 4 u.
   · DRITTO  (gol): la svolta piu' grande fra un tratto e il successivo, mediana sulle scene.
   Uso: node tiro-specchio-2930.mjs [--rosso] */
import fs from 'fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, sleep, apriPartita780 } = await import('./lib/harness.mjs');
const GOL = '0:0 17:2 143:1 166:1 85:1 96:1 98:1 3:1 6:0 172:1 74:2 95:0 100:2 25:2 145:2 80:0 94:0'.split(' '), PARATE = '0:1 4:1 10:1 10:2 86:0 87:2 160:1 2:1'.split(' ');
const srv = await startServer(), port = srv.address().port;
async function braccio(rosso, casi) {
  const b = await launchBrowser(), out = [];
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 600 }, deviceScaleFactor: 0.3 }, prepara: p => p.addInitScript(r => { if (r) window.__CPM_NO_G2930 = 1; window.__CPM_GLB = false; window.__CPM_NO_G628 = 1; window.__CPM_REC229 = 1; }, rosso) });
    for (const [caso, gol] of casi) {
      const [g, a] = caso.split(':').map(Number); let e = null;
      for (let giro = 0; giro < 2 && !e; giro++) {/* una scena che non parte si rifa' una volta, poi e' «non giudicata» */
        await page.evaluate(q => { const s = (window.__CPM_SITUATIONS || window.__CPM_SITS)[q], z = s.startZone; window.__CPM_FORCE_SIT(q, true, z ? { x: Math.min(88, (z.x[0] + z.x[1]) / 2), y: z.y[0] + (z.y[1] - z.y[0]) * (q % 2 ? 0.2 : 0.8) } : undefined); }, g);
        /* [giro 3590 PO-3817] sul banco lo stacco di scena e' spento: scelta dopo 0,25 s veri, il pallone era ancora in rete dal gol prima e l'arco partiva da li' (una «svolta» di 40-87 gradi che non e' del tiro). Si aspettano 0,5 s di scena e un pallone fermo. */
        await page.evaluate(() => new Promise(fine => { const t0 = window.__CPM_SCENET || 0, v0 = performance.now(); let p = null, fermi = 0; const giro = () => { const b = window.__CPM_BALL && window.__CPM_BALL(), d = p && b ? Math.hypot(b.x - p.x, b.y - p.y) : 9; p = b; fermi = d < 0.05 ? fermi + 1 : 0; if ((window.__CPM_SCENET || 0) - t0 > 0.5 && fermi >= 5 || performance.now() - v0 > 8000) fine(); else setTimeout(giro, 60); }; giro(); }));
        await page.evaluate(([gol, a]) => { window.__CPM_GK229 = []; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = gol ? 'success' : 'fail'; window.__CPM_FORCE_KIND = gol ? null : 'saved'; window.__CPM_RESOLVE(a); }, [gol, a]);
        await page.waitForFunction(() => { const R = window.__CPM_GK229, u = R[R.length - 1]; if (!u || u.at) return false; const v = R.filter(r => r.at && r.aT > 0).pop(); return v && u.ck - v.ck > 0.45; }, null, { timeout: 12000 }).catch(() => { });
        const R = await page.evaluate(() => window.__CPM_GK229), c = R.findIndex(q => q.at && q.aT > 0); if (c < 0) continue;
        const V = R.slice(c), oltre = V.findIndex(q => q.bx > 48.3), S = [];
        for (const q of oltre > 0 ? V.slice(0, oltre + 1) : V) if (!S.length || Math.hypot(q.bx - S[S.length - 1].bx, q.bz - S[S.length - 1].bz) > 1.2) S.push(q);
        if (gol) { if (oltre < 0 || S.length < 4) continue; const ang = (p, q) => Math.atan2(q.bz - p.bz, q.bx - p.bx) * 57.296; let m = 0; for (let i = 2; i < S.length; i++) m = Math.max(m, Math.abs(ang(S[i - 1], S[i]) - ang(S[i - 2], S[i - 1]))); e = { piega: +m.toFixed(1), z: V[oltre].bz }; }
        else { const f = V.map(q => q.at).lastIndexOf(1), p = V[0], q = V[f]; if (f < 2 || q.atx - p.bx < 1) continue; e = { linea: +(p.bz + (q.atz - p.bz) * (48.6 - p.bx) / (q.atx - p.bx)).toFixed(1), lungo: +Math.hypot(q.atx - p.bx, q.atz - p.bz).toFixed(1) }; }
      }
      out.push({ caso, gol, ...(e || { non: 1 }) });
    }
  } finally { await b.close(); }
  return out;
}
const tutti = [...GOL.map(c => [c, true]), ...PARATE.map(c => [c, false])], med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const uno = async r => (await Promise.all([0, 1].map(k => braccio(r, tutti.filter((_, i) => i % 2 === k))))).flat();
const V = await uno(false), R = await uno(true); srv.close();
const conta = M => { const g = M.filter(m => m.gol && !m.non), p = M.filter(m => !m.gol && !m.non && m.lungo > 4); return { gol: g.length, mediana: med(g.map(m => m.piega)), forti: g.filter(m => m.piega > 25).length, rete: g.filter(m => Math.abs(m.z) <= 3.6).length, parate: p.length, fuori: p.filter(m => Math.abs(m.linea) > 4.2).length }; };
for (const [n, M] of [['verde', V], ['rosso', R]]) console.log(n, M.map(m => m.caso + (m.non ? ' non giudicato' : m.gol ? ` svolta ${m.piega}` : ` linea ${m.linea}`)).join(' · '));
const v = conta(V), r = conta(R), giud = v.gol >= 13 && r.gol >= 13 && v.parate >= 4 && r.parate >= 4;
const verde = giud && v.mediana <= 6 && v.forti <= 1 && v.rete === v.gol && v.fuori <= 1, rosso = giud && r.mediana >= 15 && r.mediana > 2.5 * v.mediana;
console.log(`verde ${JSON.stringify(v)} ${verde ? '✅' : '❌'}\nrosso ${JSON.stringify(r)} ${rosso ? '✅ separa' : '❌ non separa'}`);
console.log(!giud ? '❌ NON GIUDICATO' : verde && rosso ? '✅ tiro-specchio-2930' : '❌ tiro-specchio-2930'); process.exit(verde && rosso ? 0 : 1);
