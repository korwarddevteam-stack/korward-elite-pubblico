#!/usr/bin/env node
/* [giro 1615 · PO-1842] GUARDIANO DELLE MAGLIE SUL PULLMAN SCOPERTO: il colore del club si riconosce anche quando e' scuro. A 10,4 s della parata si
   legge il petto (mediana 5x5) dei corpi sul tetto rivolti alla camera e si confronta la mediana col colore del club (HSV).
   VERDE, granata #8a1c2b e blu #1d4ed8: tono entro 14 gradi, saturazione >= 0,72 di quella del club, luminosita' entro 0,15.
   ROSSO __CPM_NO_G1615, granata: marrone (almeno una delle tre fuori). Il rosso acceso resta a pullman-204. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const C = `const P=window.__P1610,S=window.__B80;if(!P.s||S.mg||(P.t-S.t0)/1000<10.4)return;S.mg=[];const T=THREE,r=P.r,W=r.domElement.width,H=r.domElement.height,L=[];S.on=false;P.salta=false;
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton._b80||o.skeleton._b80.id>13||L.some(x=>x[0]===o.skeleton._b80.id))return;const b=o.skeleton.bones,g=n=>new T.Vector3().setFromMatrixPosition(b.find(z=>z.name===n).matrixWorld);
 const p=g('spine_03'),f=new T.Vector3().crossVectors(g('upperarm_l').sub(g('upperarm_r')),new T.Vector3(0,1,0)).normalize(),v=p.clone().project(P.c);L.push([o.skeleton._b80.id,Math.round((v.x+1)/2*W),Math.round((v.y+1)/2*H),P.c.position.clone().sub(p).normalize().dot(f)]);});
r.render(P.s,P.c);const gl=r.getContext();for(const [id,x,y,d] of L){if(x<2||y<2||x>W-3||y>H-3||d<0.2)continue;const a=new Uint8Array(100);gl.readPixels(x-2,y-2,5,5,gl.RGBA,gl.UNSIGNED_BYTE,a);S.mg.push([0,1,2].map(k=>{const q=[];for(let i=k;i<100;i+=4)q.push(a[i]);return q.sort((m,n)=>m-n)[12];}));}P.salta=true;S.on=true;`;
const hsv = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); const h = !d ? 0 : mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx]; };
const med = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)], srv = await startServer(), b = await launchBrowser();
const prova = async (nome, c, flag) => { const r = await apri(b, srv.address().port, 'parata', { sec: 10.6, dsf: 2, eti: '-g1615' + nome, conta: C, flag, props: { club: { id: 'liv'/* [giro 2451] un club a tinta unita: ora sul pullman c'e' anche il motivo, e una fascia al centro del petto falsava la lettura del colore */, n: 'Atletico Valdora', a: 'ATV', c, c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' } } });
  const L = r.mg || [], m = L.length ? [0, 1, 2].map(k => med(L.map(x => x[k]))) : [0, 0, 0], V = hsv(m), K = hsv([1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); const dt = Math.abs((V[0] - K[0] + 540) % 360 - 180);
  const x = { nome, letti: L.length, visto: '#' + m.map(v => v.toString(16).padStart(2, '0')).join(''), club: c, tono: +dt.toFixed(1), satur: +(V[1] / K[1]).toFixed(2), luce: +(V[2] - K[2]).toFixed(2), pe: r.pe.length }; x.buono = x.tono <= 14 && x.satur >= 0.72 && Math.abs(x.luce) <= 0.15; console.log('  ' + JSON.stringify(x)); return x; };
const [G, B, R] = await Promise.all([prova('granata', '#8a1c2b', []), prova('blu', '#1d4ed8', []), prova('rosso', '#8a1c2b', ['__CPM_NO_G1615'])]); await b.close(); srv.close();
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
for (const x of [G, B]) ok(x.letti >= 4 && !x.pe && x.buono, `VERDE ${x.nome}: ${x.visto} per ${x.club} (corpi ${x.letti}, tono ${x.tono}, saturazione ${x.satur}, luce ${x.luce})`);
ok(R.letti >= 4 && !R.buono, `ROSSO __CPM_NO_G1615 cade: ${R.visto} per ${R.club} (tono ${R.tono}, saturazione ${R.satur}, luce ${R.luce})`);
console.log(why.length ? '\n❌ MAGLIA-1615: FALLITO' : '\n✅ MAGLIA-1615: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
