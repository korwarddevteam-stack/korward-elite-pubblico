#!/usr/bin/env node
/* [giro 3863 · PO-4090] GUARDIANO: gala e festa nello spogliatoio toccati PRIMA che siano pronti si costruiscono a pezzi, sotto la schermata d'attesa, e sono le stesse sale.
   Le due scene si aprono dirette (niente preparazione dietro la Home), processore CPU volte piu' lento, un braccio dopo l'altro:
     P · il pezzo di costruzione piu' lungo al massimo QUOTA del braccio rosso __CPM_NO_G3863, che monta tutto in un colpo (confronto fra bracci, non un tetto in ms);
     S · la sala e' identica: stessi pezzi, stessi punti, stessi colori (Math.random fermo nei due bracci);
     V · finche' si costruisce la schermata d'attesa resta su;
     C · i giocatori della festa si vestono un tratto alla volta (nel rosso tutti insieme) e sono gli stessi: numero, posto, maglie; l'orologio della scena non parte prima;
     X · chiusa a meta' non lascia attese aperte ne' errori.
   Uso: npm run sala-subito-3863 · CPM_ROSSO=1 mette il rosso al posto del verde: deve uscire rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 5),/* [30/12] a x2 le sale oggi si costruiscono in 0,2 s: due pezzi soli e niente da giudicare */ QUOTA = 0.6, ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function braccio(rosso, meta) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = [], R = {}; page.on('pageerror', e => err.push(String(e.message).slice(0, 160))); page.on('console', m => { if (/CPM-1521|festa1185|1177|gala1757/.test(m.text())) err.push(m.text().slice(0, 160)); });
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night' }, r ? { __CPM_NO_G3863: 1 } : {}); try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof Spogliatoio854 === 'function', null, { timeout: 90000 }); await sleep(2500);
  await page.evaluate(() => { window.__mx = 0; window.__S = null; const d = _drena720; _drena720 = g => { const t = performance.now(); try { return d(g); } finally { window.__mx = Math.max(window.__mx, performance.now() - t); } };
    const fermo = g => ({ [Symbol.iterator]() { return this; }, next(v) { const q = Math.random; Math.random = () => 0.5; try { return g.next(v); } finally { Math.random = q; } } });
    for (const n of ['_gala1757g', '_spogliatoio1177g']) { const f = (0, eval)(n), w = o => { window.__S = o.scene; return fermo(f(o)); }; if (n === '_gala1757g') _gala1757g = w; else _spogliatoio1177g = w; } });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  for (const [n, chiave] of [['gala', 'monta-scena'], ['festa', 'stanza-spogliatoio']]) R[n] = await page.evaluate(([n, chiave, meta, s]) => new Promise(fine => { const p = JSON.parse(s).player, e = document.createElement('div'); e.id = 'banco3863'; e.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(e); if (window.__CPM_W1521) delete window.__CPM_W1521[chiave]; window.__CPM_G854 = null; window.__mx = 0; window.__S = null; window.__CPM_M3836 = [];
    const Q = ReactDOM.createRoot(e), t = performance.now(), el = n === 'gala' ? React.createElement(GalaStage3D, { beat: 0, act: 0, avatarId: 3, seed: 7, heroWins: false }) : React.createElement(Spogliatoio854, { club: p.club, avatarId: 3, heroNum: 9, heroName: p.name, compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel', 'Pinto', 'Moretti', 'Villa', 'Greco'].map((x, i) => ({ name: 'P. ' + x, num: i + 11 })), tipo: 'festa', onFine: () => {}, festa: datiFestaTitolo387(p, { kind: 'title', name: 'Lega', rem: 1, gap: 4 }, 'Rinaldi') });
    Q.render(el); let visti = 0, nudi = 0; const H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); };
    const iv = setInterval(() => { const W = window.__CPM_W1521 && window.__CPM_W1521[chiave], q = performance.now() - t, su = !!e.querySelector('[data-att2756]') || _veloAttivo1029(); if ((n === 'gala' ? _VESTE3791 > 0 : window.__S && _TIENI1521 > 0) && !W) { visti++; if (!su) nudi++; }
      if (meta && visti) { clearInterval(iv); Q.unmount(); e.remove(); setTimeout(() => fine({ visti, aperte: _TIENI1521, veste: _VESTE3791 }), 3500); return; }
      if (n === 'festa' && !(window.__CPM_G854 && window.__CPM_G854.pronta) && q < 60000) return;/* la sala si confronta coi giocatori dentro */
      if ((W || window.__mx > 0 && window.__S && !_TIENI1521 && q > 6000) || q > 60000) { clearInterval(iv); setTimeout(() => { const S = []; if (window.__S) window.__S.traverse(o => { if (!o.isMesh || o.isSkinnedMesh) return; for (let k = o; k; k = k.parent) if (k.isBone || (k.userData && k.userData.chi240)) return; const g = o.geometry.attributes.position; if (!g) return; S.push([g.count, H(Array.from(g.array, v => Math.round(v * 1000))), (Array.isArray(o.material) ? o.material : [o.material]).map(m => m && m.color ? m.color.getHexString() : '').join()].join(':')); });
        /* il palco del gala finisce col primo disegno (programmi della scheda grafica, simulata sul banco): non si divide e non si conta. I pezzi si ricavano dai passi, con la regola del gioco: si cede appena passati 100 ms */
        const M = (window.__CPM_M3836[0] || { ms: [] }).ms.slice(0, -1); let ora = 0, gm = 0; if (W) for (const x of M) { ora += x; gm = Math.max(gm, ora); if (ora >= 100) ora = 0; } else gm = M.reduce((q, x) => q + x, 0);
        const r = { pezzi: W ? W.pezzi : 1, ms: Math.round(n === 'gala' ? gm : W ? W.mx : window.__mx), s: +(q / 1000).toFixed(1), visti, nudi, S: S.sort() }; Q.unmount(); e.remove(); setTimeout(() => fine({ ...r, aperte: _TIENI1521, veste: _VESTE3791 }), 1500); }, 300); } }, 8); }), [n, chiave, meta, testo]);
  await ctx.close(); return { R, err };
}
async function corpi(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night' }, r ? { __CPM_NO_G3863: 1 } : {}); try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof Spogliatoio854 === 'function', null, { timeout: 90000 }); await sleep(2500);
  const R = await page.evaluate(s => new Promise(fine => { const p = JSON.parse(s).player, e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(e); if (window.__CPM_W1521) delete window.__CPM_W1521.spogliatoio; const Q = ReactDOM.createRoot(e), t = performance.now(); let orol = 0, visti = 0;
    Q.render(React.createElement(Spogliatoio854, { club: p.club, avatarId: 3, heroNum: 9, heroName: p.name, compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel', 'Pinto', 'Moretti', 'Villa', 'Greco'].map((x, i) => ({ name: 'P. ' + x, num: i + 11 })), tipo: 'festa', onFine: () => {}, festa: datiFestaTitolo387(p, { kind: 'title', name: 'Lega', rem: 1, gap: 4 }, 'Rinaldi') }));
    const iv = setInterval(() => { const G = window.__CPM_G854 || {}, q = performance.now() - t; if (_VESTE3791 > 0) { visti++; if (G.tScena > 0) orol++; } if (!G.pronta && q < 90000) return; clearInterval(iv); const D = window.__CPM_G854_DBG, W = window.__CPM_W1521 && window.__CPM_W1521.spogliatoio, C = (D ? D.uomini : []).map(u => { const M = []; u.av.traverse(o => { if (o.isSkinnedMesh) M.push(o.name + ':' + o.geometry.attributes.position.count + ':' + (Array.isArray(o.material) ? o.material : [o.material]).map(m => m && m.color ? m.color.getHexString() : '').join()); }); return [u.o.slot, u.o.num, u.casa.x.toFixed(2), u.casa.z.toFixed(2), M.sort().join(';')].join('|'); });
      const r = { C, W: W ? { p: W.pezzi, mx: W.mx, tot: W.tot } : null, orol, visti, s: +(q / 1000).toFixed(1) }; Q.unmount(); e.remove(); setTimeout(() => fine(r), 800); }, 15); }), testo);
  await ctx.close(); return { ...R, err };
}
try { const [cv, cr] = [await corpi(ROSSO), await corpi(true)];
  ok('C', cv.W && cv.W.p >= 6 && cv.W.mx <= QUOTA * cv.W.tot && !cr.W && cv.C.length > 5 && cv.C.join() === cr.C.join() && cv.visti > 0 && !cv.orol && !cv.err.length, `giocatori ${cv.C.length}/${cr.C.length}, diversi ${cv.C.filter((x, i) => x !== cr.C[i]).length} · ${cv.W ? cv.W.p + ' tratti, il piu\' lungo ' + cv.W.mx + ' ms su ' + cv.W.tot : 'tutti in un colpo'} · orologio partito prima ${cv.orol} su ${cv.visti} · pronti dopo ${cv.s} e ${cr.s} s`);
  const [v, r] = [await braccio(ROSSO, false), await braccio(true, false)], m = await braccio(ROSSO, true), solo = (A, B) => A.filter(x => !B.includes(x)).length;
  for (const n of ['gala', 'festa']) { const a = v.R[n], c = r.R[n], x = m.R[n];
    ok('P ' + n, a.pezzi > 2 && c.pezzi === 1 && c.ms > 0 && a.ms <= QUOTA * c.ms, `pezzo piu' lungo ${a.ms} ms in ${a.pezzi} pezzi, in un colpo ${c.ms} ms (massimo ${QUOTA}) · sala finita dopo ${a.s} e ${c.s} s, non giudicato`);
    ok('S ' + n, a.S.length > 20 && a.S.join() === c.S.join(), `pezzi ${a.S.length}/${c.S.length}, diversi ${solo(a.S, c.S)}+${solo(c.S, a.S)}`);
    ok('V ' + n, a.visti > 0 && a.nudi === 0, `letture durante la costruzione ${a.visti}, senza schermata d'attesa ${a.nudi}`);
    ok('X ' + n, x.visti > 0 && !x.aperte && !x.veste, `chiusa a meta' (${x.visti ? 'si' : 'NO'}): attese rimaste ${x.aperte}, volti fermi ${x.veste}`); }
  const e = [...v.err, ...r.err, ...m.err]; ok('E', !e.length, `errori ${e.length}${e[0] ? ' · ' + e[0] : ''}`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS le sale aperte subito si costruiscono a pezzi'); process.exit(ko.length ? 1 : 0);
