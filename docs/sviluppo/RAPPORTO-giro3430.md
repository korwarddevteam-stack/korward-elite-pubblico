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

## Prove

Corse GitHub 52284495334 (21 controlli) e 52287275187 (18 controlli), entrambe su 44b88c197.

| Controllo | Perché era rosso | Cosa è cambiato |
|---|---|---|
| portiere-295 | 0 difetti, ma 7 scene con costruzione dell'azione su 8 richieste | aggiunte gi10 azione 2 e gi0 azione 2 (difetto rivisto nel rosso in entrambe) |
| piedi-portiere-2029 | scivolamento 0,25 (rosso 0,82), ma 142 fotogrammi in moto su 150 richiesti: quanto cammina il portiere cambia da una corsa all'altra | se i passi non bastano le stesse scene si rigiocano una volta e si sommano, dichiarato |
| testa-569 | gi171 smetteva di registrare a 34 fotogrammi, prima del colpo: sul runner lento un fotogramma dura più di 0,6 s; gi86 era il difetto qui sopra | si registra finché il colpo si vede; una scena del verde col difetto si rifà una volta, dichiarato |
| passaggio-coppa-137 | braccia del capitano a 1,89 u su 1,9 dopo 8 s: la clip non era finita | fino a 24 s, si ferma prima se arriva a 2,0 |

Soglie invariate in tutti e quattro.

contrasto-camera-1280 passato a chi cura la camera dell'eroe: in gi138 l'eroe sta troppo in basso per 1,2 s (13 campioni su 20 ben inquadrati).
