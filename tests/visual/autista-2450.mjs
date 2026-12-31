#!/usr/bin/env node
/* [giro 2450 · PO-2677, Antonio 25/12 «Autista terribile»] GUARDIANO: al volante c'e' una persona, nella parata e nell'arrivo allo stadio.
   Per ogni scena, a orologio finto (braccia-passi-1610): A corpo 3D presente · B tutte e due le mani sulla corona (punta delle dita entro PRESA) ·
   C il viso verso la strada (dal testimone: direzione del viso contro il muso) · D pullman del colore del club: raggi dalla camera vera sulla
   scocca, mediana dei pixel, distanza CIE76 entro DE (misurato: granata 5,2 e 2,4 contro 10,9 e 13,9 del rosso) · E il costo: disegni al massimo +PIU rispetto allo stesso fotogramma senza autista.
   F [giro 3162] i polsi: angolo fra avambraccio e mano entro 35 gradi (misurato 24-27; __CPM_NO_G3162 82-84).
   G [giro 4003] la statura: il gruppo dell'autista sta a scala 1 (il corpo e' alto 1,78 come gli altri; __CPM_NO_G4003 1,35 = 2,42 m, misura di gigante-212).
   Rosso window.__CPM_NO_G2450: niente corpo, e il granata della parata deve cadere sul colore. «Non giudicato» = rosso.
   Uso: node autista-2450.mjs   · CPM_SOLO=parata,pullman */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const PRESA = 0.03, VISO = 0.90, POLSO = 35, DE = { sal: 8, prt: 12 }, PIU = 20;
const CLUB = { sal: ['#6c1f2e', '#f5f5f5'], prt: ['#1d6fd1', '#ffffff'] };
const lab = c => { const f = c.map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }), k = [0.4124 * f[0] + 0.3576 * f[1] + 0.1805 * f[2], 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2], 0.0193 * f[0] + 0.1192 * f[1] + 0.9505 * f[2]].map((v, i) => { v /= [0.9505, 1, 1.089][i]; return v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; }); return [116 * k[1] - 16, 500 * (k[0] - k[1]), 200 * (k[1] - k[2])]; };
const dE = (a, b) => { const x = lab(a), y = lab(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); }, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/* gira nella pagina a ogni passo: aspetta il fotogramma GIU, poi misura una volta sola */
const CONTA = sc => `const K=window.__k=(window.__k||0)+1,P=window.__P1610;if(K>=${sc === 'parata' ? 360 : 200}&&(K-${sc === 'parata' ? 360 : 200})%12===0&&!window.__fatto2450&&P.s){const S0=window.__B80,on0=S0&&S0.on;if(S0)S0.on=false;P.salta=false;const T=THREE,A=window.__CPM_AUT2450,o={corpo:!!(A&&A.corpo),errore:A&&A.errore||null};
 try{P.s.updateMatrixWorld(true);if(o.corpo){o.mani=A.misura();const f=A.viso();const m=new T.Vector3(0,0,1).applyQuaternion(A.g.getWorldQuaternion(new T.Quaternion()));o.viso=f.dot(m);o.scala=+A.g.getWorldScale(new T.Vector3()).y.toFixed(3);}
 let sm=null;P.s.traverseVisible(x=>{if(x.isMesh&&x.material&&x.material.userData&&x.material.userData.scocca2450&&(!sm||x.geometry.attributes.position.count>sm.geometry.attributes.position.count))sm=x;});
 P.r.info.autoReset=false;P.r.info.reset();P.r.render(P.s,P.c);o.disegni=P.r.info.render.calls;/* il costo dell'autista si legge nello STESSO fotogramma, con e senza di lui: fra due pagine il pullman e i volti sono in punti diversi e il conto oscilla di 50 disegni */if(o.corpo&&A.g){A.g.visible=false;P.r.info.reset();P.r.render(P.s,P.c);o.senza=P.r.info.render.calls;A.g.visible=true;P.r.render(P.s,P.c);}P.r.info.autoReset=true;
 if(sm){const cam=P.c;cam.updateMatrixWorld(true);/* la camera vera della scena */
  const gl=P.r.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,R=new T.Raycaster(),q=[[],[],[]],px=new Uint8Array(4),ms=[];P.s.traverseVisible(x=>{if(x.isMesh&&!x.isSkinnedMesh&&!x.isInstancedMesh)ms.push(x);});
  /* [giro 2871] griglia due volte piu' fitta: col muso nuovo (una tela sola) la scocca nuda in quadro e' circa 90 raggi su 2700, sotto il minimo di 200, e il controllo restava cieco (0 punti) col colore giusto. Stesso minimo, stessa soglia di colore */for(let i=1;i<80;i++)for(let j=1;j<140;j++){const nx=i/40-1,ny=j/70-1;R.setFromCamera({x:nx,y:ny},cam);const r=R.intersectObjects(ms,false)[0];if(!r||!(r.object.material.userData||{}).scocca2450)continue;gl.readPixels(Math.round((nx+1)/2*W),Math.round((ny+1)/2*H),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);for(let z=0;z<3;z++)q[z].push(px[z]);}
  o.punti=q[0].length;o.col=q.map(z=>z.sort((a,b)=>a-b)[z.length>>1]);}}catch(e){o.ecc=String(e&&e.message||e);}
 P.salta=true;if(S0)S0.on=on0;/* la scena parte quando arrivano i volti: a ogni giro il pullman e' in un punto diverso. Si misura al primo passo in cui la scocca riempie abbastanza quadro */if(!o.ecc&&o.punti<${sc === 'parata' ? 200 : 20}&&K<${sc === 'parata' ? 540 : 200})return;window.__fatto2450=1;window.__CPM_M2450=o;console.log('M2450'+JSON.stringify(o));}`;
const srv = await startServer(), porta = srv.address().port; let rossi = 0;
const misura = async (b, sc, k, flag) => { let o = null; await apri(b, porta, sc, { sec: sc === 'parata' ? 18.5 : 6.8, flag, senzaCorpi: true, eti: '-a2450' + k + (flag.length ? 'r' : ''), props: { tod: 'day', club: { id: k, n: 'FC ' + k, a: k.toUpperCase(), c: CLUB[k][0], c2: CLUB[k][1] } }, conta: CONTA(sc), pagina: p => { p.on('console', m => { const t = m.text(); if (t.startsWith('M2450')) o = JSON.parse(t.slice(5)); }); } }); return o; };
const SOLO = (process.env.CPM_SOLO || 'parata,pullman').split(',');
await Promise.all(SOLO.map(async sc => { const b = await launchBrowser(), R = {};
  for (const [n, k, f] of [['verde', 'sal', []], ['rosso', 'sal', ['__CPM_NO_G2450']], ...(sc === 'parata' ? [['blu', 'prt', []], ['alto', 'sal', ['__CPM_NO_G4003']]]  : [['polsi', 'sal', ['__CPM_NO_G3162']]])]) { const o = R[n] = await misura(b, sc, k, f); if (o && o.col) o.dE = +dE(o.col, rgb(CLUB[k][0])).toFixed(1); console.log(`  ${sc} ${n}: ${JSON.stringify(o)}`); }
  await b.close();
  const g = (n, ok, t) => { if (!ok) rossi++; console.log(`${ok ? '✅' : '❌'} ${sc} ${n}: ${t}`); }, v = R.verde || {}, r = R.rosso || {};
  g('A corpo', v.corpo && !v.errore, `autista in 3D ${v.corpo}`); g('B mani', v.mani && v.mani.l <= PRESA && v.mani.r <= PRESA, `dita dal centro del tubo ${v.mani && [v.mani.l, v.mani.r].map(x => (x * 100).toFixed(1)).join(' · ')} cm (max ${PRESA * 100})`);
  g('F polsi', v.mani && Math.max(v.mani.piega_l, v.mani.piega_r) <= POLSO, `piega fra avambraccio e mano ${v.mani && v.mani.piega_l} · ${v.mani && v.mani.piega_r} gradi (max ${POLSO})`);
  g('G statura', v.scala >= 0.95 && v.scala <= 1.05, `scala dell'autista ${v.scala} (0.95-1.05)`); if (sc === 'parata') g('G rosso', R.alto && R.alto.scala > 1.2, `prima del 4003 scala ${R.alto && R.alto.scala}`);
  if (sc === 'pullman') { const p = (R.polsi || {}).mani; g('F rosso', p && Math.min(p.piega_l, p.piega_r) > 60, `mani di prima del 3162: ${p && p.piega_l} · ${p && p.piega_r} gradi`); }
  g('C viso', v.viso >= VISO, `verso la strada ${v.viso && v.viso.toFixed(2)} (min ${VISO})`);
  for (const n of ['verde', 'blu']) if (R[n] !== undefined) g('D colore ' + n, R[n] && R[n].punti >= (sc === 'parata' ? 200 : 20) && R[n].dE <= DE[n === 'blu' ? 'prt' : 'sal'], `scocca ${R[n] && R[n].col} · dE ${R[n] && R[n].dE} (max ${DE[n === 'blu' ? 'prt' : 'sal']}) su ${R[n] && R[n].punti} punti`);
  g('E costo', v.senza > 0 && v.disegni > v.senza && v.disegni <= v.senza + PIU, `disegni ${v.disegni} con l'autista, ${v.senza} senza, nello stesso fotogramma (max +${PIU})`);
  g('R rosso', R.rosso && r.corpo === false && r.dE > DE.sal, `senza la correzione corpo ${r.corpo} · dE ${r.dE}`); }));
srv.close(); console.log(rossi ? `\n❌ autista-2450: ${rossi} controlli rossi` : '\n✅ autista-2450: VERDE'); process.exit(rossi ? 1 : 0);
