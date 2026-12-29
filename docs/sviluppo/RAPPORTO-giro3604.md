# Giri 3604, 3605, 3606 · PO-3831, PO-3832, PO-3833

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».
Base: 4ece76ca (3502, sopra 798). Punto di partenza: il robot `censo-3559` su quattro carriere, scene sopra 1 s dal tocco. Tempi del banco, processore rallentato, scheda grafica simulata: il telefono vero non è misurato.

## 3604 · dopo la partita
Causa: festa e sconfitta nello spogliatoio non si preparavano mai; l'intervista cominciava 3,6 s dopo il fischio.
Ora al fischio si prepara lo spogliatoio che si aprirà (chiave `dopopartita`, dati calcolati una volta sola da `dati879` / `dati882`), poi la sala dell'intervista.

| CPU ×2, riepilogo letto 10 s | prima | dopo |
|---|---|---|
| festa | 8,9 s | 0,4 s |
| sconfitta pesante | 5,1 s | 0,4-0,7 s |
| inizio della preparazione dell'intervista | 3,5 s | subito |

Le prime misure dicevano 14,5-14,8 s prima della correzione: la sonda contava i puntini d'attesa invisibili della sala che si prepara dietro. La scena è pronta 5-11 s dopo il fischio; se si chiude il riepilogo prima, si apre a metà preparazione. Memoria dopo due partite: 180 MB, nessuna scena viva. Guardiano `pronta-3604`, rosso `__CPM_NO_G3604`.
`festa-882` e `spogliatoio-879` prendevano la copia nascosta per la scena aperta: ora la escludono, soglie invariate.

## 3605 · due pullman insieme
«P.passo is not a function» in una carriera vera, toccando «Salta il racconto»: il pullman preparato che si chiudeva svuotava i testimoni di quello che si apriva, e nessuno saliva. Ora svuota solo l'ultimo rimasto. `apertura-3d-3341` era rosso già sulla base («la piazza resta in memoria»): contava come resto il campo del ritiro, che dal 3498 nasce mentre il pullman è a schermo. Ora esclude quella scena sola: pullman vivi 0. Guardiano `pullman-doppio-3605`, rosso `__CPM_NO_G3605`.

## 3606 · la Home ferma mentre si prepara la sala dello staff
Il compito più lungo era il vestito dell'eroe, poi ogni persona. Ora si vestono a pezzi se la scena è nascosta. CPU ×4: blocco più lungo 1,61-1,67 s → 0,41-0,45 s. Aperta senza preparazione, la scena si monta come prima.
Guardiano `pronta-3606` (è `pronta-3504` a un quarto di processore), rosso `__CPM_NO_G3606`. Il rosso ha tre tentativi: una volta su quattro, con un'altra prova in parallelo, i vestiti erano già in memoria e il blocco non si vedeva.

## Resta
Al thread gemello: visite mediche, firma, zona al primo avvio.

## Catena
`giro pronta-3604` sulla 798, build 757a1f4c: 17 sentinelle su 17 verdi, `pronta-3604` rosso per la sonda (puntini invisibili). Corretta la sonda, il gioco non è cambiato: `pronta-3604` verde, rosso confermato su F, S e I.

## Unione con la 801
La 801 porta il 3575 (le scene delle scelte si vestono a pezzi) e il 3596 (quiete di 0,9 s per l'intervista), nati in parallelo. Tenuto il meccanismo del 3575: il 3606 resta solo per la riunione tecnica, che ne era esclusa. Dopo l'unione: festa 0,48 s contro 8,16; sconfitta 0,50 contro 4,01; riunione, blocco più lungo 455 ms contro 1675. Verdi anche `corpi-3575` e `pronta-3596`.

## Giri 3607-3608 · PO-3834-3835 (sopra la 802)
Nuovo censimento col robot (tre salvataggi, partite giocate intere).
- **3607, difetto del 3604**: nella partita vera la festa preparata veniva buttata all'apertura. `scenaVaria` segna la variante mostrata a ogni lettura: chi prepara e chi apre ne leggevano due diverse (selfie / cerchio), e una festa veniva saltata nella rotazione. Sul banco la variante era fissa e la guardia non lo vedeva. Ora si sceglie una volta per partita e la guardia gira con `__CPM_RUOTA_SCENE`. Rosso `__CPM_NO_G3607` (`CPM_ROSSO=3607`): 0,39-0,51 s contro 4,8-5,4.
- **3608**: riepilogo chiuso prima che lo spogliatoio sia pronto = intervista successiva fredda, 2,9 s. Ora si prepara dietro lo spogliatoio appena questo si vede: 0,12 s in una partita vera. Fotogramma piu' lungo della scena davanti: festa 460 ms contro 393 senza, sconfitta 290 contro 297 (un giro per braccio, scheda simulata). Rosso `__CPM_NO_G3608` (`CPM_ROSSO=3608`).
- **Resta**: col processore a meta' lo spogliatoio e' pronto dopo 9 s (festa) e 5,6 s (sconfitta) dal fischio. Chi chiude prima aspetta il resto (2-8 s sul banco): tempo quasi tutto di disegno simulato. Nelle settimane censite le altre scene di questo lato erano pronte (riunione 0,25 s, arrivo 0,47, intervista 0,15); fredde infermeria 6,3 s e impegno 3,4 s toccati subito, piu' il campo della partita.
