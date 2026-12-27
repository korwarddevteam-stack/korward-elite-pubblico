#!/usr/bin/env node
/* [giro 2194 · PO-2421] GUARDIANO DEI PROGRAMMI DOPPI DELLE RISERVE. Banco, corpi accesi, telefono 412x915, highlight gi14 in scelta.
   Due pagine: una col gioco com'e', una con __CPM_NO_G2194 (la pelle delle riserve arriva dopo la controluce e resta fuori).
   A (meno programmi): la pagina verde compila almeno 5 programmi grafici in meno (misurato 66 contro 73).
   B (stessa immagine): con la partita in pausa si disegnano SOLO i corpi della panchina (riserve e staff), da due punti di vista, e
     l'impronta dei pixel e' identica nelle due pagine; un terzo disegno senza i corpi deve dare un'impronta diversa (i corpi sono nel quadro).
   ROSSO (CPM_ROSSO2194=1): entrambe le pagine senza il giro 2194, A deve cadere. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2194 === '1', GI = +(process.env.CPM_GI2194 || 14);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const misura = async (spento, nome) => {
  const { page } = await apriPartita780(b, port, { name: 'Prog2194' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(sp => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_NO_ESIT2112 = 1; if (sp) window.__CPM_NO_G2860 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const RR = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) { window.__SC2194 = sc; window.__R2194 = r; } return RR(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 2); }, spento); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, GI, { timeout: 90000 }).catch(() => {});
  await sleep(2500); await page.evaluate(() => { window.__CPM_PAUSA1944 = true; }); await sleep(3000);
  const R = await page.evaluate(() => { const sc = window.__SC2194, r = window.__R2194; if (!sc || !r) return null; const programmi = (r.info.programs || []).length;
    const cam = new THREE.PerspectiveCamera(30, 412 / 915, 0.5, 200), tenuti = [], panca = [];
    for (const o of sc.children) { if (o.isLight) continue; let pel = false; o.traverse(x => { const ms = x.material ? (Array.isArray(x.material) ? x.material : [x.material]) : []; for (const m of ms) if (/pelle225/.test(m.customProgramCacheKey ? String(m.customProgramCacheKey()) : '')) pel = true; });
      if (pel && Math.abs(o.position.z) > 34 && !o.visible) { panca.push(o); o.visible = true; } else { tenuti.push([o, o.visible]); o.visible = false; } }
    const gl = r.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, buf = new Uint8Array(W * H * 4);
    const foto = () => { const v = []; for (const s of [-1, 1]) { cam.position.set(s * 14, 1.6, -30); cam.lookAt(s * 14, 0.9, -38); cam.updateMatrixWorld(true); r.setRenderTarget(null); r.render(sc, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf); let h = 0; for (let k = 0; k < buf.length; k++)h = (h * 31 + buf[k]) >>> 0; v.push(h); } return v.join('-'); };
    const con = foto(); for (const o of panca) o.visible = false; const senza = foto(); for (const [o, v] of tenuti) o.visible = v;
    return { chiavi:(r.info.programs||[]).map(p=>String(p.cacheKey)), programmi, panca: panca.length, con, senza }; });
  await page.close(); return { nome, ...(R || {}), errori: pe };
};
let esito = false, V = null, S = null;
try {
  V = await misura(ROSSO, ROSSO ? 'verde (rosso)' : 'verde'); S = await misura(true, 'senza 2194');
const n=k=>{const a=k.split(',');return k};const A=new Set(V.chiavi),B=new Set(S.chiavi);const f=x=>x.replace(/pg2860\|/g,'');console.log(V.chiavi.length,S.chiavi.length);const cnt=(L)=>{const o={};L.forEach(k=>{const q=f(k).replace(/function[\s\S]*?(?=,|$)/,'FN');o[q]=(o[q]||0)+1});return o};const a=cnt(V.chiavi),c=cnt(S.chiavi);for(const k of new Set([...Object.keys(a),...Object.keys(c)]))if((a[k]||0)!==(c[k]||0))console.log(a[k]||0,c[k]||0,k.length,k.slice(0,260),'...',k.slice(-420));console.log('PG',V.chiavi.filter(k=>/pg2860/.test(k)).length,'ST',V.chiavi.filter(k=>/st1838/.test(k)).length,S.chiavi.filter(k=>/st1838/.test(k)).length);
  const okA = V.programmi != null && S.programmi - V.programmi >= 5, okB = V.panca >= 8 && V.con === S.con && V.con !== V.senza, okE = !V.errori.length && !S.errori.length;
  console.log(`programmi: ${V.programmi} contro ${S.programmi} senza il giro 2194 · corpi della panchina ${V.panca} · stessa immagine ${V.con === S.con} · corpi nel quadro ${V.con !== V.senza}`);
  if (V.errori.length || S.errori.length) console.log('errori pagina:', V.errori.concat(S.errori).slice(0, 3).join(' | '));
  esito = ROSSO ? (!okA && okE) : (okA && okB && okE);
} catch (e) { console.log('errore:', String(e.message || e).slice(0, 200)); }
console.log(ROSSO ? (esito ? '✅ PASS programmi-2194 rosso: senza il giro i programmi non scendono' : '❌ FAIL programmi-2194 rosso: il guardiano non separa')
  : (esito ? '✅ PASS programmi-2194: meno programmi, stessa immagine' : '❌ FAIL programmi-2194'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
