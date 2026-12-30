#!/usr/bin/env node
/* [giro 3827 · PO-4054] GUARDIANO: il primo volto non paga i lavori che si fanno una volta sola per tutti, e i volti restano quelli.
   La sala del preparatore aperta da zero due volte, col vestire di prima (__CPM_NO_G3827) e col nuovo:
     T · il volto piu' lento da indossare costa al massimo il 60% di prima (stessa macchina, due bracci);
     A · atlante delle ciocche, atlante dei ricci e orlo della trama: identici byte per byte col conto di prima, nella stessa pagina;
     G · teste comuni (collo e colletto compresi) identiche numero per numero fra i due bracci;
     V · tutti i volti indossati in tutti e due i bracci.
   Uso: npm run volti-3827 · CPM_ROSSO=1 deve far cadere T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const giro = async no => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_SORTE3524: false, __CPM_T502: [] }); if (r) window.__CPM_NO_G3827 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, no]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(2000);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 }); });
  await p.waitForFunction(() => window.__CPM_T502.length >= 2, null, { timeout: 90000, polling: 200 }).catch(() => null); await sleep(1500);
  const r = await p.evaluate(() => { const S = TESTE470, H = A => _fnv3478(A.slice()), v = window.__CPM_NO_G3827, due = f => [1, undefined].map(x => { window.__CPM_NO_G3827 = x; return f(); });
    const atl = n => due(() => { S[n] = null; const t = n === 'atl478' ? _atl478() : _atl2764(); return H(new Uint8Array(t.image.data)); }), orlo = due(() => { S.atl.orlo2111 = null; const o = _orlo2111(S.atl.cop); return H(new Uint8Array(o.buffer.slice(o.byteOffset, o.byteOffset + o.byteLength))) + '/' + H(S.atl.orlo2111); });
    const A = { ciocche: atl('atl2764'), ricci: atl('atl478'), orlo }; window.__CPM_NO_G3827 = v;
    const geo = {}; for (const l of ['lod0', 'lod1', 'lod2']) { const g = S.geo[l]; if (!g || !g.isBufferGeometry || !g.userData.sotto1740) continue; geo[l] = Object.keys(g.attributes).sort().map(n => { const a = g.attributes[n].array; return n + H(new Uint8Array(a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength))); }).join() + (g.index ? H(new Uint8Array(new Uint32Array(g.index.array).buffer)) : ''); }
    return { T: window.__CPM_T502.map(x => x[3]), A, geo, err: window.__CPM_ERR470 || '' }; }); await ctx.close(); return r; };
const prima = await giro(true), ora = await giro(ROSSO); await b.close(); srv.close();
const m0 = Math.max(0, ...prima.T), m1 = Math.max(0, ...ora.T), Q = Object.entries(ora.A), L = Object.keys(ora.geo).filter(l => prima.geo[l]);
const E = [['T', m0 > 0 && m1 > 0 && m1 <= m0 * 0.6, `volto piu' lento ${m1} ms, prima ${m0} (tutti: ${ora.T.join(' ')} contro ${prima.T.join(' ')})`], ['A', Q.every(([, v]) => v[0] === v[1]), Q.map(([n, v]) => `${n} ${v[0] === v[1] ? 'uguale' : 'DIVERSO'}`).join(', ')], ['G', L.length > 0 && L.every(l => prima.geo[l] === ora.geo[l]), `teste comuni confrontate: ${L.join(' ') || 'nessuna'}, diverse ${L.filter(l => prima.geo[l] !== ora.geo[l]).join(' ') || 'nessuna'}`], ['V', ora.T.length >= 2 && ora.T.length === prima.T.length && !ora.err, `volti indossati ${ora.T.length}, prima ${prima.T.length} ${ora.err.slice(0, 200)}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} volti-3827 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
