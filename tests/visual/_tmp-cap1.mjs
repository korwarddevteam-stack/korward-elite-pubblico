#!/usr/bin/env node
/* [giro 2230 · PO-2457 «migliora tutti i dettagli 3D»] GUARDIANO: I CAPELLI HANNO LA TINTA DELLA FIGURINA NELLE SCENE FUORI DALLA PARTITA.
   Alla chioma cotta arrivava la compensazione di luce tarata per la PELLE: rosso fino a quattro volte piu' forte del blu, capelli scuri marroni a chiazze.
   Per ogni testa della scena: la sola testa, disegnata sotto le luci della scena da tre lati; sui punti di soli capelli (maschera della testa) colore medio in luce lineare diviso
   il colore dei capelli della figurina. DOMINANTE = rosso/blu di quel rapporto, 1 = tinta giusta. Verde: media geometrica della scena entro LIM. Rosso __CPM_NO_G2230: oltre MIN.
   «Non giudicato» = rosso. Uso: node capelli-2230.mjs [scene]
   [giro 2231 · PO-2458] CPM_BARBA2231=1 (npm run barba-2231): la stessa misura su barba, baffi e sopracciglia, cioe' i punti del viso (fuori dalla maschera dei capelli) molto piu'
   scuri della pelle, confrontati col loro colore nel ritratto. Verde entro [0,6 · 1,05]; il rosso almeno 1,15 volte piu' rosso nella stessa scena. Rosso __CPM_NO_G2231. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs');
const BARBA = process.env.CPM_BARBA2231 === '1';
const SCENE = (process.argv[2] || (BARBA ? 'infermeria,firma,ospedale,beneficenza' : 'infermeria,spogliatoio,firma,presentazione,autografi,ospedale,beneficenza,scuola,spot,bordocampo,fisio,zonamista')).split(','), LIM = BARBA ? [0.6, 1.05] : [0.6, 1.6], MIN = 1.75, STACCO = 1.15, NO = BARBA ? '__CPM_NO_G2231' : '__CPM_NO_G2230';
const CONTA = `const P=window.__P1610,S=TESTE470,B=window.__B80;if(!P||!P.s||B.cap2230)return;const T=THREE,r=P.r,sc=P.s;let tutte=0;const teste=[];sc.traverse(o=>{const U=o.userData&&o.userData.testa470;if(!U)return;tutte++;if(U.rit&&U.rit.mk496&&U.geo)teste.push(o);});
B.att2230=(B.att2230||0)+1;if(!tutte||teste.length<tutte&&B.att2230<500||B.att2230<60)return;try{const L=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);},v0=r.getSize(new T.Vector2()),pr=r.getPixelRatio(),out=[],salta=P.salta,on=B.on;P.salta=false;B.on=false;/* il banco salta i disegni veri */
r.setPixelRatio(1);r.setSize(160,160,false);const cv=document.createElement('canvas');cv.width=cv.height=160;const cx=cv.getContext('2d',{willReadFrequently:true}),leggi=()=>{cx.clearRect(0,0,160,160);cx.drawImage(r.domElement,0,0);return cx.getImageData(0,0,160,160).data;};
sc.updateMatrixWorld(true);const cw=P.c.getWorldPosition(new T.Vector3()),bg=sc.background;
for(const o of teste){let h=null,m=null;o.traverse(x=>{if(!h&&x.isBone&&/head$/i.test(x.name))h=x;if(!m&&x.isMesh&&x.visible&&x.material){const f=S.fatti.get(x.material);if(f&&f.K)m=x;}});if(!h||!m)continue;const U=o.userData.testa470,p=new T.Vector3().setFromMatrixPosition(h.matrixWorld);p.y+=.1;
const base=Math.atan2(cw.x-p.x,cw.z-p.z),mb=new T.MeshBasicMaterial({map:U.rit.mk496,skinning:true,toneMapped:false,fog:false}),mt=new T.MeshBasicMaterial({map:U.tex,skinning:true,toneMapped:false,fog:false}),vis=[];sc.traverse(x=>{if(x.isMesh||x.isSprite||x.isPoints||x.isLine){vis.push([x,x.layers.mask]);x.layers.mask=2;}});m.layers.mask=3;sc.background=null;const q=[0,0,0,0],z=[0,0,0];
for(const da of [-60,0,60]){const a=base+da/57.3,c=new T.PerspectiveCamera(24,1,.05,200);c.position.set(p.x+Math.sin(a),p.y+.25,p.z+Math.cos(a));c.lookAt(p);c.updateMatrixWorld(true);const k=m.material;r.render(sc,c);const A=leggi();m.material=mb;r.render(sc,c);const M=leggi();let R=null;if(${BARBA}){m.material=mt;r.render(sc,c);R=leggi();}m.material=k;
if(R){const lu=[];for(let i=0;i<R.length;i+=4){const l=.3*R[i]+.59*R[i+1]+.11*R[i+2];if(M[i]<13&&M[i+3]>0&&l>12)lu.push(l);}lu.sort((x,y)=>x-y);const pl=lu[lu.length*.7|0]||0;for(let i=0;i<R.length;i+=4){const l=.3*R[i]+.59*R[i+1]+.11*R[i+2];if(M[i]<13&&M[i+3]>0&&l<pl*.5&&l>12){for(let j=0;j<3;j++){q[j]+=L(A[i+j]);z[j]+=L(R[i+j]);}q[3]++;}}}else
for(let i=0;i<A.length;i+=4)if(M[i]>250&&M[i+3]>0){q[0]+=L(A[i]);q[1]+=L(A[i+1]);q[2]+=L(A[i+2]);q[3]++;}}
vis.forEach(([x,l])=>{x.layers.mask=l;});sc.background=bg;if(q[3]>(${BARBA}?80:300))out.push({n:U.n,ruolo:(o.userData.chi240||{}).ruolo||null,c22:(()=>{let q=null;o.traverse(x=>{const f=x.material&&S.fatti.get(x.material);if(f&&f.K)q={c:f.c2230,K:f.K.toArray(),sc:o.userData.scena240}});return q})(),ca:U.rit.ca,r:[0,1,2].map(k=>z[k]?q[k]/z[k]:q[k]/q[3]/L(U.rit.ca[k]))});}
r.setPixelRatio(pr);r.setSize(v0.x,v0.y,false);P.salta=salta;B.on=on;B.cap2230=out;}catch(e){B.cap2230=[];B.err2230=String(e);}`;
const HK=process.env.HK;
const srv = await startServer(), b = await launchBrowser(), med = a => Math.exp(a.reduce((x, y) => x + Math.log(y), 0) / a.length); let male = 0;
const una = async (s, rosso) => { const R = await apri(b, srv.address().port, s, { props: s === 'presentazione' ? { nomi: ['Marco Ferrante', 'Luca Marin', 'Rui Alves', 'Pavel Horak', 'Elia Provamondo'], total: 7, beat: 5 } : BARBA ? { nome: 'Luca Marin' } : {}, flag: rosso ? [NO] : [], sec: 17, eti: 'cap2230' + (rosso ? 'r' : 'v'), conta: CONTA }), o = R.cap2230 || [], d = (console.log(JSON.stringify(o)),o).map(x => x.r[0] / x.r[2]);
  const m = d.length ? med(d) : null, ok = m != null && !R.pe.length && (rosso ? (BARBA ? true : m > MIN) : m >= LIM[0] && m <= LIM[1]); if (!ok) male++;
  console.log(`${ok ? '✅' : '❌'} ${s} ${rosso ? 'ROSSO' : 'VERDE'}: dominante rossa ${m == null ? 'NON GIUDICATA' : m.toFixed(2)} · ${o.map(x => `${x.ruolo}/${x.n} ${x.r.map(v => v.toFixed(2)).join(' ')}`).join(' · ')} ${R.err2230 || ''} ${d.length ? '' : 'tentativi ' + R.att2230} ${R.pe.join(' ')}`); return m; };
for (const s of SCENE) { const [v,r]=[await una(s,0),0];
  if (BARBA && v && r) { const k = r / v; if (k < STACCO) male++; console.log(`${k < STACCO ? '❌' : '✅'} ${s}: il braccio rosso e' ${k.toFixed(2)} volte piu' rosso (minimo ${STACCO})`); } }
await b.close(); srv.close(); console.log(male ? `❌ ROSSO ${BARBA ? 'barba-2231' : 'capelli-2230'}` : `✅ VERDE ${BARBA ? 'barba-2231' : 'capelli-2230'}`); process.exit(male ? 1 : 0);
