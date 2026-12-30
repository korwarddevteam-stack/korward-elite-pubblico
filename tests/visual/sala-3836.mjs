#!/usr/bin/env node
/* [giro 3836 · PO-4063] GUARDIANO: la sala della riunione tecnica, preparata dietro la Home, si monta a pezzi ed e' la stessa.
   Due aperture dello stesso salvataggio, una col montaggio di prima (__CPM_NO_G3836) e una col nuovo; la Home prepara da sola la riunione:
     P · il montaggio e' fatto in almeno 10 passi (prima uno solo);
     T · il passo piu' lungo dura al massimo il 65% di prima (rapporto fra i due bracci sulla stessa macchina);
     I · stessi oggetti fermi nello stesso ordine: nome, posto, forma e colori identici (i corpi arrivano dopo e non c'entrano).
   Uso: npm run sala-3836 · CPM_ROSSO=1 (interruttore acceso in tutti e due i bracci) deve far cadere P e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const giro = async no => { const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_R2789: 1, __CPM_BC876: 1, __CPM_SCENE2569: 1, __CPM_M3836: [] }); if (r) window.__CPM_NO_G3836 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, no]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await p.evaluate(() => { const a = THREE.Object3D.prototype.add; THREE.Object3D.prototype.add = function (...x) { if (this.isScene && x[0] && x[0].name === 'schermo') window.__SC36 = this; return a.apply(this, x); }; });
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 });
  /* montata = l'elenco dei passi della riunione non cresce piu' da 2,5 s */
  let ult = -1, da = Date.now(); const T0 = Date.now(); while (Date.now() - T0 < 60000) { const n = await p.evaluate(() => { const m = window.__CPM_M3836.find(x => x.tipo === 'riunione'); return m && window.__SC36 ? m.ms.length : 0; }); if (n !== ult) { ult = n; da = Date.now(); } if (n > 0 && Date.now() - da > 2500) break; await sleep(200); }
  const r = await p.evaluate(() => { const sc = window.__SC36, o = []; const h = a => { let x = 2166136261; const u = new Uint32Array(a.buffer, a.byteOffset, a.byteLength >> 2); for (let i = 0; i < u.length; i++) x = Math.imul(x ^ u[i], 16777619); return x >>> 0; };
    if (sc) for (const c of sc.children) { let pelle = false; c.traverse(q => { if (q.isSkinnedMesh) pelle = true; }); if (pelle) break;/* da qui in poi corpi e oggetti in mano: arrivano dopo, coi vestiti */ if (c.isLight) { o.push([c.type, c.intensity, c.position.toArray().join()].join('|')); continue; } if (!c.isMesh || !c.geometry.attributes.position) continue; const A = c.geometry.attributes; o.push([c.name, c.position.toArray().map(v => v.toFixed(5)).join(), c.rotation.toArray().slice(0, 3).map(v => v.toFixed(5)).join(), h(A.position.array), A.normal ? h(A.normal.array) : 0, A.color ? h(A.color.array) : 0, c.material && c.material.color ? c.material.color.getHexString() : ''].join('|')); }
    const m = window.__CPM_M3836.filter(x => x.tipo === 'riunione'); window.__SC36 = null; return { o, ms: m.length ? m[0].ms : [], tutte: window.__CPM_M3836.map(x => [x.tipo, x.ms.length]) }; }); await ctx.close(); return { ...r, err }; };
/* la preparazione dietro la Home parte da sola: se in 60 s non parte si riapre la pagina, una volta; se non parte nemmeno allora e' rosso */
const prova = async no => { const r = await giro(no); if (r.ms.length) return r; console.log('   (sala non preparata in 60 s: riapro la pagina)'); return giro(no); };
const A = await prova(true), B = await prova(ROSSO); await b.close(); srv.close();
const top = L => Math.round(Math.max(0, ...L)), tot = L => Math.round(L.reduce((a, x) => a + x, 0)), m0 = top(A.ms), m1 = top(B.ms), div = A.o.filter((x, i) => x !== B.o[i]);
const E = [['P', B.ms.length >= 10, `passi ${B.ms.length} (prima ${A.ms.length})`], ['T', m0 > 0 && m1 > 0 && m1 <= m0 * .65, `passo piu' lungo ${m1} ms, prima ${m0} (tutto ${tot(B.ms)} contro ${tot(A.ms)}) [${B.ms.map(x => Math.round(x)).join(' ')}]`], ['I', A.o.length >= 15 && A.o.length === B.o.length && !div.length && !B.err.length, `oggetti fermi ${B.o.length} e ${A.o.length}, diversi ${div.length}, errori ${JSON.stringify(B.err)}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); if (div.length) console.log('   ', div.slice(0, 3)); const V = E.every(e => e[1]); if (!V) console.log('   montaggi', JSON.stringify(B.tutte)); console.log(`${V ? '✅' : '❌'} sala-3836 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
