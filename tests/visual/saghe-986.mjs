#!/usr/bin/env node
// GUARDIANO giro 986 (PO-1106, scelta di Antonio 15/12 «Ripeti solo alcune saghe»): «La fascia» e «Il contratto» possono tornare dopo una pausa
// di 2 stagioni dalla fine; «Il ragazzo» (erede) e le altre restano una volta; una saga viva non si riaccende; stato vecchio (senza `e`) valido.
// Estrae dal sorgente il VERO blocco di cancello (_st986) e lo gira su stati sintetici. Rosso: CPM_NO_G986=1 (= una volta sola, come prima).
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const d=path.dirname(fileURLToPath(import.meta.url));const s=fs.readFileSync(path.join(d,'../../src/18-career-app.jsx'),'utf8');
const i=s.indexOf('const _st986=');if(i<0){console.error('✗ non trovo il cancello');process.exit(2);}
const j=s.indexOf('\n      }',i);const blk=s.slice(i,j+8);
const rep=(id)=>{const m=s.match(new RegExp('\\{id:"'+id+'",(rep:(\\d+),)?'));return m&&m[2]?+m[2]:0;};
const red=process.env.CPM_NO_G986==='1';
// il blocco usa `continue`: lo avvolgo in un ciclo e dichiaro com'e' andata
const gate=new Function('window','sn','A','_sagaState','p',`let r="passa";for(const _ of [1]){${blk.replace(/continue;/g,'{r="blocca";break;}')}} return r;`);
const run=(id,st,sn,multi)=>gate({__CPM_NO_G986:red},sn,{id,rep:rep(id),multi:!!multi},()=>st,{});
var ko=0;chk0=(n,c)=>{if(!c){console.log('✗ '+n);ko++;}};
var chk0;chk0('advance scrive la stagione di fine (e)',/done:!!last,\.\.\.\(last\?\{e:q\.season\|\|1\}:\{\}\)/.test(s));const chk=(nome,got,want)=>{if(got!==want){console.log(`✗ ${nome}: ${got} (atteso ${want})`);ko++;}};
chk('capitano ha rep 2',rep('capitano'),2);chk('rinnovo ha rep 2',rep('rinnovo'),2);chk('erede resta una volta',rep('erede'),0);
chk('capitano conclusa S1, in S2: pausa',run('capitano',{s:1,done:true,e:1},2),'blocca');
chk('capitano conclusa S1, in S3: torna',run('capitano',{s:1,done:true,e:1},3),'passa');
chk('rinnovo conclusa S2, in S4: torna',run('rinnovo',{s:2,done:true,e:2},4),'passa');
chk('stato vecchio senza e (s=1) in S3: torna',run('capitano',{s:1,done:true},3),'passa');
chk('capitano a meta\' nella stessa stagione: viva',run('capitano',{s:3,st:1},3),'blocca');
chk('capitano scaduta a meta\' S1 → S3: torna',run('capitano',{s:1,st:1},3),'passa');
chk('erede conclusa S2, in S9: mai',run('erede',{s:2,done:true,e:3},9,true),'blocca');
chk('saga senza rep conclusa: mai',run('spogliatoio',{s:1,done:true},9),'blocca');
chk('saga mai vissuta: passa',run('capitano',null,1),'passa');
console.log((red?'[braccio ROSSO] ':'[braccio verde] ')+(ko?'✗ saghe-986 ROSSO':'✓ saghe-986 verde'));process.exit(ko?1:0);
