#!/usr/bin/env node
/* [giro 3396 · PO-3623] CUOCE UNA VOLTA I VOLTI DELLE FIGURINE. Apre il gioco (banco) e, con le sue stesse funzioni, scrive assets/teste470/pronte/<n>.bin, uno per figurina.
   Un file gia' fatto con la stessa ricetta e gli stessi dati si salta. Da rifare quando cambia la cottura o un ritratto: lo dice il guardiano volti-pronti-3396.
   I file sono privati (contengono la forma della testa del pacchetto): vanno nel repo degli asset, mai qui.
   Uso: node tools/volti-pronti-3396.mjs [schede in parallelo, 3] [primo] [ultimo] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from '../tests/visual/lib/harness.mjs';
const [NP, DA, A] = [+(process.argv[2] || 3), +(process.argv[3] || 0), +(process.argv[4] || 1e6)], OUT = new URL('../assets/teste470/pronte/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), t0 = Date.now(); let coda = null, fatti = 0, saltati = 0, errori = 0;
const leggi = f => { try { const b = fs.readFileSync(f), h = b.readUInt32LE(0), m = JSON.parse(b.subarray(8, 8 + h).toString()); return m.firma + '§' + m.chi; } catch { return ''; } };
await Promise.all(Array.from({ length: NP }, async () => { const b = await launchBrowser();
  const nuova = async () => { const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
    await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    const L = await p.evaluate(async () => { await voltiPronti225(20000, false); await new Promise(ok => _prep470(ok)); const I = VOLTI23.idx; return I.g.concat(I.s || []).filter((g, i, a) => TESTE470.dati.t[g.n + ''] && a.findIndex(q => q.n === g.n) === i).map(g => { const f = { n: g.n, p: g.p || null, file: I.base + g.f }; return { ...f, chiave: _firma502() + '§' + _chi3396(f.n, TESTE470.dati.t[f.n + ''], f.p) }; }); });
    return { x, p, L }; };
  let P = await nuova(), k = 0; if (!coda) coda = P.L.filter(f => f.n >= DA && f.n <= A);
  while (coda.length) { const f = coda.shift(), file = OUT + f.n + '.bin'; if (leggi(file) === f.chiave) { saltati++; continue; }
    if (++k % 60 === 0) { await P.x.close(); P = await nuova(); }/* una scheda nuova ogni 60: la memoria non cresce */
    try { const s = await P.p.evaluate(async f => { const S = TESTE470, R = await new Promise((ok, ko) => { setTimeout(() => ko(new Error('ritratto')), 60000); _leggi470(f.n, f.file, S.dati.t[f.n + ''], f.p, ok); }); R.mod = _modello470(R); _tex502(R, _cuoci470(R.mod, f.p)); const u = await impacchetta3396(R, f.p); R.tex.dispose(); delete S.rit[f.n + ''];
        let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, f);
      fs.writeFileSync(file, Buffer.from(s, 'base64')); fatti++; if (fatti % 50 === 0) console.log(`${fatti} fatti, ${coda.length} da fare, ${Math.round((Date.now() - t0) / 1000)} s`); }
    catch (e) { errori++; console.log(`✗ ${f.n}: ${String(e.message).slice(0, 200)}`); } }
  await b.close(); }));
srv.close(); const T = fs.readdirSync(OUT).filter(f => f.endsWith('.bin')); console.log(`fatti ${fatti} · gia' pronti ${saltati} · errori ${errori} · ${T.length} file, ${(T.reduce((s, f) => s + fs.statSync(OUT + f).size, 0) / 1e6).toFixed(1)} MB · ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(errori ? 1 : 0);
