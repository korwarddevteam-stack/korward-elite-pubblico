# Giro 3430 (PO-3657): ultimi controlli rossi di portieri e tiri

## Difetto del gioco: colpo di testa col pallone ancora lontano

Misura (gi86 azione 0, pagina nuova, corpi accesi, codice 44b88c197): 3 corse su 4 l'eroe colpiva di testa col pallone a 7,3-8,3 u dalla testa, e nel
fotogramma dopo il pallone saltava di 4-5 u. Il caso buono partiva da più vicino.

Causa: dal giro 2189 il volo della costruzione va al massimo a 32 u/s e il racconto lo aspetta fino a 0,4 s. Col tratto da 0,68 s bastava fino a circa
35 u; il cross di gi86 parte da circa 43 u.

Correzione (src/12, rosso `__CPM_NO_G3430`): sul primo fotogramma dell'ultimo volo della costruzione, se la strada vera non ci sta nemmeno con l'attesa,
il tratto dura quanto serve (massimo 1,9 s). Stacco e clip si calcolano dalla fine della costruzione, quindi seguono da soli. I voli che ci stanno non
cambiano. Testimone `__CPM_T3430`. Dopo: pallone sulla testa in tutte le corse, velocità d'arrivo 10-16 u/s.

Provato e scartato: allungare anche i passaggi prima, o usare tutto il tempo senza contare l'attesa: il pallone arrivava lento sulla testa (6,9 u/s).

## Giro 3431 (PO-3658): dopo una chiusura riuscita l'eroe sfiorava l'avversario

Trovato da `perde-palla-1594`, rosso di un soffio su GitHub. Nella scena 31 «Chiusura» l'eroe ruba il pallone e riparte; chi l'ha perso
lo rincorreva e finiva sulla sua strada: 0,60-0,88 u fra i due corpi. Causa: due spinte opposte. Il suo bersaglio lo mandava da una
parte, la regola che libera la vista della camera (giro 1806) dall'altra, e lui restava davanti all'eroe. Ora, finché l'eroe col pallone
deve ancora passare, si sposta di lato dalla parte in cui la camera già lo manda, poi lo rincorre. Distanza minima 1,20-1,86 u su sette
semi. Rosso `__CPM_NO_G3431`. Le probabilità non cambiano.

## Giro 3432 (PO-3659): il limite di velocità dei corpi vale dal primo fotogramma dell'esito

`abbraccio-raccordo-2688`, rosso solo su GitHub: un compagno saltava di 0,58 u in un fotogramma (gi6). Il limite del giro 3366 ricordava
la velocità solo dentro l'esito, quindi i primi due fotogrammi restavano senza. Ora la ricorda anche prima. Il primo tentativo faceva scattare un avversario in partita vera (`scatti-2212`, seme 1: 2,5 → 9,2 u/s): al via dell'esito il
passo di un fotogramma scende a 0,009 s mentre il corpo ha già corso col passo intero. Il limite usa il più lungo fra il passo di adesso e quello prima. In locale il salto non si è
mai ripetuto: la conferma è la corsa su GitHub. Rosso `__CPM_NO_G3432`.

## Prove

Corse GitHub 52284495334 (21 controlli) e 52287275187 (18 controlli), entrambe su 44b88c197.

| Controllo | Perché era rosso | Cosa è cambiato |
|---|---|---|
| portiere-295 | 0 difetti, ma 7 scene con costruzione dell'azione su 8 richieste | aggiunte gi10 azione 2 e gi0 azione 2 (difetto rivisto nel rosso in entrambe) |
| piedi-portiere-2029 | scivolamento 0,25 (rosso 0,82), ma 142 fotogrammi in moto su 150 richiesti: quanto cammina il portiere cambia da una corsa all'altra | se i passi non bastano le stesse scene si rigiocano una volta e si sommano, dichiarato |
| testa-569 | gi171 smetteva di registrare a 34 fotogrammi, prima del colpo: sul runner lento un fotogramma dura più di 0,6 s; gi86 era il difetto qui sopra | si registra finché il colpo si vede; una scena del verde col difetto si rifà una volta, dichiarato |
| passaggio-coppa-137 | braccia del capitano a 1,89 u su 1,9 dopo 8 s: la clip non era finita | fino a 24 s, si ferma prima se arriva a 2,0 |
| perde-palla-1594 | difetto vero, giro 3431 | distanza richiesta da 0,8 a 1 u, corsa massima da 7 a 8,3 (si aggiunge lo scarto di lato), rosso 1594 da 1 a 1,5 (la regola della camera lo sposta anche da fermo), braccio rosso 3431 |
| muro-735 | troppo pochi tiri murati in un braccio | se mancano si giocano altre due partite e si sommano |
| portiere-715 | 0 scene giudicate sul runner lento in 120 s | un braccio alla volta e metà dei punti da disegnare; se una scena non si giudica scrive perché |
| deviazione-628 | nel rosso una sola scivolata sul tiro, ne servono 4 | la seconda pagina dichiarata vale anche per il braccio rosso |
| scatto-305 | la finestra partiva dalla richiesta, sul runner lo scatto di scena arrivava dopo; nel rosso un compagno era per caso vicino al pallone | parte dallo scatto di scena; si conta il pallone lontano dalla bandierina, che è il difetto |
| legno-rete-1761 | rosso A: la provocazione non partiva col pallone già vicino al piede | la provocazione vale sempre (solo collaudo) |

Soglie invariate in tutti e quattro.

contrasto-camera-1280 passato a chi cura la camera dell'eroe: in gi138 l'eroe sta troppo in basso per 1,2 s (13 campioni su 20 ben inquadrati).
