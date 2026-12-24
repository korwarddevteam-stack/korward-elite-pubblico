// [giro 1704 PO-1931] LA GRAFICA TV DEL GOL DELL'EROE. Un gol di partita vera filmato a passo fisso (film-1700.mjs, 412 px), a due larghezze.
// Verde: una fascia sola (stemma, GOOOOL!, risultato uguale alla barra, marcatore nel colore del club), dentro lo schermo, senza toccare il
//        riquadro dell'esito, nella meta' bassa (porta e viso liberi), nessuna pillola «GOL!», contrasto del marcatore >= 4,5.
// Rosso (__CPM_NO_G1704): la pillola al centro dello schermo e la seconda pillola tornano.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const MISURA = `window.__G1704=()=>{const r=e=>{const b=e.getBoundingClientRect();return{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)}};
  const q=s=>document.querySelector(s),t=q('[data-cpm="grafica1704"]'),m=q('[data-cpm="marcatore1704"]'),es=q('[data-cpm="esito"]'),pl=q('[data-cpm="pillola-esito"]'),b=q('[data-cpm="risultato-v2"]'),c=!t&&q('[data-cpm="gol99"]');
  const L=s=>{const a=(s.match(/[\\d.]+/g)||[0,0,0]).slice(0,3).map(v=>{v=+v/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
  let k=null;if(m){const g=getComputedStyle(m),x=L(g.backgroundColor),y=L(g.color);k=+((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)}
  return{tv:t?{...r(t),op:+getComputedStyle(t).opacity}:null,punti:t?q('[data-cpm="punti1704"]').textContent:null,nome:m?m.textContent:null,contrasto:k,esito:es?r(es).y:null,barra:b?b.textContent:null,centro:c?1:0,pillola:pl&&/GOL|ASSIST/.test(pl.textContent)?1:0}};`;
const film = (w, h, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gol1704-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: 2, CPM_HL: 1, CPM_ESITO: 'success', CPM_W: w, CPM_H: h,
    CPM_TOD: 'night', CPM_OGNI: 6, CPM_MAXF: 230, CPM_LEGGI: '__G1704', CPM_INIT: MISURA, CPM_FLAGS: rosso ? '__CPM_NO_G1704' : '' } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(I.map(q => q.v && q.v.__G1704).filter(Boolean)); });
});
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
for (const [w, h] of [[412, 915], [360, 640]]) {
  const V = (await film(w, h, false)).filter(q => q.tv && q.tv.x > 0 && q.tv.op > 0.9);
  const u = V[V.length >> 1]; console.log(`  verde ${w}x${h} n ${V.length} ${JSON.stringify(u)}`);
  if (V.length < 5) { no('non giudicato'); continue; }
  if (V.some(q => q.pillola)) no('pillola GOL! ancora presente');
  if (V.some(q => q.tv.x < 0 || q.tv.x + q.tv.w > w + 1)) no('fuori dallo schermo');
  if (V.some(q => q.tv.y < h * 0.45)) no('troppo in alto: y ' + Math.min(...V.map(q => q.tv.y)));
  if (V.some(q => q.esito != null && q.tv.y + q.tv.h > q.esito + 1)) no('tocca il riquadro dell\'esito');
  if (V.some(q => q.punti.replace(/\D/g, '') !== q.barra.replace(/\D/g, ''))) no(`risultato ${u.punti} contro barra ${u.barra}`);
  if (V.some(q => !(q.contrasto >= 4.5))) no('contrasto ' + u.contrasto);
}
const R = await film(412, 915, true); console.log(`  rosso n ${R.length} centro ${R.filter(q => q.centro).length} pillola ${R.filter(q => q.pillola).length}`);
if (!R.some(q => q.centro) || !R.some(q => q.pillola) || R.some(q => q.tv)) no('il rosso non cade');
console.log(ko ? '❌ grafica-gol-1704 ROSSO' : '✅ grafica-gol-1704 verde');
process.exit(ko ? 1 : 0);
