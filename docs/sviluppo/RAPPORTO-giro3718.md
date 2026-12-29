# Giro 3718 · PO-3945 · Chi salta l'ingresso gioca subito

> **ESITO: RITIRATO, il codice e' stato tolto dal ramo.** Il guadagno (da 10,5 a 5,9 s; CPU x2 da 13,7 a 9,8 s) si pagava con pause del campo dall'alto a partita iniziata, che oggi non ci sono. La regola e' zero regressioni.
> - **Causa delle pause:** una quindicina di disegni di calciatori (maglia, pantaloncini, gambe, capelli) che occupano la scheda grafica 0,2-0,5 s ciascuno e non si possono spezzare, piu' il carico delle geometrie (fino a 0,7 s per gruppo).
> - **Uno alla volta invece di due:** nei primi 20 s, CPU x2, pausa massima 175-239 ms contro 127 di prima; senza rallentamento 445-767 ms contro nessuna sopra 120. Non basta.
> - **Preparare i calciatori appena montati, sotto l'attesa (nessun rinvio, nessuna pausa):** 13 prove alternate, attesa 13,6·10,4·10,4 s contro 11,2·11,4·10,3·9,9 s; CPU x2 20,1·16,2·13,3 contro 18,4·16,0·12,3 s. Nessun guadagno: tolto.
> - **Da non riprovare** senza un modo per disegnare i corpi con meno combinazioni di materiali.
> Il resto del documento descrive la versione ritirata.

Antonio, 29/12: «ora spingi sul gioco!». 28/12: «Mi raccomando, all'ottimizzazione 3D, altrimenti i player si annoiano».

**Dove andavano i secondi** (banco, save-1541, prima partita, tocco subito su «Salta formazioni e ingresso», sopra 3706 e 3716):

| voce | senza rallentamento | CPU x2 |
|---|---|---|
| prova del 3D sulla scheda grafica | 5,1 s | 3,3 s |
| corpi dei giocatori | 0,9 s | 2,7 s |
| panchina | 0,9 s | 1,3 s |
| compilazione dei materiali | 0,9 s | 1,2 s |
| gesti | n.d. | 0,7 s |
| trame | 0,2 s | 0,2 s |
| resto (apertura della partita, stadio, vuoti) | 2,3 s | 3,6 s |
| **totale** | **10,3 s** | **13,1 s** |

**Causa.** Chi salta l'ingresso arriva al campo dall'alto, che copre tutta la tela 3D. Eppure aspettava che ogni materiale fosse stato provato in 3D.

**Correzione.** Per chi salta, la prova si ferma e la finisce la passata rimandata del giro 2920, a partita iniziata: due oggetti pesanti per volta con un respiro in mezzo, nell'angolo 4x4 dello schermo (src/12, `_salta3718`). Dal 3' il battito del minuto aspetta che la passata abbia finito, al massimo 12 s (src/15), così la prima azione 3D si apre pronta. Un battito non giocato non cambia la partita: lo stesso minuto si gioca più tardi. Chi guarda l'ingresso in campo non vede differenze.

**Misura** (bracci alternati, 2+2 per velocità, dal tocco al campo dall'alto visibile):

| | prima | dopo |
|---|---|---|
| senza rallentamento | 11,1 · 9,9 (media 10,5) | 6,5 · 5,3 (media 5,9) |
| CPU x2 | 13,4 · 13,9 (media 13,7) | 9,7 · 9,9 (media 9,8) |

Prima azione 3D: nessun fermo sopra 0,45 s all'apertura (un giro per braccio, CPU x2). Telefono vero non confermato: la scheda grafica del banco è simulata.

**Costo.** Nei primi 6-9 s di gioco il banco ha qualche fermo da 0,5-0,9 s del campo dall'alto (2-6 per giro, contro 1-2 di prima). L'attesa del battito al 3' è stata fra 0 e 2,9 s.

**Scartati.** Gruppi più grossi: un gruppo da 12 fermava il campo 2,3 s. Tenere fermo il gioco solo sul minuto previsto dal calendario: le azioni si aprono anche prima, sul picco della partita.

**Resta** (CPU x2, ~10 s): montaggio dei corpi, panchina, apertura della partita. Non toccato in questo giro.

**Rosso** `__CPM_NO_G3718`. **Guardiano** `npm run salta-3718`.

## Dopo l'unione con la 811
- `rete-lenta-3741`: il braccio rosso usciva 1 perche' con la semina del 3716 il silenzio piu' lungo scende a 8,4 s (la rete taglia a 12). Senza la semina il rosso si ripresenta (17,0 s): non e' un difetto della rete. Il guardiano lo corregge il thread del 3706 (braccio rosso a processore 16x); qui il file non e' toccato.
- Confronto 810/811 a processore 4x (alternate, dal tocco all'ingresso che si muove): carriera di Salerno 42,2 s (810, la rete rifa' il 3D 4 volte su 4) contro 30,8 s (811, mai); save-1541 32,6 contro 30,5 s (rumore). La 811 non e' piu' lenta.
- Non girati: gate completo, partita-vera, mappa intera, prove di memoria.
