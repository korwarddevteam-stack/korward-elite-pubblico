/* [giro 3472 · PO-3699] Dopo il gol nessuno passa davanti alla camera della festa.
   Film a passo fisso (film-1700) di sette scene di gol per seme, un braccio verde e uno rosso. Dall'inizio dell'esultanza alla fine dell'esito si contano, corpo per corpo e fotogramma per fotogramma:
   A) ADDOSSO: un giocatore di movimento a meno di 3 u dall'obiettivo col corpo dentro il quadro (il bordo sta a 0,255: chi spunta a meta' dal bordo non conta; chi sta sotto il quadro nemmeno: [giro 3681] con la camera a 4,6 u d'altezza che vola via, a 2,7 u si e' fuori dall'immagine); B) COPERTO: un avversario fra la camera e l'eroe, sulla sua linea.
   Verde: zero A e zero B. Rosso (window.__CPM_NO_G3472): almeno 3 A e 3 B in tutto. Dal giro 3681 il rosso spegne anche il 3681 (regola fino alla fine dell'esito, compagni che tornano piano). Chi passa cambia un poco da una prova all'altra: se il rosso non arriva si aggiunge una prova (fino a 4; il difetto grosso sta nel seme 52), il verde deve
   essere pulito in ogni prova. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G72||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96();if(!g||!g.c)return;const A=window.__CPM_AV1029().filter(a=>a&&a.root&&a.proc&&a.root.visible&&!a._isGk&&!a._isRef),h=A.find(a=>a.proc._isHero);if(!h)return;
  const n=Math.hypot(g.dir[0],g.dir[1])||1,fx=g.dir[0]/n,fz=g.dir[1]/n,f=a=>{const x=a.root.position.x-g.c[0],z=a.root.position.z-g.c[2];return[x*fx+z*fz,z*fx-x*fz];},H=f(h),L=[];
  for(const a of A){if(a===h||!a._team)continue;const p=f(a);if(p[0]>.2&&p[0]<H[0]-1.5){if(Math.atan2(g.c[1]-1.9,p[0])-Math.acos(Math.min(1,n))>g.fov*Math.PI/360)continue;L.push([a._team,+p[0].toFixed(2),+(p[1]/p[0]).toFixed(3),+(p[1]/p[0]-H[1]/H[0]).toFixed(3)]);}}
  window.__G72.push([+(+window.__CPM_SCENET).toFixed(3),h._gName||'',L]);}catch(e){window.__E72=String(e)}}requestAnimationFrame(step);})();`;
const film = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3472-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_GI: '64,0,6,78,44,1,20', CPM_ESITO: 'success', CPM_SEC: '8', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G72', CPM_FLAGS: '__CPM_NO_G2986=0' + (flag ? ',' + flag : '') }, timeout: 280000 }, () => {
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  let feste = 0, fot = 0, addosso = 0, coperto = 0, festa = false, prima = null;
  for (const [t, gesto, L] of F) { if (prima == null || t < prima || t - prima > 1) festa = false; prima = t; if (!festa && /lift|577/.test(gesto)) { festa = true; feste++; } if (!festa) continue; fot++;
    for (const [sq, d, la, da] of L) { if (d < 3 && Math.abs(la) < .2) {addosso++;console.log("  A",flag,feste,t,gesto,sq,d,la);} if (sq === 'away' && Math.abs(da) < .36 / d) coperto++; } }
  ok({ feste, fot, addosso, coperto }); }); });
const V = [], R = []; let a = 0, b = 0;
for (const seme of (process.env.CPM_SEMI || '52,3,52,7').split(',').map(Number)) { const [v, r] = await Promise.all([film(seme, ''), film(seme, '__CPM_NO_G3472,__CPM_NO_G3681')]); V.push(v); R.push(r); a += r.addosso; b += r.coperto; console.log('seme', seme, 'verde', JSON.stringify(v), 'rosso', JSON.stringify(r)); if (v.addosso || v.coperto || (a >= 3 && b >= 3)) break; }
const nd = V.concat(R).some(q => q.feste < 5 || q.fot < 300), male = V.some(v => v.addosso || v.coperto), cieco = a < 3 || b < 3;
console.log(`verde: ${nd ? 'non giudicato (poche esultanze)' : male ? 'qualcuno passa davanti alla camera' : 'camera libera'} · rosso: addosso ${a}, coperto ${b}${cieco ? ' CIECO' : ''}`);
const ok = !nd && !male && !cieco; console.log(ok ? '✅ festa-libera-3472' : '❌ festa-libera-3472'); process.exit(ok ? 0 : 1);
