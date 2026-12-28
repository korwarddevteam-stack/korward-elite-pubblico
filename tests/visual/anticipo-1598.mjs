// [giro 1598 PO-1825 · riscritto giro 2728 PO-2955] CHI TI ANTICIPA NON TI PASSA ATTRAVERSO.
// Banco gi47 («Filtrante»), azione 0, esito fallito = passaggio intercettato, corpi accesi, passo fisso (film-1700).
// Il difensore che intercetta raccoglie il pallone e lo conduce verso la sua meta' campo.
// Perche' riscritto: con le scene di adesso l'eroe sta 2-8 u fuori dalla strada del difensore anche senza la correzione, quindi il
// braccio rosso non separava piu'. Ora la sonda PROVOCA il caso: quando il difensore ha raccolto (pallone entro 1,2 u), l'eroe viene
// tenuto sulla sua strada, 5 u avanti; lo segue finche' il difensore non e' a 3,5 u, poi resta fermo.
// [giro 2728] Terzo braccio __CPM_NO_G2728: due guide sullo stesso difensore, la strada percorsa dopo la presa raddoppia (8 u volute, 14 e piu' misurate).
// Si segue sempre lo stesso uomo, quello che ha raccolto: l'eroe spostato di colpo puo' finire addosso a un altro avversario di passaggio.
// Misura: distanza minima eroe <-> portatore (mesh, un campione per fotogramma da 33 ms). Verde >= 1,6 u · rosso (__CPM_NO_G1598) <= 0,9 u.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const INIT = `setInterval(()=>{const A=window.__A98;if(!A)return;try{if(window.__CPM_PHASE()!=='hl_result')return;
  const h=((window.__CPM_AV1029&&window.__CPM_AV1029())||[]).find(a=>a&&a.proc&&a.proc._isHero);if(!h)return;const H=h.proc.position;
  const S=window.__CPM_STATE(),b=window.__CPM_BALL();let c=null,md=99,ci=-1;
  (S.players||[]).forEach((p,i)=>{if(p.team!=='away'||p.gk||(window.__I98!=null&&i!==window.__I98))return;const d=Math.hypot(p.x-b.x,(p.y-b.y)*.68);if(d<md){md=d;c=p;ci=i;}});
  if(!c)return;const cx=c.x-50,cz=(c.y-50)*.68;
  if(!window.__P98){if(md>1.2||b.worldY>1)return;const bz=(b.y-50)*.68,vz=(bz>=0?1:-1)*.45,l=Math.hypot(1,vz);window.__I98=ci;window.__P98={x:cx-5/l,z:cz+vz*5/l};}
  {const P=window.__P98,v=window.__V98||(window.__V98={x:cx,z:cz});const dx=cx-v.x,dz=cz-v.z,l=Math.hypot(dx,dz);if(l>.6){v.x=cx;v.z=cz;const d=Math.hypot(P.x-cx,P.z-cz);if(!P.f&&dx<0&&d<5.5){if(d<3.5)P.f=1;else{P.x=cx+dx/l*d;P.z=cz+dz/l*d;}}}}
  H.x=window.__P98.x;H.z=window.__P98.z;
  if(md<1.6)A.push([+(window.__CPM_SCENET||0).toFixed(2),+Math.hypot(cx-H.x,cz-H.z).toFixed(2),+cx.toFixed(2),+cz.toFixed(2)]);}catch(e){}},16);`;
const braccio = (nome, flag) => { for (let g = 0; g < 2; g++) { /* una ripetizione se la scena non si e' formata */
  const out = `out/anticipo-1598-${nome}`; fs.rmSync(out, { recursive: true, force: true });
  spawnSync('node', ['film-1700.mjs'], { timeout: 240000, env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_GI: '47', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_ARRAY: '__A98', CPM_INIT: INIT, CPM_FLAGS: flag } });
  let a = []; try { a = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {}
  if (a.length >= 30) return { n: a.length, min: Math.min(...a.map(x => x[1])), via: +Math.max(...a.map(x => Math.hypot(x[2] - a[0][2], x[3] - a[0][3]))).toFixed(1) }; } return { n: 0, min: null, via: null }; };
const V = braccio('verde', ''), D = braccio('due-guide', '__CPM_NO_G2728');
const R = braccio('rosso', '__CPM_NO_G1598');
/* [giro 3132 PO-3359] Quale spegnimento mostra il difetto. A togliere il 1598 il difensore corre dritto e, coi rinvii di traiettoria di adesso, sfiora
   l'eroe a 1,4-1,7 u senza toccarlo (7 passaggi su 8): quel braccio si stampa ma non giudica piu'. Il corpo a corpo si vede sempre spegnendo il solo
   2728 (0,20 · 0,38 · 0,40 · 0,48 u in 4 passaggi su 4): e' lui il braccio rosso, sulla stessa soglia di prima (<= 0,9 u). La strada doppia (>= 13 u)
   non torna piu' ogni volta (7,7 · 7,8 · 12,5 · 14): si stampa. Verde e soglie del verde invariati. */
const okV = V.n >= 30 && V.min >= 1.6 && V.via <= 11, okD = D.n >= 30 && D.min < 1.6 && (D.min <= 0.9 || D.via >= 13);/* [giro 3367] vale anche la strada doppia (>= 13 u) scritta qui sopra: sul runner la distanza minima cadeva fra due fotogrammi (0,96 u con 14,1 u di strada) */
console.log(`verde: ${V.n} campioni, distanza minima eroe-portatore ${V.min} u (>= 1,6), strada ${V.via} u (<= 11) -> ${okV ? 'OK' : 'ROSSO'}`);
console.log(`rosso __CPM_NO_G1598: ${R.n} campioni, distanza minima ${R.min} u (non giudica)`);
console.log(`rosso __CPM_NO_G2728: ${D.n} campioni, distanza minima ${D.min} u (<= 0,9) o strada ${D.via} u (>= 13) -> ${okD ? 'OK' : 'NON SEPARA'}`);
const tutti = okV && okD;
console.log(tutti ? 'anticipo-1598: VERDE' : 'anticipo-1598: ROSSO'); process.exit(tutti ? 0 : 1);
