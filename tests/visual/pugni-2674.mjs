#!/usr/bin/env node
/* [giro 2674 · PO-2901] GUARDIANO: FUORI DALLA PARTITA LA STOFFA STA IN MANO A QUALCUNO. Serata di presentazione e parata: per ogni sciarpa e per ogni
   bandiera non fissata a un palo si cerca nella folla disegnata un tifoso con le braccia alzate al suo posto (sciarpa: entro 0,5 u; asta: entro
   0,9 u dal piede). VERDE: almeno il 90% delle sciarpe e delle aste ha chi le tiene. CPM_ROSSO=1 gira con __CPM_NO_G2674 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const CONTA = `try{const P=window.__P1610,O=window.__B80;O.n74=(O.n74||0)+1;if(!O.x74&&O.n74>30&&P.s){const su=[],st={b:[],s:[]};P.s.traverse(o=>{const g=o.geometry;
 if(o.name==='folla129'&&g&&g.getAttribute('iC')){const C=g.getAttribute('iC').array,M=o.instanceMatrix.array;for(let i=0;i<o.count;i++)if(C[i*4+3]>=1.5)su.push([M[i*16+12],M[i*16+13],M[i*16+14]]);}
 const m=/^(bandiere|sciarpe)1737/.exec(o.name||'');if(m){const p=g.getAttribute('iP').array,s=g.getAttribute('iS').array;for(let i=0;i<g.instanceCount;i++)if(!(m[1]==='bandiere'&&s[i*4+3]<0.05))st[m[1][0]].push([p[i*4],p[i*4+1],p[i*4+2]]);}});
 const q=(L,r)=>L.filter(v=>su.some(e=>Math.hypot(e[0]-v[0],e[2]-v[2])<r&&Math.abs(e[1]-v[1])<2.2)).length;
 if(st.b.length)O.x74={alzati:su.length,bandiere:st.b.length,bandiereInMano:q(st.b,0.9),sciarpe:st.s.length,sciarpeInMano:q(st.s,0.5)};}}catch(e){window.__B80.e74=String(e&&e.stack||e);}`;
await Promise.all([['presentazione', { beat: 0 }], ['parata', {}]].map(async ([n, props]) => {
  const r = await apri(b, srv.address().port, n, { sec: 2, foto: [], props, eti: '-g2674', flag: R ? ['__CPM_NO_G2674'] : [], conta: CONTA }), X = r.x74; console.log(n, JSON.stringify(X), r.e74 || '');
  if (r.pe.length || r.err1610 || r.e74) guai.push(n + ': errore ' + (r.pe[0] || r.err1610 || r.e74)); if (!X) { guai.push(n + ': non giudicato'); return; }
  if (X.bandiere < 60 || X.sciarpe < 100) guai.push(`${n}: poche stoffe`);
  if (X.bandiereInMano < 0.9 * X.bandiere) guai.push(`${n}: ${X.bandiere - X.bandiereInMano} aste su ${X.bandiere} senza nessuno che le regge`);
  if (X.sciarpeInMano < 0.9 * X.sciarpe) guai.push(`${n}: ${X.sciarpe - X.sciarpeInMano} sciarpe su ${X.sciarpe} sospese`);
}));
await b.close(); srv.close(); console.log(guai.length ? `ROSSO ${R ? '(braccio rosso)' : ''}\n - ` + guai.join('\n - ') : 'VERDE pugni-2674'); process.exit(guai.length ? 1 : 0);
