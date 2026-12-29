#!/usr/bin/env node
/* [giro 2974 · PO-3201] Le musiche restano compresse finche' non suonano. Pagina vera col suono acceso (gancio __CPM_AUDIO430), due bracci insieme, CPU x4.
   A memoria: audio decodificato ancora vivo dopo una raccolta (WeakRef sui buffer), in carriera e senza musica: verde <= 30 MB, rosso (__CPM_NO_G2974) >= 90.
   B le musiche si sentono: home, premiazioni, presentazione, fine stagione. Parte una sorgente vera, col brano della durata del registro, entro 6 s.
   C uscendo prima che il brano sia pronto non resta musica accesa; dopo l'uscita la memoria torna al valore di A. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const REG = JSON.parse(fs.readFileSync(new URL('../../assets/audio/LICENZE.json', import.meta.url))), dur = f => (REG.file[f] || REG.altri[f + '.ogg'] || {}).durata_s;
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  await p.addInitScript(r => { window.__CPM_AUDIO430 = 1; if (r) window.__CPM_NO_G2974 = 1; localStorage.setItem('cpm-intro-seen', '1'); window.__B = []; window.__S = [];
    const D = BaseAudioContext.prototype, d = D.decodeAudioData; D.decodeAudioData = function () { const q = d.apply(this, arguments); q.then(x => __B.push([x.length * x.numberOfChannels * 4, new WeakRef(x)]), () => {}); return q; };
    const P = AudioBufferSourceNode.prototype, o = P.start; P.start = function () { if (this.buffer && this.buffer.duration > 25) __S.push([performance.now(), +this.buffer.duration.toFixed(1), this.loop]); return o.apply(this, arguments); }; }, rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 }); await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await p.mouse.click(192, 40);
  const pronti = await p.waitForFunction(() => { const a = window.__CPM_AUDIO149?.(); return !!a && Object.values(a.eventi).every(e => e.file.every(f => f.caricato)); }, null, { timeout: 60000, polling: 1000 }).then(() => true, () => false);
  const cdp = await ctx.newCDPSession(p), vivo = async () => { for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(400); } return p.evaluate(() => +(__B.reduce((a, x) => a + (x[1].deref() ? x[0] : 0), 0) / 1048576).toFixed(1)); };
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const suona = (codice) => p.evaluate(async c => { const n = __S.length, t = performance.now(); (0, eval)(c); while (__S.length === n && performance.now() - t < 9000) await new Promise(k => setTimeout(k, 50)); const s = __S[n]; return s ? { ms: Math.round(s[0] - t), d: s[1], loop: s[2] } : null; }, codice);
  await p.evaluate(() => AudioMgr.scene('career')); await sleep(1500); const A = await vivo(); const B = {};
  B.home = await suona("AudioMgr.scene('home')"); await p.evaluate(() => AudioMgr.scene('career')); await sleep(300);
  for (const c of ['premiazioni', 'presentazione', 'finestagione']) { B[c] = await suona(`AudioMgr.ceremony('${c}')`); await p.evaluate(() => AudioMgr.ceremony(null)); await sleep(1200); }
  const n = await p.evaluate(async () => { const n = __S.length; AudioMgr.ceremony('presentazione'); AudioMgr.ceremony(null); await new Promise(k => setTimeout(k, 4000)); return { nuove: __S.length - n, musica: __CPM_AUDIO161().musica }; });
  await sleep(500); const D = await vivo(); await ctx.close(); return { pronti, A, B, n, D, err };
}
const [V, R] = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close();
const F = { home: 'music/menu/3584-tutti-in-campo', premiazioni: 'music/awards/trionfo', presentazione: 'music/ceremony/cacciatori-di-tempeste', finestagione: 'music/ceremony/il-mondo-e-nostro' };
const suonano = r => Object.keys(F).every(k => r.B[k] && r.B[k].ms <= 6000 && Math.abs(r.B[k].d - dur(F[k])) <= 0.2);
const okV = V.pronti && V.A <= 30 && suonano(V) && V.n.nuove === 0 && V.n.musica == null && V.D <= 30 && !V.err.length, okR = R.pronti && R.A >= 90 && suonano(R) && !R.err.length;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ musica-2974 verde' : '❌ musica-2974 ROSSO')); process.exit(okV && okR ? 0 : 1);
