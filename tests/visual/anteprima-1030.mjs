#!/usr/bin/env node
/* [giro 1030 · PO-1220 lotto 3] L'ANTEPRIMA DI SEZIONE (stati vuoti: Coppe) e' fatta di riquadri con icona in tessera e
   chip «quando», non di un elenco di testo. Statico (~1 s): nel gioco ricomposto la voce ha la tessera 40 px
   (data-cpm=anteprima-voce1030) e ogni voce delle tre coppe ha il suo `q`. Rosso (CPM_PROVA_ROSSO=1 o __CPM_NO_G1030B=1): si toglie
   la tessera dal testo in memoria e il controllo deve fallire. La resa vera e' in docs/collaudo-grafico/g1030/. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const d = path.dirname(fileURLToPath(import.meta.url));
let h = fs.readFileSync(path.join(d, '..', '..', 'CARRIER-MANAGER-AV.html'), 'utf8');
const rosso = process.env.CPM_PROVA_ROSSO === '1' || process.env.__CPM_NO_G1030B === '1';
if (rosso) h = h.split('anteprima-voce1030').join('x').split('(lv?TINTE.oro:TH.cardBorder)').join('(TH.cardBorder)');
const staff = h.includes('(lv?TINTE.oro:TH.cardBorder)');
if (rosso) h = h.split('background:_homeStadio()?TINTE.oro:TH.warning').join('background:_homeStadio()?TINTE.oroCornice:TH.warning');
if (rosso) h = h.split("accentColor:TINTE.oro,colorScheme:'dark'").join('accentColor:TH.primary');
const cursori = h.includes("accentColor:TINTE.oro,colorScheme:'dark'");/* cursori audio: parte piena oro e vuota scura (rosso scuro su scheda ~1,7:1, vuoto bianco) */
if (rosso) h = h.split('.cpm-career{max-width:680px;margin-left:auto;margin-right:auto;}').join('');
const colonna = h.includes('.cpm-career{max-width:680px;margin-left:auto;margin-right:auto;}');/* da PC (>= 1024) la colonna della carriera e' 680 css (~760 a schermo con lo zoom 1,12) */
const cifre = !h.includes('background:_homeStadio()?TINTE.oroCornice:TH.warning,color:TINTE.bg');/* numeri di «Come si inizia»: inchiostro scuro su TINTA UNICA (sul gradiente oroCornice il tratto #9c6a12 dava 4,09:1) */
const tessera = h.includes('data-cpm="anteprima-voce1030"');
const q = ['Sett. 9 · 19 · 28 · 35', 'Sett. 5-15 + eliminazione', 'Da sett. 20'].map(t => (h.split('q:"' + t + '"').length - 1));
const ok = tessera && staff && cifre && cursori && colonna && q.every(n => n >= 2);
console.log(`anteprima-1030: tessera=${tessera} staff-riquadro=${staff} cifre-home=${cifre} cursori=${cursori} colonna-pc=${colonna} chip(quando)=${q.join('/')}${rosso ? ' (braccio rosso)' : ''}`);
if (rosso) process.exit(ok ? 1 : 0);
process.exit(ok ? 0 : 1);
