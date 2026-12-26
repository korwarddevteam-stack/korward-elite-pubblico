#!/usr/bin/env node
/* [giro 2975 · PO-3202 «mi raccomando ... i tempi di caricamento»] LA PRIMA PARATA NON RIPETE I CONTI DEGLI ABITI E HA PRONTO IL VOLTO DELL'AUTISTA.
   Il disegno di un abito (_giaccaTex573) ricalcolava altezza e angolo di ogni punto per ognuno dei suoi strati; e la testa dell'autista mancava dalla lista
   delle teste preparate dalla Home, quindi il velo della parata la aspettava (~8 s sul banco).
   COME MISURA, nella stessa pagina: gli stessi abiti su corpi nuovi, a turni alternati col conto di prima (__CPM_NO_G2975), riuso fra scene spento
   (__CPM_NO_G2921) cosi' ogni volta si disegna davvero.
     A · stessi pixel: le impronte delle tele sono uguali per tutti gli stili
     B · tempo: l'abito dell'autista (il piu' grande) costa al massimo 0,88 di prima (minimo di GIRI turni)
     B2 · [giro 2976 · PO-3203] lo stesso per i cicli punto per punto di pantaloni, maniche e mappa del busto (__CPM_NO_G2976), sull'abito in felpa e su una maglia a strisce:
          stesse impronte di TUTTE le trame del corpo, tempo al massimo 0,85
     C · la lista di scaldaParata2716 contiene il volto che _autista2450 usera' in scena
   Uso: npm run abiti-2975 (verde) · npm run abiti-2975:rosso (CPM_ROSSO=1: la correzione resta spenta, B e C devono fallire). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', GIRI = +(process.env.GIRI || 9);
const srv = await startServer(), b = await launchBrowser(), ko = []; let ec = 1;
const ok = (c, m) => { if (!c) ko.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_H2921: 1, __CPM_NO_G2921: 1 }, r ? { __CPM_NO_G2975: 1 } : {}); }, ROSSO);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof ParataBus3D === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  const R = await page.evaluate(async ([ROSSO, GIRI]) => {
    const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'), casa = { shirt: '#8a1c2b', shorts: '#f2d14b', socks: '#8a1c2b', shoes: '#141418', pattern: 'stripes', c2: '#f2d14b' };
    const ABITI = { autista: ['tuta', { stile: 'giacca', shirt: '#1c2a4a', camicia: '#c9cfd8', cravatta: '#5c1a26', pantaloni: '#1a2338', scarpe: '#0b0b0d' }] };
    ABITI.tutaMister = ['tuta', casa]; ABITI.giacca573 = ['giacca', casa];
    for (const s of ['felpa', 'polo', 'camicia', 'maglione', 'giubbotto', 'camice']) ABITI[s] = ['tuta', { stile: s, shirt: '#3a5a4a', camicia: '#e9e2d4', cravatta: '#5c1a26', pantaloni: '#2b3445', scarpe: '#141418' }];
    const impronte = av => { const L = [], visti = new Set(); av.traverse(o => { if (o.isMesh && o.material) for (const m of [].concat(o.material)) if (m && m.map && m.map.image && m.map.image.getContext && !visti.has(m.map.image)) { visti.add(m.map.image);
      const c = m.map.image, a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 2166136261; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); L.push(m.name + ':' + c.width + ':' + (h >>> 0)); } }); return L.sort(); };
    const veste = (k, prima, soloMs) => { window.__CPM_NO_G2975 = prima === 1 || ROSSO ? 1 : 0; window.__CPM_NO_G2976 = prima === 2 || ROSSO ? 1 : 0; const K = kitCG489(new Map()), kit = { shirt: '#232a35', shorts: '#171b22', socks: '#12141a', shoes: '#0b0b0d', pattern: 'solid' };
      const av = corpoCG23(pkg, { shirt: kit.shirt, shorts: kit.shorts, socks: kit.socks, altezza: 1.78 }); K._applyHyperKit(av, kit, null); const t = performance.now(); if (k === 'maglia') K._applyHyperKit(av, casa, null, 7); else K._vesti573(av, ABITI[k][0], ABITI[k][1]);
      const ms = performance.now() - t; return { ms, h: soloMs ? null : impronte(av) }; };
    veste('autista', 1, 1); veste('autista', 0, 1); const out = {}; for (const k of [...Object.keys(ABITI), 'maglia']) { const d = veste(k, 0).h, p1 = veste(k, 1).h, p2 = veste(k, 2).h; out[k] = { n: d.length, uguali: d.join() === p1.join() && d.join() === p2.join() }; await new Promise(r => setTimeout(r, 0)); }
    const misura = async (ks, f) => { const P = [], D = []; for (let i = 0; i < GIRI; i++) { for (const p of i % 2 ? [f, 0] : [0, f]) (p ? P : D).push(ks.reduce((s, k) => s + veste(k, p, 1).ms, 0)); await new Promise(r => setTimeout(r, 0)); } return [Math.min(...P), Math.min(...D)]; };/* il minimo: il turno meno disturbato dalle altre prove sulla macchina */
    const m1 = await misura(['autista'], 1), m2 = await misura(['autista', 'felpa', 'maglia'], 2);
    window.__CPM_NO_G2975 = ROSSO ? 1 : 0;
    const club = CLUBS.find(c => c.id === 'juve') || CLUBS[0], lista = await scaldaParata2716({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, position: 'Attaccante', season: 6, week: 36, club, coach: { name: 'Aldo Benvenuti' } }, true);
    const f = aspettoFigurina225(chiAutista2450(club), 'staff');
    return { out, m1, m2, n: lista ? lista.length : 0, aut: !!(lista && f && lista.some(x => x && typeof x === 'object' && JSON.stringify(x) === JSON.stringify(f))) };
  }, [ROSSO, GIRI]);
  const S = Object.keys(R.out), div = S.filter(k => !R.out[k].uguali), vuoti = S.filter(k => !R.out[k].n), T = S.reduce((s, k) => s + R.out[k].n, 0);
  ok(!div.length && !vuoti.length && T > 20, `A · stessi pixel su ${S.length} vestiti (${T} trame)${div.length ? ' · DIVERSI: ' + div : ''}${vuoti.length ? ' · senza trame: ' + vuoti : ''}`);
  for (const [n, [p, d], max, che] of [['B', R.m1, 0.88, "abito dell'autista"], ['B2', R.m2, 0.85, 'autista, felpa e maglia a strisce']]) ok(d <= max * p, `${n} · ${che} ${Math.round(d)} ms contro ${Math.round(p)} di prima (x${(d / p).toFixed(2)}, minimo di ${GIRI} turni)`);
  ok(R.n > 10 && R.aut, `C · volto dell'autista fra i ${R.n} preparati: ${R.aut ? 'si' : 'no'}`);
  ec = ko.length ? 1 : 0;
} catch (e) { console.log('errore', String(e && e.message || e).slice(0, 400)); }
console.log(`${ec ? '❌' : '✅'} abiti-2975${ROSSO ? ' (rosso)' : ''}: ${ec ? 'ROSSO · ' + (ko.join(' | ') || 'non giudicato') : 'verde'}`);
await b.close(); srv.close(); process.exit(ec);
