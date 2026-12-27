/* [giro 3259 · PO-3486] GUARDIANO: nel ritiro, slalom fra i coni, il corpo entra ed esce dallo slalom senza scatti di lato. Corpi accesi, orologio di scena a 1/30 s, 14 s (piu' di mezzo giro
   per ogni corridore: passano tutti da un'entrata o da un'uscita). Per ogni corpo nel quadro si misura al bacino il cambio di spostamento fra due fotogrammi (cm), saltando gli stacchi di camera,
   e la distanza del bacino dal cono piu' vicino.
     A  il peggiore entro 8 cm (prima 16,4)     B  nessuno sale sui coni: bacino mai a meno di 45 cm da un cono
     Braccio rosso __CPM_NO_G3259: il peggiore oltre 13 cm.     Uso: node coni-3259.mjs (~30 s) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3259=window.__G3259||{salto:0,cono:9,n:0,U:new Map(),C:null};P.s.updateMatrixWorld(true);
  P.s.traverse(a=>{if(a.userData&&a.userData.chi240&&!W.U.has(a)){let h=null;a.traverse(b=>{if(b.isBone&&b.name==='pelvis')h=h||b;});W.U.set(a,{h,L:[],strada:0});}});
  if(!W.C){const L=[];P.s.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&o.geometry&&/Cone/.test(o.geometry.type)&&o.geometry.parameters&&o.geometry.parameters.height<0.5){let v=true;for(let z=o;z;z=z.parent)if(!z.visible)v=false;if(!v)return;const m=new THREE.Matrix4();for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){if(o.isInstancedMesh)o.getMatrixAt(i,m);else m.identity();m.premultiply(o.matrixWorld);L.push([m.elements[12],m.elements[14]]);}}});if(L.length)W.C=L;}
  const c=P.c.matrixWorld.elements,stacco=!W.cm||Math.hypot(c[12]-W.cm[0],c[13]-W.cm[1],c[14]-W.cm[2])>0.5;W.cm=[c[12],c[13],c[14]];
  for(const u of W.U.values()){if(!u.h)continue;if(stacco)u.L=[];const e=u.h.matrixWorld.elements,v=[e[12]*100,e[13]*100,e[14]*100],L=u.L;L.push(v);if(L.length>3)L.shift();if(L.length<3)continue;const t=new THREE.Vector3(e[12],e[13],e[14]).project(P.c);if(Math.abs(t.x)>1||Math.abs(t.y)>1||t.z>1)continue;
    const [q,p]=L;W.n++;u.strada+=Math.hypot(v[0]-p[0],v[2]-p[2]);W.salto=Math.max(W.salto,Math.hypot(...[0,1,2].map(i=>v[i]-2*p[i]+q[i])));if(u.strada>50)for(const k of W.C||[])W.cono=Math.min(W.cono,Math.hypot(k[0]-e[12],k[1]-e[14]));}`;
const srv = await startServer(), b = await launchBrowser();
async function braccio(flag) { let W = null;
  const r = await apri(b, srv.address().port, 'ritiro', { conta, flag, props: { modo: 'coni' }, sec: 14, eti: 'g3259' + flag.length, foto: process.env.CPM_FOTO ? [5] : [], pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__G3259; return { salto: +w.salto.toFixed(1), cono: +w.cono.toFixed(2), n: w.n, coni: (w.C || []).length, corrono: [...w.U.values()].filter(u => u.strada > 300).length }; }).catch(() => null); return k(); }; } });
  return { ...W, err: r.pe && r.pe[0] }; }
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3259'])]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const giud = [v, r].every(x => !x.err && x.corrono >= 6 && x.coni >= 8), A = v.salto <= 8, B = v.cono >= 0.45, R = r.salto > 13, ok = giud && A && B && R;
console.log(`${ok ? '✅' : '❌'} coni-3259 · A nessuno scatto ${A} · B lontano dai coni ${B} · rosso separa ${R}${giud ? '' : ' · NON GIUDICATO'}`); process.exit(ok ? 0 : 1);
