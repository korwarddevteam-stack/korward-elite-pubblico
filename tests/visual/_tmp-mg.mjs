#!/usr/bin/env node
/* [giro 1615 · PO-1842] GUARDIANO DELLE MAGLIE SUL PULLMAN SCOPERTO: il colore del club si riconosce anche quando e' scuro. A 10,4 s della parata si
   legge il petto (mediana del riquadro) dei corpi sul tetto e si confronta la mediana col colore del club (HSV).
   VERDE, granata #8a1c2b e blu #1d4ed8: tono entro 14 gradi, saturazione >= 0,72 di quella del club, luminosita' entro 0,15.
   ROSSO __CPM_NO_G1615, granata: marrone (almeno una delle tre fuori). Il rosso acceso resta a pullman-204.
   [giro 3071] ogni petto si inquadra da solo, di fronte, con le luci della scena: dal quadro della parata il punto finiva su braccia, coppa e parapetto
   (blu letto #6a493d) e cambiava con l'inquadratura del momento. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const C = `const P=window.__P1610,S=window.__B80;if(!P.s||S.mg||(P.t-S.t0)/1000<10.4)return;S.mg=[];const T=THREE,r=P.r,W=r.domElement.width,H=r.domElement.height,L=[];S.on=false;P.salta=false;P.s.updateMatrixWorld(true);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton._b80||o.skeleton._b80.id>13)return;const id=o.skeleton._b80.id,x=L.find(x=>x.id===id);if(x){x.m.push(o);return;}const b=o.skeleton.bones,g=n=>new T.Vector3().setFromMatrixPosition(b.find(z=>z.name===n).matrixWorld);
 L.push({id,m:[o],p:g('spine_03'),f:new T.Vector3().crossVectors(g('upperarm_l').sub(g('upperarm_r')),new T.Vector3(0,1,0)).normalize()});});
const gl=r.getContext(),tutti=[];P.s.traverse(o=>{if(o.isMesh||o.isSprite||o.isPoints||o.isLine)tutti.push([o,o.layers.mask]);});
for(const {m,p,f} of L){for(const [o] of tutti)if(!m.includes(o))o.layers.disableAll();const c=new T.PerspectiveCamera(20,W/H,.05,60);c.position.copy(p).addScaledVector(f,3);c.lookAt(p);c.updateMatrixWorld();r.render(P.s,c);
 const l=Math.round(H*.045),a=new Uint8Array(4*l*l),q=[];gl.readPixels((W-l)>>1,(H-l)>>1,l,l,gl.RGBA,gl.UNSIGNED_BYTE,a);for(let i=0;i<a.length;i+=4)q.push([a[i],a[i+1],a[i+2]]);S.mg.push([0,1,2].map(k=>q.map(z=>z[k]).sort((m,n)=>m-n)[q.length>>1]));if(!S.foto)S.foto=r.domElement.toDataURL('image/jpeg');
 for(const [o,k] of tutti)o.layers.mask=k;}r.render(P.s,P.c);P.salta=true;S.on=true;`;
const hsv = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); const h = !d ? 0 : mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx]; };
const med = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)], srv = await startServer(), b = await launchBrowser();
const prova = async (nome, c, flag) => { const r = await apri(b, srv.address().port, 'parata', { sec: 10.6, dsf: 2, eti: '-g1615' + nome, conta: C, flag, props: { club: { id: 'liv'/* [giro 2451] un club a tinta unita: ora sul pullman c'e' anche il motivo, e una fascia al centro del petto falsava la lettura del colore */, n: 'Atletico Valdora', a: 'ATV', c, c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' } } });
  (await import('node:fs')).writeFileSync('/tmp/v/mg-'+nome+'.jpg',Buffer.from(r.foto.split(',')[1],'base64'));const L = r.mg || [], m = L.length ? [0, 1, 2].map(k => med(L.map(x => x[k]))) : [0, 0, 0], V = hsv(m), K = hsv([1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); const dt = Math.abs((V[0] - K[0] + 540) % 360 - 180);
  const x = { nome, letti: L.length, visto: '#' + m.map(v => v.toString(16).padStart(2, '0')).join(''), club: c, tono: +dt.toFixed(1), satur: +(V[1] / K[1]).toFixed(2), luce: +(V[2] - K[2]).toFixed(2), pe: r.pe.length }; x.buono = x.tono <= 14 && x.satur >= 0.72 && Math.abs(x.luce) <= 0.15; console.log('  ' + JSON.stringify(x)); return x; };
const [G, B, R] = await Promise.all([prova('granata', '#8a1c2b', []), prova('blu', '#1d4ed8', []), prova('rosso', '#8a1c2b', ['__CPM_NO_G1615'])]); await b.close(); srv.close();
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
for (const x of [G, B]) ok(x.letti >= 4 && !x.pe && x.buono, `VERDE ${x.nome}: ${x.visto} per ${x.club} (corpi ${x.letti}, tono ${x.tono}, saturazione ${x.satur}, luce ${x.luce})`);
ok(R.letti >= 4 && !R.buono, `ROSSO __CPM_NO_G1615 cade: ${R.visto} per ${R.club} (tono ${R.tono}, saturazione ${R.satur}, luce ${R.luce})`);
console.log(why.length ? '\n❌ MAGLIA-1615: FALLITO' : '\n✅ MAGLIA-1615: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
