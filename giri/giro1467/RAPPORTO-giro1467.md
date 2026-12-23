# Giro 1467 · PO-1694 — i blocchi lunghi all'avvio di ogni partita

Coordinatore 23/12 08:13: la prova da candidato sulla 7.999.642 (corsa 51253027002, Chrome 161 software, modelli veri) misura 2-3
blocchi per partita a 0'-1' (6,0-6,3 s e 5,2-6,1 s, il primo di tutti 11,4 s) e 1,5-1,9 s all'ingresso del primo highlight. Soglia 8 s
da non alzare.

## Misura sulla punta di main (7.999.642) col 1464 dentro

Sonda `/tmp/sonde/b1467.mjs` (fuori dal repo): carriera c177 (St. 5, sett. 20), «Gioca», pilota automatico subito, blocchi del ciclo eventi
misurati dentro la pagina come la prova da candidato (gap > 1 s sul timer da 250 ms), profilo CPU per attribuirli. Chrome 161.

| | main | main + 1464 | main + 1464 + 1467 |
|---|---|---|---|
| blocco corpi (formazione) | 5,4 s | 4,6 / 2,8 s | 4,5 / 2,6 s |
| blocco prova del primo fotogramma | 7,6 s | 8,5 / 7,0 s | **1,2 / 1,1 s** |
| primo highlight | 2,9-3,1 s | 3,5 / 2,9 s | 3,6 / 3,5 s |
| primo highlight dopo | 28 / 20 s | 20 / 19 s | 24 / 18 s |

(due partite a braccio; il profilo acceso allunga i compiti di ~15%)

**Chi li fa:**
- **prova del primo fotogramma** (`_provaA720b`): a tocco arrivato faceva «il resto in un colpo», cioè la compilazione di tutti i programmi
  e il carico di 2.500 oggetti in un compito (6,2 s). → corretto qui.
- **blocco dei corpi**: dopo il 1464 il resto e' quasi tutto UNA `getImageData` (calzettoni, `_socksTex061`, 3,6 s). Non e' la lettura in
  se' (79 ms a pagina vuota col 161, 6 col 158): e' la prima lettura sincrona che aspetta la scheda grafica occupata. Provato a renderla
  lettura da processore (`willReadFrequently`): il costo passa intero alla lettura dopo (`_shirtGeoPaint`, 3,1 s), come al giro 1424.
  Non corretto: sul telefono l'attesa della scheda e' un'altra cosa, la riga «letture di pixel» del 📊 (giro 1461) lo dira'.
- **primo highlight**: compilazione dei programmi nuovi nel primo fotogramma (2,2-2,5 s) + cottura delle teste a pezzi. Sotto la soglia,
  non toccato.

## Correzione

`_g1467` (src/12): anche a tocco arrivato compilazione, texture e prova vanno a pezzi da 100 ms (`_BUD1464`) col pezzo dopo al primo timer,
come i corpi del 1464; la prova non salta piu' a «tutto il resto» ma continua a fette (un rappresentante per combinazione, poi gruppi che
crescono), aspettando la scheda con readPixels fetta per fetta. Stessi programmi, stesso disegno. Rosso `__CPM_NO_G1467`.

## Guardiano `npm run avvio-1467` (percorso vero, S12, come avvio-1464)

| | compito piu' lungo dopo il tocco | prova: pezzi, il piu' lungo | attesa fino a scena compilata | corpi |
|---|---|---|---|---|
| 161 verde (2 corse) | 2,2 / 1,8 s | 18-17, 1,4 / 0,6 s | 15,1 / 12,7 s | impronta uguale |
| 161 rosso | 7,1 / 6,8 s | 2, 5,7 / 5,3 s | 14,8 / 14,2 s | |
| 158 verde | 1,0-1,5 s | 26-27, 1,0-1,5 s | 14,3-15,4 s | impronta uguale |
| 158 rosso | 7,5-8,1 s | 2, 7,0-7,6 s | 11,6-12,4 s | |

⚠️ **Col Chrome del banco (158) l'attesa cresce del 23-24%** (la prova a fette costa di piu' alla grafica software, gia' misurato al
7.999.16); col Chrome del runner (161) resta uguale. Il guardiano tiene il tetto 1,25 x rosso: col 158 e' al limite. Provato a non
aspettare le fette vuote (drawRange 0): nessun guadagno, tolto.
Verde: prova >= 3 pezzi, pezzo piu' lungo <= meta' del rosso, impronta uguale, attesa <= 1,25 x rosso, compito piu' lungo dopo il
tocco piu' corto del rosso. Rosso riconosciuto: un pezzo della prova almeno doppio del verde. Verdi anche avvio-1464, tocco-720,
avvio-714 (ING, SALTA, INVIO).

## Cosa resta per la prova da candidato

Blocco massimo atteso a inizio partita col 161: 4,5 s (la prima lettura di pixel che aspetta la scheda), sotto gli 8 s. Il «primo di tutti
a 11,4 s» (prima partita di una carriera nuova, cache fredde) non l'ho riprodotto: con la carriera c177 il primo blocco e' 4,6 s. Va
riletto sulla prossima corsa da candidato.
