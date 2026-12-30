/* Guardiano ombre-2112 (giro hl2112, pezzo 24) — sul telefono ogni corpo ha l'ombra, e di notte le quattro ombre dei riflettori.
   Prima: in un highlight a 412 px nessuna maglia dei corpi faceva ombra (castShadow spento sul telefono) e nessun disco d'ombra
   (quello del 7.529 stava solo nella fabbrica CH38): i giocatori galleggiavano. Ora 'ombre2112' (src/12, due InstancedMesh).
   Misura sulla scena disegnata (render agganciato), punizione forzata, corpi accesi, 412x915:
   - le istanze: un'ombra di contatto per ogni corpo visibile (>= 5) e, di notte, una lunga per riflettore (4 per corpo), di giorno una;
   - i pixel: camera ortografica a piombo sull'eroe (corpi nascosti), render con e senza le ombre; scurimento medio entro 0,4 u
     dai piedi >= 0,08 (verde misurato 0,12-0,22, rosso 0); di notte, fra 1 e 2 u, almeno 3 bracci d'ombra separati (24 settori, scurimento >= 0,025; verde misurato ~0,07 per braccio, rosso 0).
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G2112W (niente ombre) e deve uscire 1. */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let ok = true; const righe = [];
async function misura(tod) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
  await page.addInitScript(o => {
    window.__CPM_GLB = true; window.__CPM_TOD = o.tod; window.__CPM_REC = 1; if (o.rosso) window.__CPM_NO_G2112W = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a); window.__R = r; const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S = s; window.__C = c; } return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, { tod, rosso: ROSSO });
  await openMatch(page, port, { skipLoadAll: true, name: 'Ombre' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 40000 }).catch(() => {});
  await sleep(6000);
  const una = () => page.evaluate(() => {
    const T = window.THREE, s = window.__S, rr = window.__R; const f = window.__CPM_FOOT77 && window.__CPM_FOOT77(); if (!f) return { errore: 'eroe' };
    const omb = []; s.traverse(o => { if (o.name === 'ombre2112') omb.push(o); });
    /* centro: l'ombra di contatto piu' vicina all'eroe (proc), cioe' il punto fra i suoi piedi; senza ombre, il punto dell'eroe */
    let cx = f.x, cz = f.z; const mc = omb.find(o => o.geometry && o.geometry.parameters && o.count && o.instanceMatrix && o.material.opacity && o.geometry.boundingBox == null && o === omb[1]) || omb[1];
    if (mc) { const m = new T.Matrix4(), p = new T.Vector3(); let best = 1e9; for (let i = 0; i < mc.count; i++) { mc.getMatrixAt(i, m); p.setFromMatrixPosition(m); const d = Math.hypot(p.x - f.x, p.z - f.z); if (d < best) { best = d; cx = p.x; cz = p.z; } } }
    const ist = omb.map(o => o.count); const test = window.__CPM_OMBRE2112 || null;
    const lato = 6, px = 120, h = lato / 2; const cam = new T.OrthographicCamera(-h, h, h, -h, 0.1, 60); cam.position.set(cx, 30, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
    const rt = new T.WebGLRenderTarget(px, px); rt.texture.encoding = rr.outputEncoding;
    /* si nascondono i corpi (le loro maglie coprirebbero l'ombra vista dall'alto) */
    const nas = []; s.traverse(o => { if (o.isSkinnedMesh && o.visible) { nas.push(o); o.visible = false; } });
    const tira = (on) => { for (const o of omb) o.visible = on; rr.setRenderTarget(rt); rr.clear(); rr.render(s, cam); const bf = new Uint8Array(px * px * 4); rr.readRenderTargetPixels(rt, 0, 0, px, px, bf); return bf; };
    const A = tira(true), B = tira(false); for (const o of omb) o.visible = true; for (const o of nas) o.visible = true; rr.setRenderTarget(null); rt.dispose();
    const sc = (i) => { const a = A[i * 4] + A[i * 4 + 1] + A[i * 4 + 2], b0 = B[i * 4] + B[i * 4 + 1] + B[i * 4 + 2]; return b0 > 0 ? Math.max(0, 1 - a / b0) : 0; };
    let nV = 0, sV = 0; const NS = 24, q = new Array(NS).fill(0), qn = new Array(NS).fill(0);
    for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const wx = (x + 0.5) / px * lato - h, wy = (y + 0.5) / px * lato - h, d = Math.hypot(wx, wy), v = sc(y * px + x);
      if (d <= 0.4) { nV++; sV += v; }
      if (d >= 1.0 && d <= 2.0) { const k = Math.min(NS - 1, Math.floor((Math.atan2(wy, wx) + Math.PI) / (2 * Math.PI) * NS)); qn[k]++; q[k] += v; } }
    const set = q.map((v, i) => v / Math.max(1, qn[i]));
    /* bracci: settori scuriti >= 0,08 raggruppati se adiacenti */
    let bracci = 0; for (let i = 0; i < NS; i++) if (set[i] >= 0.025 && !(set[(i + NS - 1) % NS] >= 0.025)) bracci++;
    return { ist, test, centro: [+cx.toFixed(2), +cz.toFixed(2)], vicino: +(sV / Math.max(1, nV)).toFixed(3), bracci, max: +Math.max(...set).toFixed(3) };
  });
  /* [giro 3858 · PO-4085] cinque letture a 0,7 s: la chiazza sta fra i piedi e si muove col respiro (0,079-0,107 di giorno). Si tiene quella mediana per scurimento */
  const L = []; for (let i = 0; i < 5; i++) { L.push(await una()); await sleep(700); }
  const b0 = L.filter(q => !q.errore).sort((p, q) => p.vicino - q.vicino); const r = b0.length ? b0[b0.length >> 1] : L[0]; if (b0.length) console.log(`  ${tod}: scurimento nelle letture ${b0.map(q => q.vicino).join(' · ')}`);
  await page.close(); return r;
}
try {
  for (const tod of ['night', 'day']) {
    const r = await misura(tod);
    const t = r.test || {}; const corpi = t.corpi | 0, lunghe = t.lunghe | 0, attese = tod === 'night' ? 4 : 1;
    const qOk = tod === 'night' ? r.bracci >= 3 : true;
    const buono = !r.errore && corpi >= 5 && t.contatto === corpi && lunghe === corpi * attese && r.vicino >= 0.08 && qOk;
    if (!buono) ok = false;
    righe.push(`${tod}: corpi ${corpi} · contatto ${t.contatto} · lunghe ${lunghe} (attese ${attese} per corpo) · scurimento entro 0,4 u dai piedi ${r.vicino} (>= 0,08) · bracci d'ombra a 1-2 u ${r.bracci} (max ${r.max})${tod === 'night' ? ' (>= 3)' : ''}${r.errore ? ' · errore ' + r.errore : ''} · centro ${JSON.stringify(r.centro)} → ${buono ? 'ok' : 'NO'}`);
  }
} finally { await b.close(); srv.close(); }
for (const r of righe) console.log('  ' + r);
console.log(`ombre-2112 [${ROSSO ? 'rosso' : 'verde'}]: ${ok ? 'VERDE — ogni corpo ha l\'ombra, di notte quella dei quattro riflettori' : 'ROSSO — corpi senza ombra sul telefono'}`);
process.exit(ok ? 0 : 1);
