#!/usr/bin/env node
/* [giro 2377 PO-2604 · collaudo 25/12 sulla 7.999.709: «il n. 29 resta dentro la schiena dell'eroe, le gambe si sovrappongono, le braccia restano giu'»]
   GUARDIANO «chi abbraccia sta di fianco, chi arriva tardi non si incolla». Banco film-1700 (corpi accesi, 384x758), seme 22, gi55 (prima gi81: dopo i giri
   nuovi il braccio rosso li' non capita piu'), esito riuscito (gol
   normale, esultanza «aereo»). Per ogni compagno con un posto nell'abbraccio (_slot2112), a ogni fotogramma dell'esito: distanza dall'eroe, angolo fra
   la retta eroe-compagno e la retta eroe-camera (180 = esattamente dietro di lui a schermo) e peso dell'abbraccio.
   Verde: nessun fotogramma con un compagno entro 1,0 u e oltre 120 gradi (dietro l'eroe a schermo); nessun fotogramma, a festa finita, con un compagno
   entro 0,9 u che non lo abbraccia (peso < 0,05); almeno un compagno che lo abbraccia (peso >= 0,5).
   Rosso (__CPM_NO_G2377, posto dal verso del corpo e nessuna frenata): misurato 130-180 gradi a 0,62 u, e in altre corse un compagno fermo a 0,55 u dopo la festa. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__AF=[];function st(){requestAnimationFrame(st);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();const S=window.__CPM_STATE&&window.__CPM_STATE();if(!AV||!AV[0]||!S||!S.camera)return;const t=+(window.__CPM_SCENET||0),h=AV[0].root.position,A=window.__CPM_ARM392||{},fe=!(A.celebT>=0)||!AV[0]._gName;AV.forEach((a,i)=>{if(!a||i===0||!a.proc||a.proc._slot2112==null||!a.root.visible)return;const p=a.root.position,d=Math.hypot(p.x-h.x,p.z-h.z);let r=Math.atan2(p.x-h.x,p.z-h.z)-Math.atan2(S.camera.x-h.x,S.camera.z-h.z);r=Math.abs(((r+Math.PI*3)%(Math.PI*2))-Math.PI)*57.3;if(window.__AF.length<4000)window.__AF.push([+t.toFixed(2),i,+d.toFixed(2),Math.round(r),+(a.proc._w2112||0).toFixed(2),fe?1:0]);});}catch(e){}}requestAnimationFrame(st);})();";
function braccio(flag) {
  const out = `/tmp/abbraccio-fianco-2377-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 290000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__AF', CPM_FLAGS: flag, CPM_SEME: '22', CPM_GI: '55', CPM_SEC: '6.1', CPM_ESITO: 'success', CPM_W: '384', CPM_H: '758', CPM_OGNI: '40', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')).filter(r => Array.isArray(r));
  const res = { campioni: R.length, dietro: R.filter((r, i) => { const q = R.slice(0, i).filter(x => x[1] === r[1]).slice(-2); return r[2] <= 1.0 && r[3] > 120 && q.length === 2 && q.every(x => Math.abs(x[3] - r[3]) <= 3); }).length/* fermo dietro: chi gli passa alle spalle correndo cambia angolo a ogni fotogramma e non conta */, incollati: R.filter(r => r[5] && r[2] <= 0.9 && r[4] < 0.05).length, abbraccio_max: R.length ? Math.max(...R.map(r => r[4])) : 0 };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
const V = braccio(''), Rr = braccio('__CPM_NO_G2377');
const okV = V.campioni >= 20 && V.dietro === 0 && V.incollati === 0 && V.abbraccio_max >= 0.5, okR = Rr.campioni >= 20 && (Rr.dietro >= 3 || Rr.incollati >= 3);
console.log(okV && okR ? 'ABBRACCIO-FIANCO-2377 VERDE' : `ABBRACCIO-FIANCO-2377 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
