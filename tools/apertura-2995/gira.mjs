/* gira le riprese che mancano per le ricette date: node gira.mjs ricette/a.json … (VER = versione, cartella riprese/<VER>/<id>) */
import fs from 'node:fs'; import {spawn} from 'node:child_process';
const E=process.env,VER=E.VER,QUI=new URL('.',import.meta.url).pathname,REPO=E.REPO||new URL('../..',import.meta.url).pathname,Q=[],visti=new Set(),INS=+(E.INSIEME||2);
const cmd=(id,r,O)=>{const base={...E,CPM_CHROME:'/opt/pw-browsers/chromium',CPM_BIN:'/opt/pw-browsers/chromium'};
 if(r.tipo==='scena'){const f=[];for(const [a,b] of r.pezzi)for(let k=Math.round(a*30);k<=Math.round(b*30);k++)f.push(k/30);
  return [REPO+'/tests/visual',['scena-campagna.mjs',r.scena],{...base,OFF_LUCE:(r.luce||[1,1]).join(','),OFF_W:'432',OFF_H:'864',OFF_DSF:'2',OFF_SEQ:'1',OFF_OUT:O+'/',CPM_PROPS:JSON.stringify(r.props||{}),CPM_FLAG:r.flag||'',CPM_SEC:String(Math.max(...r.pezzi.map(p=>p[1]))+.2),CPM_FOTO:f.join(',')}];}
 const s={azione:'pen3.mjs',ingresso:'cer.mjs'}[r.tipo]; return [QUI,[s],{...base,GW:'864',GH:'1728',OGNI:'1',OUT:O,...Object.fromEntries(Object.entries(r.env||{}).map(([k,v])=>[k,String(v)]))}];};
for(const f of process.argv.slice(2)){const R=JSON.parse(fs.readFileSync(f));for(const [id,r] of Object.entries(R.riprese)){if(r.fisse||visti.has(id))continue;visti.add(id);const O=`${process.cwd()}/riprese/${VER}/${id}`;if(fs.existsSync(O+'/fatto'))continue;fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O,{recursive:true});Q.push([id,r,O]);}}
const via=()=>new Promise(async ok=>{while(Q.length){const [id,r,O]=Q.shift(),t=Date.now(),[cwd,a,env]=cmd(id,r,O);await new Promise(k=>{const p=spawn('node',a,{cwd,env,stdio:['ignore',fs.openSync(O+'/log.txt','w'),fs.openSync(O+'/err.txt','w')]});p.on('close',c=>{const n=fs.readdirSync(O).filter(x=>x.endsWith('.jpg')).length;if(c===0&&n>5)fs.writeFileSync(O+'/fatto','');console.log(id,'esce',c,'fotogrammi',n,((Date.now()-t)/1000|0)+'s');k();});});}ok();});
await Promise.all(Array.from({length:INS},via));
