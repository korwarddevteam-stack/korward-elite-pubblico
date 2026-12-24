#!/usr/bin/env node
/* [giro 2175 · PO-2402] GUARDIANO «un programma grafico solo per tutte le carnagioni». Dal giro 433 i giocatori di pelle scura compilavano un
   programma a parte (sigla «S» nella chiave `pelle225…`) per testa, pelle e gambe: con loro in campo budget-1631 superava il tetto dei programmi.
   Ora chi non e' scuro porta il fattore (1,1,1). Il guardiano legge i programmi vivi della partita: nessuna coppia deve differire per la sola «S».
   E l'immagine non cambia: lo stesso fotogramma fermo, disegnato coi due programmi, da' gli stessi pixel.
   Prova di non essere cieco: serve almeno un corpo scuro e uno non scuro in scena, altrimenti «non giudicato» = rosso.
   Rosso: --rosso (__CPM_NO_G2175), deve uscire 1.   Uso: node pelle-2175.mjs [--rosso] */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const srv = await startServer(), b = await launchBrowser(); const errs = [];
const { page: p } = await apriPartita780(b, srv.address().port, { name: 'Bil1631' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara: async p => { p.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await p.addInitScript(no => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; if (no) window.__CPM_NO_G2175 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), rd = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20) { window.__S = s; window.__R = r; window.__C = c; } return rd(s, c); }; return r; }; W.prototype = R.prototype; T.WebGLRenderer = W; }, 5); }, ROSSO); } });
await p.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(4000);
await p.evaluate(() => window.__CPM_FORCE_SIT(14, true)); await sleep(5000);
const v = await p.evaluate(() => { if (!window.__R) return null; const chiavi = window.__R.info.programs.map(q => q.cacheKey).filter(k => k.includes('pelle225'));
  let scuri = 0, altri = 0; window.__S.traverse(o => { const m = o.material; if (!m || Array.isArray(m)) return; const pr = window.__R.properties.get(m), u = pr && pr.uniforms && pr.uniforms.uPelle225; if (!u) return;
    const s = pr.uniforms.uScura433; if (s && s.value.x !== 1) scuri++; else altri++; });
  return { chiavi: chiavi.map(k => k.slice(k.indexOf('pelle225')) + '#' + k), scuri, altri, programmi: window.__R.info.programs.length }; });
/* stesso fotogramma fermo, disegnato col programma unico e con quello di prima (senza il fattore): devono uscire gli stessi pixel */
const px = ROSSO || !v ? null : await p.evaluate(() => { const T = window.THREE, R = window.__R, S = window.__S, C = window.__C.clone(); const W = 412, H = 640; C.aspect = W / H; C.updateProjectionMatrix();
  const rt = new T.WebGLRenderTarget(W, H), leggi = () => { const o = R.getRenderTarget(); R.setRenderTarget(rt); R.render(S, C); const b = new Uint8Array(W * H * 4); R.readRenderTargetPixels(rt, 0, 0, W, H, b); R.setRenderTarget(o); return b; };
  leggi(); const a = leggi(), a2 = leggi(); let rumore = 0; for (let i = 0; i < a.length; i++) if (a[i] !== a2[i]) rumore++;
  const visti = new Set(); S.traverse(o => { const m = o.material; if (!m || Array.isArray(m) || visti.has(m)) return; const pr = R.properties.get(m), u = pr && pr.uniforms && pr.uniforms.uScura433; if (!u || u.value.x !== 1) return; visti.add(m);
    const f = m.onBeforeCompile, k = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (sh, r) => { f.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace('*uScura433', '').replace('mix(uScura433,', 'mix(vec3(1.0),'); }; m.customProgramCacheKey = () => k() + '|prima'; m.needsUpdate = true; });
  const b = leggi(); let diversi = 0, max = 0; for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d) { diversi++; if (d > max) max = d; } }
  /* prova di non essere cieco: con quei materiali neri il quadro deve cambiare */
  visti.forEach(m => { const u = R.properties.get(m).uniforms.uPelle225; if (u) u.value = u.value.clone().multiplyScalar(0); }); const c = leggi(); let pelle = 0; for (let i = 0; i < a.length; i += 4) if (b[i] !== c[i]) pelle++;
  return { materiali: visti.size, rumore, diversi, max, pelle }; });
const guai = [];
if (!v) guai.push('scena non catturata'); else {
  const corpo = k => k.slice(k.indexOf('#') + 1), senzaS = k => corpo(k).replace(/(pelle225[LS][MADGO]*)S/, '$1');
  const visti = new Map(); for (const k of v.chiavi) { const n = senzaS(k); if (visti.has(n)) guai.push('due programmi per la stessa pelle: ' + visti.get(n).split('#')[0] + ' e ' + k.split('#')[0]); else visti.set(n, k); }
  if (!v.scuri || !v.altri) guai.push(`non giudicato: corpi scuri ${v.scuri}, altri ${v.altri}`);
  console.log(`programmi ${v.programmi} · di pelle ${v.chiavi.length} · materiali scuri ${v.scuri}, altri ${v.altri}`); }
if (px) { console.log('stesso fotogramma: ' + JSON.stringify(px)); if (px.rumore) guai.push('non giudicato: due disegni uguali differiscono in ' + px.rumore + ' valori');
  if (px.diversi) guai.push(`pixel diversi dal programma di prima: ${px.diversi}, scarto massimo ${px.max}`); if (px.pelle < 100) guai.push('non giudicato: solo ' + px.pelle + ' pixel di pelle nel quadro'); }
if (errs.length) guai.push('errori di pagina: ' + errs.join(' | '));
await b.close(); srv.close(); console.log(guai.join('\n')); console.log(`pelle-2175 [${ROSSO ? 'rosso' : 'verde'}]: ${guai.length ? '❌ ROSSO, ' + guai.length + ' violazioni' : '✅ VERDE'}`);
process.exit(guai.length ? 1 : 0);
