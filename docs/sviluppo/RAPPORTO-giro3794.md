# Giro 3794 · PO-4021 — carriere lunghe: cosa cresce e cosa si rompe

Base: main 7.999.814. Strumento: `carriere-intere-1245.mjs` con `CPM_TEMPI=1` (nuovo): a ogni fine stagione peso del salvataggio e dei suoi campi,
memoria dopo la pulizia, tempo per scrivere e rileggere, riapertura dell'app da zero, passi della settimana.

## Già coperto, non rifatto
Contenuti e conti delle carriere lunghe (1245, 1353, 1517), salvataggi vecchi e rovinati (1516), copia di riserva e avviso a spazio pieno (backup-167),
memoria di più partite di fila (memoria-2483, memoria-3463, giri 1553 e 3465).

## Tre carriere, 14-15 stagioni l'una (banco, partite simulate)
| | fine 1ª stagione | fine ultima |
|---|---|---|
| salvataggio, grande club | 40 KB | 153 KB |
| salvataggio, piccolo club | 32 KB | 132 KB |
| salvataggio, Primavera | 43 KB | 135 KB |
| riapertura fino alla Home | 0,8-1,0 s | 0,7-0,8 s |
| Continua fino alla carriera | 1,1-1,2 s | 1,1 s |
| passo della settimana, mediana | 39-109 ms | 21-42 ms |
| memoria appena riaperta | 13,3 MB | 13,6-13,8 MB |
| scrivere / rileggere il salvataggio (grande club) | 0,4 / 0,1 ms | 0,8 / 0,4 ms |

Errori di pagina: 0. Nessun numero che non torna. Unica segnalazione: un rinnovo rifiutato dal club per fiducia bassa, regola del gioco.
Crescono solo diario (54 KB) e albo d'oro (28 KB), circa 2-5 KB a stagione l'uno. Un salvataggio giocato davvero alla stagione 12 pesa 211 KB (rapporti e
giornali, tetto di 50 l'uno). Con tre carriere e le copie di riserva si resta sotto la metà dello spazio che il browser concede: il gioco da solo non lo
riempie. Le tracce delle animazioni conservate pesano 9 KB e non crescono.
Limite: a ogni fine stagione l'app viene riaperta, quindi la memoria di una sessione unica di 15 stagioni non è misurata qui. Telefono vero non misurato.

## Difetto trovato e corretto
App chiusa a metà partita: al rientro si torna al minuto lasciato, ma il segno della partita si cancellava subito. Se l'app si richiudeva entro circa 4
secondi (può succedere quando il telefono ha poca memoria e il campo si sta caricando) la partita ripartiva dal primo minuto. Al contrario, se cadeva dopo i 4
secondi, si rientrava senza fine. Ora il segno resta, col numero del tentativo: cinque rientri falliti di fila, poi si rinuncia. Trenta secondi o tre minuti
di gara azzerano il conto. Codice: src/18 (lettura e rientro), src/15 (istantanea). Rosso `__CPM_NO_G3794`, guardiano `rientro-3794` (verde e rosso).
