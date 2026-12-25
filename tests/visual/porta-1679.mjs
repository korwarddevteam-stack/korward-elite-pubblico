/* Guardiano giro 1679 (PO-1906): dietro la porta c'e' gente (fotografi e steward, due mesh, fuori dalla porta e davanti ai cartelloni) e la rete
   si legge come una rete. La rete si misura a campo fermo da 30 u, la distanza di un tiro: contrasto locale (laplaciano medio) dentro la bocca della porta, contro il braccio rosso
   nella stessa inquadratura. Rosso __CPM_NO_G1679. Uso: npm run porta-1679 */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
import fs from 'node:fs';import { fileURLToPath } from 'node:url';import path from 'node:path';
const FOTO=path.join(path.dirname(fileURLToPath(import.meta.url)),'out','porta-1679');fs.mkdirSync(FOTO,{recursive:true});
const srv=await startServer(),b=await launchBrowser();
const braccio=async no=>{
  const {page:p}=await apriPartita780(b,srv.address().port,{name:'Porta1679'},{pagina:{viewport:{width:412,height:640}},prepara:async p=>{await p.addInitScript(no=>{window.__CPM_GLB=true;window.__CPM_CINE=1;window.__CPM_TOD='day';if(no)window.__CPM_NO_G1679=1;
    const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer||T.__p79)return;clearInterval(iv);T.__p79=1;const O=T.WebGLRenderer;T.WebGLRenderer=function(q){const r=new O(q),R=r.render.bind(r);
      r.render=(s,c)=>{const v=window.__V79;if(!v||!c.isPerspectiveCamera||s.children.length<=20)return R(s,c);window.__S79=s;const k=c.clone();k.fov=26;k.updateProjectionMatrix();k.position.set(...v[0]);k.lookAt(...v[1]);k.updateMatrixWorld(true);const via=[];if(!window.__M79)s.traverse(o=>{if(o.isSkinnedMesh&&o.visible){via.push(o);o.visible=false;}});/* [giro 2342] il portiere passava davanti alla rete in un braccio e non nell'altro: 1,01-1,28 sulla stessa versione */R(s,k);
        if(!window.__M79&&!r.getRenderTarget()){const g=r.getContext(),W=g.drawingBufferWidth,H=g.drawingBufferHeight,px=new Uint8Array(W*H*4);g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,px);const P=(x,y,z)=>{const w=new T.Vector3(x,y,z).project(k);return[(w.x+1)/2*W,(w.y+1)/2*H];};
          const a=P(49.4,0.5,-3.2),d=P(49.4,2.2,3.2),x0=Math.ceil(Math.min(a[0],d[0])),x1=Math.floor(Math.max(a[0],d[0])),y0=Math.ceil(a[1]),y1=Math.floor(d[1]),L=(x,y)=>{const i=(y*W+x)*4;return 0.3*px[i]+0.59*px[i+1]+0.11*px[i+2];};
          let sx=0,sy=0,n=0;for(let y=y0+1;y<y1-1;y++)for(let x=x0+1;x<x1-1;x++){sx+=Math.abs(2*L(x,y)-L(x-1,y)-L(x+1,y));sy+=Math.abs(2*L(x,y)-L(x,y-1)-L(x,y+1));n++;}if(n>=800&&sx>0)window.__M79={fv:+(sx/n).toFixed(2),fo:+(sy/n).toFixed(2),n,box:[x0,y0,x1,y1]};}
        for(const o of via)o.visible=true;};
      return r;};},1);},no);}});
  const err=[];p.on('pageerror',e=>err.push(e.message.slice(0,160)));
  await p.waitForFunction(()=>(window.__CPM_MXCLIP|0)>0,null,{timeout:90000}).catch(()=>{});
  await p.evaluate(()=>window.__CPM_FORCE_SIT(14,true));await sleep(4000);
  await p.evaluate(()=>{window.__V79=[[20,8,0],[49.4,1.3,0]];});
  await p.waitForFunction(()=>window.__M79,null,{timeout:60000}).catch(()=>{});
  const r=await p.evaluate(()=>{let m=0;if(window.__S79)window.__S79.traverse(o=>{if(o.name==='bordo1679')m++;});return {rete:window.__M79||null,mesh:m,x:window.__CPM_X1679||null};});
  await p.evaluate(()=>{window.__V79=[[36,3.4,-4],[50,0.7,-8]];});await sleep(1500);
  await p.screenshot({path:path.join(FOTO,(no?'rosso':'verde')+'.png')});await p.close();return {...r,err};};
const giudica=r=>{const k=[];if(r.err.length)k.push('errori di pagina: '+r.err[0]);if(!r.rete||r.rete.n<800)k.push('rete non misurata');
  if(r.mesh!==2)k.push('gruppi a bordo campo: '+r.mesh+' (attesi 2)');
  const T=(r.x&&r.x.tutti)||[];for(const s of [-1,1]){const L=T.filter(t=>t[1]*s>0);if(L.filter(t=>t[0]==='foto').length<6||L.filter(t=>t[0]==='steward').length<2)k.push('poche persone dietro la porta '+(s>0?'a destra':'a sinistra'));}
  const f=T.filter(t=>Math.abs(t[1])<49.6||Math.abs(t[1])>50.15||Math.abs(t[2])<5.5||Math.abs(t[2])>27);if(f.length)k.push(f.length+' figure nella porta, in campo o dentro i cartelloni');
  if(r.x&&r.x.tri>32000)k.push('triangoli '+r.x.tri+' > 32000');return k;};
const [V,R]=await Promise.all([braccio(0),braccio(1)]);
const kv=giudica(V),kr=giudica(R);console.log('verde',JSON.stringify({rete:V.rete,mesh:V.mesh,tri:V.x&&V.x.tri,n:V.x&&V.x.tutti.length}),'\nrosso',JSON.stringify({rete:R.rete,mesh:R.mesh}));
const q=V.rete&&R.rete?(V.rete.fv+V.rete.fo)/(R.rete.fv+R.rete.fo):0;console.log('contrasto della rete, verde/rosso:',q.toFixed(2),'(atteso >= 1.12, misurato 1.23)');if(!(q>=1.12))kv.push('la rete non si legge meglio di prima');
if(!kr.length)kv.push('il braccio rosso non e\' rosso');for(const x of kv)console.log('  ✗ '+x);
console.log(kv.length?'❌ FAIL porta-1679':'✅ PASS porta-1679 (rosso visto: '+kr[0]+')');await b.close();srv.close();process.exit(kv.length?1:0);
