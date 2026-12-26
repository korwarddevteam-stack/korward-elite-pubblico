#!/usr/bin/env node
/* [giro 2975 · PO-3202 «mi raccomando ... i tempi di caricamento»] LA PRIMA PARATA NON RIPETE I CONTI DEGLI ABITI E HA PRONTO IL VOLTO DELL'AUTISTA.
   Il disegno di un abito (_giaccaTex573) ricalcolava altezza e angolo di ogni punto per ognuno dei suoi strati; e la testa dell'autista mancava dalla lista
   delle teste preparate dalla Home, quindi il velo della parata la aspettava (~8 s sul banco).
   COME MISURA, nella stessa pagina: gli stessi abiti su corpi nuovi, a turni alternati col conto di prima (__CPM_NO_G2975), riuso fra scene spento
   (__CPM_NO_G2921) cosi' ogni volta si disegna davvero.
     A · stessi pixel: le impronte delle tele sono uguali per tutti gli stili
     B · tempo: la giacca dell'autista (la piu' grande) costa al massimo 0,88 di prima (minimo di GIRI turni)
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
    const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb');
    const ABITI = { autista: ['tuta', { stile: 'giacca', shirt: '#1c2a4a', camicia: '#c9cfd8', cravatta: '#5c1a26', pantaloni: '#1a2338', scarpe: '#0b0b0d' }] };
    for (const s of ['felpa', 'polo', 'camicia', 'maglione', 'giubbotto', 'camice']) ABITI[s] = ['tuta', { stile: s, shirt: '#3a5a4a', camicia: '#e9e2d4', cravatta: '#5c1a26', pantaloni: '#2b3445', scarpe: '#141418' }];
    const veste = (k, prima) => { window.__CPM_NO_G2975 = prima || ROSSO ? 1 : 0; window.__CPM_H2921L = []; const K = kitCG489(new Map()), kit = { shirt: '#232a35', shorts: '#171b22', socks: '#12141a', shoes: '#0b0b0d', pattern: 'solid' };
      const av = corpoCG23(pkg, { shirt: kit.shirt, shorts: kit.shorts, socks: kit.socks, altezza: 1.78 }); K._applyHyperKit(av, kit, null); const t = performance.now(); K._vesti573(av, ABITI[k][0], ABITI[k][1]);
      return { ms: performance.now() - t, h: window.__CPM_H2921L.map(x => x[2] + ':' + x[3]).sort().join(' ') }; };
    veste('autista', true); veste('autista', false); const out = {}; for (const k in ABITI) { out[k] = { p: veste(k, true), d: veste(k, false) }; await new Promise(r => setTimeout(r, 0)); }
    const P = [], D = []; for (let i = 0; i < GIRI; i++) { for (const p of i % 2 ? [true, false] : [false, true]) (p ? P : D).push(veste('autista', p).ms); await new Promise(r => setTimeout(r, 0)); }
    const med = a => Math.min(...a);/* il minimo: il turno meno disturbato dalle altre prove sulla macchina */ window.__CPM_NO_G2975 = ROSSO ? 1 : 0;
    const club = CLUBS.find(c => c.id === 'juve') || CLUBS[0], lista = await scaldaParata2716({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, position: 'Attaccante', season: 6, week: 36, club, coach: { name: 'Aldo Benvenuti' } }, true);
    const f = aspettoFigurina225(chiAutista2450(club), 'staff');
    return { out, p: med(P), d: med(D), n: lista ? lista.length : 0, aut: !!(lista && f && lista.some(x => x && typeof x === 'object' && JSON.stringify(x) === JSON.stringify(f))) };
  }, [ROSSO, GIRI]);
  const S = Object.keys(R.out), div = S.filter(k => R.out[k].p.h !== R.out[k].d.h), vuoti = S.filter(k => !R.out[k].d.h);
  ok(!div.length && !vuoti.length, `A · stessi pixel su ${S.length} abiti${div.length ? ' · DIVERSI: ' + div : ''}${vuoti.length ? ' · senza tele: ' + vuoti : ''}`);
  ok(R.d <= 0.88 * R.p, `B · giacca dell'autista ${Math.round(R.d)} ms contro ${Math.round(R.p)} di prima (x${(R.d / R.p).toFixed(2)}, minimo di ${GIRI} turni)`);
  ok(R.n > 10 && R.aut, `C · volto dell'autista fra i ${R.n} preparati: ${R.aut ? 'si' : 'no'}`);
  ec = ko.length ? 1 : 0;
} catch (e) { console.log('errore', String(e && e.message || e).slice(0, 400)); }
console.log(`${ec ? '❌' : '✅'} abiti-2975${ROSSO ? ' (rosso)' : ''}: ${ec ? 'ROSSO · ' + (ko.join(' | ') || 'non giudicato') : 'verde'}`);
await b.close(); srv.close(); process.exit(ec);
