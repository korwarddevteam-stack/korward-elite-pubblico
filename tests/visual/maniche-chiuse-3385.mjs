/* [giro 3385 · PO-3612] LA MANICA LUNGA NON HA SPACCHI. La griglia della manica (`_maniche2014`, src/12) tiene doppie le colonne dove cambia il colore della riga: se le due copie non stanno
   sullo stesso punto la stoffa resta aperta di qualche decimo di millimetro e da vicino si vedono file di puntini della pelle.
   Si misura sulla maglia vera dei corpi in scena: un lembo aperto lungo almeno 8 mm, col suo gemello a meno di 5 mm, e' uno spacco.
   Verde: nessuno spacco, almeno due maniche lunghe diverse guardate. Rosso (__CPM_NO_G3385): spacchi presenti. Uso: node maniche-chiuse-3385.mjs [scene] */
import './braccia-scene-3199.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = (process.argv[2] || 'parata,spogliatoio').split(','), srv = await startServer(), b = await launchBrowser();
const conta = `const P=window.__P1610;if(!P||!P.s||window.__V||P.t-(window.__B80.t0||0)<2000)return;const out=[],visti=new Set();
P.s.traverseVisible(o=>{const g=o.isSkinnedMesh&&o.geometry;if(!g||!g.userData.maniche2014||visti.has(g))return;visti.add(g);const p=g.attributes.position,I=g.index,id=new Map(),E=new Map();
  const nome=i=>{const v=[p.getX(i),p.getY(i),p.getZ(i)],k=v.map(x=>Math.round(x*1e5)).join();if(!id.has(k))id.set(k,v);return k;};
  for(let t=0;t<I.count;t+=3){const q=[0,1,2].map(e=>nome(I.getX(t+e)));for(let e=0;e<3;e++){const A=q[e],B=q[(e+1)%3],z=A<B?A+'|'+B:B+'|'+A;E.set(z,(E.get(z)||0)+1);}}
  const d=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]),L=[];E.forEach((n,z)=>{if(n!==1)return;const e=z.split('|').map(k=>id.get(k));if(Math.abs(e[0][0])>0.29&&d(e[0],e[1])>0.008)L.push(e);});
  let n=0,mx=0;L.forEach((e,i)=>{let m=1;L.forEach((f,j)=>{if(i===j)return;m=Math.min(m,Math.max(d(e[0],f[0]),d(e[1],f[1])),Math.max(d(e[0],f[1]),d(e[1],f[0])));});if(m<0.005){n++;mx=Math.max(mx,m);}});out.push({spacchi:n,mm:+(mx*1000).toFixed(2),lembi:L.length});});window.__V=out;`;
async function giro(flag) {
  const T = [];
  for (const sc of SC) {
    let D = null;
    const r = await apri(b, srv.address().port, sc, { sec: 2.4, conta, foto: [], flag, eti: '-3385', pagina: async p => { const c = p.context(), f = c.close.bind(c); c.close = async () => { D = await p.evaluate(() => window.__V).catch(() => null); return f(); }; } });
    console.log(flag.length ? 'rosso' : 'verde', sc, JSON.stringify(D), r.err || ''); T.push(...(D || []));
  }
  return { n: T.length, s: T.reduce((a, x) => a + x.spacchi, 0) };
}
const v = await giro([]), r = await giro(['__CPM_NO_G3385']); await b.close(); srv.close();
const ok = v.n >= 2 && v.s === 0, ro = r.n >= 2 && r.s > 0;
console.log(`rosso ${ro ? 'ROSSO come deve' : 'CIECO'}: ${r.s} spacchi su ${r.n} maglie`); console.log(`verde ${ok ? 'VERDE' : 'ROSSO'}: ${v.s} spacchi su ${v.n} maglie`);
process.exit(ok && ro ? 0 : 1);
