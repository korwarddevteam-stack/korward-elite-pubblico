#!/usr/bin/env node
/* [giro 1952 · PO-2179] GUARDIANO: LA COPIA DI UN CORPO NON SCRIVE IN TESTO MAGLIE O OSSA. SkeletonUtils.clone (passo misurato
   _passoNaturale7, posa a terra 366, profili) passa da Object3D.copy, che fa JSON.stringify(userData) di ogni nodo. Una maglia o un
   osso messo in userData come proprieta' normale costa centinaia di KB a copia (giro 1693: 4,3 s in 70 s di partita, scatti 67-83 ms)
   o fa FALLIRE la copia (giro 1875: l'osso della mano contiene se stesso). Partita vera, corpi accesi, 60 s di gioco:
   A nessuna copia fallita · B tempo totale delle copie sotto 1,5 s · C nessun nodo dei corpi in scena con userData che non si scrive o
   supera 20 KB. Rosso: CPM_ROSSO1952=1 (gioco con __CPM_NO_G1952) deve fallire. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1952 === '1', SEC = +(process.env.CPM_SEC || 60), braccio = ROSSO ? 'rosso' : 'verde';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_NO_ESIT2112 = 1; if (r) window.__CPM_NO_G1952 = 1;
  window.__CL1952 = { n: 0, err: 0, ms: 0 };
  const hook = () => { if (!window.THREE || !THREE.SkeletonUtils || THREE.SkeletonUtils.__h1952) return setTimeout(hook, 30);
    const SU = THREE.SkeletonUtils, c0 = SU.clone; SU.__h1952 = 1;
    SU.clone = function () { const t = performance.now(); try { return c0.apply(this, arguments); } catch (e) { window.__CL1952.err++; throw e; } finally { window.__CL1952.n++; window.__CL1952.ms += performance.now() - t; } }; };
  hook();
  const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
    const N = function (x) { const rr = new O(x); const R = rr.render.bind(rr); rr.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC1952 = sc; return R(sc, c); }; return rr; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }, ROSSO); };
let esito = 1, motivo = '';
try {
  const { page } = await apriPartita780(b, port, { name: 'Pro1952' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => { window.__CPM_AUTOPLAY = 1; }).catch(() => {});
  await sleep(SEC * 1000);
  const r = await page.evaluate(() => { const cl = window.__CL1952; const S = window.__SC1952 || null;
    const brutti = []; let nodi = 0, corpi = 0;
    const scena = S;
    if (scena) scena.traverse(o => { if (!o.isSkinnedMesh) return; corpi++; let r0 = o; while (r0.parent && r0.parent !== scena) r0 = r0.parent;
      if (r0.__v1952) return; r0.__v1952 = 1; r0.traverse(n => { nodi++; let len = 0; try { len = JSON.stringify(n.userData).length; } catch (e) { len = -1; }
        if (len < 0 || len > 20000) { const ks = Object.keys(n.userData).map(k => { let l = 0; try { l = JSON.stringify(n.userData[k]).length; } catch (e) { l = -1; } return [k, l]; }).filter(x => x[1] < 0 || x[1] > 5000).map(x => x[0] + (x[1] < 0 ? '(giro)' : '(' + Math.round(x[1] / 1024) + 'KB)'));
          brutti.push(`${n.name || n.type}:${len < 0 ? 'non si scrive' : Math.round(len / 1024) + ' KB'}:${ks.join(',')}`); } }); });
    return { n: cl.n, err: cl.err, ms: Math.round(cl.ms), scena: !!scena, corpi, nodi, brutti: [...new Set(brutti)].slice(0, 6), nb: brutti.length }; });
  console.log(`  copie ${r.n} · fallite ${r.err} · tempo ${r.ms} ms · nodi dei corpi visitati ${r.nodi} (maglie ${r.corpi}) · nodi con userData pesante ${r.nb} ${r.brutti.join(' | ')}`);
  const A = r.err === 0, B = r.ms < 1500, C = r.scena && r.nodi > 100 && r.nb === 0;
  if (!r.scena || r.nodi <= 100) motivo = 'scena dei corpi non trovata: non giudicato';
  else motivo = [A ? '' : `A ${r.err} copie fallite`, B ? '' : `B copie ${r.ms} ms`, C ? '' : `C ${r.nb} nodi pesanti`].filter(Boolean).join(' · ');
  const verde = A && B && C;
  if (ROSSO) { esito = verde ? 1 : 0; console.log(verde ? `FAIL [rosso] il gioco senza 1952 passa: il guardiano non vede` : `PASS [rosso] senza 1952 il guardiano boccia (${motivo})`); }
  else { esito = verde ? 0 : 1; console.log(verde ? `PASS [verde] copie dei corpi leggere e riuscite` : `FAIL [verde] ${motivo}`); }
} catch (e) { console.log(`FAIL [${braccio}] errore della sonda: ${String(e.message).slice(0, 200)}`); esito = 1; }
await b.close(); srv.close(); process.exit(esito);
