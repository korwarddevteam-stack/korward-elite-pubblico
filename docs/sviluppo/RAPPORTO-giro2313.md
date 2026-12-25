# Giri 2313-2316 · PO-2540..2543 · Il corpo di chi tira non scatta più

Richiesta: Antonio, 25/12, «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Come si è misurato
Quindici tiri filmati a passo fisso (33 ms per fotogramma, corpi accesi), rotazione locale di ogni osso dell'eroe a ogni fotogramma.
«Scatto» = un osso gira molto più che nei fotogrammi vicini (almeno 20 gradi, più di 2,2 volte).

| | prima | dopo |
|---|---|---|
| scatti delle braccia | 96 | 14 |
| scatti delle gambe | 77 | 30 |

## Cause e correzioni
- **2313** Il difensore più vicino si buttava anche a pallone già passato, da dietro o troppo di lato (circa 10 scene su 12), e rialzandosi
  sembrava a gambe all'aria. Ora si butta solo chi sta fra pallone e porta (1,5-8 u avanti, al più 2,8 di lato); altrimenti resta in piedi.
  Esiti, respinte e deviazioni non cambiano. Rosso `__CPM_NO_G2313`.
- **2314** A fine gesto la regola del gomito (1592) si spegneva in un fotogramma con la clip ancora all'85%: 36 gradi di braccio a ogni tiro, 73 a
  fine esultanza. Ora sfuma col gesto. Esultanze e disappunto entrano con partenza morbida. Rosso `__CPM_NO_G2314`.
- **2315** Il passo d'assestamento di chi si ferma alzava il piede di 13 cm quasi tutto nel primo fotogramma. Ora sale in proporzione al passo
  (4-13 cm), in 0,26 s. Rosso `__CPM_NO_G2315`.
- **2316** Rete generale negli highlight, per tutti i corpi tranne i portieri: se un osso salta, lo scarto si consuma in circa 0,15 s. Le gambe solo
  fuori dai gesti: il momento del calcio resta quello della clip. Rosso `__CPM_NO_G2316`.

## Controlli
Guardiano nuovo `npm run corpo-tiro-2314` (circa 65 s, due bracci insieme). Le corse variano un poco: soglie a metà fra i bracci su 5 corse
(braccia: verde 0-2, rosso 6-10; gambe: verde 2-5, rosso 10-14). Controllo completo delle azioni PASS, impronta 00001505, prima dell'unione con la 7.999.705.
Verdi: atterra-1857, volano-366, ferma-455, piedi-1022, gambe-2208, squad-react, difesa-343, gomito-1592, scatto-1591, mappa-unica.
Dopo questi, tolta solo una rampa in src/16 (faceva uscire il gomito dal suo piano): rifatti gomito-1592, scatto-1591 e volano-366.
- `scatto-1591`: il braccio rosso ora spegne anche 2314 e 2316, che da soli tolgono lo stesso scatto.
- `volano-366`: nella prima corsa rosso per 0,062 contro 0,06; verde alla seconda, sul build finale.
- `difesa-343`: verde prima dell'unione con la 7.999.705; dopo l'unione 1 verde e 2 «non giudicato» sulla prima scena (gi65 murato): la richiesta esce
  dalla coda 343 prima del contatto, cioè prima di arrivare al codice di questi giri. Gli altri nove interventi sono giusti (scarto 0,00 s).
- `scatti-2212`: rosso, con gli stessi quattro scatti anche sul commit precedente (5557103e). Non dipende da questi giri.

Resta: il doppio passo (finta) ha ancora gambe molto veloci, perché la clip corre a circa 2,5 volte.

## Nota di versione
Movimenti più fluidi quando si tira: braccia e gambe non scattano più al calcio, dopo il tiro e nelle esultanze, e i difensori si buttano solo quando possono ancora arrivare sul pallone.
