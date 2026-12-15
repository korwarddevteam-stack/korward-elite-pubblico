#!/usr/bin/env node
// GUARDIANO giro 985 (PO-1098, scelta di Antonio 15/12 «Avviso in settimana 22»): la cessione del senatore parte solo se il giocatore apre il
// riquadro in W19-23; a W22, se c'e' ed e' ancora chiusa, la Home lo dice con un avviso (avviso985, src/09, agganciato in src/18).
// Estrae dal sorgente la VERA avviso985 e la gira su giocatori sintetici (senatore878 sostituita da un finto controllato).
// Rosso: CPM_NO_G985=1 (= nessun avviso, come prima): il braccio «W22 con cessione chiusa» deve uscire rosso.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const d=path.dirname(fileURLToPath(import.meta.url));const rd=f=>fs.readFileSync(path.join(d,'../../src/'+f),'utf8');
const s9=rd('09-audio-scout-anagrafiche.jsx'),s18=rd('18-career-app.jsx');
const i=s9.indexOf('function avviso985(');if(i<0){console.error('✗ non trovo avviso985');process.exit(2);}
const j=s9.indexOf('\nfunction effetto878(',i);const src=s9.slice(i,j);
const red=process.env.CPM_NO_G985==='1';
const mk=(sen)=>new Function('window','senatore878',src+';return avviso985;')({__CPM_NO_G985:red},()=>sen);
let ko=0;const chk=(n,c)=>{if(!c){console.log('✗ '+n);ko++;}};
const D={L:'Mario Rossi'};
const pl=(week,sagas)=>({week,season:2,sagas:sagas||{}});
chk('W22, cessione presente e chiusa: avviso col nome',(mk(D)(pl(22))||'').includes('Mario Rossi'));
chk('W21: niente avviso',mk(D)(pl(21))===null);
chk('W23: niente avviso (ormai tardi, una volta sola a W22)',mk(D)(pl(23))===null);
chk('W22, riquadro gia\' aperto (sagas.senatore878): niente avviso',mk(D)(pl(22,{senatore878:{s:2,st:0}}))===null);
chk('W22, senatore878 non c\'e\': niente avviso',mk(null)(pl(22))===null);
chk('rosso storico __CPM_NO_G878 spegne anche l\'avviso',new Function('window','senatore878',src+';return avviso985;')({__CPM_NO_G878:1},()=>D)(pl(22))===null);
// aggancio: l'effetto sta in CareerApp, si rivaluta al cambio di settimana/stagione (i tre percorsi cambiano `week`)
chk('effetto in CareerApp su [player.week,player.season]',/avviso985\(player\)[\s\S]{0,260}\[player\.week,player\.season\]\)/.test(s18));
chk('esposto nella probe',/__CPM_SENATORE878=\{avviso:avviso985,/.test(s9));
console.log((red?'[braccio ROSSO] ':'[braccio verde] ')+(ko?'✗ avviso-985 ROSSO':'✓ avviso-985 verde'));process.exit(ko?1:0);
