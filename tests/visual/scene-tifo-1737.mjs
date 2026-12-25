#!/usr/bin/env node
/* [giro 1737 · PO-1964] GUARDIANO: IL TIFO FUORI DALLA PARTITA. Serata di presentazione e parata: le bandiere e le sciarpe ci sono, stanno sui posti dei
   tifosi, si vedono dalla camera vera (stesso fotogramma con e senza stoffa), e costano pochi disegni; nella serata c'e' il bandierone steso
   sulla tribuna. L'orologio e' a passi (braccia-passi-1610). [giro 2559] club grande nell'anno della festa dei tifosi: il bandierone steso c'e' solo li'. CPM_ROSSO=1 gira con __CPM_NO_G1737 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
/* a ogni passo: ai secondi scelti confronta il fotogramma con e senza le stoffe, dalla camera della scena */
const CONTA = `try{const P=window.__P1610,O=window.__B80,X=O.x1737=O.x1737||{n:0,px:[],dis:[]};X.n++;X.W=window.__CPM_G1737||null;X.err=window.__CPM_G1737ERR||null;
if(X.n%60===0&&P.r&&P.s&&P.c){const T=[];P.s.traverse(o=>{if(/^(bandiere1737|sciarpe1737|copri1736)/.test(o.name||''))T.push(o);});if(T.length){
 const w=206,h=457,rt=new THREE.WebGLRenderTarget(w,h),D=()=>{P.r.setRenderTarget(rt);P.r.render(P.s,P.c);const c=P.r.info.render.calls,a=new Uint8Array(w*h*4);P.r.readRenderTargetPixels(rt,0,0,w,h,a);P.r.setRenderTarget(null);return{a,c};};
 const salta=P.salta;P.salta=false;const v=T.map(m=>m.visible),B=D();T.forEach(m=>{m.visible=false;});const A=D();T.forEach((m,i)=>{m.visible=v[i];});P.salta=salta;let k=0;for(let i=0;i<A.a.length;i+=4)if(Math.abs(A.a[i]-B.a[i])+Math.abs(A.a[i+1]-B.a[i+1])+Math.abs(A.a[i+2]-B.a[i+2])>36)k++;
 X.px.push(+(100*k/(w*h)).toFixed(2));X.dis.push(B.c-A.c);rt.dispose();const c=T.find(m=>m.name==='copri1736');X.copri=c?c.material.uniforms.uA.value:null;}}
}catch(e){window.__B80.e1737=String(e&&e.stack||e);}`;
for (const [n, props, min, maxDis] of [['presentazione', { beat: 0, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 84, lg: 'ita', nat: '🇮🇹' } }, 1.5, 16], ['parata', {}, 0.25, 30]]) {
  const r = await apri(b, srv.address().port, n, { sec: 12.1, foto: [], props, eti: '-g1737', flag: ['__CPM_TEMA2559=tifo', ...(R ? ['__CPM_NO_G1737'] : [])], conta: CONTA }), X = r.x1737 || {};
  console.log(n, JSON.stringify(X), r.e1737 || ''); if (r.pe.length || r.err1610 || r.e1737 || X.err) guai.push(n + ': errore ' + (r.pe[0] || r.err1610 || r.e1737 || X.err));
  if (!X.W) { guai.push(n + ': nessuna stoffa'); continue; }
  if (X.W.bandiere < 100 || X.W.sciarpe < 150) guai.push(`${n}: poche stoffe (${X.W.bandiere} bandiere, ${X.W.sciarpe} sciarpe)`);
  const px = X.px || [], med = [...px].sort((a, c) => a - c)[px.length >> 1] || 0; if (px.length < 5) guai.push(n + ': fotogrammi non giudicati'); if (med < min) guai.push(`${n}: la stoffa non si vede (${med}% del quadro, minimo ${min}%)`);
  if (Math.max(...X.dis, 0) > maxDis) guai.push(`${n}: ${Math.max(...X.dis)} disegni in piu' (massimo ${maxDis})`);
  if (n === 'presentazione' && !(X.copri > 0.98)) guai.push('presentazione: il bandierone non e\' steso');
}
await b.close(); srv.close(); console.log(`\nscene-tifo-1737${R ? ' (braccio ROSSO)' : ''}: ${guai.length ? 'ROSSO\n - ' + guai.join('\n - ') : 'VERDE'}`); process.exit(guai.length ? 1 : 0);
