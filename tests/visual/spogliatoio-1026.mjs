#!/usr/bin/env node
/* [giro 1026 · PO-1215] GUARDIANO NON-gate spogliatoio-1026, GLB acceso, telefono 412x915.
   Antonio 15/12: «Quando parla qualcuno nello spogliatoio non deve muoversi con le gambe, deve stare fermo sul posto» · «Anche chi parla».
   Usa la sonda misura-1026.mjs (piedi in mondo, spostamento massimo dal primo campione della finestra) su tre scene:
     sconfitta (parla il capitano) · mister (discorso prima della partita, poi applauso da seduti) · capitano (parlano mister e capitano).
     ufficio (verifica trimestrale): mani del mister ferme e sopra il piano (pelle vera, vertici skinnati: testimone __CPM_UFF862.mani1026).
   VERDE: chi parla e chi e' seduto: piedi entro 3 cm in pianta e 2 cm in quota; il testimone G.gambe1026 c'e'; nessun errore di pagina.
   ROSSO (window.__CPM_NO_G1026 + __CPM_NO_G1044, giro 1044): mister, seduti all'applauso e capitano provocato oltre 8 cm. Se il rosso non e' rosso
   il guardiano non guarda niente ed esce 1. Uso: npm run spogliatoio-1026 · CPM_SOLO=verde|rosso (parziale: non vale). */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const SOLO = process.env.CPM_SOLO || '', SC = 'sconfitta,mister,capitano,ufficio';
const corsa = (rosso) => { const f = `/tmp/spog1026-${rosso ? 'rosso' : 'verde'}-${process.pid}.json`;
  execFileSync('node', ['misura-1026.mjs', SC], { cwd: new URL('.', import.meta.url).pathname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_JSON: f, CPM_FLAG: rosso ? '__CPM_NO_G1026,__CPM_NO_G1044,__CPM_NO_G1822,__CPM_NO_G3127'/* [giro 1822] il mister applaude con un'altra clip: il difetto di prima si vede solo con quella vecchia */ : '' } });
  return JSON.parse(fs.readFileSync(f, 'utf8')); };
const err = []; let max = (r) => Math.max(0, ...Object.values({ ...r.parla, ...r.seduti }).map(x => x.xz_cm));
if (SOLO !== 'rosso') { const V = corsa(false);
  for (const r of V) { if (r.scena === 'ufficio') { const m = r.mani || {};
      if (r.errori.length) err.push(`verde ufficio: errori di pagina ${r.errori.join(' | ')}`);
      if (!(m.nv >= 3 && m.n >= 10)) err.push(`verde ufficio: mani non misurate (non giudicato) ${JSON.stringify(m)}`);
      else { if (m.pelle < -0.005) err.push(`verde ufficio: la pelle delle mani entra nel piano di ${(-m.pelle * 100).toFixed(1)} cm`); if (m.pelleMax > 0.03) err.push(`verde ufficio: mani sollevate dal piano ${(m.pelleMax * 100).toFixed(1)} cm`); if (m.strada > 0.01) err.push(`verde ufficio: la mano destra si muove ${m.strada} m`); }
      console.log(`verde ufficio: pelle delle mani ${m.pelle} m sul piano (gruppi dita/palmo/pollice ${JSON.stringify(m.gruppi)}), strada ${m.strada} m`); continue; }
    if (r.errori.length) err.push(`verde ${r.scena}: errori di pagina ${r.errori.join(' | ')}`);
    if (!Object.keys(r.parla).length) err.push(`verde ${r.scena}: nessuno che parla misurato (non giudicato)`);
    if (!Object.keys(r.seduti).length) err.push(`verde ${r.scena}: nessun seduto misurato (non giudicato)`);
    if (!r.g1026 || !Object.keys(r.g1026).length) err.push(`verde ${r.scena}: testimone gambe1026 assente`);
    for (const [k, x] of Object.entries({ ...r.parla, ...r.seduti })) if (x.xz_cm > 3 || x.y_cm > 2) err.push(`verde ${r.scena}: ${k} muove i piedi ${x.xz_cm} cm (quota ${x.y_cm}) con ${x.clip}`);
    console.log(`verde ${r.scena}: piedi max ${max(r)} cm su ${r.nParla}+${r.nSeduti} campioni`); } }
if (SOLO !== 'verde') { const R = corsa(true);
  const mi = R.find(r => r.scena === 'mister'), cp = R.find(r => r.scena === 'capitano'), uf = (R.find(r => r.scena === 'ufficio') || {}).mani || {};
  console.log(`rosso ufficio: pelle ${uf.pelle} m · strada ${uf.strada} m`);
  if (!(uf.pelle < -0.03 && uf.strada > 0.3)) err.push(`rosso ufficio non rosso: pelle ${uf.pelle} m, strada ${uf.strada} m (attesi sotto -0,03 e oltre 0,3)`);
  /* [giro 1044 · PO-1246] il capitano di idle non muove piu' i piedi (0 cm su tutta la clip): il rosso su di lui era «capitano 0 cm» e il guardiano non poteva
     diventare rosso. Ora il rosso giudica i corpi che il difetto muove davvero: mister (clip d'applauso), seduti all'applauso, e il capitano provocato (sonda,
     __CPM_NO_G1044: gli si monta la clip d'applauso, a prova che lo strumento vede i suoi piedi). Capitano della sconfitta: solo verde. */
  const m = mi && mi.parla.mister ? mi.parla.mister.xz_cm : 0, c = cp && cp.parla.capitano ? cp.parla.capitano.xz_cm : 0;
  /* [giro 1716] l'applauso da seduti c'e' in tutte e due le scene: in una sola, con pochi campioni, il massimo cadeva a 7,4-8,6 cm a cavallo della soglia. Si prende il massimo delle due (soglia invariata) */
  const sd = Math.max(0, ...[mi, cp].filter(Boolean).flatMap(q => Object.entries(q.seduti)).filter(([k]) => k.startsWith('seduto')).map(([, x]) => x.xz_cm));
  console.log(`rosso: mister ${m} cm · seduti all'applauso ${sd} cm · capitano provocato ${c} cm`);
  if (!(m > 8)) err.push(`rosso non rosso: mister ${m} cm (atteso oltre 8)`);
  if (!(sd > 8)) err.push(`rosso non rosso: seduti all'applauso ${sd} cm (atteso oltre 8)`);
  if (!(c > 8)) err.push(`rosso non rosso: capitano provocato ${c} cm (atteso oltre 8)`); }
if (SOLO) console.log('⚠️ corsa parziale (CPM_SOLO): non vale come guardiano');
if (err.length) { console.log('❌ spogliatoio-1026 ROSSO\n - ' + err.join('\n - ')); process.exit(1); }
console.log('✅ spogliatoio-1026 VERDE: nello spogliatoio chi parla e chi e\' seduto tiene i piedi fermi, e in ufficio le mani del mister stanno ferme sopra il piano; senza la modifica tornano a muoversi');
