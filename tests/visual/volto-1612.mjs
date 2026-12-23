#!/usr/bin/env node
/* [giro 1612 · PO-1839] GUARDIANO DEL VOLTO CHE SI INDOSSA TUTTO INSIEME. La trama del ritratto vale solo sulla geometria della testa 470: se la
   geometria (un file) arriva dopo, il viso e' un mosaico. Scena del ritiro con la sonda a passi e i file testa-lod*.glb trattenuti 2,5 s (rete lenta).
   A ogni passo si contano le teste VISIBILI con la trama nuova sulla geometria vecchia.
   VERDE: mai, e alla fine le teste nuove ci sono. ROSSO __CPM_NO_G1612: >= 10 fotogrammi col viso a mosaico. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser(), foto = process.argv.includes('--foto');
const pagina = async p => { await p.route(/teste470\/testa-lod\d\.glb/, async r => { await sleep(2500); await r.continue().catch(() => {}); }); };
const conta = `const P = window.__P1610, S = window.__B80, W = window.__V1612 = window.__V1612 || { passi: 0, rotti: 0, teste: 0, max: 0, nuove: 0, primo: null };
  if (!P.s) return; let rotti = 0, nuove = 0; P.s.traverseVisible(m => { if (!m.isMesh || !m.userData.geo0_470) return; const L = Array.isArray(m.material) ? m.material : [m.material];
    const tr = L.some(x => { const f = x && TESTE470.fatti.get(x); return !!(f && f.sotto); }); if (!tr) return; if (m.geometry === m.userData.geo0_470) rotti++; else nuove++; });
  W.passi++; if (rotti) { W.rotti++; if (W.primo == null) W.primo = +((P.t - S.t0) / 1000).toFixed(2); } W.max = Math.max(W.max, rotti); W.nuove = Math.max(W.nuove, nuove); S.v1612 = W;`;
const corsa = (eti, flag) => apri(b, srv.address().port, 'ritiro', { sec: 45, eti: '-v' + eti, flag, pagina, conta, foto: foto ? [10, 14, 18, 22, 26, 30, 34, 38] : [] });
const [V, A] = (await Promise.all([corsa('v', []), corsa('a', ['__CPM_NO_G1612'])])).map(r => ({ ...(r.v1612 || {}), pe: (r.pe || []).length, err: r.err1610 })); await b.close(); srv.close();
for (const [n, x] of [['verde', V], ['rosso', A]]) console.log(`  ${n}: ${JSON.stringify(x)}`);
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.passi >= 400 && V.nuove >= 1 && !V.pe, `VERDE giudicato: passi ${V.passi}, teste nuove indossate ${V.nuove}, errori ${V.pe}`);
ok(V.rotti === 0, `VERDE: fotogrammi col viso a mosaico ${V.rotti} (0)`);
ok(A.rotti >= 10, `ROSSO __CPM_NO_G1612 cade: fotogrammi col viso a mosaico ${A.rotti}, fino a ${A.max} visi insieme (>= 10)`);
console.log(why.length ? '\n❌ VOLTO-1612: FALLITO' : '\n✅ VOLTO-1612: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
