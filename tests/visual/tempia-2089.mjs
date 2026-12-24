#!/usr/bin/env node
/* [giro 2089 · PO-2316 «migliora tutti i dettagli 3D»] GUARDIANO: NIENTE MACCHIA DI CAPELLI STACCATA ALLA TEMPIA (banco teste-470.html, cottura vera, 24 figurine scelte
   a passo fisso fra i giocatori con ritratto). Il bordo dei capelli del ritratto restava stampato sulla pelle fra la fronte e la chioma 3D. Sulla trama cotta: fra 38 e 75 gradi
   di lato, dagli occhi in su, fuori dalla chioma (copertura sotto 0,1, orecchie escluse), quota di punti oltre 14 L* piu' scuri della pelle tipica della stessa zona.
   Verde: media <= 1,5 % e peggiore <= 8 %. Rosso CPM_NO2089=1 (window.__CPM_NO_G2089): media >= 5 %. «Non giudicato» (teste non cotte, errori di pagina) = rosso.
   CPM_CAMP=1,2 figurine a scelta · CPM_FOGLIO=<jpg> foto dei due lati (non tocca il giudizio). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), E = process.env, ROSSO = E.CPM_NO2089 === '1';
const MAN = J('../../assets/portraits/ai/manifest.json'), FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), num = m => +m.id.replace(/\D/g, '');
const tutti = MAN.filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']), passo = Math.floor(tutti.length / 24);
const camp = E.CPM_CAMP ? E.CPM_CAMP.split(',').map(n => tutti.find(m => num(m) === +n) || MAN.find(m => num(m) === +n)) : tutti.filter((_, i) => i % passo === 0).slice(0, 24);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async lista => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { window.__CPM_NO_G2159 = 1; /* [giro 2159] spento nei due bracci: toglie anche lui la macchia e il rosso non si vedeva piu' */ if (r) window.__CPM_NO_G2089 = 1; }, ROSSO); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of lista) out.push(await p.evaluate(async ([n, file, pelle, foto]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const q = U.rit.cotta, tela = Object.assign(document.createElement('canvas'), { width: S.S, height: S.S }), g2 = tela.getContext('2d'); g2.drawImage(U.rit.tex.image, 0, 0, S.S, S.S); const d = g2.getImageData(0, 0, S.S, S.S).data, A = S.atl, v = [];
    const lin = x => { x /= 255; return x > .04045 ? Math.pow((x + .055) / 1.055, 2.4) : x / 12.92; }, L = i => { const Y = .2126 * lin(d[i * 4]) + .7152 * lin(d[i * 4 + 1]) + .0722 * lin(d[i * 4 + 2]); return Y > .008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y; };
    for (const i of A.lista) { const py = A.pos[i * 3 + 1]; if (py < S.EY || py > S.EY + .075 || A.or[i] > .05 || q.cov8[i] > 25) continue; const az = Math.atan2(Math.abs(A.pos[i * 3] - S.CX), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI; if (az > 38 && az < 75) v.push(L(i)); }
    const s = [...v].sort((x, y) => x - y), pt = s[Math.floor(s.length * .6)], im = [];
    if (foto) { LAB.luce('piatta'); for (const a of [-50, 50]) { LAB.scatta('lod0', a, 5, 1.0); im.push(document.getElementById('c').toDataURL('image/jpeg', .9)); } }
    return { n, punti: v.length, macchia: v.length ? +(100 * v.filter(x => x < pt - 14).length / v.length).toFixed(2) : null, dT: U.mod.dTemp && U.mod.dTemp.map(x => +x.toFixed(4)), im }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null, !!E.CPM_FOGLIO]));
  await p.close(); return { out, err }; };
const r = await Promise.all([0, 1, 2].map(k => gira(camp.filter((_, i) => i % 3 === k)))), righe = r.flatMap(x => x.out), err = r.flatMap(x => x.err); await b.close(); srv.close();
if (E.CPM_FOGLIO) for (const q of righe) (q.im || []).forEach((u, k) => fs.writeFileSync(`${E.CPM_FOGLIO}-${String(q.n).padStart(4, '0')}-${k}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
const mac = righe.map(q => q.macchia), ok = mac.length >= camp.length && righe.every(q => q.punti > 500) && !err.length, media = mac.reduce((x, y) => x + (y || 0), 0) / mac.length, max = Math.max(...mac);
console.log(righe.map(q => `${q.n}:${q.macchia}${E.CPM_V ? JSON.stringify(q.dT) + q.punti : ''}`).join(' ')); console.log(`[tempia-2089] braccio ${ROSSO ? 'ROSSO' : 'verde'} · ${righe.length} teste · macchia alla tempia media ${media.toFixed(2)} % · peggiore ${max} %`);
if (!ok) { console.log('NON GIUDICATO = rosso: ' + (err[0] || 'teste non cotte o pochi punti')); process.exit(1); }
const v = ROSSO ? media >= 5 : media <= 1.5 && max <= 8; console.log(ROSSO ? (v ? 'ROSSO come atteso' : 'il rosso NON separa') : (v ? 'VERDE' : 'ROSSO')); process.exit(v ? 0 : 1);
