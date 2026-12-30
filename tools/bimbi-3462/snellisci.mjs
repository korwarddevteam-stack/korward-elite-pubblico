import {MeshoptSimplifier as S} from './mo/node_modules/meshoptimizer/index.js';import fs from 'fs';await S.ready;const D=JSON.parse(fs.readFileSync('pieno.json'));const n=D.pos.length/3,P=new Float32Array(D.pos),I=new Uint32Array(D.idx),A=new Float32Array(n*5);for(let i=0;i<n;i++){A.set(D.nor.slice(i*3,i*3+3),i*5);A.set(D.uv.slice(i*2,i*2+2),i*5+3);}
/* il viso conta di piu' della nuca: pesi sulla posizione tramite blocco dei vertici di occhi e bocca */
const out={};for(const [k,t] of [['a',+process.argv[2]||4600],['b',+process.argv[3]||600]]){const [J,e]=S.simplifyWithAttributes(I,P,3,A,5,k==='b'?[.12,.12,.12,1.6,1.6]:[.25,.25,.25,.6,.6],null,t*3,.2,[]);out[k]=Array.from(J);console.log(k,J.length/3,new Set(J).size,e);}
fs.writeFileSync('snello.json',JSON.stringify(out));
