#!/usr/bin/env node
/* [giro 1749 · PO-1976] IL VOLTO STA SULLA SUA TESTA. La trama del ritratto e' disegnata per le teste di assets/teste470: su un'altra geometria il
   volto esce a mosaico e senza capelli. Dal giro 1746 (saldature) il corpo non era piu' riconosciuto dal numero dei vertici della testa e fuori
   partita succedeva a tutti i compagni. Qui: scene vere, si contano le teste visibili col volto del ritratto e quelle rimaste sulla geometria del corpo.
   Uso: node lod-testa-1749.mjs · CPM_ROSSO=1 (window.__CPM_NO_LOD1749: devono uscire teste sbagliate) */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const ROSSO = !!process.env.CPM_ROSSO, SCENE = ['spogliatoio', 'autografi'];
/* gira a ogni passo della scena: tiene l'ultimo conto */
const CONTA = `try{const P=window.__P1610,S=TESTE470;if(!P||!P.s)return;const L=['lod0','lod1','lod2'].map(k=>S.geo[k]).filter(g=>g&&g.isBufferGeometry);let volti=0,storti=0;
P.s.traverseVisible(m=>{if(!m.isSkinnedMesh||!m.material)return;const mt=Array.isArray(m.material)?m.material[0]:m.material,k=mt.customProgramCacheKey?mt.customProgramCacheKey():'';if(!/t470/.test(k))return;volti++;
if(!L.some(g=>g.attributes.position.count===m.geometry.attributes.position.count))storti++;});
const o=window.__B80.lod1749=window.__B80.lod1749||{passi:0};o.passi++;o.volti=volti;o.storti=storti;o.max=Math.max(o.max||0,volti);}catch(e){window.__B80.err1749=String(e);}`;
const srv = await startServer(), b = await launchBrowser(); let male = 0;
for (const s of SCENE) { const r = await apri(b, srv.address().port, s, { flag: ROSSO ? ['__CPM_NO_LOD1749'] : [], sec: 6, eti: 'lod1749', conta: CONTA }), o = r.lod1749 || {};
  const giudicato = r.su && o.volti > 0, ok = giudicato && (ROSSO ? o.storti > 0 : o.storti === 0) && !(r.pe || []).length; if (!ok) male++;
  console.log(`${ok ? '✅' : '❌'} ${s}: volti ${o.volti ?? 'non giudicato'} · sulla testa sbagliata ${o.storti ?? '-'} ${r.err1749 || ''} ${(r.pe || []).join(' ')}`); }
await b.close(); srv.close();
console.log(`${male ? '❌ ROSSO' : '✅ VERDE'} lod-testa-1749 (braccio ${ROSSO ? 'rosso: senza il nome del corpo le teste devono risultare sbagliate' : 'verde'})`); process.exit(male ? 1 : 0);
