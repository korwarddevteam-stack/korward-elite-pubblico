// [giro 1978 PO-2205] IL CONTRASTO SI VEDE DA VICINO E DAL BASSO. Scene difensive forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 384x758), riuscite e fallite.
// Si misura la camera DISEGNATA. Verde, nel tratto del contrasto (testimone __CPM_F1978, fase 1): eroe alto almeno 0,2 dell'immagine, camera sotto i 2,4 u, eroe coperto in
// meno del 15% dei fotogrammi; in tutta la scena eroe nel quadro in almeno il 95% dei fotogrammi e un solo salto di camera (lo stacco a nero pieno), nei primi 0,8 s.
// Rosso (__CPM_NO_G1978): negli stessi fotogrammi eroe sotto 0,17 e camera sopra i 5 u.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, esito, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'co1978-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0, CPM_W: 384, CPM_H: 758,
    CPM_ESITO: esito, CPM_OGNI: 0, CPM_SEC: 3, CPM_ARRAY: '__CPM_F1978', CPM_CASO: process.env.CPM_CASO || '1', CPM_FLAGS: rosso ? '__CPM_NO_G1978,__CPM_NO_G3557' : '' /* nel rosso anche il 3557 spento: dal 28/12 abbassa la camera vicino alla nostra porta per conto suo e il rosso non si vedeva piu' (gi133: camera 4,5-4,7 u, col 3557 spento 6,6) */ } });
  p.on('exit', () => { const r = n => { try { return JSON.parse(fs.readFileSync(path.join(d, n))); } catch (e) { return null; } }; const S = r('scene.json'), A = r('array.json'); fs.rmSync(d, { recursive: true, force: true });
    ok({ F: ((S && S[gi]) || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh), A: A || [] }); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, med = a => +[...a].sort((x, y) => x - y)[a.length >> 1].toFixed(3);
const misura = ({ F, A }) => { if (F.length < 80) return null; const T = F.slice(25, 45); let salti = 0, tardi = 0;
  for (let i = 1; i < F.length; i++) if (Math.hypot(...F[i].c.map((v, k) => v - F[i - 1].c[k])) > 2) { salti++; if (i > 25) tardi++; }
  const C = A.filter(a => a[0]);
  return { n: F.length, taglia: med(T.map(f => (f.hh[1] - f.hf[1]) / 2)), alta: med(T.map(f => f.c[1])), eroe: +(F.filter(f => dentro(f.hf) || dentro(f.hh)).length / F.length).toFixed(2), salti, tardi,
    fase: C.length, coperto: C.length ? +(C.filter(a => a[2] > 0.3).length / C.length).toFixed(2) : null }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const LISTA = (process.env.CPM_SCENE || '133:success,155:success,31:fail,137:fail').split(',').map(x => x.split(':'));
for (let i = 0; i < LISTA.length; i += 2) {
  const G = LISTA.slice(i, i + 2), E = await Promise.all(G.flatMap(([g, e]) => [film(g, e, false), film(g, e, true)]));
  G.forEach(([g, e], k) => { const v = misura(E[k * 2]), r = misura(E[k * 2 + 1]); console.log(`  gi${g} ${e} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
    if (!v || !r || v.fase < 15) return no(`gi${g}: non giudicato`);
    if (!(v.taglia >= 0.2)) no(`gi${g}: eroe alto ${v.taglia}`); if (!(v.alta <= 2.4)) no(`gi${g}: camera a ${v.alta} u`); if (!(v.coperto < 0.15)) no(`gi${g}: eroe coperto ${v.coperto}`);
    if (!(v.eroe >= 0.95)) no(`gi${g}: eroe nel quadro ${v.eroe}`); if (v.salti > 1 || v.tardi) no(`gi${g}: salti di camera ${v.salti}, fuori dallo stacco ${v.tardi}`);
    /* dal giro 3202 il contrasto finisce col pallone vicino e la camera alta sta un po' piu' sotto (0,20): il rosso si giudica contro il verde; scarto 0,03 (era 0,05: gi133 misurato su cinque partenze sta fra 0,042 e 0,048, sempre con la camera a 6,1 u contro 1,6) */ if (!(r.taglia < v.taglia - 0.03 && r.alta > 5)) no(`gi${g}: il rosso non cade`); });
}
console.log(ko ? '❌ contrasto-1978 ROSSO' : '✅ contrasto-1978 verde');
process.exit(ko ? 1 : 0);
