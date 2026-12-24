#!/usr/bin/env node
/* [giro 1276 PO-1503] GUARDIANO: nel primo piano del portiere sulla parata del tiro del compagno (zoom del giro 948, ottica fino a 14 gradi)
   la freccia dell'eroe non c'e'. Misurato prima (partita vera seme 21 al tramonto, «Cross sul secondo palo»): la freccia, un cono di misura
   fissa 3 u sopra l'eroe, ingrandita 3,3 volte dallo zoom e con l'eroe fuori quadro sotto la camera, restava enorme in basso nel quadro.
   Gira misura-710 con le parate PROVOCATE (CPM_PARATA=1, corpi accesi, semi 1234 e 99) e legge il testimone __CPM_HM1276
   (fotogrammi con lo zoom che pesa oltre 0,15 · quanti con la freccia accesa).
     verde: almeno 10 fotogrammi di zoom, 0 con la freccia accesa;   rosso (__CPM_NO_G1276): almeno 10 fotogrammi di zoom, tutti con la freccia.
   [giro 1807] lo stacco sul compagno e' spento nei due bracci: li' la parata si vede dalla sua camera (freccia spenta dal 1807 stesso, compagno-1807) e lo zoom 948 non parte.
   Uso: node freccia-1276.mjs [CPM_ARMI=verde,rosso] */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(',');
const g = [];
for (const arm of ARMI) {
  const js = `/tmp/freccia-1276-${arm}-${process.pid}.json`;
  const env = { ...process.env, CPM_PARATA: '1', CPM_GLB: '1', CPM_JSON: js, CPM_SEMI: process.env.CPM_SEMI || '1234,99', CPM_FLAG: '__CPM_NO_G1807' + (arm === 'rosso' ? ',__CPM_NO_G1276' : '') };
  const r = spawnSync(process.execPath, [new URL('./misura-710.mjs', import.meta.url).pathname], { env, encoding: 'utf8', maxBuffer: 64 << 20 });
  let out = null; try { out = JSON.parse(fs.readFileSync(js, 'utf8')); fs.unlinkSync(js); } catch (e) {}
  if (!out) { g.push(arm + ': sonda senza dati (uscita ' + r.status + ') ' + String(r.stderr || '').slice(-300)); continue; }
  let zoom = 0, vis = 0; for (const o of out) { zoom += (o.HM && o.HM.zoom) | 0; vis += (o.HM && o.HM.vis) | 0; }
  const ok = zoom >= 10 && (arm === 'rosso' ? vis === zoom : vis === 0);
  console.log(`${arm}: fotogrammi di zoom ${zoom} · con la freccia accesa ${vis} → ${ok ? 'ok' : 'NO'}`);
  if (zoom < 10) g.push(arm + ': non giudicato, zoom visto in ' + zoom + ' fotogrammi');
  else if (!ok) g.push(arm + (arm === 'rosso' ? ': il rosso non mostra la freccia' : ': freccia accesa nello zoom in ' + vis + ' fotogrammi'));
}
if (g.length) { console.log('❌ freccia-1276'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ freccia-1276 (' + ARMI.join('+') + ')');
