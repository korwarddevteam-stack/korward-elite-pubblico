#!/usr/bin/env node
/* [giro 1106, seguito dei primi piani del giro 1105] GUARDIANO tuta-1106 (npm run tuta-1106): profili e cerniera della tuta del mister
   non a denti di sega. Le righe della trama della tuta (_giaccaTex573, src/12) ora hanno il bordo sfumato dalla pendenza della loro distanza (cop1106), sempre a 512
   (nessuna mappa a 1024). Misura sulla trama vera del corpo del mister (ufficio, bordocampo):
   fra i texel di bordo fra profilo/cerniera (chiari) e tuta (colore del club), quota dei texel di passaggio (luminanza intermedia, sfumati).
   Le soglie secche di prima danno quota 0.
   VERDE: quota media >= SOGLIA. ROSSO (window.__CPM_NO_G1106, la tuta a 512 di prima): quota < SOGLIA_R, altrimenti la misura e' cieca.
   Uso: node tuta-1106.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = { ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }], bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }] };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) { const q = [], pe = [];
  for (const nome of Object.keys(SCENE)) { const [comp, props] = SCENE[nome];
    const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => pe.push(nome + ': ' + String(e.message).slice(0, 140)));
    await page.addInitScript(r => { window.__CPM_NO_G2091 = 1; if (r) window.__CPM_NO_G1106 = 1; }, rosso);/* [giro 2091] la tuta ora la disegna lo shader (guardiano tuta-2091): qui si misura la trama di prima, che resta quando lo shader della maglia e' spento */
    await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
    await page.evaluate(([comp, props]) => { const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { window.__S1106 = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
      const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, [comp, props]);
    await sleep(8000);
    const r = await page.evaluate(() => { const S0 = window.__S1106; if (!S0) return null; let best = null;
      S0.traverse(m => { if (!m.isMesh || !m.visible) return; (Array.isArray(m.material) ? m.material : [m.material]).forEach(mt => { const t = mt && mt.map; if (t && t.userData && t.userData.mappa573 && t.image && t.image.width) best = best || t; }); });
      if (!best) return null; const im = best.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const W = c.width, D = x.getImageData(0, 0, W, W).data;
      const L = o => 0.2126 * D[4 * o] + 0.7152 * D[4 * o + 1] + 0.0722 * D[4 * o + 2]; let lo = 1e9; for (let o = 0; o < W * W; o += 7) { const l = L(o); if (l > 5 && l < lo) lo = l; }
      /* chiaro = profilo/cerniera (luminanza >= 150), tuta = vicino al minimo; passaggio = in mezzo con almeno un vicino chiaro e uno scuro */
      let bordo = 0, sfum = 0; for (let y = 1; y < W - 1; y++) for (let xx = 1; xx < W - 1; xx++) { const o = y * W + xx, l = L(o), v = [L(o - 1), L(o + 1), L(o - W), L(o + W)]; const chiaro = v.some(z => z >= 150), scuro = v.some(z => z < lo + 40);
        if (!(chiaro && scuro)) continue; if (l >= 150 || l < lo + 40) { if (l >= 150) bordo++; continue; } bordo++; sfum++; }
      return { W, bordo, q: bordo ? sfum / bordo : 0, campioni: best.userData.campioni581 }; });
    q.push({ scena: nome, ...(r || { q: null }) }); await ctx.close(); }
  return { q, pe }; }
/* SOGLIE fissate DOPO la prima misura (lo dico): verde 0,394 (ufficio e bordocampo, stesso corpo; con la trama a 1024 era 0,499 ma serviva la mappa del busto a 1024 in partita: tolta), rosso 0,000. */
const SOGLIA = 0.25, SOGLIA_R = 0.10;
const V = await braccio(false), R = await braccio(true); await b.close(); srv.close();
const media = x => { const a = x.q.map(z => z.q).filter(v => v != null); return a.length === x.q.length && a.length ? +(a.reduce((s, v) => s + v, 0) / a.length).toFixed(3) : null; };
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: ${x.q.map(z => `${z.scena} ${z.q == null ? 'non misurata' : z.q.toFixed(3) + ' (bordo ' + z.bordo + ', campioni ' + z.campioni + ')'}`).join(' · ')} · media ${media(x)}${x.pe.length ? ' · errori ' + x.pe.join(' | ') : ''}`);
const ko = []; if (!(media(V) >= SOGLIA)) ko.push(`verde: quota sfumata ${media(V)} < ${SOGLIA}`); if (V.pe.length) ko.push('verde: errori di pagina');
if (!(media(R) != null && media(R) < SOGLIA_R)) ko.push(`rosso: quota ${media(R)} non sotto ${SOGLIA_R}: la misura e' cieca`);
console.log(ko.length ? '❌ tuta-1106\n  · ' + ko.join('\n  · ') : '✅ tuta-1106 verde (profili e cerniera sfumati, il rosso li vede secchi)'); process.exit(ko.length ? 1 : 0);
