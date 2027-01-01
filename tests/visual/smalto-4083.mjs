#!/usr/bin/env node
/* [giro 4083 · PO-4310, Antonio 1/1/2027 «migliora la qualita' delle citta' e degli stadi»] GUARDIANO: I CARTELLONI SMALTATI DEGLI STADI IN MATTONI HANNO I
   COLORI CON CUI SONO DIPINTI. La trama era letta come lineare e il materiale aveva un bagliore grigio: il verde, il blu e il granata scuri uscivano azzurrino e
   rosa pallido e la scritta crema spariva (foto del censimento in docs/sviluppo/RAPPORTO-giro4083.md). Legge la SCENA: (1) nei mattoni ogni cartellone illuminato
   ha la trama in sRGB e un bagliore sotto 0,06; (2) nel borgo resta com'era (sRGB, bagliore 0x2a2a2a); (3) in uno stadio moderno i cartelloni restano luminosi
   (MeshBasic) e nessuno e' toccato; (4) nessun errore di pagina. CPM_ROSSO=1: gira con __CPM_NO_G4083 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
for (const caso of ['mattoni:25000', 'borgo:3000', 'moderno_it:50000']) {
  const [tpl, cap] = caso.split(':'), page = await b.newPage({ viewport: { width: 412, height: 700 } }); await installCdnRoutes(page); page.on('pageerror', e => guai.push(`${caso}: errore ${String(e.message).slice(0, 140)}`));
  await page.addInitScript(([tpl, cap, no]) => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; window.__CPM_STADIUM_TPL_FORCE = tpl; window.__CPM_STADIUM_CAP_FORCE = +cap; if (no) window.__CPM_NO_G4083 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) window.__S4083 = s; return pr(s, c); }; return r; }; W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, [tpl, cap, ROSSO]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Smalto4083' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await sleep(2500);
  const r = await page.evaluate(() => { const S = window.__S4083; if (!S) return null; let lambert = 0, basic = 0, srgb = 0, bagliore = 0;
    S.traverse(o => { if (!o.isMesh || o.userData.ost245 !== 'cartellone-led') return; const m = o.material; if (m.isMeshLambertMaterial) { lambert++; if (m.map && m.map.encoding === THREE.sRGBEncoding) srgb++; bagliore = Math.max(bagliore, m.emissive.r, m.emissive.g, m.emissive.b); } else if (m.isMeshBasicMaterial) basic++; });
    return { kind: window.__CPM_ADK064 && window.__CPM_ADK064.kind, lambert, basic, srgb, bagliore: +bagliore.toFixed(3) }; });
  console.log(caso, ROSSO ? 'rosso' : 'verde', JSON.stringify(r)); await page.close(); if (!r) { guai.push(`${caso}: non giudicato, scena non trovata`); continue; }
  if (tpl === 'mattoni') { if (r.lambert < 8) guai.push(`mattoni: cartelloni smaltati ${r.lambert}, attesi almeno 8`); if (r.srgb !== r.lambert) guai.push(`mattoni: ${r.lambert - r.srgb} cartelloni con la trama letta lineare (colori slavati)`); if (r.bagliore >= 0.06) guai.push(`mattoni: bagliore grigio ${r.bagliore} sopra 0,06`); }
  if (tpl === 'borgo') { if (r.lambert < 8 || r.srgb !== r.lambert) guai.push(`borgo: tavole ${r.lambert}, in sRGB ${r.srgb}`); if (Math.abs(r.bagliore - 42 / 255) > 0.01) guai.push(`borgo: bagliore cambiato (${r.bagliore})`); }
  if (tpl === 'moderno_it' && (r.lambert || r.basic < 8)) guai.push(`moderno: cartelloni luminosi ${r.basic}, smaltati ${r.lambert} (attesi 0)`);
}
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
