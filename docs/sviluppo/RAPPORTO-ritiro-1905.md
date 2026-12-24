# Giri 1905-1906 (PO-2132, PO-2133) — scene del ritiro pre-stagione

Richiesta di Antonio, 24/12 10:19: «migliora anche le scene del ritiro pre stagione».

## Come ho guardato
Sonda `tests/visual/giro-1905-giro.mjs`: ritiro aperto dal percorso vero (wizard → «Parti per il ritiro»), telefono 384×758, corpi accesi,
tutte le pagine una per una, di giorno e al tramonto. Nove scene viste: arrivo, mister, tifosi, tiri, partitella, scatti, stretching, foto, riposo.
La sonda segnala ogni corpo alto più del 22% del quadro che esce dal bordo per più del 12% della sagoma.

## Difetti trovati
1. Foto di squadra: la prima fila sedeva su un blocco marrone pieno (sembrava terra); davanti cinque palloni sparsi, la cassa blu delle borracce
   e la sacca a rete mezza fuori dal bordo.
2. Corpi tagliati dal bordo in primo piano: mister (il preparatore a sinistra), test atletici (il preparatore a 4 m dalla camera, poi chi torna
   al passo sulla corsia di destra), riposo (i due che arrivano e la coppia che parla).
3. Mister: il gruppo in due archi perfetti, «soldatini».
4. Arrivo: la pagina dice «Il pullman della squadra arriva…» e in campo non c'era un pullman.
5. Non corretti (restano): partitella con tutti nella stessa maglia (una pettorina richiede di sapere la mappa della maglia, che contiene anche le
   braccia: rischio di colorare la pelle); test atletici poco leggibili come «corsie»; camera del mister sempre alle spalle del mister (provata
   una vista di tre quarti: il mister si perdeva nel gruppo, tolta).

## Correzioni
- 1905: `_panca1905` (panca a doghe con gambe e traversi di metallo); nella foto spariscono palloni sparsi, cassa e sacca (`sparsa1905`);
  preparatore e camere spostati (mister, scatti, riposo); arco del gruppo con piccole differenze di raggio, angolo e sguardo.
- 1906: `_bus1906`, granturismo del club (12,4 m, profilo estruso, parabrezza inclinato, livrea col nome, vetrata scura, porta, ruote, fari,
  ombra) parcheggiato oltre l'angolo del campo, solo nella scena «arrivo». Testimone `__CPM_R518.bus1906`.

## Guardiano
`npm run ritiro-1905`: (A) nessun corpo tagliato in 8 scene × 3 momenti, (B) panca vera e 0 oggetti sparsi nella foto, (C) pullman visibile e
nel quadro dell'arrivo. Rosso `__CPM_NO_G1905` + `__CPM_NO_G1906`: corpi tagliati (arrivo, scatti), panca a blocco, 14 oggetti sparsi, niente pullman.

## Altri controlli
Verdi: ritiro-518, ritiro-489, ritiro-1774, ritiro-1029, ritiro-1182 (rifatto da solo: in coppia era rosso per i fotogrammi), ritiro-968,
ritiro-971, ritiro-1514, test:logic. **ritiro-701 rosso**: il braccio rosso non trova più i «passi sul posto» (P); è rosso uguale anche con le
mie modifiche spente (`__CPM_NO_G1905`), quindi c'era già (probabilmente dal giro 1029, che ha fermato le gambe della clip idle).
Non girati: gate completo e partita-vera (nessun file di partita toccato).

Foto: `giri/ritiro-1905/ritiro-prima-dopo-384.jpg`, `giri/ritiro-1905/pullman-da-vicino.jpg` (cartella del progetto).
