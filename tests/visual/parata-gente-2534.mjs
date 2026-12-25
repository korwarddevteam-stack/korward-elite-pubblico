#!/usr/bin/env node
/* [giro 2534 · PO-2761] GUARDIANO: LA GENTE DELLA PARATA DA VICINO. Orologio a passi (braccia-passi-1610). Si misura ogni mezzo secondo cio' che la camera del
   marciapiede inquadra: quanti tifosi veri (corpi del giro 705) stanno nel quadro entro 26 u dalla camera, e quanti in tutto.
   VERDE: mediana dei vicini >= 9; almeno 20 sciarpe al collo e nessuna lontana dal collo del suo corpo (meno di 0,45 u dall'osso); transenne in scena;
   nessun tifoso dentro un altro (meno di 0,35 u) o davanti alle transenne; nel quadro mai piu' di 28 corpi (mediana; prima 20);
   nessun tifoso cambia posto (oltre 3 u in un fotogramma) mentre e' nel quadro a meno di 31 u.
   nessun tifoso nel quadro a meno di 14 u con pezzi del corpo non disegnati.
   CPM_ROSSO=1 gira con __CPM_NO_G2534 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const CONTA = `try{const P=window.__P1610,O=window.__B80,X=O.x34=O.x34||{n:0,vic:[],tot:[],stretti:0,fuori:0,salti:0,osso:0,sciarpe:0,ult:new Map()};X.n++;if(P.s&&P.c){
 const c=P.c,v=new THREE.Vector3(),L=[];c.updateMatrixWorld(true);const cp=c.getWorldPosition(new THREE.Vector3());P.s.children.forEach(o=>{if(o.userData&&o.userData.tifoso705)L.push(o);});
 const lato=cp.x<-16;let vic=0,tot=0;for(const o of L){const p=o.position;v.set(p.x,p.y+1,p.z);const d=v.distanceTo(cp);v.project(c);const q=v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1;if(q){tot++;if(d<26)vic++;}
   const u=X.ult.get(o.id);if(u&&q&&d<31&&Math.hypot(u.x-p.x,u.z-p.z)>3)X.salti++;X.ult.set(o.id,{x:p.x,z:p.z});if(q&&d<14&&lato&&X.n%15===0){let m=0,f=0;const F=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));o.updateMatrixWorld(true);o.traverse(e=>{if(!e.isSkinnedMesh)return;m++;if(!o.visible||(e.frustumCulled&&!F.intersectsObject(e)))f++;});X.vicini=(X.vicini||0)+1;if(f)X.mutili=(X.mutili||0)+1;}}
 if(X.n%15===0&&L.length&&lato){X.vic.push(vic);X.tot.push(tot);
  const S=L.filter(o=>o.position.x<0&&o.position.z>5);for(let i=0;i<S.length;i++){if(S[i].position.x>-10.3)X.fuori++;for(let j=0;j<i;j++)if(Math.hypot(S[i].position.x-S[j].position.x,S[i].position.z-S[j].position.z)<0.35)X.stretti++;}
  let k=0,w=0;P.s.traverse(o=>{if(o.name!=='sciarpa2534')return;k++;let av=o;while(av.parent&&av.parent!==P.s)av=av.parent;if(!av.visible)return;av.updateMatrixWorld(true);o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const a=o.localToWorld(o.geometry.boundingSphere.center.clone()),h=o.parent.getWorldPosition(new THREE.Vector3());w=Math.max(w,a.distanceTo(h));});X.sciarpe=k;X.osso=Math.max(X.osso,w);}
 X.W=window.__CPM_PAR2534||null;let t=0;P.s.traverse(o=>{if(o.name==='transenne2534')t=o.count;});X.trans=t;}
}catch(e){window.__B80.e34=String(e&&e.stack||e);}`;
const r = await apri(b, srv.address().port, 'parata', { sec: 14, foto: [], eti: '-g2534', flag: R ? ['__CPM_NO_G2534'] : [], conta: CONTA }), X = r.x34 || {}; delete X.ult;
await b.close(); srv.close(); const med = a => [...(a || [])].sort((x, y) => x - y)[(a || []).length >> 1] || 0; X.medVic = med(X.vic); X.medTot = med(X.tot); console.log(JSON.stringify(X), r.e34 || '');
if (r.pe.length || r.e34 || r.err1610 || (X.W && X.W.err)) guai.push('errore ' + (r.pe[0] || r.e34 || r.err1610 || X.W.err));
if ((X.vic || []).length < 6) guai.push('non giudicato: camera del marciapiede vista ' + (X.vic || []).length + ' volte');
if (X.medVic < 9) guai.push(`marciapiede rado: ${X.medVic} tifosi vicini (minimo 9)`); if (X.medTot > 28) guai.push(`troppi corpi nel quadro: ${X.medTot}`);
if (X.sciarpe < 20) guai.push(`sciarpe al collo: ${X.sciarpe}`); if (X.osso > 0.45) guai.push(`sciarpa lontana dal collo: ${X.osso.toFixed(2)} u`); if (!X.trans) guai.push('niente transenne');
if (X.mutili) guai.push(`${X.mutili} volte su ${X.vicini} un tifoso vicino con pezzi non disegnati`); if (X.stretti) guai.push(`tifosi uno dentro l'altro: ${X.stretti}`); if (X.fuori) guai.push(`tifosi davanti alle transenne: ${X.fuori}`); if (X.salti) guai.push(`tifosi che cambiano posto a vista: ${X.salti}`);
console.log(`\nparata-gente-2534${R ? ' (braccio ROSSO)' : ''}: ${guai.length ? 'ROSSO\n - ' + guai.join('\n - ') : 'VERDE'}`); process.exit(guai.length ? 1 : 0);
