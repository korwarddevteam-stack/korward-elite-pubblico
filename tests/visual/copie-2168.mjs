#!/usr/bin/env node
/* [giro 2168 · PO-2395] GUARDIANO: LE CACHE DELLE OSSA DI PRESA E ABBRACCIO NON SI COPIANO IN TESTO. _ossa874 (b874), _ossa1025 (b1025),
   _braccio1025 (a1025l/r), _gamba1031 (g1031l/r) e _vossa1031 (v1031) tengono in userData del corpo la maglia disegnata e le ossa: come
   proprieta' normali, SkeletonUtils.clone (passo misurato _passoNaturale7) le scriveva con JSON.stringify, trame comprese (misurato nella
   partita vera x2: 386 ms in un fotogramma all'inizio del gioco). Banco, corpi accesi: su ogni corpo in scena si chiamano le sei funzioni,
   poi A ognuna restituisce ossa vere e la seconda chiamata la stessa cache · B userData del corpo sotto 20 KB in testo e nessuna trama
   scritta (Texture.toJSON) copiando il corpo · C la copia trova le SUE ossa (non quelle dell'originale). Rosso: CPM_ROSSO2168=1 (gioco con
   __CPM_NO_G2168) deve fallire. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2168 === '1', braccio = ROSSO ? 'rosso' : 'verde';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (r) window.__CPM_NO_G2168 = 1;
  const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
    const N = function (x) { const rr = new O(x); const R = rr.render.bind(rr); rr.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC2168 = sc; return R(sc, c); }; return rr; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    window.__TJ2168 = 0; const tj = THREE.Texture.prototype.toJSON; THREE.Texture.prototype.toJSON = function (m) { window.__TJ2168++; return tj.call(this, m); }; }, 5); }, ROSSO); };
let esito = 1, motivo = '';
try {
  const { page } = await apriPartita780(b, port, { name: 'Copie2168' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => { const S = window.__SC2168; if (!S) return false; let n = 0; S.traverse(o => { if (o.isSkinnedMesh && o.visible && o.skeleton && o.skeleton.bones.some(b => b.name === 'hand_r')) n++; }); return n >= 4; }, null, { timeout: 180000 }).catch(() => {});
  await sleep(1500);
  const r = await page.evaluate(() => { const S = window.__SC2168; if (!S) return { scena: false };
    const radici = new Set(); S.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.skeleton || !o.skeleton.bones.some(b => b.name === 'hand_r')) return; let r0 = o; while (r0.parent && r0.parent !== S) r0 = r0.parent; radici.add(r0); });
    const F = [['b874', x => _ossa874(x)], ['b1025', x => _ossa1025(x)], ['a1025l', x => _braccio1025(x, 'l')], ['a1025r', x => _braccio1025(x, 'r')], ['g1031l', x => _gamba1031(x, 'l')], ['g1031r', x => _gamba1031(x, 'r')], ['v1031', x => _vossa1031(x)]];
    let corpi = 0, vuote = 0, cambia = 0, pesanti = 0, maxKB = 0, proprie = 0, altrui = 0, tj = 0, msMax = 0; const nomi = [];
    for (const R of [...radici].slice(0, 8)) { corpi++;
      for (const [k, f] of F) { const a = f(R), a2 = f(R); if (!a) vuote++; else if (a !== a2) cambia++; }
      let len = 0; try { len = JSON.stringify(R.userData).length; } catch (e) { len = 1e9; } maxKB = Math.max(maxKB, len / 1024); if (len > 20000) { pesanti++; nomi.push(Object.keys(R.userData).filter(k => /874|1025|1031/.test(k)).join(',')); }
      const t0 = window.__TJ2168, t = performance.now(); const c = THREE.SkeletonUtils.clone(R); msMax = Math.max(msMax, performance.now() - t); tj += window.__TJ2168 - t0;
      const ac = _braccio1025(c, 'r'), ao = _braccio1025(R, 'r'); if (ac && ao) { if (ac.U !== ao.U) { let su = false; c.traverse(n => { if (n === ac.U) su = true; }); if (su) proprie++; else altrui++; } else altrui++; } }
    return { scena: true, corpi, vuote, cambia, pesanti, maxKB: +maxKB.toFixed(1), proprie, altrui, tj, msMax: Math.round(msMax), nomi: [...new Set(nomi)].slice(0, 3) }; });
  console.log(`  corpi ${r.corpi} · cache vuote ${r.vuote} · cache rifatte ${r.cambia} · userData max ${r.maxKB} KB (pesanti ${r.pesanti} ${(r.nomi || []).join(' | ')}) · trame scritte copiando ${r.tj} · copia piu' lunga ${r.msMax} ms · ossa della copia proprie ${r.proprie} altrui ${r.altrui}`);
  if (!r.scena || r.corpi < 4) motivo = 'corpi in scena non trovati: non giudicato';
  else { const A = r.vuote === 0 && r.cambia === 0, B = r.pesanti === 0 && r.tj === 0, C = r.proprie === r.corpi && r.altrui === 0;
    motivo = [A ? '' : `A cache vuote ${r.vuote} rifatte ${r.cambia}`, B ? '' : `B ${r.pesanti} corpi con userData pesante, ${r.tj} trame scritte`, C ? '' : `C ossa della copia proprie ${r.proprie}/${r.corpi}`].filter(Boolean).join(' · '); }
  const verde = !motivo;
  if (ROSSO) { esito = (!verde && !/non giudicato/.test(motivo)) ? 0 : 1; console.log(esito === 0 ? `PASS [rosso] senza 2168 il guardiano boccia (${motivo})` : `FAIL [rosso] ${motivo || 'il gioco senza 2168 passa: il guardiano non vede'}`); }
  else { esito = verde ? 0 : 1; console.log(verde ? `PASS [verde] cache delle ossa non copiate, copie leggere` : `FAIL [verde] ${motivo}`); }
} catch (e) { console.log(`FAIL [${braccio}] errore della sonda: ${String(e.message).slice(0, 200)}`); esito = 1; }
await b.close(); srv.close(); process.exit(esito);
