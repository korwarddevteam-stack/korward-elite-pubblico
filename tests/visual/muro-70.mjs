#!/usr/bin/env node
/* [7.999.72 guardiano — taccuino PO #110 «Faccio il velo e attacco» → tiro MURATO, codice 111 «portiere fuori tempo»]
   Dopo un tiro murato il pallone si assestava a AWAY_GOAL_X-7 (x 39, dentro l'area): da un muro a x 21 risaliva di 17u verso la porta col portiere immobile.
   [giro 3847] RISCRITTO A PASSO FISSO (film-1700, scene gi49 e gi110, due partenze dell'orologio finto). Prima andava a orologio e l'esito non era imposto: nella stessa corsa un braccio giocava
   un passaggio intercettato a x 17 e l'altro un pallone a x 49, e verde e rosso uscivano a caso (anche sulla base).
   Ora l'esito e' «murato» (__CPM_FORCE_KIND=blocked) e il momento del muro e' quello del tocco sul corpo (testimone __CPM_G1863). Si misura di quanto il pallone, DOPO il tocco, sale ancora verso la porta.
   Verde: al massimo 1,5 u in ogni prova. Rosso (__CPM_NO_MURO70): almeno 2,5 u in ogni prova. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__CPM_FORCE_KIND='blocked';window.__M70=[];window.__CPM_G1863=[];(function(){function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result')return;const b=window.__CPM_G96().bw;window.__M70.push([window.__CPM_CURSIT().gi,+(b.x!=null?b.x:b[0]),window.__CPM_G1863.filter(q=>q.tocco!=null).length]);}catch(e){}}requestAnimationFrame(st);})();`;
const film = (caso, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'muro70-'));
  execFile(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, timeout: 170000, env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_CASO: String(caso), CPM_GI: '49,110', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_INIT: INIT, CPM_ARRAY: '__M70', CPM_FLAGS: rosso ? '__CPM_NO_MURO70' : '' } }, () => {
    let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    ok([49, 110].map(gi => { const F = A.filter(f => f[0] === gi), k = F.findIndex((f, i) => i && f[2] > F[i - 1][2]); return { v: `gi${gi} partenza ${caso}`, su: k < 0 || F.length - k < 40 ? null : Math.max(...F.slice(k).map(f => f[1])) - F[k][1] }; })); }); });
const braccio = async r => (await Promise.all([film(1, r), film(2, r)])).flat(), dice = (n, R) => console.log(n + ': ' + R.map(x => `${x.v} ${x.su == null ? '?' : x.su.toFixed(1) + ' u'}`).join(' · '));
const v = await braccio(false), r = await braccio(true); dice('verde, il pallone murato risale di', v); dice('rosso (__CPM_NO_MURO70)', r); const E = [];
if ([...v, ...r].some(x => x.su == null)) E.push('non giudicato: tocco del muro non trovato'); else { if (v.some(x => x.su > 1.5)) E.push('verde: il pallone murato risale verso la porta'); if (r.some(x => x.su < 2.5)) E.push('rosso: CIECO'); }
console.log(E.length ? '❌ muro-70 ROSSO: ' + E.join(' · ') : '✅ muro-70 verde (e il rosso si vede)'); process.exit(E.length ? 1 : 0);
