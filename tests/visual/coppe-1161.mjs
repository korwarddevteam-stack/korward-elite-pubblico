#!/usr/bin/env node
/* [giro 1161 · PO-1387] GUARDIANO: LE COPPE DELLA PREMIAZIONE IN CAMPO SONO A SCALA VERA (Antonio 21/12 «La coppe ed i trofei sono giganti
   rispetto all'eroe»). Premiazione forzata per coppa, campionato e internazionale (corpi accesi, 412x915), salto al «lift»; si misura il
   riquadro dei pezzi visibili del trofeo in metri di scena (l'eroe e' alto 1,70-1,90).
   MISURATO prima: coppa 0,71 x 0,73 · piatto 0,61 · internazionale 0,83 x 0,80. Dopo: 0,56 · 0,47 · 0,65.
   VERDE: coppa <= 0,62 m · piatto <= 0,52 · internazionale <= 0,70, e ogni trofeo >= 0,40 (non sparito).
   ROSSO (__CPM_NO_G1161): coppa > 0,62 (le misure di prima). Uso: node coppe-1161.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const MAX = { cup: 0.62, league: 0.52, int: 0.70 };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const init = f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; for (const k of f) window[k] = 1;
  const t = setInterval(() => { const T = window.THREE; if (T && T.Scene && !T.Scene.prototype.__w1161) { const S = T.Scene.prototype, o = S.updateMatrixWorld;
    S.updateMatrixWorld = function (x) { if (this.children.length > 30) window.__S1161 = this; return o.call(this, x); }; S.__w1161 = 1; clearInterval(t); } }, 30); };
async function misura(kind, flags) {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p); await p.addInitScript(init, flags);
  try {
    await openMatch(p, port, { skipLoadAll: true, name: 'Coppe1161' });
    await p.waitForFunction(() => window.__CPM_GLB_READY, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
    await p.evaluate(k => window.__CPM_FORCE_CEREMONY({ name: 'TITOLO', kind: k }), kind);
    await p.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beats, null, { timeout: 60000 });
    const info = await p.evaluate(() => window.__CPM_CER425); const i = info.beats.indexOf('lift');
    await p.evaluate(t => { window.__CPM_CERT_SET = t; }, (i > 0 ? info.beatsD.slice(0, i).reduce((a, x) => a + x, 0) : 8) + 1.8);
    /* evento: il trofeo visibile e fuori dal deposito (y > -10) */
    await p.waitForFunction(() => { const s = window.__S1161; if (!s) return false; let ok = false; s.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && g && g.radiusTop === 0.42 && g.radiusBottom === 0.22 && o.parent && o.parent.visible && o.parent.position.y > -10) ok = true; }); return ok; }, null, { timeout: 60000, polling: 300 });
    await sleep(1500);
    return await p.evaluate(() => { const T = THREE, s = window.__S1161; let tg = null;
      s.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && g && g.radiusTop === 0.42 && g.radiusBottom === 0.22 && o.parent && o.parent.isGroup) tg = o.parent; });
      const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
      const bx = new T.Box3(); tg.updateMatrixWorld(true); tg.traverse(o => { if (o.isMesh && vis(o)) bx.expandByObject(o); });
      return { h: +(bx.max.y - bx.min.y).toFixed(3), largo: +(bx.max.x - bx.min.x).toFixed(3), scala: +tg.scale.y.toFixed(3) }; });
  } catch (e) { return { err: String(e.message).slice(0, 120) }; } finally { await p.close(); }
}
const V = {}, ko = [];
for (const k of ['cup', 'league', 'int']) { V[k] = await misura(k, []); const m = V[k];
  if (!(m.h > 0)) ko.push(`${k}: non giudicato ${JSON.stringify(m)}`); else if (m.h > MAX[k] || m.h < 0.40) ko.push(`${k}: alto ${m.h} m (fascia 0,40-${MAX[k]})`); }
const R = await misura('cup', ['__CPM_NO_G1161']);
await b.close(); srv.close();
console.log('VERDE', JSON.stringify(V)); console.log('ROSSO __CPM_NO_G1161 (coppa)', JSON.stringify(R));
const rok = R.h > MAX.cup; if (!rok) ko.push('il rosso non si vede: coppa ' + JSON.stringify(R));
console.log(ko.length ? '❌ coppe-1161 ROSSO · ' + ko.join(' | ') : '✅ coppe-1161 verde (e il rosso si vede)'); process.exit(ko.length ? 1 : 0);
