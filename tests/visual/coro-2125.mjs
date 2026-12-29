#!/usr/bin/env node
/* [giro 2125 PO-2355 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «nel gol decisivo il coro arriva e abbraccia, e nessuno passa davanti all'eroe».
   Gol riusciti forzati (film-1700, passo fisso, corpi accesi, 384x758: gi0, 1, 5, 11, 24, 44, 64), intensita' del gol imposta a 3 (esultanza corale di 7 s).
   Per fotogramma (esultanza attiva, celebT del testimone ARM392): compagni entro 0,7 u dal marcatore, e compagni che COPRONO l'eroe: dalla parte della
   camera, a meno di 2,5 u e a meno di 0,45 u di lato dalla retta camera-eroe.
   [giro 3266 PO-3493] Prima era una sola partita (seme 1): dal giro 2112 in poi i compagni arrivavano anche senza le regole 2125 e 2378 e il rosso non
   separava piu', mentre nelle altre scene uno di loro passava davanti al viso per 0,2-0,5 s.
   Verde: almeno 2 compagni arrivati in almeno 5 scene e al massimo 6 fotogrammi coperti in tutto. Rosso (__CPM_NO_G3266): almeno 12. ~1 minuto e mezzo. */
import fs from 'node:fs'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__CO25=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const S=window.__CPM_STATE&&window.__CPM_STATE();if(!S||!S.ok)return;const A=window.__CPM_ARM392||{};if(!(A.celebT>=0))return;const W=(x,y)=>[x-50,(y-50)*0.68];const h=W(S.hero.x,S.hero.y);const row=[A.celebT,S.camera.x,S.camera.z,h[0],h[1]];S.players.forEach((p,i)=>{if(p.team!=='home'||p.gk)return;const w=W(p.x,p.y);row.push(i,+w[0].toFixed(2),+w[1].toFixed(2));});if(window.__CO25.length<4000)window.__CO25.push(row);}catch(e){}};requestAnimationFrame(f);})();";
const braccio = flag => new Promise(ok => {
  const out = `/tmp/coro-2125-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__CO25', CPM_FLAGS: flag, CPM_GI: '0,1,5,11,24,44,64', CPM_AZ: '0', CPM_ESITO: 'success', CPM_HEAT: '3', CPM_SEC: '11', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_OGNI: '0', CPM_OUT: out } });
  const t = setTimeout(() => p.kill('SIGKILL'), 400000);
  p.on('exit', () => { clearTimeout(t); let R = []; try { R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); } catch (e) {}
    const S = []; let pt = 99;
    for (const r of R) { const [t0, cx, cz, hx, hz] = r; if (!S.length || t0 < pt - 0.5) S.push({ arr: new Set(), copre: 0, tmax: 0 }); pt = t0; const B = S[S.length - 1]; B.tmax = t0; const a0 = Math.atan2(cx - hx, cz - hz);
      for (let k = 5; k < r.length; k += 3) { const d = Math.hypot(r[k + 1] - hx, r[k + 2] - hz), q = Math.atan2(r[k + 1] - hx, r[k + 2] - hz) - a0; if (d < 0.7 && t0 < 6.95) B.arr.add(r[k]); if (d < 2.5 && Math.cos(q) > 0 && Math.abs(d * Math.sin(q)) < 0.45) B.copre++; } }
    const res = { scene: S.filter(b => b.tmax >= 6.5).length, conAbbraccio: S.filter(b => b.arr.size >= 2).length, copre: S.reduce((n, b) => n + b.copre, 0), per: S.map(b => b.arr.size + '/' + b.copre).join(' ') };
    console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); ok(res); }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G3266')]);
const okV = V.scene >= 5 && V.conAbbraccio >= 5 && V.copre <= 6, okR = R.scene >= 5 && R.copre >= 12;
console.log(okV && okR ? 'CORO-2125 VERDE' : `CORO-2125 ROSSO (verde ${okV} · il rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
