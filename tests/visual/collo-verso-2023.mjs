#!/usr/bin/env node
/* [giro 2023 · PO-2250] GUARDIANO: niente triangoli scuri sul collo, su nessun livello di dettaglio. Si caricano dal gioco i tre corpi (eroe, medio, leggero) e si guarda la pelle dal colletto in su:
   un triangolo girato al contrario delle direzioni dei suoi vertici prende la luce da dentro e si vede scuro. Verde: zero triangoli rovesciati sui tre corpi e collo che scende dentro la maglia su tutti
   e tre (prima i livelli 1 e 2 saltavano le rifiniture). Rosso __CPM_NO_G2023: almeno un triangolo rovesciato e almeno un corpo saltato. Un corpo non letto = non giudicato. */
import { startServer, launchBrowser, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
async function braccio(rosso) {
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Collo Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(r => { if (r) window.__CPM_NO_G2023 = 1; window.__CPM_GLB = true; }, rosso) });
  const R = await page.evaluate(async () => { const out = []; for (const l of [0, 1, 2]) { const u = './assets/cgtrader-review-lod' + l + '-kit-adapter.glb'; const g = await loadGLB(u + '?prova2023'); let c = null; g.scene.traverse(o => { if (o.isSkinnedMesh && o.material && o.material.name === 'Material.002') c = o.geometry; });
      if (!c) { out.push(null); continue; } const P = c.attributes.position, N = c.attributes.normal, I = c.index, G = ['getX', 'getY', 'getZ'], q = (A, i) => G.map(k => A[k](i)); let n = 0, r = 0;
      for (let t = 0; t < I.count; t += 3) { const v = [0, 1, 2].map(k => I.getX(t + k)), p = v.map(i => q(P, i)), m = v.map(i => q(N, i)); if (Math.min(...p.map(x => x[1])) < 1.40 || Math.max(...p.map(x => x[1])) > 1.53 || Math.max(...p.map(x => Math.hypot(x[0], x[2] + .03))) > .125) continue; n++;
        const e = p[1].map((x, k) => x - p[0][k]), f = p[2].map((x, k) => x - p[0][k]), c = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], a = Math.hypot(...c) / 2, d = [0, 1, 2].reduce((s, k) => s + c[k] * (m[0][k] + m[1][k] + m[2][k]), 0); if (d < -.1 * 6 * a && a > 1e-6) r++;/* di taglio (meno di 6 gradi) non e' ne' dritto ne' rovescio */ }
      out.push({ l, n, r, fatto: !!c.userData.sotto1740 }); } return out; });
  await page.context().close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
for (const [n, a] of [['verde', v], ['rosso', r]]) { if (a.some(x => !x || x.n < 30)) no(`${n}: non giudicato`); console.log(n + ': ' + a.map(x => x ? `livello ${x.l}: ${x.r} rovesciati su ${x.n}${x.fatto ? '' : ' (saltato)'}` : 'non letto').join(' · ')); }
if (ok) { if (v.some(x => x.r || !x.fatto)) no('un collo ha ancora triangoli rovesciati o salta le rifiniture'); if (!r.some(x => x.r) || r.every(x => x.fatto)) no('il rosso non si distingue'); }
console.log(`collo-verso-2023: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
