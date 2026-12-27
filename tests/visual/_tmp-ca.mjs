#!/usr/bin/env node
/* GUARDIANO [giro 2738 · PO-2965] IN MEZZO AI CAPELLI NON TRASPARE LA PELLE. Otto teste cotte due volte: normale e col rosso (__CPM_NO_G2738). Sulla trama cotta, nei punti a
   chioma piena lontani dal ritratto e dal bordo, si misura quanto ogni punto si sposta dal colore dei vicini VERSO la pelle della stessa testa (0 = capelli, 1 = pelle):
   il 95° percentile dello scarto e' la rete di macchie. In piu': dove i capelli sono radi (bordo) la trama resta quella di prima.   npm run chioma-piena-2738 */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const NOMI = ['Luca Marin', 'Paolo Costa', 'Ivan Sala', 'Omar Diallo', 'Andrea Greco', 'Tommaso Villa', 'Diego Ruiz', 'Nico Hansen'], RAPPORTO = 0.7;
const FLAG = { verde: {}, rosso: { __CPM_NO_G2738: 1 } };
function misura() {
  const S = TESTE470, N = S.S, out = {};
  for (const n in S.rit) { const R = S.rit[n]; if (!R.cotta || !R.ca || !R.pe) continue; const g = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d'); g.drawImage((R.tex && R.tex.image) || R.cotta.cv, 0, 0, N, N); const D = g.getImageData(0, 0, N, N).data, C = R.cotta.cov8, A = S.atl, ca = R.ca, pe = R.pe, d = [pe[0] - ca[0], pe[1] - ca[1], pe[2] - ca[2]], m = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], T = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) T[i] = ((D[i * 4] - ca[0]) * d[0] + (D[i * 4 + 1] - ca[1]) * d[1] + (D[i * 4 + 2] - ca[2]) * d[2]) / m;
    const h=[0,0,0,0];for(let i=0;i<N*N;i++){if(!A.cop[i]||C[i]<240)continue;const y=A.pos[i*3+1]-S.CY,z=A.pos[i*3+2]-S.CZ,x=A.pos[i*3]-S.CX,q=Math.hypot(x,y,z);if(Math.abs(x)<.03&&z/q>.55&&z/q<.85&&y>0){for(let k=0;k<3;k++)h[k]+=D[i*4+k];h[3]++}}console.log("H",n,(R.mod||{}).cls,ca.map(v=>v|0).join(),pe.map(v=>v|0).join(),h.slice(0,3).map(v=>v/h[3]|0).join(),h[3],JSON.stringify(R.ciu2739));
const s = []; let bordo = 0, nb = 0; const r = 4;
    for (let y = r; y < N - r; y++) for (let x = r; x < N - r; x++) { const i = y * N + x; if (!A.cop[i]) continue; if (C[i] > 20 && C[i] < 128) { bordo = (bordo * 31 + D[i * 4] + 3 * D[i * 4 + 1] + 7 * D[i * 4 + 2]) % 2147483647; nb++; }
      if (((x + y) & 1) || C[i] < 250 || A.pos[i * 3 + 2] > 0.01) continue; let t = 0, k = 0, pieno = true; for (let a = -r; a <= r && pieno; a += 2) for (let e = -r; e <= r; e += 2) { const j = i + a * N + e; if (!A.cop[j] || C[j] < 250) { pieno = false; break; } t += T[j]; k++; } if (pieno) s.push(Math.abs(T[i] - t / k)); }
    s.sort((a, b) => a - b); out[n] = { cls: R.mod && R.mod.cls || '', p95: s.length ? +s[Math.floor(s.length * 0.95)].toFixed(4) : null, punti: s.length, bordo, nb }; }
  return out;
}
const srv = await startServer(), b = await launchBrowser(), R = {}, err = [];
await Promise.all(Object.keys(FLAG).map(async k => { const ctx = await b.newContext({ serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on("console",m=>m.text().startsWith("H ")&&k==="verde"&&console.log(m.text()));p.on('pageerror', e => err.push(k + ': ' + String(e).slice(0, 160))); await p.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...FLAG[k] });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => { try { _caricaVolti23(); return !!window.__CPM_FIG240('Kone', 'mister'); } catch (e) { return false; } }, null, { timeout: 90000 });
  await p.evaluate(n => preparaTeste502(n), NOMI); await p.waitForFunction(() => { const z = window.__CPM_PRE502; return z && z.chiesti > 0 && z.pronti >= z.chiesti; }, null, { timeout: 90000 }); R[k] = await p.evaluate(misura); await ctx.close(); }).map(q => q.catch(e => err.push(String(e).slice(0, 200))))); await b.close(); srv.close();
let ok = !err.length; for (const e of err) console.log('errore', e); let n = 0; const ra = [];
for (const k in R.verde || {}) { const v = R.verde[k], r = (R.rosso || {})[k]; if (!r || !v.p95 || v.punti < 2000) { console.log(`  ${k}: chioma piena non misurabile (${v.punti} punti)`); continue; } n++; const q = v.p95 / r.p95, bo = v.bordo === r.bordo; ra.push(q); console.log(`  figurina ${k} ${v.cls}: scarto verso la pelle ${v.p95} · col rosso ${r.p95} · rapporto ${q.toFixed(2)} · bordo (${v.nb} punti) ${bo ? 'uguale' : 'DIVERSO'}`); if (!bo || q > 0.85) ok = false; }
ra.sort((a, b) => a - b); const med = ra[ra.length >> 1]; if (n < 5) { console.log(`NON GIUDICATO: ${n} teste su ${NOMI.length}`); ok = false; } else if (!(med <= RAPPORTO)) ok = false;
console.log(`${ok ? 'VERDETTO: VERDE' : 'VERDETTO: ROSSO'} — scarto mediano ${med && med.toFixed(2)} volte quello del rosso (soglia ${RAPPORTO}), ${n} teste`); process.exit(ok ? 0 : 1);
