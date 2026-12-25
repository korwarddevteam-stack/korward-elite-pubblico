// Giro 2248 (PO-2475): «Senza fretta». Statico: default 9/12/16 s, acceso x4, rosso __CPM_NO_G2248 = di nuovo default.
import fs from 'fs';
const r='../../src/';const a=fs.readFileSync(r+'01-bootstrap-tema-avatar.jsx','utf8'),b=fs.readFileSync(r+'15-live-match.jsx','utf8');
const f=a.match(/function senzaFretta2248\(\)\{[^\n]*\n/)[0],d=b.match(/function durataEsitazione221\(dd\)\{[^\n]*\n/)[0];
const mk=(ls,win)=>new Function('window','localStorage',f+d+'return durataEsitazione221;')(win,ls);
const ls=v=>({getItem:()=>v});let ko=0;const t=(n,x,y)=>{if(x!==y){ko++;console.log('ROSSO',n,x,y);}};
const off=mk(ls(null),{}),on=mk(ls('1'),{}),red=mk(ls('1'),{__CPM_NO_G2248:1});
t('off',[off(70),off(40),off(10)].join(),'16000,12000,9000');t('on',[on(70),on(40),on(10)].join(),'64000,48000,36000');t('rosso',red(10),9000);
if(!/cpm-senza-fretta/.test(fs.readFileSync(r+'19-app-root.jsx','utf8')))ko++;
console.log(ko?'ROSSO':'VERDE senza-fretta-2248');process.exit(ko?1:0);
