/* Giro 1875 · PO-2102: BRACCIA CHE NON SI ATTORCIGLIANO. Nelle scene fuori partita l'avambraccio deve ruotare insieme alla mano (osso di torsione: prima sempre fermo,
   tutta la torsione finiva sul polso) e nessun polso resta piegato oltre 75 gradi (salvo la presa della sciarpa alla firma, disegnata dalla scena e coperta dal tessuto). Misura sui corpi inquadrati, a passi fissi di 1/30 s.
   Verde: quota di torsione portata dall'avambraccio 0,7-0,9 su ogni braccio con piu' di 35 gradi; piega mediana dei polsi <= 75; nessuno scatto dell'avambraccio oltre 25 gradi in un passo.
   Rosso (__CPM_NO_G1875): quota sotto 0,3 e almeno un polso che, sullo stesso braccio, sta 30 gradi piu' piegato che nel verde (giro 3384: prima si chiedeva un polso oltre 75 gradi in
   assoluto, ma le pose corrette nei giri dopo lo tengono a 74,5; lo stesso polso nel verde sta a 34,6). Il rosso spegne anche il 2977 e il 2980.
   Alla festa chi porta il secchio si misura fino a quando comincia ad alzarlo: durante l'alzata il polso, nascosto dietro il secchio, gira in fretta di proposito (giro 3384). Uso: npm run braccia-1875 */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
function conto(){const P=window.__P1610,B=window.__B80;if(!P.s||!P.c)return;const T=THREE,D=B.M=B.M||{n:0,r:{}};++D.n;P.s.updateMatrixWorld(true);P.c.updateMatrixWorld(true);const vis=new Set();
const bindL=(S,a,b)=>{const i=S.bones.indexOf(a),j=S.bones.indexOf(b);const m=new T.Matrix4().multiplyMatrices(S.boneInverses[i],new T.Matrix4().copy(S.boneInverses[j]).invert());const p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(p,q,s);return [q.normalize(),p];};
const tw=(q,ax)=>{const d=q.x*ax.x+q.y*ax.y+q.z*ax.z;let a=2*Math.atan2(d,q.w)*180/Math.PI;while(a>180)a-=360;while(a<-180)a+=360;return a;};
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);const S=o.skeleton,b={};for(const x of S.bones)b[x.name]=x;if(!b.lowerarm_l||!b.lowerarm_twist_01_l||S.boneInverses.length!==S.bones.length)return;
let r=o;while(r.parent&&r.parent!==P.s)r=r.parent;const v=new T.Vector3().setFromMatrixPosition(b.spine_03.matrixWorld).project(P.c);const qv=Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1;if(!qv)return;const id=((r.userData.chi240||{}).ruolo||r.name||'?')+'@'+r.position.x.toFixed(1)+','+r.position.z.toFixed(1);
if(!S.__b)S.__b={};for(const k of ['l','r']){const U=b['upperarm_'+k],L=b['lowerarm_'+k],H=b['hand_'+k],C=b['clavicle_'+k],LT=b['lowerarm_twist_01_'+k],UT=b['upperarm_twist_01_'+k];
const c=S.__b[k]=S.__b[k]||{H:bindL(S,L,H),L:bindL(S,U,L),U:bindL(S,C,U),LT:bindL(S,L,LT),UT:bindL(S,U,UT)};
const rel=(B,q)=>q.clone().invert().multiply(B.quaternion.clone().normalize());/* locale in coordinate dell'osso */
const relP=(B,q)=>B.quaternion.clone().normalize().multiply(q.clone().invert());/* in coordinate del padre */
const axF=c.H[1].clone().normalize(),axU=c.L[1].clone().normalize();
const polso=tw(relP(H,c.H[0]),axF);const gom=tw(relP(L,c.L[0]),axU);const spa=tw(rel(U,c.U[0]),axU);const lt=tw(relP(LT,c.LT[0]),axF),ut=tw(relP(UT,c.UT[0]),axU);
const flex=(()=>{const q=relP(H,c.H[0]);const a=axF.clone().applyQuaternion(q);return a.angleTo(axF)*180/Math.PI;})();
const e=2*Math.acos(Math.min(1,Math.abs(relP(L,c.L[0]).w)))*180/Math.PI;
const K=id+k;const R=D.r[K]=D.r[K]||[];R.push([D.n,polso,lt,spa,ut,gom,flex,e].map(x=>Math.round(x*10)/10).concat(Math.round(H.matrixWorld.elements[13]*1000)/1000));}});}
const SCENE=(process.env.CPM_SCENE||'firma,autografi,festa').split(','),FL='__CPM_NO_G1875',SECCHIO='compagno@0.3,-1.6';/* chi porta il secchio alla festa */
const srv=await startServer(),b=await launchBrowser(),esiti={v:[],r:[]};const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
const gira=async(br,s)=>{const r=await apri(b,srv.address().port,s,{sec:s==='firma'?9:6,flag:br==='r'?[FL,'__CPM_NO_G2977','__CPM_NO_G2980']:[],conta:`(${conto})()`,eti:'-1875'+br});const R=(r.M&&r.M.r)||{};
  for(const K in R){let V=R[K];if(s==='festa'&&K.startsWith(SECCHIO)){const i=V.findIndex(v=>v[8]>V[0][8]+0.02);if(i>=0)V=V.slice(0,i);}if(V.length<20)continue;const pol=med(V.map(v=>Math.abs(v[1]))),avb=med(V.map(v=>Math.abs(v[2])));let sc=0;for(let i=1;i<V.length;i++)if(V[i][0]===V[i-1][0]+1)sc=Math.max(sc,Math.abs(V[i][2]-V[i-1][2]));if(s==='firma'&&/^eroe/.test(K))continue;esiti[br].push({s,K,pol,quota:pol>35?avb/pol:null,flex:med(V.map(v=>v[6])),sc});}};
await Promise.all(['v','r'].map(async br=>{for(const s of SCENE)await gira(br,s);}));await b.close();srv.close();
const riga=br=>{const E=esiti[br],q=E.filter(e=>e.quota!=null).map(e=>e.quota);return {scene:new Set(E.map(e=>e.s)).size,braccia:E.length,torte:q.length,qmin:q.length?Math.min(...q):null,qmax:q.length?Math.max(...q):null,flex:Math.max(...E.map(e=>e.flex)),scatto:Math.max(...E.map(e=>e.sc))};};
const V=riga('v'),R=riga('r');for(const [n,x] of [['verde',V],['rosso',R]])console.log(n,JSON.stringify(x));
if(process.env.CPM_DETT)for(const e of esiti.v)console.log(JSON.stringify(e));
const cop=x=>x.scene===SCENE.length&&x.torte>=4,okV=cop(V)&&V.qmin>=0.7&&V.qmax<=0.9&&V.flex<=75&&V.scatto<=25,peggio=Math.max(...esiti.v.map(e=>{const f=esiti.r.find(x=>x.s===e.s&&x.K===e.K);return f?f.flex-e.flex:0;})),okR=cop(R)&&R.qmax<0.3&&peggio>=30;console.log('stesso polso, piega in piu\' senza la correzione',Math.round(peggio*10)/10);
console.log(okV&&okR?'✅ braccia-1875: gli avambracci ruotano con la mano e i polsi non restano piegati (rosso confermato)':`❌ braccia-1875: verde ${okV?'ok':'NO'} · rosso ${okR?'confermato':'NON confermato'}${cop(V)&&cop(R)?'':' · copertura insufficiente = non giudicato'}`);process.exit(okV&&okR?0:1);
